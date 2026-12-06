---
name: point
description: Daily status of the SaadConcours project — uncommitted work grouped by site section, what changed in the last 7 days per section, sections untouched for a month, backlogs (concours left.md, courses titles left.md), content counts and their change since the last map, and the next commands to type from BANQUE_PROMPTS.md. Use when the user asks "où j'en suis", "on en est où", "what's the status", "what did we do this week", "what should I do next", "fais le point", "récap", or comes back after a break and seems lost.
---

# Point (where am I, what next)

```bash
node .claude/skills/carte-du-site/scan.mjs --point
```

The output groups everything by section of the living map (skill `carte-du-site`):
1. **Uncommitted work** by section — unfinished tasks, or files left by another session.
2. **Last 7 days** by section — what moved, with the latest commit message.
3. **Untouched for 30+ days** — sections drifting out of focus.
4. **Backlogs** — `concours left.md` (recipe C1) and `courses titles left.md` (K1 / K5).
5. **Content now** — counts, with the delta since the last time the map was regenerated.
6. Map drift warning, if any.

## How to answer
Keep it to one screen, in this order:

1. **In progress** — uncommitted work by section, in plain words ("the blog has 2 modified
   articles not committed"). If files look like they belong to another running session, say so and
   do not touch them.
2. **This week** — 3–6 bullets, one per active section, from the commit messages.
3. **Numbers** — the few counts that moved.
4. **Next** — 3 to 5 suggestions written **as the exact BANQUE command the user would type**
   (e.g. « ajoute 10 concours », « ajoute le cours de droit <module> », « état des lieux »),
   picked from: backlogs, quiet sections, content with gaps (concours without corrigé = total −
   "dont avec corrigé" → « ajoute les corrigés manquants »), and any drift (→ « mets à jour la carte »).
   Check the recipe exists in `BANQUE_PROMPTS.md` §0 before suggesting it.

Do not start any of the suggested tasks: the user picks. For a full content audit the user wants
recipe M1 (« état des lieux »), which goes deeper than this skill.

After answering, if the map has drift or is older than the latest structural commit, regenerate it
(`scan.mjs` with no flag) so the next `point` compares against fresh counts.
