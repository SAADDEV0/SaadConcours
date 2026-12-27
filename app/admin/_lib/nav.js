// Navigation de la console : menu latéral, fil d'Ariane et palette de
// commandes lisent tous cette liste. `couleur` : teinte de la pastille
// d'icône du menu (classes .esp-c-* de globals.css, comme le site).

export const NAV = [
  {
    label: null,
    items: [{ couleur: "indigo", href: "/admin", icon: "home", label: "Tableau de bord", exact: true }],
  },
  {
    label: "Contenu",
    items: [
      { couleur: "indigo", href: "/admin/concours", icon: "book", label: "Concours Master", badge: "concours" },
      { couleur: "teal", href: "/admin/cours", icon: "notebook", label: "Cours Licence" },
      { couleur: "violet", href: "/admin/droit", icon: "notebook", label: "Cours Droit" },
      { couleur: "orange", href: "/admin/bac", icon: "graduation", label: "Cours Bac" },
      { couleur: "rose", href: "/admin/evaluations", icon: "quiz", label: "Évaluations" },
      { couleur: "gold", href: "/admin/blog", icon: "news", label: "Blog" },
      { couleur: "sky", href: "/admin/annonces", icon: "megaphone", label: "Concours ouverts", badge: "news" },
      { couleur: "green", href: "/admin/boutique", icon: "bag", label: "Boutique" },
      { couleur: "violet", href: "/admin/nouvelle-methode", icon: "sparkles", label: "Nouvelle méthode" },
    ],
  },
  {
    label: "Diffusion",
    items: [
      { couleur: "rose", href: "/admin/social", icon: "share", label: "Studio social" },
      { couleur: "violet", href: "/admin/pdf", icon: "palette", label: "Studio PDF" },
      { couleur: "sky", href: "/admin/abonnes", icon: "users", label: "Abonnés" },
      { couleur: "teal", href: "/admin/commentaires", icon: "mail", label: "Commentaires", badge: "comments" },
    ],
  },
  {
    label: "Pilotage",
    items: [
      { couleur: "indigo", href: "/admin/statistiques", icon: "chart", label: "Statistiques" },
      { couleur: "gold", href: "/admin/monetisation", icon: "coins", label: "Monétisation" },
      { couleur: "orange", href: "/admin/activite", icon: "activity", label: "Activité & corbeille" },
      { couleur: "teal", href: "/admin/reglages", icon: "settings", label: "Réglages" },
    ],
  },
];

export const SUBPAGES = {
  "/admin/concours/editer": "Éditeur",
  "/admin/concours/couverture": "Couverture & qualité",
  "/admin/concours/import": "Import groupé",
  "/admin/cours/editer": "Éditeur",
  "/admin/droit/editer": "Éditeur",
  "/admin/evaluations/editer": "Éditeur",
  "/admin/blog/editer": "Éditeur",
  "/admin/bac/editer": "Éditeur de chapitre",
  "/admin/annonces/editer": "Éditeur",
  "/admin/boutique/editer": "Fiche produit",
};

export const FLAT_NAV = NAV.flatMap((s) => s.items.map((i) => ({ ...i, group: s.label || "Général" })));

export function activeItem(pathname) {
  let best = null;
  for (const item of FLAT_NAV) {
    const match = item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(item.href + "/");
    if (match && (!best || item.href.length > best.href.length)) best = item;
  }
  return best;
}
