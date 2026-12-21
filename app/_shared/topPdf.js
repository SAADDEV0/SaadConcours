import { iconHtml } from "./icons";

// « Les plus téléchargés cette semaine » sur l'accueil (app/page.js, section
// #topPdf). L'accueil est prérendu : le classement est lu dans le navigateur,
// quand le bloc approche de l'écran, à partir de deux fichiers mis en cache :
//   - /api/top-pdf : « kind:id » + nombre de téléchargements sur 7 jours
//     (D1, gardé une heure par Cloudflare) ;
//   - /top-pdf-titres.json : titre, sous-titre et lien de chaque PDF publié
//     (fichier statique du build).
// Moins de MIN éléments connus (site neuf, panne) : le bloc disparaît.

const NB = 6;
const MIN = 3;
// En dessous, le nombre ne rassure personne : on ne l'affiche pas.
const SEUIL_COMPTE = 10;

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

function ligne({ titre, sous, href, n }, rang) {
  const compte = n >= SEUIL_COMPTE ? `<span>${n} téléchargements</span>` : "";
  return `<a class="sp-row hx-top-row" href="${esc(href)}">
    <span class="hx-top-rank">${rang}</span>
    <span class="sp-row-main">
      <span class="sp-row-title"><bdi>${esc(titre)}</bdi></span>
      <span class="sp-row-meta"><span>${esc(sous)}</span>${compte}</span>
    </span>
    <span class="hx-top-ic" aria-hidden="true">${iconHtml("file-pdf", { size: 18 })}</span>
  </a>`;
}

async function charger(section) {
  const liste = section.querySelector(".hx-top-list");
  try {
    const [top, titres] = await Promise.all([
      fetch("/api/top-pdf").then((r) => (r.ok ? r.json() : { items: [] })),
      fetch("/top-pdf-titres.json").then((r) => (r.ok ? r.json() : {})),
    ]);
    const items = [];
    for (const { k, n } of top.items || []) {
      const t = titres[k];
      if (!t) continue; // contenu retiré, ou évaluation (section cachée)
      items.push({ titre: t[0], sous: t[1], href: t[2], n });
      if (items.length === NB) break;
    }
    if (items.length < MIN) throw new Error("trop peu");
    liste.innerHTML = items.map((it, i) => ligne(it, i + 1)).join("");
    liste.removeAttribute("aria-busy");
  } catch {
    section.hidden = true;
  }
}

export function initTopPdf() {
  const section = document.getElementById("topPdf");
  if (!section || section.dataset.init) return;
  section.dataset.init = "1";
  if (!("IntersectionObserver" in window)) {
    charger(section);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      charger(section);
    },
    { rootMargin: "600px 0px" },
  );
  io.observe(section);
}
