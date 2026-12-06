---
name: impact
description: Before changing a file, data file, page, section or BANQUE recipe of the SaadConcours site, show what it touches — which pages and admin screens use it, which other sections are affected, what data it reads, and which checks to run before committing. Use when the user asks "what does X affect / break", "si je change X…", "c'est utilisé où ?", "qu'est-ce qui dépend de…", before any refactor or code change outside a plain content recipe, or when you are unsure which part of the site an edit will reach.
---

# Impact (what a change touches)

Uses the living map's scanner (skill `carte-du-site`), so it always reflects the current code.

```bash
node .claude/skills/carte-du-site/scan.mjs --impact <target>
```

`<target>` can be:
- a file: `lib/boutique.js`, `app/_shared/chrome.js`, `public/data/droit.json` (a bare name like `boutique.js` also works);
- a public URL: `/droit`, `/concours/[id]`, `/boutique`;
- a section id: `concours`, `cours-fsjes`, `droit`, `bac`, `prepa`, `boutique`, `blog`, `admin`, `stats`, `infra`… (ids in `.claude/skills/carte-du-site/sections.json`);
- a BANQUE recipe code: `C1`, `K5`, `V4`…

It prints: the section and its recipes, the files that import the target, every page / admin
screen / API route that ends up using it, the data it reads, the other sections touched, and the
checks to run before committing (lint, `npm run check`, `npm run dates:contenu`, Worker rule…).

## When to use it
1. **Before** editing shared code (`app/_shared/*`, `lib/*`, `lib/store.js`, `app/layout.js`,
   `next.config.mjs`, scripts of the build) — anything not covered end to end by a BANQUE recipe.
2. When the user asks what a change will affect, or whether something is still used.
3. When planning a deletion (recipe S1): an empty "imported by" list + no route = safe to remove;
   otherwise list who still uses it.

## How to report
- Lead with one sentence: "Changing X affects N public pages in sections A, B, C."
- Then the risky part only: other sections touched, and the checks to run. Do not paste the
  whole output unless asked.
- If the target is content (a data JSON) handled by a BANQUE recipe, say which recipe and follow it
  — the recipe already contains the right checks.
- Run the listed checks after the change; report their real result.

## Limits (say so when relevant)
- The graph follows static `import` / `require` / `import()` and `"data/x.json"` strings, plus the
  getters imported from `lib/store.js`. Data read through other indirections, CSS class usage, or
  links between pages written as plain URLs are not followed — `grep` for those.
- Admin screens all share `app/admin/_lib/collections.js`, so most data files reach every screen;
  the output names the matching editor first.
