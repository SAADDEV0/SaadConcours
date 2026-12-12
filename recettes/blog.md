<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> A. Blog : A1, A2, A3.
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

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
   **Guides de méthode (2026-12-12)** : les questions courtes sur la candidature et le concours ne
   font plus un article chacune. Candidature (calendrier, dossier, lettre de motivation, moyenne,
   autre ville, résultats, durée) → `quand_postuler_le_calendrier_des_concours_master_au_maroc` ;
   concours (déroulement, note éliminatoire, révisions, annales, erreurs, oral, échec) →
   `comment_se_deroule_le_concours_d_entree_en_master_economie_gestion_au_maroc` ; choix du master
   (classement des filières, familles, petites facultés) → `quel_master_economie_gestion_le_plus_demande_au_maroc`.
   Une nouvelle question de ce type devient une section du guide, jamais un article de 400 mots
   (15 articles de ce genre y ont été fusionnés : retirés de `blog.json`, 301 vers le guide).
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
  renvoyer vers `/concours?q=<Ville>`, la liste filtrée des sujets de la ville. Ajouter aussi, dans le
  bloc des images de partage (au-dessus des règles à motif), `/blog/<id>/opengraph-image /opengraph-image 301`
  et `/blog/<id>/opengraph-image/og /opengraph-image 301` (404/5xx Search Console, 2026-12-11).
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
