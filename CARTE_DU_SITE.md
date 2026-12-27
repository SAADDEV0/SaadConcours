# Carte du site — SaadConcours

> Generated 2026-12-27 by `.claude/skills/carte-du-site/scan.mjs` — **do not edit by hand**.
> To change the map: edit `.claude/skills/carte-du-site/sections.json`, then run the scan (skill `carte-du-site`).
> Visual version: `CARTE_DU_SITE.html`. Recipes: `BANQUE_PROMPTS.md` (sommaire) + `recettes/*.md`.

**21 sections · 49 public page routes · 29 admin screens · 43 API routes · drift: 0**

## 1. Sections at a glance

| Section | Space | Public routes | Data (entries) | Admin | Recipes | Last change |
|---|---|---|---|---|---|---|
| **[Concours (sujets réels)](#concours)** | master | /concours, /concours/[id] +6 | 491 | /admin/concours | C1 C2 C3 C4 C5 C6 C7 C8 C9 C10 C11 C13 | 2026-12-26 |
| **[Cours Licence FSJES (économie-gestion)](#cours-fsjes)** | licence | /cours, /cours/[id] +2 | 78 | /admin/cours | K1 K2 K3 | 2026-12-27 |
| **[Cours de Droit (FR / AR)](#droit)** | licence | /droit, /droit/[id] +2 | 84 | /admin/droit | K5 | 2026-12-25 |
| **[Bac Éco & Gestion](#bac)** | bac | /bac, /bac/[niveau] +4 | — | /admin/bac | B1 B2 | 2026-12-25 |
| **[Post-bac · TAFEM](#tafem)** | postbac | /tafem, /tafem/[epreuve] +2 | — | — | X2 | 2026-12-24 |
| **[Prépa ECT / ECS + CNAEM](#prepa)** | prepa | /prepa/[option], /prepa/[option]/[id] +2 | 7 | — | C13 | 2026-12-25 |
| **[Cours de Master](#cours-master)** | master | /master/cours, /master/cours/[id] +1 | 1 | — | K7 | 2026-12-23 |
| **[QCM / Évaluations (hidden)](#evaluation)** | licence | /evaluation, /evaluation/[id] | 7 | /admin/evaluations | E1 E2 E3 | 2026-12-27 |
| **[Blog (guides)](#blog)** | master | /blog, /blog/[id] | 48 | /admin/blog | A1 A2 A3 | 2026-12-25 |
| **[Boutique (cahiers PDF via WhatsApp)](#boutique)** | licence | /boutique, /boutique/[id] +1 | 53 | /admin/boutique | V1 V2 V3 V4 V5 A3 | 2026-12-26 |
| **[Plan comptable marocain](#plan-comptable)** | outil | /plan-comptable, /plan-comptable/[classe] | — | — | X5 | 2026-12-25 |
| **[News / concours ouverts (off the public site)](#news)** | aucun | — | 120 | /admin/annonces | N1 | > 30 d |
| **[Navigation, design & home](#navigation)** | tous | /, /a-propos +5 | — | — | X1 | 2026-12-25 |
| **[Monétisation (AdSense/Ezoic, partners, WhatsApp)](#monetisation)** | tous | — | — | /admin/monetisation | X3 X4 X6 | 2026-12-25 |
| **[Stats, subscribers & KV (D1)](#stats)** | admin | — | — | /admin/abonnes | — | 2026-12-23 |
| **[Commentaires & FAQ (questions des élèves)](#commentaires)** | tous | — | 51 | /admin/commentaires | K6 | 2026-12-23 |
| **[Console /admin](#admin)** | admin | — | — | /admin | — | 2026-12-25 |
| **[Réseaux sociaux (robot + carrousels)](#social)** | externe | — | — | /admin/social | R1 | > 30 d |
| **[PDF des pages (studio PDF)](#pdf)** | tous | — | — | /admin/pdf | — | 2026-12-24 |
| **[Build, déploiement & SEO](#infra)** | tous | — | — | — | P1 M1 M2 S1 | 2026-12-27 |
| **[Pilotage (docs, recipes, backlogs)](#pilotage)** | externe | — | — | — | — | 2026-12-27 |

## 2. How sections interact

Declared links (why) come from `sections.json`; code links are counted imports between section files.

- **Concours (sujets réels)**
  - → **Cours Licence FSJES (économie-gestion)**: each subject is matched to its Licence module (lib/concoursParModule.js) → 'Concours liés' block on course pages
  - → **Boutique (cahiers PDF via WhatsApp)**: a subject page shows the matching cahier (cahierDuConcours in lib/boutique.js)
  - → **Prépa ECT / ECS + CNAEM**: subjects with niveau 'cnaem' open the Prépa space (lib/contenusPublies.mjs)
  - → **Réseaux sociaux (robot + carrousels)**: subjects are turned into Instagram/Facebook carousels (R1)
  - → **PDF des pages (studio PDF)**: every subject can be downloaded as PDF (app/_shared/concoursPdf.js)
  - → Stats, subscribers & KV (D1) _(code only, 2 imports)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 1 import)_
  - → Blog (guides) _(code only, 1 import)_
  - → Cours de Droit (FR / AR) _(code only, 1 import)_
  - uses the shared shell: Navigation, design & home (70), Monétisation (AdSense/Ezoic, partners, WhatsApp) (14)
- **Cours Licence FSJES (économie-gestion)**
  - → **Concours (sujets réels)**: shows the real exam subjects of the module
  - → **Boutique (cahiers PDF via WhatsApp)**: shows the module's cahier (cahierDuCours)
  - → **Cours de Droit (FR / AR)**: Droit modules can be 'renvois' to an FSJES course instead of a 2nd copy
  - → **Build, déploiement & SEO**: chapter dates for the sitemap come from lib/datesContenu.json (npm run dates:contenu)
  - → Stats, subscribers & KV (D1) _(code only, 2 imports)_
  - → PDF des pages (studio PDF) _(code only, 4 imports)_
  - → QCM / Évaluations (hidden) _(code only, 4 imports)_
  - → Bac Éco & Gestion _(code only, 2 imports)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 2 imports)_
  - → Prépa ECT / ECS + CNAEM _(code only, 3 imports)_
  - → Cours de Master _(code only, 1 import)_
  - uses the shared shell: Navigation, design & home (41), Monétisation (AdSense/Ezoic, partners, WhatsApp) (6)
- **Cours de Droit (FR / AR)**
  - → **Cours Licence FSJES (économie-gestion)**: renvoi entries point to an existing FSJES course
  - → **Concours (sujets réels)**: Master droit subjects (niveau master_droit) live in concours.json
  - → **Boutique (cahiers PDF via WhatsApp)**: law cahiers (FR and AR)
  - → **Cours Licence FSJES (économie-gestion)**: /droit/examen-blanc reuses the Licence exam generator (app/cours/examen-blanc/ExamenClient.js, espace 'droit') on public/data/banque-droit built by scripts/banque-licence.mjs
  - → Bac Éco & Gestion _(code only, 2 imports)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 2 imports)_
  - → Build, déploiement & SEO _(code only, 1 import)_
  - → PDF des pages (studio PDF) _(code only, 1 import)_
  - uses the shared shell: Monétisation (AdSense/Ezoic, partners, WhatsApp) (6), Navigation, design & home (30)
- **Bac Éco & Gestion**
  - → **Plan comptable marocain**: accounting chapters link to the chart of accounts
  - → Stats, subscribers & KV (D1) _(code only, 2 imports)_
  - → QCM / Évaluations (hidden) _(code only, 1 import)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 2 imports)_
  - → Build, déploiement & SEO _(code only, 1 import)_
  - uses the shared shell: Navigation, design & home (42), Monétisation (AdSense/Ezoic, partners, WhatsApp) (4)
- **Post-bac · TAFEM**
  - → **Concours (sujets réels)**: the generator reuses the gen-* styles and the PDF builder (app/_shared/concoursPdf.js)
  - → **Prépa ECT / ECS + CNAEM**: the guide links CPGE students to the CNAEM papers
  - → **Bac Éco & Gestion**: the 2nd-year Bac page links to /tafem
  - → **Console /admin**: readers' comments under every /tafem page (app/_shared/Commentaires.js, lib/comments.js) are moderated in /admin/commentaires
  - → PDF des pages (studio PDF) _(code only, 3 imports)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 4 imports)_
  - uses the shared shell: Navigation, design & home (29), Monétisation (AdSense/Ezoic, partners, WhatsApp) (6)
- **Prépa ECT / ECS + CNAEM**
  - → **Concours (sujets réels)**: CNAEM subjects are concours entries (niveau 'cnaem'), listed at /concours/cnaem
  - → **Cours Licence FSJES (économie-gestion)**: /prepa/<option>/examen-blanc reuses the Licence exam generator (ExamenClient.js, espace 'prepa-<option>') on public/data/banque-prepa-<option> built by scripts/banque-licence.mjs
  - → Bac Éco & Gestion _(code only, 3 imports)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 2 imports)_
  - → Build, déploiement & SEO _(code only, 1 import)_
  - uses the shared shell: Monétisation (AdSense/Ezoic, partners, WhatsApp) (8), Navigation, design & home (31)
- **Cours de Master**
  - → **Cours Licence FSJES (économie-gestion)**: same chapter splitter (lib/fsjesChapitres.js); each Master course links back to its Licence prerequisites
  - → **Concours (sujets réels)**: shares the Master space menu (lib/espaces.js); /concours stays the hub
  - → **Commentaires & FAQ (questions des élèves)**: comments allowed under /master/cours pages (PATH_RE in lib/comments.js)
  - → Bac Éco & Gestion _(code only, 2 imports)_
  - → Build, déploiement & SEO _(code only, 1 import)_
  - uses the shared shell: Monétisation (AdSense/Ezoic, partners, WhatsApp) (8), Navigation, design & home (28)
- **QCM / Évaluations (hidden)**
  - → Concours (sujets réels) _(code only, 3 imports)_
  - → PDF des pages (studio PDF) _(code only, 6 imports)_
  - → Stats, subscribers & KV (D1) _(code only, 2 imports)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 1 import)_
  - → Bac Éco & Gestion _(code only, 1 import)_
  - uses the shared shell: Navigation, design & home (20), Monétisation (AdSense/Ezoic, partners, WhatsApp) (2)
- **Blog (guides)**
  - → **Concours (sujets réels)**: articles link to subjects
  - → **Boutique (cahiers PDF via WhatsApp)**: cahier articles push to the shop
  - → Stats, subscribers & KV (D1) _(code only, 2 imports)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 1 import)_
  - uses the shared shell: Navigation, design & home (18), Monétisation (AdSense/Ezoic, partners, WhatsApp) (3)
- **Boutique (cahiers PDF via WhatsApp)**
  - → **Cours Licence FSJES (économie-gestion)**: cahier card on each matching course page
  - → **Concours (sujets réels)**: cahier card on matching subject pages (Master cahiers)
  - → **Monétisation (AdSense/Ezoic, partners, WhatsApp)**: WhatsApp floating button / channel
  - → Console /admin _(code only, 4 imports)_
  - → Cours de Droit (FR / AR) _(code only, 3 imports)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 1 import)_
  - uses the shared shell: Navigation, design & home (20), Monétisation (AdSense/Ezoic, partners, WhatsApp) (5)
- **Plan comptable marocain**
  - → **Cours Licence FSJES (économie-gestion)**: accounting courses link to accounts
  - → **Bac Éco & Gestion**: Bac accounting chapters
  - uses the shared shell: Navigation, design & home (11)
- **News / concours ouverts (off the public site)**
  - → Stats, subscribers & KV (D1) _(code only, 5 imports)_
  - uses the shared shell: Navigation, design & home (2)
- **Navigation, design & home**
  - → **Build, déploiement & SEO**: contenusPublies.mjs runs at build and decides which tabs exist
  - → **Concours (sujets réels)**: lib/store.js is the read layer for all public/data/*.json
  - → Stats, subscribers & KV (D1) _(code only, 2 imports)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 2 imports)_
  - → Boutique (cahiers PDF via WhatsApp) _(code only, 2 imports)_
  - → QCM / Évaluations (hidden) _(code only, 6 imports)_
  - → Cours Licence FSJES (économie-gestion) _(code only, 8 imports)_
  - → Cours de Droit (FR / AR) _(code only, 8 imports)_
  - → Blog (guides) _(code only, 5 imports)_
  - → Bac Éco & Gestion _(code only, 4 imports)_
  - → Post-bac · TAFEM _(code only, 4 imports)_
  - → Plan comptable marocain _(code only, 2 imports)_
  - → Prépa ECT / ECS + CNAEM _(code only, 2 imports)_
  - → Cours de Master _(code only, 1 import)_
  - uses the shared shell: Monétisation (AdSense/Ezoic, partners, WhatsApp) (19)
- **Monétisation (AdSense/Ezoic, partners, WhatsApp)**
  - → **Stats, subscribers & KV (D1)**: banner views/clicks counted in D1
  - → **Boutique (cahiers PDF via WhatsApp)**: WhatsApp button is the order channel
- **Stats, subscribers & KV (D1)**
  - → **Console /admin**: dashboards read D1 through the Worker
  - → **Navigation, design & home**: home block 'Les plus téléchargés cette semaine' (app/_shared/topPdf.js): 7-day PDF ranking from D1 via /api/top-pdf (Cache API, 1 h) + titles from /top-pdf-titres.json (built)
  - → Concours (sujets réels) _(code only, 1 import)_
  - → Cours Licence FSJES (économie-gestion) _(code only, 2 imports)_
  - → Cours de Droit (FR / AR) _(code only, 2 imports)_
  - → Commentaires & FAQ (questions des élèves) _(code only, 1 import)_
  - uses the shared shell: Navigation, design & home (4)
- **Commentaires & FAQ (questions des élèves)**
  - → **Stats, subscribers & KV (D1)**: comments live in the D1 KV store (keys comments:*), rate limits share lib/analytics.js
  - → **Console /admin**: moderation screen + pending badge in the console menu
  - → **Cours Licence FSJES (économie-gestion)**: « Questions fréquentes » block on Licence, Droit, Bac and Prépa chapter pages (FaqChapitre), keyed by chapter path: a renamed chapter loses its FAQ until its entries are moved
  - uses the shared shell: Navigation, design & home (2)
- **Console /admin**
  - → **Build, déploiement & SEO**: each save = a commit on main = a Cloudflare deploy (3-5 min)
  - → Commentaires & FAQ (questions des élèves) _(code only, 2 imports)_
  - → Boutique (cahiers PDF via WhatsApp) _(code only, 4 imports)_
  - → Concours (sujets réels) _(code only, 9 imports)_
  - → PDF des pages (studio PDF) _(code only, 9 imports)_
  - → Cours Licence FSJES (économie-gestion) _(code only, 3 imports)_
  - → QCM / Évaluations (hidden) _(code only, 3 imports)_
  - → News / concours ouverts (off the public site) _(code only, 4 imports)_
  - → Bac Éco & Gestion _(code only, 2 imports)_
  - → Réseaux sociaux (robot + carrousels) _(code only, 1 import)_
  - → Cours de Droit (FR / AR) _(code only, 2 imports)_
  - → Blog (guides) _(code only, 2 imports)_
  - → Stats, subscribers & KV (D1) _(code only, 7 imports)_
  - → Prépa ECT / ECS + CNAEM _(code only, 1 import)_
  - uses the shared shell: Monétisation (AdSense/Ezoic, partners, WhatsApp) (6), Navigation, design & home (9)
- **Réseaux sociaux (robot + carrousels)**
  - → **Concours (sujets réels)**: posts are built from subjects
  - → **Stats, subscribers & KV (D1)**: the queue lives in D1 via /api/kv
  - → Console /admin _(code only, 3 imports)_
  - uses the shared shell: Navigation, design & home (1)
- **PDF des pages (studio PDF)**
  - → **Concours (sujets réels)**: subject PDFs
  - → **Cours Licence FSJES (économie-gestion)**: course PDFs
  - → Boutique (cahiers PDF via WhatsApp) _(code only, 1 import)_
  - → Stats, subscribers & KV (D1) _(code only, 1 import)_
  - uses the shared shell: Navigation, design & home (7), Monétisation (AdSense/Ezoic, partners, WhatsApp) (2)
- **Build, déploiement & SEO**
  - → Console /admin _(code only, 3 imports)_
  - → Stats, subscribers & KV (D1) _(code only, 1 import)_
  - → Concours (sujets réels) _(code only, 5 imports)_
  - → Cours Licence FSJES (économie-gestion) _(code only, 6 imports)_
  - → Cours de Droit (FR / AR) _(code only, 4 imports)_
  - → Prépa ECT / ECS + CNAEM _(code only, 4 imports)_
  - → QCM / Évaluations (hidden) _(code only, 1 import)_
  - → Blog (guides) _(code only, 3 imports)_
  - → Boutique (cahiers PDF via WhatsApp) _(code only, 3 imports)_
  - → Bac Éco & Gestion _(code only, 7 imports)_
  - → Cours de Master _(code only, 3 imports)_
  - → Post-bac · TAFEM _(code only, 2 imports)_
  - → Plan comptable marocain _(code only, 2 imports)_
  - uses the shared shell: Monétisation (AdSense/Ezoic, partners, WhatsApp) (2), Navigation, design & home (5)
- **Pilotage (docs, recipes, backlogs)**
  - → **Build, déploiement & SEO**: README holds the hosting rules every change must respect

## 3. Flows (pipelines across sections)

- **Publishing content**: Claude (BANQUE recipe) or /admin edits public/data/*.json → commit on main → GitHub Actions deploy-cloudflare.yml → next build (contenusPublies.mjs opens tabs) → prerender-to-assets.mjs → Cloudflare assets → production checks + IndexNow
- **How /admin saves**: browser reads raw JSON from GitHub CDN (by commit hash) → applies the change itself → POST /api/admin/repo/commit → one commit (JSON + Markdown mirrors + images), 409 if file changed → deploy (3-5 min)
- **Selling a cahier**: course / subject / blog page shows the cahier card → /boutique/<id> → WhatsApp order → payment by hand → EnvoiPdf app emails the PDF from the Drive
- **Visitor statistics**: static page (no Worker) → client batches events → POST /api/track/batch → entry Worker → D1 saad-concours-kv → /admin/statistiques
- **Social posts**: subjects in concours.json → R1 carousels / admin social studio → queue in D1 (/api/kv) → social-publish.yml → scripts/social/publier.mjs

## 4. Content counts

| Measure | Value |
|---|---|
| Concours publiés | 489 |
| ↳ dont avec corrigé | 420 |
| ↳ brouillons | 2 |
| ↳ niveau cnaem | 37 |
| ↳ niveau licence_excellence | 20 |
| ↳ niveau master | 346 |
| ↳ niveau master_droit | 86 |
| Cours FSJES disponibles | 78 |
| Cours Droit disponibles | 84 |
| Cahiers en boutique (visibles) | 53 |
| Articles de blog | 48 |
| Fichiers lib/bacContenu | 23 |

## 5. Sections in detail

### Concours (sujets réels)
<a id="concours"></a>

Real entrance-exam subjects (Master, Licence d'excellence, Master droit, CNAEM) with transcribed statement, proposed correction and scans. The core of the site.

- **Public pages**: `/concours` `/concours/[id]` `/concours/cnaem` `/concours/droit` `/concours/generateur` `/concours/licence-excellence` `/concours/master/[slug]` `/concours/ville/[ville]`
- **Admin**: `/admin/concours` `/admin/concours/couverture` `/admin/concours/editer` `/admin/concours/import`
- **API**: `/api/concours` `/api/concours/[id]` `/api/concours/[id]/corrige`
- **Data**: `public/data/concours.json` (491) · 2043 assets (images, mirrors…)
- **Code** (41 files): `app/_shared/BandeUniversites.js`, `app/_shared/ConcoursLies.js`, `app/_shared/concoursCard.js`, `app/_shared/concoursFormat.js`, `app/_shared/concoursSeo.js`, `app/_shared/genCommun.js`, `app/concours/ConcoursExplorer.js`, `app/concours/ConcoursListing.js`, `app/concours/[id]/ConcoursDetailClient.js`, `app/concours/[id]/opengraph-image.js`, `app/concours/_hub/HubNav.js`, `app/concours/_hub/hub.js` +18
- **Recipes**: C1 Ajouter N concours depuis internet · C2 Ajouter un concours fourni (photo, PDF, lien) · C3 Rédiger ou refaire un corrigé · C4 Corriger un énoncé / un extrait · C5 Modifier un concours · C6 Supprimer un concours · C7 Concours blanc · C8 Nettoyer / normaliser la base concours · C9 Concours de licence d'excellence · C10 Mise en forme des QCM (options en cases) · C11 Concours de Master en droit · C13 Sujets du CNAEM (classes prépa ECT / ECS)
- **What you type**: `ajoute 10 concours` · `ajoute 5 concours Marrakech` · `ajoute des concours MRH 2024` · `concours left.md` · `cherche d'autres concours` · `ajoute ce concours`
- **Backlog**: `concours left.md`
- **Used by**: Blog (guides) (1), Boutique (cahiers PDF via WhatsApp) (2), PDF des pages (studio PDF) (1), QCM / Évaluations (hidden) (3), Navigation, design & home (9), Console /admin (9), Cours Licence FSJES (économie-gestion) (5), Cours de Droit (FR / AR) (3), Prépa ECT / ECS + CNAEM (4), Build, déploiement & SEO (5), Post-bac · TAFEM (2), Stats, subscribers & KV (D1) (1)
- ⚠️ Never mention AI on public pages; corrections are 'proposé par SaadConcours'.
- ⚠️ statut 'brouillon' = invisible everywhere (getPublicConcours).
- **Last 30 days**: 73 commit(s), last 2026-12-26 — a29804e Cours « Informatique de Gestion » (S3 Économie, S4 Gestion) : 9 chapitres, 54 exercices corrigés, 121 QCM

### Cours Licence FSJES (économie-gestion)
<a id="cours-fsjes"></a>

Licence courses S1→S6 by module and chapter, with exercises and corrections.

- **Public pages**: `/cours` `/cours/[id]` `/cours/[id]/[chapitre]` `/cours/examen-blanc`
- **Admin**: `/admin/cours` `/admin/cours/editer`
- **API**: `/api/cours` `/api/cours/[id]`
- **Data**: `public/data/cours.json` (78)
- **Code** (98 files): `app/_shared/CahierCours.js`, `app/_shared/LicenceSwitch.js`, `app/_shared/PlanDetaille.js`, `app/_shared/ancresCours.js`, `app/cours/CoursExplorer.js`, `app/cours/[id]/CoursDetailClient.js`, `app/cours/[id]/opengraph-image.js`, `app/cours/examen-blanc/ExamenClient.js`, `app/cours/layout.js`, `lib/coursTaxonomy.js`, `lib/fsjesChapitres.js`, `lib/fsjesContenu/achatsint.js` +80
- **Recipes**: K1 Ajouter un cours (Licence FSJES) · K2 Compléter un cours par chapitres · K3 Modifier ou supprimer un cours
- **What you type**: `ajoute le cours <module>` · `ajoute les cours du S3` · `complète le cours X par chapitres` · `ajoute QCM / résumés au cours X` · `modifie / réécris le cours X` · `supprime le cours X`
- **Backlog**: `courses titles left.md`
- **Used by**: PDF des pages (studio PDF) (1), Navigation, design & home (8), Console /admin (3), Boutique (cahiers PDF via WhatsApp) (4), Concours (sujets réels) (1), Cours de Droit (FR / AR) (10), Cours de Master (3), Prépa ECT / ECS + CNAEM (5), Build, déploiement & SEO (6), Stats, subscribers & KV (D1) (2)
- ⚠️ Markdown convention '# CHAPITRE n — …' is mandatory: lib/fsjesChapitres.js splits on it.
- ⚠️ ECT/ECS prépa courses are never mixed in here.
- ⚠️ Every new or edited course (K1, K2, K3, K5, B1, prépa) passes scripts/controle-cours.mjs (SEO + Moroccan system) and the §1.9 checklist before commit.
- **Last 30 days**: 70 commit(s), last 2026-12-27 — 83a6837 Évaluation : 20 exercices corrigés et expliqués de Microéconomie S1

### Cours de Droit (FR / AR)
<a id="droit"></a>

Law Licence courses S1→S6, common core then specialisations, in French and Arabic.

- **Public pages**: `/droit` `/droit/[id]` `/droit/[id]/[chapitre]` `/droit/examen-blanc`
- **Admin**: `/admin/droit` `/admin/droit/editer`
- **Data**: `public/data/droit.json` (84)
- **Code** (90 files): `app/droit/[id]/opengraph-image.js`, `app/droit/layout.js`, `lib/droit.js`, `lib/droitContenu/action-administrative-ar-s3.js`, `lib/droitContenu/action-administrative-s3.js`, `lib/droitContenu/conflits-travail-ar-s6.js`, `lib/droitContenu/contentieux-administratif-ar-s4.js`, `lib/droitContenu/contentieux-administratif-s4.js`, `lib/droitContenu/contrats-speciaux-ar-s6.js`, `lib/droitContenu/contrats-speciaux-s6.js`, `lib/droitContenu/criminologie-ar-s4.js`, `lib/droitContenu/criminologie-s4.js` +74
- **Recipes**: K5 Cours de Droit (FSJES)
- **What you type**: `ajoute le cours de droit <module>` · `ajoute les cours du tronc commun droit` · `ajoute les cours S2 de droit`
- **Backlog**: `courses titles left.md`
- **Used by**: Cours Licence FSJES (économie-gestion) (5), Navigation, design & home (8), Console /admin (2), Boutique (cahiers PDF via WhatsApp) (3), Build, déploiement & SEO (4), Stats, subscribers & KV (D1) (2), Concours (sujets réels) (1)
- ⚠️ Launch flag DROIT_LANCE in lib/contenusPublies.mjs.
- **Last 30 days**: 52 commit(s), last 2026-12-25 — e32ad5b Cours « قانون صعوبات المقاولة » (S5, droit privé en arabe) : 7 chapitres, 42 exercices corrigés, 91 QCM

### Bac Éco & Gestion
<a id="bac"></a>

2ème Bac SEG courses by subject and chapter + national exams (PDF).

- **Public pages**: `/bac` `/bac/[niveau]` `/bac/[niveau]/[matiere]` `/bac/[niveau]/[matiere]/[chapitre]` `/bac/[niveau]/sciences-economiques` `/bac/[niveau]/sciences-gestion-comptable`
- **Admin**: `/admin/bac` `/admin/bac/editer`
- **API**: `/api/admin/bac-content` `/api/admin/bac-stats`
- **Data**: `lib/bacNationaux.json`, `public/data/bac.json` (0) · 569 assets (images, mirrors…)
- **Code** (47 files): `app/_shared/GuideHub.js`, `app/_shared/bacSeo.js`, `app/bac/BacChapitreClient.js`, `app/bac/BacFiliereChoix.js`, `app/bac/BacFilierePage.js`, `app/bac/BacQcm.js`, `app/bac/BacUi.js`, `app/bac/b2.css`, `app/bac/bac.css`, `app/bac/layout.js`, `lib/bacContenu/2bac/anglais.js`, `lib/bacContenu/2bac/compta-1.js` +27
- **Recipes**: B1 Rédiger des chapitres Bac · B2 Examens nationaux 2ème Bac
- **What you type**: `rédige les chapitres Bac de <matière> <niveau>` · `ajoute les nationaux (bac)` · `ajoute les nationaux 2026`
- **Used by**: Navigation, design & home (4), Console /admin (2), Cours Licence FSJES (économie-gestion) (2), Cours de Droit (FR / AR) (2), QCM / Évaluations (hidden) (1), Cours de Master (2), Plan comptable marocain (2), Prépa ECT / ECS + CNAEM (3), Build, déploiement & SEO (7)
- ⚠️ Course text lives in lib/bacContenu/*.js; public/data/bac.json only holds admin overrides.
- **Last 30 days**: 17 commit(s), last 2026-12-25 — 95404c7 Guides : maths du Bac, prépa ECT, classe 8, évaluations ; guide de droit au barème 2027 ; article FSJES Salé refait sur 15 sujets

### Post-bac · TAFEM
<a id="tafem"></a>

TAFEM (ENCG entrance test): guide, one method sheet per question type, real papers with every answer explained, and a test generator.

- **Public pages**: `/tafem` `/tafem/[epreuve]` `/tafem/generateur` `/tafem/sujets/[annee]`
- **Code** (22 files): `app/tafem/BoutonPdf.js`, `app/tafem/Calculateurs.js`, `app/tafem/MenuEpreuves.js`, `app/tafem/Question.js`, `app/tafem/TeteEpreuve.js`, `app/tafem/[epreuve]/opengraph-image.js`, `app/tafem/generateur/TafemClient.js`, `app/tafem/generateur/opengraph-image.js`, `app/tafem/layout.js`, `app/tafem/opengraph-image.js`, `app/tafem/pdfTafem.js`, `app/tafem/sujets/[annee]/opengraph-image.js` +6
- **Recipes**: X2 TAFEM (concours d'accès aux ENCG) — `/tafem`
- **What you type**: `ajoute le sujet TAFEM <année>` · `ajoute des questions TAFEM`
- **Used by**: Navigation, design & home (4), Build, déploiement & SEO (2)
- ⚠️ JSON in public/data/tafem is generated: edit scripts/tafem/*.txt, then run construire.mjs and tester.mjs.
- ⚠️ The competition only: no ENCG courses.
- ⚠️ Press articles of the memory test are never reproduced.
- **Last 30 days**: 12 commit(s), last 2026-12-24 — 8f15401 Fenêtre du PDF : la vidéo YouTube proposée une fois sous le cahier, sans retarder le téléchargement ; titre des cahiers de module corrigé

### Prépa ECT / ECS + CNAEM
<a id="prepa"></a>

Classes prépa: ECT and ECS courses (kept separate) and real CNAEM subjects.

- **Public pages**: `/prepa/[option]` `/prepa/[option]/[id]` `/prepa/[option]/[id]/[chapitre]` `/prepa/[option]/examen-blanc`
- **Data**: `public/data/prepa.json` (7) · 26 assets (images, mirrors…)
- **Code** (15 files): `app/prepa/[option]/[id]/opengraph-image.js`, `app/prepa/layout.js`, `lib/prepa.js`, `lib/prepaContenu/algebre-ecs.js`, `lib/prepaContenu/algebre-ect.js`, `lib/prepaContenu/analyse-ect.js`, `lib/prepaContenu/economie-ect.js`, `lib/prepaContenu/gestion-ect.js`, `lib/prepaContenu/index.js`, `lib/prepaContenu/informatique-gestion-ect.js`, `lib/prepaContenu/probabilites-ect.js`
- **Recipes**: C13 Sujets du CNAEM (classes prépa ECT / ECS)
- **What you type**: `ajoute 10 sujets CNAEM` · `ajoute les sujets ECT` · `ajoute le CNAEM ECS 2019` · `continue la prépa`
- **Used by**: Concours (sujets réels) (3), Navigation, design & home (2), Build, déploiement & SEO (4), Cours Licence FSJES (économie-gestion) (3), Console /admin (1)
- ⚠️ ECT and ECS courses never mixed with each other or with FSJES.
- **Last 30 days**: 14 commit(s), last 2026-12-25 — 724a42d Pages de cours : plan détaillé de chaque chapitre, avec liens vers les sections

### Cours de Master
<a id="cours-master"></a>

Master courses (one per subject, shared by several masters), starting where the Licence course stops. Built hidden: nothing public until MASTER_LANCE is true.

- **Public pages**: `/master/cours` `/master/cours/[id]` `/master/cours/[id]/[chapitre]`
- **Data**: `public/data/master.json` (1)
- **Code** (7 files): `app/master/cours/[id]/opengraph-image.js`, `lib/master.js`, `lib/masterContenu/index.js`, `lib/masterContenu/methodologie-recherche-pfe.js`
- **Recipes**: K7 Cours de Master (« ajoute le cours de master X » · « continue les cours de master »)
- **What you type**: `ajoute le cours de master <module>` · `continue les cours de master` · `cours master left.md`
- **Backlog**: `cours master left.md`
- **Used by**: Navigation, design & home (1), Build, déploiement & SEO (3), Cours Licence FSJES (économie-gestion) (1)
- ⚠️ Hidden until MASTER_LANCE = true in lib/contenusPublies.mjs; `next dev` shows it.
- ⚠️ A Master course never repeats its Licence neighbour (< 10 % shared passages): it links to it.
- **Last 30 days**: 1 commit(s), last 2026-12-23 — 2e9771d Cours de Master : section cachée et cours pilote « Méthodologie de la recherche et PFE »

### QCM / Évaluations (hidden)
<a id="evaluation"></a>

Self-assessment MCQs per module. Hidden since 2026-10-28 (QCM_LANCE = false); /evaluation redirects 302 to /concours.

- **Public pages**: `/evaluation` `/evaluation/[id]`
- **Admin**: `/admin/evaluations` `/admin/evaluations/editer`
- **API**: `/api/quiz` `/api/quiz/[id]`
- **Data**: `public/data/quiz.json` (7)
- **Code** (13 files): `app/_shared/evalCard.js`, `app/_shared/evaluationPdf.js`, `app/_shared/progress.js`, `app/evaluation/EvaluationExplorer.js`, `app/evaluation/[id]/EvaluationDetailClient.js`, `app/evaluation/[id]/ExercicesClient.js`, `app/evaluation/[id]/opengraph-image.js`, `app/evaluation/layout.js`, `scripts/audit-qcm.mjs`
- **Recipes**: E1 Ajouter une évaluation (QCM) · E2 Modifier ou supprimer une évaluation · E3 Ajouter une série d'exercices corrigés (`ajoute des exercices corrigés de <module>`)
- **What you type**: `ajoute une évaluation <module>` · `ajoute un QCM de 100 questions en X` · `modifie / supprime l'évaluation X` · `corrige la question N de X` · `ajoute des exercices corrigés de <module>` · `une série d'exercices en X`
- **Used by**: Navigation, design & home (6), Console /admin (3), Bac Éco & Gestion (1), Cours Licence FSJES (économie-gestion) (4), Build, déploiement & SEO (1)
- ⚠️ Relaunch = QCM_LANCE true + remove the _redirects rules (recipe E1).
- **Last 30 days**: 7 commit(s), last 2026-12-27 — 83a6837 Évaluation : 20 exercices corrigés et expliqués de Microéconomie S1

### Blog (guides)
<a id="blog"></a>

Method and orientation articles; also the landing articles for cahiers (A3).

- **Public pages**: `/blog` `/blog/[id]`
- **Admin**: `/admin/blog` `/admin/blog/editer`
- **API**: `/api/blog` `/api/blog/[id]`
- **Data**: `public/data/blog.json` (48)
- **Code** (11 files): `app/_shared/blogCard.js`, `app/blog/BlogExplorer.js`, `app/blog/[id]/BlogDetailClient.js`, `app/blog/[id]/opengraph-image.js`, `app/blog/layout.js`, `lib/blogDuplicates.js`, `lib/blogTaxonomy.js`
- **Recipes**: A1 Ajouter un article de blog · A2 Modifier ou supprimer un article · A3 Cahier de préparation PDF + article (« fais le même cahier pour <master> <fac> »)
- **What you type**: `ajoute un article sur …` · `ajoute 3 articles blog` · `mets à jour l'article X` · `supprime l'article X` · `fais le même cahier PDF pour <master> <fac>` · `cahier de préparation + article`
- **Used by**: Navigation, design & home (5), Console /admin (2), Concours (sujets réels) (1), Build, déploiement & SEO (3)
- ⚠️ Near-duplicates are de-indexed (lib/blogDuplicates.js).
- **Last 30 days**: 27 commit(s), last 2026-12-25 — e32ad5b Cours « قانون صعوبات المقاولة » (S5, droit privé en arabe) : 7 chapitres, 42 exercices corrigés, 91 QCM

### Boutique (cahiers PDF via WhatsApp)
<a id="boutique"></a>

Shop window for paid preparation cahiers. Order on WhatsApp; the PDF is sent by the EnvoiPdf app from the saadconcours.space Drive — never hosted on the site.

- **Public pages**: `/boutique` `/boutique/[id]` `/boutique/exposes`
- **Admin**: `/admin/boutique` `/admin/boutique/editer`
- **Data**: `lib/boutiqueApercus.json`, `public/data/boutique.json` (53) · 841 assets (images, mirrors…)
- **Code** (30 files): `app/_shared/boutiqueCard.js`, `app/admin/_features/ExposesReglages.js`, `app/boutique/BoutiqueExplorer.js`, `app/boutique/[id]/ProduitClient.js`, `lib/boutique.js`, `lib/boutiqueApercus.json`, `lib/exposes.js`, `scripts/apercu-cahiers.py`, `scripts/cahier-pdf/aif-ain-chock/build.mjs`, `scripts/cahier-pdf/aif-ain-chock/fiches.mjs`, `scripts/cahier-pdf/aif-ain-chock/print.mjs`, `scripts/cahier-pdf/aif-ain-chock/qcm.mjs` +15
- **Recipes**: V1 Boutique : cahiers commandés sur WhatsApp · V2 Cahier payant en PDF · V3 Posters d’un cahier · V4 Cahier de préparation à un concours de Master (« cahier Master CCA », « fais le même pour le Master X ») · V5 Exposés sur commande · A3 Cahier de préparation PDF + article (« fais le même cahier pour <master> <fac> »)
- **What you type**: `ajoute un cahier à la boutique` · `mets en promo le cahier X` · `retire le cahier X` · `fais un cahier de préparation de <module>` · `cahier à vendre` · `exemplaire au nom de X`
- **Outside the repo**: Desktop\EnvoiPDF (Apps Script + PWA + APK) sends PDFs · Drive saadconcours.space@gmail.com = only PDF storage (tools/cahier-drive.js) · docs/cahier-*/ = cahier sources (not in git)
- **Used by**: Cours Licence FSJES (économie-gestion) (9), Monétisation (AdSense/Ezoic, partners, WhatsApp) (1), Navigation, design & home (2), PDF des pages (studio PDF) (1), Console /admin (4), Concours (sujets réels) (4), Cours de Droit (FR / AR) (6), Build, déploiement & SEO (3)
- ⚠️ /boutique/exposes sells made-to-order exposés in two payments (V5): no ads, no menu link, closed before an AdSense request.
- ⚠️ Cahier update = notes-maj.js entry + cahier-drive.js + preview + APK rebuild.
- **Last 30 days**: 37 commit(s), last 2026-12-26 — 09ef8f5 Boutique : cahier Mathématiques Financières (S2), 78 pages, 47 exercices corrigés, 5 examens blancs

### Plan comptable marocain
<a id="plan-comptable"></a>

Reference tool: classes, rubriques, postes and accounts of the Moroccan chart of accounts.

- **Public pages**: `/plan-comptable` `/plan-comptable/[classe]`
- **Code** (6 files): `app/plan-comptable/Ecriture.js`, `app/plan-comptable/PcgeRecherche.js`, `app/plan-comptable/pcge.css`, `lib/planComptable.js`
- **Recipes**: X5 Plan comptable marocain (`/plan-comptable`)
- **What you type**: `ajoute le compte X au plan comptable` · `explique le compte X` · `corrige l'intitulé du compte X`
- **Used by**: Navigation, design & home (2), Build, déploiement & SEO (2)
- **Last 30 days**: 3 commit(s), last 2026-12-25 — 95404c7 Guides : maths du Bac, prépa ECT, classe 8, évaluations ; guide de droit au barème 2027 ; article FSJES Salé refait sur 15 sujets

### News / concours ouverts (off the public site)
<a id="news"></a>

Open-registration announcements. Removed from the public site on 2026-09-24 (AdSense); file and scraper kept.

- **Admin**: `/admin/annonces` `/admin/annonces/editer`
- **API**: `/api/alerts/subscribe` `/api/alerts/unsubscribe` `/api/news` `/api/news/[id]`
- **Data**: `public/data/news.json` (120) · 1 assets (images, mirrors…)
- **Code** (6 files): `.github/workflows/update-news.yml`, `scripts/fetch_almaster.py`
- **Recipes**: N1 News concours ouverts
- **What you type**: `ajoute une news …` · `supprime la news X` · `lance le scraper news`
- **Used by**: Console /admin (4)
- ⚠️ Not deployed: prerender-to-assets.mjs drops news.json.

### Navigation, design & home
<a id="navigation"></a>

The shell every page uses: spaces registry, header/menu/footer, home page, search, colours and tokens, static pages.

- **Public pages**: `/` `/a-propos` `/confidentialite` `/contact` `/faq` `/mentions-legales` `/recherche`
- **API**: `/api/settings`
- **Code** (43 files): `app/HomeClient.js`, `app/_shared/AvisUtile.js`, `app/_shared/BrandLogo.js`, `app/_shared/ChromeInit.js`, `app/_shared/CommunauteCta.js`, `app/_shared/DateMaj.js`, `app/_shared/DuaToast.js`, `app/_shared/EmailGateModal.js`, `app/_shared/JsonLd.js`, `app/_shared/MathScripts.js`, `app/_shared/ThemeToggle.js`, `app/_shared/appIcon.js` +23
- **Recipes**: X1 Ajouter une section (un espace)
- **What you type**: `ajoute une section <public>`
- **Used by**: Cours Licence FSJES (économie-gestion) (41), Concours (sujets réels) (70), Commentaires & FAQ (questions des élèves) (2), Bac Éco & Gestion (42), Blog (guides) (18), Boutique (cahiers PDF via WhatsApp) (20), PDF des pages (studio PDF) (7), QCM / Évaluations (hidden) (20), Stats, subscribers & KV (D1) (4), Console /admin (9), News / concours ouverts (off the public site) (2), Cours de Droit (FR / AR) (30), Cours de Master (28), Plan comptable marocain (11), Prépa ECT / ECS + CNAEM (31), Build, déploiement & SEO (5), Post-bac · TAFEM (29), Réseaux sociaux (robot + carrousels) (1)
- ⚠️ Add a section = one entry in lib/espaces.js (recipe X1). No 'bientôt' tabs (AdSense).
- **Last 30 days**: 48 commit(s), last 2026-12-25 — 8c53b47 Vente d'immeuble par acte authentique (loi 041-25) dans 14 cours, corrigés de concours tranchés, page confidentialité

### Monétisation (AdSense/Ezoic, partners, WhatsApp)
<a id="monetisation"></a>

Ad slots (one network at a time: adsProvider = adsense | ezoic | none), direct-sold partner banners, WhatsApp floating button and channel. Config in settings.json, baked into pages at build.

- **Admin**: `/admin/monetisation` `/admin/reglages`
- **API**: `/api/track/ad`
- **Data**: `public/data/settings.json` (105) · 18 assets (images, mirrors…)
- **Code** (11 files): `app/_shared/AdSlot.js`, `app/_shared/ChaineWhatsapp.js`, `app/_shared/EzoicPrivacy.js`, `app/_shared/EzoicSlot.js`, `app/_shared/VideoAnnonce.js`, `app/_shared/WebVitals.js`, `app/_shared/adPlacements.js`, `app/_shared/boutonFlottant.js`, `app/_shared/partnerAds.js`, `lib/videoAnnonce.js`
- **Recipes**: X3 Emplacements publicitaires (AdSense / Ezoic) · X4 Chaîne WhatsApp sur le site · X6 Annonce d'une vidéo YouTube sur tout le site
- **What you type**: `ajoute un emplacement de pub` · `déplace la pub de X` · `mets la chaîne WhatsApp sur X` · `change le lien de la chaîne` · `annonce la vidéo YouTube <lien>` · `change la vidéo annoncée`
- **Used by**: Navigation, design & home (19), PDF des pages (studio PDF) (2), Console /admin (6), Bac Éco & Gestion (4), Blog (guides) (3), Boutique (cahiers PDF via WhatsApp) (5), Concours (sujets réels) (14), Cours Licence FSJES (économie-gestion) (6), Cours de Droit (FR / AR) (6), QCM / Évaluations (hidden) (2), Cours de Master (8), Prépa ECT / ECS + CNAEM (8), Build, déploiement & SEO (2), Post-bac · TAFEM (6)
- ⚠️ AdSense 'low value content' guard: scripts/audit-contenu.mjs (§1.6).
- ⚠️ Ad network plan + stop-loss + speed baseline: PLAN_EZOIC.md. WebVitals.js sends real-user LCP/INP/CLS to GA4: check it before and after any ad change.
- **Last 30 days**: 10 commit(s), last 2026-12-25 — 9031e23 Exposés sur commande : service fermé

### Stats, subscribers & KV (D1)
<a id="stats"></a>

Visitor tracking batched to /api/track/batch → D1 database 'saad-concours-kv' (Redis-like layer). Also subscribers, trash, audit log, sessions.

- **Admin**: `/admin/abonnes` `/admin/activite` `/admin/statistiques`
- **API**: `/api/admin/activity` `/api/admin/metrics` `/api/admin/subscribers` `/api/admin/trash` `/api/kv` `/api/kv/pipeline` `/api/top-pdf` `/api/track/batch` `/api/track/concours-view` `/api/track/page-path` `/api/track/pageview` `/api/track/search-miss` `/top-pdf-titres.json`
- **Code** (25 files): `.github/workflows/kv-migrate.yml`, `app/_shared/topPdf.js`, `lib/analytics.js`, `lib/auditLog.js`, `lib/kvBridge.js`, `lib/kvD1.js`, `lib/redis.js`, `lib/subscribers.js`, `lib/trash.js`, `scripts/copy-kv.mjs`, `scripts/kv-to-d1.mjs`, `scripts/kvAuth.mjs`
- **Used by**: Navigation, design & home (2), Bac Éco & Gestion (2), Commentaires & FAQ (questions des élèves) (4), Build, déploiement & SEO (1), Console /admin (7), News / concours ouverts (off the public site) (5), Blog (guides) (2), Concours (sujets réels) (2), Cours Licence FSJES (économie-gestion) (2), QCM / Évaluations (hidden) (2), Monétisation (AdSense/Ezoic, partners, WhatsApp) (1), PDF des pages (studio PDF) (1), Réseaux sociaux (robot + carrousels) (3)
- ⚠️ Only /api/track/batch is called by visitors. D1 free plan: 100k rows written/day.
- **Last 30 days**: 7 commit(s), last 2026-12-23 — 752b153 Avis 👎 : pop-up « Pourquoi ? » avec Passer, détail écrit à valider dans les commentaires

### Commentaires & FAQ (questions des élèves)
<a id="commentaires"></a>

Questions/comments block under every chapter (cours, droit, bac, prépa), concours subject, blog article, cahier and QCM. Pages stay static: the block calls GET/POST /api/comments (entry Worker → D1) only when the reader nears the bottom. Moderated: nothing is public before approval in /admin/commentaires. The best answered questions, plus questions written for the most-visited chapters, become a static « Questions fréquentes » section under chapters (public/data/faq.json, rendered at build by app/_shared/FaqChapitre.js, no FAQPage markup).

- **Admin**: `/admin/commentaires`
- **API**: `/api/admin/comments` `/api/comments`
- **Data**: `public/data/faq.json` (51)
- **Code** (7 files): `app/_shared/Commentaires.js`, `app/_shared/FaqChapitre.js`, `app/admin/_features/Comments.js`, `lib/avisRaisons.js`, `lib/comments.js`
- **Recipes**: K6 FAQ d'un chapitre (`ajoute la FAQ du chapitre X` · `FAQ des 10 chapitres les plus visités` · `mets ce commentaire dans la FAQ`)
- **What you type**: `ajoute la FAQ du chapitre X` · `FAQ des 10 chapitres les plus visités` · `mets ce commentaire dans la FAQ`
- **Used by**: Navigation, design & home (2), Console /admin (2), Bac Éco & Gestion (2), Blog (guides) (1), Boutique (cahiers PDF via WhatsApp) (1), Concours (sujets réels) (1), Cours Licence FSJES (économie-gestion) (2), Cours de Droit (FR / AR) (2), QCM / Évaluations (hidden) (1), Cours de Master (2), Prépa ECT / ECS + CNAEM (2), Post-bac · TAFEM (4), Stats, subscribers & KV (D1) (1)
- ⚠️ Anti-spam (lib/comments.js header): bot filter, honeypot, signed form token (>= 4 s), 3/10 min + 10/day per IP, no links / phone numbers, duplicate check, pending queue capped at 300, moderation before publication.
- ⚠️ Detail written in the "Pourquoi ?" pop-up after a 👎 (AvisUtile.js, reasons in lib/avisRaisons.js) is a comment by "Un élève": pending until approved in /admin/commentaires; the reason alone is only a counter (Statistiques › Avis).
- ⚠️ New page type with comments: add <Commentaires /> AND extend PATH_RE in lib/comments.js.
- ⚠️ FAQ entries are keyed by the chapter's path: when a chapter title (slug) changes, move its faq.json entries (recipe K6).
- **Last 30 days**: 6 commit(s), last 2026-12-23 — 752b153 Avis 👎 : pop-up « Pourquoi ? » avec Passer, détail écrit à valider dans les commentaires

### Console /admin
<a id="admin"></a>

Password-protected console. The browser edits JSON from GitHub's CDN and /api/admin/repo/commit writes ONE commit → triggers a deploy.

- **Admin**: `/admin` `/admin/login` `/admin/nouvelle-methode`
- **API**: `/api/admin/login` `/api/admin/logout` `/api/admin/repo/blob` `/api/admin/repo/commit` `/api/admin/repo/head` `/api/admin/repo/raw`
- **Data**: `lib/nouvelleMethode.json`
- **Code** (98 files): `app/admin/(panel)/layout.js`, `app/admin/_features/Activity.js`, `app/admin/_features/Bac.js`, `app/admin/_features/BoutiquePage.js`, `app/admin/_features/ConcoursPage.js`, `app/admin/_features/ContentEditor.js`, `app/admin/_features/ContentList.js`, `app/admin/_features/Coverage.js`, `app/admin/_features/Dashboard.js`, `app/admin/_features/Import.js`, `app/admin/_features/Monetisation.js`, `app/admin/_features/PdfStudio.js` +51
- **Used by**: Commentaires & FAQ (questions des élèves) (7), Boutique (cahiers PDF via WhatsApp) (4), Stats, subscribers & KV (D1) (2), Build, déploiement & SEO (3), Réseaux sociaux (robot + carrousels) (3)
- ⚠️ Admin pages are prerendered client shells; never read cookies()/headers() server-side.
- ⚠️ /admin/nouvelle-methode reads lib/nouvelleMethode.json: run `node scripts/nouvelle-methode.mjs` after a course or cahier is redone or added (sources: `cours nouvelle methode.md`, EnvoiPDF/web/notes-maj.js, boutique.json).
- **Last 30 days**: 12 commit(s), last 2026-12-25 — b8af8ab Boutique : service « Exposé sur commande », payé en deux fois

### Réseaux sociaux (robot + carrousels)
<a id="social"></a>

Social studio in the console, a queue in KV, and a GitHub Action that publishes posts.

- **Admin**: `/admin/social`
- **API**: `/api/admin/social` `/api/admin/social/publish` `/api/admin/social/styles`
- **Code** (8 files): `.github/workflows/social-publish.yml`, `lib/socialPlan.js`, `lib/socialReserve.mjs`, `lib/socialStyles.js`, `scripts/social/publier.mjs`
- **Recipes**: R1 Carrousels Instagram / Facebook des concours
- **What you type**: `poste les concours` · `prépare les posts Instagram / Facebook` · `carrousels de la semaine`
- **Outside the repo**: Instagram / Facebook / TikTok @saadconcours.space · promo-video/ (Reels, own BANQUE_PROMPTS_VIDEO.md)
- **Used by**: Console /admin (1)
- ⚠️ Videos follow promo-video/BANQUE_PROMPTS_VIDEO.md (script first, then stop).

### PDF des pages (studio PDF)
<a id="pdf"></a>

Client-side PDF export of courses, subjects and QCMs, 'Cahier' design, Quran verse cover. Settings in settings.json (pdf*).

- **Admin**: `/admin/pdf`
- **API**: `/api/track/pdf-download`
- **Code** (13 files): `app/_shared/concoursPdf.js`, `app/_shared/coursPdf.js`, `app/_shared/pdfArabic.js`, `app/_shared/pdfCover.js`, `app/_shared/pdfDesign.js`, `app/_shared/pdfMath.js`, `app/_shared/pdfPrepa.js`, `app/_shared/pdfScripts.js`, `app/_shared/pdfTemplates.js`, `app/_shared/pdfTheme.js`, `app/_shared/pdfVerse.js`, `app/_shared/quranVerses.js`
- **Used by**: QCM / Évaluations (hidden) (6), Console /admin (9), Concours (sujets réels) (6), Cours Licence FSJES (économie-gestion) (4), Cours de Droit (FR / AR) (1), Post-bac · TAFEM (3)
- ⚠️ jsPDF cannot draw Arabic: Arabic is rendered as images (pdfArabic.js, pdfVerse.js).
- **Last 30 days**: 11 commit(s), last 2026-12-24 — 8f15401 Fenêtre du PDF : la vidéo YouTube proposée une fois sous le cahier, sans retarder le téléchargement ; titre des cahiers de module corrigé

### Build, déploiement & SEO
<a id="infra"></a>

next build → prerender-to-assets (pages served as static assets, never via the Worker) → wrangler deploy of 2 Workers → checks → IndexNow. Sitemap, redirects, headers, llms.txt.

- **API**: `/api/admin/health`
- **Data**: `lib/datesContenu.json` · 12 assets (images, mirrors…)
- **Code** (21 files): `.github/workflows/ci.yml`, `.github/workflows/deploy-cloudflare.yml`, `app/sitemap.js`, `eslint.config.mjs`, `jsconfig.json`, `lib/datesContenu.js`, `lib/datesContenu.json`, `next.config.mjs`, `open-next.config.ts`, `package.json`, `scripts/audit-contenu.mjs`, `scripts/build-app-data.mjs` +8
- **Recipes**: P1 Vérifier, committer, publier · M1 État des lieux du contenu · M2 Audit GEO (moteurs de réponse IA) · S1 Suppression générique
- **What you type**: `vérifie` · `publie` · `push` · `déploie` · `état des lieux` · `audit du contenu`
- **Used by**: Navigation, design & home (2), Bac Éco & Gestion (1), Cours Licence FSJES (économie-gestion) (1), Cours de Droit (FR / AR) (1), Cours de Master (1), Prépa ECT / ECS + CNAEM (1)
- ⚠️ A public page must never invoke the Worker (Error 1102): no cookies()/headers()/dynamic.
- ⚠️ Push on main = production deploy.
- **Last 30 days**: 119 commit(s), last 2026-12-27 — 83a6837 Évaluation : 20 exercices corrigés et expliqués de Microéconomie S1

### Pilotage (docs, recipes, backlogs)
<a id="pilotage"></a>

How the project is run: BANQUE_PROMPTS.md (commands → recipes, split into recettes/*.md), README (architecture rules), backlogs, strategy, and this map. Not deployed.

- ⚠️ Content requests go through BANQUE_PROMPTS.md first, then only the recettes/ file of that recipe (CLAUDE.md).
- **Last 30 days**: 148 commit(s), last 2026-12-27 — 83a6837 Évaluation : 20 exercices corrigés et expliqués de Microéconomie S1

## 6. Drift (code the map does not cover yet)

None — the map covers the whole repository. ✅
