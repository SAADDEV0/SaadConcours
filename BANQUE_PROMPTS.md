# Banque de prompts — SaadConcours

Ce fichier transforme une commande courte (« ajoute 10 concours », « supprime le cours X »,
« corrige l'énoncé de Y »…) en procédure complète. **Claude : quand une demande correspond à une
ligne du tableau ci-dessous, lis la recette correspondante et exécute-la de bout en bout sans
redemander ce qui est déjà défini ici.** Ne pose une question que si la recette dit « demander ».

---

## 0. Sommaire des commandes

| Ce que je tape (exemples) | Recette |
|---|---|
| `ajoute 10 concours` · `ajoute 5 concours Marrakech` · `ajoute des concours MRH 2024` (pioche dans `concours left.md`) · `cherche d'autres concours` (complète ce fichier) | [C1](#c1--ajouter-n-concours-depuis-internet) |
| `ajoute ce concours` + photo / PDF / lien | [C2](#c2--ajouter-un-concours-fourni-photo-pdf-lien) |
| `ajoute 10 concours licence d'excellence` · `ajoute des LE CCA` | [C9](#c9--concours-de-licence-dexcellence) |
| `ajoute 10 concours de droit` · `ajoute des concours master droit` · `ajoute ce sujet de droit` | [C11](#c11--concours-de-master-en-droit) |
| `ajoute 10 sujets CNAEM` · `ajoute les sujets ECT` · `ajoute le CNAEM ECS 2019` · `continue la prépa` | [C13](#c13--sujets-du-cnaem-classes-prépa-ect--ecs) |
| `corrige le concours X` · `ajoute les corrigés manquants` · `ajoute 10 corrigés` | [C3](#c3--rédiger-ou-refaire-un-corrigé) |
| `corrige l'énoncé de X` · `vérifie l'extrait de X` · `retranscris X` | [C4](#c4--corriger-un-énoncé--un-extrait) |
| `modifie le concours X : …` | [C5](#c5--modifier-un-concours) |
| `supprime le concours X` | [C6](#c6--supprimer-un-concours) |
| `crée un concours blanc <master> <fac>` | [C7](#c7--concours-blanc) |
| `fais le design du QCM X` · `c'est un QCM` · `mets en forme tous les QCM` | [C10](#c10--mise-en-forme-des-qcm-options-en-cases) |
| `nettoie la base concours` · `normalise les villes / établissements` | [C8](#c8--nettoyer--normaliser-la-base-concours) |
| `ajoute le cours <module>` · `ajoute les cours du S3` | [K1](#k1--ajouter-un-cours-licence-fsjes) |
| `complète le cours X par chapitres` · `ajoute QCM / résumés au cours X` | [K2](#k2--compléter-un-cours-par-chapitres) |
| `modifie / réécris le cours X` · `supprime le cours X` | [K3](#k3--modifier-ou-supprimer-un-cours) |
| `ajoute le cours de droit <module>` · `ajoute les cours du tronc commun droit` · `ajoute les cours S2 de droit` | [K5](#k5--cours-de-droit-fsjp-ex-fsjes) |
| `rédige les chapitres Bac de <matière> <niveau>` | [B1](#b1--rédiger-des-chapitres-bac) |
| `ajoute les nationaux (bac)` · `ajoute les nationaux 2026` | [B2](#b2--examens-nationaux-2ème-bac) |
| `ajoute une évaluation <module>` · `ajoute un QCM de 100 questions en X` | [E1](#e1--ajouter-une-évaluation-qcm) |
| `modifie / supprime l'évaluation X` · `corrige la question N de X` | [E2](#e2--modifier-ou-supprimer-une-évaluation) |
| `ajoute un article sur …` · `ajoute 3 articles blog` | [A1](#a1--ajouter-un-article-de-blog) |
| `mets à jour l'article X` · `supprime l'article X` | [A2](#a2--modifier-ou-supprimer-un-article) |
| `fais le même cahier PDF pour <master> <fac>` · `cahier de préparation + article` | [A3](#a3--cahier-de-préparation-pdf--article--fais-le-même-cahier-pour-master-fac-) |
| `ajoute une news …` · `supprime la news X` · `lance le scraper news` | [N1](#n1--news-concours-ouverts) |
| `ajoute un cahier à la boutique` · `mets en promo le cahier X` · `retire le cahier X` | [V1](#v1--boutique-cahiers-commandés-sur-whatsapp) |
| `fais un cahier de préparation de <module>` · `cahier à vendre` · `exemplaire au nom de X` | [V2](#v2--cahier-payant-en-pdf) |
| `fais le poster du cahier X` · `change le poster` | [V3](#v3--posters-dun-cahier) |
| `cahier de préparation au concours du Master X` · `fais le même cahier Master pour X` · `fais comme le cahier CCA pour le Master X` | [V4](#v4--cahier-de-préparation-à-un-concours-de-master--cahier-master-cca--fais-le-même-pour-le-master-x-) |
| `poste les concours` · `prépare les posts Instagram / Facebook` · `carrousels de la semaine` | [R1](#r1--carrousels-instagram--facebook-des-concours) |
| `on commence une vidéo sur …` · `voilà l'audio` · `idées de vidéos` · propriétés d'une vidéo | voir [`promo-video/BANQUE_PROMPTS_VIDEO.md`](promo-video/BANQUE_PROMPTS_VIDEO.md) (script ElevenLabs puis stop ; vidéo à l'arrivée de l'audio) |
| `supprime X` (sans préciser le type) | [S1](#s1--suppression-générique) |
| `ajoute une section <public>` | [X1](#x1--ajouter-une-section-un-espace) |
| `ajoute un emplacement de pub` · `déplace la pub de X` | [X3](#x3--emplacements-publicitaires-adsense) |
| `ajoute le compte X au plan comptable` · `explique le compte X` · `corrige l'intitulé du compte X` | [X5](#x5--plan-comptable-marocain-plan-comptable) |
| `mets la chaîne WhatsApp sur X` · `change le lien de la chaîne` | [X4](#x4--chaîne-whatsapp-sur-le-site) |
| `état des lieux` · `audit du contenu` · `qu'est-ce qui manque ?` | [M1](#m1--état-des-lieux-du-contenu) |
| `check GEO` · `audit GEO` · `visibilité IA` | [M2](#m2--audit-geo-moteurs-de-réponse-ia) |
| `vérifie` · `publie` · `push` · `déploie` | [P1](#p1--vérifier-committer-publier) |
| `contrôle le cours X` · `vérifie le SEO du cours X` · `vérifie que X suit le système marocain` | [§1.9](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) (`node scripts/controle-cours.mjs X`) |
| `carte du site` · `comment marche le site ?` · `où est X ?` · `quel lien entre A et B ?` · `je suis perdu` | skill `carte-du-site` (`CARTE_DU_SITE.md` / `.html`) |
| `qu'est-ce que ça touche si je change X ?` · `X est utilisé où ?` | skill `impact` |
| `fais le point` · `on en est où ?` · `qu'est-ce que je fais ensuite ?` | skill `point` |

Un nombre dans la commande (« 10 concours », « 3 articles ») = quantité à livrer. Un filtre
(ville, faculté, filière, année, semestre) restreint la sélection. Sans filtre : appliquer les
**priorités par défaut** de la recette.

---

## 1. Règles communes (valent pour toutes les recettes)

### 1.1 Où vivent les données
**GitHub est la base de données.** Le site lit `public/data/*.json` en direct depuis le dépôt ;
`/admin` y écrit par commits. Il n'y a pas d'autre base.

| Contenu | Fichier(s) | Taxonomie / conventions |
|---|---|---|
| Concours | `public/data/concours.json` + miroirs `public/data/extraits/<id>.md`, `public/data/corriges/<id>.md` + scans `public/images/<Ville>/<id>/` | `lib/taxonomy.js` |
| Cours de Droit (S1 → S6, FR/AR) | `public/data/droit.json` + compléments `lib/droitContenu/<id>.js` (déclarés dans `lib/droitContenu/index.js`) | `lib/droitTaxonomy.js`, découpage : `lib/droit.js` (même convention que FSJES) |
| Cours Licence FSJES | `public/data/cours.json` + compléments `lib/fsjesContenu/<module>.js` (déclarés dans `lib/fsjesContenu/index.js`) | `lib/coursTaxonomy.js`, découpage : `lib/fsjesChapitres.js` |
| Cours Bac | `lib/bacContenu/<niveau>/<fichier>.js` (déclarés dans `lib/bacContenu/index.js`) ; surcharges admin dans `public/data/bac.json` | `lib/bacProgramme.js` |
| Examens nationaux Bac | `lib/bacNationaux.json` (catalogue) + PDF `public/bac/nationaux/<se|sgc|commun>/<matière>/<année>-<session>-<sujet|corrige>.pdf` | `lib/bacNationaux.js` |
| Évaluations (QCM) | `public/data/quiz.json` | — |
| Blog | `public/data/blog.json` | `lib/blogTaxonomy.js`, anti-doublon : `lib/blogDuplicates.js` |
| News | `public/data/news.json` (aussi écrit par `scripts/fetch_almaster.py`) | — |
| Plan comptable marocain (`/plan-comptable`) | `lib/planComptable.js` (classes, rubriques, postes, comptes + `NOTES`) | — |
| Boutique (cahiers commandés sur WhatsApp) | `public/data/boutique.json` + couvertures `public/images/boutique/<id>/` | `lib/boutique.js` |

### 1.2 Écrire dans les JSON
- Toujours via un petit script Node (dans le scratchpad), jamais à la main dans un fichier de 2,5 Mo :
  lire → `JSON.parse` → modifier → `fs.writeFileSync(f, JSON.stringify(data, null, 2) + "\n")`.
  C'est le format canonique du dépôt (LF, indentation 2 ; `core.autocrlf` gère le reste).
- Les longs Markdown (énoncé, corrigé, cours, article) : les rédiger d'abord dans des fichiers `.md`
  du scratchpad, puis les injecter par le script. Évite les erreurs d'échappement.
- Ajouter en **fin de tableau** (l'ordre = ordre d'ajout). Vérifier que l'`id` n'existe pas déjà.
- Après écriture : relire le JSON (`node -e "require('./public/data/X.json')"`) pour garantir qu'il parse.

### 1.3 Qualité du contenu
- Tout en **français** (sauf matières Bac en arabe / anglais), vouvoiement dans les corrigés,
  tutoiement autorisé dans le blog (c'est le ton existant).
- **Contexte marocain** systématique : CGNC/PCGE, CGI et loi de finances de l'année, DOC 1913,
  Constitution 2011, lois 17-95 / 5-96 / 15-89 / 09-08, Bank Al-Maghrib, AMMC, HCP, etc.
- Maths / formules en LaTeX `$...$` et `$$...$$` (rendu KaTeX), tableaux en Markdown.
- PDF : les formules des cours et des concours sont composées par MathJax (`app/_shared/pdfMath.js`) ;
  seules les cellules de tableau, les lignes en arabe et le PDF des évaluations passent en texte lisible
  (`latexToPlainText`). Une commande LaTeX nouvelle dans ce cas : l'ajouter à `COMMANDS` dans `latexPlainText.js`.
- **Jamais de `$` pour une monnaie** : deux `$` dans un même paragraphe deviennent une formule KaTeX
  (« 500 000 $ (1 $ = 9 dh) » devient illisible). Écrire « USD » ou « dollars » (précédent : ACGSI Aïn Chock 2014).
- **Ne jamais inventer** un chiffre, une question ou une donnée illisible : écrire
  `[illisible sur le scan]` ou signaler l'hypothèse retenue. Si le sujet lui-même contient une
  erreur, la signaler et donner les deux lectures (précédent : CCAF 2019 Aïn Sebaâ).
- Vérifier chaque calcul d'un corrigé (refaire les calculs avec Node si besoin).
- **Ne jamais écrire que quelque chose est fait par l'IA** sur le site public : ni « rédigé par IA »,
  ni « avec l'aide d'une intelligence artificielle », ni « relecture humaine recommandée / non
  garantie » (décision du 2026-10-10). Un corrigé est « proposé par SaadConcours », non officiel ;
  pour signaler un doute, écrire « À vérifier, notamment … ». L'IA reste un sujet normal dans les
  énoncés et les cours (marketing, GRH, numérique). Ne pas non plus prétendre à une relecture
  qui n'a pas eu lieu (« relu par un professeur », etc.).

### 1.4 Ne pas casser le site
- Pas de page publique dynamique (`cookies()`, `headers()`, `searchParams`, `force-dynamic`,
  `revalidate` non nul) — voir README, section « une page publique n'invoque pas le Worker ».
- **Jamais une modification qui augmente l'usage Cloudflare** (consigne de Saad, 2026-10-28) : le
  site reste sur le plan gratuit. Avant tout changement, se demander s'il ajoute des invocations du
  Worker (un `fetch("/api/…")` depuis une page publique, une route Next servie à chaque visite, un
  `<Link>` qui précharge le RSC), des fichiers d'assets (limite de 20 000 par déploiement, 7 167
  le 2026-10-27), du poids au Worker (5,3 Mo compressés) ou des écritures KV. Si oui : ne pas le
  faire et le dire. Une page publique lit ce dont elle a besoin au build ou dans `/data/*` (statique).
- Ne pas toucher aux fichiers d'une autre tâche en cours (vérifier `git status` avant de commencer
  et ne committer **que** les fichiers de la recette).

### 1.5 Fin de recette (toujours)
1. Contrôles de la recette + `npm run lint` si du code JS a été touché.
   **Recette qui ajoute ou modifie un cours** (K1, K2, K3, K5, B1, ou `cours.json` / `droit.json` /
   `lib/*Contenu/` touchés) : `npm run dates:contenu` (~2 min, rejoue l'historique Git), puis ajouter
   `lib/datesContenu.json` aux chemins du commit. C'est le `lastmod` du sitemap des chapitres
   (`lib/datesContenu.js`) : un chapitre modifié sans ce passage perd sa date jusqu'au suivant.
   **Recette qui ajoute une route, un fichier de données, un fichier `lib/` ou `scripts/`, ou une
   recette de ce fichier** : `node .claude/skills/carte-du-site/scan.mjs --check` ; s'il signale une
   dérive, compléter `.claude/skills/carte-du-site/sections.json`, relancer sans `--check` et ajouter
   `CARTE_DU_SITE.md` et `CARTE_DU_SITE.html` aux chemins du commit (skill `carte-du-site`).
2. **Commit** sur `main`, **uniquement les chemins de la recette** : `git commit -F msg.txt -- <chemins>`
   (et non `git add` + `git commit`), car l'index peut déjà contenir des fichiers indexés par une
   autre tâche en cours — ils partiraient dans le commit. Vérifier ensuite
   `git show --stat HEAD` : aucune ligne hors de la recette, aucune suppression inattendue.
   Message en français au style du dépôt :
   titre « Ajoute 10 concours d'accès aux masters de la FSJES Aïn Sebaâ », puis corps listant
   les éléments ajoutés et tout problème rencontré (sujet illisible, doublon évité…).
3. **Ne pas pousser** sauf si je dis « publie / push / déploie » (push sur `main` = déploiement
   en production sur Cloudflare) → recette [P1](#p1--vérifier-committer-publier).
4. Compte rendu court : ce qui a été ajouté (liste d'`id`), ce qui a été écarté et pourquoi.

### 1.6 AdSense : jamais de « low value content »
Le site a été refusé par AdSense pour « low value content ». Les causes, corrigées le 2026-09-24 :
289 pages d'examen réduites à un lien PDF, 172 pages de 1ère Bac « en préparation », des devoirs
« Bientôt », une boutique vide, une section news copiée automatiquement d'almaster-maroc.com.
**Un `noindex` ne suffit pas** : la relecture suit les liens du site, qu'ils soient indexés ou non.
- Aucune page vide et aucun lien vers une page vide : pas de badge « Bientôt », pas d'onglet
  « en préparation ». Un chapitre non rédigé n'a pas de page ; un niveau Bac ne passe à
  `available: true` (`lib/bacProgramme.js`) que quand ses matières ont des chapitres rédigés.
- Pas une page par fichier : un PDF ou une image se liste sur la page qui lui donne un contexte
  (ex. examens nationaux sur la page de la matière), jamais seul sur sa page.
- Pas de contenu copié ou récupéré automatiquement d'un autre site (scraping), sous aucune forme.
- Pas de gabarit recyclé d'une page à l'autre (voir A1 pour le blog).
- **Un seul cours par matière sur tout le site** (décision du 2026-10-15) : une matière déjà
  traitée dans un espace (Licence FSJES, Droit, Bac) n'est jamais réécrite dans un autre,
  même avec d'autres exemples. Deux cours proches sur le même programme = contenu en double aux
  yeux d'AdSense. L'espace qui arrive en second **renvoie** au cours existant (Droit : champ
  `renvoi`, recette K5) ; seul un module propre à l'espace se rédige. Mesuré le 2026-10-15 sur
  les deux cours ENCG du S1 récrits « à part » : même plan chapitre par chapitre que le cours
  FSJES et 3 à 7 % de passages identiques (tableaux du CPC, classes du PCGE, formules) — retirés.
- Contrôle : `npm run check` = lint + build + `scripts/audit-contenu.mjs` (aussi lancé en CI). Il
  parcourt le site construit depuis l'accueil et échoue sur une page « Bientôt / en préparation »,
  une page de moins de 120 mots ou un lien interne cassé. **Ne pas l'affaiblir pour le faire
  passer** : corriger la page, ou ne pas la générer et retirer les liens qui y mènent.

### 1.7 SEO : règles fixées par l'audit du 2026-09-26
- Titre ≤ 65 caractères, meta description ≤ 155 : passer par `fitTitle` / `clampDescription`
  (`app/_shared/seoText.js`) plutôt qu'une chaîne libre. Fiches concours : `app/_shared/concoursSeo.js`
  (titres et descriptions uniques, calculés sur toute la liste). Blog : champ `seoTitle` quand le
  titre de l'article dépasse 65 caractères (le H1 garde `title`). Une description de fiche concours
  garde toujours le nom du master (ou son sigle) : la phrase se raccourcit d'abord (« énoncé, corrigé
  et PDF gratuits », « Concours … » sans « Sujet réel du ») ; un doublon ne retouche que le champ en
  double, jamais le titre (2026-10-24). Titre en arabe : 72 caractères (≈ 600 px mesurés, une lettre
  arabe est plus étroite qu'une latine).
- Page d'entrée d'un espace : la requête que tapent les élèves, telle quelle, ouvre le titre **et**
  le H1 (`/cours` → « Cours FSJES … », 2026-10-14), et un bloc `sp-about` en bas de page explique
  l'organisation (semestres, parcours, filières) à partir des données, pas d'un texte figé.
- Chapitres de Droit (2026-10-18) : un titre de chapitre > 65 caractères garde sa tête (avant
  « : ») dans la balise `<title>` ; écrire donc les titres longs en « Tête : détails ». Un module FR
  et son équivalent AR se lient l'un à l'autre (`droitEquivalent`, `lib/droit.js`) : si l'id arabe
  n'est pas l'id français avec `-ar-` avant le semestre, l'ajouter à `EQUIVALENT_AR`.
- Modules de la Licence (`app/cours/[id]/page.js`, 2026-11-22, d'après Search Console et Bing) : titre dans les mots des
  étudiants, « Microéconomie S1 : cours PDF et exercices corrigés » (numéro du module remplacé par le semestre,
  55 caractères au plus pour rester sous les 70 avec « | SaadConcours ») ; description propre au module, remplie de
  ses vrais chapitres jusqu'à 155 caractères, jamais la même phrase gabarit d'un module à l'autre.
  Quand un module a un CTR faible et que son nom long fait perdre « FSJES »/« PDF » au titre (ou que la description
  ne garde qu'un chapitre), lui écrire un titre et une description à la main dans `SEO_MODULE` (même fichier) à
  partir de ses requêtes Search Console (filtre Page) : titre absolu de 70 caractères au plus, sans le suffixe.
  Premier cas : comptagen1 (2026-12-02).
- Pas de balisage `FAQPage` ni `SearchAction` : Google ne les affiche plus pour ce site. Une FAQ
  reste une section visible normale.
- Une page de liste n'envoie au navigateur que les données de ses cartes (`concoursListItem`,
  `blogListItem`) ; le texte intégral se charge à la demande depuis `/data/*.json`.
- Une redirection publique va dans `public/_redirects` (301 servi avant le Worker), jamais dans un
  `redirect()` Next. Le sitemap est publié en fichier statique par `scripts/prerender-to-assets.mjs`.
  Une règle exacte s'ajoute **au-dessus** de la section « Règles à motif » (fin du fichier) : wrangler
  compte comme dynamique (100 au plus) toute règle placée après la première règle à `*` ou `:nom`.
  Cloudflare n'accepte que 301/302/303/307/308 (pas de 410) : une URL retirée dont le contenu vit
  ailleurs se redirige vers cette page, plutôt que de laisser le Worker servir des 404.
- Toute route d'image (`opengraph-image`, icône) porte `dynamic = "force-static"` (+ `generateStaticParams`
  sous un `[id]`), comme les pages : rendue à la demande, elle dépasse les 10 ms de CPU du Worker (5XX).
  Pas de `generateImageMetadata` sous un `[id]` : depuis Next 16, Next ignore alors le
  `generateStaticParams` du fichier et plus aucune image n'est prérendue. Un `alt` propre à la page se
  déclare dans `generateMetadata` (`openGraph.images` et `twitter.images`, voir `app/blog/[id]/page.js`).
- Image de partage : un layout ou une page qui définit `openGraph` sans `images` remplace l'`openGraph`
  du parent et perd l'image du site (`app/opengraph-image.js`) — 5 pages de liste l'ont perdue au
  passage à Next 16. Toujours écrire `images: ["/opengraph-image"]` (ou l'image propre à la page).
- Depuis le 2026-12-06, les images `opengraph-image` sont publiées en assets statiques
  (`scripts/prerender-to-assets.mjs`) et typées `image/png` par `public/_headers` : servies par le Worker,
  elles tombaient en 1102 à froid et WhatsApp/Facebook affichaient à la place les logos des universités
  de l'accueil. Une nouvelle image de partage doit donc garder le chemin `…/opengraph-image`.
- Pages de confiance : `/a-propos` (éditeur : Saad), `/contact`, `/confidentialite`,
  `/mentions-legales`, toutes liées depuis le pied de page. Les tenir exactes quand le site change.
- Pas de meta description gabarit identique d'une page à l'autre (audit Search Console du 2026-11-06) :
  une description dit ce que la page enseigne. Chapitres Bac : `app/_shared/bacSeo.js` les tire des
  titres `##`/`###` du cours ; un chapitre Bac doit donc avoir des titres de sections parlants.
- Maillage : un bloc « À lire aussi » ou « sujets proches » ne propose pas les mêmes N premiers
  éléments partout — il prend les voisins de la page (`getRelatedPosts`, `app/blog/[id]/page.js`).
  Sinon les éléments suivants ne sont liés que depuis la liste et restent « détectés, non indexés ».
- Une adresse retirée que Googlebot redemande (404 dans Search Console, servie par le Worker) reçoit
  une règle dans `public/_redirects` vers la page qui la remplace (ex. anciennes images de partage
  `/blog/:id/opengraph-image/og`, 2026-11-06).

### 1.8 GEO (moteurs de réponse IA) : règles fixées par l'audit du 2026-10-02
- Chaque type de fiche publique a son JSON-LD + `BreadcrumbList` (concours, chapitres FSJES et Bac,
  matières, blog, QCM). Un nouveau type de page en reçoit un sur le même modèle.
- `public/llms.txt` est écrit à la main : ses chiffres sont des planchers (« plus de 270 sujets »).
  Le mettre à jour quand un module ou une matière s'ajoute, ou quand un plancher est largement dépassé.
  Ne jamais y écrire « chaque sujet a un corrigé » : vérifier la part réelle (`corrige_md`) ; dire
  que la boutique est payante (le reste est gratuit).
- IndexNow part tout seul à chaque déploiement (`scripts/indexnow.mjs`, étape du workflow de
  déploiement) : ne pas supprimer la clé `public/e657fda819c595e0829622889594962d.txt`.
- `robots.txt` autorise les crawlers IA : ne jamais les bloquer. Les nommer explicitement quand un
  nouveau apparaît (ajoutés le 2026-11-06 : Claude-SearchBot, Claude-User, Perplexity-User,
  Applebot-Extended).
- Le JSON-LD `WebSite` (`app/layout.js`) porte `alternateName` (« Saad Concours », 2e requête de
  marque) et renvoie à l'organisation par `publisher.@id` : ne pas les retirer.

### 1.9 Contrôle d'un cours avant publication : SEO + système marocain (2026-12-06)
**Obligatoire** pour toute recette qui ajoute ou modifie un cours (K1, K2, K3, K5, B1, cours de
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
node scripts/controle-cours.mjs <id du module>            # cours.json, droit.json, prepa.json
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

## C. CONCOURS

### Schéma d'une entrée `concours.json`
```json
{
  "id": "2024_Rabat_FSJES_Agdal_GFCF",
  "annee": "2024",
  "ville": "Rabat",
  "etablissement": "FSJES Agdal",
  "filiere": "Finance d'Entreprise & Ingénierie Financière",
  "master_reel": "Gestion Financière et Comptabilité Financière",
  "modules": ["Comptabilité Générale", "Mathématiques Financières"],
  "difficulte": "3/5",
  "notions_cles": "Résumé en 2-4 phrases : format de l'épreuve, durée, thèmes et notions testées.",
  "enonce_md": "…énoncé transcrit…",
  "corrige_md": "> Corrigé indicatif rédigé par SaadConcours …",
  "source": "- fsjesmaster.com — <titre de la page> : <url>",
  "images": ["images/Rabat/2024_Rabat_FSJES_Agdal_GFCF/2024_Rabat_FSJES_Agdal_GFCF_p1.webp"],
  "categorie": "FCA",
  "niveau": "licence_excellence",
  "date_ajout": "AAAA-MM-JJ"
}
```
Règles des champs :
- `id` : `<annee>_<Ville sans accent ni espace>_<Etab>_<Master abrégé>` (ex. `2019_Casablanca_FSJES_AinSebaa_CCAF`).
  Année inconnue → préfixe `SD_`. Doublon de même master/année → suffixe `2`.
- `annee` : année de la session (celle du concours, pas de l'année universitaire suivante).
- `ville` : **forme accentuée** (`Meknès`, `Kénitra`, `Tétouan`, `Béni Mellal`, `El Jadida`, `Fès`, `Salé`).
  Le dossier d'images, lui, suit la valeur exacte de `ville`.
- `etablissement` : réutiliser **l'orthographe déjà présente** en base pour cette faculté
  (`node` : lister les valeurs distinctes avant d'écrire). Ex. `FSJES Ain Chock`, `FSJES Ain Sebaâ`, `FSJES Agdal`.
- `filiere` : **exactement** une sous-filière de `lib/taxonomy.js` ; `categorie` = son code
  (FCA, MRH, MCL, EAPP, EDMQ, DRT). Elle range le sujet dans son hub de master
  (`/concours/master/<slug>`, `lib/concoursHubs.js`) : jamais l'intitulé du master ici, il va dans
  `master_reel` (45 sujets corrigés le 2026-10-29).
- `master_reel` : intitulé officiel du master tel qu'écrit sur le sujet.
- `difficulte` : `"1/5"` à `"5/5"` (jugée sur la longueur, la technicité, le barème négatif).
- `source` : format `- <site> — <titre de la page> : <url>` ; sujet fourni par moi → `- Lien / origine du sujet : https://saadconcours.space`.
  **Donnée interne, jamais publiée** (depuis le 2026-09-26) : ni sur la fiche, ni dans le PDF, ni en
  JSON-LD. Même règle dans le texte : ne pas nommer le site d'origine dans `enonce_md` / `corrige_md`
  (écrire « une version publiée en ligne », « un corrigé publié en ligne »).
- `date_ajout` : date du jour.
- `date_maj` : date du jour quand une fiche existante change de façon visible (titre, énoncé, corrigé,
  scans ; recettes C3, C4, C5). Sert de `lastmod` au sitemap et de `dateModified` au JSON-LD : sans elle,
  Google ne sait pas qu'une page a changé. La console la pose seule (`updateConcours`, `lib/store.js`) ;
  un script qui modifie `concours.json` doit la poser lui-même.
- `niveau` : **absent pour un concours de Master** ; `"licence_excellence"` pour un concours d'accès à une
  licence d'excellence (voir [C9](#c9--concours-de-licence-dexcellence)). Source de vérité : `lib/concoursNiveaux.js`.

> **Brouillon** : `"statut": "brouillon"` masque un concours sur tout le site (liste, fiche, sitemap, accueil). Absence du champ = publié. Ne pas le poser sur un concours ajouté par recette, sauf demande explicite.

### Format de `enonce_md`
- En-tête en gras : université — faculté ; master + année universitaire ; date, durée, nature de l'épreuve.
- Consignes en italique, barème si présent, numérotation **identique au sujet**.
- QCM : `**Question N :** …` (ou `**N.** …`) puis options `a)`, `b)`… (ou `A)`, `a.`) **une par ligne,
  chacune avec sa lettre**. C'est ce qui les affiche en cases sur la fiche (voir [C10](#c10--mise-en-forme-des-qcm-options-en-cases)) :
  jamais d'options séparées par « / », de cases ☐ ou de tirets sans lettre, jamais deux options sur
  une même ligne, et une proposition illisible s'écrit `c) *[absente du scan]*` plutôt que d'être sautée.
- Tableaux du sujet → tableaux Markdown. Pas de réponse dans l'énoncé.

### Format de `corrige_md`
- Toujours commencer par le bandeau :
  `> Corrigé indicatif rédigé par SaadConcours, pas une correction officielle de <établissement>. …`
- QCM : pour chaque question, la bonne lettre en gras + justification courte (calcul ou règle).
- Exercices : démarche → calculs posés → résultat encadré en gras → piège à éviter.
- Dissertation : plan détaillé (introduction avec accroche/définitions/problématique/annonce,
  parties, conclusion) avec exemples marocains, pas une copie rédigée.
- Barème négatif : le rappeler et conseiller la stratégie de réponse.

### Scans (images)
- **Règle absolue (à ma demande, 2026-10-06)** : un scan publié ne porte **que mon filigrane**
  saadconcours.space. Tout autre filigrane, logo ou adresse de site est effacé avant publication,
  **en priorité ceux de fsjesmaster** (« www.fsjesmaster.com », « masterfsjes.blogspot.com », en
  noir, gris, blanc, rose ou en diagonale), puis ceux des autres sites, profs ou groupes WhatsApp.
  Méthodes ci-dessous (`nettoyer-scans.mjs`, effacement sur la photo d'origine,
  `recomposer-scan.mjs`). Chaque page est relue à l'œil après traitement ; un scan dont la marque
  d'un tiers reste visible n'est pas publié en l'état : reprendre le nettoyage, et à défaut le
  signaler dans le compte rendu.
  **Seule exception, à ma demande (2026-10-06)** : `2025_Rabat_FSJESAgdal_MSRH` garde le filigrane
  « LAGRANE SAID » (et sa ligne WhatsApp en bas de la page 4) sous le mien. Ne pas le nettoyer lors
  d'un passage sur toute la base ; l'exception ne vaut pour aucun autre sujet.
- **Lisibilité d'abord (à ma demande, 2026-10-07) : je veux voir le scan, jamais un scan blanchi.**
  Le texte publié doit être **au moins aussi noir et lisible que sur la photo d'origine**, sur
  chaque ligne. Une page où des mots pâlissent ou disparaissent ne part pas, même sans filigrane
  tiers. Avant d'écrire dans `public/images`, faire un aperçu (`--sortie=` ou le scratchpad), le
  comparer à la photo page par page, et en cas de doute garder le texte, quitte à laisser des
  traces pâles du filigrane (à signaler dans le compte rendu). Si l'effacement du filigrane et
  la lisibilité s'opposent, **la lisibilité gagne**.
  Précédent : EMS Aït Melloul 2024. Avec `nettoyer-scans.mjs` et `"seuil": 200`, la page 1 (photo
  grise, impression pâle, surligneur jaune, stylo bleu) ressortait illisible. Ce type de photo
  passe par `node scripts/nettoyer-photo.mjs <photo> <scratchpad>/<id>_pN.png "<zones>" [blanc]
  [noir]`, puis `filigrane-scans.mjs`. Ce script ne prend pas de seuil fixe : canal max (le jaune
  disparaît), fond égalisé, stylo bleu effacé, encre foncée par une courbe. La ligne
  « www.fsjesmaster.com » du bas s'efface par les rectangles `zones`. Réglage 200 / 130 par défaut
  (le filigrane gris en diagonale disparaît) ; 212 / 165 pour une impression pâle.
- Convertir **et filigraner** en une étape (depuis le 2026-10-04, à ma demande) :
  `node scripts/filigrane-scans.mjs <photo> public/images/<ville>/<id>/<id>_p1.webp [<photo2> …_p2.webp]`
  (webp, largeur max 1600 px, qualité 80, « saadconcours.space » en diagonale discrète + étiquette
  en bas à droite, posée sur une bande blanche ajoutée sous la feuille pour ne jamais masquer le
  sujet — précédent : MRH Aïn Sebaâ 2022, options de la Q26 cachées). Toujours partir de la photo
  d'origine, jamais d'un webp déjà filigrané. `--recadrer` ne rogne pas le côté où la feuille sort
  déjà du cadre (le texte y touche le bord).
  Photo d'une feuille posée sur une table ou prise de travers : ajouter `--rotation=90` (ou 180,
  270, sens horaire) et `--recadrer` (ne garde que la feuille). Vérifier le résultat sur un aperçu :
  une colonne coupée = feuille trop ombrée, ajuster le seuil « papier » du script
  (précédent : AIF Aïn Chock 2026).
  Nom : `<id>_p1.webp`, `<id>_p2.webp`… dans `public/images/<ville>/<id>/`.
- Ne garder que les pages du sujet (pas les logos, pubs, bannières du site source).
- Scans repris d'un autre site (avec son accord), qui portent son filigrane : depuis le 2026-10-04,
  `node scripts/nettoyer-scans.mjs public/images/<ville>/<id>/<id>_p1.webp […]` écrase le fichier
  par une version nettoyée puis filigranée : fond égalisé en niveaux de gris, filigranes clairs ou
  colorés effacés, ligne « www.fsjesmaster.com » repérée par comparaison au modèle
  `scripts/nettoyer-scans.fsjesmaster.png` puis blanchie, recadrage, puis `filigraner()`.
  Les images qui portent déjà l'étiquette saadconcours.space sont ignorées (pas de double filigrane).
  Relire les zones effacées (le script les affiche) : une ligne du sujet effacée → `"bande": false`
  dans `scripts/nettoyer-scans.exceptions.json` ; une marque floue ratée et vérifiée à l'œil →
  `"seuilBande": 0.33`. Limites : un filigrane en diagonale aussi foncé que le texte reste visible
  en gris clair (seuil 238 ; plus bas, le texte fin des QCM disparaît, précédent CCA Agadir 2019).
  **Texte trop clair** (photo grise, petite ou agrandie, et surtout avec un `seuil` abaissé) : le script
  ne rend noir que ce qui est plus sombre que `noir` (60 par défaut), le reste sort gris pâle. Monter
  `"noir": 170` dans les exceptions fonce l'encre sans faire revenir le filigrane (au-dessus de `seuil`,
  tout reste blanc). Toujours comparer l'aperçu à la photo : le texte doit être aussi noir que l'original
  (précédent : EICSU FEG Marrakech 2026, jugé « très éclairé » après publication).
  Passage de 2026-10-04 : 684 scans traités, environ 460 marques fsjesmaster effacées, et une
  centaine encore visible (marque collée au texte, petite ou très floue).
  **Ne pas passer `nettoyer-scans.mjs` sur mes propres photos sans filigrane tiers** : son seuil dur
  (238) blanchit le texte fin et les zones ombrées (précédent : GFC Aïn Sebaâ 2026, Q25–Q26 effacées,
  refait le 2026-10-06). Pour une photo de téléphone (ombre, fond de tissu, petite résolution) :
  niveaux de gris, fond égalisé (division par le fond médian/flou à 1/8), courbe douce
  (papier ≥ 0,95 → blanc, ≤ 0,50 → noir, gamma 1,2), netteté σ 1 ; bords sombres reliés au cadre
  effacés ; tissu ou feuille voisine blanchis par un polygone tracé à la main autour de la feuille ;
  redresser l'inclinaison (`rotate` sur fond blanc) ; puis `filigrane-scans.mjs`.
- Photos qui portent le filigrane d'un tiers (ex. « Prof … whatsapp ») **et** des annotations au
  stylo bleu d'un ancien lecteur (soulignements, ratures, chiffres en marge) : même script, avec
  `"encre": true` (efface le stylo bleu) et, sur une photo nette, `"seuil": 200` (filigrane gris plus
  foncé que d'habitude) dans `nettoyer-scans.exceptions.json`. Photo collée dans le chat : la copier
  dans le scratchpad sous le nom `<id>_pN.webp`, puis
  `node scripts/nettoyer-scans.mjs --source=<scratchpad> public/images/<ville>/<id>/<id>_pN.webp`
  (`--sortie=<dossier>` pour un aperçu avant d'écrire). Limites : un stylo qui raye une ligne du sujet
  emporte le haut des lettres, et un stylo noir ne se distingue pas de l'encre imprimée. Reconstituer
  ces passages sur la copie, avant nettoyage, avec les glyphes intacts du même scan (même date ou même
  mot ailleurs sur la page, recalés sur la ligne de base). Un trait de tableau coupé se redessine à
  partir de sa partie intacte ; blanchir les cellules vides où le lecteur a écrit (précédent : AIFF
  Kénitra 2025).
- Pièges vus le 2026-12-04 (lots de 26 concours) :
  - avec `--source=…`, toujours passer le chemin complet `public/images/<ville>/<id>/<id>_pN.webp`.
    Un nom nu écrit l'image nettoyée à la racine du dépôt et laisse le scan brut dans `public/` ;
  - photo teintée (bleue, violette) annoncée « déjà fait » : refaire la source en niveaux de gris à
    partir du canal rouge (`extractChannel("red").normalise({lower:1,upper:55})`), puis relancer ;
  - la bande automatique du bas peut avaler une ligne de texte : `"bande": false` et une zone
    `effacer` serrée autour de la marque, mesurée sur une grille posée sur la photo d'origine ;
  - scans wadifa-info.com : recadrer d'abord le bandeau vert du bas (« wadifa-info.com ») ; ensuite
    le script efface bien le fond (tissu, main qui tient la feuille).

- Filigranes que `nettoyer-scans.mjs` ne voit pas (précédent : 23 concours de Fès, 2026-10-05) :
  « masterfsjes.blogspot.com » **rose** avec un liseré sombre, « www.fsjesmaster.com » en lettres
  **blanches** au milieu de la page, ou en noir gras posé dans un blanc du sujet. Les effacer sur la
  photo d'origine **avant** `nettoyer-scans.mjs --source=…` : pixels roses (r > 120, r − g > 45) ou
  lettres plus claires que le papier, plus leur liseré à 3 px, remplacés par la couleur du papier
  voisin (70e centile, jamais du blanc pur : la photo est grise et un aplat blanc laisse un cadre).
  Seuil du liseré **relatif au papier** (0,72 × papier) : un seuil fixe rate les photos sombres.
  Ne jamais élargir le masque au-delà de 3 px : sur une ligne du sujet, il emporte les mots.
  Marque noire dans un blanc : rectangle serré, rempli de la couleur du papier. Diagonale grise
  restante : `"seuil": 200` dans les exceptions.
- Filigrane en lettres **blanches opaques** posé sur le texte (« Prof … », « whatsapp : 06… ») et logo
  dans un cadre blanc (« L'Agrégé ») : le texte dessous est perdu. `node scripts/recomposer-scan.mjs
  <photo> <scratchpad>/<id>_pN.webp scripts/recomposer-scan/<id>_pN.json` efface les lettres (seuil
  relatif au papier mesuré au-dessus et au-dessous, **jamais** `papier + 10` seul : le fond d'un tableau,
  plus clair que la page, part avec), vide les cellules et lignes touchées, redessine les traits de
  tableau, puis **recompose le texte caché en Times New Roman** (police des sujets FSJES) : ligne de base,
  longueur et inclinaison mesurées sur la photo (`largeur`, `angle`). Ne recomposer qu'un texte lisible en
  partie ou certain (titre, consigne) ; sinon `[illisible sur le scan]` dans l'énoncé. Logo sur un
  encadré tramé : `trame` (répète un morceau de fond sans texte), pas un aplat. Ensuite
  `nettoyer-scans.mjs --source=<scratchpad>`. Précédent : CCA FSJES Fès 2024 (titre du tableau A,
  « Soldes Débiteurs », lignes 1 du T.A.F).

### C1 — Ajouter N concours depuis internet
0. **Réserve d'abord : `concours left.md`** (racine du dépôt). « ajoute N concours » (avec ou sans
   filtre ville / master / année) = prendre les N premières lignes non cochées de ce fichier qui
   correspondent au filtre, **du haut vers le bas** (section 1 = 2018 → 2024 d'abord), sans relancer de
   recherche web. La ligne donne la source : passer directement à l'étape 3 (contrôle anti-doublon,
   surtout le recoupement du texte d), puis 5 → 8. Après l'ajout : cocher et déplacer chaque ligne
   dans « Déjà ajoutés » avec son `id`, ou dans « Écartés » avec la raison, et mettre à jour le
   compteur « Reste ». Ne faire les étapes 1-2 (recherche web) que si la réserve n'a plus assez de
   sujets pour le filtre, ou sur « cherche d'autres concours » : les trouvailles vont alors **dans
   `concours left.md`** (section de la bonne période), puis on présente la liste.
1. **Inventaire** : charger `concours.json`, lister les `source` (URLs) et les couples
   (établissement, master, année) déjà présents.
2. **Collecte** : sources par ordre de préférence : `fsjesmaster.com`, puis `economie-gestion.com`,
   `almaster-maroc.com`, autres. Méthode éprouvée pour fsjesmaster (Python absent de ce poste →
   tout en Node/curl, dans le scratchpad) :
   - index complet : `https://www.fsjesmaster.com/feeds/posts/default?alt=json&max-results=150&start-index=N`
     (N = 1, 151, 301… ≈ 855 articles) ; filtrer les titres « Concours / Exemple » + mots-clés de la filière ;
   - dans chaque page, le sujet est dans `<div class="pS post-body …">` ; ne garder que les `<img>`
     `blogger.googleusercontent.com` en **portrait** (`data-original-width/height` < 0,85 : les carrés
     sont des vignettes de couverture) et remplacer le segment de taille (`/s320-rw/`, `/w…-h…/`) par
     `/s0/` pour la pleine résolution ;
   - page qui répond par une redirection « google.com/sorry » (limitation de débit) : réessayer avec
     `?m=1` et un User-Agent de navigateur. Pour ces articles, le flux JSON ne donne qu'un résumé ;
   - certains articles n'ont que le texte du sujet (pas de scan) : acceptables, `images: []`, à
     défaut de mieux ;
   - écarter les sélections de **doctorat** et les pages « Correction du concours » sans énoncé.
   Autres sources (précédent : recherche CCA Aïn Chock, 2026-10-03) :
   - **Studocu** : curl et WebFetch ne voient qu'une page anti-robot. Ouvrir le document dans le
     navigateur intégré : le texte de chaque page est dans `div.pf` > `div.t` (le lire par
     `textContent`, `innerText` est vide). Les fonds `bg*.png` ne contiennent que les filets, pas
     de scan → `images: []`. Le titre Studocu peut se tromper d'année : se fier à l'en-tête ;
   - blog disparu (ex. fsjesmaroc.info) : passer par `archive.org/wayback/available?url=…` ;
   - **mesconcours.ma** ressaisit des sujets sans scan et mélange des reconstitutions : son
     « CCA Aïn Chock 2022/2023 » est la reconstitution non officielle déjà en base
     (`…_CCA_Entrainement`). Ne rien en tirer sans scan ou autre source qui le confirme.
3. **Priorités par défaut** si je ne filtre pas :
   1. **sous-filières** les moins couvertes : compter `filiere` par sous-filière de
      `lib/taxonomy.js` (beaucoup d'anciennes entrées ont un `filiere` hors taxonomie : les
      rattacher par leur `categorie` et leur intitulé) ;
   2. années récentes d'abord, en couvrant 2010 → 2025 si je le demande ;
   3. villes / facultés peu couvertes (Oujda, Fès, Tanger, Tétouan, Béni Mellal, El Jadida, Settat…).
   **Contrôle anti-doublon obligatoire, avant rédaction** : (a) URL source déjà présente dans un
   champ `source` ; (b) même `id` ; (c) même ville + même année + intitulé de master proche ;
   (d) recoupement du texte : 5-grammes d'une phrase caractéristique de l'énoncé comparés à tous les
   `enonce_md` (> 30 % = doublon). Un score élevé entre deux **sessions différentes** d'une même
   faculté peut venir d'une trame recyclée (même cas, autres montants) : comparer montants et questions
   avant de conclure. S'il s'agit bien de deux épreuves distinctes, garder les deux et le signaler dans
   la fiche (précédent : CCA Aïn Chock 2017 et 2019 formation initiale, 55 % de texte commun).
   Attention aux épreuves communes (Meknès, Kénitra) : le sujet
   général peut déjà exister dans une entrée d'un autre master — c'est l'épreuve de **spécialité**
   qui décide.
4. Écarter : sujets illisibles, simples annonces d'inscription, listes de résultats, doublons.
   Si moins de N sujets valides existent, livrer ce qui existe et le dire.
5. Pour **chaque** sujet retenu : télécharger les scans → effacer les filigranes d'autres sites
   (fsjesmaster surtout) et filigraner saadconcours.space (§ Scans, règle absolue) → lire les images →
   transcrire `enonce_md` → rédiger `corrige_md` (§ formats ci-dessus) → remplir tous les champs.
6. Écrire les N entrées dans `concours.json` + les miroirs `extraits/<id>.md` et
   `corriges/<id>.md` (copie exacte de `enonce_md` / `corrige_md`, terminée par `\n`).
7. Contrôles : chaque `id` unique, `filiere` ∈ taxonomie, `categorie` cohérente, chaque image
   référencée existe sur disque et ne montre aucun filigrane autre que saadconcours.space (vérifié
   à l'œil, page par page), miroirs identiques au JSON, `git diff --numstat` de
   `concours.json` = ajouts seulement, JSON valide. Rendu : passer `enonce_md`/`corrige_md` dans
   `marked` (lignes `|…|` non converties en `<table>` = tableau cassé). QCM : `node scripts/audit-qcm.mjs <id>`
   ne doit lister le sujet nulle part (règle de [C10](#c10--mise-en-forme-des-qcm-options-en-cases)). **Avec `GITHUB_TOKEN`
   défini, `npm run dev` ne montre pas les nouvelles fiches** : le site lit alors les données sur
   `raw.githubusercontent.com`, et elles n'apparaissent qu'après le push. Sans jeton (cas de ce poste
   en septembre 2026), `dev` et `build` lisent le dépôt local : `npm run check` contrôle alors les
   nouvelles pages avant le push.
8. Fin de recette (§1.5). Message : « Ajoute N concours … » + liste (master, faculté, année, format d'épreuve).

### C2 — Ajouter un concours fourni (photo, PDF, lien)
Comme C1 étapes 5 → 8, à partir du fichier ou du lien que je donne. Si des infos manquent sur le
sujet (année, faculté), les déduire de l'en-tête ; à défaut, **demander**.
- Photos collées dans le chat : seules celles du **premier message** sont enregistrées sur disque
  (dossier `images/` de la session). Celles envoyées en cours de tâche ne sont lisibles qu'à l'écran :
  transcrire quand même, `images: []`, et le signaler dans `notions_cles` et le compte rendu
  (précédent : AIF Aïn Chock 2025, questionnaires B et C). Pour publier les scans, me demander
  de déposer les fichiers (ex. dans `C:\Users\saad\Downloads`) puis les filigraner.
- **PDF scanné** : sur ce poste, `Read` ne lit pas les pages d'un PDF (pdftoppm absent), et un chemin
  accentué du Bureau (« Document numérisé 23.pdf ») peut être introuvable pour lui. Copier le PDF dans
  le scratchpad avec un joker Bash (`cp ~/Desktop/Document\ num*23.pdf …`), puis extraire en Node les
  flux `/Subtype /Image` en `DCTDecode` (un JPEG par page, `/Length` donne la taille) et les lire.
  Scan à plat sans filigrane tiers : `filigrane-scans.mjs --recadrer` directement sur ces JPEG
  (précédent : LCI FP Larache 2025).
- **Sujet déjà en base** (même faculté, master, année, mêmes questions) : ne pas créer de doublon.
  Compléter la fiche existante : remplacer ses scans par les photos fournies (filigranées, recadrées ;
  surtout si les anciens portent le filigrane d'un autre site), relire l'énoncé, rédiger le corrigé
  s'il manque. Vérifier aussi le miroir `corriges/<id>.md` : il peut contenir un brouillon absent
  du JSON (précédent : MRH Aïn Sebaâ 2022).
- Faculté absente de l'en-tête : la déduire des questions reprises d'une session déjà en base
  (précédent : MRH Aïn Sebaâ 2025, Q41 à Q50 identiques à 2018 et 2023) ou du master déjà rattaché
  (AIF → Aïn Chock), et le dire dans le bandeau du corrigé.
- Ne pas mentionner le questionnaire (A, B…) quand une seule version de la session est en base,
  sauf demande.
- Plusieurs questionnaires (A, B, C…) d'une même session = textes différents → une fiche chacun
  (`…_AIF`, `…_AIF2`), chacune renvoyant à l'autre dans `notions_cles`.

### C3 — Rédiger ou refaire un corrigé
- `corrige le concours X` : relire les scans **et** `enonce_md`, rédiger/refaire `corrige_md`,
  mettre à jour `corriges/<id>.md`.
- `ajoute les corrigés manquants` / `ajoute N corrigés` : lister les entrées sans `corrige_md`,
  traiter en priorité les plus récentes et les QCM/exercices chiffrés (les plus demandés).
- Tous les calculs vérifiés ; incohérences du sujet signalées dans le corrigé.

### C4 — Corriger un énoncé / un extrait
1. Rouvrir les scans de `images` et comparer ligne à ligne avec `enonce_md`.
2. Corriger fautes de transcription, chiffres, numérotation, tableaux, questions manquantes.
3. Mettre à jour `extraits/<id>.md` ; si un chiffre corrigé change une réponse, mettre aussi à jour
   `corrige_md` + `corriges/<id>.md`.
4. Commit : « Corrige l'énoncé du concours <master> <faculté> <année> » + liste des corrections.
- `vérifie tous les extraits` : contrôle mécanique d'abord (miroir `.md` ≠ JSON, énoncé vide,
  images manquantes), puis relecture des cas suspects.

### C5 — Modifier un concours
Appliquer la modification demandée à l'entrée ; si `enonce_md` ou `corrige_md` change, réécrire
le miroir correspondant ; si `id` ou `ville` change, déplacer le dossier d'images et mettre à jour
`images`.

### C6 — Supprimer un concours
1. Retrouver l'entrée (par `id`, ou par description → **montrer l'`id` trouvé avant de supprimer**
   s'il y a plusieurs candidats).
2. Retirer l'entrée de `concours.json`, supprimer `extraits/<id>.md`, `corriges/<id>.md` et
   `public/images/<ville>/<id>/`.
3. Chercher les liens vers `/concours/<id>` dans `blog.json` et les signaler/corriger.
4. L'URL était indexée : ajouter `/concours/<id> /concours/<id gardé ou page liste> 301` dans
   `public/_redirects` (redirection servie par Cloudflare avant le Worker, jamais un `redirect()` Next).
   **Ses scans aussi** : une règle par image, `/images/<Ville>/<id>/<id>_pN.webp` vers la même page
   de la fiche gardée (ou vers la fiche si elle a moins de pages), chemin encodé (`Mekn%C3%A8s`) —
   Googlebot-Image redemandait encore les scans des 12 doublons un mois après (404, 2026-10-22).
5. Commit : « Supprime le concours <id> » + raison.

**Doublons** (`supprime les doublons`) : ne jamais se fier au seul titre. Un doublon = même
épreuve publiée deux fois : scans identiques octet pour octet (hash), même URL source, énoncé
recouvert à > 75 % (bardeaux de 5 mots). Des masters d'une même faculté qui partagent **une**
page de tronc commun (Meknès 2022/2023) ne sont pas des doublons, ni deux sujets de même titre
dont les textes diffèrent (`SD_…AinChock_CCA` / `CCA2`). Une session qui reprend une partie des
questions d'une autre année n'est pas un doublon non plus : on la garde (décision du 2026-10-11). Garder la fiche au corrigé le plus
complet et à la source la plus précise ; montrer la liste avant de supprimer (précédent :
12 doublons supprimés le 2026-09-26).

### C7 — Concours blanc
- Construit à partir de l'**analyse de fréquence** des modules sur les sessions réelles du même
  master en base (précédent : `2026_Rabat_FSJESAgdal_GFCF_ConcoursBlancSaadConcours`).
- `id` : `<annee>_<Ville>_<Etab>_<Master>_ConcoursBlancSaadConcours`, `source` :
  `- Sujet original conçu par SaadConcours (pas un sujet officiel de la <fac>) : …`, `images: []`.
- Même format de questions que le vrai concours (QCM, barème, durée), corrigé complet.
- Mettre à jour l'article de blog de préparation du master s'il existe.

### C8 — Nettoyer / normaliser la base concours
Problèmes connus : villes en double (`Meknes`/`Meknès`, `Kenitra`/`Kénitra`, `Tetouan`/`Tétouan`,
`ElJadida`/`El Jadida`, `BeniMellal`/`Béni Mellal`), plusieurs orthographes d'un même établissement
(Aïn Sebaâ), `difficulte` vide.
1. Produire d'abord un **rapport** (valeurs distinctes + nombre d'entrées) et le montrer.
2. Après accord : normaliser `ville`/`etablissement` **sans changer les `id`** ni les chemins
   d'images (les chemins restent valides tels quels).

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

### C10 — Mise en forme des QCM (options en cases)
**Le design de référence** : `/concours/2026_Rabat_FSJESAgdal_GFCF_ConcoursBlancSaadConcours`, où
chaque proposition est une case encadrée avec sa lettre (`li.qcm-opt`, styles `.enonce-content
li.qcm-opt` dans `app/globals.css`). Ce n'est pas une mise en page à écrire à la main : la fiche
(`app/concours/[id]/page.js`) passe l'énoncé dans `formatQCM(md, { tagChoices: true })` puis
`markQcmOptions` (`app/_shared/concoursFormat.js`), qui encadrent automatiquement les options d'un
sujet reconnu comme QCM. **Le travail consiste donc à écrire l'énoncé dans un format que le
formateur reconnaît** (règle « QCM » du § Format de `enonce_md`), jamais à ajouter du HTML.

Ce que le formateur reconnaît (depuis le 2026-10-06) :
- options lettrées `a)` `A)` `a.` `a:` `a -`, une par ligne, ou plusieurs sur une ligne quand il y en a
  au moins trois (« a) … b) … c) … ») ; lignes vides entre options acceptées (précédent : GFC Aïn
  Sebaâ 2025, options séparées par des lignes vides, **0 case** sur la fiche avant correction) ;
- un sujet est un QCM s'il a au moins 5 jeux de 3 options ou plus ; ses questions à deux
  propositions (Vrai / Faux, a/b) sont alors encadrées aussi, sauf en retrait (sous-questions
  d'exercice) ;
- lettres dans le désordre (« c, e, d, b, a ») ou suite d'une question précédente (« e, f, g, h »)
  acceptées. Une lettre qui se répète ouvre un nouveau jeu (précédent : MRH Aïn Sebaâ 2025 Q43,
  « a, A, B, C » imprimé ainsi, la première option reste hors case).

Recette `fais le design du QCM X` / `c'est un QCM` (souvent avec l'en-tête d'un sujet collé) :
1. Retrouver la fiche (établissement, master, année), `node scripts/audit-qcm.mjs <id>`.
2. Fiche listée en « QCM sans cases » : réécrire les options au bon format. Cas déjà rencontrés :
   options séparées par « / » sur la ligne de la question (CCA Souissi 2020), cases ☐ (Marketing
   ENCG El Jadida 2023), tirets sans lettre et options en tableau `| a. … | b. … |` (Actuariat ENCG
   Casablanca 2022 ; attention aux puces qui ne sont pas des options, ex. « aux conditions
   suivantes : - 12 % … »), **options absentes de l'énoncé** (Actuariat Aïn Sebaâ 2017 : les relire
   sur les scans, recette C4). Garder les lettres du sujet. Numéros de question en `**N.**` plutôt
   qu'en `N.` en début de ligne (sinon Markdown en fait une liste numérotée).
3. Fiche listée en « options hors case » : regarder chaque ligne affichée. Deux options collées
   sur une ligne (« a) Oui  b) Non ») → une par ligne. Sous-questions d'exercice en retrait, sujet
   tronqué (une seule option) : normal, ne rien faire.
4. Si des lettres apparaissent ou changent, relire le corrigé (JSON **et** `corriges/<id>.md`, qui
   peut porter un corrigé absent du JSON) : il doit citer les bonnes lettres. Un corrigé rédigé
   sans les options peut citer des lettres fausses (précédent : Actuariat Aïn Sebaâ 2017, refait).
5. Contrôle de rendu sans serveur : `formatQCM` + `marked` + `markQcmOptions` sur l'énoncé, compter
   `class="qcm-opt"`. Le `npm run dev` d'une autre conversation qui tourne dans le même dossier
   partage `.next` : un second serveur y renvoie des 404/500 sur les fiches ; ne pas l'arrêter, faire
   le contrôle en Node (bundle `esbuild --loader:.js=jsx`, les modules de `app/_shared` importent du JSX).
6. Fin de recette (§1.5). Commit : « Met en forme le QCM <master> <faculté> <année> » + ce qui a
   été réécrit.

`mets en forme tous les QCM` : `node scripts/audit-qcm.mjs` sur toute la base, traiter chaque fiche
listée comme ci-dessus. Restent normalement listées (vérifié le 2026-10-06) : 5 études de cas
(Finance et Banque Marrakech 2019, Économétrie Aïn Chock 2023, DEIP Mohammedia 2018, Management
Logistique Tétouan 2019, Finance ENCG Settat, dont le QCM final n'a que 2 questions retrouvées).
Si une règle du formateur change, la mesurer avant/après sur toute la base (nombre de cases par
fiche) : aucune étude de cas ne doit passer en QCM.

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
5. Contrôles et fin de recette comme C1 (`audit-qcm.mjs`, miroirs, rendu, `npm run check`).
   Commit : « Ajoute N concours de Masters de droit … ».

### C12 — Concours de l'enseignement (Taalim) — supprimé
**Espaces ENCG et Taalim supprimés le 2026-10-29** (« delete ENCG and Taalim section, they are unused,
keep Droit — la FSJES, c'est l'économie-gestion et le droit »). Pages, console, données (`encg.json`, les
4 sujets Taalim et leurs scans), niveaux `post_bac` / `taalim` et catégorie ENS retirés ; anciennes adresses en
301 (`public/_redirects`). Les sujets de **Master** passés dans une ENCG restent des concours de Master (C1).
Une demande « ajoute un cours ENCG », « ajoute un concours TAFEM » ou « ajoute un sujet Taalim » : **ne pas
recréer l'espace**, le signaler et demander. Un sujet de Master d'une ENCG suit C1/C2.

### C13 — Sujets du CNAEM (classes prépa ECT / ECS)
Espace **« Prépa ECT / ECS »** (`lib/espaces.js`, clé `prepa`, couleur sky), créé le 2026-11-15 (« on va
commencer à travailler sur classe prépa ECS et ECT », ECT d'abord). Niveau de concours `cnaem`
(`lib/concoursNiveaux.js`, `isCnaem`, `optionCnaem`), liste `/concours/cnaem` (`app/concours/cnaem/page.js`,
avec le tableau des épreuves et coefficients de la notice CNAEM 2024), onglet ouvert au premier sujet publié
(`concours-cnaem`, `lib/contenusPublies.mjs`). Le CNAEM ouvre les 12 ENCG, l'ESCA et Rabat Business School
(1 240 places en 2024) ; l'ISCAE n'y est plus. Précédent : 10 sujets ECT (2026-11-15) — économie-droit 2017
à 2020, maths 2014, 2015, 2017 et 2019, gestion-management-informatique 2019 et 2020.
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
   le commit : contrôle [§1.9](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06)
   (`node scripts/controle-cours.mjs <id>`, programme officiel des CPGE marocaines). Pages
   `/prepa/<option>` (liste), `/prepa/<option>/<cours>` (l'id sans le suffixe d'option) et
   `/prepa/<option>/<cours>/<chapitre>` ; onglets « Cours ECT » et « Cours ECS » de l'espace Prépa, ouverts au
   premier cours publié de l'option (`prepa-cours-<option>`, `lib/contenusPublies.mjs`). Liens : une fiche
   CNAEM ne mène qu'aux cours de prépa de son option (`MOTIFS_PREPA`, `lib/concoursParModule.js`) et un
   cours FSJES ne liste aucun sujet du CNAEM. En-tête, exemples et renvois propres à la prépa (pas de
   « voir le cours de Microéconomie du S2 »). Règle 1.6 : rédiger chaque cours à partir du programme et des
   sujets de la prépa, avec son propre plan et ses propres exemples, jamais en copiant un cours FSJES.
   Précédent (2026-11-21) : `analyse-ect` (Mathématiques : Analyse, 4 chapitres : intégrales, deux
   variables, intégrales généralisées et suites d'intégrales, suites récurrentes et séries) et
   `informatique-gestion-ect` (8 chapitres : SI, Merise, relationnel, 3 chapitres SQL, tableur,
   Scilab/Python ; base fil rouge Atlas Distribution, chaque requête exécutée dans `node:sqlite`). D'abord
   publiés par erreur dans la Licence (chapitres 9 à 12 de `maths_cours`, `infogestion_cours`), retirés le
   même jour avec des 301 vers `/prepa/ect/…` (`public/_redirects`). Dans les gabarits md`…` de compléments,
   aucun backtick : code en blocs `~~~`, formules de tableur en `<code>`, références absolues de tableur
   décrites en phrase (« touche F4 »), jamais avec `$`. Restent à faire, en cours de prépa : algèbre et
   probabilités ECT, économie, droit, gestion, épreuves communes (culture générale, résumé, anglais, arabe),
   puis toute l'option ECS (mathématiques, informatique, HGGMC). Les chapitres « prépa » d'`algebre_cours`
   (FSJES S2, chapitres 8 et 9, ajoutés le 2026-11-16) mélangent encore les deux : à traiter sur décision de Saad.
2. **Source** : groupe-reussite.fr, page « annales concours Maroc CNAEM »
   (`/ressources/annales-concours-maroc-cnaem/`, PDF `…/Annales/concours-maroc/cnaem/cnaem-<epreuve>-ect-<annee>.pdf` ;
   épreuves `eco-droit`, `gest-mana-info`, `maths`, `entreprise-et-enviro-ecs`…). Des PDF arrivent tronqués :
   vérifier `%PDF-` et refaire le `curl` avec `--retry 3` si `pdftotext` échoue. `maths-ect-2018` est un scan
   (pas de texte) ; `maths-ect-2013` est presque vide. Sur ce poste, `pdftotext` (xpdf) n'a ni `-bbox` ni
   `pdftoppm` : les fractions et matrices se reconstituent avec `pdftotext -raw` (ordre des glyphes) et se
   vérifient par le calcul (produits de matrices, totaux d'un bilan qui doivent boucler).
3. **Droits d'auteur** : les articles de presse et extraits d'ouvrages des dossiers documentaires (note de
   synthèse, annexes de gestion) ne sont **pas recopiés** : référence complète + résumé « ce que dit
   l'article (résumé SaadConcours) » avec ses idées et chiffres, dans l'ordre du texte. Le cas de droit, les
   questions et les tableaux de données sont transcrits (reformulés légèrement). Le dire dans `notions_cles`.
4. **Maths** : écrire les sous-questions `**1.a)**`, `**1.b)**`… et jamais `a)` en début de ligne, sinon
   `formatQCM` les prend pour des options de QCM (cases) dès 5 séries. Pas de `$` hors formule, même dans du
   code (`protectMath` le prend pour du LaTeX) : formules de tableur sans références `$A$1`, expliquées en
   phrase. Chaque résultat recalculé en Node ; signaler toute erreur d'énoncé (précédent : 3ᵉ ligne de $A^k$
   fausse en maths 2017).
5. **Corrigés** : note de synthèse = problématique, introduction rédigée, plan à deux parties avec renvois
   « (doc. N) », conclusion de 2-3 lignes, sans connaissance extérieure ; réflexion argumentée = plan détaillé avec
   auteurs et exemples marocains ; droit = faits, problème, règles avec articles vérifiés sur le texte officiel
   (Code du travail, DOC, lois 17-97, 104-12, 15-95…), application, conclusion. Gestion : tableaux de calcul,
   écritures au CGNC avec les comptes du sujet.
6. Écriture par script (fiches en fin de tableau + miroirs `extraits/` et `corriges/`), contrôles de C1
   (rendu `marked`, `$` appariés, `formatQCM` sans `<!--c-->`, `git diff --numstat` = ajouts seuls), puis
   `npm run check`. Mettre à jour la ligne CNAEM de `public/llms.txt` (sessions et épreuves couvertes).
   Suite logique : les épreuves de l'option ECS, puis les épreuves communes (dissertation de culture générale,
   résumé, anglais).

### Schéma d'une entrée `cours.json`
```json
{
  "id": "controlegestion_cours",
  "module": "Contrôle de Gestion",
  "title": "Cours — Contrôle de Gestion (S5)",
  "description": "2-3 phrases : ce que couvre le cours, pour qui.",
  "available": true,
  "category": "compta",
  "parcours": "gestion",
  "filiere": "",
  "semestre": "S5",
  "content": "# 📊 CONTRÔLE DE GESTION — Cours Complet (S5)\n…"
}
```
- `id` : `<module_court>_cours`, minuscules, sans accents.
- `category` : un code de `COURS_CATEGORIES` (`compta`, `finance`, `economie`, `quant`,
  `management`, `marketing`, `droit`, `methodo`).
- `parcours` : `gestion`, `economie` ou `""` (commun) ; `semestre` : `S1`…`S6` ;
  `filiere` (S5-S6 seulement) : `mrh`, `gff`, `mac`, `tba`, `eco_appliquee`, `eil` ou `""`.

### Convention du Markdown `content` (obligatoire — `lib/fsjesChapitres.js` découpe dessus)
```
# <emoji> <MODULE> — Cours Complet (Sx)
> Licence Fondamentale Sciences Économiques et Gestion — Semestre Sx — Système universitaire marocain (LMD)

# PARTIE 1 — <TITRE>            (facultatif, regroupe des chapitres)
# CHAPITRE 1 — <TITRE EN CAPITALES>
…cours : définitions en citation, tableaux, exemples marocains chiffrés…
## ✏️ EXERCICE 1 — <Nom de l'entreprise / thème>
…énoncé…
## ✅ CORRECTION 1
…correction détaillée…

# 🧾 FORMULAIRE
# 📝 CONSEILS POUR L'EXAMEN
```
Chaque chapitre = cours → au moins un exercice → correction détaillée.

### K1 — Ajouter un cours (Licence FSJES)
> **Avant d'écrire** : recherche des polycopiés, TD et examens des professeurs (Google, Scribd, sites
> marocains) et cours bâti dessus, check programme marocain, check comptabilité marocaine, check SEO et minimums
> d'exercices et de détails du [§1.9 0)](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) (règle du 2026-12-07).

1. Vérifier que le module n'existe pas déjà (`module` / `id`), y compris sous un autre intitulé
   dans une autre filière : ne jamais le dupliquer. Mettre `filiere` à `""` (commun au parcours)
   et ajouter une ligne d'en-tête qui donne les deux intitulés. Précédent : « Introduction à
   l'économétrie » (S5 EIL) = `econometrie_cours`, octobre 2026.
   Vérifier aussi `droit.json` : si la matière y a déjà un cours rédigé, ne pas
   en écrire un second (règle 1.6) — me le signaler et proposer de faire de l'un un renvoi.
   Un intitulé peut être couvert par deux modules existants : « Économie internationale » (S5
   Économétrie appliquée) = `introecoint_cours` + `theoriescomint_cours`, passés à `filiere: ""`,
   chacun avec la ligne d'en-tête qui renvoie à l'autre. Filière Économétrie appliquée (S5) publiée
   le 2026-10-14 : `microapprof_cours`, `iaro_cours`, `comptanat_cours` + ces modules communs.
   Une matière déjà traitée comme chapitre d'un autre module : créer le module et y **déplacer** ces
   chapitres (K3, « Séparer un module »), jamais une deuxième version. Le programme national en ligne
   (`tcn_*.pdf` de l'UMI) peut être injoignable : les descriptifs des facultés donnent alors le plan.
   Le tableau de correspondance ancienne / nouvelle licence de la FEG Settat
   (`feg.uh1.ac.ma/wp-content/uploads/2025/10/Tableaux_Correspondance_Modules_Licence-S1-a-S6.pdf`)
   liste les modules de la nouvelle licence Économie du S1 au S6 (sans leur contenu).
   Module voisin de cours existants : n'écrire que l'angle propre au module et renvoyer aux autres.
   Précédent : `ajoute le cours economie d'entreprise s1 economie` (2026-11-09) → `ecoentreprise_cours`
   (S1, parcours économie, 8 chapitres) : angle économique (théories de la firme, gouvernance, VA et
   partage, investissement, financement, croissance et concentration, innovation et
   internationalisation) ; formes juridiques, fonctions et environnement renvoient à
   `introgestion_cours`, production et coûts à `micro2_cours`. Dans un `$$…$$`, pas de « ✔ » :
   écrire `\checkmark`.
   Précédent : `ajoute cours compta general 2 s2 economie et gestion` (2026-11-13) → `comptagen2_cours`
   (S2, `parcours: ""` car module du tronc commun des deux parcours). La maquette `tcn_economie.pdf`
   reprend par erreur le descriptif de Microéconomie 2 sous ce titre : le plan vient de `tcn_gestion.pdf`
   (amortissements, provisions pour dépréciation, provisions pour risques et charges, régularisations des
   charges et des produits, états de synthèse). 11 chapitres ; les chapitres « Rappel » 2 et 3 de
   `comptaapprof_cours` et l'en-tête de `comptagen1_cours` renvoient au nouveau cours. Dégressif : le
   décompte de la durée restante après une première annuité réduite varie selon les facultés ; les
   exercices partent d'une acquisition en janvier ou ne demandent que les premières annuités.
   Précédent : `ajoute cours fiscalite 2 s6 filiere finance` (2026-11-14) → `fiscalite2_cours` « Fiscalité des Entreprises 2 » (S6,
   `filiere: "gff"`, 9 chapitres). « Filière finance » = GFF. Aucun descriptif officiel en ligne : angle
   propre au S6, sans doublon avec `fiscalite_cours` (S5 : TVA, IS, IR salaires) — IR hors salaires
   (revenu global, RNR/RNS, CPU, auto-entrepreneur, agricole, fonciers, capitaux mobiliers, profits
   fonciers), droits d'enregistrement, taxes locales, procédures. Sources vérifiées : texte du CGI 2026
   (PDF complet sur upsilon-consulting.com/documents/cgi-2026-maroc.pdf, extrait avec `pdftotext -enc UTF-8`)
   et loi 47-06 consolidée au 3 juillet 2025 (adala.justice.gov.ma, lois 07-20 et 14-25). Points 2026 :
   charges de famille 600 DH/personne, plafond 3 600 DH (art. 74) ; cessions de parts de sociétés non
   immobilières exonérées de droits d'enregistrement (art. 129-IV-25°) ; TP au taux de la **classe**
   (C3 10 %, C2 20 %, C1 30 %), pas selon le montant de la valeur locative.
   Précédent : `ajoute ce cours Histoire de la pensée économique` (2026-11-15, module repéré dans la
   maquette de la FSJES Mohammedia, fsjesm.ma/12367-2/) → `histpensee_cours` (S3, parcours économie,
   10 chapitres : méthodes, avant l'économie politique avec Ibn Khaldoun, mercantilisme, physiocrates,
   Smith, classiques après Smith, Marx, marginalistes, Keynes, débats contemporains). Les chapitres 8 et 9
   d'`introeco_cours` (« pensée économique ») ont été **déplacés** et répartis dans le nouveau module
   (301 vers les chapitres Smith et Keynes), le chapitre 10 d'introeco est devenu le 8 (même slug) et ses
   renvois pointent vers `/cours/histpensee_cours`. `umi.ac.ma` était injoignable (DNS) : plan classique
   du module, sans descriptif officiel. Un titre de chapitre de plus de 80 caractères donne un slug
   tronqué qui finit par « - » : le raccourcir avant publication.
   Précédent : `Algèbre linéaire prépa` (2026-11-16, demande faite pour l'espace Prépa ECT / ECS) →
   `algebre_cours` « Algèbre Linéaire » (S2, parcours économie, `category: "quant"`, 9 chapitres). Une
   matière de prépa qui existe aussi en licence s'écrit **une fois, en cours FSJES** : ici le module
   « Mathématiques 2 » du S2 Économie (`tcn_economie.pdf` : modèles linéaires d'équilibre, espaces
   vectoriels, applications linéaires, matrices, déterminants, Cramer et Gauss), plus deux chapitres
   d'approfondissement prépa ECT / CNAEM (valeurs propres et diagonalisation ; puissances $A^n$, binôme,
   suites $X_{n+1} = AX_n + B$, point fixe). Le calcul matriciel déjà traité dans `maths_cours` (ch. 7-8 :
   produit, déterminant, comatrice, Cramer, Gauss) est **lié**, pas réécrit. Liens : `MOTIFS` (`algebre_cours`,
   les 4 sujets de maths CNAEM ECT s'y rattachent), paragraphe `sp-about` de `/concours/cnaem`, `llms.txt`.
   Pas d'onglet vers un cours dans l'espace Prépa : `espaceOfPath` donnerait l'espace Prépa à la page du
   cours (href plus long que `/cours`) et changerait l'espace retenu des étudiants de licence.
   Les matrices à diagonaliser sont construites comme $PDP^{-1}$ avec $P$ entière de déterminant ±1
   (inverse entière, calculs faisables à la main), et chaque exemple est vérifié en fractions
   exactes (petit module BigInt dans le scratchpad : produit, inverse, déterminant, rang, puissances).
   Précédent : capture d'écran de la maquette « Semestre 6 » + `ajoute les 5 modules` (2026-11-17) →
   filière Économie internationale et logistique (`parcours: "economie"`, `filiere: "eil"`), 5 modules
   écrits et commités un par un : `logistiqueint_cours` (7 ch. : chaîne logistique, Incoterms 2020,
   maritime, aérien-routier-multimodal, assurance et responsabilité, documents et crédit documentaire,
   entrepôts et coût rendu), `marketingint_cours` (7 ch. : Uppsala/EPRG, culture, sélection des pays,
   modes d'entrée, produit, escalade des prix, distribution-communication), `rologistique_cours` (7 ch.,
   `quant` : modélisation, Wilson et remises, stock de sécurité, prévision, localisation, tournées,
   flots et files), `silogistique_cours` (6 ch. : coup de fouet, GS1/RFID, ERP-MRP, WMS-TMS, EDI et
   PortNet/BADR, tableaux de bord), `entrepreneuriat_cours` (7 ch. en deux `# PARTIE` : entreprendre,
   gérer un projet). Angle propre à chaque module : simplexe, transport, affectation, PERT et compression
   restent dans `iaro_cours` (renvois) ; Wilson part de `comptaana_cours` ; les 4P de `marketing_cours` ;
   statuts et fiscalité de l'auto-entrepreneur alignés sur `droitsocietes_cours` et `fiscalite2_cours`.
   Chiffres vérifiés en ligne : Tanger Med 10,24 millions d'EVP en 2024 ; Convention de Montréal
   26 DTS/kg depuis le 28 décembre 2024 ; adhésion du Maroc aux règles de Hambourg (1981). Tous les
   calculs refaits par script (énumération exhaustive pour sacs à dos, tournées et localisation ;
   Edmonds-Karp pour le flot ; Erlang pour M/M/s ; clés GTIN/SSCC). Assemblage par script
   (`k/<id>/head.md`, `cNN.md`, `sNN.js`, `annexe.md`, `meta.json`) + contrôle automatique (3 exercices
   et 10 QCM par chapitre, descriptions de 100 à 160 caractères, `$` appariés, pas de `*` dans les QCM :
   écrire « quantité économique » plutôt que « Q* »). Liens ajoutés dans les guides blog des masters
   Logistique et Commerce international. Le même jour, la maquette « Semestre 4 » Gestion (4 modules) était
   déjà entièrement couverte : le signaler plutôt que réécrire ; la FSJES Mohammedia y ajoute
   Informatique de gestion et Analyse et traitement des données (non rédigés, à proposer).
   Précédent : `ajoute cours Controle de gestion social s5` (2026-11-17) → `cgsocial_cours` « Contrôle de
   Gestion Sociale » (S5, `parcours: "gestion"`, `filiere: "mrh"`, `category: "management"`, 8 chapitres),
   premier module de la filière MRH. Aucun descriptif détaillé en ligne (la FEG Kénitra, feg.uit.ac.ma, ne
   donne que l'intitulé dans sa maquette MRH, à côté de « Diagnostic et bilan social ») : plan classique
   (missions et système d'information social, effectifs et ETP, mouvements et absentéisme, masse salariale
   et coût employeur, effets niveau, masse, report, GVT et noria, budget et écarts sur effectif, structure
   et salaire moyen, coûts cachés ISEOR et ROI, tableaux de bord, bilan social et audit social). Angle propre,
   avec renvois : processus RH dans `grh_cours`, paie et IR dans `fiscalite_cours`, Code du travail dans
   `droit-social-s3`, budgets et écarts généraux dans `controlegestion_cours`. Charges patronales 2026
   recoupées sur plusieurs sites de paie (CNSS non lisible en ligne) : CNSS 8,98 % plafonnée à 6 000 DH
   (1,05 % court terme dont IPE + 7,93 % long terme), allocations familiales 6,40 %, AMO 4,11 %, TFP 1,60 %,
   soit 21,09 % sous le plafond puis 12,11 % ; SMIG 17,92 DH/h au 1er janvier 2026 (décret 2-25-983). Le
   plafond CNSS s'apprécie sur le brut du mois : un treizième mois ne supporte pas une seconde fois la part
   plafonnée. Le Code du travail n'impose pas de bilan social ; rapport ESG des émetteurs : circulaire
   AMMC 03/19 (publié depuis 2020). `MOTIFS` : gestion sociale, bilan et audit social, masse salariale,
   ressources humaines, GRH. Lien ajouté dans le guide `les_matieres_a_preparer_pour_le_master_grh`.
   Précédent : capture « Semestre 2 » (Économie) + `ajoute cours pour filiere economie` (2026-11-19). Cinq des six
   modules existaient (`stats_cours`, `managementfond_cours`, `algebre_cours` = Mathématiques 2, `comptagen2_cours`,
   `macro1_cours`). Manquait **Microéconomie II** : dans `tcn_economie.pdf`, Micro 1 (S1) = consommateur seul et
   Micro 2 (S2) = producteur (court terme, long terme), marché, CPP, monopole (naturel, bilatéral) ; dans
   `tcn_gestion.pdf`, Micro 1 (S1) couvre tout (consommateur, producteur, CPP, oligopole, monopole) et Micro 2 (S2)
   n'a pas de descriptif. Programme déjà traité aux chapitres 5 à 8 de `micro_cours` : séparation (K3) en
   `micro_cours` « Microéconomie 1 » (S1, commun, ch. 1-4 : marché, élasticités, consommateur) et `micro2_cours`
   « Microéconomie 2 » (S2, `parcours: ""`, `category: "economie"`, 6 chapitres en deux `# PARTIE`) : les 4 chapitres
   déplacés gardent leur titre (301 `/cours/micro_cours/<slug>` → `/cours/micro2_cours/<slug>`, et les 301
   `/encg/microeconomie-s1/…` repointées directement) + 2 chapitres neufs : équilibre du producteur à long terme
   (isocoût, lagrangien, demandes conditionnelles, sentier d'expansion, coût de long terme, substitution) et
   oligopole (HHI, Cournot, Stackelberg, Bertrand, cartel et dilemme du prisonnier, Chamberlin, monopsone et
   monopole bilatéral, transaction carburants du Conseil de la concurrence : 1,84 milliard de DH, 23 novembre 2023).
   Le paragraphe Cournot de l'ancien chapitre 8 renvoie au chapitre 6. En-têtes croisés (« Parcours Gestion : le
   programme du S1 couvre aussi ces chapitres »), renvois mis à jour dans `iaeconum`, `microapprof`, `ecoentreprise`,
   `histpensee`, le guide du S1 Gestion et le cahier boutique. `micro.js` est lu en CRLF par Node : normaliser les fins de ligne en LF avant de chercher les blocs de chapitre. Limite connue : `macro1_cours` (commun depuis le 2026-11-30) est classé
   S1, donc absent du filtre « S2 Économie » (un cours n'a qu'un semestre).
   **Décision de Saad du 2026-12-06** (« pour le site micro 1 contient le consommateur et micro 2 producteur pour
   economie et gestion ») : sur le site, **Microéconomie 1 (S1) = consommateur** et **Microéconomie 2 (S2) =
   producteur**, pour **les deux parcours**. Les en-têtes « Parcours Gestion : le programme du S1 couvre aussi ces
   chapitres » sont retirés (en-têtes de `micro_cours` et `micro2_cours`, guide `comment_valider_le_s1_gestion_fsjes_maroc`).
   Ne plus les réintroduire, même si la maquette Gestion met le producteur en Micro 1.
   Précédent : `Intro au commerce électronique, Étude de marché, CRM, add this` (2026-11-25, modules S5 de la filière
   Commerce et marketing de la FSJES Mohammedia, fsjesm.ma/12367-2/) → 3 cours `filiere: "mac"`, `category: "marketing"`,
   6 chapitres chacun : `ecommerce_cours` (formes, modèle d'affaires et contribution par commande, site et tunnel,
   paiement et paiement à la livraison, e-logistique, droit), `etudemarche_cours` (brief et valeur de l'information,
   documentaire et ratios en chaîne, qualitatif, questionnaire, échantillonnage, khi-deux et rapport), `crm_cours`
   « Gestion de la Relation Client (CRM) » (relationnel, données et loi 09-08, Pareto/RFM/CLV actualisée, NPS et
   attrition, programmes et groupe témoin, outils). Angle propre, avec renvois : le chapitre 2 de `marketing_cours`
   (étude de marché de base), les chapitres 6 (CLV simple) et 8 (SEO, SEA, ROAS) de `marketingop_cours`, `iaeconum_cours`
   (plateformes), `echantillonnage_cours` et `stats_cours`. Loi 31-08 vérifiée sur le texte (pdftotext du PDF de
   mahkamaty.com ; celui d'adala est scanné) : art. 29 (informations de l'offre), 32 (confirmation écrite, au plus tard
   à la livraison), 36 (rétractation 7 jours, 30 sans confirmation, à compter de la réception), 37 (remboursement sous
   15 jours), 38 (exclusions), 39 (exécution sous 30 jours). Quand `cours.json` et `lib/fsjesContenu/index.js` portent
   déjà les changements non commités d'une autre tâche (ici `marchecapitaux_cours`), committer une version construite
   sur `HEAD` (`git show HEAD:<fichier>` → même script d'injection → `git hash-object -w` + `git update-index --cacheinfo`),
   puis `git commit` sans chemin : le travail de l'autre tâche reste intact dans la copie de travail.
   Précédent : `add 2 missing courses` (2026-11-27, sans titre précisé) → deux modules pris dans `courses titles left.md`,
   en privilégiant le tronc commun puis une filière riche en épreuves de concours : `ecomonetaire_cours` « Économie
   Monétaire et Financière » (S4, `parcours: "economie"`, 7 ch. : monnaie, agrégats et contreparties, création monétaire
   et multiplicateur, demande de monnaie, système financier et rationnement, BAM et politique monétaire, crises et
   régulation bancaire) et `tresorerie_cours` « Gestion de Trésorerie » (S6, `filiere: "gff"`, 6 ch. : délais et loi 69-21,
   budget de trésorerie et TVA, dates de valeur et échelle d'intérêts, financements à court terme, placements et
   équilibrage, risques de change et de taux). Le chapitre « change et SMI » prévu pour l'économie monétaire existait déjà
   (ch. 3 et 4 d'`introecoint_cours`) : remplacé par la régulation bancaire, avec renvoi. Ne pas lier un cours non commité
   d'une autre tâche (`marchecapitaux_cours`) : le lien serait cassé dans le build. Repères vérifiés : taux directeur
   2,25 % maintenu le 22 septembre 2026 ; amende 69-21 = taux directeur + 0,85 % par mois supplémentaire ; TVA exigible à
   l'encaissement et déduction au paiement (CGI). `lib/datesContenu.json` du commit = version de `HEAD` + les seules clés
   des nouveaux modules (le fichier régénéré contient aussi les dates du travail non commité de l'autre tâche).
   Précédent : `ajoute 2 cours left` (2026-11-27, même règle) → `analysedonnees_cours` « Analyse et Traitement des
   Données » (S4, `parcours: "gestion"`, `category: "quant"`, 6 ch. : préparation et valeurs aberrantes, matrices de
   corrélations et inertie, ACP choix des axes, ACP interprétation, AFC, CAH et k-means) et `creditbancaire_cours`
   « Crédits Bancaires et Gestion des Risques Crédits » (S6, `filiere: "tba"`, 6 ch. : crédit et risque, demande
   d'entreprise et DSCR, particuliers, garanties, scoring-EL-RAROC, classement et provisions). « Informatique de gestion »
   écartée : le cours existe dans l'espace Prépa ECT (règle 1.6), marqué ↔ dans la liste. Classement et provisions
   vérifiés sur le texte de la circulaire **19/G/2002** (PDF bkam.ma, `pdftotext`) : 90 / 180 / 360 jours, 9 mensualités
   → compromise, contagion sauf particuliers, 20 / 50 / 100 % nets des agios réservés et des garanties, quotités 100 /
   80 / 50 %, hypothèque ramenée à 25 % après 5 ans et 0 % après 10 ans. Circulaire **1/W/2025** (créances sensibles)
   en vigueur le 1er janvier 2027 : seulement présentée, ses taux n'ayant pas été lus sur le texte officiel. Division des
   risques : seule l'annonce de BAM (janvier 2016, 20 % → 15 %) est citée, sans texte en vigueur vérifié. Fin 2025 :
   8,26 % de créances en souffrance, 102,3 milliards de DH (rapport DSB). Calculs (valeurs propres par Jacobi, AFC,
   Ward, k-means, annuités, RAROC) refaits par script.
   Précédent : `ajoute 2 cours left` (2026-11-28) → les deux modules du tronc commun restants (Sociologie, Problèmes
   économiques et sociaux, S4 Économie) ont été écartés car leur programme recoupe largement des cours publiés
   (`sociologieorg_cours`, `ecomaroc_cours`, `macro_cours`, `introeco_cours`) ; de même « Méthodes de prévision » (`stats_cours`
   ch. 6, `econometrie_cours` ch. 8, `rologistique_cours` ch. 4). Ces recoupements sont notés ↔ dans la liste. Modules
   retenus, dans des filières existantes de `LICENCE_FILIERES` (une filière de la maquette absente de la taxonomie, comme
   Politiques économiques et territoires, demanderait d'abord de l'y ajouter) : `macroapprof_cours` « Macroéconomie
   Approfondie » (S6, `filiere: "eco_appliquee"`, `category: "economie"`, 6 ch. : comptabilité de la croissance, Solow, règle
   d'or et convergence, croissance endogène, IS-LM-BP, Barro-Gordon) et `risquebancaire_cours` « Gestion du Risque en Banque
   et Assurance » (S5, `filiere: "tba"`, `category: "finance"`, 6 ch. : cadre prudentiel, VaR, impasses et duration, LCR et
   NSFR, risque opérationnel, assureur et réassurance ; le risque de crédit renvoie à `creditbancaire_cours`). Repères
   vérifiés en ligne : BAM fonds propres de base 9 % et solvabilité 12 % ; LCR par la circulaire 15/G/2013 ; risque
   opérationnel par la 26/G/2006 (indicateur de base, standard, standard alternative) ; SBR de l'ACAPS au 1er janvier
   2027 pour 13 des 25 entreprises ; dirham : panier 60/40 depuis avril 2015, bande de ± 5 % depuis le 9 mars 2020. Non
   vérifié, donc non écrit : un minimum CET1 de 8 % au Maroc, la formule marocaine de la marge de solvabilité des
   assureurs. Assemblage et contrôles par `assemble.mjs` (≥ 1 000 mots par chapitre, 3 exercices, 10 QCM sans `*` ni `$`,
   descriptions de 100 à 160 caractères, `$` appariés, liens `/cours/` existants et commités). Liens ajoutés dans les guides
   blog des masters Économétrie et Banque-assurance.
   Précédent : `ajoute 2 cours left` (2026-11-29) → écartés pour recoupement : Marketing stratégique (`marketing_cours` ch. 3 et 8,
   `managementstrat_cours` ch. 5 à 7), Tests d'hypothèses et Théorie des sondages (`echantillonnage_cours` ch. 2 et 6), Techniques
   du commerce international et Paiements internationaux (`logistiqueint_cours`). Une filière de la maquette Mohammedia se range dans
   la filière la plus proche de `LICENCE_FILIERES`, avec les deux intitulés dans l'en-tête : « Commerce international et
   logistique » → `eil`, « Comptabilité – Finance – Fiscalité » → `gff`. Modules retenus : `achatsint_cours` « Achats et
   Approvisionnements Internationaux » (S5, `filiere: "eil"`, `category: "management"`, 6 ch. : fonction achats et levier, ABC et
   Kraljic, sourcing et grille pondérée, coût total de possession, négociation et contrat, suivi et évaluation des fournisseurs ;
   le coût rendu de `logistiqueint_cours` ch. 7 et la liquidation de `droitdouanier_cours` ch. 3 sont rappelés et liés, pas
   réécrits) et `fintech_cours` « Fintech et Innovations Financières » (S6, `filiere: "gff"`, `category: "finance"`, 6 ch. :
   modèles et écosystème, paiements et établissements de paiement, financement collaboratif, blockchain et crypto-actifs,
   néobanques et assurtech, régulation et regtech ; l'IA reste légère, le module « IA et e-finance » restant à écrire). Repères
   vérifiés : plafonds de la loi 15-18 sur la FAQ de l'AMMC (par projet 450 000 / 3 M / 5 M DH, par contributeur personne
   physique 250 000 / 300 000 / 500 000 DH, cumul 1 M, investisseurs providentiels hors plafonds ; BAM pour don et prêt, AMMC
   pour investissement ; promotion immobilière exclue) ; 13,8 millions de comptes de paiement fin 2024 (BAM) ; acquisition ouverte
   le 1er mai 2025 ; Morocco Fintech Center constitué le 15 janvier 2025. Projet de loi sur les crypto-actifs : présenté comme
   **non publié** au Bulletin officiel, avec « à vérifier » (calendrier non confirmé) ; aucun taux de commission commerçant réel
   n'est cité (taux marqués hypothétiques).
   Précédent : `ajoute 2 cours left` (2026-11-29, deuxième passage) → écartés pour recoupement, en plus des précédents : Transport
   international de marchandises et Fondamentaux de la logistique (`logistiqueint_cours`, `rologistique_cours`), Cadre juridique du
   commerce international (Incoterms et crédit documentaire déjà dans `logistiqueint_cours`), IA et e-finance / IA et e-banque
   (`fintech_cours` ch. 5 et 6, `iaro_cours` ch. 8, scoring de `creditbancaire_cours` ch. 5), Finance et risques (`risquebancaire_cours`).
   Modules retenus, rangés tous deux en `filiere: "eco_appliquee"` (S6, `parcours: "economie"`, `category: "economie"`) :
   `politiquesstruct_cours` « Politiques Économiques Structurelles » (6 ch. : conjoncturel et structurel avec croissance potentielle,
   politique industrielle et charte 03-22, concurrence et HHI, marché du travail par les flux, capital humain et innovation, réformes de
   l'État et économie politique des réformes) et `ecoenvironnement_cours` « Économie de l'Environnement » (« Économie et environnement » de
   la filière Politiques économiques et territoires ; 6 ch. : pollution optimale et VET, évaluation et ACB avec Ramsey, norme contre taxe,
   permis et MACF, pêche-Hotelling-eau, durabilité et climat). Les externalités (`microapprof_cours` ch. 8) et la croissance
   (`macroapprof_cours`) sont rappelées et liées, pas réécrites. Repères vérifiés en ligne : CDN de juin 2021 (45,5 % dont 18,3 %
   inconditionnels, par rapport au tendanciel ; CDN 2035 soumise en septembre 2025) ; MACF définitif au 1er janvier 2026, six secteurs,
   premières obligations financières en 2027 (CESE : 3,7 % des échanges avec l'UE concernés, dont 2,9 % d'engrais) ; les 52 % de 2030 sont
   une part de **capacité** renouvelable (39,6 % à 46 % en 2025 selon l'organisme) ; seuils de la loi 40-21 (1,2 milliard de DH mondial,
   400 millions au Maroc, 40 % de part de marché ; le caractère cumulatif ou alternatif est renvoyé au texte) ; charte 03-22 : prime
   territoriale de 10 % (liste A) ou 15 % (liste B), cumul plafonné à 30 % du primable ; HCP 2025 : chômage 13 %, 37,2 % chez les 15-24 ans,
   20,5 % chez les femmes (méthode changée en 2026) ; NMD (mai 2021) : PIB par habitant doublé, 45 % d'activité féminine, 80 % d'emploi
   formel en 2035 ; aide sociale directe depuis décembre 2023 (500 DH minimum, environ 25 milliards de DH en 2024) ; dotation en eau de 600
   à 650 m³ par habitant selon les sources ; dessalement d'environ 1,3 milliard de m³ en 2030 (ministère). Non écrit faute de sources
   concordantes : taux de la prime commune (les exercices prennent des taux marqués hypothétiques), prix de la bouteille de butane.
   `MOTIFS` : jamais « environnement » seul (il désigne aussi l'environnement de l'entreprise) ; ces intitulés sont rares dans les sujets
   (13 sujets liés pour les politiques structurelles, 8 pour l'environnement). Lien ajouté dans le guide blog du master Économétrie.
   Précédent : `ajoute 2 cours left` (2026-11-30) → écartés pour recoupement, en plus des précédents : Politiques budgétaires et
   fiscales (solde, dette et soutenabilité déjà dans `ecomaroc_cours` ch. 7, multiplicateur et IS-LM dans `macro_cours`, loi de
   finances dans `finances-publiques-s3`), Politiques monétaires et financières (`ecomonetaire_cours` ch. 6). Deux modules S5 de la
   filière Politiques économiques et territoires, rangés en `filiere: "eco_appliquee"` (`parcours: "economie"`), avec un partage net
   des notions pour éviter le doublon entre eux : `devregional_cours` « Planification et Développement Régional » (`category:
   "economie"`, 6 ch. : disparités et convergence σ/β, localisation Weber-Thünen-Christaller-Reilly, agglomération et modèle
   centre-périphérie de Krugman, base économique et multiplicateur régional, planification et loi organique 111-14, politiques
   régionales-péréquation-double différence) et `statterritoriales_cours` « Statistiques Territoriales » (`category: "quant"`,
   6 ch. : sources et TAAM, Williamson-Gini-Theil décomposé, QL-Krugman-Herfindahl-Hoover, shift-share, Moran-Geary-LISA-Hansen,
   indicateurs composites et Alkire-Foster). Les mesures fines (Gini, Theil, indices de spécialisation, shift-share) ne sont que dans
   le second ; le premier n'utilise que le PIB par habitant relatif et le coefficient de variation, et renvoie au second. Repères
   vérifiés : texte de la loi organique 111-14 (PDF français d'adala, `pdftotext`) : PDR établi la première année du mandat pour
   six ans, actualisable à partir de la troisième année (art. 83), SRAT (art. 88), compétences propres (art. 82), 5 % de l'IS, 5 % de
   l'IR et 20 % de la taxe sur les contrats d'assurance + crédits du budget général vers 10 milliards de DH à l'horizon 2021
   (art. 188), FMNS (art. 229, Chef du gouvernement) et FSIR (art. 234-235, ministre de l'Intérieur), AREP ; RGPH 2024 : 36 828 330
   habitants, 0,85 % par an, urbanisation 62,8 % (60,4 % en 2014), Casablanca-Settat 20,9 % de la population ; comptes régionaux
   HCP 2023 : 32,2 / 15,7 / 10,6 % du PIB (58,5 % à trois) ; pauvreté multidimensionnelle 2024 : 6,8 % (3,0 % urbain, 13,1 % rural,
   environ 72 % des pauvres en milieu rural ; la presse mélange souvent pauvreté et vulnérabilité, 8,1 %) ; PRDTS 2017-2023 :
   environ 50 milliards de DH. Non écrit faute de source sûre : un plancher de transferts aux régions du projet de loi organique
   031-26 (2026, non adopté). Dans un tableau Markdown, une valeur absolue s'écrit `\lvert … \rvert` (un `|` casse la ligne) ; en
   `sed`, `\l` dans le remplacement met en minuscule : corriger ces lignes par Node ou par l'outil d'édition. `MOTIFS` : 17 sujets
   liés au développement régional (économie et gouvernance territoriales, collectivités territoriales), 6 aux statistiques
   territoriales. Lien ajouté dans le guide blog du master Économétrie.
   Précédent : `ajoute 2 cours left` (2026-11-30, deuxième passage) → les deux derniers modules sans renvoi de la filière Politiques
   économiques et territoires, rangés en `filiere: "eco_appliquee"` (`parcours: "economie"`) : `finlocales_cours` « Finances Locales »
   (S5, `category: "economie"`, 6 ch. : cadre et fédéralisme financier avec Oates-Tiebout et taux de dépendance, budget en deux parties et
   règle d'or, cycle vote-visa-arrêté, ressources-recouvrement-potentiel fiscal, épargnes de gestion/brute/nette et capacité de
   désendettement, emprunt-capacité d'emprunt-prospective) et `mgtpublic_cours` « Management Public et Gouvernance Territoriale » (S6,
   `category: "management"`, 6 ch. : Weber-Niskanen-NGP, gouvernance territoriale et coopération intercommunale avec partage des coûts,
   performance et loi organique 130-13, contrôle de gestion public et coût complet d'un service, participation-pétitions-Arnstein-loi 31-13,
   évaluation avec contrefactuel et coût-efficacité). Angle propre, avec renvois : taxes locales calculées dans `fiscalite2_cours` ch. 8,
   ressources des régions et péréquation dans `devregional_cours` ch. 6, collectivités et contrôle dans `organisation-administrative-s2`,
   ordonnateur-comptable et Cour des comptes dans `finances-publiques-s3`, modes de gestion dans `action-administrative-s3` (Droit).
   Ces deux cours servent aussi de renvoi pour « Finance locale » et « Gouvernance territoriale » de la licence de Droit public (à
   signaler, pas à réécrire). Textes vérifiés par `pdftotext` sur les PDF d'adala : loi organique 113-14 (articles 78, 119-125 pétitions
   100/200/400 signataires et associations de plus de 3 ans, 130-131 sociétés de développement local à 34 % au moins et majorité publique,
   133-134, 152-204 : deux parties équilibrées, excédent en deuxième partie, recettes d'équipement jamais en contrepartie du
   fonctionnement, vote au 15 novembre, visa au 20 novembre, refus sous 15 jours, résultat arrêté au 31 janvier) ; loi organique 130-13
   (article 39 programme et projet de performance, article 66 rapport annuel de performance et audit de performance, article 69 :
   entrée en vigueur 2016, article 39 en 2018, rapports en 2020). Part des collectivités dans la TVA : 30 % depuis 1986, 32 % par la loi de
   finances 2025 (presse et déclarations ministérielles concordantes ; le texte du PLF 2026 ne fixe pas le taux). Seuils d'analyse
   financière (10 % d'épargne brute, durée de désendettement) présentés comme conventions, pas comme règles marocaines. `MOTIFS` : 6
   sujets liés aux finances locales, 7 au management public. Lien ajouté dans le guide blog du master Économétrie.
   Précédent : `ajoute 2 cours left` (2026-12-03) → les deux modules juridiques de la filière Banque et assurance, rangés en
   `filiere: "tba"` (`parcours: "gestion"`, `category: "droit"`, S5) : `droitbancaire_cours` « Droit Bancaire » (6 ch. : loi 103-12,
   opérations de banque, monopole et banques participatives ; agrément, gouvernance et contrôle ; compte bancaire, Code de commerce
   art. 487-507 ; secret bancaire et anti-blanchiment ; protection de la clientèle et responsabilité ; difficultés, résolution et
   garantie des dépôts) et `droitassurances_cours` « Réglementation et Code des Assurances » (6 ch. : opération d'assurance, code,
   ACAPS, takaful ; formation et vie du contrat, non-paiement de la prime ; déclarations, nullité, réduction proportionnelle,
   prescription ; dommages, règle proportionnelle de capitaux, cumul, subrogation, EVCAT ; personnes, bénéficiaire, réduction, rachat,
   erreur sur l'âge ; automobile obligatoire, FGAC, intermédiaires, bancassurance, sanctions de l'ACAPS). Angle propre, avec
   renvois : contrats bancaires dans `droitaffaires_cours` ch. 8, risques, solvabilité et réassurance dans `risquebancaire_cours`,
   crédit dans `creditbancaire_cours`. Ces deux cours servent aussi de renvoi pour « Droit bancaire » et « Droit des assurances » de la
   licence de Droit privé et pour « القانون البنكي » et « قانون التأمين » (à signaler, pas à réécrire). Textes vérifiés par `pdftotext` :
   loi 103-12 (adala, version BO 2015), Code de commerce (adala, version consolidée), loi 17-99 consolidée (PDF de l'ACAPS). **Tous les
   délais du code des assurances sont francs (article 331)** : calendrier de non-paiement = jour de l'envoi non compté, suspension le
   lendemain du 20e jour, résiliation le lendemain du 30e (mise en demeure le 12 mars → suspension le 2 avril, résiliation le 12 avril).
   Loi 87-21 (résolution bancaire, 2026) citée avec « à vérifier » faute de texte au BO consulté ; plafond de garantie des dépôts et
   capital minimum des banques donnés comme hypothèses d'exercice. `MOTIFS` : 8 sujets liés au droit bancaire et à la finance
   participative, 1 à l'assurance (la « culture actuarielle » n'est pas du droit des assurances). Liens ajoutés dans le guide blog du
   master Banque, assurance et marchés financiers. Checkout partiel (`core.sparseCheckout`) : les PDF `/bac/nationaux` et `/cahiers`
   sont absents en local, l'audit les compte en liens cassés (574) ; filtrer ces chemins pour lire les vrais liens cassés.
   Précédent : `ajoute 2 cours left` (2026-12-06) → deux modules « logiciels » du S5 : `logicielr_cours` « Analyse des Données avec
   le Logiciel R » (`filiere: "eco_appliquee"`, `category: "quant"`, 6 ch. : RStudio, import et dplyr, descriptives et graphiques,
   tests, régression `lm`, ACP et CAH) et `infofinance_cours` « Informatique Appliquée à la Finance » (`filiere: "tba"`,
   `category: "finance"`, 6 ch. : modèle sur tableur, emprunts VPM/INTPER/TAUX, VAN/TRI/PRIX.TITRE/DUREE, rentabilité-risque-bêta et
   TCD, valeur cible/tables/Solveur/Monte-Carlo/VaR, VBA et lois 09-08, 103-12, 05-20). Angle propre : la théorie est **liée**
   (`stats_cours`, `echantillonnage_cours`, `econometrie_cours`, `analysedonnees_cours`, `mathfin_cours`, `choixinvest_cours`,
   `marchecapitaux_cours`, `risquebancaire_cours`, bases du tableur dans `/prepa/ect/informatique-gestion`), le cours montre la
   commande ou la formule et la lecture du résultat. Toutes les sorties et tous les chiffres recalculés par Node (quantile type 7,
   `lm`, khi-deux, VPM, VAN, TRI, bêta, VaR). **Le signe `$` dans du code casse KaTeX** (`protectMath` le prend même dans un bloc
   de code) : en R écrire `tab[["col"]]` et jamais l'opérateur dollar dans un bloc ; une référence Excel absolue (dollar B dollar 1)
   seulement en code en ligne, converti en `<code>` avec `&#36;` ; jamais de référence absolue hors code. Noms de fonctions d'Excel
   en français, point-virgule, virgule décimale. `MOTIFS` : 0 sujet pour R (aucune épreuve sur logiciel dans les sujets actuels,
   motif gardé pour les prochains), 2 pour l'informatique financière (épreuves « tableur » et « Excel »). Liens ajoutés dans les
   guides blog des masters Économétrie et Banque, assurance et marchés financiers.
2. Plan calqué sur le programme national du module (chapitres réellement enseignés en FSJES).
3. Rédiger `content` selon la convention ci-dessus (cours complet, pas un résumé).
4. Si demandé ou si c'est un module prioritaire : faire aussi [K2](#k2--compléter-un-cours-par-chapitres).
5. `ajoute les cours du S3` : lister les modules du semestre manquants, les créer tous.
6. Contrôle : ouvrir `/cours/<id>` en local (`npm run dev`) et vérifier que les chapitres sont détectés.
7. Ajouter l'`id` du module dans `MOTIFS` (`lib/concoursParModule.js`) avec les mots-clés des épreuves
   de concours correspondantes : c'est ce qui affiche « Sujets de concours avec une épreuve de … »
   sur le module et ses chapitres, et « Réviser les matières de ce sujet » sur les fiches concours
   concernées. Ces liens dans les deux sens sont ce qui amène Google à explorer les pages concours
   et les pages de cours. Sans cette étape, le nouveau module n'a aucun lien depuis les concours.
8. **Contrôle SEO + système marocain** ([§1.9](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06)) :
   `node scripts/controle-cours.mjs <id>` jusqu'à zéro ❌, puis la checklist à la main.
9. Fin de recette. Si un article de blog « valider le Sx » existe, y ajouter le lien.

### K2 — Compléter un cours par chapitres
Fichier `lib/fsjesContenu/<module>.js`, indexé par **numéro** de `# CHAPITRE N` :
```js
// <Module> (Sx) — compléments par chapitre.
const md = String.raw;

export default {
  1: {
    titre: "Titre du chapitre en casse normale",
    resume: md`## L'essentiel — …\n- points clés…`,
    exercices: md`### Exercice 2 — …\n…\n<details><summary>Voir le corrigé</summary>\n\n…\n\n</details>`,
    qcm: [{ q: "…", choix: ["…", "…", "…", "…"], bonne: 1, explication: "…" }],
  },
};
```
- `bonne` = index (0-based) dans `choix`. **12 questions de QCM et plus** par chapitre, **5 exercices
  supplémentaires corrigés** et plus (numérotés à partir de 2, l'exercice 1 est celui du Markdown),
  minimums du §1.9 0) depuis le 2026-12-07.
- Attention : dans `String.raw`, échapper les backticks et `${`.
- **Déclarer** le fichier dans `SUPPLEMENTS` de `lib/fsjesContenu/index.js`
  (`<id du cours>: <import>`), sinon il n'est pas affiché.
- Avant le commit : contrôle SEO + système marocain [§1.9](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06)
  (`node scripts/controle-cours.mjs <id>` : il lit aussi les résumés, exercices et QCM ajoutés).

### Norme « cours détaillé » (réécriture des cours FSJES, septembre 2026)
Tous les cours sont réécrits sur ce modèle ; tout nouveau cours doit le suivre.
- **Chapitre (Markdown de `cours.json`)** : bloc `> 🎯 **Objectifs du chapitre**`, sections
  `## N.1 …` expliquées en phrases (pas seulement des tableaux), définitions en citation
  `> **Définition — …**`, exemples chiffrés d'entreprises marocaines (DH, villes, CGNC, lois),
  une section `## N.x Méthode : …`, puis `## ⚠️ Les pièges à éviter`, puis l'exercice type
  examen (`## ✏️ EXERCICE` / `## ✅ CORRECTION`, plusieurs questions, correction détaillée).
  Cible : **1 500 mots et plus** pour l'onglet Cours (1 200 pour les modules très formalisés),
  minimums du §1.9 0) depuis le 2026-12-07 (avant : 1 100 / 900).
  Rien après l'exercice : tout ce qui suit `## ✏️ EXERCICE` part dans l'onglet Exercices.
- **Compléments** : `titre` (**jamais modifié** sur un chapitre publié : il fixe l'URL),
  `description` (meta description propre au chapitre, 100 à 160 caractères), `resume`
  (8 à 12 puces avec les formules), `exercices` (**5 exercices corrigés et plus** dans `<details>`,
  difficulté croissante, corrections pas à pas), `qcm` (**12 questions et plus**, texte brut : pas de LaTeX ni de gras, pas d'option « ci-dessus » car
  les choix sont mélangés).
- Les chapitres peuvent être réordonnés ou complétés (le slug vient du titre, pas du numéro) :
  on n'en supprime jamais un qui est publié.
- Procédure éprouvée : rédiger chaque chapitre dans le scratchpad (`k/<id>/cNN.md` +
  `k/<id>/sNN.js`, plus `head.md`, `annexe.md`, `meta.json`), assembler par script
  (content + fichier de compléments `const chapitres = {…}; export default chapitres;`),
  puis contrôler : toutes les anciennes URL présentes, 6 exercices et 12 QCM par chapitre,
  descriptions uniques, tableaux convertis par `marked`, `$` appariés. Recalculer chaque
  chiffre avec Node avant de l'écrire. Un commit par cours.
- À l'assemblage, n'indenter que le code JS : le Markdown des gabarits md`…` reste en
  colonne 0, sinon `### Exercice` et les puces `- ` ne sont plus reconnus (exercices et
  résumé comptés à zéro). KaTeX est rendu dans le navigateur : contrôler les formules sur
  la page (`.katex-error`, `$` restés bruts), pas avec curl.
- Droit marocain : vérifier les articles sur le texte du Code de commerce (loi 15-95), en
  tenant compte des réformes : livre V remplacé par la loi 73-17 (2018), régime pénal du
  chèque revu par la loi 71-24 (2026). Ne reprendre que ce sur quoi les sources concordent.

### K3 — Modifier ou supprimer un cours
- Refaire un cours (`refais le cours X`) : même démarche que K1 — d'abord la recherche des
  polycopiés, TD et examens des professeurs ([§1.9 0) point 0](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06)),
  puis réécriture complète bâtie sur ces documents, à la norme « cours détaillé ». Les titres des
  chapitres publiés restent (URL) ; un chapitre nouveau peut s'ajouter, aucun n'est supprimé.
- Modifier : éditer `content` (respecter la convention), ou le fichier de compléments, puis
  contrôle [§1.9](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06)
  (`node scripts/controle-cours.mjs <id>`) : une réécriture est l'occasion de remettre les chiffres
  à l'année en cours.
- Supprimer : retirer l'entrée de `cours.json`, supprimer son fichier `lib/fsjesContenu/…` et sa
  ligne dans `index.js`, chercher les liens `/cours/<id>` dans `blog.json` et les corriger.
- Séparer un module en deux (`le cours X doit être séparé en Y (Sx) et Z (Sy)`, précédent :
  Statistiques et Probabilités → `stats_cours` S2 + `probas_cours` S3, 2026-09-27) : le module
  d'origine garde son `id` (ses URL et les liens du blog restent valides) ; les chapitres déplacés
  gardent leur `titre`, donc leur slug, et chaque ancienne URL `/cours/<ancien>/<slug>` reçoit une
  301 vers `/cours/<nouveau>/<slug>` dans `public/_redirects`. Découper les compléments par script
  (blocs de l'ancien fichier renumérotés), compléter chaque nouveau module jusqu'à un programme
  complet (norme « cours détaillé »), séparer `MOTIFS` et relier les deux modules entre eux
  (liens dans les chapitres et l'annexe).
  Deuxième précédent : `ajoute macroéconomie 1 dans S1 gestion` (2026-10-28). L'ancien
  « Macroéconomie » (S2) contenait le programme des deux modules : ses chapitres 1 à 4
  (comptabilité nationale, agrégats, ERE, consommation et investissement) sont passés dans
  `macro1_cours` (S1, parcours gestion) + un chapitre « Classiques et keynésiens » ;
  `macro_cours` est devenu « Macroéconomie 2 » (S2, commun) avec deux chapitres ajoutés
  (marché du travail et offre globale, modèle OG-DG). Le programme officiel est celui du
  **tronc commun national** du réseau des doyens (maquettes publiées par l'UMI, mars 2026 :
  `umi.ac.ma/wp-content/uploads/2026/03/tcn_gestion.pdf` et `tcn_economie.pdf`, texte extrait
  avec `pdftotext`). Gestion : Macro 1 en S1, Macro 2 en S2 ; Économie : Macro 1 en S2,
  Macro 2 en S3. Le S1 Gestion y compte 7 modules (Macroéconomie 1 incluse) : le guide
  `comment_valider_le_s1_gestion_fsjes_maroc` a été mis à jour en conséquence.
  **Correction du 2026-11-30 (Saad : « macroéconomie est pour gestion et économie »)** : `macro1_cours`
  et `macro_cours` sont tous deux `parcours: ""` (communs). Un cours n'a qu'un `semestre` : on garde
  celui de Gestion (S1 pour Macro 1, S2 pour Macro 2). Vérifié dans les maquettes (texte extrait avec
  `pdftotext -layout`) : en Économie, les **programmes** ne suivent pas les noms. Macro 1 Économie (S2) =
  OG-DG, IS-LM, offre agrégée → couverte par `macro_cours` ch. 3-5 ; Macro 2 Économie (S3) = consommation et
  investissement keynésiens, multiplicateur, monnaie, IS-LM et politiques → `macro_cours` ch. 1-3 +
  `macro1_cours` ch. 4. Le descriptif de Macro 1 Gestion est vide dans la maquette ; Macro 2 Gestion = biens
  et services, monnaie, IS-LM, travail, OA-DA, Phillips (= `macro_cours`). Les en-têtes des deux cours
  orientent l'étudiant d'Économie vers les bons chapitres. Même règle pour tout module du tronc commun
  dont le semestre ou le contenu change selon le parcours : comparer les deux maquettes, pas seulement les titres.
  Troisième précédent : `ajoute cours estimation et echantillonnage s4 economie` (2026-10-30). Les chapitres 7
  et 8 de `probas_cours` ont rejoint `echantillonnage_cours` (S4, parcours économie), qui compte 6 chapitres :
  lois utiles, techniques d'échantillonnage, distributions, estimation ponctuelle, intervalle de confiance,
  tests. Quand un chapitre publié est réparti sur plusieurs chapitres, il ne garde pas son titre : son ancienne
  URL part en 301 vers le chapitre qui en reprend l'essentiel (ici `l-estimation-par-intervalle-de-confiance`).
  Mettre à jour aussi la 301 plus ancienne qui visait cette URL, pour éviter une redirection en deux temps.

---

### K4 — Cours ENCG — supprimé
**Espaces ENCG et Taalim supprimés le 2026-10-29** (« delete ENCG and Taalim section, they are unused,
keep Droit — la FSJES, c'est l'économie-gestion et le droit »). Pages, console, données (`encg.json`, les
4 sujets Taalim et leurs scans), niveaux `post_bac` / `taalim` et catégorie ENS retirés ; anciennes adresses en
301 (`public/_redirects`). Les sujets de **Master** passés dans une ENCG restent des concours de Master (C1).
Une demande « ajoute un cours ENCG », « ajoute un concours TAFEM » ou « ajoute un sujet Taalim » : **ne pas
recréer l'espace**, le signaler et demander. Un sujet de Master d'une ENCG suit C1/C2.

### K5 — Cours de Droit (FSJES)
> **Avant d'écrire** : check programme marocain, check comptabilité marocaine, check SEO et minimums
> d'exercices et de détails du [§1.9 0)](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) (règle du 2026-12-07).

Espace Droit (`lib/espaces.js`, clé `droit`, couleur violet), créé le 2026-10-15 : pages `/droit`,
`/droit/<id>`, `/droit/<id>/<chapitre>`, console Contenu › Cours Droit. **Lancé le 2026-10-17**
(`DROIT_LANCE = true`, `lib/contenusPublies.mjs`, avec le S1 rédigé en français et en arabe) : un
module publié est en ligne au déploiement suivant (pages, sitemap, recherche, accueil). Le titre et
le H1 de `/droit` se calculent sur les semestres publiés (« Cours de Droit FSJES S1 à S4 (FR et
arabe) ») : rien à retoucher quand un semestre s'ajoute. Une page de module ou de chapitre en arabe a
son titre et sa description en arabe. Relire en `npm run dev` avant de committer, puis contrôle
[§1.9](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) sur le module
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
  `droit-financier-affaires`). **Procédure civile écartée** : le nouveau Code (loi 58-25) n'a pas pu être relu article par article ;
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
- Droit marocain : textes en vigueur (Constitution 2011, DOC, Code de commerce et réformes, Code
  pénal, procédure civile et pénale, lois organiques) ; vérifier chaque article cité.
- **Fait au lancement** (2026-10-17) : `RESUME` + `SECTIONS` de l'accueil (un lien par semestre,
  quatre premiers modules), chapitres et QCM de Droit dans les chiffres de l'accueil, `/a-propos`,
  `/faq`, titre et description du site, manifeste, image de partage, `llms.txt`.
  Quand un semestre s'ajoute : mettre à jour la liste des modules dans `public/llms.txt` (règle 1.8).
  Concours de droit : entrés dans la base le 2026-10-22 (recette C11) ; une fiche `master_droit` mène aux
  cours de Droit de ses matières (`MOTIFS_DROIT`, `lib/concoursParModule.js`), dans la langue du sujet.

## B. BAC (Sciences Économiques & Gestion)

### B1 — Rédiger des chapitres Bac
> **Avant d'écrire** : check programme marocain, check comptabilité marocaine, check SEO et minimums
> d'exercices et de détails du [§1.9 0)](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) (règle du 2026-12-07).

1. La structure (niveaux, matières, unités, **slugs de chapitres**) est fixée par
   `lib/bacProgramme.js` : ne jamais inventer un slug, le reprendre de là. Un chapitre absent du
   programme se déduit des dossiers des sujets nationaux et de leurs corrigés (`pdftotext -enc UTF-8`
   sur `public/bac/nationaux/`), filière par filière : SE et SGC n'ont pas les mêmes dossiers. L'ajouter
   en fin de matière pour ne pas décaler la numérotation (précédent : statistiques EGS, 2026-10-30).
2. Écrire dans `lib/bacContenu/<niveau>/<matiere-court>[-N].js` (découper en plusieurs fichiers
   par unité si la matière est longue, comme `egs-1.js`, `egs-2.js`…) :
   ```js
   const md = String.raw;
   export default {
     "<slug-du-chapitre>": {
       cours: md`…`, exercices: md`…`, resume: md`…`,
       qcm: [{ q: "…", choix: ["…"], bonne: 0, explication: "…" }],
     },
   };
   ```
3. Déclarer dans `CONTENU` de `lib/bacContenu/index.js` sous la clé `"<niveau>/<slug-matière>"`
   (fusion `{ ...a, ...b }` si plusieurs fichiers).
4. Niveau Bac marocain (programme officiel, manuels, exemples du national), barèmes fiscaux de
   l'année en cours ; matières en arabe rédigées en arabe.
5. Vérifier que `public/data/bac.json` ne contient pas déjà une surcharge admin du même chapitre
   (elle masquerait le nouveau contenu) — sinon le signaler.
6. `rédige toute la 1ère Bac` : procéder matière par matière, un commit par matière. La 1ère Bac est
   masquée (`available: false` dans `BAC_NIVEAUX`) : la repasser à `true` seulement quand chaque
   matière a ses chapitres rédigés (règle 1.6), puis vérifier `npm run check`.
7. Contrôle SEO + système marocain [§1.9](#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) :
   `node scripts/controle-cours.mjs /bac/2bac/<slug-matière>` (programme officiel du ministère, barèmes
   et taux de l'année en cours).

### B2 — Examens nationaux 2ème Bac
Affichage : **pas de page par examen**. Les PDF sont listés en liens directs dans la section
« Examens nationaux » de la page matière (`/bac/2bac/<matière>#examens`), servis en assets
Cloudflare (aucun coût Worker). Les anciennes pages `/examens/<id>` ont été supprimées le
2026-09-24 : 289 pages de ~90 mots autour d'un PDF, cause du refus AdSense (règle 1.6).
1. **SE ≠ SGC** : économie générale & statistiques, EOAE et comptabilité ont des sujets
   différents par filière (`filiere: "se"` / `"sgc"`). Maths, philosophie et anglais ont un sujet
   commun (`filiere: "commun"`, un seul exemplaire). Droit et informatique de gestion ne sont pas
   au national. `id` = `se-2024-normale`, `sgc-2024-rattrapage`, ou `2024-normale` (commun).
2. Sources, dans l'ordre : AlloSchool (sections « Examens nationaux » des cours 2Bac SE et SGC ;
   la page élément contient le lien `assets/documents/…pdf`, parfois masqué en `index.ph%70/`),
   puis profelhamdaoui.com pour les trous (ses fichiers « EGS-SGC » de la page maths SGC sont en
   réalité des sujets de maths : ne pas les utiliser), fayssalmaths.com pour les maths.
3. Scripts dans le scratchpad (Node) : lister → télécharger (vérifier l'en-tête `%PDF-`) →
   dédoublonner par sha1 → **contrôler chaque PDF** avec `pdfjs-dist` : code d'épreuve de
   l'en-tête (`NS/RS` sujet, `NR/RR` corrigé ; N = normale, R = rattrapage ; 50 compta SE,
   51 compta SGC, 52 EGS SE, 53 EGS SGC, 54 EOAE SE, 55 EOAE SGC, 26/62 maths, 05 philo,
   12 anglais). Un code incohérent = document mal classé chez la source → l'écarter ou le
   remplacer. Les années d'en-tête sont souvent mal encodées (« 0202 », « 2102 ») : ne pas s'y fier.
4. Écrire `lib/bacNationaux.json` (champs : filiere, matiere, annee, session, docs[type, langue?,
   part?, file, size, src]) et copier les PDF sous `public/bac/nationaux/`. Ajouter toute nouvelle
   source dans `NATIONAL_SOURCES` (`lib/bacNationaux.js`).
5. `.gitattributes` déclare `*.pdf binary` : ne jamais l'enlever (sinon `core.autocrlf` corrompt
   les PDF). Vérifier après `git add` que la taille de chaque blob = taille du fichier.
6. Contrôles : `npm run check`, 200 sur chaque PDF listé (le garde-fou vérifie que chaque lien
   pointe vers un fichier existant de `public/`).
   Plafonds Cloudflare gratuits : 25 Mio par fichier, 20 000 fichiers d'assets.

---

## E. ÉVALUATIONS (QCM — `/evaluation`)

> **Section cachée depuis le 2026-10-28** (`QCM_LANCE = false`, `lib/contenusPublies.mjs`) : ni
> pages, ni liens, ni sitemap ; `/evaluation` et ses fiches redirigent en 302 vers `/concours`
> (`public/_redirects`) et `quiz.json` n'est pas déployé. Les QCM des chapitres de cours ne sont
> pas concernés. **Relancer** : `QCM_LANCE = true`, retirer le bloc « Section QCM cachée » de
> `public/_redirects`, puis rétablir les liens du blog vers `/evaluation` (retirés dans le même
> commit : `git show <commit> -- public/data/blog.json`). Ajouter une évaluation reste possible
> en attendant : elle n'apparaîtra qu'au relancement.

### Schéma d'une entrée `quiz.json`
```json
{
  "id": "controlegestion_100",
  "module": "Contrôle de Gestion",
  "title": "Concours Blanc — Contrôle de Gestion (100 Questions)",
  "description": "…",
  "chapters": ["Chapitre 1 — <Titre> (Q1-Q12)", "…"],
  "questions": [
    {
      "id": 1,
      "chapter": "Chapitre 1 — <Titre> (Q1-Q12)",
      "question": "*(Adapté Casablanca ENCG Finance 2022)* …",
      "options": [{ "letter": "a", "text": "…" }, { "letter": "b", "text": "…" }],
      "correct": ["a"],
      "justification": "…"
    }
  ]
}
```

### E1 — Ajouter une évaluation (QCM)
1. Par défaut **100 questions**, réparties en 6-8 chapitres ; la chaîne `chapter` de chaque
   question doit être **identique** à une entrée de `chapters` (plages `(Qx-Qy)` exactes).
2. Puiser d'abord dans les **vrais concours en base** du même module : les reprendre en les
   marquant `*(Adapté <Ville> <Établissement> <Filière> <Année>)*` ; compléter par des questions
   originales. `description` dit la part réel / généré.
3. 3 à 5 options, `correct` = tableau (plusieurs bonnes réponses possibles), `justification`
   courte avec le calcul. Vérifier chaque calcul.
4. `id` : `<module_court>_100` ; `id` des questions : 1 → N, sans trou.
5. Contrôles : chaque `correct` ⊂ lettres des options, numérotation continue, JSON valide.

### E2 — Modifier ou supprimer une évaluation
- `corrige la question N de X` : vérifier le calcul, corriger `options`/`correct`/`justification`.
- Supprimer : retirer l'entrée de `quiz.json` + liens `/evaluation/<id>` dans le blog.

---

## A. BLOG

### Schéma d'une entrée `blog.json`
```json
{
  "id": "preparer_master_cca_fsjes_agadir_2026_2027",
  "title": "…",
  "seoTitle": "(facultatif) titre Google ≤ 65 caractères si title est plus long",
  "excerpt": "1-2 phrases (≈ 250 caractères) pour la carte ; la meta description en garde 155.",
  "publishedAt": "AAAA-MM-JJ",
  "updatedAt": "(facultatif) AAAA-MM-JJ de la dernière révision : dateModified, sitemap, « Mis à jour le »",
  "available": true,
  "category": "facultes",
  "content": "…Markdown…"
}
```
`category` : `facultes` (guides de facultés), `matieres` (matières à préparer),
`comparatifs`, `methode` (méthode & conseils). `id` : slug en `snake_case` sans accents.

### A1 — Ajouter un article de blog
1. **Vérifier l'absence de doublon** : pas d'article existant sur le même sujet ; sinon proposer
   de le mettre à jour (A2). Le site désindexe automatiquement un article qui recopie > 30 % d'un
   autre (`lib/blogDuplicates.js`) : **pas de gabarit recyclé**, contenu écrit spécifiquement.
   **Comparatifs** : un seul article par domaine, jamais de « Master X vs Master Y » deux à deux
   (fusion du 2026-10-11) : finance et comptabilité → `master_cca_vs_master_finance_lequel_choisir`,
   management → `master_grh_vs_entrepreneuriat_lequel_choisir`, type d'établissement (FSJES, ENCG,
   Master Spécialisé, public ou privé) → `master_public_vs_master_prive_au_maroc_que_choisir`. Un
   nouveau master s'ajoute à l'article de son domaine. Les guides par faculté (« préparer le master X
   de la faculté Y », avec ou sans cahier PDF) sont voulus : on les enrichit, on ne les supprime pas.
   **Hubs (2026-10-29)** : « les matières à préparer pour le master X » et « FSJES <ville> : concours
   Master » ne s'écrivent plus en article. Ces questions ont leur page calculée sur la base,
   `/concours/master/<slug>` et `/concours/ville/<slug>` (`lib/concoursHubs.js`, à partir de 5 sujets
   publiés) : liste à jour des sujets, établissements, cours à réviser. Les 23 articles de ces deux
   familles y ont été fusionnés (`available: false`, champ `fusion` = adresse du hub, texte repris en
   fin de hub sous « Guide », 301 dans `public/_redirects`). Un nouveau type de master : une entrée
   dans `MASTER_HUBS` (sous-filière de `lib/taxonomy.js`), jamais un article de plus. Un lien vers ces
   sujets dans un article : vers le hub, pas vers `/concours?q=`.
2. **Fondé sur les données du site** : analyser les concours en base (modules qui reviennent,
   format d'épreuve, difficulté, questions recyclées d'une année à l'autre) et donner des chiffres
   (« Comptabilité analytique : 8 sessions sur 8 »). C'est ce qui distingue l'article (AdSense).
3. Structure : intro sans titre → sections `##` → `## En résumé` → **`## FAQ`** avec des
   questions en `### …` (section visible ; plus de balisage FAQPage, voir 1.7).
4. Maillage interne : liens relatifs vers `/concours/<id>`, `/cours/<id>`, `/evaluation/<id>`,
   `/blog/<id>` — uniquement vers des `id` qui existent.
5. 1 500 à 3 000 mots, noms réels des facultés et masters (ce que les étudiants recherchent).
6. `ajoute 3 articles` sans sujet : proposer les sujets en priorité sur les masters/facultés
   bien fournis en concours mais sans article, puis rédiger.

### A2 — Modifier ou supprimer un article
- Mettre à jour : réécrire les sections concernées, **ne pas changer l'`id`** (URL indexée),
  mettre à jour les chiffres avec l'état actuel de la base, et poser `updatedAt` à la date du jour.
- Article qui offre un PDF (cahier, fiche) : le PDF est **hébergé sur le site**, dans
  `public/cahiers/<slug>.pdf`, et le bouton « Télécharger » pointe dessus. Jamais un bouton
  « Télécharger le PDF » qui mène à un post Facebook ou à une autre page : promesse non tenue =
  retour immédiat vers Google (SEO) et navigation trompeuse (AdSense). Facebook reste un lien
  secondaire (« pose ta question sous la publication »). Indiquer le nombre de pages et le poids.
  Précédent : cahier Master GFC FSJES Aïn Sebaâ, 2026-10-02.
- Supprimer : retirer l'entrée ; chercher les liens `/blog/<id>` dans les autres articles et les corriger.
- Supprimer **ou dépublier** (`available: false`) : ajouter `/blog/<id> <page qui reprend le sujet> 301`
  dans `public/_redirects` — un article dépublié répond 404 et Googlebot le redemande pendant des
  semaines (guide « FSJES Fès », 404 quotidiennes un mois après, 2026-10-22). Un guide de ville peut
  renvoyer vers `/concours?q=<Ville>`, la liste filtrée des sujets de la ville.
- **Avant de dépublier ou supprimer un article, vérifier ses clics dans Search Console**
  (Performances › Pages, propriété `https://www.saadconcours.space/`). Un article qui amène du trafic
  se **réécrit sous le même `id`**, il ne se supprime pas — précédent : les guides « FSJES Mohammedia »
  et « FSJES Tétouan », dépubliés comme quasi-doublons le 24/09/2026 alors qu'ils étaient parmi les
  pages les plus visitées, puis réécrits le jour même avec les vrais sujets de la faculté.

### A3 — Cahier de préparation PDF + article (« fais le même cahier pour <master> <fac> »)
Modèle : cahier GFC Aïn Sebaâ et cahier AIF Aïn Chock (article
`cahier_preparation_master_aif_fsjes_ain_chock_pdf_gratuit`, 2026-10-02).
1. **Annales** : partir des concours du master en base (énoncé + corrigé). S'il y en a peu, ajouter
   les sujets d'un master voisin de la même faculté dont le jury recycle les questions (AIF ← ACGSI),
   en le disant dans le cahier. Chaque réponse est revérifiée (les vieux corrigés en base peuvent
   être faux) et porte un niveau : réponse sûre / probable / à vérifier. Une question écrite par nous
   est marquée « Entraînement » et n'est jamais présentée comme une annale.
2. **PDF** : copier `scripts/cahier-pdf/aif-ain-chock/` dans un nouveau dossier, réécrire `qcm.mjs`
   (QCM par partie) et `fiches.mjs` (mémo, 12 pièges, fiches avec formules LaTeX), adapter les
   textes de `build.mjs`, puis `node scripts/cahier-pdf/<dossier>/build.mjs public/cahiers/<slug>.pdf`.
   Outils : Edge headless + `pdftotext` (pas de Python sur le poste). Relire des pages avec
   `snap.mjs` (couverture, sommaire, une fiche, une page de QCM, la fin).
3. Le cahier est un **document officiel de saadconcours.space** (couverture et encadré). Préciser
   seulement que la faculté ne publie pas de corrigé : les réponses sont rédigées par SaadConcours.
4. **Article** (recette A1) : chiffres tirés des annales (questions par thème, questions recyclées,
   « aucune réponse » justes…), bouton de téléchargement vers `/cahiers/<slug>.pdf` avec pages et
   poids, liens vers les fiches concours. Pas de lien Facebook tant qu'aucune publication n'existe.
5. Précédent CCA Aïn Chock (`scripts/cahier-pdf/cca-ain-chock/`, 2026-10-03) :
   - concours passé du rédigé au QCM : les exercices des épreuves rédigées sont **mis en QCM**
     (source « … · adapté en QCM » : énoncé du sujet, propositions écrites par nous) ;
   - **seulement des questions des sujets du master** (demande du 2026-10-03) : pas de QCM
     d'entraînement dans le PDF (`AVEC_ENTRAINEMENT = false` dans `build.mjs`) ; un module sans
     annales (IFRS) n'a qu'une fiche de cours ;
   - sujets nommés en toutes lettres partout (« CCA 2019 (formation initiale) », « CCA non daté 1 »,
     « CCA 2022/23 (reconstitution) ») : jamais d'abréviation (A, B, Rec.) ; chaque trame qui
     retombe liste les sujets où elle apparaît, vérifiés dans les énoncés ;
   - une question reprise dans « Les trames qui retombent » doit être unique : champ `key` si sa
     source est partagée ;
   - une fiche en brouillon (sujet incomplet) peut servir de source au cahier, mais l'article ne
     la lie pas (pas de page publique) ; une reconstitution non officielle est nommée comme telle.
6. Précédent LCI FP Larache (`scripts/cahier-pdf/lci-larache/`, 2026-10-08) : partir du dossier
   **CCA** (le plus récent), pas de l'AIF.
   - master jeune (2 sessions, 140 QCM) : le cahier reprend **toutes** les questions ; contrôle
     automatique avant le rendu : chaque `Qn` des deux sujets présent une fois, et la lettre de
     `qcm.mjs` comparée à celle des corrigés en base (motif `**Qn — X.**`) ;
   - « notions qui retombent » entre sessions : indiquer la bonne lettre de chaque session (le jury
     change la lettre : argument fort de l'article) ;
   - formule LaTeX trop large (plusieurs égalités en `\qquad`) : elle déborde à droite sans erreur
     KaTeX. La couper avec `\begin{gathered} … \\ … \end{gathered}` et relire la page au `snap.mjs` ;
   - `.page.fin { break-inside: avoid; }` dans `style.css`, sinon la ligne © part seule sur une page ;
   - **dédicace** demandée (amis qui passent le concours) : pleine page en grand juste après la
     couverture (`section.page.dedicace`, styles en fin de `style.css`) + un mot sur la page de fin.
     Le nombre de pages change : mettre à jour l'article (bouton et lien de téléchargement).

---

## N. NEWS (concours ouverts)

### N1 — News concours ouverts
**Section retirée du site public le 2026-09-24** (page `/news`, pages `/news/<id>`, bouton du
header, encarts de l'accueil) : c'était une copie automatique d'almaster-maroc.com, donc du contenu
« scrapé » refusé par AdSense (règle 1.6). `public/data/news.json`, le scraper et l'écran de la
console restent, mais rien n'est affiché. Une demande sur les news → rappeler ce retrait et
demander avant toute remise en ligne (elle exigerait un contenu rédigé, pas une copie).
- Schéma : `{ id (16 hex aléatoires), titre, etablissement, ville, filiere, date_limite (AAAA-MM-JJ|null), cloture, lien_inscription, source, date_publication }`.
- Ajouter : insérer en **tête** du tableau (le fichier est trié par `date_publication`
  décroissante, comme le fait le scraper), `date_publication` = aujourd'hui.
- Supprimer : par `id` ou par titre (confirmer si plusieurs correspondances).
- `lance le scraper news` : `scripts/fetch_almaster.py` (workflow
  `.github/workflows/update-news.yml`, sans cron depuis le 04/10/2026 : lancement à la main) ; le scraper est désactivable dans `settings.json`
  (`newsScraperEnabled`).

---

## V. BOUTIQUE (cahiers commandés sur WhatsApp)

### V1 — Boutique : cahiers commandés sur WhatsApp
- **Un seul endroit pour les PDF des cahiers : le Drive saadconcours.space@gmail.com** (règle de Saad, 2026-12-02 : « il y a beaucoup de places pour stocker les cahiers, je suis perdu… groupe tout dans le Drive saadconcours.space seulement et supprime tout le reste »). C'est la bibliothèque de l'app EnvoiPdf, **rangée par filière puis semestre** (demande de Saad, 2026-12-02 : « dans le drive sépare bien module pour chaque filière ») : `Économie & Gestion / S1…S4`, puis `S5 · Parcours Économie` et `S5 · Parcours Gestion` (idem S6) ; `Droit (français) / Sx` ; `Droit (arabe) / Sx` ; `Master / Master CCA` (un sous-dossier par Master). Un module commun à deux filières (Introduction à l'étude du droit S1) est rangé dans la première de sa liste, avec un raccourci Drive dans l'autre (le raccourci suit les nouvelles éditions). La filière de chaque module est dans `Desktop\EnvoiPDF\web\filieres.js` (`KNOWN` + bloc `SITE` recopié du site, partagés par l'app et `cahier-drive.js`) : parcours Économie / Gestion **dès le S1**, filière S5-S6 (GFF, Économétrie appliquée…), Droit privé / Droit public, exactement comme `cours.json` / `droit.json` ; ce rangement fait les **packs automatiques** de l'app (un pack par parcours ou filière, jamais de mélange : règle de Saad, 2026-12-02 « tu as mélangé les filières »). **Après l'ajout d'un cours au site, lancer `node tools/maj-filieres.js`** (dans `Desktop\EnvoiPDF`) ; un cahier dont le nom diffère du cours du site (« Microéconomie » / « Microéconomie 1 ») s'ajoute à `KNOWN` avec sa branche (`'eg/Gestion/gff'`), puis reconstruire l'APK ; chaque PDF nommé comme la commande WhatsApp (« Microéconomie (S1).pdf », « Réussir le concours du Master CCA.pdf »). **Plus jamais de copie** dans `G:\My Drive\pdf` (compte elmaataouinotes), `Desktop\PDF`, `EnvoiPDF\cahiers`, Téléchargements ou ailleurs : ces copies ont été supprimées le 2026-12-02 (35 cahiers sur le Drive, vérifiés octet par octet avant). Seul autre fichier toléré : le `cahier.pdf` du build dans `docs/cahier-<x>/` (sortie de `build.mjs`, à côté des sources, jamais une copie de remise ; supprimer les `test.pdf` / `_test.pdf` en fin de travail). Les posters restent dans `Desktop\PDF\posters`.
  - **Nouveau cahier ou nouvelle édition → directement sur ce Drive**, sans attendre qu'on le demande, dans `Desktop\EnvoiPDF` : `node tools/cahier-drive.js "<chemin du cahier.pdf>" "<nom boutique>" [--prix 130]`. Cahier absent → ajouté et rangé tout seul dans sa filière / son semestre (dossiers créés si besoin) avec son prix ; cahier déjà là → PDF remplacé (ancien → corbeille Drive) et mise à jour créée avec la note de `web/notes-maj.js`, **sans envoyer d'e-mail** ; même taille → rien. URL et clé lues dans `CODE-CONNEXION.txt` par le script, jamais affichées. Vérifier la ligne « ✓ … ajouté / remplacé » et le dire dans le compte rendu.
  - Besoin d'un ancien PDF (aperçu, retouche d'un cahier d'octobre sans source) : le télécharger depuis l'app (Cahiers) ou drive.google.com (compte saadconcours.space) dans le dossier scratchpad, jamais dans un dossier durable.
- **Plus de Gumroad** (décision du 2026-10-30) : le bouton « Commander sur WhatsApp » de `/boutique/<id>` ouvre `wa.me/212713875327` avec un message qui nomme le cahier et son prix (`commandeHref`, `lib/boutique.js` ; le préfixe « Cahier de préparation — » du titre est retiré du message). Saad répond, encaisse et **envoie le PDF à la main sur WhatsApp**. Le site n’encaisse rien et **ne contient jamais le PDF d’un cahier vendu** (ni `public/`, ni lien, ni extrait complet) : il est fabriqué hors site (ex. `docs/cahier-intro-droit-s1/`, ignoré par git).
- Pages publiques : `/boutique` (liste, recherche, filtre par niveau) et `/boutique/<id>` (fiche, bouton de commande, bouton « Partager » : WhatsApp, Facebook, Telegram, copier le lien).
- **Fiche détaillée** (refaite le 2026-11-28, Saad : « ajoute plus de détails sur comment est le cahier ») : couverture et achat, puis « Le cahier en chiffres » (pages, chapitres, QCM, questions de cours, exercices ou cas, examens blancs, mots du lexique), « Ce que tu trouveras dedans » (`pointsForts`), « Comment est fait le cahier » (le sommaire en trois temps : avant de commencer, les chapitres numérotés, pour le jour de l'examen), « Dans chaque chapitre, le même plan » (un bloc par élément du plan), « Comment réviser avec le cahier », « Présentation détaillée » (`description`), « Comment commander » (3 étapes + l'unique bouton du bas), FAQ, cours gratuit, autres cahiers (même langue et même filière d'abord). Cahier `langue: "ar"` : toutes ces sections en arabe, de droite à gauche, avec les accords (3 à 10 au pluriel). **Rien à saisir en plus** : `contenuCahier(p)` (`lib/boutique.js`) lit tout au build dans le texte de la fiche. Il faut donc garder le modèle des 34 premières fiches : accroche avec « N QCM corrigés, N exercices | cas | cas pratiques et 3 examens blancs » ; points forts avec « N questions de cours » et « N mots » (arabe : « N سؤالا مباشرا », « N مصطلحا », « N نوازل | حالة ») ; description avec la phrase « Chaque chapitre suit le même plan : a, b (détail), c et d. » (arabe : « في كل محور: … ») ; sommaire en « Chapitre N · Titre » / « Partie N · Titre » (arabe : « المحور N · », « الجزء N · »). Un élément introuvable est simplement masqué. Contrôle après une nouvelle fiche : la page `/boutique/<id>` montre les trois sections chiffres, parcours et plan.
- **Un cahier est relié à son cours** (demande du 2026-11-01) par le champ `cours` (id de `cours.json`, posé tout seul par `finir.mjs` depuis le lien `/cours/<id>` de la description). Cela suffit à afficher, sans autre code : l’annonce sur la page du module (bouton du haut, lien du sommaire, bloc `#cahier` sous les chapitres), l’annonce compacte à la fin de chaque chapitre et dans la colonne, la mention sur la carte de `/cours`, le bloc « Le cours gratuit de ce module » sur la fiche, le titre SEO de la fiche (« Cahier de préparation <module> <semestre> FSJES ») et sa section de semestre sur `/boutique`. Un cours sans cahier n’affiche rien : pas de lien vers un cahier d’un autre module. Annonce en liens `<a>` simples vers la fiche, avec la couverture existante en `loading="lazy"` : ni fichier d’asset en plus, ni appel au Worker (règle 1.4). Les cours de Droit en renvoi arrivent sur le cours FSJES, donc sur l’annonce. **Cahier en arabe** (2026-11-07, قانون الأسرة S3) : `cours` = id de `droit.json` (ici `droit-famille-ar-s3`) et `langue: "ar"` : l’annonce (page du module, fin des chapitres, colonne) s’affiche aussi sur `/droit/<id>`, en arabe ; la fiche passe titre, accroche, points forts, présentation et sommaire de droite à gauche, le titre SEO devient « دفتر التحضير <module> <semestre> PDF », et le message WhatsApp est en arabe (`commandeHref`, `coursLieHref` dans `lib/boutique.js`). Le cours français du même module n’a pas d’annonce (pas de cahier d’un autre module).
- Schéma : `{ id (slug du titre ; id en lettres latines pour un cahier arabe), titre, sousTitre, niveau (bac|licence|licence_excellence|master), matiere, cours, langue (fr|ar, facultatif), description (Markdown), sommaire: [], pointsForts: [], prix, prixBarre (promo, facultatif), devise (MAD|EUR|USD), pages, format, couverture (images/boutique/<id>/…), apercu (lien d’extrait gratuit, facultatif), badge (Nouveau|Best-seller|Promo|Édition 2026|Bientôt), vedette, available, dateAjout }`.
- **Ne jamais inventer** un prix : le demander s’il n’est pas fourni. Une fiche sans prix s’affiche en « Bientôt disponible », sans bouton de commande : ne pas la publier (`available: true`) dans cet état, le garde-fou de la règle 1.6 bloquerait.
- La boutique n’entre dans le menu, le sitemap et l’index qu’avec un cahier `available` (`BOUTIQUE_OUVERTE`, `app/_shared/chrome.js`). Ouverte le 2026-10-30 avec le cahier « Introduction à l’étude du droit (S1) », 50 DH.
- Le plus simple pour Saad : Console › Contenu › Boutique › « Nouveau cahier ». Par script : mêmes règles que 1.2 (lecture, modification, `JSON.stringify(list, null, 2) + "\n"`).
- Couverture : image portrait (3:4) en WebP, sous un **nouveau nom** à chaque remplacement (les images sont en cache immuable). Le même fichier `poster.html` produit les posters carré et story pour les réseaux.
- **Couverture = le poster du cahier** (demande du 2026-10-30) : même design que le poster story (indigo, pages du cahier en éventail, pastille de prix, bandeau « Commande sur WhatsApp » + numéro + QR), recadré en 3:4 (1080 × 1440) : bloc `#couv` de `docs/cahier-intro-droit-s1/marketing/poster.html`, export `node render.mjs public/images/boutique/<id>/couverture-vN.webp`. Pas de section « affiche » séparée sur la fiche (retirée à la demande de Saad) ; pas de nouveau design sans demande.
  **Logos des universités en filigrane** (demande de Saad du 2026-12-06, « ajoute les logos des facultés dans le background », puis « un peu plus visible ») : `docs/_outils/logos-fond.mjs` (`logosFond({ rangs, h, unite })` + `LOGOS_CSS`) transforme les logos de l'accueil (`public/images/universites/`) en silhouettes blanches, opacité 0,18, en premier enfant du bloc. Fait d'abord sur Microéconomie (posters `marketing/render.mjs` : `h: 80`, un rang tous les 180 px ; couverture PDF `build.mjs` : `rangs: 9, h: 19, unite: "mm"`), avec la mention « Document indépendant, non officiel » au pied de la couverture PDF (les logos ne doivent pas faire croire à un cahier officiel). Les aperçus boutique commencent page 4 : une nouvelle couverture seule ne demande pas de nouvelle version d'aperçus.
- **Aperçu du cahier** (demande du 2026-11-29, « add cahier preview for each cahier ») : section « Feuillette le cahier » / « تصفح الدفتر » sous « Le cahier en chiffres », 6 pages en vignettes (bande qui défile au doigt sur téléphone), visionneuse page par page au clic, plus une ligne de texte « Feuilleter 6 pages du cahier » dans la liste sous le bouton de commande (pas de bouton en plus). Pages prises **dans les signets du PDF** : sommaire, lexique, l'essentiel du chapitre 1, son schéma, ses QCM, son premier cas ou exercice corrigé (jamais d'examen blanc ni de mémo). Images WebP filigranées « APERÇU · saadconcours.space » + bandeau « Aperçu gratuit · cahier complet sur saadconcours.space/boutique », 1000 px (`apercu-vN-k.webp`) et 400 px (`-mini`), dans `public/images/boutique/<id>/` ; la liste va dans `lib/boutiqueApercus.json` (hors `boutique.json`, que la console réécrit). Commande : `python -I scripts/apercu-cahiers.py` (tous ; PDF lus dans `docs/cahier-*/cahier.pdf`, retrouvés par le titre inscrit dans le PDF, mot pour mot ; les 14 cahiers d'octobre sans source sont signalés « introuvable » : leur passer `--pdf <dossier>` avec le PDF téléchargé du Drive saadconcours.space, ou `--fichier <pdf>` avec un seul `--ids`), `--ids <id1,id2>` pour un nouveau cahier, `--essai` pour voir le choix des pages sans rien écrire, `--version 2` pour refaire un aperçu (cache immuable). Un cahier absent du manifeste n'affiche simplement pas la section. **À faire pour chaque nouveau cahier**, après V2 : `--ids <id>` (le `cahier.pdf` de `docs/` est trouvé tout seul), puis le PDF part sur le Drive saadconcours.space (`tools/cahier-drive.js`, règle de stockage ci-dessus).
- Suivi : vues des fiches et clics sur « Commander » dans la liste Boutique de la console ; les ventes se comptent dans WhatsApp.
- Annonce sur les pages de cours (automatique dès que le champ `cours` du cahier pointe vers le module, `app/_shared/CahierCours.js`), **discrète** : une ligne de texte `CahierLien` sous le titre de chaque chapitre, carte avec couverture sans bouton `CahierSide` dans la colonne latérale des chapitres, encadré en fin de chapitre et sous la liste des chapitres, bouton dans l'en-tête du module. Le 2026-11-08 un bandeau avec bouton sous le titre a été publié puis retiré le jour même (Saad : « trop de boutons ») : ne pas ajouter de bandeau, de bouton supplémentaire ni d'annonce répétée sans demande.

### V2 — Cahier payant en PDF
Commande : « fais un cahier de préparation de <module> », « cahier à vendre ». Précédent : `docs/cahier-intro-droit-s1/` (Introduction à l’étude du droit S1, 97 pages, 2026-10-29 et 30), à copier comme point de départ.
1. **Avant d’écrire** : proposer à Saad le sommaire et la méthode, et attendre son accord. Annoncer les choix par défaut : lexique français-arabe, exercices en QCM et en rédigé, un TD corrigé par chapitre, 5 examens blancs, corrigés expliqués avec renvoi au cours, PDF remis à Saad seulement.
2. **Dossier** : `docs/cahier-<module>/` (`docs/` est dans `.gitignore` : jamais commité, jamais déployé, pas sauvegardé sur GitHub — le dire à Saad). Jamais dans `public/`, `scripts/` ni ailleurs sur le site : le PDF vendu ne doit pas devenir gratuit.
3. **Nombre de pages (règle de Saad, 2026-11-28, relevée le 2026-11-29 pour les TD et les 5 examens)** : **80 pages au maximum**, couverture et dernière page comprises. **100 pages au maximum** seulement si le module est un peu compliqué (formules, graphiques, calculs longs : maths, micro, macro, probabilités, économétrie, choix d’investissement…) ou très pratique (surtout des exercices ou cas chiffrés : comptabilités, contrôle de gestion, fiscalité, paie…). Annoncer la limite retenue (80 ou 100) avec le sommaire. La limite va dans `config.mjs` (`maxPages: 80` ou `100`) et l’audit refuse un PDF plus long (contrôle à ajouter à `audit.mjs` s’il n’y est pas). Pour tenir la limite, on **raccourcit le contenu** : jamais une police plus petite, des marges réduites ni des pages tassées. Les cahiers faits avant cette règle (85 à 110 pages, sans TD ni 5 examens) ne servent plus de modèle de longueur.
   **Structure fixe (règle de Saad, 2026-11-29 : 5 examens blancs + un TD par chapitre, corrigés expliqués avec renvoi au cours)** — quotas pour 80 pages ; entre crochets, pour 100 pages : couverture ; bienvenue ; sommaire ; plan de révision en 14 et en 7 jours (sur une seule page si possible) ; partie 0 lexique (~40 mots [~60] : mot, explication simple, terme arabe utilisé au Maroc) ; **autant de chapitres que le cours du module** (règle de Saad, 2026-11-29 : le nombre de chapitres n’est pas fixe, chaque module a le sien ; un chapitre du cahier = un chapitre du cours du site, sans regrouper ni découper, donc les renvois « ch. N » tombent juste), chacun avec 9 blocs (l’essentiel, court ; définitions à réciter ; textes ou formules à citer ; schéma ; pièges ; 10 QCM [12] + corrigé en rouge ; 3 questions de cours [4] + réponse modèle ; **TD du chapitre** ; bilan à cocher) ; méthodologie en 2 pages (question de cours, cas pratique, dissertation, commentaire d’article, QCM) ; **5 examens blancs** avec barème et corrigé expliqué ; mémo de la veille (1 page) ; page « le jour de l’examen » + mentions (usage personnel, reproduction interdite).
   - **TD du chapitre** (comme une séance de TD à la faculté) : **3 exercices [4]**, du plus simple au plus dur (application directe, approfondissement, exercice de niveau examen). Selon le module : cas pratiques (droit, corrigés en syllogisme), exercices chiffrés (compta, éco, maths), cas ou questions de réflexion (gestion). Données toujours inventées, jamais celles des exercices du cours gratuit.
   - **5 examens blancs**, chacun sur tout le module, avec durée, barème et corrigé : n° 1 = 15 QCM nouveaux [20] + questions de cours ; n° 2 = sujet mixte ; n° 3 = dissertation, sujet d’exercices ou cas selon le module (copie modèle) ; n° 4 = sujet au **format réel de la faculté** (même durée, même barème, même type de questions) ; n° 5 = examen final complet chronométré, le plus dur. Sujet ≈ 1 page, corrigé ≈ 1,5 page. Aucun QCM ni exercice d’examen ne reprend un chapitre (audit).
   - **Corrigé expliqué** (TD et examens) : pas seulement la réponse, mais le **pourquoi**, pas à pas (la règle, comment on l’applique, l’erreur à éviter), et **un renvoi au cours du site** à chaque étape importante : « → Cours, ch. 3 · « Les conditions de validité » » (en arabe : « ← الدرس، المحور 3 · « … » », jamais « الفصل N », lu comme un article). Le numéro et le titre sont ceux du **cours du site** (`cours.json` / `droit.json`), pas du chapitre regroupé du cahier ; le lien `saadconcours.space/cours/<id>` (ou `/droit/<id>`) est donné une fois en tête de chaque TD.
   - Moteur (à ajouter au gabarit lors du prochain cahier, `docs/` est hors git) : dans `chNN.mjs`, `td: [{ titre, niveau, enonce, corrige, refs: [{ ch, titre }] }]` à la place de `cas` ; `examens` passe à 5 entrées, chaque question avec `refs`. `audit.mjs` vérifie : 5 examens, un TD de 3 [4] exercices par chapitre, au moins un renvoi par exercice et par question d’examen, et que chaque `titre` de renvoi existe tel quel dans le chapitre `ch` du cours (`COURS=`). Les renvois sont retirés du texte avant la recherche des suites de 10 mots communes (ce sont des titres du cours, recopiés exprès).
   - Les quotas par chapitre (QCM, questions, lexique) sont pensés pour 6 à 8 chapitres : avec beaucoup de chapitres (10, 12…), les baisser (jusqu’à 6 QCM et 2 questions par chapitre) pour tenir la limite ; avec peu de chapitres (4, 5), les monter. Le TD garde ses 3 exercices [4] quel que soit le nombre de chapitres.
   - Si le PDF dépasse la limite : raccourcir d’abord l’essentiel, le lexique et les QCM des chapitres ; **jamais** retirer un exercice de TD, un examen blanc ou les renvois au cours.
   - Fiche boutique (V1) : le sommaire et les points forts disent « 5 examens blancs corrigés » et « un TD corrigé par chapitre, avec renvoi au cours ». Les cahiers faits avant le 2026-11-29 (2 ou 3 examens, cas pratiques sans renvoi) restent tels quels sauf demande.
4. **Fond** : suivre l’ordre et les notions du cours du site (`cours.json` / `droit.json`), mais réécrire (pas de copie). Les exercices écrits par nous ne sont jamais présentés comme des annales.
5. **Langue B1** : phrases courtes (≈ 10 mots en moyenne, mesuré), tutoiement, chaque mot juridique expliqué à sa première apparition (encadré « Mot du droit »), exemples marocains, pas de latin sans traduction.
6. **Écriture** : un fichier par partie dans `contenu/` (`chNN.mjs` : `objectifs, essentiel, definitions, textes, schema, pieges, qcm [{q, o[4], ok, ex}], questions [{q, pts, r}], cas [{titre, enonce, corrige}]` ; plus `lexique`, `methode`, `examens`, `memo`, `intro`). Outils de `h.mjs` : `blocks`, `mot`, `ex`, `retiens`, `attention`, `tab`, `syl`, `flow` ; dans le texte `**gras**`, `*italique*`, `==surligné==`. QCM : jamais de lettre dans l’explication ; le build mélange les propositions (graine = texte de la question), `fixe: true` garde l’ordre.
7. **Build** : `node build.mjs cahier.pdf` (Edge headless + `pdftotext`, sommaire en deux passes) ; `--acheteur "Nom"` pour un exemplaire nominatif (nom en couverture et en pied de page). Le build pose la typographie française, met « 1er » en exposant et remplace Creator/Producer du PDF par « SaadConcours » (aucune trace du navigateur). Charte : indigo, teal, rouge = corrigé, vert = bonne réponse, pas de dégradé ; polices Literata, Plus Jakarta Sans, Noto Naskh Arabic.
8. **Audit obligatoire avant de remettre le PDF** :
   - chaque article cité vérifié sur le texte officiel : PDF d’adala.justice.gov.ma récupéré par WebFetch (le fichier est enregistré), puis `pdftotext`. Erreurs trouvées la première fois : capacité de jouissance = art. 207 et d’exercice = art. 208 du Code de la famille (pas 206/207) ; acte mixte = preuve libre **contre le commerçant** (Code de commerce, art. 4) ; Code pénal art. 111 = classement selon la peine. En cas de doute : citer le texte sans numéro ;
   - nombre de pages du PDF ≤ `maxPages` (80 ou 100, point 3), écrit dans le compte rendu ;
   - script de contrôle : 4 propositions distinctes par QCM, lettre valide, pas de question en double, répartition des bonnes lettres, longueur des phrases, restes de balisage (`**`, `==`, `ZZ`, `undefined`), aucune mention de l’IA (règle 1.3), métadonnées du PDF ;
   - 5 examens blancs, un TD complet par chapitre, renvois au cours tous trouvés dans le cours du site (point 3), écrit dans le compte rendu ;
   - relecture visuelle avec `snap.mjs` : couverture, sommaire, lexique arabe, un schéma, QCM, corrigé, un TD et son corrigé avec renvois, deux examens blancs, mémo, fin.
9. **Remise** : mettre le PDF sur le Drive saadconcours.space (`node tools/cahier-drive.js "<chemin>\cahier.pdf" "<nom boutique>" --prix <prix>` dans `Desktop\EnvoiPDF` ; seul stockage, aucune autre copie, voir V1) et envoyer à Saad le lien du PDF dans `docs/` avec le compte rendu de l’audit. Ne rien changer au site sans demande ; pour le vendre : V1 (fiche boutique) et V3 (posters).
   - **Mise à jour d'un cahier déjà vendu** (règle de Saad, 2026-12-01, pour **tous** les cahiers ; stockage revu le 2026-12-02) : les acheteurs reçoivent la nouvelle version depuis l'app « SaadConcours EnvoiPdf » (`Desktop\EnvoiPDF`, onglet Mises à jour). À chaque nouvelle édition d'un PDF, **sans attendre qu'on le demande** : (1) ajouter en tête de la liste du cahier, dans `Desktop\EnvoiPDF\web\notes-maj.js`, une entrée `{ date, edition, changements: [...] }` (clé = nom boutique sans « .pdf », ex. « Microéconomie (S1) » ; 4 à 6 changements concrets et chiffrés, en phrases courtes, dans la langue du cahier ; texte final sous 600 caractères, limite du script Google) ; (2) **mettre le PDF sur le Drive saadconcours.space**, seul stockage des cahiers : `node tools/cahier-drive.js "<chemin de docs/…/cahier.pdf>" "<nom boutique>"` dans `Desktop\EnvoiPDF` (remplace le PDF du même nom, ancien → corbeille Drive, crée la mise à jour avec la note du carnet, **n'envoie aucun e-mail**) ; (3) refaire l'aperçu boutique (`python -I scripts/apercu-cahiers.py --ids <id> --version N+1`) ; (4) reconstruire l'APK (`android\gradlew.bat assembleRelease`, versionCode + 1, copier `app-release.apk` en `EnvoiPDF.apk`) pour le carnet. **Aucune copie** dans `G:\My Drive\pdf`, `Desktop\PDF` ou `EnvoiPDF\cahiers` (supprimés le 2026-12-02). Ne jamais glisser le PDF dans Bibliothèque (doublon ignoré) ni le déposer à la racine du Drive. L'envoi aux anciens acheteurs reste fait par Saad dans l'app (Mises à jour → la mise à jour → Envoyer), ou par Claude seulement sur son accord. Vérifier : la ligne affiche « 1 à envoyer ». Le dire dans le compte rendu à Saad. Premier cas : Microéconomie (S1), édition du 1er décembre 2026.
10. **Module chiffré** (compta, micro, 2026-10-30) : copier `docs/cahier-compta-generale-1/` (écritures) ou `docs/cahier-microeconomie/` (formules, graphiques), pas le cahier de droit. Le moteur est commun : seul `config.mjs` change (`katex: true` pour les formules ; nom des rubriques ; « Exercice » au lieu de « Cas pratique »).
    - Les blocs de droit deviennent : « Les règles à citer » ou « Les formules à retenir » ; exercices corrigés pas à pas au lieu du syllogisme (le TD du chapitre = exercices chiffrés) ; pas de dissertation : les 5 examens sont QCM, sujet mixte, sujet d’exercices, format faculté, examen final (quotas, renvois au cours et limite de pages du point 3).
    - `h.mjs` vérifie à la construction : `J`, `JJ` (écriture équilibrée), `BIL` (bilan équilibré), `casc` (cascade recalculée), `T` (compte en T), `G`, `GG` (graphique SVG). Une écriture fausse arrête le build.
    - Formules : `$...$` dans le texte, **toujours deux barres** dans les sources (`\\times`, `\\,`), sinon `\t` devient une tabulation sans erreur. Sous-texte : pas de `*` hors formule, le build met les formules à l’abri avant le gras et l’italique.
    - Une réponse de QCM chiffrée porte `v:` (le calcul en JavaScript) : l’audit le compare à la réponse.
    - **Audit n° 1** : recalcul de toutes les opérations écrites, QCM `v:`, recalcul indépendant des exercices depuis les fonctions de l’énoncé (avec force brute pour les optimums), comptes comparés un par un au plan comptable, articles vérifiés sur le CGI de l’année (PDF finances.gov.ma) et la loi 9-88. **Audit n° 2** : sur le PDF fini : restes de balisage, pages presque vides, texte superposé, puis relecture à l’image de chaque graphique. Ne pas réutiliser `columns` en CSS sur une liste : à l’impression, deux lignes se superposent en haut de page.
    - Pièges de fond : la TVA de 2026 n’a que 20 % et 10 % (CGI, art. 99) ; banque à 10 %, intérêts compris : le cahier dit de suivre l’énoncé ; bonis sur emballages = 71275 (71278 = autres ventes et produits accessoires) ; 5113 = Effets à encaisser ou à l’encaissement ; « normalisation comptable » = التطبيع المحاسبي. Pour un examen blanc, vérifier la fonction de coût **avant** d’écrire le sujet : pour imposer le minimum du CM en `Q`, prendre `CF = 2Q³ − aQ²` si `CVM = Q² − aQ + c`.

11. **Module sans calcul lourd ou à tableaux** (Compta analytique S3 et Sciences de Gestion S1, 2026-10-30) : copier `docs/cahier-compta-analytique/` (tableaux de coûts) ou `docs/cahier-sciences-gestion/` (auteurs, cas). `config.mjs` porte maintenant `sem` (semestre du titre) ; `casNom: "Cas"` pour un module de cas ; l'en-tête de page se change dans `style.css`.
    - `h.mjs` du cahier analytique ajoute des outils qui recalculent et arrêtent le build si un total est faux : `TC` (tableau de coût), `REP` (répartition, prestations réciproques comprises), `STK` (stock au CMUP, mali, boni), `CONC` (concordance). Un exercice long enchaîne leurs résultats au lieu de recopier les chiffres.
    - Pour un cahier de gestion, l'examen n° 3 est un sujet de réflexion avec barème et copie modèle.
    - **Audit** : recalcul à part depuis les énoncés, sans importer le cahier (les résultats sont cherchés dans le texte du PDF) ; contrôle du résultat analytique par la voie de la CG ; recherche des suites de 10 mots communes avec le cours du site. Relire à l'image : les graphiques (`yt` trop long coupé à gauche : passer en milliers de DH ; étiquette `xl` sur le dernier repère : agrandir `xmax`) et la numérotation des examens.
    - `blocks` garde désormais le premier numéro d'une liste (`<ol start>`) : sans cela, les questions 5 à 8 d'un sujet s'affichent 1 à 4 alors que le corrigé garde 5 à 8.
    - Piège de fond : la SAS relève de la loi 19-20, insérée dans la loi 5-96. Pour l'huile d'olive, le sous-produit s'appelle les grignons, pas le tourteau.

12. **Une couleur par semestre** (demande de Saad, 2026-10-30) : S1 indigo `#312e81`, S2 prune `#701a4f`, S3 pétrole `#134e4a` ; réservé : S4 brique `#7c2d12`, S5 bleu nuit `#0c4a6e`, S6 anthracite `#1f2937`. La couleur s'applique à la couverture, à l'intérieur du PDF (`style.css`), aux graphiques (`h.mjs`), au poster et à la couverture boutique. Bandeau teal, pastille jaune et reste du poster inchangés. Jamais de rouge vif ni de vert vif : ils restent au corrigé et à la bonne réponse. Vérifier le semestre dans `cours.json` avant de commencer (Management Fondamental = S2).
    - Probabilités S3 (`docs/cahier-probabilites/`, 2026-10-30) : **sans échantillonnage, estimation ni tests** (module de S4, précision de Saad), même si le cours du site les contient. Le cahier garde 8 chapitres en séparant conditionnelles, lois discrètes et loi normale. `calc.mjs` porte les calculs (combinaisons, binomiale, Poisson, Φ) : un chiffre d'un chapitre ne se tape pas à la main. La table de Φ est calculée.
    - `build.mjs` protège les formules : dans `$...$`, `0,8944` devient `0{,}8944` et `1 320` devient `1\\,320`, sinon KaTeX espace la virgule et colle les milliers. À reprendre pour tout nouveau cahier chiffré (les cinq premiers ne l'ont pas).
    - `G` accepte `xticks: [...]` (repères de l'axe) et `nodot: true` sur un point (étiquette sans point noir).
    - Audit : recalcul à part (convolution pour la binomiale, série de Taylor pour Φ, intégrales numériques), résultats cherchés dans le texte du PDF.

13. **Série de cahiers** (« fais le maximum de modules, un par un, tu push », 2026-10-30) : le plan n'est pas soumis à Saad et le prix reste 50 DH ; la limite de pages du point 3 (80, ou 100 pour un module compliqué ou très pratique) s'applique quand même. Ordre tiré au sort. Gabarit commun `docs/_gabarit/` (hors git) : écrire `docs/cahier-<module>/config.mjs` (modèle : `docs/cahier-controle-gestion/config.mjs`), puis, depuis ce dossier, `node ../_gabarit/nouveau.mjs` (moteur, couleur du semestre, en-tête), écrire `contenu/`, `node build.mjs cahier.pdf`, `node ../_gabarit/audit.mjs`, relire à l'image, `node ../_gabarit/finir.mjs` (posters, couverture, fiche boutique, copie dans Desktop\pdf).
    - `intro.mjs` est commun : le plan de révision se calcule depuis les chapitres (`court` = nom court du chapitre) et le texte vient de `config.mjs`. `contenu/outils.mjs` porte les calculs propres au module : `ECD` et `ECI` recalculent les écarts et arrêtent le build si la somme est fausse.
    - **Les textes d'interprétation ne sont pas vérifiés par le script** : ils se relisent à l'image. Erreur trouvée ainsi : « perd −3 200 DH » sur un écart favorable, et une synthèse qui nommait le mauvais poste.
    - Un `QCM` ne prend pas les lettres A, B, C, D comme noms de produits : les propositions sont mélangées.
    - Fiscalité S5 (`docs/cahier-fiscalite/`) : vérifié sur le CGI 2026 complet. Le cours gratuit `fiscalite_cours` s'en écarte sur trois points, et le cahier suit le CGI : voiture de tourisme plafonnée à **400 000 DH** TTC depuis la LF 2025 (art. 10-I-F-1°-b), prorata en montants **taxe comprise** (art. 104-I), reversement en **1/60 par mois** pour un meuble et **1/10 par an** pour un immeuble (art. 102 et 104-II-2°). Ne pas reprendre ces trois points du cours sans revérifier.
    - Droit des Sociétés S3 (`docs/cahier-droit-societes/`) : vérifié sur les textes consolidés d'adala (loi 17-95, loi 5-96 au 19 août 2021) et la loi 96-21. Le cours `droitsocietes_cours` s'en écarte : nomination et révocation du gérant de SARL aux **3/4** (art. 62, 69, 75), SAS dans la **loi 5-96**, titre III bis (art. 43-1 et s.), régularisation sous le quart au **2e exercice suivant** pour la SA (art. 357). Point non tranché : le consolidé d'adala garde à l'art. 51 « intégralement libérées », alors que la loi 24-10 a modifié cet article et que les guides disent 1/4 et 5 ans : le cahier suit 1/4 et 5 ans.
    - `syl` et `CAS` (`contenu/outils.mjs`) rédigent un corrigé en faits, problème, règle, solution. `audit.mjs` signale aussi les nombres bruts (`55.00000000000001`).
    - **Moteur reconstruit le 2026-11-05** (Macroéconomie 1 S1) : le dossier `docs/` (`_gabarit`, 15 cahiers) avait disparu du PC, sans copie sur GitHub. Nouveau modèle : `docs/cahier-macroeconomie-1/` (copier le dossier, réécrire `config.mjs` et `contenu/`). Suite : `node build.mjs cahier.pdf` ; `COURS=<cours.md> node audit.mjs cahier.pdf` (QCM, `v:`, balisage, IA, métadonnées, recalcul indépendant, mots par phrase mesurés sur le HTML, suites de 10 mots communes avec le cours) ; relecture `node snap.mjs` (`SCALE=2.2` pour les pages du poster) ; `node marketing/render.mjs <couverture-vN.webp>` (carré, story, couverture) ; `node _qr.mjs` (lit les trois QR). PDF copié dans `Desktop\PDF`, posters réseaux dans `Desktop\PDF\posters`. Conseiller à Saad de sauvegarder `docs/` hors du PC.
    - Pièges du nouveau moteur : la 1re page A4 sort raccourcie d'environ 3 cm dans Edge, d'où `@page :first { margin: 0; background: <couleur> }` ; milliers en U+00A0 (U+202F presque invisible en Literata) ; `blocks` accepte une phrase suivie de puces dans la même chaîne ; le sel `SEL` de `rendu.mjs` équilibre les bonnes lettres (`node _sel.mjs`) ; jamais « < » hors formule dans un texte (la typographie le prend pour une balise) ; un patch en heredoc mange les `\` : passer par l'outil d'édition.
    - Macroéconomie 1 : `macro1_cours` (5 chapitres) découpé en 7 ; multiplicateur et IS-LM laissés à Macroéconomie 2 (S2). Première version trop proche du cours gratuit (106 suites de 10 mots communes) : réécrite jusqu'à 18 (formules, titres, consignes).
    - **Moteur générique (2026-11-05, cahiers S3 Management des Organisations et Économie du Maroc)** : nouveau modèle à copier : `docs/cahier-management-organisations/` (cahier de cas, avec `contenu/outils.mjs` : critères de décision, Graicunas, Vroom) ou `docs/cahier-economie-maroc/` (chiffres datés, exercices sur données). `build.mjs`, `h.mjs`, `rendu.mjs`, `audit.mjs` et `marketing/render.mjs` ne contiennent plus rien du module : tout est dans `config.mjs` (`slug`, `titreCouv` [début, dernier mot en jaune], `coverTop`, `pill`, couleurs, `casNom`, `posterPages`, `textes` : accueil, `bloc3`, `motLabel`, jour J, fin). Le plan de révision 14 et 7 jours se calcule depuis les chapitres (`court`). Les recalculs indépendants de l'audit vont dans `contenu/recalc.mjs`. Seuls `style.css` (en-tête de page, couleur) et `contenu/` changent à la main. Avec 8 chapitres : parties 9 (méthode), 10 (examens), 11 (mémo).
    - Pièges trouvés : (1) une regex recopiée à la main perd ses espaces insécables : le « % » d'une formule n'est plus protégé et KaTeX le prend pour un commentaire (le signe disparaît) ; ne jamais retaper `maths()` ni `typo()`, les copier ; `audit.mjs` signale maintenant toute formule avec un % non protégé. (2) `fr(x, 0)` plantait (pas de décimales) : corrigé. (3) Éviter les cas d'arrondi au demi (−3,125) dans les énoncés : `R` et `nf` arrondissent vers le haut, le lecteur vers le bas. (4) L'audit lit une proposition « 18 quintaux par hectare » comme 18 (unité retirée) : deux propositions numériques égales sont refusées. (5) Le cas 1.1 du cahier de management avait les mêmes chiffres que l'exercice du cours : toujours inventer ses propres données.
    - Management des Organisations S3 : `managementorg_cours` (10 chapitres) regroupé en 8 (système + contingence + nouvelles théories ; diriger + contrôler + changer). Cahier de **cas** (`casNom: "Cas"`), examen n° 3 = dissertation « Existe-t-il une meilleure façon d'organiser ? » avec copie modèle. 39 suites communes au premier jet (surtout les objectifs recopiés du cours) : 0 après réécriture. 102 pages.
    - Économie du Maroc S3 : `ecomaroc_cours` (10 chapitres) regroupé en 8 (industrie + services ; monnaie + commerce extérieur). Les chiffres viennent du cours (données 2024-2025 datées et sourcées : HCP, BAM, MEF, Office des changes) ; les exercices chiffrés sont **fictifs** et le disent, sauf ceux sur les données officielles. Premier jet à **154 suites communes** (phrases factuelles calquées sur le cours, tableaux de chiffres dans le même ordre) : réécrit jusqu'à 3 (en changeant aussi l'ordre des colonnes et les intitulés des tableaux de chiffres). Examen n° 3 = synthèse « La croissance marocaine dépend-elle encore de la pluie ? ». 107 pages. Chiffres à mettre à jour chaque année (mémo, `formules` de chaque chapitre).
    - Introduction aux Sciences Économiques S1 (`docs/cahier-intro-sciences-economiques/`, 2026-11-06) : dernier cahier du S1 Économie (le S1 a maintenant ses 7 modules en boutique ; reste Langues et Soft Skills, module transversal). Copie du moteur générique d'Économie du Maroc, couleurs S3 → S1 remplacées dans `style.css`, `h.mjs`, `config.mjs`. `introeco_cours` (10 chapitres) regroupé en 8 (objet + rareté ; pensée jusqu'à Marx + depuis 1870). Cahier d'**exercices** ; examen n° 3 = dissertation « L'État doit-il intervenir dans l'économie ? ». 98 pages. Premier jet à **140 suites communes** (définitions et listes calquées sur le cours, titres d'ouvrages en entier, consignes d'exercice recopiées) : 3 après réécriture, toutes dans des citations officielles (Robbins, Brundtland). Réécrire en lot : un fichier « ancien → nouveau » appliqué par un petit script qui refuse tout remplacement qui ne tombe pas exactement une fois. Relecture à l'image : dans un schéma SVG, une étiquette posée sur un arc le chevauche (couper en deux lignes, au centre) ; sur un graphique d'offre et de demande, étiqueter `D`, `O`, `O'` et expliquer dans la légende ; un `flow` de plus de 5 étapes passe sur deux lignes ; un corrigé de 40 QCM qui déborde de 2 lignes : fusionner le titre « Corrigé et barème » avec celui de l'encadré.
    - **Série S5 Gestion (2026-11-06, « les 3 modules les plus cherchés »)** : modules S5 encore sans cahier triés par poids dans le parcours Gestion financière et comptable (GFF), le plus suivi en gestion : Choix d'investissement, Comptabilité approfondie, Droit des affaires. Pas de statistiques locales (Upstash n'est lisible que par le Worker) : à confirmer dans Console › Statistiques. Couleurs S1 → S5 remplacées dans `style.css`, `h.mjs`, `marketing/render.mjs` (`#0c4a6e`, `#0369a1`, `#bae6fd`, `#e0f2fe`, `#f0f9ff`). Fiche boutique ajoutée par un petit script qui lit `stats.json` et `config.mjs` (sommaire, chiffres, lien `/cours/<id>` contrôlé). `npm run check` local : l'audit signale ~570 liens cassés vers `public/bac/nationaux/*.pdf`, absents du poste (sparse checkout, fichiers marqués `S`) : ce n'est pas une régression.
    - Choix d'Investissement S5 (`docs/cahier-choix-investissement/`) : `choixinvest_cours` (9 chapitres) regroupé en 8 (projet + flux ; choix du financement + plan de financement). `contenu/outils.mjs` : `van`, `tri` (dichotomie), `an`, `annuite`, `acquise`, `delai`, `tableauEmprunt`, `cf` ; `recalc.mjs` recalcule par une autre méthode (sécante ; s'arrêter quand `fb === fa`, sinon `NaN`). IS 20 % (taux de 2026). Cahier d'**exercices** ; examen n° 3 = trois exercices (durées différentes, risque, DPS et CMPC). 102 pages. 23 suites communes au premier jet (objectifs, définitions) : 1 après réécriture (une formule). Corrigé de 40 QCM qui débordait de 6 lignes : classe `corrige serre` (`.corrige.serre .cq { margin-bottom: 0.5mm }`). Un solde nul de plan de financement s'écrit 0, pas « — ».
    - Comptabilité Approfondie S5 (`docs/cahier-comptabilite-approfondie/`) : `comptaapprof_cours` (11 chapitres) regroupé en 8 (amortissements + cessions ; subventions + hors bilan + événements postérieurs ; fusions + consolidation). **Liste des comptes** : PDF « Plan comptable marocain (CGNC) » de dreamjob.ma (récupéré par WebFetch, puis `pdftotext -layout`, mise en page en deux colonnes à lire avec soin). `contenu/outils.mjs` porte `COMPTES` (intitulés du PCGE) et `J(lignes, {date, lib})` : écriture au journal qui **arrête le build** si elle est déséquilibrée ou si un compte manque à la liste (styles `.tab.jr` en fin de `style.css`). Erreur trouvée dans le cours gratuit : provision pour perte de change en **4506** (4505 = amendes, doubles droits et pénalités) ; production immobilisée corporelle = **7143** (7142 = incorporelle) ; en-cours de construction 2392, de matériel 2393. Piège de build : une chaîne entre guillemets doubles qui contient `$${…}` n'est pas interpolée ; le `$$` ouvre alors une formule « display » que `typo()` ferme au `$$` suivant, plusieurs pages plus loin, et tous les nombres entre les deux sortent en `57\,600` (l'audit le voit : recalculs « introuvables » et « % non protégé »). Script de contrôle : nombre impair de `$` par ligne. Une proposition de QCM chiffrée ne commence pas par « + » (l'audit ne la lit pas comme un nombre) ; `v:` seulement si la proposition est un nombre seul. 32 suites communes au premier jet, 14 après réécriture : toutes sont des intitulés officiels de comptes. 108 pages.
      - **Mise à jour « moins de QCM, de vrais exercices »** (demande de Saad, 2026-12-01 : « minimise les QCM et ajoute des vrais exercices… cherche des exercices des profs ») — méthode à reprendre pour tout cahier chiffré : (1) relever les **types** d'exercices réels, sans recopier les chiffres : recherche web (TD et examens FSJES/ENCG) **et** les sujets de concours Master déjà en base (`public/data/concours.json`, filtrer `enonce_md` par mots-clés du module) ; types retenus ici : état des créances douteuses, écritures du comptable à rectifier, taux retrouvé depuis une plus-value, tableau des provisions, logiciel produit en interne (phases), facture de camion à ventiler, crédit-bail mobilier (mensualités à terme échu, dépôt de garantie imputé sur l'option) et immobilier (terrain non amorti), état des titres de placement, participation achetée en deux fois (CMUP, cession partielle, reprise au prorata), achèvement en détail, contrat qui bascule dans la perte en N+1, subvention mal passée en 7161 et terrain subventionné (reprise sur 10 ans d'inaliénabilité), subvention globale remboursée (part déjà reprise en 6588), fusion depuis un bilan (non-valeurs retirées), bilan consolidé par intégration globale ; (2) `contenu/tdNN.mjs` = 2 exercices de niveau examen par chapitre, ajoutés après ceux de `chNN.mjs` par `contenu/charge.mjs` (utilisé par `build.mjs` **et** `audit.mjs`) ; (3) `config.mjs` : `SELECTION` (index des QCM et questions gardés : 5 QCM, 3 questions), 6 définitions et 5 pièges par chapitre, `LEXIQUE_RETIRES` ; examen n° 1 passé de 40 à 20 QCM ; l'audit contrôle 5 / 3 / 4 par chapitre ; (4) `J()` sort une écriture par `<tbody>` avec une **ligne de date** « ---- 31/12/N ---- », et `build.mjs` fusionne les écritures qui se suivent en un seul journal (un en-tête, comme un journal tenu à la main). Comptes ajoutés à `COMPTES` (relevés sur `pcge.txt`) : 6182 (créance irrécouvrable, comme le cours), 3417, 6119, 7127, 7381, 6125, 2930, 6194, 7194, 4505, 6595, 2285, 7142, 2220 (logiciels), 2822, 6192, 2486, 2832, 6588, 1481. Recalculs indépendants ajoutés à `recalc.mjs` (montants **positifs** : le PDF écrit « − 18 000 » avec une espace, l'audit ne trouverait pas « −18 000 »). Bug corrigé dans `audit.mjs` : `norm` utilisait `/s+/` (barre perdue) au lieu de `/\s+/`. Résultat : 70 QCM (au lieu de 170), 24 questions, **36 exercices** (au lieu de 20), 62 mots, **117 pages** (au-dessus des 100 : question posée à Saad). Fiche boutique, couverture v2, aperçu v2 (`--version 2`), posters, copies `Desktop\PDF`, `G:\My Drive\pdf`, `EnvoiPDF\cahiers` mis à jour ; dans l'app EnvoiPdf, la nouvelle édition n'avait été mise que dans le compte elmaataouinotes : passée dans la bibliothèque saadconcours.space le 2026-12-02 par `node tools/maj-cahier.js "Microéconomie (S1)"` (mise à jour M0001).
    - Droit des Affaires S5 (`docs/cahier-droit-affaires/`) : `droitaffaires_cours` (10 chapitres) regroupé en 8 (lettre de change + billet à ordre + chèque ; prévention + redressement + liquidation). Cahier de **cas pratiques** (`casNom: "Cas pratique"`), corrigés par `syl()` (faits, problème, règle, solution) et bloc 3 « Les articles à citer » par `art()` (`contenu/outils.mjs`) ; examen n° 3 = dissertation « Le fonds de commerce est-il un bien comme les autres ? ». **Textes vérifiés** (PDF d'adala récupérés par WebFetch, gardés avec leur `.txt` dans `docs/_textes/`, lecture par `node docs/_outils/art.mjs <texte> 79 80…`) : Code de commerce consolidé au 19/12/2019 (avec les lois 49-16, 73-17, 21-18), loi 53-95, loi 114-13. Erreurs évitées grâce au texte : l'art. 81 ne demande **pas** le chiffre d'affaires dans l'acte de vente du fonds ; l'art. 715 (paiements en période suspecte) n'exige **pas** que le cocontractant connaisse la cessation des paiements ; l'art. 714 permet d'annuler les donations des **six mois** précédant la cessation ; preuve libre et solidarité présumée = art. **334 et 335**. Le chèque sans provision a été réformé par la **loi 71-24** (en vigueur en 2026) : le cahier la signale sans chiffres tant que le texte publié n'est pas vérifié. 73 suites communes au premier jet (phrases calquées sur les articles) : 0 après réécriture. 100 pages.
    - **Le dossier temporaire peut être vidé en cours de session** (scripts et textes perdus le 2026-11-06) : garder les outils dans `docs/_outils/` (`rempl.mjs` remplacements « ancien → nouveau » refusés s'ils ne tombent pas une fois, `art.mjs`, `dollars.mjs` formules mal fermées, `boutique.mjs` fiche boutique depuis `stats.json` et `config.mjs`) et les textes officiels dans `docs/_textes/` (avec `pcge.txt`, la liste des comptes du CGNC). Commit : pas d'identité git configurée sur le poste, utiliser `git -c user.name="SAADDEV0" -c user.email=… commit`.
    - **Cahier en arabe : Droit de la famille, قانون الأسرة S3** (`docs/cahier-droit-famille/`, 2026-11-07). Saad a choisi l'arabe (question posée : le nom du module était écrit en arabe). Modèle pour tout cahier arabe : `config.mjs` porte `langue: "ar"`, `coursId` de `droit.json`, `casNom: "نازلة"` ; moteur RTL : `<html lang="ar" dir="rtl">`, polices Noto Naskh Arabic (texte) et Cairo (titres), chiffres occidentaux, lettres أ ب ج د, encadrés à bordure droite, `@page` avec en-tête arabe à droite et numéro à gauche, lexique arabe → français (`[[fr:mot]]` isole un mot français), `eq()` pour un calcul de gauche à droite, `arbre()` pour un schéma en branches. La ponctuation « , ; ? » après une lettre arabe devient « ، ؛ ؟ » au build. Marqueurs de pages lus par `/ZZ([A-Z]+?d*)Z/` (pdftotext perd parfois le dernier Z).
      - **Textes** : Moudawana consolidée au 29/07/2021 (PDF adala `api/uploads/2024/07/22/مدونة الأسرة-….pdf`, le lien `new_ar_pdf` est mort), dans `docs/_textes/moudawana-2024.txt` ; lecture d'un article : `node docs/_outils/mada.mjs <texte> 19 20`. La réforme annoncée en 2023-2024 n'est **pas** votée (novembre 2026) : le cahier applique la loi 70.03 et le dit.
      - **Audit arabe** (`audit.mjs` + `contenu/verif.mjs`) : 338 couples [article, formule du texte officiel] ; l'audit repère les en-têtes « المادة N » dans l'ordre (en écartant les renvois « أعلاه / بعده / من القانون / و84 », « بالمادة / في المادة ») et refuse toute formule absente de l'article cité ; il contrôle aussi le premier article de chaque livre et que tout numéro cité existe. Pièges du PDF officiel : l'en-tête de l'article 15 sort « المادة 215 » (renvoi de note collé) et « للقواعد » ne contient pas « القواعد » : chercher ces formules dans tout le texte (numéro 0). Normalisation arabe pour la reprise du cours (alef, ya, ta marbuta, sans voyelles). Résultat : 0 erreur ; 57 suites de 10 mots communes avec le cours gratuit, toutes des citations du texte de la loi (le cours cite les mêmes articles).
      - Accords en arabe (3 à 10 : pluriel ; 11 et plus : singulier, « 110 صفحات », « 160 سؤالا ») calculés dans `build.mjs`, `render.mjs` et `CahierCours.js`. Posters : message WhatsApp court (« أريد دفتر قانون الأسرة (S3) بـ50 درهما »), sinon le QR de la couverture est trop dense et ne se lit pas. 110 pages, 160 QCM, 40 questions, 10 نوازل, 91 termes.
    - **Mise à jour Microéconomie S1** (`docs/cahier-microeconomie-s1/`, 2026-12-01 ; demande « micro c'est un module de pratique non QCM ») : la source de 2026-10-30 avait disparu, cahier reconstruit sur le moteur de `cahier-microeconomie-approfondie` (couleurs S5 → S1). **Règle de Saad pour un module de calcul** : QCM **seulement pour les questions de cours** (6 par chapitre ; l'audit refuse tout QCM à réponse chiffrée ou avec `v:`), les calculs en exercices rédigés ; TD de **4 exercices** par chapitre (niveaux 1 à 4 affichés ●○○○ → ●●●●, champ `td: [{ niveau, titre, enonce, travail, corrige }]`, rendu `td()` de `rendu.mjs`) ; **4 examens blancs gradués** (facile : QCM de cours, vrai ou faux, calculs directs ; moyen ; difficile ; très difficile), champ `niveau` dans `examens.mjs`, au format FSJES (1 h 30 à 2 h, sur 20, vrai ou faux + QCM de cours + exercices consommateur et entreprise ; format vérifié sur un examen blanc corrigé de Micro II de la FSJES Aïn Chock et des sujets de Micro I en ligne). Renvois au cours par `rv(c, ch, titre)` (c = 1 Micro 1, 2 Micro 2) : l'audit vérifie chaque titre dans `docs/_cours-micro1.md` / `_cours-micro2.md`, exige un renvoi dans chaque bloc `.cor` et les retire avant la recherche des suites communes. 10 chapitres (Micro 1 ch. 1-4 + Micro 2 ch. 1-6 : le S1 Gestion couvre les deux). `config.mjs` porte `maxPages`, `nQcmChap`, `nQuestChap`, `nTd`, `nExam`, `cours`, `titreColle` (titre de couverture sans espace : « Micro » + « économie » en jaune). Place : objectifs retirés, bilan à 4 cases courtes sans réserve sous son titre (`.bilan-wrap h2.blk`), sinon le bilan tombe seul sur une page. Piège trouvé : un cartel « tricher = meilleure réponse à 22,5 » donne des gains **égaux** quand l'autre triche (pas de dominance stricte) ; prendre la quantité de Cournot comme tricherie. 30 suites communes au premier jet, 1 après réécriture (chiffres d'une matrice). 94 pages, 40 exercices de TD, 12 exercices d'examen, 66 QCM de cours, 20 questions, 52 termes. Couverture boutique `couverture-v2.webp`, fiche mise à jour par `_fiche.mjs`. **Édition du 2026-12-05** (demande « tu as oublié la méthode de Lagrange… surtout maximisation et minimisation ») : partie hors chapitres `contenu/lagrange.mjs` (partie 11, avant la méthodologie : fiche des 4 programmes max U / min dépense / max Q / min coût, méthode en 6 étapes, hessien bordé, puis 4 exercices `L.1` à `L.4` rendus par `td()`, niveaux 1 à 4), branchée dans `build.mjs` (`P.LG`, sommaire, plans de révision) ; recalculs indépendants ajoutés dans `recalc.mjs` ; copie du cours `docs/_cours-micro1.md` rafraîchie pour les renvois (« La méthode de Lagrange », nouvelle section 4.5 du cours Micro 1). Une partie transversale de ce type ne touche pas les quotas par chapitre de l'audit. 99 pages ; Drive M0004 ; aperçu `--version 3` ; APK versionCode 19. **Nouveau nom le 2026-12-06** (Saad : « le cahier couvre tout le programme de micro, change le nom de micro 1 à micro seulement ») : boutique « Cahier de préparation — Microéconomie » (l'id `cahier-microeconomie-s1` et son URL ne changent pas), couverture « S1 et S2 » (`couverture-v3.webp`), `config.mjs` avec `sem: ""` (le moteur omet alors le semestre du titre et des métadonnées). Drive : fichier renommé « Microéconomie.pdf » par l'action `rename` (même id, acheteurs et prix suivent), puis mise à jour M0005 (M0004, non envoyée, est périmée). **Piège** : les anciennes commandes enregistrées sous le nom « Microéconomie (S1) » n'étaient plus reconnues comme acheteurs (1 au lieu de 4) ; d'où la table `CAHIERS_RENOMMES_` dans `backend/Code.gs` et `CAHIERS_RENOMMES` dans `web/app.js` (ancienne clé → nouvelle), déployée par clasp (@9). **Tout renommage de cahier vendu** : ajouter l'ancienne clé à ces deux tables et redéployer avant de lancer la mise à jour. APK versionCode 20 (v3.4).
    - **Mise à jour Comptabilité générale 1 S1** (`docs/cahier-compta-generale-1/`, 2026-12-02 ; demande « audit, plus de pratique, exercices pris des ouvrages et des examens réels, plus d'examens facile, moyen, difficile et très difficile, un TD après chaque chapitre avec les exercices possibles, minimise les autres choses ») : **modèle pour refaire un cahier de pratique**. Audit de l'ancienne édition (source d'octobre perdue, lu sur la fiche) : 190 QCM, 18 exercices, 3 examens. Cahier reconstruit sur le moteur de `cahier-microeconomie-s1` + l'outil d'écritures de `cahier-comptabilite-approfondie`. **Exercices « réels »** : la recherche web ne donne pas de sujet FSJES S1 complet lisible (Studocu, Scribd fermés) ; on relève les **types** et la **forme** (factures à établir puis journal, TVA du mois, consignation boni/mali, facture à trous, taux à retrouver, effets escomptés/impayés/renouvelés, bordereau de 3 effets avec jours de banque et minimum, bilan à classer, CPC à remonter, comptes en T à remonter en journal, journaux auxiliaires et centralisation, corrections d'erreurs) et on écrit nos propres chiffres (jamais recopier un sujet ni un ouvrage). Structure : TD de **4 à 6 exercices** selon le chapitre (`config.nTd = { ch: n }`, niveaux croissants de 1 à 4, l'audit le vérifie) ; **8 examens** (2 faciles, 2 moyens, 2 difficiles au format FSJES, 2 très difficiles de synthèse : journal d'un mois complet ; bilan d'ouverture → journal → balance → CPC et bilan) ; 4 QCM et 1 question par chapitre ; blocs « définitions » et « bilan à cocher » retirés (place). `contenu/outils.mjs` : `COMPTES` (PCGE + conventions du cours : 71276 port facturé, 71275 bonis, 61317 malis, 63115 intérêts d'escompte, 3424 pour l'impayé, 5115 virements de fonds), `J` (écriture contrôlée), `facture` (cascade recalculée, consignation), `T`, `bilan`, `cpc`, `balance`, `grandLivre` (balance à 6 colonnes), `calc`, `interet`, `jours`, `dh` (montants à 2 décimales : 3,60). Un compte de 4-5 chiffres en réponse de QCM n'est pas un « QCM de calcul » (audit corrigé). `h.mjs` : lignes « a) … » en liste compacte. Journal resserré (`.tab.jr td` padding 0,55 mm). 31 recalculs indépendants (`recalc.mjs`), 107 renvois au cours, 24 suites communes (intitulés officiels du CPC). Sel `m754`. **123 pages** (au-dessus de 100 : choix de Saad, plus de pratique), 50 exercices de TD, 21 exercices d'examen, 52 QCM, 38 termes. Couverture et posters v2 (stats : exercices de TD, examens, exercices d'examen, QCM), fiche par `_fiche.mjs`, aperçu `--version 2`, Drive (mise à jour M0003), APK 2.9.
    - **Comptabilité générale 2 S2** (`docs/cahier-compta-generale-2/`, 2026-12-02 ; demande « TD après tout chapitre (pratique) ») : copie du moteur de CG1, couleur S2 (#701a4f), 11 chapitres = les 11 du cours `comptagen2_cours` (extrait dans `docs/_cours-comptagen2.md`, lu par l'audit via `coursMd`). `contenu/outils.mjs` propre à CG2 : `planLin` (prorata mois ou jours), `planDeg` (coefficient, passage au linéaire marqué *), `creances` (tableau de suivi), `bilanCl` (brut / amortissements / net), `incidences`, `cpc`, `impot` (IS 20 % ou cotisation minimale 0,25 %, au moins 3 000). 48 TD, 8 examens (2 faciles avec QCM, 2 moyens, 2 au format FSJES, 2 cas de synthèse jusqu'au CPC et au bilan), 101 pages, 50 DH. Pièges vus : un QCM dont la bonne réponse est un nombre (« 2 ») est refusé par l'audit ; la durée du plan de révision est calculée (`nJours`, 15 jours avec 11 chapitres) ; `marketing/render.mjs` écrit la couverture **relativement au dossier courant** : le lancer depuis la racine du dépôt, avec les pages des affiches dans `marketing/_pages/` (`node snap.mjs cahier.pdf marketing/_pages 1,44,81`).
    - Mathématiques S1 (`docs/cahier-mathematiques/`, 2026-10-31), commun à l'Économie et à la Gestion : modèle pour un module de maths. `contenu/outils.mjs` porte `memeDerivee` (compare chaque dérivée écrite à une dérivée numérique), `solve`, `det3`, `com3`, `Mx`, `Dt`, `TV` (tableau de variations) et `Venn`. Intervalles écrits `[a ; b]`, jamais `[a, b]` : la virgule entre deux chiffres devient une décimale. `build.mjs` écrit `]{-}` pour garder `]-3 ; 2[` sans espace de soustraction. Dans `${ex("...")}`, un `${...}` n'est pas remplacé : prendre des accents graves. `audit.mjs` lit « IA » dans `AI = IA` : ne pas écrire ce produit. Audit à part : optimums par force brute, systèmes et Leontief par substitution directe dans les énoncés.
    - Microéconomie Approfondie S5 (`docs/cahier-microeconomie-approfondie/`, 2026-11-08) : copie du moteur de Choix d'Investissement (déjà en couleur S5). `microapprof_cours` a 8 chapitres : un chapitre par chapitre. Cahier d'**exercices** ; examen n° 3 = trois exercices (échange, jeu mixte, duopole asymétrique). `contenu/outils.mjs` : `cdDemande`, `cdDepense` (dépense minimale Cobb-Douglas), `verifOptimum` et `argmax` (force brute), `cournot`, `stackelberg`, `cartel`, `hhi`, `mixte` et `nashPurs` (jeux 2 × 2), `jeu` (matrice de gains) et `arbre` (jeu séquentiel en SVG). `recalc.mjs` refait les calculs par section dorée et dichotomie. Données toutes inventées (pas celles du cours : thé de Fès, conserverie d'Agadir, cimenteries). 67 suites communes au premier jet (objectifs, définitions, consignes « Déterminez… ») : 0 après réécriture. 104 pages, 170 QCM, 95 termes. Relecture à l'image : les indices Unicode (`q₁`, `R₂`) ne s'affichent pas dans la police des graphiques : écrire `q1` ; dans un graphique serré, mettre les étiquettes le long des pointillés près de l'axe (EC, E(W), optimum, marché) plutôt que sur les points.
    - Économie d'Entreprise S1 (`docs/cahier-economie-entreprise/`, 2026-11-09), module ajouté au site le même jour : copie du moteur d'Intro Sciences Éco (couleur S1). `ecoentreprise_cours` a 8 chapitres : un chapitre par chapitre. Cahier d'**exercices** ; examen n° 3 = dissertation « L'entreprise a-t-elle pour seul but le profit ? ». `contenu/outils.mjs` : `TFR` (cascade complète, arrête le build si produits − charges ≠ résultat net), `CAF`, `levier` (formule = calcul direct), `baumol`, `van`, `tri`, `delai`, `hhi`, `tcam`. Comparaison de reprise faite sur le cours **et** les exercices du site (`_cours.md` + `lib/fsjesContenu/ecoentreprise.js` → `_compare.md`) : 130 suites communes au premier jet (titres d'ouvrages, rubriques du TFR, définitions), 4 après réécriture (titre de Cantillon, titre du chapitre 7, nom officiel de l'OMPIC, une suite de chiffres). 85 pages, 170 QCM, 17 exercices, 105 termes. Dans PowerShell, `pdftotext` n'est pas dans le PATH : `$env:PATH = "C:\Program Files\Git\ucrt64\bin;" + $env:PATH`. Remise : PDF dans `Desktop\PDF` **et** `G:\My Drive\pdf` (demande de Saad), posters dans `Desktop\PDF\posters`.
    - Gestion des Ressources Humaines S4 (`docs/cahier-grh/`, 2026-11-17) : **premier cahier du S4**, couleur brique (`#7c2d12`, `#9a3412`, `#fff7ed`, `#fed7aa`, `#ffedd5`, `#fffaf5` remplacent les codes S3 dans `style.css`, `h.mjs`, `marketing/render.mjs`). Copie du moteur de Management des Organisations. `grh_cours` a 8 chapitres : un chapitre par chapitre. Cahier de **cas** (`casNom: "Cas"`) ; examen n° 3 = dissertation « Le salaire suffit-il à motiver les salariés ? ». `contenu/outils.mjs` : `effMoyen`, `rotation`, `absent`, `grille` (poids = 100 %), `tauxAnciennete` (art. 350), `majoration` (art. 201), `irMensuel` et `paie` (bulletin ligne par ligne : CNSS 4,48 % plafonnée à 6 000 DH, AMO 2,26 %, frais pro 35 % ou 25 % avec plafond, barème IR mensuel 2026), `masse` (effets niveau, masse, report), `indemnite` (art. 53) et `dommages` (art. 41), `delegues` (art. 433), `repSyndicaux` (art. 470), `atteinte` (inverse les indicateurs à minimiser, plafond), `roi`, `vroom`. **Textes** : Code du travail consolidé d'adala (`api/uploads/2024/04/30/code du travail-1714463246806.pdf`, version du 26/10/2011 ; réforme 03-26 annoncée pour 2027, non votée en novembre 2026) dans `docs/_textes/code-travail.txt`, lecture par `node docs/_outils/art.mjs`. Tous les chiffres du cours se sont vérifiés (essai art. 13-14, CDD art. 16-17, art. 37, 39, 41, 52-53, 62-63, 138, 184, 201, 231, 350, 430-433, 457, 464-466, 470, 526, 551, 557, 567). Prudence : la **déduction pour charges de famille** de l'IR n'est pas la même selon les sources (500 ou 600 DH par an en 2026) : les bulletins du cahier prennent des salariés sans personne à charge ; le délai de préavis de grève (loi organique 97-15) n'est pas chiffré ; nombre de délégués au-delà de 1 000 salariés : ne prendre que des tranches pleines de 500 (le texte ne dit pas si une tranche entamée compte). Pièges de l'audit : une proposition « 280 heures-stagiaires » n'est pas lue comme un nombre (le trait d'union), ni « +12 » ; le texte « IA » est interdit (attention aux sigles RH). Comparaison sur `_cours.md` + `lib/fsjesContenu/grh.js` : 79 puis 11 suites communes au premier jet, 5 après réécriture (noms officiels de l'ANAPEC et de l'OFPPT, durées d'essai, taux d'ancienneté, tranche de l'IR). 99 pages, 170 QCM, 17 cas, 117 termes. Relecture à l'image : dans un schéma SVG, une étiquette posée à gauche d'une forme la chevauche (la retirer ou décaler) ; un texte de case trop long déborde (deux lignes) ; un sommet de pyramide trop étroit coupe le mot (étiquette au-dessus).
    - Introduction à l'étude du droit musulman S1 (`docs/cahier-droit-musulman/`, 2026-11-19) : **premier cahier de la Licence de Droit en français**. Le module existe deux fois dans `droit.json` (`introduction-etude-droit-musulman-s1` en français, `introduction-etude-charia-ar-s1` en arabe) : demande écrite en français → cahier français lié au cours français (`coursId` de `droit.json`, sans `langue`) ; l'annonce s'affiche sur `/droit/<id>` sans code en plus. Copie du moteur de Droit des Affaires (cas pratiques, `syl`, `art`), couleurs S5 → S1. 7 chapitres du cours = 7 chapitres ; parties 8 (méthode), 9 (examens), 10 (mémo). Examen n° 3 = dissertation « Le droit musulman est-il un droit figé ? ». `contenu/outils.mjs` : `succ(actif, [[nom, "1/8"] | [nom, {parts: 2}]])` fait le partage successoral en fractions entières (parts fixes, même dénominateur, reste aux universels) et **arrête le build** si le total ≠ actif ou si une part n'est pas entière ; pas d'`awl` ni de `radd` : choisir des familles où le reste va à un universel (fils, frère germain). **Textes vérifiés** (dans `docs/_textes/`) : Constitution 2011 (PDF adala `api/uploads/2024/02/28/costitution-1709118294788.pdf`, lu par regex sur le `.txt` : préambule, art. 1, 3, 19, 41, 70, 175 ; le texte officiel écrit « Ouléma »), DOC consolidé au 18/03/2021 (`doc-1913.txt` : art. 91, 92, 94 = lâ darar ; 230 ; 399, 400, 404 = preuve ; 475, 476 = usages ; **870** = intérêts nuls entre musulmans), loi 39-08 (BO 7158, `loi-39-08-droits-reels.txt` : art. 1 = loi, puis DOC, puis rite malékite ; art. 292 = chouf'a), Code de la famille (art. 4, 19, 20, 24, 25, 49, 50, 56-59, 277, 280, 301, 322, 330, 332, **333** meurtrier, 335-359 parts, 369-372 legs obligatoire, 400). Versets cités en sourate et numéro, hadiths en résumé, sans trancher de débat religieux. 78 suites communes au premier jet (définitions de charia, Sunna, ijmâ', listes de sources, contrats participatifs), 10 après réécriture, toutes des citations officielles (Constitution, Code pénal art. 3, nom du Comité charia). 97 pages, 155 QCM, 15 cas, 97 termes. `snap.mjs` et `_qr.mjs` échouaient au premier lancement (pdf.js ou jsQR pas encore chargé) : attente portée à 9 s.
    - Sociologie du droit S1 (`docs/cahier-sociologie-droit/`, 2026-11-19) : même cas que le droit musulman (cours français `sociologie-droit-s1` de `droit.json`, à côté de la version arabe `sociologie-juridique-ar-s1`). Copie du moteur du droit musulman (S1). 7 chapitres = 7 chapitres ; examen n° 3 = dissertation « La loi peut-elle changer la société ? ». `contenu/outils.mjs` : `taux`, `tx` (« a ÷ b × 100 = x % »), `variation`, `vx`, `pyramide` (pyramide des litiges : passages calculés, arrête le build si un niveau dépasse le précédent) ; `syl` dit « La règle ou la théorie ». Textes vérifiés : Code de la famille art. 2, 16 (période transitoire de 15 ans), 19-21, 65, 81, 94-97 (discorde jugée dans les six mois) ; Constitution art. 19, 107, 117, 118, 120, 121, 126 ; loi 39-08 art. 4. Lois citées sans numéro d'article (28-08, 32-09, 16-03, 81-03, 45-00, 42-10, 95-17, 62-17, 77-15, 103-13, 19-12, 09-08). 113 suites communes au premier jet (définitions, tableaux d'auteurs, chronologie de la réforme de 2004), 8 après réécriture : titres d'ouvrages (Gurvitch, Evan), nom officiel du plan de 1999, phrase de Montesquieu, formule de l'art. 4 de la loi 39-08. 95 pages, 155 QCM, 15 cas, 97 termes.
    - Théorie générale du droit constitutionnel S1 (`docs/cahier-droit-constitutionnel/`, 2026-11-19) : cours français `theorie-generale-droit-constitutionnel-s1` de `droit.json` (à côté de la version arabe et des Grands systèmes du S2). Moteur du droit musulman (S1). 7 chapitres = 7 chapitres ; examen n° 3 = dissertation « Le régime politique marocain est-il un régime parlementaire ? ». `contenu/outils.mjs` : `REP` = 395 (loi organique 27-11), `CONS` = 120 (art. 63 : 90 à 120), `fraction(n, a, b)` (seuil arrondi au-dessus), `majAbs(n)`, `plusFortReste(sieges, listes, base)` (tableau complet, arrête le build si le total est faux ou si deux restes sont égaux au rang décisif). Tous les seuils des cas sont calculés : 79, 66, 198, 264, 80, 344, 30, 40. **Constitution vérifiée article par article** sur le `.txt` d'adala (préambule, 1, 2, 5, 6, 11-16, 27, 29-31, 41, 42, 47, 48, 51, 53, 55, 60, 62, 63, 70, 85, 88, 96-98, 103-107, 129-140, 143, 145, 172-175, 180). **Erreurs du cours gratuit** : la saisine sur un **traité** (art. 55) se fait par **un sixième des députés ou un quart des conseillers**, pas par les seuils des lois (un cinquième, quarante) ; l'art. 6 dit « obligation de **publication** » (pas « publicité »). À noter aussi : art. 103 et 105 (trois jours francs ; pas de nouvelle censure pendant un an), art. 106 (motion d'interpellation des conseillers, débat sans vote), art. 97-98 (élections dans deux mois ; pas de nouvelle dissolution avant un an). Prudence : l'entrée en vigueur de la loi organique sur l'exception d'inconstitutionnalité (art. 133) n'est pas vérifiée : le cahier dit de la contrôler. Sensibilité : ne jamais inventer un « État » sécessionniste avec un nom de lieu marocain (cas d'école : île imaginaire « Varona »). 142 suites communes au premier jet, 50 après réécriture, toutes des formules de la Constitution, de la Convention de Montevideo ou la citation de Montesquieu. Une QCM d'examen en double avec un chapitre (audit) : changer le texte de la question. 94 pages, 155 QCM, 15 cas, 97 termes.
    - Introduction à l'économie et à la gestion S1, Droit public (`docs/cahier-intro-economie-gestion-droit/`, 2026-11-19) : module de Droit **séparé** des deux modules de la Licence Économie et Gestion (décision de Saad, recette K5), cours `introduction-economie-gestion-s1` rédigé le même jour. Moteur du droit constitutionnel (S1, `syl`, `art`), avec des calculs qui arrêtent le build (`contenu/outils.mjs` : `tv`, `reel`, `equilibre`, `elast`, `pibDep`, `multi`) et un graphique d'offre et de demande (`G`, ch. 4). 7 chapitres = 7 chapitres ; parties 8 (méthode), 9 (examens), 10 (mémo) ; examen n° 3 = dissertation « Le marché suffit-il à organiser l'économie ? ». Textes vérifiés : Constitution art. 8, 29, 31, 35, 36, 39, 75, 77, 147, 166 ; Code de commerce art. 6, 58 ; DOC art. 982 ; loi 114-13 art. 1-3. 63 suites communes au premier jet, 10 après deux passes de réécriture (`_rempl1.json`, `_rempl2.json`) : citations de la Constitution, du DOC et de la loi 114-13, un titre de chapitre, une formule. Relecture à l'image : sur le graphique, deux repères d'axe trop proches (600 et 660) se chevauchent et une étiquette posée à droite de la dernière abscisse est coupée (`anchor: "end"`). 88 pages, 155 QCM, 15 cas, 100 termes. En boutique le 2026-11-20 (`cahier-introduction-economie-gestion-s1`, 50 DH, fiche `docs/_outils/fiche-ieg.json`) : l'annonce s'affiche sur `/droit/introduction-economie-gestion-s1` sans code en plus.
    - **مدخل لدراسة الشريعة S1, en arabe** (`docs/cahier-charia-ar/`, 2026-11-25) : demande écrite en arabe (« مدخل لدراسة الشريعة ajoute cahier de preparation ») → cahier arabe lié au cours `introduction-etude-charia-ar-s1` (le cahier français du même module, `cahier-droit-musulman`, reste à part). Plan non soumis, prix 50 DH comme la série. Copie du moteur arabe de قانون الأسرة, couleurs S3 → S1 (`#134e4a`→`#312e81`, `#115e59`→`#4338ca`, `#eef6f5`→`#eef2ff`, `#a7d3cd`→`#c7d2fe`, `#d5ece8`→`#e0e7ff`, `#f6faf9`→`#f8faff`) et en-tête de page dans `style.css`. 7 chapitres du cours = 7 محاور ; bloc 3 « النصوص التي يجب الاستشهاد بها » (versets en sourate et numéro, hadiths, articles). `contenu/outils.mjs` : `succ(actif, heritiers, { awl })` partage en sahm entiers **avec العول** (arrête le build si une part n'est pas entière ; المنبرية = art. 368, المباهلة = art. 367) ; `syl` passe à la ligne quand une partie commence par une liste (sinon « الحل. - … » reste collé). `contenu/verif.mjs` : 69 formules de مدونة الأسرة, toutes trouvées ; en-têtes 333 et 369 mal extraits du PDF : formule cherchée dans tout le texte (numéro 0). Constitution (الفصل 1, 3, 41, 70, 175) et DOC (الفصل 19, 94, 230, 870) vérifiés sur les `.txt` français ; loi 39.08 citée « المادة الأولى » en toutes lettres (un chiffre serait lu par l'audit comme un article de la Moudawana). Cours extrait dans `docs/_cours-charia-ar.md` pour `COURS=`. 57 suites communes au premier jet (exercices calqués sur ceux du cours : même ordre des cinq sources, mêmes cinq règles), 14 après réécriture (`_rempl1.json`, `_rempl2.json`) : versets, formule du الفصل 41, art. 400, énoncés des قواعد. Piège : un remplacement passé par `node -e` dans bash perd les `\` d'une regex : passer par l'outil d'édition. Sel `m1067`. 109 pages, 145 QCM, 35 questions, 15 نوازل, 116 termes. Fiche `docs/_outils/fiche-charia.json` ; PDF dans `Desktop\PDF` et `G:\My Drive\pdf` (même nom), posters `charia-ar-s1-*`.
    - **مدخل إلى علم السياسة S1, en arabe** (`docs/cahier-science-politique-ar/`, 2026-11-25) : demande « ajoute cahier مدخل إلى علم السياسة » → cahier arabe lié au cours `introduction-science-politique-ar-s1` (le cours français `introduction-science-politique-s1` n'a pas de cahier). Plan non soumis, 50 DH. Copie du moteur de `cahier-charia-ar` (déjà S1). **Module sans نازلة** : `config.mjs` porte `casNom: "حالة"`, `casDef`, `casPluriel`, `casFormes` (accords 1, 2, 3-10, 11+), lus par `build.mjs`, `rendu.mjs` et `marketing/render.mjs` (plus de « نازلة » en dur) ; `syl` dit « المفهوم أو النظرية » et « الجواب » ; bloc 3 « المؤلفون والنصوص » (auteur, livre, date). `contenu/outils.mjs` : `elec` (participation, abstention, exprimés, non-inscrits), `pct`/`px` (calcul `a × 100 ÷ b`, exact en flottant), `dec` (virgule), `marge(p, n)` (marge d'erreur à 95 %), `plusFortReste(sieges, listes, base)` (quotient sur exprimés ou inscrits ; arrête le build si total faux ou restes égaux au rang décisif). **Audit** : `contenu/verif.mjs` = 27 formules **françaises** des fusoul de la Constitution, cherchées dans l'article cité de `docs/_textes/constitution-2011.txt` (en-têtes « Article N ») ; l'audit relève les « الفصل N » du cahier (1 à 180). Le texte arabe de la Constitution n'a pas été trouvé en ligne (sgg, cour constitutionnelle : 404). **Le cours gratuit est dépassé sur un point** : la loi organique 97.15 sur la grève a été adoptée en 2025 (le cours dit « projet déposé en 2016 ») ; le cahier le dit. Formules de gauche à droite : `<bdi dir="ltr" class="eq">` + `.eq { white-space: nowrap }` dans `style.css`, sinon `√(p(1 − p) ÷ n)` se retourne ou se coupe en fin de ligne. Un patch `.mjs` écrit par heredoc a encore perdu les `\` des regex de l'audit (l'audit passait sur un texte abîmé) : relire l'audit après tout patch. 37 suites communes au premier jet (listes d'auteurs et de partis dans l'ordre du cours, définitions), 2 après réécriture (`_rempl1.mjs`, `_rempl2.mjs`) : formule du الفصل 7 et nom officiel de l'instance de probité. Sel `m1215`. 106 pages, 145 QCM, 35 questions, 15 حالات, 118 termes. Fiche `docs/_outils/fiche-spa.json` ; posters `science-politique-ar-s1-*`.
    - **النظرية العامة للقانون الدستوري S1, en arabe** (`docs/cahier-droit-constitutionnel-ar/`, 2026-11-25) : demande « النظرية العامة للقانون الدستوري ajoute cahier de preparation » → cahier arabe lié au cours `theorie-generale-droit-constitutionnel-ar-s1` (le cahier français `cahier-droit-constitutionnel` reste à part). Plan non soumis, 50 DH. Moteur de `cahier-science-politique-ar` (audit des fusoul sur la Constitution française d'adala), avec `casNom: "نازلة"` et `syl` en « الوقائع، المشكل القانوني، القاعدة، الحل ». Le fond suit le cahier français déjà vérifié (mêmes 7 chapitres, mêmes outils : `REP`, `CONS`, `PARL`, `fraction`, `majAbs`, `calc` = « 395 × 2 ÷ 3 = 263,33 », `plusFortReste` qui exige une base divisible par le nombre de sièges), réécrit en arabe avec d'autres noms et chiffres que le cours arabe. **Audit** : `contenu/verif.mjs` = 93 formules sur 55 fusoul, toutes trouvées ; le texte officiel écrit « Article premier » (sans chiffre) : `audit.mjs` le lit comme 1, et le **préambule** est l'article **0** (zone avant l'article 1). Lecture d'un article : `node docs/_outils/fasl.mjs 47 88`. Le cours arabe gratuit reprend l'erreur du cours français sur le **fasl 55** (seuils des lois appliqués aux traités) : le cahier suit le texte (sixième des députés, quart des conseillers) et le dit. Cours extrait dans `docs/_cours-droit-constitutionnel-ar.md`. 48 suites communes au premier jet (citations des fusoul, tableaux recopiés, en-tête du tableau des sièges), 1 après réécriture (`_rempl1.json`) : la formule du fasl 2. **Posters** : titre long sur trois lignes → le sous-titre chevauchait la pastille et l'éventail rétrécissait ; `config.mjs` porte maintenant `titreTaille` (88 au lieu de 124) et `sousPoster` (sous-titre court), lus par `marketing/render.mjs`. Sel `m1722`. 98 pages, 155 QCM, 35 questions, 15 نوازل, 118 termes. Fiche `docs/_outils/fiche-dca.json` ; posters `droit-constitutionnel-ar-s1-*`.
    - **علم الاجتماع القانوني S1, en arabe** (`docs/cahier-sociologie-juridique-ar/`, 2026-11-26) : demande « ajoute cahier de preparation علم الاجتماع القانوني » → cahier arabe lié au cours `sociologie-juridique-ar-s1` (le cours français `sociologie-droit-s1` a son propre cahier, `cahier-sociologie-droit`). Plan non soumis, 50 DH. Copie du moteur de `cahier-science-politique-ar` (S1, `casNom: "حالة"`). 7 chapitres = 7 محاور ; bloc 3 « المؤلفون والنصوص » (auteur, livre, date). `contenu/outils.mjs` : `px`/`pct`/`dec`, `pts` (écart en points entre deux taux), `vx` (variation), `haram(niveaux)` (هرم النزاعات : passages, abandons, taux global ; arrête le build si un niveau dépasse le précédent ou si deux étapes ont la même perte maximale). **Audit double** : `contenu/verif.mjs` exporte `ARTICLES` (fusoul de la Constitution, formules françaises : 13, 14, 15, 19, 41, 107, 110, 117, 118, 120, 121, 162) et `MADA` (articles de la Moudawana, formules arabes : 2, 4, 16, 19, 20, 21, 81, 82, 94, 95, 97, 114, 400) ; `audit.mjs` contrôle les deux et **refuse** tout « المادة N » cité sans formule contrôlée. Règle d'écriture : dans ce cahier « المادة N » = Moudawana, « الفصل N » = Constitution ; un chapitre du cahier se dit « المحور N » (jamais « الفصل 4 », lu comme un fasl) ; une autre loi s'écrit en lettres (« المادة الرابعة من القانون 39.08 »). Piège : la formule « les rapports entre l'administration et les usagers » (art. 162) n'est pas trouvée (apostrophe du texte officiel) : prendre une formule sans apostrophe. Deux exercices recopiaient l'idée de ceux du cours (classement Durkheim, paiement électronique) : remplacés par des cas inventés (corruption et loi 02.13 sur la fraude aux examens ; bail écrit). 25 suites communes au premier jet (tableaux d'auteurs dans l'ordre du résumé du cours, définitions), 1 après réécriture (`_rempl1.py`) : la formule de l'art. 4 de la loi 39.08. Examen n° 1 : 2 QCM seuls sur une page → classe `qserre` (marges réduites, `style.css`). Sel `m1090`. 108 pages, 145 QCM, 35 questions, 15 حالات, 134 termes. Fiche `docs/_outils/fiche-sja.json` ; posters `sociologie-juridique-ar-s1-*`.
    - **القانون الاجتماعي S3, en arabe** (`docs/cahier-droit-social-ar/`, 2026-12-07) : demande « ajoute cahier de preparation pour ce module » juste après « ajoute cours الشغل قانون » (le cours `droit-social-ar-s3` existait déjà : **ne rien changer au cours**, consigne de Saad « tu ne change rien »). Plan non soumis, 50 DH, 99 pages. 7 محاور ; chacun : 10 QCM, 4 questions, **TD de 4 نوازل** (niveaux 1→4, corrigés en syllogisme `syl` + renvoi `rv` à un titre du cours) ; 5 examens blancs (QCM 40, نازلة CDD, موضوع إنشائي, نازلة de fin de contrat, examen final) ; lexique 57 termes. Module **chiffré** : `contenu/outils.mjs` donne `indemnite` (96/144/192/240 h par tranche), `dommages` (1,5 mois par an, plafond 36), `preavis`, `hsup`, `conge`, `horaire` (mensuel ÷ 191) ; milliers avec un point, décimales avec une virgule ; `eq()` pour écrire un calcul de gauche à droite. **Audit** : chaque « المادة N » contrôlé sur `docs/_textes/code-travail.txt` (169/169) et chaque « الفصل N » sur la Constitution — piège : « تعويض الفصل 96 ساعة » est lu comme un fasl de la Constitution, écrire « تعويض الفصل يساوي 96 ساعة ». Faits incertains (délais de préavis de la loi 97.15, montants du SMIG) évités plutôt que cités. Sortie à 115 pages ramenée à 99 sans couper de contenu utile : CSS resserré (corps 10,4 pt / 1,6, corrigés des examens « serre » sur 2 colonnes), totaux écrits en ligne au lieu de tableaux, lexique et mémo raccourcis. `docs/_outils/boutique.mjs` écrit désormais le nombre d'examens (`S.nExam`) dans le sommaire de la fiche au lieu de « ثلاثة » en dur. Drive : `node tools/cahier-drive.js "…\cahier.pdf" "القانون الاجتماعي (S3)" --prix 50` → « Droit (arabe) / S3 ».
    - **المالية العامة S3, en arabe** (`docs/cahier-finances-publiques-ar/`, 2026-12-09) : demande « FAIS CAHIER DE PREPARATION المالية العامة », cours `finances-publiques-ar-s3` lié (cours inchangé). Plan non soumis, 50 DH, 99 pages. Moteur copié de `cahier-droit-social-ar` ; 7 محاور, TD de **4 حالات** (`casNom: "حالة"`) ; 5 examens (40 QCM, questions + حالة chiffrée sur les soldes, موضوع إنشائي sur 130.13, format faculté sur la procédure, examen final) ; lexique 58 termes. Chiffres dans `contenu/outils.mjs` : `soldes` (art. 9 : solde, ordinaire, primaire, besoin de financement), `regleOr` (art. 20), `pct`, `structure` (parts sommées à 100), `tva` (déduction, taux 10/20) ; calendrier de l'art. 49 calculé en JS. **Convention** : « المادة N » = loi organique 130.13 seulement, « الفصل N » = Constitution seulement (jamais « الفصل » pour un chapitre budgétaire : écrire « فصل الميزانية ») ; les autres lois sans numéro d'article. **Audit** : `contenu/verif.mjs` exporte `LOF` (105 formules sur `docs/_textes/lof-130-13.txt`) et `CONST` (38) ; piège corrigé dans `audit.mjs` : « l'article 27 ci-après » dans l'art. 26 était pris pour l'en-tête de l'art. 27 → regex `(?<!l')article N`. **Erreurs du cours gratuit signalées dans le cahier** : 5 catégories de comptes spéciaux (art. 27), pas 6 ; 22 jours pour la Chambre des conseillers (art. 49), pas « environ 25 ». Sortie 104 pages → 99 : les pages presque vides venaient du bilan d'axe seul sur sa page (axes 2, 6, 7) et de corrigés d'examen débordant d'une ligne ; encadrés « في المغرب » retirés et corrigés resserrés, TD et examens intacts. Drive : `node tools/cahier-drive.js "…\cahier.pdf" "المالية العامة (S3)" --prix 50` → « Droit (arabe) / S3 ».

### V3 — Posters d’un cahier
Commande : « fais le poster du cahier X », « change le poster ». Fichier : `docs/cahier-<module>/marketing/poster.html` ; aperçus des pages : `node snap.mjs cahier.pdf marketing/_pages 1,31,55` (couverture + deux pages parlantes) ; export : `node marketing/render.mjs` (+ chemin `.webp` pour la couverture boutique, bloc `#couv`).
- Trois formats : carré 1080 × 1080 (publications Instagram, Facebook, groupes WhatsApp), story 1080 × 1920 (statuts, stories), couverture boutique 3:4 (1080 × 1440, voir V1).
- **Design validé à réutiliser tel quel** (2026-10-29 et 30) : fond plein à la couleur du semestre (V2, point 12 ; indigo pour le S1), bande teal en haut, étiquette jaune du niveau, titre avec le dernier mot en jaune, éventail de trois pages du cahier, pastille jaune « 50 DH seulement », chiffres en cases, puces menthe, bandeau teal « Commande sur WhatsApp » avec le numéro +212 7 13 87 53 27 et un QR (`wa.me` + message court qui nomme le cahier). Saad a refusé un nouveau design (« cahier d’écolier ») : ne changer que les textes, sauf demande explicite ; si la demande est floue, poser une question à choix.
- Textes : livraison « PDF envoyé sur WhatsApp » (jamais « par e-mail »), pas d’emoji, pas de mention de l’IA.
- Cahier Master (V4, `docs/cahier-master-cca/marketing/render.mjs`) : cases « N concours corrigés · 450 QCM corrigés · N QCM d'annales · N modules classés » (jamais « 450 QCM par module ») ; message du QR court, « Je veux le cahier Master X (130 DH) », sinon le QR est trop dense ; titre de la story à 84 px pour que « du » ne reste pas seul sur sa ligne (corrigé le 2026-12-02, couverture boutique passée en `couverture-v2.webp`).
- Relire chaque image (chevauchement, texte coupé, QR qui touche le bord) ; Saad doit scanner le QR avec son téléphone avant de publier (non testable ici).

### V4 — Cahier de préparation à un concours de Master (« cahier Master CCA », « fais le même pour le Master X »)
Commandes : « fais le cahier de préparation du Master X », « fais le même cahier que CCA pour le Master X », « cahier Master Finance / Audit / Droit des affaires… ». À ne pas confondre avec **A3** (ancien cahier gratuit + article de blog) ni avec **V2** (cahier d'un module de Licence, 50 DH, 80-100 pages).
**Modèle validé le 2026-12-02 : `docs/cahier-master-cca/`** (« Réussir le concours du Master CCA », 231 pages, 9 modules, 450 QCM, 20 concours corrigés, 130 DH). On ne repart jamais de zéro : on copie ce dossier. Le contenu ci-dessous est **fixé par Saad** : ne pas le redemander, annoncer en une ligne le master, le prix et les chiffres visés, puis enchaîner.

**Ce que contient le cahier (règles de Saad, 2026-12-01)**
- Un seul PDF complet pour réussir **tous** les concours de ce master, quelle que soit la faculté, **pratiques ou QCM**.
- **N vrais concours de la filière corrigés et expliqués** (CCA : 20 = 11 pratiques + 9 QCM, de 11 établissements). Le partage pratiques / QCM suit la proportion des formats dans la base.
- Les **modules classés du plus important au moins important** d'après le comptage des sujets du site. Pour chaque module, toujours dans cet ordre : où et comment il tombe · 1 l'essentiel · 2 la logique (comment raisonner face à un exercice) · 3 les formules et les écritures · 4 les astuces · 5 les questions qui reviennent (tableau : ce qu'on te demande / où c'est tombé / le réflexe) · 6 **50 QCM corrigés** (surtout ceux qui reviennent dans les concours QCM, avec « Tombé : <concours> ») · **à la fin du module, le lien vers le cours complet et gratuit du site**.
- Accueil + plan de révision en **30 / 14 / 7 jours** (numéros de page réels) · **Partie 0 « Le concours <master> en chiffres »** (poids des modules, ce que demande chaque faculté, méthode pratique / méthode QCM) · modules · partie « N concours corrigés » · **mémo de la veille** et **jour J**.
- **Jamais de concours incomplet** (question illisible, propositions manquantes, données absentes, total faux, chiffre « sic » ou surchargé, énoncé tronqué, questions reconstituées) : on le remplace par un autre et on note la raison dans `PLAN.md`.
- **Document général de SaadConcours** : jamais de nom d'acheteur ni « exemplaire de X », même si quelqu'un l'attend ; **jamais aucune mention de l'IA** (« le travail de l'équipe SaadConcours »).
- « Je veux perfect » : zéro faute, audit complet, relecture à l'image avant la remise.
- **Pas de limite de 80/100 pages** (règle V2) : un cahier Master la dépasse par nature (CCA : 231 pages). Ne jamais tasser la mise en page pour gagner des pages.

**Étape 1 — Analyse des sujets (le poids des modules)** → écrite en tête de `PLAN.md`
1. Dans `public/data/concours.json`, prendre tous les concours de niveau Master de la filière (champ `filiere` exact, ex. « Comptabilité, Contrôle & Audit (CCA) ») **et des masters voisins** (CCA : Audit, Finance-Contrôle-Audit, Audit et Contrôle de gestion). Noter le nombre de sujets, d'établissements et la période (CCA : 83 sujets, 22 établissements, 2010-2026).
   **Ne jamais s'arrêter à une ou deux filières du site** (erreur du 2026-12-02 sur le Master Finance : 33 sujets analysés, programme sans comptabilité analytique ni contrôle de gestion, refusé par Saad). Chercher aussi par le **nom réel du master** (`master_reel`) dans toutes les filières : pour « Master Finance », 4 filières et 72 sujets (Finance d'entreprise, Fiscalité & Gestion financière/GFCF, Banque-Marchés, et les masters « Finance-Contrôle-Audit » rangés en CCA). Lire aussi 2 ou 3 **fiches officielles** des masters (prérequis, test écrit) pour confirmer les matières. Écarter seulement les profils vraiment différents (Actuariat = maths) et le dire.
2. Pour chaque sujet, relever les modules qu'il interroge. **Poids** = 1 point par sujet, partagé entre ses modules → % du concours ; **présence** = % des sujets où le module apparaît. Relever aussi les formats (pratique / QCM / mixte) et ce que demande chaque faculté (ex. Mohammedia : bilan d'ouverture + facture chaque année).
3. Classer les modules par poids (CCA : 9 modules, de la compta générale 18 % au droit des sociétés 2,5 %) et associer à chacun **les ids des cours du site** (`public/data/cours.json`) pour le lien de fin de module. Un module sans cours sur le site : le signaler à Saad (proposer K1), ne pas inventer de lien.

**Étape 2 — Choix des concours** → liste définitive dans `PLAN.md`
- Les plus récents d'abord, le plus d'établissements différents possible, la proportion pratiques / QCM de la base.
- Lire chaque énoncé **en entier** avant de le retenir. Tout défaut → écarté, remplacé, raison notée (« Q12 illisible », « Q26 propositions manquantes », « heures de MOD absentes », « fiscal invérifiable »…). La liste des écartés reste dans `PLAN.md` : elle évite de les reprendre au prochain cahier.

**Étape 3 — Dossier et moteur**
1. Copier `docs/cahier-master-cca/` vers `docs/cahier-master-<slug>/` (sans `cahier.pdf`, `test.pdf`, `_snap/`, `marketing/_pages/`, `marketing/*.png`, `contenu/modules/`, `contenu/concours/c*.mjs`, `contenu/concours/data/`). `docs/` est hors git : le dire à Saad.
2. `config.mjs` : `CONFIG` (slug, `titreDoc` = nom vendu « Réussir le concours du Master X », `coverTop`, `titreCouv`, `pill`, `prix`, `nomCommande`, `sousTitre`, `sousPoster`, `posterPages`, `motsCles`) ; couleur **violet Master** (`couleur #3b0764`, `couleurTexte #e9d5ff`, `couleurClaire #f3e8ff`) pour tous les cahiers Master sauf demande ; `MODULES` (n, fichier `mNN`, titre, court, poids, presence) ; `CONCOURS` (`c01`…`cNN`) ; `QCM_PAR_MODULE = 50`.
3. **Textes en dur à changer** (le moteur a été écrit pour CCA) : dans `build.mjs`, « CCA » (en-tête de module « des sujets CCA · rang n sur 9 », Partie 0, Partie 10, `doc.setSubject`), le nombre de modules dans « rang n sur 9 » (mettre `MODULES.length`), la fonction `plan()` (plans 30 / 14 / 7 jours écrits pour 9 modules : refaire la répartition des jours) ; dans `audit.mjs`, le nombre de concours attendu (`!== 20`) et le nom du HTML temporaire (`cahier-master-cca.html` → `cahier-<slug>.html`). Faire ensuite un `grep -n "CCA"` sur tout le dossier : il ne doit plus rien rester.
4. Fichiers du moteur (ne pas réécrire) : `build.mjs` (Edge headless, deux passes pour le sommaire, métadonnées SaadConcours via pdf-lib), `print.mjs`, `h.mjs` (`blocks`, `tab`, `F` formule, `retiens`, `attention`, `ex`, `check`, `nf`), `rendu.mjs` (`qcmList`, `corrigeQcm`, mélange des propositions par `SEL`), `style.css`, `snap.mjs` (images de pages), `_sel.mjs` (cherche le `SEL` qui équilibre les bonnes lettres A/B/C/D : le recopier dans `rendu.mjs`), `_qr.mjs`, `audit.mjs`, `outils/parse-qcm.mjs`, `contenu/concours/_sujet.mjs` et `_annale.mjs`.
5. `contenu/outils.mjs` : propre à la discipline (CCA : `COMPTES` du CGNC + `J()` qui refuse une écriture déséquilibrée ou un compte absent). Pour un master non comptable, remplacer par les outils utiles (barème, articles…) ou le vider, et retirer de `audit.mjs` le contrôle des comptes.

- **Moteur le plus à jour : `docs/cahier-master-mcl/`** (2026-12-04, copié du cahier Finance) : son `audit.mjs` vérifie que **l'en-tête courant de chaque page** porte le nom du cahier (le `@top-left` de `style.css` était resté « Master Finance · … » : à changer à chaque copie) et tolère les références absolues de tableur (`$H$2`, à écrire dans `<code>` avec `&#36;`). `config.court` sert dans le sommaire et la Partie 0 : y mettre le nom complet du master. Une dissertation à deux sujets obligatoires (Marrakech 2024) ou à parcours se corrige sujet par sujet, tous parcours compris.
- Moteur du cahier Finance : `docs/cahier-master-finance/` (2026-12-02) : `typo()` de `build.mjs` y écrit les espaces insécables en échappement JS (U+202F avant % ; ? !, U+00A0 avant : et dans « »), car une copie les avait changées en espaces simples (« 3 » en fin de ligne, « % » à la suivante ; le cahier CCA a encore ce défaut) ; `_sujet.mjs` rend les citations « > » et aligne « +45 % » comme un nombre ; `snap.mjs` attend pdf.js au lieu de 3 s fixes. Copier ces quatre fichiers et `marketing/render.mjs` de là.

**Étape 4 — Les textes officiels avant d'écrire** (`docs/_textes/`)
Jamais une règle fiscale, un taux, un article de loi ou un numéro de compte de mémoire. CCA : note circulaire de la loi de finances de l'année (NC 737, LF 2026), guide IS, lois 5-96, 17-95, 9-88, liste du PCGE. Noter dans `PLAN.md` chaque règle vérifiée avec sa source (« IS 20 % / 35 % / 40 %, art. 19 »), et ce qui reste à vérifier. Un vieux sujet se corrige **avec la règle de son année** (donnée dans l'énoncé ou rappelée), puis on ajoute « en 2026 : … ». Master de droit : les codes et lois cités au concours.

**Étape 5 — Les modules** (`contenu/modules/mNN.mjs`, un fichier par module)
`export default { tombe, cours: [{ id, titre }], essentiel, logique, formules, astuces: [[astuce, pourquoi]], repetees: [[question, où c'est tombé, réflexe]], qcm: [...] }`.
- `tombe` : % des sujets + ce que chaque faculté demande, avec les noms des établissements.
- `essentiel`, `logique`, `formules` : écrits avec `blocks()`, `tab()`, `F(titre, latex, note)`. Les exemples chiffrés sont calculés en JS (`check()`), jamais à la main.
- **50 QCM** : `{ q, o: [4 propositions], ok: index juste, ex: explication, v?: valeur numérique attendue, src?: "Agadir 2022, Settat 2018" }`. Quatre propositions différentes, pas de « réponse B » dans l'explication, explication ≥ 20 caractères qui donne le pourquoi ; `src` dès que la notion est tombée. Une seule bonne réponse.
- Après tous les modules : `node _sel.mjs`, reporter le meilleur `SEL` dans `rendu.mjs`.

**Étape 6 — Les concours** (`contenu/concours/cNN.mjs`)
- Champs : `titre`, `sous`, `fac`, `master`, `session`, `duree`, `forme`, `type` (`pratique` / `qcm` / `mixte`), `retenir` (ce qu'il faut retenir du sujet).
- **Concours pratique** : `sujet: sujetHtml(id, { retirer })` (énoncé repris tel quel de `concours.json`, jamais retapé ; `retirer` enlève seulement les notes de transcription) et `corrige` : chaque question avec « La logique », les pièges, le calcul pas à pas. **Tous les chiffres sont calculés en JS** en tête de fichier et contrôlés par `check(cond, "libellé")` (le build s'arrête si un total est faux) ; les écritures passent par `J()`.
- **Concours QCM** : `node outils/parse-qcm.mjs <id> [--debut "…"] [--fin "…"]` → `contenu/concours/data/<id>.json` ; puis `export default { ...annale(id, R, "min"|"maj") }` avec `R = { 1: ["A", "explication"], 2: ["B, D", "…"] }`. Chaque réponse est expliquée (la règle, l'article, le calcul) ; les règles anciennes sont données avec leur version 2026.
- Concours mixte : les deux à la fois (`sujet`/`corrige` + `qcm`).
- **Dissertation** : `type: "pratique"`, `sujet: sujetHtml(id)`, `corrige` = un plan détaillé par sujet au choix (introduction en quatre temps, I/A/B, transition, II/A/B, conclusion avec ouverture), seulement des chiffres et des dates vérifiés (Master Finance, concours 19 et 20).
- **Une seule proposition masquée** dans un grand QCM (Agadir 2024, Q27) : retirer cette question de `data/<id>.json` et le dire dans `sujetIntro` avec « masquée » (l'audit refuse « illisible »). Une réponse imprimée dans l'énoncé (« … : ABCD ») s'enlève de `data/`. Exposants aplatis (« K2 L-4 ») : les remettre avec `<sup>`.
- Le « corrigé indicatif » du site n'est pas une source : celui d'Agadir 2024 se trompait sur le prorata (Q50) et sur plusieurs questions. Chaque réponse se refait et se vérifie sur les textes.
- **Prorata de TVA** (art. 104) : tout se compte taxe comprise, **même la taxe non exigée** (export, suspension) : (taxable + export + suspension) × 1,2 ÷ (ce numérateur + exonéré sans droit + hors champ). C'est ce qui donne les 77,4 % d'Agadir 2024.

**Étape 7 — Accueil, Partie 0, mémo** (`contenu/intro.mjs`, `contenu/memo.mjs`)
`INTRO.accueil` (but du cahier, comment il est fait, couleurs rouge = corrigé / vert = bonne réponse, « la fiscalité est à jour : règles de 2026 »), `INTRO.chiffres` (poids des modules en barres, tableau des facultés, méthode concours pratique / concours QCM), intro des concours ; `MEMO` (une page par module : formules et pièges) et `JOURJ`. Toujours « l'équipe de SaadConcours a analysé N sujets ».

**Étape 8 — Build, audit, relecture**
1. `node build.mjs cahier.pdf` (contrôles `check()` + sommaire en deux passes ; `stats.json` donne pages, QCM, concours).
2. `node audit.mjs cahier.pdf` doit finir sur **« Audit OK »** : 50 QCM par module, 4 propositions distinctes, `v` = proposition juste, pas de doublon, répartition des lettres ; N concours, pas de sujet ou de corrigé absent, aucune marque d'incomplétude ; pas de reste de balisage ni de formule non rendue ; **aucune mention IA / Claude / ChatGPT, aucun nom d'acheteur** ; métadonnées SaadConcours sans trace du navigateur ; comptes présents dans le CGNC ; ids de cours présents dans `cours.json`. Avertissement « page presque vide » → corriger la mise en page.
3. Relecture à l'image : `node snap.mjs cahier.pdf _snap 1,2,5,13,…` (couverture, sommaire, Partie 0, un module de chaque type, QCM + corrigé, un concours pratique, un concours QCM, mémo, dernière page). Corriger, rebuild, ré-auditer jusqu'à zéro erreur.
3 bis. **Chaque lien « cours complet » doit répondre 200 en ligne** (`curl -s -o /dev/null -w '%{http_code}' https://www.saadconcours.space/cours/<id>`) : un cours présent dans le `cours.json` local peut ne pas être publié (Master Finance : `marchecapitaux_cours`, travail d'une autre session, retiré du module 4).
4. Mettre `PLAN.md` à jour (avancement, écarts, règles vérifiées). Si le travail s'arrête en route (limite d'usage), écrire un « Point d'arrêt » dans `PLAN.md` : ce qui est fait, ce qui reste.

**Étape 9 — Boutique et site** (V1 pour le reste)
- `public/data/boutique.json` : id `cahier-preparation-concours-master-<slug>`, `titre` « Cahier de préparation — Réussir le concours du Master X », `niveau: "master"`, `matiere: "Master X"`, `filieres: ["<filière exacte de concours.json>"]` (+ filières voisines si le cahier les couvre), **pas de `cours`**, `prix` (CCA 130), `pages` = `stats.json`, `format: "PDF"`, `badge: "Nouveau"`, `vedette: true`, `available: true`, `dateAjout`. Le `sommaire` liste « Module N · … » et la `description` contient « Chaque module suit le même plan : … » (lus par `contenuCahier`) ; l'accroche dit « N concours … corrigés » et « N QCM ». Lien vers les sujets dans la `description` : la page de la filière `/concours/master/<slug>` (slugs dans `MASTER_HUBS`, `lib/concoursHubs.js`), **jamais `/concours/master`** (404 : c'est ce lien qui a fait échouer le garde-fou de la CI le 2026-12-02).
- Contrôle local : ce poste a un *sparse checkout* qui laisse les PDF du Bac hors du disque, donc `npm run check` y signale ~572 liens « cassés » vers `/bac/nationaux/*.pdf` qui existent dans git. Ne compter comme vrais que les liens cassés vers un fichier absent de `git ls-files`. Rien à coder : la boutique range la fiche dans le filtre **Master** (à côté de S6) et lui donne le titre SEO « Préparation concours <master> : corrigés et QCM en PDF ».
- **Lien depuis les concours** : automatique via `filieres` (`cahierDuConcours` dans `lib/boutique.js`) sur chaque page de concours Master de la filière : une ligne sous le titre + la carte « Préparer le concours » dans la colonne. Rien d'autre : pas de bandeau, pas de bouton en plus (promotion discrète).
- Couverture et posters : V3 avec la palette violette (`node snap.mjs cahier.pdf marketing/_pages <pages de posterPages>`, puis `node marketing/render.mjs` → `poster-carre.png`, `poster-story.png`, couverture boutique `public/images/boutique/<id>/couverture-v1.webp`).
- Aperçus de la fiche : `python -I scripts/apercu-cahiers.py --ids <id>` (mode Master : sommaire, concours en chiffres, essentiel / formules / QCM du module 1, une page du corrigé du concours 1).
- Puis P1 (vérifier, committer, publier).

**Étape 10 — Remise et envoi aux acheteurs** (app « SaadConcours EnvoiPdf », `Desktop\EnvoiPDF`)
- Nom = **nom exact de la commande WhatsApp** : « Réussir le concours du Master X » (« Master » dans le nom → section Master, dossier Drive « Master »).
- Prix : par défaut 120 DH pour un Master dans l'app ; si la boutique dit autre chose, l'ajouter à `PRICE_KNOWN` dans `web/app.js` (CCA : 130) et ajouter le programme aux puces Master (`masterProg`).
- Mettre le PDF sur le Drive saadconcours.space, seul stockage : `node tools/cahier-drive.js "<chemin>\docs\cahier-master-x\cahier.pdf" "Réussir le concours du Master X" --prix <prix>` dans `Desktop\EnvoiPDF`. Aucune copie dans `G:`, `Desktop\PDF` ni `EnvoiPDF\cahiers`.
- Toute nouvelle édition plus tard : entrée en tête de `web/notes-maj.js` + règle « mise à jour d'un cahier déjà vendu » de V2.
- Envoyer à Saad le PDF, le compte rendu de l'audit et les chiffres (pages, QCM, concours, concours écartés et pourquoi).

---
## R. RÉSEAUX SOCIAUX

### R1 — Carrousels Instagram / Facebook des concours
Format validé le 2026-10-04 : **l'extrait est donné dans le post, le corrigé reste sur le site.**
- Outil : `/admin/social` → rail « Sujet » → type « Concours », post « Carrousel » (code :
  `app/admin/_features/social/carousel.js`). Toutes les images en portrait 1080×1350.
- Carrousel : 1) l'affiche du studio ; 2) le sujet, **au choix « Scans » (par défaut depuis le
  2026-10-06 : les pages scannées `images` du sujet original, entières sur une feuille) ou
  « Énoncé »** (`enonce_md` remis en page sur des feuilles blanches) — bascule en haut de
  l'aperçu, gardée dans le style (`style.source`) et suivie par le robot ; sans scan on retombe
  sur l'énoncé et inversement ; **8 pages au maximum** ; 3) une image finale « Cherche sur
  Google : saadconcours <sigle> <fac> <ville> <année> » (`googleQuery()` dans `captions.js`).
- Sujet trop long : **pas de découpage en plusieurs posts.** Énoncé : on coupe au dernier début
  de partie (exercice, dossier, question numérotée…) qui tient dans les 8 pages ; scans : les
  N premières pages. L'image finale dit alors « La suite du sujet et le corrigé détaillé ».
- Texte du post : pas de lien. Instagram ne le rend pas cliquable (« lien dans la bio »), et
  Facebook montre moins les posts qui sortent de Facebook : le lien suivi (UTM) va **en premier
  commentaire** (`facebook-premier-commentaire.txt`).
- **Publication sur clic, jamais sans permission** (ajoutée le 2026-10-04) : l'admin coche
  des concours dans la liste (20 max par envoi), clique « Relire et publier N » : la fenêtre
  de relecture montre le texte Instagram et Facebook de chacun, **modifiable un par un**, avec
  le ton et la fin de texte communs, puis « Maintenant » ou « En série » (un toutes les N
  heures). Un texte retouché part tel quel ; les autres sont écrits par le robot. Aussi « Publier sur Instagram +
  Facebook » et « Programmer » pour le concours affiché. **Rien ne choisit ni ne publie de
  concours sans ce clic** : pas de lot automatique. Ces boutons ne font que mettre des entrées
  `auto: true` dans la file KV (`/api/admin/social/publish`, une seule requête Worker).
- **Suivi** : dans la liste, filtre « À publier / Publiés / Tous », compteur « X / Y
  publiés », et une pastille par concours : ✓ IG FB (avec les dates), ⏳ en cours, ⚠ échec.
  La confirmation prévient si un concours coché a déjà été publié. Le travail est fait par `.github/workflows/social-publish.yml`
  (toutes les 15 min, gratuit, dépôt public) avec `scripts/social/publier.mjs` : dessin des
  JPEG sur le runner, hébergement sur la branche `social-media` (réécrite à chaque passage),
  envoi à l'API Meta, puis statut `published` ou `failed` + motif dans la file (onglet
  « Planning & historique », bouton « Réessayer »).
- **Règle : zéro charge Cloudflare.** Rien de lourd dans le Worker. Pas d'images servies par
  le site, pas de boucle de requêtes depuis l'admin (une requête par clic, même pour un lot).
- Secrets GitHub requis : `META_PAGE_ID`, `META_PAGE_TOKEN` (jeton de Page longue durée,
  permissions `pages_manage_posts`, `pages_read_engagement`, `instagram_basic`,
  `instagram_content_publish`), `KV_REST_API_URL`, `KV_REST_API_TOKEN` (les mêmes que pour le
  Worker), `META_IG_USER_ID` facultatif. Sans eux, le workflow s'arrête en quelques secondes.
- Tester le dessin en local : `npm i --no-save --no-package-lock --prefix .social @napi-rs/canvas@0`,
  empaqueter avec esbuild comme dans le workflow, puis `node .social/publier.mjs render <id>`.
- ZIP (publication à la main via Meta Business Suite) : toujours possible, un dossier par
  concours : `01.png…`, `instagram.txt`, `facebook.txt`, `facebook-premier-commentaire.txt`.
- **Réserve (2026-11-01)** : la file du Studio (`admin:social:plan`) ne garde que les 3 jours à venir et le mois écoulé, car à 380 entrées `/api/admin/social` tombait en 1102 quatre fois sur cinq. Une date plus lointaine va dans `admin:social:reserve` (ZSET), le publié de plus d'un mois dans `admin:social:done` (HASH), et le robot fait passer les entrées de l'un à l'autre à chaque passage (`lib/socialReserve.mjs`, `ranger()` dans `publier.mjs`). Le plafond de 400 ne se rencontre donc plus, et un gros lot peut partir d'un coup. Un contenu renvoyé après un 503 retombe sur la même ligne de la réserve ; pour une date proche, relire la file avant de renvoyer.
- **Cahiers, cours, articles** : le robot publie aussi `kind` `boutique`, `cours` et `blog`, en post à une image (boutons « Programmer » et « Publier » du Studio, ou `kind` dans `/api/admin/social/publish`). Cahier : l'affiche de la boutique, jamais un autre visuel. Cours et article : le visuel du Studio au format portrait. Texte : `linkCaption`, lien en bio ou en premier commentaire. Tester : `node .social/publier.mjs render boutique:<id>`. Ne pas programmer un cours qui a des écarts connus avec son cahier.
- Les nouveaux concours n'exigent rien de plus : ils entrent dans le prochain lot programmé.
- **Arabe sur les posts (corrigé le 2026-11-08)** : le robot n'avait que Roboto, les masters de droit sortaient en carrés vides. Le workflow installe `fonts-noto-core` et `fonts-dejavu-core`, `FONT` (`visual.js`) nomme « Noto Sans Arabic » et « DejaVu Sans », un énoncé ou un tableau arabe se pose de droite à gauche (`isRtl`, `drawLine` de `carousel.js`). Tester le rendu comme sur le runner : `SOCIAL_FONTS_DIR=<dossier avec seulement Roboto, Noto Sans Arabic, DejaVu Sans> node .social/publier.mjs render <id> enonce`.
- **Planning reconstruit le 2026-11-08** (« programme beaucoup de posts, avec les modèles du Studio ») : réserve vidée puis renvoyée en lots par `/api/admin/social/publish` (un appel par type et thème, 60 au plus), depuis la console ouverte (`fetch` avec la session admin ; sauvegarde des ids dans le `localStorage` de la console, clé `sc_reserve_backup_2026-11-08`). Créneaux (UTC) : concours 19:00 chaque jour, cours et articles en alternance 12:00, cahiers 20:30 chaque jour jusqu'au 25 janvier (S1, S3, S5 mêlés), puis tous les 3 jours jusqu'au 15 juin (S2 compris). Thèmes tournants : master `brand/ocean/nuit/emeraude/rose`, droit `noir/emeraude/nuit`, licence d'excellence `ocean/brand/nuit`, cours à la couleur du semestre (badge GRATUIT), articles `nuit/clair/rose/ocean` ; motifs `vagues/halo/points/grille`. Cahiers : ton `question/motivant/info` (jamais `urgent` : il annonce une « offre limitée » qui n'existe pas) et fin de texte avec le numéro WhatsApp.
- Un même contenu programmé deux fois avec le même `design` et le même thème n'a qu'**une** ligne dans la réserve (membre `kind|design|thème|id`) : pour répéter un cahier, changer le `design` (champ `round`).

---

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

### X2 — Concours post-bac (TAFEM, ENCG) — supprimé
**Espaces ENCG et Taalim supprimés le 2026-10-29** (« delete ENCG and Taalim section, they are unused,
keep Droit — la FSJES, c'est l'économie-gestion et le droit »). Pages, console, données (`encg.json`, les
4 sujets Taalim et leurs scans), niveaux `post_bac` / `taalim` et catégorie ENS retirés ; anciennes adresses en
301 (`public/_redirects`). Les sujets de **Master** passés dans une ENCG restent des concours de Master (C1).
Une demande « ajoute un cours ENCG », « ajoute un concours TAFEM » ou « ajoute un sujet Taalim » : **ne pas
recréer l'espace**, le signaler et demander. Un sujet de Master d'une ENCG suit C1/C2.

### X3 — Emplacements publicitaires (AdSense)
Les emplacements sont listés dans `app/_shared/adPlacements.js` (clé, page, format, hauteur
réservée, champs de settings). Une page pose `<AdSlot settings={settings} placement="…" />` ; la
console (Monétisation › Google AdSense) construit son formulaire depuis la même liste.
- **Ajouter** : une entrée dans `AD_PLACEMENTS` (nouveaux champs `ads<Nom>Enabled` / `ads<Nom>Slot`),
  puis le `<AdSlot>` dans la page. Rien d'autre.
- **Règles** : jamais au-dessus du H1 ; entre deux parties naturelles, jamais au milieu d'un QCM ;
  au plus 3 blocs par page (colonne latérale comprise) ; colonne latérale = grand écran seulement.
- Un bloc réserve sa hauteur (pas de saut de page) et se replie si Google n'a rien à servir.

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
- **Fiche d'un compte** (`/plan-comptable/compte/<code>`, ajoutée le 2026-11-22) : générée seulement pour un compte
  qui a une note (`NOTES`) **et** un complément (`NOTES_PLUS` : pièges, confusions, usage en exercice, 40 mots au
  moins, propre au compte — jamais une phrase gabarit répétée). Les liens vers un compte passent par
  `pcgeCompteHref` : fiche si elle existe, sinon ancre de la classe. Pour ajouter une fiche, écrire les deux textes.
- Un compte du plan comptable ne remplace pas un cours : règle §1.6 « un seul cours par matière ». Les pages renvoient
  aux cours de comptabilité (`COURS_LIES`), elles ne les réécrivent pas.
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

## P. PUBLICATION

### P1 — Vérifier, committer, publier
1. `npm run check` (lint + build + garde-fou contenu, règle 1.6) si du code a changé ou si des
   pages sont ajoutées ou retirées ; pour une simple correction de données, vérifier que les JSON parsent.
2. Commit (si pas déjà fait) avec le style du dépôt. Cours ajouté ou modifié : `npm run dates:contenu`
   d'abord, `lib/datesContenu.json` dans le commit (règle 1.5).
3. `git push origin main` → GitHub Actions déploie sur Cloudflare Workers.
4. Après déploiement, vérifier qu'une page publique touchée reste statique :
   `curl -sI https://www.saadconcours.space/<page> | grep -i x-opennext` → aucune sortie attendue.
   Une page nouvelle qui répond avec `x-opennext: 1` (et parfois 500) = le déploiement n'est pas passé : le Worker
   précédent la rend à la demande depuis les données GitHub. Vérifier le run sans `gh` :
   `curl -s "https://api.github.com/repos/SAADDEV0/SaadConcours/actions/runs?per_page=4"` (les journaux, eux,
   demandent une connexion). Précédent (2026-11-27, `c12a577`) : « Build for Cloudflare » en échec alors que la CI
   « Qualité » passait ; le build lit `public/data/*.json` sur `raw.githubusercontent.com` (cache de 5 minutes) et
   a démarré dans la minute du push, sans doute sur l'ancien `cours.json`. Un commit vide poussé quelques minutes
   plus tard (« Relance le déploiement… ») a réussi. Si la relance échoue aussi, la cause est ailleurs : demander
   à Saad le journal du job sur GitHub.
