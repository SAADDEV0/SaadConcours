"use client";

// Design « Cahier » des PDF générés au téléchargement (décembre 2026,
// maquette docs/maquette-design-pdf.html) : chaque PDF prend la couleur de sa
// catégorie sur le site (categoryStyle.js), le vrai logo du site (toque +
// livre sur le dégradé indigo → violet) dans l'en-tête, sur la page de garde
// et dans le filigrane, un bandeau de couleur en haut de page et un numéro de
// page en pastille. Les trois générateurs (coursPdf, concoursPdf,
// evaluationPdf) passent par cahierBranding() puis addCahierFurniture() quand
// branding.cahier est vrai ; « Design : Classique » dans les réglages
// (pdfDesign) rend l'ancien habillage de pdfTheme.js.
//
// Tout est dessiné avec ce que jsPDF sait faire (rect, roundedRect, line,
// circle, texte, images) ; le logo est l'icône PNG du site, le filigrane une
// image PNG préparée une fois sur un <canvas> (jsPDF ne sait pas tourner un
// bloc logo + texte d'un seul tenant).

import { coursCatStyle, concoursCatStyle } from "./categoryStyle";
import { drawLogoMark, firstFurniturePage, sanitizePdfText } from "./pdfTheme";
import { hasArabic } from "./pdfArabic";

const SITE_URL = "https://www.saadconcours.space";
const SITE_HOST = "www.saadconcours.space";

const INK = [29, 29, 31];
const DIM = [91, 95, 107];
const FAINT = [138, 143, 156];
const RULE = [225, 228, 235];

// Même teintes que les pastilles du site (globals.css, --c-*-fill / --c-* /
// --c-*-tint en thème clair).
const COULEURS = {
  teal: { fill: "#0d9488", dark: "#0f766e", tint: "#e3f7f3" },
  gold: { fill: "#ca8a04", dark: "#a16207", tint: "#fdf6dc" },
  sky: { fill: "#0284c7", dark: "#0369a1", tint: "#e4f3fc" },
  violet: { fill: "#9333ea", dark: "#7e22ce", tint: "#f4ebfe" },
  orange: { fill: "#ea580c", dark: "#c2410c", tint: "#fff1e6" },
  rose: { fill: "#db2777", dark: "#be185d", tint: "#fdeef5" },
  indigo: { fill: "#4f46e5", dark: "#4338ca", tint: "#ecebff" },
  green: { fill: "#16a34a", dark: "#15803d", tint: "#e6f7ec" },
};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

export function cahierPalette(couleur) {
  const c = COULEURS[couleur] || COULEURS.indigo;
  return { fill: rgb(c.fill), dark: rgb(c.dark), tint: rgb(c.tint) };
}

// Vert des corrigés (encadrés « Réponse », pastille « CORRIGÉ »).
export const CORRIGE = cahierPalette("green");

// ---- couleur de la catégorie --------------------------------------------

export function coursCouleur(cours) {
  if (cours?.category) return coursCatStyle(cours.category).couleur;
  return "indigo"; // cours de droit (droit.json) et prépa : pas de catégorie
}

export function concoursCouleur(c) {
  return concoursCatStyle(c?.categorie).couleur;
}

// Les évaluations n'ont pas de catégorie : on la devine sur le nom du module,
// avec les mêmes familles que les cours (lib/coursTaxonomy.js).
const QUIZ_FAMILLES = [
  [/compta|audit|analytique|contr[ôo]le de gestion|consolidation/i, "compta"],
  [/financ|bours|banc|banque|assurance|tr[ée]sorerie|investissement|math[ée]matiques financi/i, "finance"],
  [/marketing|commerc|vente|distribution|logistique/i, "marketing"],
  [/management|ressources humaines|\bgrh\b|organisation|entrepreneuriat|strat[ée]gi/i, "management"],
  [/statist|[ée]conom[ée]tr|probabilit|analyse|alg[èe]bre|math|recherche op|quantitativ/i, "quant"],
  [/droit|fiscal|juridique|loi\b/i, "droit"],
  [/[ée]conom/i, "economie"],
  [/langue|anglais|fran[çc]ais|m[ée]thodo|communication|culture/i, "methodo"],
];

export function quizCouleur(quiz) {
  const nom = `${quiz?.module || ""} ${quiz?.title || ""}`;
  const famille = QUIZ_FAMILLES.find(([re]) => re.test(nom));
  return famille ? coursCatStyle(famille[1]).couleur : "indigo";
}

// ---- images : logo du site et filigrane -----------------------------------

let brandMarkPromise = null;

// L'icône du site (public/icon-512.png), lue une fois par page.
function loadBrandMark() {
  if (!brandMarkPromise) {
    brandMarkPromise = fetch("/icon-512.png")
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error("icône introuvable"))))
      .then(
        (blob) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          })
      )
      .catch(() => {
        brandMarkPromise = null;
        return null;
      });
  }
  return brandMarkPromise;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

const watermarkCache = new Map();

// Logo + « SaadConcours » + adresse du site, tourné de 35°, sur fond
// transparent. L'opacité (réglage « Filigrane ») est appliquée au dessin par
// jsPDF, pas ici : l'image reste nette et pleine.
async function buildWatermark(markDataUrl) {
  const key = markDataUrl || "vector";
  if (watermarkCache.has(key)) return watermarkCache.get(key);
  const promise = (async () => {
    const px = 6; // pixels par mm
    const logoMm = 30;
    const gapMm = 5;
    const namePx = 17 * px;
    const urlPx = 6 * px;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.font = `bold ${namePx}px Helvetica, Arial, sans-serif`;
    const nameW = ctx.measureText("SaadConcours").width;
    ctx.font = `bold ${urlPx}px Helvetica, Arial, sans-serif`;
    const urlW = ctx.measureText(SITE_HOST).width;
    const W = logoMm * px + gapMm * px + Math.max(nameW, urlW);
    const H = logoMm * px;
    const angle = (-35 * Math.PI) / 180;
    const RW = Math.abs(W * Math.cos(angle)) + Math.abs(H * Math.sin(angle));
    const RH = Math.abs(W * Math.sin(angle)) + Math.abs(H * Math.cos(angle));
    canvas.width = Math.ceil(RW);
    canvas.height = Math.ceil(RH);
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(angle);
    const left = -W / 2;
    if (markDataUrl) {
      const img = await loadImage(markDataUrl);
      ctx.drawImage(img, left, -H / 2, H, H);
    }
    const textX = left + H + gapMm * px;
    const block = namePx * 0.74 + 2.5 * px + urlPx * 0.74;
    const nameBase = -block / 2 + namePx * 0.74;
    ctx.fillStyle = "#4f46e5";
    ctx.font = `bold ${namePx}px Helvetica, Arial, sans-serif`;
    ctx.fillText("SaadConcours", textX, nameBase);
    ctx.fillStyle = "#7c3aed";
    ctx.font = `bold ${urlPx}px Helvetica, Arial, sans-serif`;
    ctx.fillText(SITE_HOST, textX + 1 * px, nameBase + 2.5 * px + urlPx * 0.74);
    return { dataUrl: canvas.toDataURL("image/png"), wMM: canvas.width / px, hMM: canvas.height / px };
  })().catch(() => null);
  watermarkCache.set(key, promise);
  return promise;
}

// Branding du design Cahier : couleur de la catégorie + images. Sans effet
// en design Classique.
export async function cahierBranding(branding, couleur) {
  if (!branding?.cahier) return branding;
  const pal = cahierPalette(couleur);
  const brandMark = branding.logo ? null : await loadBrandMark();
  const watermarkImage = branding.watermarkEnabled === false ? null : await buildWatermark(brandMark);
  return {
    ...branding,
    accentColor: pal.fill,
    accentDark: pal.dark,
    accentTint: pal.tint,
    // Les citations du cours deviennent des encadrés teintés.
    quoteStyle: "box",
    brandMark,
    watermarkImage,
  };
}

// ---- petits outils de dessin ------------------------------------------------

function fontFor(branding, text) {
  return branding.arabicFont && hasArabic(text) ? branding.arabicFont : "helvetica";
}

function clean(branding, text) {
  return sanitizePdfText(text, { arabic: !!branding.arabicFont }).replace(/\s+/g, " ").trim();
}

// Raccourcit `text` avec « … » pour tenir dans `maxW` (police déjà réglée).
function fit(doc, text, maxW) {
  if (maxW <= 0) return "";
  if (doc.getTextWidth(text) <= maxW) return text;
  let t = text;
  while (t.length > 1 && doc.getTextWidth(`${t}…`) > maxW) t = t.slice(0, -1);
  return `${t.trimEnd()}…`;
}

// Le logo : celui téléversé dans la console s'il y en a un, sinon l'icône du
// site, sinon le dessin vectoriel de secours.
export function drawCahierLogo(doc, branding, x, y, size) {
  if (branding.logo) {
    const h = (branding.logo.height / branding.logo.width) * size;
    doc.addImage(branding.logo.dataUrl, branding.logo.format, x, y + (size - h) / 2, size, h, "sc-logo-perso");
  } else if (branding.brandMark) {
    doc.addImage(branding.brandMark, "PNG", x, y, size, size, "sc-logo");
  } else {
    drawLogoMark(doc, x, y, size, [79, 70, 229]);
  }
}

// Pastille arrondie avec texte centré ; renvoie sa largeur.
export function drawPill(doc, { x, yBase, text, size = 7.5, fill, color, font = "helvetica", alignRight = false, padX = 2.8, h = 5 }) {
  doc.setFont(font, "bold");
  doc.setFontSize(size);
  const w = doc.getTextWidth(text) + padX * 2;
  const left = alignRight ? x - w : x;
  doc.setFillColor(...fill);
  doc.roundedRect(left, yBase - h * 0.72, w, h, h / 2, h / 2, "F");
  doc.setTextColor(...color);
  doc.text(text, left + w / 2, yBase, { align: "center" });
  return w;
}

// ---- habillage des pages de contenu ----------------------------------------

// meta : { crumb, title, rtl }
export function addCahierFurniture(doc, branding, meta = {}) {
  const pageCount = doc.internal.getNumberOfPages();
  const first = firstFurniturePage(branding);
  const total = Math.max(1, pageCount - (first - 1));
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const marginX = branding.marginX ?? 18;
  const rtl = !!meta.rtl;
  const accent = branding.accentColor;
  const dark = branding.accentDark || accent;
  const tint = branding.accentTint || mix(accent, [255, 255, 255], 0.88);
  const crumb = clean(branding, meta.crumb || "");
  const title = clean(branding, meta.title || "");

  for (let i = first; i <= pageCount; i++) {
    doc.setPage(i);

    // Filigrane, centré, à l'opacité réglée dans la console.
    if (branding.watermarkEnabled !== false) {
      const wm = branding.watermarkImage;
      doc.saveGraphicsState();
      doc.setGState(new doc.GState({ opacity: branding.watermarkOpacity ?? 0.05 }));
      if (wm) {
        const scale = Math.min(1, (pageW - 20) / wm.wMM);
        const w = wm.wMM * scale;
        const h = wm.hMM * scale;
        doc.addImage(wm.dataUrl, "PNG", (pageW - w) / 2, (pageH - h) / 2, w, h, "sc-filigrane");
      } else {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(48);
        doc.setTextColor(79, 70, 229);
        doc.text(branding.watermarkText || "SaadConcours", pageW / 2, pageH / 2, { align: "center", angle: 35 });
      }
      doc.restoreGraphicsState();
    }

    // Bandeau de couleur en haut de page.
    doc.setFillColor(...accent);
    doc.rect(0, 0, pageW, 2.2, "F");

    if (branding.showHeader !== false) {
      const logo = 6;
      const top = 6.3;
      const base = top + 4.4;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      const nameW = doc.getTextWidth("SaadConcours");
      if (rtl) {
        drawCahierLogo(doc, branding, pageW - marginX - logo, top, logo);
        doc.setTextColor(...INK);
        doc.text("SaadConcours", pageW - marginX - logo - 2, base, { align: "right" });
      } else {
        drawCahierLogo(doc, branding, marginX, top, logo);
        doc.setTextColor(...INK);
        doc.text("SaadConcours", marginX + logo + 2, base);
      }
      // Fil d'Ariane : « Licence S3 · Comptabilité analytique ».
      const avail = pageW - marginX * 2 - logo - 2 - nameW - 10;
      if (title && avail > 25) {
        const sep = crumb ? " · " : "";
        doc.setFont(fontFor(branding, crumb), "normal");
        doc.setFontSize(7.5);
        const crumbW = crumb ? doc.getTextWidth(crumb + sep) : 0;
        doc.setFont(fontFor(branding, title), "bold");
        const titleText = fit(doc, title, avail - crumbW);
        const titleW = doc.getTextWidth(titleText);
        if (rtl) {
          // Lecture de droite à gauche : le préfixe à droite du titre.
          doc.setTextColor(...dark);
          doc.text(titleText, marginX, base);
          if (crumb) {
            doc.setFont(fontFor(branding, crumb), "normal");
            doc.setTextColor(...FAINT);
            doc.text(sep + crumb, marginX + titleW, base);
          }
        } else {
          const x0 = pageW - marginX - titleW - crumbW;
          if (crumb) {
            doc.setFont(fontFor(branding, crumb), "normal");
            doc.setTextColor(...FAINT);
            doc.text(crumb + sep, x0, base);
          }
          doc.setFont(fontFor(branding, title), "bold");
          doc.setTextColor(...dark);
          doc.text(titleText, pageW - marginX - titleW, base);
        }
      }
      doc.setDrawColor(...RULE);
      doc.setLineWidth(0.25);
      doc.line(marginX, 15.2, pageW - marginX, 15.2);
    }

    // Pied de page : adresse du site, réseaux, numéro en pastille.
    const yRule = pageH - 13.5;
    const yb = pageH - 8.6;
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.25);
    doc.line(marginX, yRule, pageW - marginX, yRule);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...FAINT);
    if (rtl) doc.textWithLink(SITE_HOST, pageW - marginX - doc.getTextWidth(SITE_HOST), yb, { url: SITE_URL });
    else doc.textWithLink(SITE_HOST, marginX, yb, { url: SITE_URL });

    if (branding.showSocialFooter !== false && branding.socials?.length) {
      const parts = branding.socials.slice(0, 4);
      const sep = "  ·  ";
      const totalW = parts.reduce((s, p, k) => s + doc.getTextWidth(p.label) + (k ? doc.getTextWidth(sep) : 0), 0);
      let x = pageW / 2 - totalW / 2;
      parts.forEach((p, k) => {
        if (k) {
          doc.text(sep, x, yb);
          x += doc.getTextWidth(sep);
        }
        doc.textWithLink(p.label, x, yb, { url: p.url });
        x += doc.getTextWidth(p.label);
      });
    }

    const label = `${i - first + 1} / ${total}`;
    drawPill(doc, { x: rtl ? marginX : pageW - marginX, yBase: yb, text: label, size: 7, fill: tint, color: dark, alignRight: !rtl });
  }
}

// ---- page de garde (cours) ---------------------------------------------------

// content : { chip, title, subtitle, meta: [[libellé, valeur]], footRight, rtl }
// Renvoie la zone où dessiner le sommaire une fois les pages connues
// (drawCahierToc).
export function drawCahierCover(doc, branding, content) {
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const rtl = !!content.rtl;
  const accent = branding.accentColor;
  const dark = branding.accentDark || accent;
  const tint = branding.accentTint || mix(accent, [255, 255, 255], 0.88);
  const band = 14;
  const x0 = rtl ? 18 : 30;
  const x1 = rtl ? pageW - 30 : pageW - 18;
  const width = x1 - x0;
  const start = rtl ? x1 : x0; // bord de début de lecture
  const align = rtl ? "right" : "left";
  // Position d'un bloc de largeur w placé au début de la ligne de lecture.
  const at = (offset, w = 0) => (rtl ? x1 - offset - w : x0 + offset);

  // Bande latérale.
  const bandX = rtl ? pageW - band : 0;
  doc.setFillColor(...accent);
  doc.rect(bandX, 0, band, pageH, "F");
  doc.setFillColor(...mix(accent, [255, 255, 255], 0.14));
  doc.rect(bandX, 40, band, 14, "F");
  doc.setFillColor(...mix(accent, [255, 255, 255], 0.08));
  doc.rect(bandX, 60, band, 14, "F");

  // Logo + nom.
  const logo = 14;
  drawCahierLogo(doc, branding, at(0, logo), 26, logo);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.setTextColor(...INK);
  doc.text("SaadConcours", rtl ? x1 - logo - 4 : x0 + logo + 4, 26 + logo / 2 + 2.1, { align });

  // Puce de niveau.
  let y = 80;
  const chip = clean(branding, content.chip || "");
  if (chip) {
    const chipText = hasArabic(chip) ? chip : chip.toUpperCase();
    doc.setFont(fontFor(branding, chipText), "bold");
    doc.setFontSize(7.5);
    const t = fit(doc, chipText, width - 6);
    const w = doc.getTextWidth(t) + 6;
    doc.setFillColor(...tint);
    doc.roundedRect(at(0, w), y - 4.4, w, 6.4, 3.2, 3.2, "F");
    doc.setTextColor(...dark);
    doc.text(t, at(0, w) + w / 2, y, { align: "center" });
    y += 15;
  }

  // Titre.
  const title = clean(branding, content.title || "");
  doc.setFont(fontFor(branding, title), "bold");
  doc.setFontSize(28);
  doc.setTextColor(...INK);
  const titleLines = doc.splitTextToSize(title, width).slice(0, 4);
  for (const l of titleLines) {
    doc.text(l, start, y, { align });
    y += 11;
  }

  // Description.
  const sub = clean(branding, content.subtitle || "");
  if (sub) {
    y += 1;
    doc.setFont(fontFor(branding, sub), "normal");
    doc.setFontSize(11);
    doc.setTextColor(...DIM);
    const lines = doc.splitTextToSize(sub, width * 0.94);
    const shown = lines.slice(0, 3);
    if (lines.length > 3) shown[2] = fit(doc, `${shown[2]}…`, width * 0.94);
    for (const l of shown) {
      doc.text(l, start, y, { align });
      y += 5.4;
    }
  }

  // Trait.
  y += 4;
  doc.setFillColor(...accent);
  doc.roundedRect(at(0, 26), y, 26, 1.2, 0.6, 0.6, "F");
  y += 11;

  // Fiche (2 colonnes).
  const meta = (content.meta || []).filter(([, v]) => v);
  const colW = width / 2;
  meta.forEach(([lab, val], k) => {
    const col = k % 2;
    const row = Math.floor(k / 2);
    const cy = y + row * 12;
    const cx = rtl ? x1 - col * colW : x0 + col * colW;
    doc.setFillColor(...tint);
    doc.rect(rtl ? cx - 0.8 : cx, cy - 3.6, 0.8, 9, "F");
    const tx = rtl ? cx - 3.2 : cx + 3.2;
    const labT = clean(branding, lab);
    doc.setFont(fontFor(branding, labT), "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(...FAINT);
    doc.text(hasArabic(labT) ? labT : labT.toUpperCase(), tx, cy, { align });
    const valT = clean(branding, String(val));
    doc.setFont(fontFor(branding, valT), "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(fit(doc, valT, colW - 8), tx, cy + 4.4, { align });
  });
  y += Math.ceil(meta.length / 2) * 12 + 6;

  // Bas de page.
  const yb = pageH - 20;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...FAINT);
  const right = clean(branding, content.footRight || "");
  if (rtl) {
    doc.textWithLink(SITE_HOST, x1 - doc.getTextWidth(SITE_HOST), yb, { url: SITE_URL });
  } else {
    doc.textWithLink(SITE_HOST, x0, yb, { url: SITE_URL });
  }
  doc.setFont("helvetica", "bold");
  const brandW = doc.getTextWidth("SaadConcours");
  const brandX = rtl ? x0 : x1 - brandW;
  doc.setTextColor(...dark);
  doc.text("SaadConcours", brandX, yb);
  if (right) {
    doc.setFont(fontFor(branding, right), "normal");
    doc.setTextColor(...FAINT);
    if (rtl) doc.text(right, x0 + brandW + 3, yb);
    else doc.text(`${right} · `, brandX, yb, { align: "right" });
  }

  return { top: y, bottom: yb - 10, x0, x1, rtl };
}

// Sommaire de la page de garde : entries = [{ title, page }] (page = numéro
// affiché dans le pied de page, page de garde exclue).
export function drawCahierToc(doc, branding, area, entries, heading = "Sommaire") {
  if (!area || !entries.length) return;
  doc.setPage(1);
  const { x0, x1, rtl } = area;
  const dark = branding.accentDark || branding.accentColor;
  const align = rtl ? "right" : "left";
  const rowH = 6.6;
  const room = Math.floor((area.bottom - area.top - 6) / rowH);
  if (room < 2) return;
  let y = area.top + 4;
  const head = clean(branding, heading);
  doc.setFont(fontFor(branding, head), "bold");
  doc.setFontSize(7);
  doc.setTextColor(...FAINT);
  doc.text(hasArabic(head) ? head : head.toUpperCase(), rtl ? x1 : x0, y, { align });
  y += 6;
  const shown = entries.length > room ? entries.slice(0, room - 1) : entries;
  shown.forEach((e, k) => {
    const num = String(k + 1).padStart(2, "0");
    const t = clean(branding, e.title);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...dark);
    const numW = 8;
    doc.setFont("helvetica", "normal");
    const pageW = doc.getTextWidth(String(e.page));
    doc.setFont(fontFor(branding, t), "normal");
    doc.setFontSize(8.5);
    const text = fit(doc, t, x1 - x0 - numW - pageW - 6);
    doc.setTextColor(...INK);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...dark);
    if (rtl) {
      doc.text(num, x1, y, { align: "right" });
      doc.setFont(fontFor(branding, t), "normal");
      doc.setTextColor(...INK);
      doc.text(text, x1 - numW, y, { align: "right" });
      doc.setFont("helvetica", "normal");
      doc.setTextColor(...FAINT);
      doc.text(String(e.page), x0, y);
    } else {
      doc.text(num, x0, y);
      doc.setFont(fontFor(branding, t), "normal");
      doc.setTextColor(...INK);
      doc.text(text, x0 + numW, y);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(...FAINT);
      doc.text(String(e.page), x1, y, { align: "right" });
    }
    doc.setDrawColor(207, 211, 220);
    doc.setLineWidth(0.2);
    doc.setLineDashPattern([0.4, 0.8], 0);
    doc.line(x0, y + 2.2, x1, y + 2.2);
    doc.setLineDashPattern([], 0);
    y += rowH;
  });
  if (entries.length > shown.length) {
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...FAINT);
    doc.text("…", rtl ? x1 : x0, y, { align });
  }
}

// ---- cartouche d'en-tête (sujet de concours, évaluation) ---------------------

// { y, eyebrow, title, cells: [[libellé, valeur]], rtl } — renvoie le y sous
// le cartouche.
export function drawCahierCard(doc, branding, { y, eyebrow, title, cells = [], rtl = false, x, width }) {
  const marginX = branding.marginX ?? 18;
  const pageW = doc.internal.pageSize.getWidth();
  const left = x ?? marginX;
  const w = width ?? pageW - marginX * 2;
  const accent = branding.accentColor;
  const align = rtl ? "right" : "left";
  const tx = rtl ? left + w - 4 : left + 4;

  const titleT = clean(branding, title || "");
  doc.setFont(fontFor(branding, titleT), "bold");
  doc.setFontSize(13);
  const titleLines = doc.splitTextToSize(titleT, w - 8).slice(0, 3);
  const bandH = 9 + titleLines.length * 5.8 + 2;
  const shownCells = cells.filter(([, v]) => v);
  const rowH = shownCells.length ? 12 : 0;
  const h = bandH + rowH;

  // Bande pleine (coins hauts arrondis), puis le contour.
  doc.setFillColor(...accent);
  doc.roundedRect(left, y, w, bandH + (rowH ? 3 : 0), 2.4, 2.4, "F");
  if (rowH) {
    doc.setFillColor(255, 255, 255);
    doc.rect(left, y + bandH, w, 3.2, "F");
  }
  doc.setDrawColor(...RULE);
  doc.setLineWidth(0.35);
  doc.roundedRect(left, y, w, h, 2.4, 2.4, "S");

  const eb = clean(branding, eyebrow || "");
  doc.setFont(fontFor(branding, eb), "bold");
  doc.setFontSize(7);
  doc.setTextColor(...mix([255, 255, 255], accent, 0.18));
  doc.text(hasArabic(eb) ? eb : eb.toUpperCase(), tx, y + 6, { align });
  doc.setFont(fontFor(branding, titleT), "bold");
  doc.setFontSize(13);
  doc.setTextColor(255, 255, 255);
  let ty = y + 12.4;
  for (const l of titleLines) {
    doc.text(l, tx, ty, { align });
    ty += 5.8;
  }

  if (rowH) {
    const cw = w / shownCells.length;
    shownCells.forEach(([lab, val], k) => {
      const cx = rtl ? left + w - k * cw : left + k * cw;
      if (k) {
        doc.setDrawColor(...RULE);
        doc.setLineWidth(0.25);
        doc.line(cx, y + bandH, cx, y + h);
      }
      const px = rtl ? cx - 3 : cx + 3;
      const labT = clean(branding, lab);
      doc.setFont(fontFor(branding, labT), "normal");
      doc.setFontSize(6);
      doc.setTextColor(...FAINT);
      doc.text(hasArabic(labT) ? labT : labT.toUpperCase(), px, y + bandH + 4.6, { align });
      const valT = clean(branding, String(val));
      doc.setFont(fontFor(branding, valT), "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(...INK);
      doc.text(fit(doc, valT, cw - 6), px, y + bandH + 9, { align });
    });
  }
  return y + h + 7;
}

// Bandeau d'exercice : fond teinté, titre en couleur, pastille « 6 pts ».
// Renvoie le y de la ligne suivante.
export function drawCahierBand(doc, branding, { y, text, pal, rtl = false }) {
  const marginX = branding.marginX ?? 18;
  const pageW = doc.internal.pageSize.getWidth();
  const w = pageW - marginX * 2;
  let t = clean(branding, text);
  let pts = "";
  const m = t.match(/\(?\s*(\d+(?:[.,]\d+)?)\s*(?:pts?|points?)\s*\)?\.?\s*:?\s*$/i) || t.match(/\(\s*(\d+(?:[.,]\d+)?)\s*(?:pts?|points?)\s*\)/i);
  if (m) {
    pts = `${m[1]} pts`;
    t = t.replace(m[0], "").replace(/[\s:–—-]+$/, "").trim();
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  const pillW = pts ? doc.getTextWidth(pts) + 6 : 0;
  doc.setFont(fontFor(branding, t), "bold");
  doc.setFontSize(10.5);
  const lines = doc.splitTextToSize(t, w - 8 - (pillW ? pillW + 4 : 0));
  const step = 5;
  const h = lines.length * step + 3.6;
  doc.setFillColor(...pal.tint);
  doc.roundedRect(marginX, y - 5.2, w, h, 1.6, 1.6, "F");
  doc.setTextColor(...pal.dark);
  let ly = y;
  const align = rtl ? "right" : "left";
  for (const l of lines) {
    doc.text(l, rtl ? marginX + w - 3.5 : marginX + 3.5, ly, { align });
    ly += step;
  }
  if (pts) {
    const px = rtl ? marginX + 3 : marginX + w - 3;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    const pw = doc.getTextWidth(pts) + 5;
    const left = rtl ? px : px - pw;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...pal.fill);
    doc.setLineWidth(0.3);
    doc.roundedRect(left, y - 3.4, pw, 4.6, 2.3, 2.3, "FD");
    doc.setTextColor(...pal.dark);
    doc.text(pts, left + pw / 2, y, { align: "center" });
  }
  return y - 5.2 + h + 5.6;
}

// Numéro de question dans un cercle (x = centre).
export function drawQuestionNumber(doc, { x, y, n, pal }) {
  doc.setDrawColor(...pal.fill);
  doc.setLineWidth(0.35);
  doc.setFillColor(255, 255, 255);
  doc.circle(x, y - 1.25, 2.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(String(n).length > 1 ? 6.2 : 7);
  doc.setTextColor(...pal.dark);
  doc.text(String(n), x, y - 0.25, { align: "center" });
}

// Barre verticale à côté d'un titre (H1 sans numéro, H2).
export function drawHeadingBar(doc, { x, top, bottom, color, width = 1.1 }) {
  doc.setFillColor(...color);
  doc.roundedRect(x, top, width, Math.max(2, bottom - top), width / 2, width / 2, "F");
}

export { INK, DIM, FAINT, RULE };
