// Écrit lib/nouvelleMethode.json : l'état de chaque cours et de chaque cahier
// par rapport à la nouvelle méthode (décembre 2026), lu par la page
// /admin/nouvelle-methode.
//
//   node scripts/nouvelle-methode.mjs
//
// À lancer après chaque cours refait ou ajouté et chaque cahier refait ou
// ajouté, avant le commit. Les deux carnets lus ne sont pas dans le dépôt
// (d'où un fichier commité, et pas une étape de build) :
//   - « cours nouvelle methode.md » (racine) : sections 1 (refaits, complétés),
//     2 (nouveaux) et 3 (non refaits, plus la 2ème Bac) ;
//   - Desktop\EnvoiPDF\web\notes-maj.js : éditions `refait: true` et liste
//     CAHIERS_ANCIENS, avec la même règle que l'app EnvoiPdf (etatOf).
// Le script s'arrête sans rien écrire si un cours ou un cahier est introuvable,
// en double ou absent des carnets.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { prepaModuleHref } from "../lib/prepa.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CARNET_COURS = join(ROOT, "cours nouvelle methode.md");
const CARNET_CAHIERS = process.env.NOTES_MAJ || join(ROOT, "..", "EnvoiPDF", "web", "notes-maj.js");
const SORTIE = join(ROOT, "lib", "nouvelleMethode.json");

const erreurs = [];
for (const f of [CARNET_COURS, CARNET_CAHIERS]) {
  if (!existsSync(f)) {
    console.error(`Introuvable : ${f}`);
    process.exit(1);
  }
}
const data = (nom) => JSON.parse(readFileSync(join(ROOT, "public", "data", `${nom}.json`), "utf8"));

/* ------------------------------ Cours ------------------------------ */

const licence = data("cours");
const droit = data("droit");
const prepa = data("prepa");
const editer = (section, id) => `/admin/${section}/editer?id=${encodeURIComponent(id)}`;

// Fiche du site pour un id : espace, adresses.
function ficheCours(id) {
  if (licence.some((c) => c.id === id)) return { espace: "Économie-Gestion", href: `/cours/${encodeURIComponent(id)}`, edit: editer("cours", id) };
  const d = droit.find((c) => c.id === id);
  if (d) return { espace: d.langue === "ar" ? "Droit AR" : "Droit FR", href: `/droit/${encodeURIComponent(id)}`, edit: editer("droit", id) };
  const p = prepa.find((c) => c.id === id);
  if (p) return { espace: `Prépa ${p.option.toUpperCase()}`, href: prepaModuleHref(p) };
  return null;
}

const nombre = (s) => Number(String(s).replace(/\D/g, ""));
const cours = [];
let section = 0;
let etat = null;
let bac = false;
for (const ligne of readFileSync(CARNET_COURS, "utf8").split(/\r?\n/)) {
  const h2 = ligne.match(/^## (\d)\./);
  if (h2) {
    section = Number(h2[1]);
    etat = { 1: "refait", 2: "nouveau", 3: "ancien" }[section];
    bac = false;
  } else if (/^## /.test(ligne)) {
    section = 0;
  } else if (/^### /.test(ligne)) {
    if (section === 1) etat = /^### Complétés/.test(ligne) ? "complete" : "refait";
    bac = /^### 2ème Bac/.test(ligne);
  }
  if (!section || !/^\| *(✅|⬜)/.test(ligne)) continue;
  const c = ligne.split("|").slice(1, -1).map((s) => s.trim().replace(/^`|`$/g, ""));
  if (bac) {
    const [ok, nom, href, chapitres, mots, exercices, qcm, resume] = c;
    cours.push({ id: href, nom, espace: "2ème Bac", semestre: "", etat: ok === "✅" ? "refait" : "ancien", href, edit: "/admin/bac", chapitres: nombre(chapitres), mots: nombre(mots), exercices: nombre(exercices), qcm: nombre(qcm), resume: nombre(resume) });
    continue;
  }
  const id = section === 3 ? c[3] : c[4];
  const fiche = ficheCours(id);
  if (!fiche) {
    erreurs.push(`cours introuvable sur le site : ${id} (${c[1]})`);
    continue;
  }
  const base = { id, nom: c[1], semestre: /^S\d/.test(c[2]) ? c[2] : "", etat, ...fiche };
  if (section === 3) cours.push({ ...base, chapitres: nombre(c[4]), mots: nombre(c[5]), exercices: nombre(c[6]), qcm: nombre(c[7]), resume: nombre(c[8]) });
  else {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(c[5])) erreurs.push(`date illisible : ${id} (${c[5]})`);
    cours.push({ ...base, date: c[5], chapitres: nombre(c[7].split("/")[1]), chapitresOk: nombre(c[7].split("/")[0]) });
  }
}

// La 2ème Bac n'a pas de colonne date : jour du dernier chapitre modifié.
const dates = Object.entries(JSON.parse(readFileSync(join(ROOT, "lib", "datesContenu.json"), "utf8")));
for (const c of cours) {
  if (c.espace !== "2ème Bac" || c.etat !== "refait") continue;
  const jours = dates.filter(([k]) => k.startsWith(c.href + "/")).map(([, v]) => v.d).sort();
  if (jours.length) c.date = jours.at(-1);
  else erreurs.push(`aucun chapitre daté : ${c.href}`);
}

const vus = new Set();
for (const c of cours) {
  if (vus.has(c.id)) erreurs.push(`cours en double dans le carnet : ${c.id}`);
  vus.add(c.id);
}
for (const c of [...licence, ...droit.filter((d) => !d.renvoi), ...prepa]) {
  if (c.available && !vus.has(c.id)) erreurs.push(`cours publié absent du carnet : ${c.id}`);
}

/* ------------------------------ Cahiers ------------------------------ */

// Même nom, quelles que soient la casse et l'apostrophe.
const cle = (s) => String(s).normalize("NFC").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();
const { NOTES_MAJ, CAHIERS_ANCIENS } = new Function(`${readFileSync(CARNET_CAHIERS, "utf8")}\nreturn { NOTES_MAJ, CAHIERS_ANCIENS };`)();
const notes = new Map(Object.entries(NOTES_MAJ).map(([n, l]) => [cle(n), l]));
const anciens = new Map(Object.entries(CAHIERS_ANCIENS).map(([n, r]) => [cle(n), r]));

const cahiers = data("boutique").map((p) => {
  const nom = p.titre.replace(/^(cahier de préparation|دفتر التحضير)\s*[—–:-]\s*/i, "");
  const editions = notes.get(cle(nom)) || [];
  const neuve = editions.find((e) => e.refait);
  const ancien = anciens.has(cle(nom));
  const etatCahier = neuve ? "refait" : ancien ? "ancien" : "nouveau";
  const lie = p.cours ? cours.find((c) => c.id === p.cours) : null;
  if (p.cours && !lie) erreurs.push(`cahier ${p.id} : cours ${p.cours} absent du carnet`);
  return {
    id: p.id,
    nom,
    espace: p.niveau === "master" ? "Master" : lie?.espace || "Autre",
    semestre: nom.match(/\((S\d)\)/)?.[1] || lie?.semestre || "",
    etat: etatCahier,
    date: neuve ? neuve.date : ancien ? undefined : p.dateAjout,
    corrige: etatCahier === "ancien" ? editions[0]?.date : undefined,
    remarque: (etatCahier === "ancien" && anciens.get(cle(nom))) || undefined,
    changements: neuve?.changements,
    pages: p.pages,
    cours: lie ? { id: lie.id, nom: lie.nom, etat: lie.etat } : undefined,
    href: `/boutique/${encodeURIComponent(p.id)}`,
    edit: editer("boutique", p.id),
  };
});
const noms = new Set(cahiers.map((c) => cle(c.nom)));
for (const n of [...notes.keys(), ...anciens.keys()]) if (!noms.has(n)) erreurs.push(`cahier du carnet absent de la boutique : ${n}`);

/* ------------------------------ Sortie ------------------------------ */

if (erreurs.length) {
  console.error(`Rien n'est écrit, ${erreurs.length} problème(s) :\n- ${erreurs.join("\n- ")}`);
  process.exit(1);
}
const lignes = (l) => `[\n${l.map((x) => JSON.stringify(x)).join(",\n")}\n]`;
writeFileSync(SORTIE, `{"cours":${lignes(cours)},\n"cahiers":${lignes(cahiers)}}\n`);
const compte = (l) => Object.entries(Object.groupBy(l, (x) => x.etat)).map(([k, v]) => `${v.length} ${k}`).join(", ");
console.log(`lib/nouvelleMethode.json : ${cours.length} cours (${compte(cours)}) ; ${cahiers.length} cahiers (${compte(cahiers)})`);
