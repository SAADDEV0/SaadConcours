#!/usr/bin/env node
// Living map of the SaadConcours site.
//
//   node .claude/skills/carte-du-site/scan.mjs            regenerate CARTE_DU_SITE.md + CARTE_DU_SITE.html
//   node .claude/skills/carte-du-site/scan.mjs --check    drift only (exit 1 if the map is out of date)
//   node .claude/skills/carte-du-site/scan.mjs --impact <file | /route | section | recipe>
//   node .claude/skills/carte-du-site/scan.mjs --point    where am I: uncommitted work, recent work, backlog, counts
//
// The hand-written layer is sections.json (next to this file). Everything else
// is read from the repository each run, so the map cannot silently go stale:
// anything the code has that sections.json does not claim is reported as drift.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..", "..");
const CONFIG = JSON.parse(fs.readFileSync(path.join(HERE, "sections.json"), "utf8"));
const SNAPSHOT = path.join(HERE, "carte.json");
const OUT_MD = path.join(ROOT, "CARTE_DU_SITE.md");
const OUT_HTML = path.join(ROOT, "CARTE_DU_SITE.html");

const args = process.argv.slice(2);
const mode = args.includes("--check") ? "check" : args.includes("--impact") ? "impact" : args.includes("--point") ? "point" : "build";
const impactTarget = mode === "impact" ? args[args.indexOf("--impact") + 1] : null;

// ---------------------------------------------------------------- helpers
const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));
const read = (rel) => { try { return fs.readFileSync(path.join(ROOT, rel), "utf8"); } catch { return ""; } };
const uniq = (a) => [...new Set(a)];
const today = new Date().toISOString().slice(0, 10);

function globRe(p) {
  const s = p.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*\*/g, "\u0000").replace(/\*/g, "[^/]*").replace(/\u0000/g, ".*");
  return new RegExp("^" + s + "$");
}
// Specificity: an exact path beats a pattern; a longer literal prefix beats a shorter one.
const specificity = (p) => (p.includes("*") ? p.indexOf("*") : 10000 + p.length);

// ---------------------------------------------------------------- files
const tracked = git("ls-files", "-z").split("\0").filter(Boolean);
const untracked = git("ls-files", "-z", "--others", "--exclude-standard").split("\0").filter(Boolean);
const ALL = uniq([...tracked, ...untracked]).filter((f) => exists(f) || tracked.includes(f));

const CODE_RE = /^(app|lib|scripts|worker)\/.+\.(js|mjs|jsx|ts|css|py|sh|json)$|^middleware\.js$|^\.github\/workflows\/.+\.yml$|^(next\.config\.mjs|open-next\.config\.ts|wrangler(\.next)?\.jsonc|package\.json|eslint\.config\.mjs|jsconfig\.json)$/;
const DATA_RE = /^public\/data\/[^/]+\.json$/;
const codeFiles = ALL.filter((f) => CODE_RE.test(f) && !f.includes("/node_modules/"));

// ---------------------------------------------------------------- section claims
const SECTIONS = CONFIG.sections;
const SHARED = new Set(CONFIG.shared || []);
const claimers = [];
for (const s of SECTIONS) for (const p of [...(s.files || []), ...(s.data || [])]) claimers.push({ s: s.id, p, re: globRe(p), sp: specificity(p), hits: 0 });
const ownerCache = new Map();
function ownerOf(file) {
  if (ownerCache.has(file)) return ownerCache.get(file);
  let best = null;
  for (const c of claimers) if (c.re.test(file) && (!best || c.sp > best.sp)) best = c;
  if (best) best.hits++;
  let id = best ? best.s : null;
  // A page/route file nobody claims belongs to the section that claims its URL.
  if (!id) { const r = routeOf(file); if (r) id = routeOwner(r); }
  ownerCache.set(file, id);
  return id;
}

// ---------------------------------------------------------------- routes
function routeOf(file) {
  const m = file.match(/^app\/(.*?)(?:\/)?(page|route)\.(js|jsx|ts)$/);
  if (!m) return null;
  const segs = m[1].split("/").filter((x) => x && !/^\(.*\)$/.test(x));
  return { route: "/" + segs.join("/"), kind: m[2] === "route" ? "api" : segs[0] === "admin" ? "admin" : "page", file };
}
const ROUTES = ALL.map(routeOf).filter(Boolean).sort((a, b) => a.route.localeCompare(b.route));
function routeOwner(r) {
  const field = r.kind === "api" ? "api" : r.kind === "admin" ? "admin" : "routes";
  let best = null;
  for (const s of SECTIONS) for (const p of s[field] || []) {
    if (globRe(p).test(r.route) || (p.endsWith("/**") && r.route === p.slice(0, -3))) {
      const sp = specificity(p);
      if (!best || sp > best.sp) best = { s: s.id, sp };
    }
  }
  return best ? best.s : null;
}
for (const r of ROUTES) r.section = routeOwner(r);
for (const f of ALL) ownerOf(f);

// ---------------------------------------------------------------- import graph
const DATA_FILES = ALL.filter((f) => DATA_RE.test(f));
const dataByName = Object.fromEntries(DATA_FILES.map((f) => [path.posix.basename(f, ".json"), f]));
const STORE_KEYWORDS = [["Boutique", "boutique"], ["Corrige", "concours"], ["Concours", "concours"], ["Droit", "droit"], ["Prepa", "prepa"], ["Bac", "bac"], ["Quiz", "quiz"], ["News", "news"], ["Blog", "blog"], ["Settings", "settings"], ["Cours", "cours"]];
const RESOLVE_EXT = ["", ".js", ".mjs", ".jsx", ".ts", ".json", "/index.js", "/index.mjs"];
const allSet = new Set(ALL);
function resolveImport(from, spec) {
  let base;
  if (spec.startsWith("@/")) base = spec.slice(2);
  else if (spec.startsWith(".")) base = path.posix.normalize(path.posix.join(path.posix.dirname(from), spec));
  else return null;
  for (const e of RESOLVE_EXT) if (allSet.has(base + e)) return base + e;
  return null;
}
const IMPORT_RE = /(?:import|export)\s+(?:([\s\S]*?)\s+from\s+)?["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)|require\(\s*["']([^"']+)["']\s*\)/g;
const DATA_STR_RE = /["'`](?:[^"'`\n]*\/)?data\/([a-z]+)\.json["'`]/g;
const deps = new Map(); // file -> Set(file)
for (const f of codeFiles.filter((f) => /\.(js|mjs|jsx|ts)$/.test(f))) {
  const src = read(f);
  const out = new Set();
  let m;
  IMPORT_RE.lastIndex = 0;
  while ((m = IMPORT_RE.exec(src))) {
    const spec = m[2] || m[3] || m[4];
    const r = resolveImport(f, spec);
    if (!r) continue;
    if (r === "lib/store.js" && m[1]) {
      // lib/store.js reads every data file: follow the getters actually imported instead.
      for (const name of m[1].replace(/[{}]/g, "").split(",").map((x) => x.trim().split(/\s+as\s+/)[0])) {
        const k = STORE_KEYWORDS.find(([w]) => name.includes(w));
        if (k && dataByName[k[1]]) out.add(dataByName[k[1]]);
      }
    }
    out.add(r);
  }
  if (f !== "lib/store.js") {
    DATA_STR_RE.lastIndex = 0;
    while ((m = DATA_STR_RE.exec(src))) if (dataByName[m[1]]) out.add(dataByName[m[1]]);
  }
  out.delete(f);
  deps.set(f, out);
}
const rdeps = new Map();
for (const [f, ds] of deps) for (const d of ds) { if (!rdeps.has(d)) rdeps.set(d, new Set()); rdeps.get(d).add(f); }

function closure(start, graph, stopAt = () => false) {
  const seen = new Set();
  const stack = [start];
  while (stack.length) {
    const x = stack.pop();
    for (const y of graph.get(x) || []) if (!seen.has(y)) { seen.add(y); if (!stopAt(y)) stack.push(y); }
  }
  seen.delete(start);
  return seen;
}

// Section-to-section edges from code: A imports B's file.
const codeEdges = new Map();
for (const [f, ds] of deps) {
  const a = ownerOf(f);
  for (const d of ds) {
    const b = ownerOf(d);
    if (!a || !b || a === b) continue;
    const k = a + "→" + b;
    codeEdges.set(k, (codeEdges.get(k) || 0) + 1);
  }
}

// ---------------------------------------------------------------- BANQUE recipes
// BANQUE_PROMPTS.md holds the sommaire + common rules; the recipes live in recettes/*.md.
const banque = [
  read("BANQUE_PROMPTS.md"),
  ...fs.readdirSync(path.join(ROOT, "recettes")).filter((f) => f.endsWith(".md")).sort().map((f) => read("recettes/" + f)),
].join("\n");
const RECIPES = {};
for (const m of banque.matchAll(/^###\s+([A-Z]\d+)\s+[—-]\s+(.+)$/gm)) RECIPES[m[1]] = { code: m[1], title: m[2].trim(), removed: /supprimé/i.test(m[2]), commands: [] };
for (const m of banque.matchAll(/^\|\s*(.+?)\s*\|\s*\[([A-Z]\d+)\]\([^)#]*#[^)]*\)\s*\|$/gm)) {
  if (!RECIPES[m[2]]) continue;
  RECIPES[m[2]].commands.push(...[...m[1].matchAll(/`([^`]+)`/g)].map((x) => x[1]));
}

// ---------------------------------------------------------------- content counts
function loadJson(rel) { try { return JSON.parse(read(rel)); } catch { return null; } }
function counts() {
  const c = {};
  for (const f of DATA_FILES) {
    const d = loadJson(f);
    c[f] = Array.isArray(d) ? d.length : d && typeof d === "object" ? Object.keys(d).length : 0;
  }
  const conc = loadJson("public/data/concours.json") || [];
  const pub = conc.filter((x) => x.statut !== "brouillon");
  const niv = {};
  for (const x of pub) niv[x.niveau || "master"] = (niv[x.niveau || "master"] || 0) + 1;
  const cours = loadJson("public/data/cours.json") || [];
  const droit = loadJson("public/data/droit.json") || [];
  const bout = loadJson("public/data/boutique.json") || [];
  const blog = loadJson("public/data/blog.json") || [];
  return {
    files: c,
    highlights: {
      "Concours publiés": pub.length,
      "  dont avec corrigé": pub.filter((x) => (x.corrige_md || "").trim()).length,
      "  brouillons": conc.length - pub.length,
      ...Object.fromEntries(Object.entries(niv).sort().map(([k, v]) => ["  niveau " + k, v])),
      "Cours FSJES disponibles": cours.filter((x) => x.available).length,
      "Cours Droit disponibles": droit.filter((x) => x.available).length,
      "Cahiers en boutique (visibles)": bout.filter((x) => x && x.available && x.titre).length,
      "Articles de blog": blog.length,
      "Fichiers lib/bacContenu": ALL.filter((f) => /^lib\/bacContenu\/.+\.js$/.test(f) && !f.endsWith("index.js")).length,
    },
  };
}
const COUNTS = counts();
function sectionDataCount(s) {
  return (s.data || []).filter((p) => DATA_RE.test(p) && Array.isArray(loadJson(p))).reduce((n, p) => n + (COUNTS.files[p] || 0), 0);
}

// ---------------------------------------------------------------- recent activity
function activity(days) {
  const per = {};
  let log = "";
  try { log = git("log", `--since=${days}.days`, "--name-only", "--format=@@%cs|%h|%s"); } catch { /* shallow or no git */ }
  let cur = null;
  for (const line of log.split("\n")) {
    if (line.startsWith("@@")) { const [d, h, ...s] = line.slice(2).split("|"); cur = { d, h, s: s.join("|"), secs: new Set() }; continue; }
    if (!line.trim() || !cur) continue;
    const sec = ownerOf(line.trim()) || "(deleted or unmapped files)";
    if (!cur.secs.has(sec)) {
      cur.secs.add(sec);
      per[sec] ||= { last: cur.d, commits: [] };
      if (per[sec].commits.length < 5) per[sec].commits.push(`${cur.d} ${cur.h} ${cur.s}`);
      per[sec].n = (per[sec].n || 0) + 1;
    }
  }
  return per;
}

// ---------------------------------------------------------------- drift
function drift() {
  const d = [];
  for (const r of ROUTES) if (!r.section) d.push({ kind: "route", what: `${r.kind} ${r.route}`, fix: `add it to "${r.kind === "api" ? "api" : r.kind === "admin" ? "admin" : "routes"}" of a section` });
  for (const f of codeFiles) if (!ownerOf(f)) d.push({ kind: "file", what: f, fix: "add it (or a pattern) to \"files\" of a section" });
  for (const f of DATA_FILES) if (!ownerOf(f)) d.push({ kind: "data", what: f, fix: "add it to \"data\" of a section" });
  const used = new Set(SECTIONS.flatMap((s) => s.recipes || []));
  for (const s of SECTIONS) for (const r of s.recipes || []) if (!RECIPES[r]) d.push({ kind: "recipe", what: `${s.id} → ${r}`, fix: "this recipe code no longer exists in BANQUE_PROMPTS.md / recettes/" });
  for (const r of Object.values(RECIPES)) if (!r.removed && !used.has(r.code)) d.push({ kind: "recipe", what: `${r.code} — ${r.title}`, fix: "new BANQUE recipe: attach it to a section" });
  for (const c of claimers) if (c.hits === 0 && !/^public\/bac\//.test(c.p)) d.push({ kind: "stale", what: `${c.s}: ${c.p}`, fix: "pattern matches no file any more: remove or update it" });
  const ids = new Set(SECTIONS.map((s) => s.id));
  for (const s of SECTIONS) for (const l of s.links || []) if (!ids.has(l.to)) d.push({ kind: "link", what: `${s.id} → ${l.to}`, fix: "unknown section id" });
  return d;
}

// ---------------------------------------------------------------- model
function model() {
  const act = activity(30);
  const sections = SECTIONS.map((s) => {
    const files = ALL.filter((f) => ownerOf(f) === s.id);
    const routes = ROUTES.filter((r) => r.section === s.id);
    const usesCode = [...codeEdges].filter(([k]) => k.startsWith(s.id + "→")).map(([k, n]) => ({ to: k.split("→")[1], n }));
    const usedByCode = [...codeEdges].filter(([k]) => k.endsWith("→" + s.id)).map(([k, n]) => ({ from: k.split("→")[0], n }));
    return {
      ...s,
      fileCount: files.length,
      codeFiles: files.filter((f) => CODE_RE.test(f)),
      dataFiles: files.filter((f) => DATA_RE.test(f) || /^lib\/.+\.json$/.test(f)).map((f) => ({ f, n: COUNTS.files[f] })),
      otherFiles: files.filter((f) => !CODE_RE.test(f) && !DATA_RE.test(f)).length,
      pages: routes.filter((r) => r.kind === "page").map((r) => r.route),
      adminPages: routes.filter((r) => r.kind === "admin").map((r) => r.route),
      apiRoutes: routes.filter((r) => r.kind === "api").map((r) => r.route),
      entries: sectionDataCount(s),
      recipesFull: (s.recipes || []).map((c) => RECIPES[c] || { code: c, title: "(missing)", commands: [] }),
      usesCode, usedByCode,
      activity: act[s.id] || null,
    };
  });
  return { shared: [...SHARED], generated: today, root: path.basename(ROOT), sections, flows: CONFIG.flows, counts: COUNTS, drift: drift(), recipes: RECIPES, unmappedActivity: act["(deleted or unmapped files)"] || null };
}

// ---------------------------------------------------------------- markdown
function toMarkdown(M) {
  const L = [];
  const name = (id) => (SECTIONS.find((s) => s.id === id) || { name: id }).name;
  L.push("# Carte du site — SaadConcours", "");
  L.push(`> Generated ${M.generated} by \`.claude/skills/carte-du-site/scan.mjs\` — **do not edit by hand**.`);
  L.push("> To change the map: edit `.claude/skills/carte-du-site/sections.json`, then run the scan (skill `carte-du-site`).");
  L.push("> Visual version: `CARTE_DU_SITE.html`. Recipes: `BANQUE_PROMPTS.md` (sommaire) + `recettes/*.md`.", "");
  L.push(`**${M.sections.length} sections · ${ROUTES.filter((r) => r.kind === "page").length} public page routes · ${ROUTES.filter((r) => r.kind === "admin").length} admin screens · ${ROUTES.filter((r) => r.kind === "api").length} API routes · drift: ${M.drift.length}**`, "");
  L.push("## 1. Sections at a glance", "");
  L.push("| Section | Space | Public routes | Data (entries) | Admin | Recipes | Last change |", "|---|---|---|---|---|---|---|");
  for (const s of M.sections) {
    L.push(`| **[${s.name}](#${s.id})** | ${s.espace} | ${s.pages.length ? s.pages.slice(0, 2).join(", ") + (s.pages.length > 2 ? ` +${s.pages.length - 2}` : "") : "—"} | ${s.entries || "—"} | ${s.adminPages.length ? s.adminPages[0] : "—"} | ${(s.recipes || []).join(" ") || "—"} | ${s.activity ? s.activity.last : "> 30 d"} |`);
  }
  L.push("", "## 2. How sections interact", "");
  L.push("Declared links (why) come from `sections.json`; code links are counted imports between section files.", "");
  for (const s of M.sections) {
    const decl = (s.links || []).map((l) => `→ **${name(l.to)}**: ${l.why}`);
    const code = s.usesCode.filter((e) => !SHARED.has(e.to) && !(s.links || []).some((l) => l.to === e.to)).map((e) => `→ ${name(e.to)} _(code only, ${e.n} import${e.n > 1 ? "s" : ""})_`);
    const sh = s.usesCode.filter((e) => SHARED.has(e.to));
    if (sh.length) code.push(`uses the shared shell: ${sh.map((e) => `${name(e.to)} (${e.n})`).join(", ")}`);
    if (decl.length || code.length) { L.push(`- **${s.name}**`); for (const x of [...decl, ...code]) L.push(`  - ${x}`); }
  }
  L.push("", "## 3. Flows (pipelines across sections)", "");
  for (const f of M.flows) L.push(`- **${f.name}**: ${f.steps.join(" → ")}`);
  L.push("", "## 4. Content counts", "", "| Measure | Value |", "|---|---|");
  for (const [k, v] of Object.entries(M.counts.highlights)) L.push(`| ${k.replace(/^ +/, "↳ ")} | ${v} |`);
  L.push("", "## 5. Sections in detail", "");
  for (const s of M.sections) {
    L.push(`### ${s.name}`, `<a id="${s.id}"></a>`, "", s.role, "");
    if (s.pages.length) L.push(`- **Public pages**: ${s.pages.map((r) => "`" + r + "`").join(" ")}`);
    if (s.adminPages.length) L.push(`- **Admin**: ${s.adminPages.map((r) => "`" + r + "`").join(" ")}`);
    if (s.apiRoutes.length) L.push(`- **API**: ${s.apiRoutes.map((r) => "`" + r + "`").join(" ")}`);
    if (s.dataFiles.length) L.push(`- **Data**: ${s.dataFiles.slice(0, 8).map((d) => "`" + d.f + "`" + (d.n != null ? ` (${d.n})` : "")).join(", ")}${s.dataFiles.length > 8 ? ` +${s.dataFiles.length - 8} files` : ""}${s.otherFiles ? ` · ${s.otherFiles} assets (images, mirrors…)` : ""}`);
    const key = s.codeFiles.filter((f) => !/\/(page|route)\.js$/.test(f));
    if (key.length) L.push(`- **Code** (${s.codeFiles.length} files): ${key.slice(0, 12).map((f) => "`" + f + "`").join(", ")}${key.length > 12 ? ` +${key.length - 12}` : ""}`);
    if (s.recipesFull.length) L.push(`- **Recipes**: ${s.recipesFull.map((r) => `${r.code} ${r.title}`).join(" · ")}`);
    const cmds = uniq(s.recipesFull.flatMap((r) => r.commands)).slice(0, 6);
    if (cmds.length) L.push(`- **What you type**: ${cmds.map((c) => "`" + c + "`").join(" · ")}`);
    if (s.backlog) L.push(`- **Backlog**: \`${s.backlog}\``);
    if (s.external) L.push(`- **Outside the repo**: ${s.external.join(" · ")}`);
    if (s.usedByCode.length) L.push(`- **Used by**: ${s.usedByCode.map((e) => `${name(e.from)} (${e.n})`).join(", ")}`);
    for (const r of s.rules || []) L.push(`- ⚠️ ${r}`);
    if (s.activity) L.push(`- **Last 30 days**: ${s.activity.n} commit(s), last ${s.activity.last} — ${s.activity.commits[0].slice(11)}`);
    L.push("");
  }
  L.push("## 6. Drift (code the map does not cover yet)", "");
  if (!M.drift.length) L.push("None — the map covers the whole repository. ✅");
  else { L.push("| Kind | What | Fix |", "|---|---|---|"); for (const d of M.drift) L.push(`| ${d.kind} | \`${d.what}\` | ${d.fix} |`); }
  L.push("");
  return L.join("\n");
}

// ---------------------------------------------------------------- html
function toHtml(M) {
  const data = JSON.stringify(M).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Carte du site — SaadConcours</title>
<style>
:root{color-scheme:light;--bg:#ffffff;--card:#ffffff;--ink:#1d1b3a;--mute:#6b6a85;--line:#e6e6ee;--brand:#4338ca;--brand2:#f1f2ff;--warn:#b45309}
*{box-sizing:border-box}body{margin:0;font:14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:var(--bg);color:var(--ink)}
header{padding:18px 24px;border-bottom:1px solid var(--line);display:flex;gap:16px;align-items:center;flex-wrap:wrap;background:var(--card);position:sticky;top:0;z-index:5}
h1{font-size:18px;margin:0}small,.mute{color:var(--mute)}
nav button{border:1px solid var(--line);background:transparent;color:var(--ink);padding:6px 12px;border-radius:999px;cursor:pointer;font:inherit}
nav button.on{background:var(--brand);border-color:var(--brand);color:#fff}
input{flex:1;min-width:200px;padding:8px 12px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit}
main{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(320px,1fr);gap:20px;padding:20px 24px}
@media (max-width:900px){main{grid-template-columns:1fr}}
.panel{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px}
svg text{fill:var(--ink);font-size:11px}svg .edge{stroke:var(--line);stroke-width:1.5;fill:none}svg .edge.hot{stroke:var(--brand);stroke-width:2.5}
svg .node circle{stroke:var(--card);stroke-width:3;cursor:pointer}svg .node.dim{opacity:.25}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-top:14px}
.card{border:1px solid var(--line);border-left:5px solid var(--c);border-radius:10px;padding:10px 12px;cursor:pointer;background:var(--card)}
.card:hover,.card.sel{background:var(--brand2)}.card b{display:block}
.pill{display:inline-block;padding:1px 8px;border-radius:999px;background:var(--brand2);margin:2px 4px 2px 0;font-size:12px}
code{font-size:12px;background:var(--brand2);padding:1px 5px;border-radius:4px;word-break:break-all}
h2{font-size:16px;margin:0 0 6px}h3{font-size:13px;margin:14px 0 4px;text-transform:uppercase;letter-spacing:.04em;color:var(--mute)}
ul{margin:4px 0;padding-left:18px}.warn{color:var(--warn)}
.flow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0 18px}.flow span{border:1px solid var(--line);border-radius:8px;padding:6px 10px;background:var(--bg)}.flow i{color:var(--mute);font-style:normal}
table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid var(--line);padding:6px;text-align:left;vertical-align:top}
.hidden{display:none}main:has(#left.hidden){grid-template-columns:1fr}
</style></head><body>
<header><div><h1>Carte du site — SaadConcours</h1><small id="sub"></small></div>
<nav><button data-v="map" class="on">Map</button> <button data-v="flows">Flows</button> <button data-v="counts">Counts</button> <button data-v="drift">Drift</button></nav>
<input id="q" placeholder="Where is…? (file, route, recipe, command, e.g. boutique.json, /droit, K5, ajoute 10 concours)"></header>
<main>
<section id="left" class="panel"><svg id="g" viewBox="0 0 640 520" width="100%"></svg><div class="grid" id="cards"></div></section>
<section id="right" class="panel"><div id="detail"></div></section>
</main>
<script>
const M=${data};
const COLORS={master:"#4f46e5",licence:"#0d9488",bac:"#ea580c",prepa:"#0284c7",outil:"#ca8a04",tous:"#7c3aed",admin:"#64748b",externe:"#db2777",aucun:"#9ca3af"};
const byId=Object.fromEntries(M.sections.map(s=>[s.id,s]));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const code=x=>"<code>"+esc(x)+"</code>";
document.getElementById("sub").textContent=M.sections.length+" sections · generated "+M.generated+" · drift "+M.drift.length;
// graph
const N=M.sections.length,cx=320,cy=255,R=205;
M.sections.forEach((s,i)=>{const a=-Math.PI/2+i*2*Math.PI/N;s.x=cx+R*Math.cos(a);s.y=cy+R*Math.sin(a)});
const edges=[];const seen=new Set();
for(const s of M.sections){for(const l of s.links||[]){const k=[s.id,l.to].sort().join("|");if(byId[l.to]&&!seen.has(k)){seen.add(k);edges.push([s.id,l.to])}}
 for(const e of s.usesCode){if(M.shared.includes(e.to))continue;const k=[s.id,e.to].sort().join("|");if(!seen.has(k)){seen.add(k);edges.push([s.id,e.to])}}}
const svg=document.getElementById("g");
svg.innerHTML=edges.map(([a,b])=>{const A=byId[a],B=byId[b];return '<path class="edge" data-a="'+a+'" data-b="'+b+'" d="M'+A.x+','+A.y+' Q'+((A.x+B.x)/2+cx)/2+','+((A.y+B.y)/2+cy)/2+' '+B.x+','+B.y+'"/>'}).join("")+
 M.sections.map(s=>{const r=10+Math.min(14,Math.sqrt(s.fileCount));const lx=s.x<cx-10?-1:s.x>cx+10?1:0;return '<g class="node" data-id="'+s.id+'"><circle cx="'+s.x+'" cy="'+s.y+'" r="'+r+'" fill="'+(COLORS[s.espace]||"#888")+'"/><text x="'+(s.x+lx*(r+5))+'" y="'+(s.y+(lx?4:(s.y<cy?-r-6:r+14)))+'" text-anchor="'+(lx<0?"end":lx>0?"start":"middle")+'">'+esc(s.name.split(" (")[0])+'</text></g>'}).join("");
svg.querySelectorAll(".node").forEach(n=>{n.onclick=()=>show(n.dataset.id);n.onmouseenter=()=>hl(n.dataset.id);n.onmouseleave=()=>hl(sel)});
function hl(id){const nb=new Set([id]);svg.querySelectorAll(".edge").forEach(e=>{const on=id&&(e.dataset.a===id||e.dataset.b===id);e.classList.toggle("hot",!!on);if(on){nb.add(e.dataset.a);nb.add(e.dataset.b)}});svg.querySelectorAll(".node").forEach(n=>n.classList.toggle("dim",!!id&&!nb.has(n.dataset.id)))}
document.getElementById("cards").innerHTML=M.sections.map(s=>'<div class="card" style="--c:'+(COLORS[s.espace]||"#888")+'" data-id="'+s.id+'"><b>'+esc(s.name)+'</b><small>'+(s.pages.length+" pages · "+(s.entries||0)+" entries · "+(s.recipes||[]).join(" "))+'</small></div>').join("");
document.querySelectorAll(".card").forEach(c=>c.onclick=()=>show(c.dataset.id));
let sel=null;
function list(t,a){return a&&a.length?"<h3>"+t+"</h3>"+a.join(" "):""}
function show(id){sel=id;hl(id);document.querySelectorAll(".card").forEach(c=>c.classList.toggle("sel",c.dataset.id===id));const s=byId[id];let h="<h2>"+esc(s.name)+"</h2><p>"+esc(s.role)+"</p>";
 h+=list("Public pages",s.pages.map(code))+list("Admin",s.adminPages.map(code))+list("API",s.apiRoutes.map(code));
 h+=list("Data",s.dataFiles.slice(0,12).map(d=>code(d.f)+(d.n!=null?" <small>("+d.n+")</small>":"")));
 if(s.otherFiles)h+="<p class=mute>+ "+s.otherFiles+" asset files (images, mirrors…)</p>";
 h+=list("Code ("+s.codeFiles.length+")",s.codeFiles.filter(f=>!/\\/(page|route)\\.js$/.test(f)).slice(0,20).map(code));
 if(s.recipesFull.length)h+="<h3>BANQUE recipes</h3><ul>"+s.recipesFull.map(r=>"<li><b>"+r.code+"</b> "+esc(r.title)+(r.commands.length?"<br><small>"+r.commands.slice(0,3).map(c=>"« "+esc(c)+" »").join(" · ")+"</small>":"")+"</li>").join("")+"</ul>";
 const out=(s.links||[]).map(l=>"<li>→ <a href='#' data-go='"+l.to+"'>"+esc((byId[l.to]||{name:l.to}).name)+"</a>: "+esc(l.why)+"</li>");
 const inn=M.sections.flatMap(o=>(o.links||[]).filter(l=>l.to===id).map(l=>"<li>← <a href='#' data-go='"+o.id+"'>"+esc(o.name)+"</a>: "+esc(l.why)+"</li>"));
 const codeOnly=s.usedByCode.filter(e=>!M.sections.find(o=>o.id===e.from&&(o.links||[]).some(l=>l.to===id))).map(e=>"<li>← <a href='#' data-go='"+e.from+"'>"+esc(byId[e.from].name)+"</a> <small>(code, "+e.n+" imports)</small></li>");
 if(out.length+inn.length+codeOnly.length)h+="<h3>Interactions</h3><ul>"+out.join("")+inn.join("")+codeOnly.join("")+"</ul>";
 if(s.backlog)h+="<h3>Backlog</h3>"+code(s.backlog);
 if(s.external)h+="<h3>Outside the repo</h3><ul>"+s.external.map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul>";
 if((s.rules||[]).length)h+="<h3>Rules</h3><ul>"+s.rules.map(x=>"<li class=warn>"+esc(x)+"</li>").join("")+"</ul>";
 h+="<h3>Last 30 days</h3>"+(s.activity?"<ul>"+s.activity.commits.map(c=>"<li><small>"+esc(c)+"</small></li>").join("")+"</ul>":"<p class=mute>No commit.</p>");
 const d=document.getElementById("detail");d.innerHTML=h;d.querySelectorAll("[data-go]").forEach(a=>a.onclick=e=>{e.preventDefault();show(a.dataset.go)})}
// views
function view(v){document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));const L=document.getElementById("left"),D=document.getElementById("detail");
 if(v==="map"){L.classList.remove("hidden");show(sel||M.sections[0].id);return}
 L.classList.add("hidden");
 if(v==="flows")D.innerHTML="<h2>Flows across sections</h2>"+M.flows.map(f=>"<h3>"+esc(f.name)+"</h3><div class=flow>"+f.steps.map(s=>"<span>"+esc(s)+"</span>").join("<i>→</i>")+"</div>").join("");
 if(v==="counts")D.innerHTML="<h2>Content counts</h2><table>"+Object.entries(M.counts.highlights).map(([k,v])=>"<tr><td>"+esc(k)+"</td><td><b>"+v+"</b></td></tr>").join("")+"</table><h3>Data files</h3><table>"+Object.entries(M.counts.files).map(([k,v])=>"<tr><td>"+code(k)+"</td><td>"+v+"</td></tr>").join("")+"</table>";
 if(v==="drift")D.innerHTML="<h2>Drift</h2>"+(M.drift.length?"<p>Parts of the code the map does not cover yet. Fix them in <code>sections.json</code>.</p><table>"+M.drift.map(d=>"<tr><td>"+d.kind+"</td><td>"+code(d.what)+"</td><td><small>"+esc(d.fix)+"</small></td></tr>").join("")+"</table>":"<p>None — the map covers the whole repository. ✅</p>")}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>view(b.dataset.v));
// search
document.getElementById("q").oninput=e=>{const q=e.target.value.trim().toLowerCase();if(!q){view("map");return}view("map");const hits=[];
 for(const s of M.sections){const pool=[s.name,s.role,...s.pages,...s.adminPages,...s.apiRoutes,...s.codeFiles,...s.dataFiles.map(d=>d.f),...(s.recipes||[]),...s.recipesFull.flatMap(r=>[r.title,...r.commands]),s.backlog||"",...(s.external||[])];
  const m=pool.filter(x=>x&&String(x).toLowerCase().includes(q));if(m.length)hits.push([s,m])}
 document.getElementById("detail").innerHTML="<h2>“"+esc(q)+"”</h2>"+(hits.length?hits.map(([s,m])=>"<h3><a href='#' data-go='"+s.id+"'>"+esc(s.name)+"</a></h3>"+m.slice(0,8).map(code).join(" ")).join(""):"<p class=mute>Nothing found.</p>");
 document.querySelectorAll("#detail [data-go]").forEach(a=>a.onclick=ev=>{ev.preventDefault();e.target.value="";show(a.dataset.go)})};
show(M.sections[0].id);
</script></body></html>
`;
}

// ---------------------------------------------------------------- impact
function impact(target) {
  if (!target) { console.log("Usage: --impact <file | /route | section-id | recipe code>"); process.exit(2); }
  let t = target.replace(/\\/g, "/").replace(/^\.\//, "");
  // Git Bash turns "/boutique" into "C:/Program Files/Git/boutique": undo it.
  const msys = t.match(/^[A-Za-z]:\/.*?\/Git(\/.*)$/);
  if (msys) t = msys[1];
  // An absolute path inside the repo → repo-relative.
  const rootFwd = ROOT.replace(/\\/g, "/");
  if (t.toLowerCase().startsWith(rootFwd.toLowerCase() + "/")) t = t.slice(rootFwd.length + 1);
  const name = (id) => (SECTIONS.find((s) => s.id === id) || { name: id || "(not in the map)" }).name;
  const out = [];
  const sec = SECTIONS.find((s) => s.id === t);
  if (/^[A-Z]\d+$/.test(t)) {
    const r = RECIPES[t];
    out.push(`# Recipe ${t} — ${r ? r.title : "NOT FOUND in BANQUE_PROMPTS.md / recettes/"}`);
    if (r && r.commands.length) out.push("Commands: " + r.commands.map((c) => `« ${c} »`).join(" · "));
    for (const s of SECTIONS.filter((s) => (s.recipes || []).includes(t))) out.push(`Section: ${s.name} (${s.id}) — data: ${(s.data || []).join(", ") || "—"}`);
    console.log(out.join("\n"));
    return;
  }
  if (sec) {
    const files = ALL.filter((f) => ownerOf(f) === sec.id && CODE_RE.test(f));
    const users = new Set();
    for (const f of files) for (const u of rdeps.get(f) || []) if (ownerOf(u) !== sec.id) users.add(ownerOf(u) || u);
    out.push(`# Section ${sec.name}`, sec.role, "");
    out.push(`Code files: ${files.length} · recipes: ${(sec.recipes || []).join(" ") || "—"}`);
    out.push(`Sections whose code imports this one: ${[...users].map(name).join(", ") || "none"}`);
    out.push(`Declared links: ${(sec.links || []).map((l) => name(l.to) + " (" + l.why + ")").join("; ") || "—"}`);
    out.push(`Linked from: ${SECTIONS.filter((o) => (o.links || []).some((l) => l.to === sec.id)).map((o) => o.name).join(", ") || "—"}`);
    for (const r of sec.rules || []) out.push(`⚠️ ${r}`);
    console.log(out.join("\n"));
    return;
  }
  let files = [];
  if (t.startsWith("/")) files = ROUTES.filter((r) => r.route === t || r.route.startsWith(t + "/")).map((r) => r.file);
  else if (allSet.has(t)) files = [t];
  else files = ALL.filter((f) => f.endsWith("/" + t) || f.endsWith(t)).slice(0, 5);
  if (!files.length) { console.log(`Nothing in the repo matches "${target}".`); process.exit(1); }
  for (const f of files) {
    const s = ownerOf(f);
    const S = SECTIONS.find((x) => x.id === s);
    const direct = [...(rdeps.get(f) || [])].sort();
    const all = closure(f, rdeps);
    const pages = [...all, f].map(routeOf).filter(Boolean);
    const uses = [...(deps.get(f) || [])].sort();
    const reads = [...closure(f, deps, (x) => DATA_RE.test(x))].filter((x) => DATA_RE.test(x) || /^lib\/.+\.json$/.test(x));
    out.push(`# ${f}`);
    out.push(`Section: ${name(s)}${S && S.recipes && S.recipes.length ? ` · BANQUE recipes: ${S.recipes.join(" ")}` : ""}`);
    if (DATA_RE.test(f)) out.push(`Entries: ${COUNTS.files[f]}`);
    out.push("", `Imported directly by (${direct.length}):`, ...direct.slice(0, 30).map((x) => `  - ${x}  [${ownerOf(x) || "?"}]`), direct.length > 30 ? `  … +${direct.length - 30}` : "");
    const bySec = {};
    for (const p of pages) (bySec[p.kind] ||= []).push(p.route);
    out.push(`Pages/routes that end up using it (transitively): ${pages.length}`);
    for (const [k, rs] of Object.entries(bySec)) {
      const u = uniq(rs);
      if (k === "admin" && u.length > 6) out.push(`  admin: ${u.length} console screens (they share app/admin/_lib/collections.js) — check the matching editor, e.g. ${u.filter((r) => r.includes(s || "")).slice(0, 3).join("  ") || u[0]}`);
      else out.push(`  ${k}: ${u.slice(0, 25).join("  ")}${u.length > 25 ? ` … +${u.length - 25}` : ""}`);
    }
    if (uses.length) out.push("", "It imports:", ...uses.map((x) => `  - ${x}  [${ownerOf(x) || "?"}]`));
    if (reads.length) out.push("Data it reads (directly or through imports): " + uniq(reads).join(", "));
    const affected = uniq([...all].map(ownerOf).filter((x) => x && x !== s));
    if (affected.length) out.push("", `Other sections touched: ${affected.map(name).join(", ")}`);
    out.push("", "Checks before committing:");
    const isCode = /\.(js|mjs|jsx|ts)$/.test(f);
    if (isCode && /^(app|lib)\//.test(f)) out.push("  - npm run lint");
    if (pages.some((p) => p.kind === "page") || DATA_RE.test(f)) out.push("  - npm run check  (build + AdSense content audit: no thin / 'bientôt' page, no broken link)");
    if (/^public\/data\/(cours|droit|prepa)\.json$/.test(f) || /^lib\/(fsjes|droit|bac|prepa)Contenu\//.test(f)) out.push("  - npm run dates:contenu, then add lib/datesContenu.json to the commit (BANQUE §1.5)");
    if (pages.some((p) => p.kind === "page")) out.push("  - public page: no cookies()/headers()/dynamic — must stay prerendered (README, Worker rule)");
    if (pages.some((p) => p.kind === "admin")) out.push("  - admin page: prerendered client shell, nothing server-side");
    if (f === "public/data/concours.json") out.push("  - mirrors public/data/extraits/<id>.md and corriges/<id>.md must follow (recipes C1-C5)");
    for (const r of (S && S.rules) || []) out.push(`  ⚠️ ${r}`);
    out.push("");
  }
  console.log(out.filter((x) => x !== undefined).join("\n"));
}

// ---------------------------------------------------------------- point
function point() {
  const name = (id) => (SECTIONS.find((s) => s.id === id) || { name: id }).name;
  const L = [`# Where you are — ${today}`, ""];
  const st = git("status", "--porcelain=v1").split("\n").filter(Boolean);
  const bySec = {};
  for (const line of st) { const f = line.slice(3).replace(/^"|"$/g, "").split(" -> ").pop(); (bySec[ownerOf(f) || "(not in the map)"] ||= []).push(line.slice(0, 2).trim() + " " + f); }
  L.push(`## Uncommitted work (${st.length} files)`);
  if (!st.length) L.push("Clean working tree.");
  for (const [s, fs_] of Object.entries(bySec)) { L.push(`- **${name(s)}** (${fs_.length})`); for (const f of fs_.slice(0, 8)) L.push(`    ${f}`); if (fs_.length > 8) L.push(`    … +${fs_.length - 8}`); }
  const act = activity(7);
  L.push("", "## Last 7 days, by section");
  const rows = Object.entries(act).sort((a, b) => (b[1].last || "").localeCompare(a[1].last || ""));
  if (!rows.length) L.push("No commit.");
  for (const [s, a] of rows) L.push(`- **${name(s)}** — ${a.n} commit(s), last ${a.last}: ${a.commits[0].slice(11)}`);
  const quiet = SECTIONS.filter((s) => !activity(30)[s.id]).map((s) => s.name);
  if (quiet.length) L.push("", `Untouched for 30+ days: ${quiet.join(", ")}`);
  L.push("", "## Backlogs");
  const cl = read("concours left.md").match(/\*\*Reste\s*:\s*([^*]+)\*\*/);
  if (cl) L.push(`- concours left.md — reste ${cl[1].trim()}  → « ajoute 10 concours » (C1)`);
  const ct = read("courses titles left.md");
  if (ct) { const todo = (ct.match(/^- \[ \]/gm) || []).length, done = (ct.match(/^- \[x\]/gim) || []).length; L.push(`- courses titles left.md — ${todo} to do, ${done} done  → « ajoute le cours <module> » (K1 / K5)`); }
  L.push("", "## Content now (vs last map)");
  const prev = fs.existsSync(SNAPSHOT) ? JSON.parse(fs.readFileSync(SNAPSHOT, "utf8")) : null;
  for (const [k, v] of Object.entries(COUNTS.highlights)) {
    const p = prev && prev.counts && prev.counts.highlights[k];
    L.push(`- ${k.trim()}: ${v}${p != null && p !== v ? ` (${v > p ? "+" : ""}${v - p} since ${prev.generated})` : ""}`);
  }
  const d = drift();
  L.push("", d.length ? `⚠️ Map drift: ${d.length} item(s) — run the carte-du-site skill to update the map.` : "Map is up to date ✅");
  console.log(L.join("\n"));
}

// ---------------------------------------------------------------- main
if (mode === "impact") impact(impactTarget);
else if (mode === "point") point();
else {
  const M = model();
  if (mode === "check") {
    if (!M.drift.length) { console.log("Map up to date: no drift."); process.exit(0); }
    console.log(`Drift: ${M.drift.length} item(s)`);
    for (const d of M.drift) console.log(`- [${d.kind}] ${d.what} — ${d.fix}`);
    process.exit(1);
  }
  fs.writeFileSync(OUT_MD, toMarkdown(M));
  fs.writeFileSync(OUT_HTML, toHtml(M));
  fs.writeFileSync(SNAPSHOT, JSON.stringify({ generated: M.generated, counts: M.counts }, null, 2) + "\n");
  console.log(`Wrote CARTE_DU_SITE.md and CARTE_DU_SITE.html — ${M.sections.length} sections, ${ROUTES.length} routes, drift ${M.drift.length}.`);
  for (const d of M.drift.slice(0, 40)) console.log(`- [${d.kind}] ${d.what} — ${d.fix}`);
  if (M.drift.length > 40) console.log(`… +${M.drift.length - 40} more (see CARTE_DU_SITE.md §6)`);
}
