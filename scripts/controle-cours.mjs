#!/usr/bin/env node
// Contrôle d'un cours avant publication : SEO + système marocain (BANQUE_PROMPTS §1.9).
//
//   node scripts/controle-cours.mjs <id | /chemin> [<id | /chemin> …] [--base http://localhost:3000] [--souple]
//
//   <id>      id d'un module de public/data/cours.json, droit.json, prepa.json ou master.json
//   /chemin   page d'un module, ex. /bac/2bac/comptabilite-mathematiques-financieres
//   --souple  minimums de richesse (§1.9 0) en ⚠️ au lieu de ❌ : retouche ponctuelle
//             d'un ancien cours, à justifier dans le compte rendu
//
// Trois contrôles : SEO, richesse (mots de l'onglet Cours, exercices corrigés,
// QCM, résumé : minimums du 2026-12-07) et système marocain.
//
// Le script lit les VRAIES pages rendues par le serveur local (`npm run dev`) :
// la page du module puis chacun de ses chapitres. Il juge donc ce que Google et
// l'étudiant voient (titre, description, H1, JSON-LD, texte), compléments
// lib/*Contenu compris, et pas seulement le JSON.
//
// ❌ = à corriger avant publication (code de sortie 1) · ⚠️ = à vérifier, et à
// justifier dans le compte rendu si on le garde · ℹ️ = information.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITE = "https://www.saadconcours.space";
const args = process.argv.slice(2);
const bi = args.indexOf("--base");
const BASE = (bi >= 0 ? args.splice(bi, 2)[1] : "http://localhost:3000").replace(/\/$/, "");
const SOUPLE = args.includes("--souple");
// Git Bash change « /bac/… » en « C:/Program Files/Git/bac/… » : on rétablit le chemin.
const cibles = args.filter((a) => !a.startsWith("--")).map((a) => a.replace(/\\/g, "/").replace(/^[A-Za-z]:\/.*?\/Git(\/.*)$/, "$1"));
if (!cibles.length) {
  console.log("Usage : node scripts/controle-cours.mjs <id | /chemin> […] [--base http://localhost:3000] [--souple]");
  process.exit(2);
}
const ANNEE = new Date().getFullYear();
const lire = (f) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch { return []; } };
const DONNEES = { cours: lire("public/data/cours.json"), droit: lire("public/data/droit.json"), prepa: lire("public/data/prepa.json"), master: lire("public/data/master.json") };
const texteFichier = (f) => { try { return fs.readFileSync(path.join(ROOT, f), "utf8"); } catch { return ""; } };

// ------------------------------------------------------------ système marocain
// Repères qui ancrent un chapitre dans le contexte marocain.
const REPERES_MA = /\bDH\b|dirhams?|\bMAD\b|CGNC|PCGE|Bank Al-Maghrib|\bBAM\b|\bHCP\b|\bCNSS\b|\bAMO\b|\bDGI\b|\bCGI\b|\bAMMC\b|\bMASI\b|Bourse de Casablanca|\bdahirs?\b|\bloi n°|\bloi (?:organique )?(?:n° ?)?\d{1,3}[-.]\d{2}\b|\bMaroc\b|marocaine?s?\b|Casablanca|Rabat|Tanger|Fès|Marrakech|Agadir|Oujda|Meknès|Kénitra|Tétouan|\bOCP\b|Moudawana|\bDOC\b|Bulletin officiel|المغرب|المغربية?|درهم|ظهير|القانون رقم|مدونة/i;

// Marqueurs d'un autre système (surtout français) : à remplacer par l'équivalent
// marocain, sauf comparaison assumée (« en France… », « contrairement au Maroc… »).
const AUTRE_SYSTEME = [
  [/\bPCG\b(?!E)/, "PCG (plan comptable français) → au Maroc : CGNC / PCGE"],
  [/compte de résultat/i, "« compte de résultat » (France) → au Maroc : CPC, compte de produits et charges"],
  [/soldes intermédiaires de gestion|\bSIG\b/i, "SIG (France) → au Maroc : ESG, état des soldes de gestion"],
  // 4455 / 4456 / 3455 sont marocains (TVA facturée, due, récupérable) : seuls les comptes TVA français à 5 chiffres sont visés.
  [/\b(?:compte|cpte|c\/)\s*n?°?\s*(?:401|411|512|530|601|607|706|707|44566|44571)\b/i, "numéro de compte du plan français → au Maroc : 4411 Fournisseurs, 3421 Clients, 5141 Banques, 5161 Caisse, 6111 Achats de marchandises, 7111 Ventes de marchandises, 3455/4455 TVA…"],
  // Un montant en euros, pas « zone euro » ni « panier euro-dollar ».
  [/€|\d[\d\s.,]*\s?(?:millions?\s|milliards?\s)?(?:d')?(?:euros?|EUR)\b|يورو/i, "montant en euros → en dirhams (DH), sauf chapitre de change / commerce international"],
  [/\bSMIC\b/, "SMIC (France) → au Maroc : SMIG / SMAG"],
  // « Sécurité sociale » n'est pas visée : le droit marocain l'emploie aussi (CNSS, « régime de
  // sécurité sociale » de l'auto-entrepreneur et de la CPU).
  [/URSSAF|Pôle emploi|France Travail/i, "organisme français → au Maroc : CNSS, AMO, ANAPEC"],
  [/\bINSEE\b/, "INSEE → au Maroc : HCP"],
  [/Banque de France/i, "Banque de France → au Maroc : Bank Al-Maghrib"],
  [/\bAMF\b/, "AMF → au Maroc : AMMC"],
  [/CAC\s?40/i, "CAC 40 → au Maroc : MASI, Bourse de Casablanca"],
  [/Code civil/i, "Code civil (France) → au Maroc : DOC, Dahir des obligations et contrats"],
  [/Conseil d'[ÉE]tat/i, "Conseil d'État (France) → au Maroc : tribunaux administratifs, Cour de cassation (chambre administrative)"],
  [/Assemblée nationale|\bSénat\b/i, "Parlement français → au Maroc : Chambre des représentants / Chambre des conseillers"],
  [/Constitution de 1958|V[eᵉ] République/i, "Constitution française → au Maroc : Constitution de 2011"],
  [/\bpréfets?\b/i, "préfet (France) → au Maroc : wali, gouverneur"],
  [/TVA[^.\n]{0,25}\b(?:5,5|2,1|19,6) ?%/i, "taux de TVA français → taux marocains en vigueur (CGI de l'année)"],
  [/\bIRPP\b|\bCFE\b|\bCVAE\b|taxe foncière/i, "impôt français → au Maroc : IR, taxe professionnelle, taxe d'habitation, TSC"],
];
const COMPARAISON = /France|français|française|Europe|européen|contrairement|comparaison|alors qu'au Maroc|à la différence|فرنسا/i;
// Chiffre daté : à confirmer qu'il est toujours en vigueur.
// Seulement « loi de finances 2023 », « CGI 2024 », « barème de 2022 »… : l'histoire
// (« depuis 2007 », « entre 2022 et 2023 ») n'est pas visée.
const CHIFFRE_DATE = /(loi de finances|\bLF\b|\bCGI\b|SMIG|SMAG|barème(?: de l'IR)?|taux (?:de TVA|de l'IS|de l'IR))(?:\s+(?:de|du|pour|en|au|n°))?\s+(?:l'année\s+)?(20[0-2]\d)\b/gi;

// Matières sans contexte national attendu (pas d'alerte « aucun repère marocain »).
const SANS_REPERE = /quant|methodo|mathematiques|philosophie|anglais|informatique/;

// ------------------------------------------------------------ richesse (§1.9 0, 2026-12-07)
// Minimums par chapitre. Matières très formalisées (maths, stats, informatique) :
// 1 200 mots au lieu de 1 500 (la catégorie « quant », ou un slug Bac qui commence
// par « mathematiques » — pas « comptabilite-mathematiques-financieres »).
const MIN = { mots: 1500, motsFormel: 1200, exercices: 6, qcm: 12, resume: 8 };
const FORMEL = /^quant|^mathematiques|statisti|informatique/;
const compterMots = (html) => (decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ")).match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
// Onglets des pages de chapitre (FSJES, Droit, Bac, Prépa) :
// <section class="bac-tab-panel bac-tab-panel-cours|exercices|resume|qcm">.
function onglets(html) {
  const pos = ["cours", "exercices", "resume", "qcm"].map((c) => [c, html.indexOf(`bac-tab-panel bac-tab-panel-${c}"`)]).filter(([, i]) => i >= 0).sort((a, b) => a[1] - b[1]);
  if (!pos.length) return null;
  const fin = html.indexOf("</main>", pos[pos.length - 1][1]);
  const part = Object.fromEntries(pos.map(([c, i], k) => [c, html.slice(i, k + 1 < pos.length ? pos[k + 1][1] : fin > 0 ? fin : undefined)]));
  const vide = (s) => !s || /class="bac-empty"/.test(s);
  const ex = part.exercices || "";
  const titresEx = [...ex.matchAll(/<h([2-4])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => decode(m[2].replace(/<[^>]+>/g, "")).trim());
  return {
    // Sans le sommaire du chapitre (liste de liens, pas du contenu).
    mots: vide(part.cours) ? 0 : compterMots((part.cours || "").replace(/<nav[\s\S]*?<\/nav>/gi, " ")),
    exercices: vide(ex) ? 0 : titresEx.filter((t) => /exercice|تمرين/i.test(t) && !/correction|corrigé|تصحيح/i.test(t)).length,
    corriges: vide(ex) ? 0 : (ex.match(/<details/gi) || []).length + titresEx.filter((t) => /correction|corrigé|تصحيح|الحل/i.test(t)).length,
    qcm: (part.qcm?.match(/class="bac-qcm-q"/g) || []).length,
    resume: vide(part.resume) ? 0 : (part.resume.match(/<li[\s>]/gi) || []).length,
  };
}

// ------------------------------------------------------------ HTML
const decode = (s) => s.replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d));
const attr = (html, re) => { const m = html.match(re); return m ? decode(m[1]).trim() : null; };
function analyser(html) {
  const main = (html.match(/<main[\s\S]*?<\/main>/i) || [html])[0];
  const propre = main.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ");
  const texte = decode(propre.replace(/<br\s*\/?>|<\/(p|li|h\d|tr|div|blockquote)>/gi, "\n").replace(/<[^>]+>/g, " ")).replace(/[ \t]+/g, " ");
  return {
    title: attr(html, /<title>([^<]*)<\/title>/i),
    description: attr(html, /<meta name="description" content="([^"]*)"/i),
    robots: attr(html, /<meta name="robots" content="([^"]*)"/i),
    canonical: attr(html, /<link rel="canonical" href="([^"]*)"/i),
    ogImage: attr(html, /<meta property="og:image" content="([^"]*)"/i),
    h1: (html.match(/<h1[\s>]/gi) || []).length,
    h2: (propre.match(/<h2[\s>]/gi) || []).length,
    types: [...new Set([...html.matchAll(/"@type":"([A-Za-z]+)"/g)].map((m) => m[1]))],
    imgSansAlt: (propre.match(/<img(?![^>]*\balt="[^"]+")[^>]*>/gi) || []).length,
    texte,
    onglets: onglets(html),
    mots: (texte.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length,
  };
}
async function charger(chemin) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 180000);
  try {
    const r = await fetch(BASE + encodeURI(decodeURI(chemin)), { signal: ctl.signal, redirect: "manual" });
    return { status: r.status, html: r.status === 200 ? await r.text() : "" };
  } catch (e) {
    return { status: 0, html: "", erreur: e.message };
  } finally { clearTimeout(t); }
}

// Les fiches de prépa n'ont pas de catégorie : le nom du module (« Mathématiques : Analyse »,
// « Informatique de Gestion ») dit si la matière est formalisée (1 200 mots, §1.9 0).
const sansAccents = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// ------------------------------------------------------------ cible → pages
function resoudre(cible) {
  if (cible.startsWith("/")) {
    const m = cible.match(/^\/bac\/[^/]+\/([^/]+)/);
    return { id: cible, chemin: cible.replace(/\/$/, ""), espace: cible.split("/")[1], matiere: m ? m[1] : "", entree: null };
  }
  const c = DONNEES.cours.find((e) => e.id === cible);
  if (c) return { id: cible, chemin: `/cours/${cible}`, espace: "cours", matiere: c.category || "", entree: c };
  const d = DONNEES.droit.find((e) => e.id === cible);
  if (d) return { id: cible, chemin: `/droit/${cible}`, espace: "droit", matiere: "droit", entree: d };
  const p = DONNEES.prepa.find((e) => e.id === cible);
  // L'URL d'un cours de prépa prend l'id sans le suffixe d'option (« micro-ect » → /prepa/ect/micro).
  if (p) return { id: cible, chemin: `/prepa/${p.option}/${cible.replace(new RegExp(`-${p.option}$`), "")}`, espace: "prepa", matiere: p.category || sansAccents(p.module), entree: p };
  const ma = DONNEES.master.find((e) => e.id === cible);
  if (ma) return { id: cible, chemin: `/master/cours/${cible}`, espace: "master", matiere: ma.category || "", entree: ma };
  return null;
}

// ------------------------------------------------------------ contrôle
async function controler(cible) {
  const R = resoudre(cible);
  const L = [];
  let erreurs = 0, alertes = 0;
  const ko = (m) => { erreurs++; L.push(`  ❌ ${m}`); };
  const aw = (m) => { alertes++; L.push(`  ⚠️ ${m}`); };
  const info = (m) => L.push(`  ℹ️ ${m}`);
  if (!R) { console.log(`\n# ${cible}\n  ❌ introuvable dans cours.json, droit.json, prepa.json et master.json (donner l'id exact ou le chemin /…)`); return 1; }

  const mod = await charger(R.chemin);
  if (mod.status === 0) { console.log(`\n# ${cible}\n  ❌ serveur injoignable sur ${BASE} (${mod.erreur}). Lancer « npm run dev » ou passer --base.`); return 1; }
  if (mod.status !== 200) { console.log(`\n# ${cible}\n  ❌ ${R.chemin} répond ${mod.status} (module non publié, \`available\` à false, ou mauvais id)`); return 1; }
  const liens = [...new Set([...mod.html.matchAll(/href="([^"#?]+)"/g)].map((m) => decode(m[1])).filter((h) => h.startsWith(R.chemin + "/") && h.slice(R.chemin.length + 1).split("/").length === 1 && !/opengraph-image/.test(h)))];
  const pages = [{ chemin: R.chemin, module: true, ...analyser(mod.html) }];
  for (let i = 0; i < liens.length; i += 3) {
    const lot = await Promise.all(liens.slice(i, i + 3).map(async (h) => ({ h, r: await charger(h) })));
    for (const { h, r } of lot) {
      if (r.status !== 200) { pages.push({ chemin: h, status: r.status }); continue; }
      pages.push({ chemin: h, module: false, ...analyser(r.html) });
    }
  }

  // ---------- SEO
  L.push("", "## SEO");
  const titres = new Map(), descs = new Map();
  for (const p of pages) {
    const nom = p.module ? "module" : p.chemin.split("/").pop();
    if (p.status && p.status !== 200) { ko(`${nom} : la page répond ${p.status}`); continue; }
    if (!p.title) ko(`${nom} : pas de <title>`);
    else {
      if (p.title.length > 70) ko(`${nom} : titre de ${p.title.length} caractères (> 70) « ${p.title} »`);
      else if (p.title.length < 25) aw(`${nom} : titre très court (${p.title.length}) « ${p.title} »`);
      (titres.get(p.title) || titres.set(p.title, []).get(p.title)).push(nom);
    }
    if (p.module && p.title && R.espace !== "bac" && !/\bS\d\b|FSJES|ECT|ECS|Master|القانون|السداسي/i.test(p.title)) aw(`module : le titre ne dit ni le semestre ni « FSJES » (les mots que tapent les étudiants, §1.7) → SEO_MODULE`);
    if (!p.description) ko(`${nom} : pas de meta description`);
    else {
      if (p.description.length > 160) aw(`${nom} : description de ${p.description.length} caractères (> 155)`);
      if (p.description.length < 70) aw(`${nom} : description courte (${p.description.length}) « ${p.description} »`);
      (descs.get(p.description) || descs.set(p.description, []).get(p.description)).push(nom);
    }
    if (p.robots && /noindex/i.test(p.robots)) ko(`${nom} : noindex (« ${p.robots} »)`);
    const attendu = SITE + p.chemin;
    if (!p.canonical) ko(`${nom} : pas de canonical`);
    else if (decodeURI(p.canonical) !== decodeURI(attendu)) aw(`${nom} : canonical « ${p.canonical} » ≠ ${attendu}`);
    if (p.h1 !== 1) ko(`${nom} : ${p.h1} balise(s) H1 (il en faut une)`);
    if (!p.ogImage) aw(`${nom} : pas d'image de partage (og:image)`);
    if (!p.types.includes("BreadcrumbList")) aw(`${nom} : pas de JSON-LD BreadcrumbList (§1.8)`);
    if (p.module && !p.types.some((t) => /Course|LearningResource/.test(t))) aw(`module : pas de JSON-LD Course / LearningResource`);
    if (!p.module) {
      if (p.mots < 120) ko(`${nom} : ${p.mots} mots seulement (page mince : refusée par l'audit AdSense)`);
      else if (p.mots < 400) aw(`${nom} : ${p.mots} mots (chapitre léger, viser 800+)`);
      if (p.h2 < 2) aw(`${nom} : ${p.h2} sous-titre(s) H2 (titres de sections parlants attendus)`);
    }
    if (/\b(bientôt|en préparation|en cours de rédaction|à venir|coming soon)\b/i.test(p.texte)) ko(`${nom} : contient « bientôt / en préparation » (règle AdSense §1.6)`);
    if (p.imgSansAlt) aw(`${nom} : ${p.imgSansAlt} image(s) sans texte alt`);
  }
  for (const [t, ns] of titres) if (ns.length > 1) ko(`titre identique sur ${ns.join(", ")} : « ${t} »`);
  for (const [d, ns] of descs) if (ns.length > 1) ko(`description identique sur ${ns.join(", ")} : « ${d.slice(0, 80)}… »`);
  if (!liens.length) aw("aucun lien de chapitre trouvé sur la page du module (titres « # CHAPITRE n — … » ?)");
  // Données : maillage et fichiers de référence.
  if (R.espace === "cours" && !texteFichier("lib/concoursParModule.js").includes(`${R.id}`)) aw(`${R.id} absent de MOTIFS (lib/concoursParModule.js) : pas de « concours liés » sur ses pages (K1 étape 7)`);
  if (R.espace === "droit" && !texteFichier("lib/concoursParModule.js").includes(`${R.id}`)) info(`${R.id} absent de MOTIFS_DROIT (lib/concoursParModule.js) : à ajouter s'il existe des sujets de master sur ce module`);
  if (R.entree) {
    // llms.txt cite les modules sous un nom court (« statistique », « GRH ») : on cherche le
    // premier mot significatif, et on ne fait qu'informer.
    const nomModule = String(R.entree.module || "").replace(/\s+\d+$/, "");
    const mot = nomModule.toLowerCase().split(/[\s'’-]+/).find((w) => w.length >= 5 && !/^(cours|introduction|gestion|droit|principes)$/.test(w));
    if (mot && !texteFichier("public/llms.txt").toLowerCase().includes(mot.slice(0, 7))) info(`« ${nomModule} » ne semble pas cité dans public/llms.txt (§1.8 : le compléter quand un module s'ajoute)`);
  }
  if (R.espace === "droit") {
    // Paires FR ↔ AR dont les ids diffèrent : EQUIVALENT_AR de lib/droit.js.
    const paires = Object.fromEntries([...(texteFichier("lib/droit.js").match(/EQUIVALENT_AR = \{([\s\S]*?)\};/) || ["", ""])[1].matchAll(/"([^"]+)":\s*"([^"]+)"/g)].flatMap((m) => [[m[1], m[2]], [m[2], m[1]]]));
    const autre = paires[R.id] || (/-ar-/.test(R.id) ? R.id.replace("-ar-", "-") : R.id.replace(/-(s\d)$/, "-ar-$1"));
    if (autre !== R.id && !DONNEES.droit.some((e) => e.id === autre)) info(`pas d'équivalent ${/-ar-/.test(R.id) ? "français" : "arabe"} « ${autre} » (si l'id diffère, l'ajouter à EQUIVALENT_AR, §1.7)`);
  }
  if (L[L.length - 1] === "## SEO") L.push("  ✅ titre, description, H1, canonical, JSON-LD et volume de texte conformes");

  // ---------- Richesse (§1.9 0) : mots, exercices corrigés, QCM, résumé par chapitre
  L.push("", `## Richesse (§1.9 0)${SOUPLE ? " — mode souple : ⚠️ au lieu de ❌" : ""}`);
  const manque = SOUPLE ? aw : ko;
  const minMots = FORMEL.test(R.matiere) ? MIN.motsFormel : MIN.mots;
  const chapitres = pages.filter((p) => !p.module && (!p.status || p.status === 200));
  const sansOnglets = chapitres.filter((p) => !p.onglets);
  if (sansOnglets.length) aw(`${sansOnglets.length} chapitre(s) sans onglets Cours / Exercices / Résumé / QCM : richesse non mesurée (${sansOnglets.slice(0, 3).map((p) => p.chemin.split("/").pop()).join(", ")}…)`);
  const mesures = chapitres.filter((p) => p.onglets);
  let chapitresOk = 0;
  for (const p of mesures) {
    const nom = p.chemin.split("/").pop();
    const o = p.onglets;
    const defauts = [];
    if (o.mots < minMots) defauts.push(`${o.mots} mots dans l'onglet Cours (min ${minMots})`);
    if (o.exercices < MIN.exercices) defauts.push(`${o.exercices} exercice(s) (min ${MIN.exercices})`);
    if (o.qcm < MIN.qcm) defauts.push(`${o.qcm} QCM (min ${MIN.qcm})`);
    if (o.resume < MIN.resume) defauts.push(`résumé de ${o.resume} puce(s) (min ${MIN.resume})`);
    if (defauts.length) manque(`${nom} : ${defauts.join(" · ")}`);
    else chapitresOk++;
    if (o.exercices && o.corriges < o.exercices) ko(`${nom} : ${o.exercices} exercices mais ${o.corriges} corrigé(s) — chaque exercice a son corrigé détaillé`);
  }
  if (mesures.length) {
    const min = (k) => Math.min(...mesures.map((p) => p.onglets[k]));
    info(`${chapitresOk}/${mesures.length} chapitre(s) aux minimums · plus faible : ${min("mots")} mots, ${min("exercices")} exercices, ${min("qcm")} QCM, ${min("resume")} puces de résumé`);
    if (chapitresOk === mesures.length) L.push(`  ✅ chaque chapitre : ≥ ${minMots} mots, ≥ ${MIN.exercices} exercices corrigés, ≥ ${MIN.qcm} QCM, résumé ≥ ${MIN.resume} puces`);
  }

  // ---------- Système marocain
  const debutMa = L.length;
  L.push("", "## Système marocain");
  const sansRepereOk = SANS_REPERE.test(R.matiere);
  if (R.entree && R.espace === "cours" && !/Système universitaire marocain/i.test(R.entree.content || "")) aw("en-tête du cours sans la ligne « Système universitaire marocain (LMD) » (convention K1)");
  for (const p of pages) {
    if (!p.texte) continue;
    const nom = p.module ? "module" : p.chemin.split("/").pop();
    const lignes = p.texte.split("\n").map((x) => x.trim()).filter(Boolean);
    if (!p.module && !REPERES_MA.test(p.texte)) (sansRepereOk ? info : aw)(`${nom} : aucun repère marocain (DH, CGNC, loi/dahir, institution, ville, entreprise marocaine)${sansRepereOk ? " — normal pour cette matière" : " → exemples chiffrés en DH, textes et institutions du Maroc"}`);
    let n = 0;
    for (const [re, conseil] of AUTRE_SYSTEME) {
      for (const ligne of lignes) {
        if (!re.test(ligne)) continue;
        const extrait = ligne.length > 140 ? ligne.slice(Math.max(0, ligne.search(re) - 50), ligne.search(re) + 90) : ligne;
        if (COMPARAISON.test(ligne)) info(`${nom} : ${conseil.split(" → ")[0]} cité en comparaison — « ${extrait} »`);
        else aw(`${nom} : ${conseil} — « ${extrait} »`);
        if (++n >= 6) break;
      }
      if (n >= 6) { info(`${nom} : autres occurrences non listées`); break; }
    }
    let d = 0;
    for (const m of p.texte.matchAll(CHIFFRE_DATE)) {
      if (+m[2] >= ANNEE - 1) continue;
      // Rappel historique assumé (« la réforme engagée par la loi de finances 2023, achevée en
      // 2026 », « avant la LF 2025 ») : déjà présenté comme passé, rien à vérifier.
      const phrase = p.texte.slice(Math.max(0, m.index - 120), m.index + m[0].length + 120);
      if (/réforme|engag|achev|introdui|instaur|depuis|avant la|jusqu'en|transitoire|ancien/i.test(phrase) && new RegExp(`${ANNEE}|désormais|aujourd'hui`).test(phrase)) continue;
      if (/\bavant (?:la )?(?:loi de finances|LF)\b/i.test(phrase)) continue;
      if (++d > 3) break;
      aw(`${nom} : chiffre daté de ${m[2]} — « ${m[0].trim().slice(0, 110)} » → confirmer qu'il est toujours en vigueur en ${ANNEE} (source officielle datée) ou le présenter comme historique`);
    }
  }
  if (L.length === debutMa + 2) L.push("  ✅ ancré dans le système marocain, aucun marqueur d'un autre système");

  const total = pages.filter((p) => !p.status || p.status === 200).length;
  console.log(`\n# ${cible} — ${R.chemin} (${total} page(s) : module + ${total - 1} chapitre(s))`);
  console.log(L.join("\n"));
  console.log(`\n=> ${erreurs ? `❌ ${erreurs} erreur(s) à corriger` : "✅ aucune erreur"}${alertes ? ` · ⚠️ ${alertes} point(s) à vérifier` : ""}`);
  console.log("   À faire à la main (le script ne peut pas le juger) : checklist §1.9 de BANQUE_PROMPTS.md.");
  return erreurs ? 1 : 0;
}

let code = 0;
for (const c of cibles) code |= await controler(c);
process.exit(code);
