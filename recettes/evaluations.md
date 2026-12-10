<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> E. Évaluations (QCM) : E1, E2.
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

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
