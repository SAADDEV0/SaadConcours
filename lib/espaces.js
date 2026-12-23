// Registre des espaces du site — la seule liste à toucher pour ajouter une
// section.
//
// Le header, le menu du téléphone, la barre d'espace (sous le header), le
// pied de page et le « Je prépare… » de l'accueil lisent tous ce fichier. Aucun de ces composants ne connaît les
// espaces par leur nom.
//
// Un espace = un public (lycéen, étudiant de licence, candidat au master…),
// pas un type de contenu. Chaque espace a :
//   key       identifiant stable (retenu dans le navigateur : sc_espace) ;
//   label     nom court du header (« Licence ») ;
//   long      nom complet (barre d'espace, menu, pied de page) ;
//   audience  à qui il s'adresse (« Lycée »), au-dessus du titre de sa
//             section sur l'accueil ;
//   couleur   couleur de repère de l'espace : indigo, orange, teal, gold,
//             rose, sky ou violet (classes .esp-c-* de globals.css). Jamais rouge ni vert,
//             réservés aux corrections et aux bonnes réponses ;
//   desc      une ligne sous le nom (menu, accueil) ; peut être une fonction
//             des contenus publiés (Set), quand les onglets s'ouvrent un à un ;
//   hub       page d'entrée de l'espace ;
//   tabs      onglets de la barre d'espace : { label, href, keys, contenu? }
//             où `keys` sont les valeurs de `active` passées à chromeHtml()
//             par les pages de cet onglet, et `contenu` la clé de
//             lib/contenusPublies.mjs sans laquelle l'onglet reste caché ;
//   cours / sujets / entrainement
//             destinations des onglets « Cours », « Sujets » et « QCM » de
//             la barre du bas, plus lus depuis son retrait (2026-10-10) ;
//   enabled   false pour retirer l'espace du site. Un espace vide (aucun
//             onglet visible) n'apparaît nulle part, même à true : une
//             rubrique « bientôt » est exactement ce que la relecture
//             AdSense sanctionne (BANQUE_PROMPTS §1.6).
//
// Recette complète pour ajouter un espace : BANQUE_PROMPTS.md, « Ajouter une
// section ».

export const ESPACES = [
  // Refonte « en plus léger » (2026-12-03) : un niveau par étape dans le
  // header (Bac · Post-bac · Prépa · Licence · Master), et dans chaque niveau des onglets
  // rangés toujours dans le même ordre : les cours, puis les sujets, puis les
  // cahiers. La Licence d'excellence (concours d'accès en S5) n'est plus un
  // niveau à part : c'est un onglet de la Licence. Chaque niveau a sa
  // couleur et son icône (`icone`, nom de app/_shared/icons.js) : on le
  // reconnaît d'un coup d'œil dans le header, le menu et l'accueil. Chaque
  // onglet a aussi son icône.
  {
    key: "bac",
    label: "Bac",
    long: "Bac Éco & Gestion",
    audience: "Lycée",
    couleur: "orange",
    icone: "backpack",
    desc: "Cours du 2ᵉ Bac chapitre par chapitre, exercices corrigés et examens nationaux.",
    hub: "/bac/2bac",
    tabs: [
      { label: "Cours", href: "/bac/2bac", keys: ["bac"], icone: "book-open" },
      { label: "Examens nationaux", href: "/bac/2bac#examens", keys: [], icone: "file-pen" },
    ],
    cours: "/bac/2bac",
    sujets: "/bac/2bac#examens",
    entrainement: "/bac/2bac",
    enabled: true,
  },
  {
    // Post-bac : le TAFEM (accès aux ENCG), rouvert le 2026-12-22 à la demande de
    // Saad. Le concours seulement : pas de cours ENCG (un seul cours par matière).
    key: "postbac",
    label: "Post-bac",
    long: "Post-bac · TAFEM",
    audience: "Après le Bac",
    couleur: "violet",
    icone: "trophy",
    desc: "Le TAFEM, concours d'accès aux ENCG : une méthode par type de question, des sujets réels expliqués et un générateur de tests.",
    hub: "/tafem",
    tabs: [
      { label: "Guide et méthodes", href: "/tafem", keys: ["tafem"], contenu: "tafem", icone: "compass" },
      { label: "Sujets corrigés", href: "/tafem#sujets", keys: ["tafem-sujets"], contenu: "tafem", icone: "file-pen" },
      { label: "Générateur", href: "/tafem/generateur", keys: ["tafem-generateur"], contenu: "tafem", icone: "dice" },
    ],
    cours: "/tafem",
    sujets: "/tafem#sujets",
    entrainement: "/tafem/generateur",
    enabled: true,
  },
  {
    // Classes prépa économiques et commerciales : cours ECT et ECS séparés
    // (jamais mélangés), puis les sujets réels du CNAEM (accès aux ENCG).
    key: "prepa",
    label: "Prépa",
    long: "Prépa ECT / ECS",
    audience: "Classes prépa · CPGE",
    couleur: "sky",
    icone: "target",
    desc: "Sujets réels du CNAEM (accès aux ENCG) avec corrigés détaillés, et cours séparés pour la prépa ECT et la prépa ECS.",
    hub: "/concours/cnaem",
    tabs: [
      { label: "Cours ECT", href: "/prepa/ect", keys: ["prepa-ect"], contenu: "prepa-cours-ect", icone: "book-open" },
      { label: "Cours ECS", href: "/prepa/ecs", keys: ["prepa-ecs"], contenu: "prepa-cours-ecs", icone: "book-open" },
      { label: "Sujets du CNAEM", href: "/concours/cnaem", keys: ["concours-cnaem"], contenu: "concours-cnaem", icone: "file-pen" },
    ],
    cours: "/prepa/ect",
    sujets: "/concours/cnaem",
    entrainement: "/concours/cnaem",
    enabled: true,
  },
  {
    // Licence FSJES : économie-gestion (/cours) et Droit (/droit), puis les
    // concours de licence d'excellence (après le DEUG) et les cahiers.
    key: "licence",
    label: "Licence",
    long: "Licence FSJES",
    audience: "Université · FSJES",
    couleur: "teal",
    icone: "school",
    desc: (ouverts) =>
      ouverts.has("droit-cours")
        ? "Cours d'économie, de gestion et de droit du S1 au S6, et sujets des concours de licence d'excellence."
        : "Cours d'économie et de gestion du S1 au S6, et sujets des concours de licence d'excellence.",
    hub: "/cours",
    tabs: [
      { label: "Économie-gestion", href: "/cours", keys: ["cours"], icone: "chart" },
      // ⁨…⁩ isolent l'arabe : sans eux, le « · » passe du mauvais côté.
      { label: "Droit · ⁨القانون⁩", href: "/droit", keys: ["droit"], contenu: "droit-cours", icone: "scale" },
      { label: "Licence d'excellence", href: "/concours/licence-excellence", keys: ["concours-le"], icone: "trophy" },
      { label: "QCM", href: "/evaluation", keys: [], contenu: "qcm", icone: "check-circle" },
      { label: "Cahiers", href: "/boutique", keys: [], contenu: "boutique", icone: "library" },
    ],
    cours: "/cours",
    sujets: "/concours/licence-excellence",
    entrainement: "/evaluation",
    enabled: true,
  },
  {
    key: "master",
    label: "Master",
    long: "Concours Master",
    audience: "Après la licence",
    couleur: "indigo",
    icone: "grad",
    desc: (ouverts) =>
      ouverts.has("concours-droit")
        ? "Sujets réels des concours d'accès des FSJES et ENCG, en économie-gestion et en droit, avec corrigés détaillés."
        : "Sujets réels des concours d'accès des FSJES et ENCG, avec corrigés détaillés.",
    hub: "/concours",
    tabs: [
      // Cours de Master (lib/master.js), construits en silence : MASTER_LANCE, lib/contenusPublies.mjs.
      { label: "Cours", href: "/master/cours", keys: ["master-cours"], contenu: "master-cours", icone: "book-open" },
      { label: "Sujets", href: "/concours", keys: ["concours"], icone: "file-pen" },
      // Générateur : sujet d'entraînement tiré au hasard des vrais concours (app/concours/generateur).
      { label: "Générateur", href: "/concours/generateur", keys: ["concours-generateur"], icone: "dice" },
      // Masters de droit (niveau master_droit, lib/concoursNiveaux.js).
      { label: "Masters de droit", href: "/concours/droit", keys: ["concours-droit"], contenu: "concours-droit", icone: "scale" },
      { label: "Concours blancs", href: "/evaluation", keys: [], contenu: "qcm", icone: "check-circle" },
      { label: "Cahiers", href: "/boutique", keys: [], contenu: "boutique", icone: "library" },
      { label: "Guides", href: "/blog", keys: [], icone: "compass" },
    ],
    cours: "/cours",
    sujets: "/concours",
    entrainement: "/evaluation",
    enabled: true,
  },
];

// Ancien espace « Licence d'excellence » : ses pages appartiennent désormais à
// la Licence (onglet ci-dessus). Gardé ici pour les sc_espace déjà retenus.
export const ESPACES_FUSIONNES = { excellence: "licence" };

// Outils communs à tous les espaces : affichés à droite des espaces dans le
// header, dans leur propre groupe du menu. `couleur` (facultatif) : comme
// pour un espace, teinte le contenu de ses pages ; sans couleur, l'indigo.
// `contenu` : comme pour un onglet, l'outil reste caché sans ce contenu.
export const OUTILS = [
  { key: "eval", label: "QCM", couleur: "rose", icone: "check-circle", long: "QCM et concours blancs", desc: "S'entraîner module par module, corrigé à chaque question", href: "/evaluation", contenu: "qcm" },
  // Plan comptable marocain (lib/planComptable.js), lancé le 2026-11-22 : un outil
  // de référence pour la Licence, le Bac et les concours, visible dans le header
  // de toutes les pages à la demande de Saad (« un peu bien visible »).
  { key: "pcge", label: "Plan comptable", couleur: "violet", icone: "calculator", long: "Plan comptable marocain (PCGE)", desc: "Tous les comptes, classe par classe, avec recherche par numéro", href: "/plan-comptable" },
  { key: "blog", label: "Guides", couleur: "gold", icone: "compass", long: "Guides et méthode", desc: "Facultés, méthode, choix du master", href: "/blog" },
];

// Contenus publiés, calculés au build (lib/contenusPublies.mjs, inscrits par
// next.config.mjs). Un onglet qui porte `contenu` n'apparaît que si ce
// contenu est publié ; un espace sans onglet visible n'apparaît pas, et son
// hub devient son premier onglet visible si le hub prévu n'en est pas un.
const OUVERTS = new Set(String(process.env.SC_CONTENUS || "").split(",").filter(Boolean));

function ouvrir(e) {
  if (!e.enabled) return null;
  const tabs = e.tabs.filter((t) => !t.contenu || OUVERTS.has(t.contenu));
  if (!tabs.length) return null;
  const hub = tabs.some((t) => t.href === e.hub) ? e.hub : tabs[0].href;
  return { ...e, tabs, hub, desc: typeof e.desc === "function" ? e.desc(OUVERTS) : e.desc };
}

export const ESPACES_ACTIFS = ESPACES.map(ouvrir).filter(Boolean);

export const OUTILS_ACTIFS = OUTILS.filter((o) => !o.contenu || OUVERTS.has(o.contenu));

// Un contenu à onglet (cours de Droit, masters de droit, QCM) est-il publié ?
export function contenuOuvert(cle) {
  return OUVERTS.has(cle);
}

// Espace d'une page, d'après le `active` passé à chromeHtml(). L'onglet
// d'origine d'une clé partagée (« eval » n'est l'onglet d'aucun espace en
// propre) reste sans espace : la page n'affiche pas de barre d'espace.
export function espaceOfActive(active) {
  if (!active) return null;
  return ESPACES_ACTIFS.find((e) => e.tabs.some((t) => t.keys.includes(active))) || null;
}

// Classe CSS qui pose les couleurs de l'espace (--esp, --esp-fill, --esp-tint).
export function espaceClass(espace) {
  return `esp-c-${espace?.couleur || "indigo"}`;
}

// Couleur du contenu d'une page, d'après son `active` : celle de son espace,
// sinon celle de l'outil (QCM), sinon l'indigo de la marque. chromeHtml() la
// pose en data-couleur, globals.css repeint le contenu (« Couleur de page »).
export function couleurOfActive(active) {
  return espaceOfActive(active)?.couleur || OUTILS.find((o) => o.key === active)?.couleur || (active === "boutique" ? "green" : "indigo");
}

export function espaceByKey(key) {
  return ESPACES_ACTIFS.find((e) => e.key === key) || null;
}

// Espace déduit d'une adresse : sert à retenir l'espace du visiteur
// (sc_espace) quand il ouvre un hub, et à migrer l'ancien sc_cours.
export function espaceOfPath(path) {
  const p = String(path || "").replace(/\/+$/, "") || "/";
  let best = null;
  for (const e of ESPACES_ACTIFS) {
    for (const href of [e.hub, ...e.tabs.map((t) => t.href)]) {
      const h = href.split("#")[0];
      if (h === "/evaluation" || h === "/blog" || h === "/boutique" || h === "/cours" && e.key !== "licence") continue; // partagés
      if ((p === h || p.startsWith(h + "/")) && (!best || h.length > best.len)) best = { e, len: h.length };
    }
  }
  return best?.e || null;
}
