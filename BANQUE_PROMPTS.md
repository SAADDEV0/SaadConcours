# Banque de prompts — SaadConcours

Ce fichier transforme une commande courte (« ajoute 10 concours », « supprime le cours X »,
« corrige l'énoncé de Y »…) en procédure complète. **Claude : quand une demande correspond à une
ligne du tableau ci-dessous, lis la recette correspondante et exécute-la de bout en bout sans
redemander ce qui est déjà défini ici.** Ne pose une question que si la recette dit « demander ».

> **Où sont les recettes** : ce fichier ne garde que le sommaire, les règles communes (§1) et P1.
> Chaque recette vit dans `recettes/<fichier>.md` (le lien du tableau donne le fichier).
> **Claude : lis ce fichier, puis seulement le fichier de la recette demandée** (et ceux qu'il
> dit de lire aussi) — pas les autres.
>
> | Fichier | Recettes |
> |---|---|
> | [`recettes/concours.md`](recettes/concours.md) | C1-C8, C10, C12 + schéma, formats, scans |
> | [`recettes/concours-speciaux.md`](recettes/concours-speciaux.md) | C9 licence d'excellence, C11 master droit, C13 CNAEM (+ lire concours.md) |
> | [`recettes/cours-fsjes.md`](recettes/cours-fsjes.md) | K1-K4, schéma `cours.json`, norme « cours détaillé » |
> | [`recettes/cours-droit.md`](recettes/cours-droit.md) | K5 cours de droit FR / arabe |
> | [`recettes/cours-master.md`](recettes/cours-master.md) | K7 cours de Master (section cachée jusqu'au lancement) |
> | [`recettes/faq-chapitres.md`](recettes/faq-chapitres.md) | K6 « Questions fréquentes » sous les chapitres |
> | [`recettes/controle-cours.md`](recettes/controle-cours.md) | §1.9 contrôle d'un cours (avec toute recette de cours) |
> | [`recettes/bac.md`](recettes/bac.md) | B1, B2 |
> | [`recettes/evaluations.md`](recettes/evaluations.md) | E1, E2, E3 exercices corrigés |
> | [`recettes/blog.md`](recettes/blog.md) | A1, A2, A3 |
> | [`recettes/news.md`](recettes/news.md) | N1 |
> | [`recettes/boutique.md`](recettes/boutique.md) | V1 fiche boutique, V3 posters, V5 exposés sur commande |
> | [`recettes/cahier-pdf.md`](recettes/cahier-pdf.md) | V2 cahier de module en PDF |
> | [`recettes/cahier-master.md`](recettes/cahier-master.md) | V4 cahier de concours de Master |
> | [`recettes/reseaux.md`](recettes/reseaux.md) | R1 carrousels |
> | [`recettes/site.md`](recettes/site.md) | S1, X1-X5, M1, M2 |


---

## 0. Sommaire des commandes

| Ce que je tape (exemples) | Recette |
|---|---|
| `ajoute 10 concours` · `ajoute 5 concours Marrakech` · `ajoute des concours MRH 2024` (pioche dans `concours left.md`) · `cherche d'autres concours` (complète ce fichier) | [C1](recettes/concours.md#c1--ajouter-n-concours-depuis-internet) |
| `ajoute ce concours` + photo / PDF / lien | [C2](recettes/concours.md#c2--ajouter-un-concours-fourni-photo-pdf-lien) |
| `ajoute 10 concours licence d'excellence` · `ajoute des LE CCA` | [C9](recettes/concours-speciaux.md#c9--concours-de-licence-dexcellence) |
| `ajoute 10 concours de droit` · `ajoute des concours master droit` · `ajoute ce sujet de droit` | [C11](recettes/concours-speciaux.md#c11--concours-de-master-en-droit) |
| `ajoute 10 sujets CNAEM` · `ajoute les sujets ECT` · `ajoute le CNAEM ECS 2019` · `continue la prépa` | [C13](recettes/concours-speciaux.md#c13--sujets-du-cnaem-classes-prépa-ect--ecs) |
| `corrige le concours X` · `ajoute les corrigés manquants` · `ajoute 10 corrigés` | [C3](recettes/concours.md#c3--rédiger-ou-refaire-un-corrigé) |
| `corrige l'énoncé de X` · `vérifie l'extrait de X` · `retranscris X` | [C4](recettes/concours.md#c4--corriger-un-énoncé--un-extrait) |
| `modifie le concours X : …` | [C5](recettes/concours.md#c5--modifier-un-concours) |
| `supprime le concours X` | [C6](recettes/concours.md#c6--supprimer-un-concours) |
| `crée un concours blanc <master> <fac>` | [C7](recettes/concours.md#c7--concours-blanc) |
| `fais le design du QCM X` · `c'est un QCM` · `mets en forme tous les QCM` | [C10](recettes/concours.md#c10--mise-en-forme-des-qcm-options-en-cases) |
| `nettoie la base concours` · `normalise les villes / établissements` | [C8](recettes/concours.md#c8--nettoyer--normaliser-la-base-concours) |
| `ajoute le cours <module>` · `ajoute les cours du S3` | [K1](recettes/cours-fsjes.md#k1--ajouter-un-cours-licence-fsjes) |
| `complète le cours X par chapitres` · `ajoute QCM / résumés au cours X` | [K2](recettes/cours-fsjes.md#k2--compléter-un-cours-par-chapitres) |
| `modifie / réécris le cours X` · `supprime le cours X` | [K3](recettes/cours-fsjes.md#k3--modifier-ou-supprimer-un-cours) |
| `ajoute la FAQ du chapitre X` · `FAQ des 10 chapitres les plus visités` · `mets ce commentaire dans la FAQ` | [K6](recettes/faq-chapitres.md#k6--faq-dun-chapitre-ajoute-la-faq-du-chapitre-x--faq-des-10-chapitres-les-plus-visités--mets-ce-commentaire-dans-la-faq) |
| `ajoute le cours de droit <module>` · `ajoute les cours du tronc commun droit` · `ajoute les cours S2 de droit` | [K5](recettes/cours-droit.md#k5--cours-de-droit-fsjes) |
| `ajoute le cours de master <module>` · `continue les cours de master` (pioche dans `cours master left.md`) | [K7](recettes/cours-master.md#k7--cours-de-master--ajoute-le-cours-de-master-x---continue-les-cours-de-master-) |
| `rédige les chapitres Bac de <matière> <niveau>` | [B1](recettes/bac.md#b1--rédiger-des-chapitres-bac) |
| `ajoute les nationaux (bac)` · `ajoute les nationaux 2026` | [B2](recettes/bac.md#b2--examens-nationaux-2ème-bac) |
| `ajoute une évaluation <module>` · `ajoute un QCM de 100 questions en X` | [E1](recettes/evaluations.md#e1--ajouter-une-évaluation-qcm) |
| `modifie / supprime l'évaluation X` · `corrige la question N de X` | [E2](recettes/evaluations.md#e2--modifier-ou-supprimer-une-évaluation) |
| `ajoute des exercices corrigés de <module>` · `une série d'exercices en X` | [E3](recettes/evaluations.md#e3--ajouter-une-série-dexercices-corrigés-ajoute-des-exercices-corrigés-de-module) |
| `ajoute un article sur …` · `ajoute 3 articles blog` | [A1](recettes/blog.md#a1--ajouter-un-article-de-blog) |
| `mets à jour l'article X` · `supprime l'article X` | [A2](recettes/blog.md#a2--modifier-ou-supprimer-un-article) |
| `fais le même cahier PDF pour <master> <fac>` · `cahier de préparation + article` | [A3](recettes/blog.md#a3--cahier-de-préparation-pdf--article--fais-le-même-cahier-pour-master-fac-) |
| `ajoute une news …` · `supprime la news X` · `lance le scraper news` | [N1](recettes/news.md#n1--news-concours-ouverts) |
| `ajoute un cahier à la boutique` · `mets en promo le cahier X` · `retire le cahier X` | [V1](recettes/boutique.md#v1--boutique--cahiers-commandés-sur-whatsapp) |
| `fais un cahier de préparation de <module>` · `cahier à vendre` · `exemplaire au nom de X` | [V2](recettes/cahier-pdf.md#v2--cahier-payant-en-pdf) |
| `fais le poster du cahier X` · `change le poster` | [V3](recettes/boutique.md#v3--posters-dun-cahier) |
| `cahier de préparation au concours du Master X` · `fais le même cahier Master pour X` · `fais comme le cahier CCA pour le Master X` | [V4](recettes/cahier-master.md#v4--cahier-de-préparation-à-un-concours-de-master--cahier-master-cca---fais-le-même-pour-le-master-x-) |
| `change le prix des exposés` · `ferme / rouvre les exposés` · `change l'exemple d'exposé` | [V5](recettes/boutique.md#v5--exposés-sur-commande) |
| `poste les concours` · `prépare les posts Instagram / Facebook` · `carrousels de la semaine` | [R1](recettes/reseaux.md#r1--carrousels-instagram--facebook-des-concours) |
| `on commence une vidéo sur …` · `voilà l'audio` · `idées de vidéos` · propriétés d'une vidéo | voir [`promo-video/BANQUE_PROMPTS_VIDEO.md`](promo-video/BANQUE_PROMPTS_VIDEO.md) (script ElevenLabs puis stop ; vidéo à l'arrivée de l'audio) |
| `supprime X` (sans préciser le type) | [S1](recettes/site.md#s1--suppression-générique) |
| `ajoute une section <public>` | [X1](recettes/site.md#x1--ajouter-une-section-un-espace) |
| `ajoute le sujet TAFEM <année>` · `ajoute des questions TAFEM` | [X2](recettes/site.md#x2--tafem-concours-daccès-aux-encg--tafem) |
| `ajoute un emplacement de pub` · `déplace la pub de X` | [X3](recettes/site.md#x3--emplacements-publicitaires-adsense) |
| `ajoute le compte X au plan comptable` · `explique le compte X` · `corrige l'intitulé du compte X` | [X5](recettes/site.md#x5--plan-comptable-marocain-plan-comptable) |
| `annonce la vidéo YouTube <lien>` · `change la vidéo annoncée` · `retire l'annonce vidéo` | [X6](recettes/site.md#x6--annonce-dune-vidéo-youtube-sur-tout-le-site) |
| `mets la chaîne WhatsApp sur X` · `change le lien de la chaîne` | [X4](recettes/site.md#x4--chaîne-whatsapp-sur-le-site) |
| `état des lieux` · `audit du contenu` · `qu'est-ce qui manque ?` | [M1](recettes/site.md#m1--état-des-lieux-du-contenu) |
| `check GEO` · `audit GEO` · `visibilité IA` | [M2](recettes/site.md#m2--audit-geo-moteurs-de-réponse-ia) |
| `vérifie` · `publie` · `push` · `déploie` | [P1](#p1--vérifier-committer-publier) |
| `contrôle le cours X` · `vérifie le SEO du cours X` · `vérifie que X suit le système marocain` | [§1.9](recettes/controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) (`node scripts/controle-cours.mjs X`) |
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
| Cours de Master (cachés tant que `MASTER_LANCE = false`) | `public/data/master.json` + compléments `lib/masterContenu/<id>.js` (déclarés dans `lib/masterContenu/index.js`) | `lib/master.js`, découpage : `lib/fsjesChapitres.js` |
| Cours Bac | `lib/bacContenu/<niveau>/<fichier>.js` (déclarés dans `lib/bacContenu/index.js`) ; surcharges admin dans `public/data/bac.json` | `lib/bacProgramme.js` |
| Examens nationaux Bac | `lib/bacNationaux.json` (catalogue) + PDF `public/bac/nationaux/<se|sgc|commun>/<matière>/<année>-<session>-<sujet|corrige>.pdf` | `lib/bacNationaux.js` |
| Évaluations (QCM) | `public/data/quiz.json` | — |
| FAQ des chapitres (« Questions fréquentes ») | `public/data/faq.json` (clé `path` = adresse du chapitre) | recette K6 |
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
  garantie » (décision du 2026-10-10). Jamais non plus « corrigé non officiel », « corrigé indicatif »,
  « vérifie / refais les calculs » ni « confirme avec ton professeur » (décision du 2026-12-15 :
  plus aucun bandeau de ce type, ni sur la page, ni dans le PDF, ni dans le corrigé).
  **Un corrigé tranche** (décision du 2026-12-12) : jamais « à vérifier », « à replacer selon la
  date », « réponse probable », « incertain ». Chercher la réponse (cours, texte de loi, calcul),
  la donner et l'expliquer. Si la question est mal posée, si aucune proposition n'est juste ou si
  le scan est illisible, le dire en une phrase et donner la réponse la plus défendable. L'IA reste un sujet normal dans les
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
   **Recette qui ajoute ou modifie un cours** (K1, K2, K3, K5, K7, B1, ou `cours.json` / `droit.json` / `master.json` /
   `lib/*Contenu/` touchés) : `npm run dates:contenu` (~2 min, rejoue l'historique Git), puis ajouter
   `lib/datesContenu.json` aux chemins du commit. C'est le `lastmod` du sitemap des chapitres
   (`lib/datesContenu.js`) : un chapitre modifié sans ce passage perd sa date jusqu'au suivant.
   **Recette qui ajoute une route, un fichier de données, un fichier `lib/` ou `scripts/`, ou une
   recette de la banque (ce fichier ou `recettes/`)** : `node .claude/skills/carte-du-site/scan.mjs --check` ; s'il signale une
   dérive, compléter `.claude/skills/carte-du-site/sections.json`, relancer sans `--check` et ajouter
   `CARTE_DU_SITE.md` et `CARTE_DU_SITE.html` aux chemins du commit (skill `carte-du-site`).
   **Cours refait ou ajouté, cahier refait ou ajouté** : mettre à jour `cours nouvelle methode.md` (cours) ou
   `Desktop\EnvoiPDF\web\notes-maj.js` (cahier), puis `node scripts/nouvelle-methode.mjs` et ajouter
   `lib/nouvelleMethode.json` aux chemins du commit : c'est ce que lit la page `/admin/nouvelle-methode`
   (cours et cahiers refaits, nouveaux, pas refaits). Le script s'arrête s'il manque un cours ou un cahier.
   Ses onglets « Cours à refaire » et « Cahiers à faire » donnent l'ordre à suivre : du plus vu au moins vu sur 30 jours
   (cours + chapitres, `/api/admin/metrics?scope=courses`), pour « refais le cours le plus visité » et « ajoute un cahier ».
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
- **7e refus (décembre 2026), causes retirées le 2026-12-12** : 114 fiches
  `/plan-comptable/compte/<code>` de 100 à 180 mots (texte remis sur la page de la classe),
  23 concours incomplets (corrigé de moins de 200 mots, ou sujet « SD_ » sans date de moins de
  700 mots énoncé et corrigé compris), environ 120 corrigés qui hésitaient (« à vérifier »,
  voir 1.3) et 15 articles de blog de 320 à 600 mots fusionnés en 3 guides. D'où : pas de page
  par petite unité (compte, question, définition) ; un concours ne se publie qu'avec un énoncé
  complet et un corrigé développé ; un article court s'ajoute au guide de son thème (A1).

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
  reste une section visible normale (ex. « Questions fréquentes » des chapitres, recette K6, 2026-12-21).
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
  `/blog/:id/opengraph-image/og`, 2026-11-06). Un article redirigé (fusionné, dépublié) reçoit aussi
  deux règles exactes pour son image de partage, `/blog/<id>/opengraph-image` et `…/opengraph-image/og`
  → `/opengraph-image` : sinon Googlebot-Image tombe en 404/5xx (2026-12-11).
- `lastmod` du sitemap : une page de liste (`/cours`, `/droit`, `/prepa/<option>`, `/bac/2bac`,
  `/boutique`) prend la plus récente des dates des pages qu'elle liste ; le plan comptable est daté par
  `npm run dates:contenu` (historique de `lib/planComptable.js`) : le relancer après toute modification
  de ce fichier (2026-12-11).
- H1 d'une fiche concours (2026-12-22) : `concoursH1` (`app/_shared/concoursSeo.js`) écrit « Concours Master <nom> »
  puis « <établissement> <ville> <année> ». Ne pas revenir au seul nom du master : 102 groupes de fiches avaient le même H1.
- Une page de liste dont les fiches n'ont ni hub de ville ni hub de master (CNAEM) passe `pageSize` à
  `ConcoursListing` pour lier toutes ses fiches en HTML ; sinon celles après la 24e sont orphelines (2026-12-22).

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
- Chaque chapitre (Licence, Droit, Bac, Prépa) montre « Mis à jour le … » et porte `dateModified`
  (`app/_shared/DateMaj.js`), la même date que le sitemap. Un chapitre modifié sans `npm run dates:contenu`
  perd les deux : le lancer avant le commit (2026-12-22).
- Page dont le H1 est en arabe : `scripts/prerender-to-assets.mjs` la publie avec `<html lang="ar">`,
  `<body lang="fr">` gardant l'interface en français. Un style pour l'arabe s'écrit donc
  `:lang(ar):where(:not(html))` quand il vise les descendants, jamais `:lang(ar) …` seul (2026-12-22).
- Le JSON-LD `WebSite` (`app/layout.js`) porte `alternateName` (« Saad Concours », 2e requête de
  marque) et renvoie à l'organisation par `publisher.@id` : ne pas les retirer.

### 1.9 Contrôle d'un cours avant publication : SEO + système marocain (2026-12-06)
Déplacé dans [`recettes/controle-cours.md`](recettes/controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) :
à lire pour toute recette qui ajoute ou modifie un cours (K1, K2, K3, K5, K7, B1, C13). Script : `node scripts/controle-cours.mjs <id>`.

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
