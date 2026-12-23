# Concours Masters Maroc

Base de données de sujets réels de concours d'accès aux Masters économie-gestion (Finance, Comptabilité & Audit, Management & RH, Marketing & Commerce, Économie Appliquée, Data & Économétrie) dans les universités marocaines (FSJES, ENCG, Facultés Polydisciplinaires...).

Application Next.js multi-pages :

- `/` — Accueil (présentation, accès aux sections)
- `/bac/2bac` — Cours du 2ème Bac SEG par matière et chapitre ; examens nationaux listés sur la page de chaque matière (la 1ère Bac est masquée tant qu'elle n'est pas rédigée)
- `/cours` — Cours de la Licence FSJES par module et chapitre
- `/droit` — Cours de la licence de Droit (FSJES) par semestre, tronc commun puis filières, en français et en arabe (`public/data/droit.json`), lancé le 2026-10-17
- `/concours` — Concours (filtres, recherche, rendu Markdown/LaTeX, galerie d'images, export PDF, corrigé quand disponible)
- `/evaluation` — Séries d'exercices corrigés et concours blancs en QCM par module ; relancé le 2026-12-12 (`QCM_LANCE = true`, `lib/contenusPublies.mjs`, recette E1)
- `/blog` — Articles de méthode et d'orientation
- `/boutique` — Cahiers de préparation commandés sur WhatsApp (le site présente ; paiement et envoi du PDF à la main sur WhatsApp, jamais de PDF sur le site) ; absente du menu tant qu'aucun cahier n'est publié
- `/admin` — Console d'administration v7 (voir « La console d'administration » plus bas), protégée par mot de passe

La section « Concours ouverts » (`/news`, copie automatique d'almaster-maroc.com) a été retirée du
site public le 24/09/2026 pour la demande AdSense ; `public/data/news.json` et le scraper restent.

## Design et sections : où toucher quoi

- **Espaces** (`lib/espaces.js`) : un public = un espace (Bac, Post-bac (TAFEM), Licence FSJES — économie-gestion et
  droit —, Licence d'excellence, Master). Un onglet peut dépendre d'un contenu (`contenu`) : il n'apparaît qu'une
  fois ce contenu publié, calculé au build (`lib/contenusPublies.mjs` → `SC_CONTENUS`). Les espaces ENCG
  et Taalim ont été supprimés le 2026-10-29 (anciennes adresses en 301) ; l'espace Post-bac a rouvert le
  2026-12-22 pour le TAFEM seulement (`/tafem`, recette X2). Le header,
  la barre d'espace, le menu, la barre du bas, le pied de page et l'accueil se construisent depuis
  ce registre. Ajouter une section : recette X1 de `BANQUE_PROMPTS.md`.
- **Couleurs et mise en page** : jetons en tête de `app/globals.css` (indigo de marque, rouge des
  corrigés, une couleur de repère par espace via `.esp-c-*`, échelles de texte, d'espaces et de
  largeurs). `bac.css` (contenu) et `space.css` (listes, fiches, accueil) n'utilisent que ces
  jetons ; la console (`app/admin/admin.css`) aussi.
- **Publicité** : emplacements AdSense dans `app/_shared/adPlacements.js` (rendus par `AdSlot`,
  hauteur réservée, repli si vide), formulaire de la console généré depuis la même liste. Recette X3.
- **Niveaux de concours** (`lib/concoursNiveaux.js`) : Master, Licence d'excellence, Master Droit.

## Garde-fou AdSense (« low value content »)

Le site a été refusé par AdSense pour « low value content » à cause de pages minces ou en
construction (pages d'examen réduites à un PDF, chapitres « en préparation », boutique vide,
news copiées). `npm run check` (et le CI) lance `scripts/audit-contenu.mjs` après le build : il
parcourt le site depuis l'accueil comme le relecteur et échoue sur toute page « Bientôt / en
préparation », de moins de 120 mots, ou sur un lien interne cassé. Un `noindex` ne protège pas :
une page liée est vue. Règles détaillées : `BANQUE_PROMPTS.md`, section 1.6.

**GitHub est la base de données.** `public/data/concours.json`, `cours.json`, `quiz.json` et `news.json` ne sont pas une simple seed : ce sont les fichiers que le site lit à chaque requête (via le contenu brut du dépôt) et dans lesquels `/admin` écrit directement à chaque ajout/modification/suppression (un commit Git par écriture, sur `main`). Il n'y a pas de base de données séparée qui pourrait diverger du dépôt — GitHub est la source unique, toujours à jour.
- `public/data/concours.json` — un objet par concours, avec `enonce_md` (énoncé transcrit) et `corrige_md` (corrigé, optionnel)
- `public/data/extraits/<id>.md` et `public/data/corriges/<id>.md` — une copie lisible par concours de `enonce_md`/`corrige_md`, régénérée automatiquement à chaque écriture admin sur un concours, pour naviguer facilement dans le dépôt GitHub sans ouvrir le JSON — même logique que `public/images/<ville>/<id>/`. Ce sont des copies dérivées (lecture seule) : les éditer directement sur GitHub n'a pas d'effet sur le site, seul `concours.json` est réellement lu.
- `public/data/cours.json`, `public/data/quiz.json` — mêmes principes que `concours.json`, pour les fiches de cours et les QCM d'évaluation.
- `public/data/news.json` — mis à jour à la fois par `scripts/fetch_almaster.py` (scraping, lancé à la main depuis l'onglet Actions) et par `/admin` (ajout/suppression manuelle) : les deux écrivent dans le même fichier. N'est plus affiché sur le site public (voir plus haut).
- `public/images/` — extraits réels scannés des sujets, organisés par ville puis par concours

**Corrigés.** Un corrigé, quand il existe, est établi par relecture croisée entre le scan réel et une transcription texte de la source citée dans `source`, avec vérification par recoupement des chiffres donnés dans l'énoncé : ce n'est pas une correction officielle. Le site le présente comme « Corrigé proposé par SaadConcours, pas une correction officielle de la faculté » (bandeau en tête du corrigé ; règles de rédaction : `BANQUE_PROMPTS.md` §1.3). Chaque sujet de faculté porte la ligne « Sujet officiel du concours de la <établissement> », sauf les concours blancs et reconstitutions de SaadConcours. Toute donnée manquante ou illisible dans les sources disponibles est signalée explicitement dans le corrigé plutôt qu'inventée.

## Application mobile

`mobile/` contient l'application Flutter native (Android / iOS), détaillée dans
`mobile/README.md`. Elle lit `public/app-data/v1/`, généré à chaque build par
`scripts/build-app-data.mjs` (`prebuild`, ou `npm run app:data`) avec les mêmes
règles que le site public (pas de brouillon, pas de `source`, scans masqués si
réglé) et publié en assets statiques : l'appli ne passe jamais par le Worker.

## Développement local

```bash
npm install
npm run dev
```

Puis ouvrir `http://localhost:3000`. Sans `GITHUB_TOKEN` configuré, l'API lit les fichiers `public/data/*.json` du checkout local (lecture seule : les écritures admin restent en mémoire pour la durée du process, sans toucher au disque ni à GitHub).

## La règle à ne pas casser : une page publique n'invoque pas le Worker

Le site tourne sur le **plan gratuit** de Cloudflare Workers, qui accorde
**10 ms de CPU par invocation**. Démarrer un isolate froid en consomme à lui
seul ~33 ms (chiffre affiché par wrangler au déploiement : `Worker Startup
Time`). Conséquence directe : **toute requête servie par le Worker rend une
`Error 1102` si elle tombe sur un isolate froid**, avant d'exécuter la moindre
ligne de code applicatif. Ce n'est pas un bug à corriger dans le code, c'est le
plafond du plan.

La parade est structurelle : **le site public ne passe pas par le Worker.**
`next build` prérend les pages en `.html`, et
`scripts/prerender-to-assets.mjs` les publie dans les assets Cloudflare, servis
au bord du réseau sans démarrer d'isolate — gratuit, illimité, et incapable par
construction de rendre une 1102. Le sitemap y est publié aussi (le script refuse
un sitemap tronqué), et les redirections vivent dans `public/_redirects`, lu par
Cloudflare avant le Worker — jamais un `redirect()` Next sur une URL publique.
Le Worker ne garde que `/admin`, `/api/*`
et les 404 (les images de partage `opengraph-image` sont des assets depuis le
2026-12-06, Content-Type via `public/_headers`) — et ce n'est plus le bundle Next.js qui sert
`/admin` et `/api` (voir « Deux Workers » ci-dessous). Les icônes et le manifeste sont des fichiers de
`public/` (plus des routes Next) et les en-têtes de cache des assets vivent dans
`public/_headers`. Le même script réduit la copie déployée de `public/data/` à ce
que le site lit : sans le champ `source`, sans brouillons ni sujets d'espaces
cachés, sans `extraits/` ni `news.json` (le dépôt, lui, reste complet).

- **Une page publique n'appelle pas `/api/*` non plus depuis le navigateur.**
  Chaque appel est une invocation du Worker, décomptée du quota gratuit
  (100 000 requêtes par jour) : réglages, corrigés et données se lisent dans la
  page (inscrits au build) ou dans `/data/*`. Seul `/api/track/batch`
  (statistiques) reste appelé par les visiteurs. Les avis 👍/👎 en bas des
  chapitres (`app/_shared/AvisUtile.js`) voyagent dans ce même lot : un vote
  = quelques lignes écrites dans la base KV (D1), résultats dans la console (Statistiques › Avis).
  Un 👎 ouvre un pop-up « Pourquoi ? » que l'élève peut passer (raisons :
  `lib/avisRaisons.js`) ; le détail qu'il écrit est un commentaire, à valider dans `/admin/commentaires`.

En pratique, quand tu touches à une page publique :

- **Ne la rends pas dynamique.** `cookies()`, `headers()`, `searchParams`,
  `export const dynamic = "force-dynamic"` ou un `revalidate` non nul retirent
  la page du prérendu : elle repasse par le Worker et se remet à tomber en
  1102. Ce qui dépend du visiteur se fait **côté client**, après hydratation.
- **Vérifie d'un coup d'œil** qu'une page est bien servie en statique :

  ```bash
  curl -sI https://www.saadconcours.space/concours | grep -i x-opennext
  ```

  Une ligne `x-opennext: 1` signifie que le Worker a été invoqué, donc que la
  page peut rendre une 1102. Aucune sortie = servie depuis les assets, tout va
  bien.
- **Le CI le vérifie à chaque déploiement** (étape *Public pages must not
  invoke the Worker*) et refuse de laisser passer une régression. Le test
  existe parce que la panne est invisible en local — le runtime de `next dev`
  n'a aucune limite CPU — et ne frappe en production qu'une fraction des
  requêtes.

### Deux Workers : la console et l'API ne démarrent plus Next.js

Le 2026-11-07, `/admin` rendait une `Error 1102` : un tiers des requêtes vers
`/admin` ou `/api` restaient sans réponse plus de trois minutes, y compris
`/api/admin/health` sans cookie, qui n'exécute presque rien. En cause, le
démarrage du bundle Next.js (19 Mo, dont 12 de contenu de cours que le Worker
ne sert jamais), pas le code des routes. Depuis :

| Worker | Config | Sert |
|---|---|---|
| `saad-concours` (route `www.saadconcours.space/*`, secrets) | `wrangler.jsonc`, code `worker/index.js` | les assets (avant tout), `/api/*` sans Next.js, `/admin*` après vérification de session |
| `saad-concours-next` (sans route) | `wrangler.next.jsonc`, bundle OpenNext | ce que le premier lui transmet (liaison `NEXT`) : 404, images de partage |

- **`/api/*`** : `worker/index.js` importe `app/api/**/route.js` tels quels ;
  `next/server` y est remplacé par `worker/next-server.js` (clé `alias`) et la
  table des routes est régénérée à chaque `wrangler dev`/`deploy`
  (`scripts/build-worker-routes.mjs`). Une route ajoutée dans `app/api` est donc
  servie sans rien d'autre à faire — tant qu'elle n'utilise de `next/server`
  que `NextResponse`, `NextRequest`, `cookies` et `nextUrl` (sinon le build de
  wrangler échoue sur l'export manquant).
- **`/admin*`** : les pages de la console sont prérendues (coquilles client) et
  publiées dans les assets par `scripts/prerender-to-assets.mjs`, avec leurs
  charges RSC pour la navigation. `run_worker_first` les fait passer d'abord
  par le Worker d'entrée, qui vérifie la session (`lib/adminAuth.js`, la même
  règle que `middleware.js`). Le script échoue si un fichier publié sous
  `/admin` n'est plus couvert par ces motifs. Ne rien lire côté serveur dans
  une page de console (`cookies()`, `headers()`...) : elle redeviendrait
  dynamique.
- **Le CI le vérifie** (étape *Admin and API must not start Next.js*) : 36
  requêtes console/API à la suite, chacune en moins de 15 s, sans `x-opennext`.
- Pour tester en local le montage de production :
  `npx opennextjs-cloudflare build -c wrangler.next.jsonc`, puis
  `node scripts/prerender-to-assets.mjs`, puis
  `npx wrangler dev -c wrangler.jsonc -c wrangler.next.jsonc`.

Le diagnostic quand une 1102 apparaît quand même :

```bash
npx wrangler tail saad-concours --format json --status error
```

`"outcome": "exceededCpu"` avec `"cpuTime": 10` confirme le plafond CPU. À ne
pas confondre avec une 1102 systématique de l'espace admin, qui vient d'une
configuration cassée (liaison D1 `KV_DB`, secret manquant), pas du CPU.

## Déploiement sur Cloudflare Workers

Le site a quitté Vercel pour Cloudflare Workers le 21/09/2026. Le déploiement est fait par
GitHub Actions (`.github/workflows/deploy-cloudflare.yml`) à chaque push sur `main` :
`opennextjs-cloudflare build -c wrangler.next.jsonc`, publication des pages prérendues en assets
(`scripts/prerender-to-assets.mjs`), `wrangler deploy` du Worker Next.js
(`-c wrangler.next.jsonc`, qui reçoit `GITHUB_TOKEN` depuis `GH_CONTENT_TOKEN`) puis du
Worker d'entrée (`wrangler.jsonc`), puis vérifications en production
(pages en 200, sitemap complet, aucune page publique servie par le Worker) et envoi IndexNow.
L'en-tête du workflow détaille chaque étape.

**Jeton GitHub.** Un **Personal Access Token fine-grained**
([github.com/settings/personal-access-tokens](https://github.com/settings/personal-access-tokens)) :
Repository access → ce dépôt uniquement, Permissions → **Contents: Read and write**. Le même
jeton est utilisé à deux endroits :
- secret Actions `GH_CONTENT_TOKEN` (le build lit `settings.json` avec) ;
- secret du Worker `GITHUB_TOKEN` (la console `/admin` écrit avec).

**Secrets.**

| Où | Nom | Rôle |
|---|---|---|
| GitHub → Settings → Secrets → Actions | `CLOUDFLARE_API_TOKEN` | déploiement (modèle « Edit Cloudflare Workers ») |
| GitHub → Settings → Secrets → Actions | `GH_CONTENT_TOKEN` | jeton GitHub ci-dessus, pour le build |
| Worker (`npx wrangler secret put …`) | `GITHUB_TOKEN` | écritures de `/admin` dans le dépôt |
| Worker | `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` | connexion à `/admin` |
| Worker | `KV_BRIDGE_TOKEN` | accès à `/api/kv` (protocole Upstash sur la base D1) pour le robot réseaux sociaux |
| GitHub → Settings → Secrets → Actions | `KV_REST_API_URL`, `KV_REST_API_TOKEN` | robot réseaux sociaux : `https://www.saadconcours.space/api/kv` et la valeur de `KV_BRIDGE_TOKEN` |

En local, ces valeurs vont dans `.dev.vars` (ignoré par git).

**Base KV (D1).** Statistiques, abonnés, corbeille, journal, sessions et file des réseaux
sociaux sont dans la base D1 `saad-concours-kv`, liée au Worker d'entrée sous `KV_DB`
(`wrangler.jsonc`) depuis le 25/11/2026 — avant, Upstash Redis, dont le quota gratuit mensuel
(500 000 commandes) était épuisé. `lib/kvD1.js` parle le même Redis que l'ancien client (rien
n'a changé dans `lib/analytics.js` & co) et crée ses tables tout seul. Plan gratuit : 100 000
lignes écrites et 5 millions lues **par jour** (remise à zéro à minuit UTC) ; une visite écrit
~25 lignes. Les commandes d'une même requête partent en un seul lot D1 (le plan gratuit
plafonne à 50 requêtes D1 par invocation). Reprise des anciennes données Upstash :
`scripts/kv-to-d1.mjs` (fusion, relançable sans doublon). Lire une clé à la main :
`curl -H "Authorization: Bearer $KV_BRIDGE_TOKEN" -d '["SCARD","alerts:subscribers"]' https://www.saadconcours.space/api/kv`
(ou le tableau D1 du dashboard Cloudflare). Sans `GITHUB_TOKEN`, l'API se
rabat sur les fichiers du build et `/admin` ne peut pas écrire.

## Relation GitHub / Cloudflare

- **GitHub = source de vérité.** Le dépôt contient le code et les données (`public/data/*.json`, écrites par `/admin` via des commits, voir ci-dessus). Chaque commit sur `main`, y compris ceux de la console, déclenche un déploiement.
- **Cloudflare = hébergement.** Worker `saad-concours`, route `www.saadconcours.space/*` (`wrangler.jsonc`). Le domaine nu `saadconcours.space` répond par une redirection 301 vers `www`, servie par Cloudflare.
- **GitHub Actions** : `ci.yml` (lint, build, garde-fou AdSense sur chaque push), `deploy-cloudflare.yml` (ci-dessus) et `update-news.yml` (scraping almaster). Ce dernier n'a plus de cron depuis le 04/10/2026, puisque ses données ne sont plus affichées : il se lance à la main. L'envoi d'emails aux abonnés a été retiré du site (septembre 2026) : la liste s'exporte en CSV depuis la console vers une plateforme d'emailing externe.
- **GitHub Pages est désactivé.**

## La console d'administration (`/admin`, v7)

Refaite en septembre 2026, re-skinnée le 2026-10-10 sur les jetons du site public (plus de dégradés ni d'emoji). Écrans : tableau de bord, concours (liste, éditeur, couverture & qualité, import groupé), cours Licence, cours Bac, évaluations, blog, concours ouverts, boutique, studio social, studio PDF, abonnés, statistiques, monétisation, activité & corbeille, réglages. Recherche globale : `Ctrl K`.

**Comment elle écrit dans le dépôt.** Le Worker n'a que 10 ms de CPU : il ne parse plus jamais les gros fichiers. Le navigateur lit `public/data/*.json` sur le CDN de GitHub (adressé par hash de commit), applique la modification lui-même, envoie le résultat en blob, et `/api/admin/repo/commit` crée **un seul commit** pour tous les fichiers touchés (JSON + miroirs Markdown + images), refusé (409) si le fichier a changé entre-temps — la console recharge et réessaie. Voir `lib/githubGit.js` et `app/admin/_lib/repo.js`.

- Un concours `"statut": "brouillon"` n'apparaît nulle part sur le site (`getPublicConcours` dans `lib/store.js`).
- Supprimer met l'élément dans une corbeille (KV) restaurable depuis Activité › Corbeille.
- L'indicateur « Mise en ligne » de la barre du haut suit le workflow `deploy-cloudflare.yml` : une modification est visible sur le site à la fin du déploiement (3 à 5 min).
- Toute route `/api/admin/*` exige une session (middleware), sauf login/logout.
- **Studio PDF › Verset** : chaque PDF téléchargé (cours, concours, évaluation) s'ouvre sur un verset du Coran tiré au hasard parmi les thèmes cochés (patience, savoir, tristesse, joie, vie d'ici-bas), en arabe seul, avec la sourate et le numéro du verset. Actif par défaut. Le texte vient de l'édition Tanzil, jamais retapé (`app/_shared/quranVerses.js`) ; le navigateur le compose en Amiri Quran et l'insère en image dans le PDF, car jsPDF ne sait pas dessiner l'arabe (`app/_shared/pdfVerse.js`).

## Bannières partenaires (Monétisation)

Publicités vendues en direct à une école ou un centre, gérées dans **Console › Monétisation › Bannières partenaires**. Code : `app/_shared/partnerAds.js` (modèle, rendu, réservation d'espace), `app/_shared/chrome.js` (affichage), `app/layout.js` (configuration inscrite dans les pages).

- **Emplacements** : haut de page, bas de page, dans le contenu (fiche concours entre énoncé et corrigé, fin d'article de blog), colonnes gauche/droite (accueil, fiches concours, articles ; grands écrans seulement).
- **Par bannière** : visuel + visuel mobile (sinon un 970×120 tombe à ~45 px de haut sur téléphone), ou encart texte (titre, description, bouton, logo, couleurs) ; pages ciblées, appareils, part d'affichage (poids 1 à 5), dates, suivi UTM. L'éditeur montre un aperçu au rendu exact du site (ordinateur/mobile, clair/sombre) et signale un visuel hors format.
- **Réglages communs** : durée de rotation, texte et position de la mention « Sponsorisé ».
- **Mise en ligne** : la configuration publique (sans `contact` ni `note`) est inscrite dans chaque page au build. Une modification est donc visible au prochain déploiement (3 à 5 min), comme ses images. Aucun appel au Worker n'est nécessaire pour afficher une bannière.
- **Statistiques** : un affichage n'est compté que si la bannière a été vue (chargée, à moitié à l'écran, onglet au premier plan). Totaux et détail par jour (30 j) dans KV ; le bouton « rapport » de chaque carte copie un bilan à envoyer à l'annonceur.
- **Tester en local** : les enregistrements de la console restent en mémoire et le site local les relit (`getSettings`), mais une image envoyée depuis la console n'existe pas sur le disque : elle est remplacée à l'affichage par la bannière suivante, comme en production avant la fin d'un déploiement.
