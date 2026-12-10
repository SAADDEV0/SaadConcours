---
name: carte-du-site
description: Living map of the SaadConcours website — its sections (concours, cours FSJES, droit, bac, prépa, boutique, blog, admin, stats, deploy…), which routes, data files, lib code, admin screens and BANQUE recipes each one owns, and how sections interact. Use when the user asks how the site/project works, where something lives, how two parts are connected, wants the roadmap / map / overview / architecture / "carte", says they are lost or confused in the project ("je suis perdu", "comment marche…", "où est…", "c'est quoi le lien entre…"), or after adding a section, route, data file or BANQUE recipe so the map stays current.
---

# Carte du site (living map)

The map has two layers:

| Layer | File | Who writes it |
|---|---|---|
| Hand-written meaning: sections, their role, links ("why A talks to B"), flows, rules | `.claude/skills/carte-du-site/sections.json` | you, when the project changes |
| Facts read from the repo on every run: routes, imports between files, data counts, BANQUE recipes and their commands, last commits, drift | `.claude/skills/carte-du-site/scan.mjs` | the script |

Outputs (regenerated, never edited by hand):
- `CARTE_DU_SITE.md` — readable map (sections table, interactions, flows, counts, details, drift).
- `CARTE_DU_SITE.html` — visual map: section graph, cards, flows, counts, drift, and a "Where is…?" search
  that finds a file, route, recipe code or typed command (e.g. « ajoute 10 concours »).

## Commands

```bash
node .claude/skills/carte-du-site/scan.mjs            # regenerate the map (.md + .html)
node .claude/skills/carte-du-site/scan.mjs --check    # drift only; exit 1 if the map no longer matches the code
node .claude/skills/carte-du-site/scan.mjs --impact <file|/route|section-id|recipe>   # see skill "impact"
node .claude/skills/carte-du-site/scan.mjs --point    # see skill "point"
```

## What to do

### "Show me the map / how does the site work / I'm lost"
1. Run the scan (no flag). It takes ~2 s.
2. If it reports drift, fix it first (below), then re-run.
3. Open `CARTE_DU_SITE.html` for the user with `SendUserFile` (`display: "render"`).
4. In the reply, give a **short** orientation, not the whole map: the 4 spaces of the site
   (Bac · Prépa · Licence · Master) → the sections behind them → the 3–4 flows that tie them
   together (publishing, admin save, selling a cahier, stats). Point to the HTML for the rest.

### "Where is X?" / "How is A connected to B?"
- Answer from `CARTE_DU_SITE.md` (regenerate first if it is older than today or the user just changed
  structure). For a precise file-level answer use `--impact` (skill `impact`).
- Always name the BANQUE recipe that handles that kind of change, with the command the user would type
  (the map lists them per section) — the user drives the project through those commands.

### Keeping the map alive (drift)
Drift = something in the code the map does not explain. The scan lists it with the fix:

| Drift kind | Fix in `sections.json` |
|---|---|
| `route` | add the URL pattern to `routes` / `admin` / `api` of the right section |
| `file` / `data` | add the path or a pattern (`*` one segment, `**` anything) to `files` / `data` |
| `recipe` (new in BANQUE) | add the code to `recipes` of its section |
| `recipe` (missing in BANQUE) | remove the code (recipe was renamed or deleted) |
| `stale` | the pattern matches nothing any more: delete or update it |
| `link` | `links[].to` must be an existing section id |

A **new section of the site** (new space, new tool, new data file — recipe X1) = a new object in
`sections` with `id, name, espace, role, routes, data, files, admin, api, recipes, links, rules`
(copy a neighbour). Add a `links` entry for every real interaction, with a one-line `why`
a non-developer understands. Add or update a `flows` entry if it creates a new pipeline.

Run `--check` after any task that added a route, a data file, a `lib/` or `scripts/` file, or a
BANQUE recipe (BANQUE §1.5 asks for it). Regenerate and include `CARTE_DU_SITE.md` and
`CARTE_DU_SITE.html` in the commit when structure changed — only then; content-only recipes
(adding concours, courses, articles) do not need a new map.

## Rules
- `BANQUE_PROMPTS.md` (sommaire + §1) and `recettes/*.md` stay the authority for *how* to do a content task; the map only says *where*
  and *what it touches*. Never copy recipe steps into `sections.json`.
- Keep `role`, `why` and `rules` short, plain English, for the site owner (not for a developer).
- Never edit `CARTE_DU_SITE.md` / `.html` by hand: edit `sections.json` and re-run.
