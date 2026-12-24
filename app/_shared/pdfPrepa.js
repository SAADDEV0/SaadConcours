import { iconHtml } from "./icons";
import { formatPrix, produitImage } from "../../lib/boutique";
import { LECTEUR_VIDEO, LIEN_ABONNEMENT, marquerVideoVue, proposerVideoPdf, VIDEO_ANNONCE } from "../../lib/videoAnnonce";

// Fenêtre « Ton PDF se prépare… » (idée validée par Saad, 21 déc. 2026).
// Le PDF est fabriqué dans le navigateur et prend quelques secondes : la
// fenêtre occupe ce temps au lieu d'un bouton figé, puis propose UNE suite
// utile au même module :
//   - le cahier de préparation, quand le module ou le Master en a un ;
//   - sinon l'examen blanc du module (cours), ou le générateur de concours ;
//   - pour un sujet du TAFEM, le même sujet à refaire avec chrono et note.
// Sous cette suite, la dernière vidéo YouTube est proposée une seule fois par
// élève (24 déc. 2026). Toujours libre : ne JAMAIS faire attendre le PDF contre
// une vue, YouTube interdit de récompenser le visionnage (vidéo ou chaîne
// retirée). Voir recettes/site.md, X6.
// Règles (promotion discrète) : ouverte seulement après un clic sur
// « Télécharger », jamais de pub dedans (interdit par AdSense/Ezoic dans une
// fenêtre), le téléchargement n'attend jamais l'élève, et elle se ferme d'un
// geste (croix, Échap, clic à côté) ou toute seule quelques secondes après.

const AUTO_CLOSE_MS = 9000;

const TEXTES = {
  fr: {
    prep: "Ton PDF se prépare…",
    prepSub: "Quelques secondes, le fichier est fabriqué pour toi.",
    pret: "Ton PDF est prêt",
    pretSub: "Le téléchargement a commencé.",
    erreur: "Le PDF n'a pas pu être préparé",
    erreurSub: "Vérifie ta connexion, puis clique de nouveau sur « Télécharger ».",
    fermer: "Fermer",
    cahierKicker: "Pour aller plus loin",
    voirCahier: "Voir le cahier",
    pages: "pages",
    testKicker: "Teste tes connaissances",
    commencer: "Commencer",
    videoKicker: "Nouveau sur YouTube",
    regarder: "Regarder",
    abonner: "S'abonner",
  },
  ar: {
    prep: "ملف PDF قيد التحضير…",
    prepSub: "بضع ثوانٍ، يتم إعداد الملف لك.",
    pret: "ملف PDF جاهز",
    pretSub: "بدأ التحميل.",
    erreur: "تعذّر تحضير ملف PDF",
    erreurSub: "تحقّق من الاتصال، ثم اضغط على «تحميل» من جديد.",
    fermer: "إغلاق",
    cahierKicker: "للتعمّق أكثر",
    voirCahier: "اطّلع على الدفتر",
    pages: "صفحة",
    testKicker: "اختبر معلوماتك",
    commencer: "ابدأ",
    videoKicker: "جديد على يوتيوب",
    regarder: "شاهد",
    abonner: "اشترك",
  },
};

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

// Le cahier réduit à ce que la fenêtre affiche : calculé côté serveur (page.js)
// et passé en props, pour ne pas lire boutique.json au clic.
export function offreCahier(cahier) {
  if (!cahier) return null;
  const ar = cahier.langue === "ar";
  return {
    type: "cahier",
    href: `/boutique/${encodeURIComponent(cahier.id)}`,
    // Cahier de Master : même titre que la carte sur la page (CahierCarte).
    titre: /^Master\b/.test(cahier.matiere || "") && !ar ? `Réussir le concours du ${cahier.matiere}` : cahier.titre,
    contenu: String(cahier.sousTitre || "").split(",")[0].trim(),
    pages: cahier.pages || null,
    prix: formatPrix(cahier.prix, cahier.devise),
    image: produitImage(cahier.couverture),
    ar,
  };
}

export function offreExamen(href, nbChapitres, ar = false) {
  return {
    type: "test",
    href,
    titre: ar ? "الامتحان التجريبي للمادة" : "Examen blanc du module",
    contenu: ar
      ? "أسئلة وتمارين مختارة عشوائياً من دروس المادة، مع نقطتك على 20"
      : `QCM et exercices tirés au hasard${nbChapitres ? ` des ${nbChapitres} chapitres` : ""}, avec ta note sur 20`,
  };
}

export const OFFRE_GENERATEUR = {
  type: "test",
  href: "/concours/generateur",
  titre: "Générateur de concours",
  contenu: "Choisis tes modules : un sujet d'entraînement tiré des vrais concours, avec sa correction",
};

export function offreTafem(annee) {
  return {
    type: "test",
    href: `/tafem/generateur#e=${annee}`,
    titre: `Refaire le TAFEM ${annee}`,
    contenu: "Le sujet dans les conditions du concours, avec chrono et note",
  };
}

function offreHtml(o, t) {
  if (!o) return "";
  if (o.type === "cahier") {
    const lang = o.ar ? ' dir="rtl" lang="ar"' : "";
    return `<a class="pdfp-offre pdfp-offre-cahier" href="${esc(o.href)}">
      ${o.image ? `<img src="${esc(o.image)}" alt="" width="54" height="72" decoding="async">` : ""}
      <span class="pdfp-offre-txt">
        <span class="pdfp-kicker">${iconHtml("book-open", { size: 14 })}${esc(t.cahierKicker)}</span>
        <strong${lang}>${esc(o.titre)}</strong>
        <em>${esc(o.contenu)}${o.pages ? ` · ${esc(o.pages)} ${esc(t.pages)}` : ""}</em>
        <span class="pdfp-offre-cta"><b>${esc(o.prix)}</b><span>${esc(t.voirCahier)} ${iconHtml("arrow-right", { size: 15 })}</span></span>
      </span>
    </a>`;
  }
  return `<a class="pdfp-offre pdfp-offre-test" href="${esc(o.href)}">
    <span class="pdfp-offre-ic" aria-hidden="true">${iconHtml("dice", { size: 20 })}</span>
    <span class="pdfp-offre-txt">
      <span class="pdfp-kicker">${esc(t.testKicker)}</span>
      <strong>${esc(o.titre)}</strong>
      <em>${esc(o.contenu)}</em>
      <span class="pdfp-offre-cta"><span>${esc(t.commencer)} ${iconHtml("arrow-right", { size: 15 })}</span></span>
    </span>
  </a>`;
}

function videoHtml(t, ar) {
  const v = VIDEO_ANNONCE;
  return `<div class="pdfp-video">
    <button type="button" class="pdfp-video-img" data-lire-video aria-label="${esc(`${t.regarder} (${v.duree})`)}">
      <img src="${esc(v.image)}" alt="" width="560" height="315" decoding="async">
      <span class="pdfp-video-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg></span>
    </button>
    <div class="pdfp-offre-txt">
      <span class="pdfp-kicker">${esc(t.videoKicker)}</span>
      <strong>${esc(v.invitePdf[ar ? "ar" : "fr"])}</strong>
      <span class="pdfp-video-btns">
        <button type="button" data-lire-video>${esc(t.regarder)}</button>
        <a href="${esc(LIEN_ABONNEMENT)}" target="_blank" rel="noopener">${esc(t.abonner)}</a>
      </span>
    </div>
  </div>`;
}

let ouverte = null;

// Lance `tache` (la fabrication + l'enregistrement du PDF) sous la fenêtre.
// Renvoie la promesse de la tâche : les boutons gardent leur propre gestion
// d'erreur et d'état « désactivé ». `offre` peut être une promesse (liste des
// concours : le sujet n'est connu qu'après lecture de concours.json) : la
// fenêtre s'ouvre tout de suite et la carte s'ajoute dès qu'elle est connue.
export async function avecFenetrePdf(tache, { offre = null, ar = false, video = true } = {}) {
  if (typeof document === "undefined") return tache();
  ouverte?.fermer();
  const t = TEXTES[ar ? "ar" : "fr"];

  const racine = document.createElement("div");
  racine.className = "pdfp-voile";
  racine.innerHTML = `<div class="pdfp" role="dialog" aria-modal="true" aria-labelledby="pdfpTitre" tabindex="-1"${ar ? ' dir="rtl" lang="ar"' : ""}>
    <button type="button" class="pdfp-x" aria-label="${esc(t.fermer)}">${iconHtml("x", { size: 18 })}</button>
    <div class="pdfp-etat">
      <span class="pdfp-ic" aria-hidden="true">${iconHtml("file-pdf", { size: 22 })}</span>
      <div>
        <strong id="pdfpTitre" aria-live="polite">${esc(t.prep)}</strong>
        <span class="pdfp-sub">${esc(t.prepSub)}</span>
      </div>
    </div>
    <div class="pdfp-barre" aria-hidden="true"><span></span></div>
    ${offre && typeof offre.then !== "function" ? offreHtml(offre, t) : ""}
    ${video && proposerVideoPdf() ? videoHtml(t, ar) : ""}
  </div>`;
  document.body.appendChild(racine);

  const boite = racine.querySelector(".pdfp");
  const titre = racine.querySelector("#pdfpTitre");
  const sous = racine.querySelector(".pdfp-sub");
  const icone = racine.querySelector(".pdfp-ic");
  let minuterie = null;
  const blocVideo = racine.querySelector(".pdfp-video");
  let survol = false;
  let lecture = false;

  function fermer() {
    clearTimeout(minuterie);
    document.removeEventListener("keydown", onKey);
    racine.classList.add("pdfp-sort");
    setTimeout(() => racine.remove(), 180);
    if (ouverte === controle) ouverte = null;
  }
  function onKey(e) {
    if (e.key === "Escape") fermer();
  }
  function armerFermeture() {
    clearTimeout(minuterie);
    if (!survol && !lecture) minuterie = setTimeout(fermer, AUTO_CLOSE_MS);
  }
  const controle = { fermer };
  ouverte = controle;
  if (offre && typeof offre.then === "function") {
    offre
      .then((o) => {
        if (!o || !racine.isConnected) return;
        if (blocVideo) blocVideo.insertAdjacentHTML("beforebegin", offreHtml(o, t));
        else boite.insertAdjacentHTML("beforeend", offreHtml(o, t));
      })
      .catch(() => {});
  }

  // La vidéo se lit dans la fenêtre, pendant que le PDF se télécharge. Elle ne
  // se ferme plus toute seule : l'élève la quitte quand il veut.
  function lireVideo() {
    lecture = true;
    clearTimeout(minuterie);
    boite.classList.add("pdfp-lecture");
    blocVideo.innerHTML = `<div class="pdfp-video-cadre"><iframe src="${esc(LECTEUR_VIDEO)}" title="${esc(VIDEO_ANNONCE.titre)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
      <span class="pdfp-video-btns"><a href="${esc(LIEN_ABONNEMENT)}" target="_blank" rel="noopener">${esc(t.abonner)}</a></span>`;
    boite.focus({ preventScroll: true });
    marquerVideoVue();
  }

  racine.addEventListener("click", (e) => {
    if (e.target.closest("[data-lire-video]")) {
      lireVideo();
      return;
    }
    if (e.target === racine || e.target.closest(".pdfp-x")) fermer();
  });
  // Pas de fermeture automatique pendant que l'élève lit ou touche la fenêtre.
  boite.addEventListener("pointerenter", () => {
    survol = true;
    clearTimeout(minuterie);
  });
  boite.addEventListener("pointerleave", () => {
    survol = false;
    if (racine.classList.contains("pdfp-fini")) armerFermeture();
  });
  document.addEventListener("keydown", onKey);
  requestAnimationFrame(() => {
    racine.classList.add("pdfp-entre");
    boite.focus({ preventScroll: true });
  });

  try {
    const res = await tache();
    racine.classList.add("pdfp-fini");
    titre.textContent = t.pret;
    sous.textContent = t.pretSub;
    icone.innerHTML = iconHtml("check-circle", { size: 22 });
    armerFermeture();
    return res;
  } catch (err) {
    racine.classList.add("pdfp-fini", "pdfp-erreur");
    titre.textContent = t.erreur;
    sous.textContent = t.erreurSub;
    icone.innerHTML = iconHtml("alert", { size: 22 });
    throw err;
  }
}
