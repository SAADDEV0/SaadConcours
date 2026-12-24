<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> S. Suppression (S1), X. Sections du site (X1 à X5), M. Maintenance (M1, M2).
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

## S. SUPPRESSION

### S1 — Suppression générique
`supprime X` sans type : chercher X dans tous les contenus (concours, cours, quiz, blog, news,
Bac), montrer ce qui correspond (type + `id` + titre), puis appliquer la recette de suppression
du type (C6, K3, E2, A2, N1). Toujours nettoyer les liens internes qui pointaient dessus.
Une suppression en masse (« supprime tous les … ») → **montrer la liste et attendre mon accord**.

---

## X. SECTIONS DU SITE (espaces, publicité)

Le site est rangé par **espaces** (un public = un espace : Bac, Licence FSJES — économie-gestion et
droit —, Licence d'excellence, Master), décrits dans un seul fichier, `lib/espaces.js`. Le header, le menu du
téléphone, la barre d'espace sous le header, le pied de page et « Je prépare… » + les sections
de l'accueil se construisent depuis ce registre. Aucun composant
ne nomme un espace : en ajouter un ne demande **aucune retouche du chrome**.

### X1 — Ajouter une section (un espace)
1. **Contenu d'abord.** Un espace ne s'allume qu'avec du contenu publié (règle AdSense §1.6 :
   jamais de rubrique « bientôt »). Préparer les fiches en brouillon si besoin.
2. **Registre** `lib/espaces.js` : une entrée. Un onglet qui porte `contenu: "<clé>"` ne s'affiche
   qu'avec ce contenu publié (clé calculée au build par `lib/contenusPublies.mjs`, inscrite dans
   `SC_CONTENUS` par `next.config.mjs`) ; un espace sans onglet visible disparaît. C'est ce qui
   permet de construire une section avant son contenu (précédent : ENCG, 2026-10-10). Pour la garder
   fermée même avec du contenu publié, un drapeau de lancement dans `lib/contenusPublies.mjs`
   (précédent : Droit, `DROIT_LANCE`, 2026-10-15, recette K5). Champs : `key`, `label` (header, court), `long`, `audience` (« Après le Bac »),
   `couleur` (indigo, orange, teal, gold, rose, sky — jamais rouge ni vert), `desc` (une phrase,
   sans répéter l'audience), `hub`, `tabs` (`keys` = valeurs de `active` passées à `chromeHtml`
   par les pages de l'onglet), `cours` / `sujets` / `entrainement` (destinations de la barre du bas).
   L'ordre du tableau = l'ordre du parcours, repris partout.
3. **Pages** : la page hub et ses pages filles, prérendues (`force-static`, voir README « une page
   publique n'invoque pas le Worker »), avec `chromeHtml({ active: "<clé d'onglet>" })`.
   S'inspirer de la page la plus proche : liste de concours → `app/concours/licence-excellence/page.js`
   (+ `ConcoursListing`) ; cours par module → `app/cours/`.
4. **Accueil** (`app/page.js`) : sans rien faire, l'espace a une section générique (ses onglets).
   Pour un vrai contenu, ajouter son entrée dans `RESUME` (ligne de « Je prépare… » + 3 chiffres)
   et dans `SECTIONS` (liens ou derniers éléments).
5. **Console** : si l'espace a un nouveau fichier de données, ajouter sa collection dans
   `app/admin/_lib/collections.js` et son entrée dans `app/admin/_lib/nav.js` (le formulaire, la
   liste, la recherche Ctrl K et la corbeille suivent).
6. **Sitemap** (`app/sitemap.js`), **recherche** (`app/recherche/page.js`) et rubrique ciblable
   des bannières partenaires (`PARTNER_SECTIONS`, `app/_shared/partnerAds.js`).
7. `npm run check` (l'audit de contenu suit les liens du nouvel espace), puis P1.

### X2 — TAFEM (concours d'accès aux ENCG) — `/tafem`
**Rouvert le 2026-12-22** à la demande de Saad (« ajoute cette section… et aussi le générateur et pour chaque
question les méthodes »). Le **concours seulement** : pas de cours ENCG (un seul cours par matière, règle 1.6).
Plan, sources et niveaux de preuve : `PLAN_TAFEM.md`. L'espace Taalim reste supprimé (2026-10-29).

**Où est quoi**
- `lib/tafem.js` : les 4 épreuves, les durées officielles et les **33 types de questions**, chacun avec sa fiche
  (reconnaître, étapes, exemple, pièges, réflexe). Une clé de type = une ancre `/tafem/<épreuve>#<clé>`.
- `scripts/tafem/<année>.txt` : un vrai sujet (100 questions) ; `inedites.txt` : questions inédites ;
  `textes.txt` : textes de mémorisation inventés, 10 questions chacun ; `lectures.txt` : les **deux textes à lire de
  chaque vrai sujet**, rédigés par nous. **On n'édite jamais les JSON.**
- `node scripts/tafem/construire.mjs` → `public/data/tafem/*.json` ; il refuse une question mal formée. Depuis le
  2026-12-23 il arrête aussi la fabrication si une explication **désigne une autre proposition** que la lettre
  (« Seul 54… » avec la lettre de 92), ou si la **même question est rangée sous deux types** selon l'année.
  `--groupes` liste les questions tombées plusieurs fois ; leur numéro `groupe` empêche le générateur d'en mettre
  deux dans un même test. Ces contrôles ne remplacent pas le calcul refait à la main.
- `lib/tafemProblemes.js` : problèmes à nombres variables ; `lib/tafemTirage.js` : tirage, barème, lien `#…`.
- `node scripts/tafem/tester.mjs` : recalcule chaque modèle par une autre voie, 1 500 tirages. **Obligatoire** après
  toute modification des deux fichiers ci-dessus ou de la banque. Il vérifie aussi que « tout juste » donne le maximum
  affiché (une question neutralisée sort du total) et que le nombre de questions annoncé est bien celui du test.
- Les 4 épreuves restent toujours séparées à l'écran (demande du 2026-12-23) : bandeau de couleur `TeteEpreuve.js`
  (sujet et générateur) et menu collant `MenuEpreuves.js` (sujet). Jamais 100 questions à la suite sans titre.
- Pages : `app/tafem/` (guide, `[epreuve]`, `sujets/[annee]`, `generateur`). PDF d'un sujet ou d'un test :
  `app/tafem/pdfTafem.js`, bouton `BoutonPdf.js` (fabriqué dans le navigateur, rien à déposer), sous la fenêtre commune « Ton PDF se prépare… » (`app/_shared/pdfPrepa.js`).

**« ajoute le sujet TAFEM <année> »**
1. Trouver le livret (18 sujets, 2007 à 2025 ; il manque 2026 et la mémorisation de 2025 ; **2020 n'existe pas**, le
   test a été supprimé à cause du Covid), le lire page par page. Un scan flou se zoome ; un mot illisible n'est jamais
   deviné. Version ressaisie : la recouper avec une seconde, mettre `!` ou `?` là où elles diffèrent, et le dire dans
   `note`. Une copie payante ne se contourne pas.
2. Écrire `scripts/tafem/<année>.txt` au format décrit en tête de `construire.mjs` : `@n type lettre`, énoncé,
   quatre propositions, une explication qui **justifie** la réponse et écarte le piège. Refaire chaque calcul.
3. `!` après la lettre si l'énoncé est fautif ou la réponse périmée : l'explication le dit en une phrase et donne la
   réponse la plus défendable ; la question sort alors du générateur. `?` à la place de la lettre si aucune réponse
   n'est sûre (plusieurs justes, aucune juste, sources qui se contredisent) : la question est neutralisée.
4. Une réponse d'actualité porte sa date. Les articles de presse de la mémorisation **ne sont pas reproduits** :
   journal, date et sujet seulement. Mais **jamais de questions sans texte à lire** (demande de Saad, 2026-12-22) :
   écrire dans `lectures.txt` deux textes `#<année>-1` et `#<année>-2`, 150 à 250 mots, avec nos phrases et notre plan,
   qui contiennent la réponse des 10 questions et les chiffres pièges connus, sans rien inventer. `construire.mjs`
   refuse un sujet sans ses deux textes ou un texte où manque le nombre d'une bonne réponse.
5. Ajouter l'année dans `SUJETS` (`lib/tafemDonnees.js`) et dans `DUREES` (`lib/tafem.js`) avec les durées du livret :
   le générateur les lit là, `tester.mjs` les contrôle. Les années et les totaux affichés se calculent tout seuls.
   Restent à la main : `public/llms.txt` et le tableau d'état de `PLAN_TAFEM.md`.
6. **Page absente du livret** (2019, questions 31 à 34 ; 2011, questions 94 à 100) : on n'invente pas et on ne reprend pas un énoncé sans origine
   sûre. Première ligne du fichier : `%manquantes 31 32 33 34` ; la page du sujet et le générateur le disent tout seuls.
   Épreuve entière absente (mémorisation de 2025) : même ligne, pas de texte dans `lectures.txt`, et un champ `manque`
   dans `SUJETS` pour dire pourquoi.
7. Contenu corrigé après coup : mettre `date_maj` dans `SUJETS`. La grille des réponses reste **après** les questions.
   Chaque page a son image de partage (`opengraph-image.js`) et ses commentaires (adresses dans `lib/comments.js`).

**« ajoute des questions TAFEM »** : `inedites.txt` (bonne réponse **en premier**, le script mélange), faits stables,
jamais une question d'un cahier payant. Vérifier qu'aucune autre proposition n'est défendable.

### X3 — Emplacements publicitaires (AdSense / Ezoic)
Les emplacements sont listés dans `app/_shared/adPlacements.js` (clé, page, format, hauteur
réservée, champs de settings). Une page pose `<AdSlot settings={settings} placement="…" />` ; la
console (Monétisation › Google AdSense) construit son formulaire depuis la même liste.
- **Ajouter** : une entrée dans `AD_PLACEMENTS` (nouveaux champs `ads<Nom>Enabled` / `ads<Nom>Slot`),
  puis le `<AdSlot>` dans la page. Rien d'autre.
- **Règles** : jamais au-dessus du H1 ; entre deux parties naturelles, jamais au milieu d'un QCM ;
  au plus 3 blocs par page (colonne latérale comprise) ; colonne latérale = grand écran seulement.
- Un bloc réserve sa hauteur (pas de saut de page) et se replie si Google n'a rien à servir.
- **Régie** (`adsProvider` : `adsense` par défaut, `ezoic`, `none` = interrupteur d'arrêt), console
  Monétisation › Ezoic. Une seule régie à la fois ; avec Ezoic, `adsbygoogle.js` n'est plus chargé. Tout
  changement de régie demande un déploiement. Plan, pilote et seuils d'arrêt : `PLAN_EZOIC.md`.
- **Ezoic** : seuls les emplacements qui ont un bloc `ezoic` dans `AD_PLACEMENTS` (`cours_chapitre`,
  `droit_chapitre`, `article_bottom`) et seulement sur les pages dont la page passe un `scope`
  (`<AdSlot … scope={c.id} />`, `scope="blog"`) présent dans `ezoicPilotModules` (`*` = tout). Les scripts
  Ezoic (consentement puis `sa.min.js`) se chargent depuis `app/_shared/EzoicSlot.js` seulement sur ces
  pages, après l'hydratation. Vignettes, interstitiels, vidéo, rails latéraux coupés en code et chez Ezoic.
  Tailles servies plafonnées à la hauteur réservée (`EZOIC_SIZES`) → CLS 0.
- **Ajouter un emplacement Ezoic** : bloc `ezoic: { enabledKey, placeholderKey }` sur l'entrée, le
  placeholder créé chez Ezoic (EzoicAds › Placeholders), `scope` dans la page. Jamais dans les onglets
  Cours / Exercices / Résumé / QCM, jamais sur accueil, listes, concours, boutique, recherche, évaluation,
  Bac, prépa ; au plus 3 annonces par page bannière collante comprise.
- **Passer à Ezoic** : décommenter la ligne `/ads.txt` de `public/_redirects` (vérifier d'abord que le
  fichier Ezoic répond 200 et contient `pub-5993944156610700`), puis régie = Ezoic, pilote, déployer,
  vérifier `?ez_js_debugger=1` et les Web Vitals GA4 (`app/_shared/WebVitals.js`).

### X4 — Chaîne WhatsApp sur le site
Lien de la chaîne : `whatsapp` dans `settings.json` (console : Réglages › Réseaux sociaux ›
WhatsApp), `https://whatsapp.com/channel/0029Vb9DOwa77qVLZXHeCO1j` depuis le 2026-11-08. La chaîne
annonce **tout le site** (nouveaux cours, cahiers et leurs prix, sujets corrigés), pas seulement
les concours : les textes restent généraux.
- **Ne pas gêner les élèves** (demande de Saad, 2026-11-08) : une seule ligne discrète tout en bas
  (`app/_shared/ChaineWhatsapp.js`, sous la navigation des chapitres Bac, FSJES et Droit, en arabe
  sur les cours en arabe ; en bas des pages de module Bac, FSJES et Droit, des articles, de
  `/contact` ; sur `/boutique` et les fiches avec un texte sur les cahiers et leurs prix, prop
  `texte`), le bloc « Rejoindre la chaîne » de `CommunauteCta` sous les concours, l'icône du pied
  de page, et sur l'accueil une dernière ligne verte « Chaîne WhatsApp SaadConcours » dans
  « Je prépare… », sous Concours Master (demande de Saad, `home-chooser-wa` dans `app/page.js`). Jamais de pop-up, de bandeau en haut de page, de
  bouton flottant de plus ni de rappel répété ; le bouton flottant vert reste celui des cahiers.
- Rien ne s'affiche si le réglage est vide ou n'est pas un lien `whatsapp.com/channel/`.

### X5 — Plan comptable marocain (`/plan-comptable`)
Section lancée le 2026-11-22 (« un peu bien visible ») : outil `pcge` de `OUTILS` (`lib/espaces.js`), donc
dans le header, le menu et le pied de page de toutes les pages ; bloc dans « Je prépare… » et section violette sur
l'accueil (`app/page.js`). Une page d'entrée avec recherche (`app/plan-comptable/page.js`, recherche dans le
navigateur : `PcgeRecherche.js`) et une page par classe 1 à 8 (`app/plan-comptable/[classe]/page.js`), une ancre
par numéro (`#c6111`). La recherche du site (`app/recherche/page.js`, famille « compte ») et le sitemap suivent.
- **Données** : tout est dans `lib/planComptable.js`. Postes `[code, intitulé, comptes[]]`, comptes `[code, intitulé]`.
  Les numéros et intitulés suivent le PCGE officiel (vérifiés le 2026-11-22 sur deux éditions PDF du CGNC : pièges
  relevés — escomptes accordés **6386** et non 6385, dividendes à payer **4465**, répartition périodique **3495/4495**,
  comptes transitoires **3497/4497**, liaison **1601/1605**, cotisation minimale **6705**, classe 8 = 81, 83, 84, 85,
  86, 88 sans 82). Ne jamais ajouter un numéro de mémoire : le vérifier sur une source du CGNC.
- **Note d'un compte** (`NOTES[code]`, ou `NOTES[poste]` pour un poste entier) : `t` = à quoi sert le compte, rédigé
  par nous ; `e` = écriture type `{ titre, l: [["D"|"C", compte, montant]] }`, débit = crédit, montants en DH,
  TVA 20 % sauf cas contraire. Contrôle : chaque code cité dans une note existe, chaque écriture est équilibrée
  (script de vérification : importer `pcgeListe()` et `NOTES`).
- **Complément d'un compte** (`NOTES_PLUS[code]` : pièges, confusions, usage en exercice, 40 mots au moins, propre au
  compte — jamais une phrase gabarit) : affiché sous la note, sur la page de la classe. **Pas de page par compte** :
  les 114 fiches `/plan-comptable/compte/<code>` (2026-11-22) ont été retirées le 2026-12-12, trop courtes pour
  AdSense (§1.6) ; leurs adresses renvoient en 301 vers la classe (`public/_redirects`). Les liens vers un compte
  passent par `pcgeCompteHref`, qui donne l'ancre de la classe (`/plan-comptable/classe-6#c6111`).
- Un compte du plan comptable ne remplace pas un cours : règle §1.6 « un seul cours par matière ». Les pages renvoient
  aux cours de comptabilité (`COURS_LIES`), elles ne les réécrivent pas.
- Fin : `npm run check`, puis P1.

### X6 — Annonce d'une vidéo YouTube sur tout le site
Demande de Saad (2026-12-24) : la dernière vidéo de la chaîne `youtube.com/@saadconcours`, annoncée en bas à gauche
de toutes les pages publiques (`app/_shared/VideoAnnonce.js`, styles `.vid-*` à la fin de `app/globals.css`). Exception
voulue à la règle X4 (pas de carte flottante) : ne pas en ajouter une deuxième.
- **Annoncer une autre vidéo** : dans `lib/videoAnnonce.js`, changer `id`, `titre`, `accroche`, `duree`, `image`, et
  poser la miniature 560×315 en WebP dans `public/images/youtube/<id>.webp`. L'annonce réapparaît alors même chez ceux
  qui avaient fermé la précédente. `actif: false` la retire partout.
- **Comportement** : grande carte sur l'accueil et la première page de la visite, vignette ailleurs et dès qu'on
  descend ; sur téléphone elle s'efface pendant la lecture. Fermée ou regardée = plus affichée pour cette vidéo.
- **Fenêtre du PDF** (`app/_shared/pdfPrepa.js`) : la vidéo y est proposée une seule fois par élève, sous le cahier ou
  l'examen blanc (texte : `invitePdf`). Le PDF part tout de suite. **Ne jamais obliger à regarder la vidéo pour avoir un
  PDF** (idée de Saad écartée le 2026-12-24) : YouTube interdit d'échanger une vue contre quoi que ce soit.
- Rien n'est chargé depuis YouTube avant le clic (lecteur `youtube-nocookie.com`) : la page `/confidentialite` le dit,
  garder les deux d'accord.
- Fin : `npm run check`, puis P1.

## M. MAINTENANCE

### M1 — État des lieux du contenu
Produire un rapport chiffré :
- concours : total, par catégorie, par ville, par année, sans corrigé, sans image, `difficulte` vide,
  miroirs `extraits/`/`corriges/` manquants ou désynchronisés ;
- cours : modules présents par semestre/parcours, modules sans compléments par chapitres ;
- Bac : chapitres rédigés / total par matière et niveau ;
- évaluations : modules couverts vs modules de concours les plus fréquents ;
- blog : articles par catégorie, articles désindexés comme quasi-doublons.
Terminer par les **5 prochaines actions** les plus utiles, formulées comme commandes de ce fichier.

### M2 — Audit GEO (moteurs de réponse IA)
Vérifier que ChatGPT, Claude, Perplexity, Gemini et Copilot peuvent trouver, lire et citer le site,
**en production**. Rapport seulement, corrections sur demande.
1. **Accès** : `robots.txt` en ligne identique à `public/robots.txt` (`diff --strip-trailing-cr`) ;
   `/`, `/concours`, `/blog`, `/llms.txt` en 200 avec les user-agents GPTBot, OAI-SearchBot,
   ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Googlebot, bingbot. Un 200 avec un
   user-agent imité ne prouve pas que Cloudflare laisse passer les vrais robots (il les reconnaît
   par IP) : me rappeler de vérifier Security → Bots / AI Crawl Control.
2. **Lecture** : une ou deux pages de chaque type (accueil, concours, chapitre FSJES, chapitre Bac,
   article, QCM) : texte présent dans le HTML sans JavaScript, JSON-LD qui parse et types attendus
   (règle 1.8), titre ≤ 65 et description ≤ 155 (règle 1.7).
3. **Index Bing** (ChatGPT Search, Copilot, DuckDuckGo) : nombre de résultats `site:saadconcours.space`
   sur bing.com comparé au nombre d'URL du sitemap ; étape IndexNow du dernier déploiement réussie.
4. **llms.txt** : chiffres et liens à jour avec les données (règle 1.8).
5. **Mesure** : sources ChatGPT, Perplexity, Gemini, Claude, Copilot dans /admin → Statistiques.
Terminer par ce qui va bien, puis ce qu'il faut corriger, le plus important d'abord.

---
