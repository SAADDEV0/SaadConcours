<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> E. Évaluations (QCM et exercices corrigés) : E1, E2, E3.
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

## E. ÉVALUATIONS (QCM et exercices corrigés — `/evaluation`)

> **Section relancée le 2026-12-12** à la demande de Saad (`QCM_LANCE = true`), avec la première série
> d'exercices corrigés (recette E3). Historique : **cachée du 2026-10-28 au 2026-12-12** (`QCM_LANCE = false`, `lib/contenusPublies.mjs`) : ni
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

### E3 — Ajouter une série d'exercices corrigés (`ajoute des exercices corrigés de <module>`)
Séries en ligne ou prêtes : `comptagen1_exercices` (12), `micro_exercices` (Microéconomie S1, 20 exercices expliqués, 2026-12-27),
`analysefin_exercices` (S4), `mathfin_exercices` (S2), `comptagen2_exercices` (S2) : 20 chacune, 2026-12-27 ; `macro1_exercices` (Macroéconomie S1, 20, 2027-01-01).
**Format demandé par Saad le 2026-12-27** (à suivre pour toute nouvelle série, tous les chapitres couverts) : dans le corrigé, chaque
question donne dans l'ordre `**1) Titre**`, `*Chapitre nécessaire : [6. Titre](/cours/<id>/<chapitre>)*`, `**La logique :** pourquoi
on fait ce calcul`, puis la réponse. Le tableau de l'intro a une colonne Chapitre.
**SEO** : `theme` est le h2 de l'exercice (« Exercice 7 : Cession d'immobilisation… ») : y écrire la notion comme un étudiant la
cherche, sans abréviation seule ; le nom du cas (`titre`) s'affiche dessous. `publishedAt` / `updatedAt` datent la page dans le sitemap.
**Générateur** : `scripts/banque-licence.mjs` ajoute de lui-même toute série publiée à l'examen blanc du module
(`/cours/examen-blanc?m=<slug>`), sous le chapitre du lien `revoir` : y mettre le **dernier** chapitre nécessaire. Pas de lien
`#exercice-N` dans un énoncé ou un corrigé (il ne marcherait pas dans le générateur).
**Pages d'examen blanc ouvertes à Google depuis le 2027-01-01** : `/cours`, `/droit` et `/prepa/ect` + `/examen-blanc` (guides dans
`lib/guidesHubs.js`, liste des modules dans `app/_shared/ExamenModules.js`). Une option de prépa n'est indexée qu'à partir de
`PREPA_EXAMEN_MIN` cours publiés (`lib/prepa.js`) : l'ECS s'ouvrira seule au 3e cours.
Première série : `comptagen1_exercices` (Comptabilité générale S1, 12 exercices, 2026-12-12), pour la requête
« comptabilité générale s1 exercices corrigés » où le site n'apparaissait pas. Même fichier `quiz.json`, avec
`type: "exercices"` : la page (`app/evaluation/[id]/page.js`, `SerieExercices`) est statique, énoncé visible,
corrigé replié dans un `<details>` sous chaque exercice (dans le HTML, donc indexé). Pas de score, pas d'appli
(`build-app-data.mjs` ne prend que les QCM).
```json
{
  "id": "<module_court>_exercices",
  "type": "exercices",
  "module": "Comptabilité générale 1",
  "cours": "comptagen1_cours",
  "title": "Comptabilité générale S1 : 12 exercices corrigés",
  "seoTitle": "(facultatif, ≤ 65 caractères)",
  "description": "≤ 155 caractères, dit ce que couvrent les exercices",
  "publishedAt": "AAAA-MM-JJ",
  "available": true,
  "intro": "Markdown : à quoi sert la série + tableau des exercices lié aux ancres #exercice-N",
  "exercices": [
    { "titre": "…", "theme": "…", "niveau": 1, "revoir": { "label": "…", "href": "/cours/<id>/<chapitre>" },
      "enonce": "Markdown (données + **Travail à faire**)", "corrige": "Markdown pas à pas" }
  ],
  "conclusion": "Markdown : erreurs fréquentes, ## En résumé, ## FAQ"
}
```
1. **Exercices écrits pour la page** : jamais repris ni adaptés d'un cahier payant (le cahier reste propre à
   l'acheteur, consigne de Saad du 2026-12-12), ni des exercices et exemples du cours (comparer noms d'entreprises
   et chiffres avec `lib/fsjesContenu/<module>.js`, `cours.json` et `docs/cahier-*/contenu/`). Recouvrement en
   5-grammes avec le cours et le cahier : moins de 10 % (12 déc. : 6,3 % et 4,9 %, noms de comptes seulement).
2. Un ou deux exercices par chapitre du programme, entreprises fictives marocaines, chiffres en DH, comptes et
   conventions **du cours** du module (ex. comptabilité : 71275, 61317, 63115, TVA 10 % sur commissions).
3. Chaque calcul refait avec Node, chaque écriture équilibrée ; `niveau` 1 à 3 (★ à ★★★).
4. Liens : `revoir` vers le chapitre du cours, une seule mention discrète du cahier en fin de `conclusion`.
   `cours` = id du module dans `cours.json` : la page du module et l'onglet Exercices de chaque chapitre lient alors
   la série d'eux-mêmes (`serieDuCours`, `exercicesDuChapitre`, 27/12/2026). Ajouter la série à `public/llms.txt`.
5. Contrôles : `npm run check` ; sur `next dev`, `.katex-error` = 0 et aucun `$` brut sur la page.

