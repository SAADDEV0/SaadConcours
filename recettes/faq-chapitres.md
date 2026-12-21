<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> K6. « Questions fréquentes » sous les chapitres (Licence, Droit, Bac, Prépa) : `public/data/faq.json`.
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

### K6 — FAQ d'un chapitre (`ajoute la FAQ du chapitre X` · `FAQ des 10 chapitres les plus visités` · `mets ce commentaire dans la FAQ`)

**Pourquoi** (décision du 2026-12-21) : une section « Questions fréquentes » rédigée sous un chapitre
ajoute du texte utile et propre à la page (critère AdSense « low value content », §1.6), dans les
mots des étudiants (requêtes longues « pourquoi… », « quelle différence entre… »). Pas de balisage
`FAQPage` (§1.7) : c'est une section visible normale, rendue au build.

**Où** :
- Données : `public/data/faq.json`, un tableau d'entrées ; l'ordre du tableau = l'ordre d'affichage.
- Rendu : `app/_shared/FaqChapitre.js`, placé sous les onglets (avant « Ce chapitre t'a aidé ? ») des
  chapitres Licence, Droit, Bac et Prépa. Lu au build (`getAllFaq`, `lib/store.js`) : aucun appel au Worker.
- Console : bouton « Ajouter à la FAQ » sur un commentaire **publié et répondu** dans
  `/admin/commentaires` (chapitres seulement) ; un commit = un déploiement.

**Schéma d'une entrée**
```json
{
  "id": "cg1-bilan-3",
  "path": "/cours/comptagen1_cours/le-patrimoine-et-le-bilan",
  "q": "Où classer un véhicule acheté à crédit ?",
  "a": "Markdown (KaTeX accepté, tableaux, liens internes)…",
  "lang": "fr",
  "source": "redaction",
  "at": "2026-12-21"
}
```
- `path` = l'adresse exacte de la page du chapitre, sans `/` final (même clé que les commentaires).
  Si un chapitre change de titre, son slug change : déplacer ses entrées vers la nouvelle adresse.
- `lang` : `ar` pour les chapitres en arabe (la section passe en RTL), sinon `fr`.
- `source` : `redaction` (écrit par la recette) ou `commentaire` (+ `commentId`, id du commentaire D1 ;
  `id` = `com-<commentId>`, pour que la console affiche « Dans la FAQ »).

**Choisir les chapitres** (sans précision : les 10 plus visités) : `/admin/statistiques` › Pages,
30 jours, ou dans la console du navigateur sur `/admin` :
`fetch('/api/admin/metrics?days=30').then(r=>r.json()).then(d=>d.topPaths)` et garder les adresses de
chapitres (`/cours/<id>/<slug>`, `/droit/<id>/<slug>`, `/bac/<niveau>/<matière>/<slug>`,
`/prepa/<option>/<id>/<slug>`). Sauter un chapitre qui a déjà sa FAQ.

**Rédiger** (5 questions par chapitre, 50 à 120 mots par réponse) :
1. Lire le chapitre (titres `##` et « ⚠️ Les pièges à éviter ») pour ne **pas répéter** le cours : la
   FAQ répond aux questions qu'un étudiant se pose **en plus** (confusions classiques, « pourquoi »,
   « comment réussir la question X à l'examen », lien avec un autre module, notion vue ailleurs).
2. Formulation : la question telle que l'étudiant la taperait (« Le capital social, c'est l'argent
   que possède l'entreprise ? ») ; la réponse tranche dès la première phrase (Oui / Non / La
   différence est…), puis explique, avec un **exemple chiffré ou marocain** quand c'est possible.
3. Règles §1.3 : contexte marocain (CGNC/PCGE et numéros de comptes vérifiés dans
   `lib/planComptable.js`, Constitution 2011 et numéros d'articles exacts, HCP, BAM), jamais de chiffre
   inventé (un chiffre d'actualité : celui du cours, avec sa source), pas de `$` pour une monnaie,
   tutoiement, rien sur l'IA. Arabe pour les chapitres en arabe.
4. Liens internes seulement vers des pages qui existent (module `/cours/<id>`, `/plan-comptable`).
5. Écrire les entrées dans un `.mjs` du scratchpad, puis l'ajouter à `faq.json` par un script Node
   (§1.2) : ids uniques, `JSON.stringify(data, null, 2) + "\n"`.

**Mettre un commentaire dans la FAQ** : de préférence par la console (bouton). À la main : reformuler
le commentaire en vraie question, reprendre la réponse sans formules de politesse ni emoji, sans
prénom, `source: "commentaire"` + `commentId`.

**Contrôles et fin** : `node -e "require('./public/data/faq.json')"`, puis `npm run build` et ouvrir
un chapitre touché (la section « Questions fréquentes » est dans le HTML de
`.next/server/app/…/<slug>.html`). Pas de `npm run dates:contenu` (le contenu du chapitre ne change
pas). Commit `-- public/data/faq.json` (§1.5), message « FAQ : 10 chapitres les plus visités (…) ».
