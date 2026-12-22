"use client";

// Builds and downloads the énoncé/corrigé PDF for a concours. Shared
// between the interactive modal (app/concours/page.js) and the dedicated
// per-concours SEO page (app/concours/[id]/page.js) so there's one place
// that knows how to lay this out instead of two copies drifting apart.

import { pub, trackPdfDownload } from "./chrome";
import { formatQCM } from "./concoursFormat";
import { addPageFurniture, contentBounds, drawQuoteLine, loadPdfSettings, pdfFileName, resolvePdfBranding, sanitizePdfText } from "./pdfTheme";
import { coverDateString, maybeDrawCoverPage } from "./pdfCover";
import { drawPdfVerse } from "./pdfVerse";
import { convertMathSpansToPlainText, latexToPlainText } from "./latexPlainText";
import { MATH_RE, fitMathSvg, mathLineMetrics, prerenderMathSvgs, stashMath } from "./pdfMath";
import { ensureConcoursPdfScripts, ensureMathPdfScripts } from "./pdfScripts";
import { ARABIC_FONT, hasArabic, loadArabicPdfFont } from "./pdfArabic";
import { CORRIGE, addCahierFurniture, cahierBranding, concoursCouleur, drawCahierBand, drawCahierCard, drawPill, drawQuestionNumber } from "./pdfDesign";

// Every line drawn by this file goes through here, so sanitizePdfText is
// applied at the same time as the markdown stripping: the énoncés and
// corrigés are full of real minus signs (−) and arrows (→), and a single one
// of them used to flip its whole line into UTF-16 — rendering as spaced-out
// characters, roughly twice as wide as measured, running off the page.
// Formulas are typeset for real by addMathRuns() below (same MathJax +
// svg2pdf.js pipeline as coursPdf.js, see pdfMath.js). What reaches this
// function is the rest: table cells, Arabic lines and any formula that failed
// to render, which convertMathSpansToPlainText / plainMath turn into the
// readable text of latexToPlainText() rather than raw LaTeX.
// `arabic` keeps the Arabic letters (sujet de droit en arabe, see below).
// Single-star italics ("*اكتب في الموضوع التالي :*") lose their stars too; a
// star between two characters ("2*3*4") is left alone.
const ITALIC_RE = /(^|[\s(«"'])\*(?![\s*])([^*]+?)\*(?=$|[\s.,;:!?)»"'،])/g;
function stripInlineMd(s, arabic = false) {
  return sanitizePdfText(convertMathSpansToPlainText(String(s ?? "")).replace(/\*\*/g, "").replace(ITALIC_RE, "$1$2"), { arabic }).trim();
}

// Splits a line around its stashed formulas (see stashMath).
function mathParts(text, store) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(MATH_RE)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ entry: store[Number(m[1])] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

// The same line with its formulas as plain text.
function plainMath(text, store) {
  return mathParts(text, store)
    .map((p) => (p.entry ? ` ${latexToPlainText(p.entry.raw)} ` : p.text))
    .join("");
}

// Libellés du cartouche et du fil d'Ariane selon le concours (niveau).
function niveauLabels(c) {
  if (c.niveau === "cnaem") return { eyebrow: "Concours national · CNAEM", crumb: "Concours CNAEM" };
  if (c.niveau === "licence_excellence") return { eyebrow: "Concours d'accès · Licence d'excellence", crumb: "Licence d'excellence" };
  return { eyebrow: "Concours d'accès · Master", crumb: "Concours Master" };
}

async function loadImageAsDataURL(src) {
  const res = await fetch(src);
  const blob = await res.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function getImageDimensions(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.width, height: img.height });
    img.onerror = reject;
    img.src = dataUrl;
  });
}

// Builds the énoncé/corrigé document without saving it — shared by
// downloadConcoursPdf and the admin's PDF studio, which previews it with its
// unsaved settings (`brandingOverride`) and without the scans (`images`).
export async function buildConcoursPdf(c, brandingOverride, { images = true, compress = false } = {}) {
  const [settings] = await Promise.all([brandingOverride ? null : loadPdfSettings(), ensureConcoursPdfScripts()]);
  let branding = brandingOverride || (await resolvePdfBranding(settings));

  // c.corrige_md is empty when the corrigé exists only as a raw file in the
  // repo's data/corriges/ folder (see lib/store.js getCorrigeFile) — fetch
  // it on demand rather than silently leaving it out of the PDF. Read from
  // the static copy deployed with the site, never /api/concours/[id]/corrige:
  // that route runs on the Worker (free plan quota, 2026-10-28).
  let corrigeMd = c.corrige_md;
  if (!corrigeMd && c.id) {
    try {
      const res = await fetch(`/data/corriges/${encodeURIComponent(c.id)}.md`);
      if (res.ok) corrigeMd = (await res.text()).trim() || null;
    } catch {
      // best-effort: PDF is still useful without the corrigé
    }
  }

  // Before the document exists: jsPDF copies its plugins into each new doc, so
  // one created ahead of svg2pdf.js has no doc.svg. If the CDN fails, the
  // formulas stay readable as text (stripInlineMd).
  if (`${c.enonce_md || ""}${corrigeMd || ""}`.includes("$")) await ensureMathPdfScripts().catch(() => {});

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4", compress });
  // Sujet en arabe (Masters de droit, `langue: "ar"`) : police arabe
  // embarquée, et chaque ligne qui contient de l'arabe calée à droite — le
  // bandeau du corrigé et les lignes en français restent à gauche. Même
  // mécanique que les cours de droit en arabe (coursPdf.js, pdfArabic.js).
  // Aussi pour un sujet en français qui cite de l'arabe (épreuve bilingue) :
  // la police latine effaçait ces passages (Amiri a aussi les lettres latines).
  const rtl = c.langue === "ar" || hasArabic(`${c.enonce_md || ""}${corrigeMd || ""}`);
  // Design Cahier : couleur de la catégorie du sujet, cartouche d'en-tête,
  // bandeaux d'exercice, partie corrigé en vert.
  const cahier = !!branding.cahier;
  if (cahier) branding = await cahierBranding(branding, concoursCouleur(c));
  let pal = { fill: branding.accentColor, dark: branding.accentDark, tint: branding.accentTint };
  if (rtl) {
    await loadArabicPdfFont(doc);
    branding = { ...branding, arabicFont: ARABIC_FONT };
  }
  // Formules de la partie en cours (énoncé ou corrigé), remplie par renderMarkdown.
  let mathStore = [];
  const clean = (s) => stripInlineMd(plainMath(String(s ?? ""), mathStore), rtl);
  const isRtlLine = (s) => rtl && hasArabic(s);
  // Une ligne en arabe garde sa formule en texte : addMathRuns ne compose que
  // de gauche à droite, et ces lignes sont rarissimes (2 sujets sur 415).
  const hasTypesetMath = (s) => !isRtlLine(s) && mathParts(s, mathStore).some((p) => p.entry?.svg);
  const bodyFont = rtl ? ARABIC_FONT : branding.fontFamily || "helvetica";
  doc.setFont(bodyFont, "normal"); // every setFont below names this family: the Cahier design helpers (pdfDesign.js) leave helvetica behind
  const baseFontSize = branding.fontSize || 10.5;
  const fontScale = baseFontSize / 10.5;
  const lineSpacing = branding.lineSpacing || 1;
  const marginX = branding.marginX ?? 18;
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const maxWidth = pageW - marginX * 2;
  const { top: topY, bottom: bottomLimit } = contentBounds(branding, pageH);
  let y = topY;
  // `c.entete` (facultatif) remplace les libellés tirés du concours : le
  // générateur de concours s'en sert (sujet de plusieurs facultés, nom du candidat).
  const entete = c.entete || null;
  const pageTitle = entete?.page || `${c.etablissement} — ${c.annee}`;

  // Title cover page, drawn on the document's first page before the énoncé
  // (see pdfCover.js) — the main content then starts fresh on page 2.
  if (
    maybeDrawCoverPage(doc, branding, {
      eyebrow: "Concours",
      title: pageTitle,
      subtitle: entete ? [entete.titre] : [`${c.master_reel || c.filiere || ""}${c.ville ? " · " + c.ville : ""}`.trim()],
      date: coverDateString(),
    })
  ) {
    y = topY;
  }
  y = await drawPdfVerse(doc, branding, y);

  function ensureSpace(need) {
    if (y + need > bottomLimit) {
      doc.addPage();
      y = topY;
    }
  }

  // svg2pdf.js leaves its own font behind; reset it so the next width
  // measurement (getTextWidth) uses the body font.
  async function drawMathSvg(svg, x, top) {
    await doc.svg(svg.svg.cloneNode(true), { x, y: top, width: svg.wMM, height: svg.hMM });
    doc.setFont(bodyFont, "normal");
  }

  // Centered, like the on-page reader. fitMathSvg shrinks the wide ones.
  async function addDisplayMath(entry) {
    const svg = fitMathSvg(entry.svg, maxWidth);
    ensureSpace(svg.hMM + 8);
    y += 1.5;
    await drawMathSvg(svg, marginX + (maxWidth - svg.wMM) / 2, y);
    y += svg.hMM + 6.5; // y is the next text's baseline: its letters rise about 3mm back up
  }

  // A line that mixes text and formulas: word wrap with each formula as one
  // unbreakable word, sitting on the baseline of the text around it. Plain
  // text keeps the doc.splitTextToSize path of addWrappedLine/addPrefixedLine.
  // Same segment-by-segment drawing, and for the same reason, as coursPdf.js's
  // writeRuns; the anti-drift padding comes from there too.
  async function addMathRuns(runs, opts = {}) {
    const { size = baseFontSize, indent = 0, gapAfter = 1.6, color = branding.textColor, font, quote = false, bullet = false } = opts;
    const x0 = marginX + indent + (bullet ? 4 : 0);
    const availW = marginX + maxWidth - x0;
    const lineStep = size * 0.42 * lineSpacing;
    const setStyle = (bold) => {
      doc.setFont((!rtl && font) || bodyFont, bold ? "bold" : "normal");
      doc.setFontSize(size);
    };

    const words = [];
    for (const run of runs) {
      for (const part of mathParts(run.text, mathStore)) {
        if (part.entry?.svg) {
          words.push({ svg: fitMathSvg(part.entry.svg, availW), space: false });
          continue;
        }
        const raw = part.entry ? ` ${latexToPlainText(part.entry.raw)} ` : part.text;
        for (const p of sanitizePdfText(raw.replace(/\*\*/g, ""), { arabic: rtl }).split(/(\s+)/)) {
          if (p === "") continue;
          if (/^\s+$/.test(p)) {
            if (words.length) words[words.length - 1].space = true;
          } else {
            words.push({ text: p, bold: !!run.bold || !!opts.bold, space: false });
          }
        }
      }
    }
    if (!words.length) return;

    setStyle(false);
    const spaceW = doc.getTextWidth(" ");
    const gapAfterWord = (w) => spaceW + w * 0.015 + 0.15;

    const lines = [[]];
    let lineWidth = 0;
    for (const word of words) {
      setStyle(word.bold);
      word.w = word.svg ? word.svg.wMM : doc.getTextWidth(word.text);
      const line = lines[lines.length - 1];
      const prev = line[line.length - 1];
      const gap = prev?.space ? gapAfterWord(word.w) : 0;
      if (prev && (prev.space || prev.svg || word.svg) && lineWidth + gap + word.w > availW) {
        lines.push([word]);
        lineWidth = word.w;
      } else {
        line.push(word);
        lineWidth += gap + word.w;
      }
    }

    for (const [n, line] of lines.entries()) {
      const { extraTop, height } = mathLineMetrics(line.filter((w) => w.svg).map((w) => w.svg), lineStep);
      ensureSpace(extraTop + height);
      y += extraTop;
      if (quote) drawQuoteLine(doc, branding, { x: marginX, top: y - size * 0.3528 * 0.78 - extraTop, height: height + extraTop, width: maxWidth });
      if (bullet && n === 0) {
        setStyle(false);
        doc.setTextColor(...color);
        doc.text("•", marginX + indent, y);
      }
      let x = x0;
      let i = 0;
      while (i < line.length) {
        if (line[i].svg) {
          await drawMathSvg(line[i].svg, x, y - line[i].svg.ascentMM);
          x += line[i].w + (line[i].space ? spaceW : 0);
          i++;
          continue;
        }
        // Consecutive same-style words, drawn as one string.
        let j = i;
        let segment = line[i].text;
        while (line[j].space && line[j + 1] && !line[j + 1].svg && line[j + 1].bold === line[i].bold) {
          j++;
          segment += " " + line[j].text;
        }
        setStyle(line[i].bold);
        doc.setTextColor(...color);
        doc.text(segment, x, y);
        const w = doc.getTextWidth(segment);
        x += w + (line[j].space ? gapAfterWord(w) : 0);
        i = j + 1;
      }
      y += height;
    }
    y += gapAfter * lineSpacing;
  }

  async function addWrappedLine(text, opts = {}) {
    const { bold = false, size = baseFontSize, indent = 0, gapAfter = 1.6, color = branding.textColor, font, quote = false } = opts;
    const parts = mathParts(text, mathStore);
    if (parts.length === 1 && parts[0].entry?.display && parts[0].entry.svg) {
      await addDisplayMath(parts[0].entry);
      return;
    }
    if (hasTypesetMath(text)) {
      await addMathRuns([{ text }], opts);
      return;
    }
    const texte = clean(text);
    if (!texte) {
      y += 2 * lineSpacing;
      return;
    }
    const droite = isRtlLine(texte);
    // Police d'un titre réglée dans la console : latine, donc pas pour un sujet en arabe.
    doc.setFont((!rtl && font) || bodyFont, bold ? "bold" : "normal");
    doc.setFontSize(size);
    const lineStep = size * 0.42 * lineSpacing;
    const wrapped = doc.splitTextToSize(texte, maxWidth - indent);
    for (const wl of wrapped) {
      ensureSpace(lineStep);
      // A "> note" line gets the same bar / tinted band as the cours'
      // blockquotes, drawn under the text (see drawQuoteLine).
      if (quote) drawQuoteLine(doc, branding, { x: marginX, top: y - size * 0.3528 * 0.78, height: lineStep, width: maxWidth, barRight: droite });
      doc.setTextColor(...color);
      if (droite) doc.text(wl, marginX + maxWidth - indent, y, { align: "right" });
      else doc.text(wl, marginX + indent, y);
      y += lineStep;
    }
    y += gapAfter * lineSpacing;
  }

  async function addPrefixedLine(prefix, rest, opts = {}) {
    const { indent = 0, bullet = false, size = baseFontSize, gapAfter = 1.8 } = opts;
    // Ligne en arabe : préfixe (numéro de question, lettre du choix) et texte
    // d'un seul tenant, calés à droite, le préfixe en tête de lecture.
    if (isRtlLine(clean(`${prefix} ${rest}`))) {
      await addWrappedLine(`${bullet ? "• " : ""}${prefix} ${rest}`, { bold: !clean(rest), size, indent, gapAfter });
      return;
    }
    if (hasTypesetMath(`${prefix} ${rest}`)) {
      await addMathRuns([{ text: `${prefix} `, bold: true }, { text: rest }], { size, indent, gapAfter, bullet });
      return;
    }
    const lineStep = size * 0.42 * lineSpacing;
    doc.setFontSize(size);
    doc.setTextColor(...branding.textColor);
    const bx = marginX + indent + (bullet ? 4 : 0);
    const availW = maxWidth - indent - (bullet ? 4 : 0);
    const prefixClean = clean(prefix);
    const restClean = clean(rest);

    doc.setFont(bodyFont, "bold");
    // A QCM stem is often written entirely inside "**...**" with no trailing
    // plain text, so the "prefix" alone can be longer than one line — wrap
    // it too instead of drawing it as a single unbroken doc.text() call.
    const prefixLines = prefixClean ? doc.splitTextToSize(prefixClean, availW) : [];

    ensureSpace(lineStep);
    if (bullet) {
      doc.setFont(bodyFont, "normal");
      doc.text("•", marginX + indent, y);
    }
    doc.setFont(bodyFont, "bold");

    if (prefixLines.length > 1) {
      for (let i = 0; i < prefixLines.length; i++) {
        if (i > 0) ensureSpace(lineStep);
        doc.text(prefixLines[i], bx, y);
        y += lineStep;
      }
      if (restClean) {
        doc.setFont(bodyFont, "normal");
        const wrapped = doc.splitTextToSize(restClean, availW);
        for (const wl of wrapped) {
          ensureSpace(lineStep);
          doc.text(wl, bx, y);
          y += lineStep;
        }
      }
    } else {
      const prefixW = prefixClean ? doc.getTextWidth(prefixClean + " ") : 0;
      const wrapped = restClean ? doc.splitTextToSize(restClean, availW - prefixW) : [];
      if (prefixClean) doc.text(prefixClean, bx, y);
      doc.setFont(bodyFont, "normal");
      if (wrapped[0]) doc.text(wrapped[0], bx + prefixW, y);
      y += lineStep;
      for (let i = 1; i < wrapped.length; i++) {
        ensureSpace(lineStep);
        doc.text(wrapped[i], bx, y);
        y += lineStep;
      }
    }
    y += gapAfter * lineSpacing;
  }

  function addTable(rows) {
    // Tableau d'un sujet en arabe : colonnes de droite à gauche.
    const droite = rows.some((r) => r.some(isRtlLine));
    const cleanRows = rows.map((r) => (droite ? [...r].reverse() : r).map((cell) => clean(cell)));
    ensureSpace(20);
    doc.autoTable({
      startY: y,
      // top/bottom keep a table that breaks across pages inside the same
      // content area as the text (autotable defaults to a 40mm margin).
      margin: { left: marginX, right: marginX, top: topY, bottom: pageH - bottomLimit },
      head: [cleanRows[0]],
      body: cleanRows.slice(1),
      styles: {
        font: bodyFont,
        fontSize: 8.5 * fontScale,
        cellPadding: 2,
        overflow: "linebreak",
        textColor: branding.textColor,
        halign: droite ? "right" : "left",
        ...(cahier ? { lineColor: [225, 228, 235], lineWidth: 0.2 } : {}),
      },
      headStyles: { fillColor: cahier ? pal.fill : branding.accentColor, textColor: 255, ...(cahier ? { fontStyle: "bold" } : {}) },
      ...(cahier ? { alternateRowStyles: { fillColor: [247, 248, 250] } } : {}),
      theme: "grid",
    });
    y = doc.lastAutoTable.finalY + 4;
  }

  if (cahier) {
    const ar = c.langue === "ar";
    ensureSpace(40);
    y = drawCahierCard(doc, branding, {
      y: y - 4,
      rtl: ar,
      eyebrow: entete?.eyebrow || (ar ? "مباراة ولوج الماستر" : niveauLabels(c).eyebrow),
      title: entete?.titre || c.master_reel || c.filiere || `${c.etablissement} — ${c.annee}`,
      cells: entete?.cellules
        ? entete.cellules
        : ar
        ? [["المؤسسة", c.etablissement], ["المدينة", c.ville], ["الدورة", c.annee], ["الصعوبة", c.difficulte]]
        : [["Établissement", c.etablissement], ["Ville", c.ville], ["Session", c.annee], ["Difficulté", c.difficulte]],
    });
  } else {
    await addWrappedLine(entete?.titre || `${c.etablissement} — ${c.annee}`, { bold: true, size: 15 * fontScale, gapAfter: 2 });
    const infos = entete?.cellules
      ? entete.cellules.filter(([, v]) => v).map(([k, v]) => `${k} : ${v}`)
      : [c.master_reel || c.filiere, c.ville, c.difficulte && `Difficulté : ${c.difficulte}`];
    await addWrappedLine(infos.filter(Boolean).join(" · "), {
      size: baseFontSize,
      color: [90, 90, 100],
      gapAfter: 3,
    });
    doc.setDrawColor(200, 200, 210);
    doc.line(marginX, y, pageW - marginX, y);
    y += 7;
  }

  async function renderMarkdown(md) {
    const { text, store } = stashMath(md);
    mathStore = store;
    await prerenderMathSvgs(store);
    const src = text.split("\n");
    let i = 0;
    while (i < src.length) {
      const line = src[i];

      if (/^\s*$/.test(line) || /^\s*---+\s*$/.test(line)) {
        y += 2.4;
        i++;
        continue;
      }

      if (/^>/.test(line.trim())) {
        const quoted = branding.quoteStyle !== "plain";
        await addWrappedLine(line.trim().replace(/^>\s*/, ""), {
          size: 9.5 * fontScale,
          color: [150, 110, 30],
          gapAfter: quoted ? 0 : 2.5,
          indent: quoted ? 5 : 0,
          quote: quoted,
        });
        // Consecutive "> " lines form one continuous note; the gap only
        // comes after the last of them.
        if (quoted && !/^>/.test((src[i + 1] || "").trim())) y += 2.5 * lineSpacing;
        i++;
        continue;
      }

      if (/^\|/.test(line.trim())) {
        const rows = [];
        while (i < src.length && /^\|/.test(src[i].trim())) {
          const cells = src[i]
            .trim()
            .replace(/^\||\|$/g, "")
            .split("|")
            .map((s) => s.trim());
          if (!/^:?-+:?$/.test(cells.join(""))) rows.push(cells);
          i++;
        }
        if (rows.length) addTable(rows);
        continue;
      }

      const headingM = line.match(/^(#{2,4})\s+(.*)$/);
      if (headingM && cahier) {
        // Bandeau teinté, titre en couleur, points en pastille.
        const texte = clean(headingM[2]);
        y += 2;
        ensureSpace(14);
        y = drawCahierBand(doc, branding, { y, text: texte, pal, rtl: isRtlLine(texte) });
        i++;
        continue;
      }
      if (headingM) {
        y += 2;
        // This markdown dialect only ever uses "##" through "####" (no H1),
        // so depth 2 maps to the admin's "H2" style, 3 to "H3"; a stray "####"
        // (depth 4) has no configured level and just uses the plain default.
        const headingStyle = branding.headings[`h${headingM[1].length}`];
        const size = (headingStyle ? 12 * headingStyle.sizeScale : 12) * fontScale;
        await addWrappedLine(headingM[2], {
          bold: true,
          size,
          color: headingStyle ? headingStyle.color : branding.textColor,
          font: headingStyle ? headingStyle.fontFamily : undefined,
          gapAfter: 2.5,
        });
        i++;
        continue;
      }

      const bulletM = line.match(/^\s*-\s+\*\*([^*]+)\*\*\s*(.*)$/);
      if (bulletM) {
        await addPrefixedLine(bulletM[1], bulletM[2], { indent: 4, bullet: true });
        i++;
        continue;
      }
      const bulletPlainM = line.match(/^\s*-\s+(.*)$/);
      if (bulletPlainM) {
        await addPrefixedLine("•", bulletPlainM[1], { indent: 4 });
        i++;
        continue;
      }

      const stemM = line.match(/^\*\*([^*]+)\*\*\s*(.*)$/);
      if (stemM) {
        y += 1.5;
        await addPrefixedLine(stemM[1], stemM[2], { size: baseFontSize, gapAfter: 2 });
        i++;
        continue;
      }

      const numM = cahier && line.match(/^\s*(\d{1,2})[.)]\s+(\S.*)$/);
      if (numM) {
        // Question numérotée : le numéro dans un cercle de couleur.
        const droite = isRtlLine(clean(numM[2]));
        ensureSpace(baseFontSize * 0.42 * lineSpacing + 2);
        y += 0.6;
        drawQuestionNumber(doc, { x: droite ? marginX + maxWidth - 2.6 : marginX + 2.6, y, n: numM[1], pal });
        await addWrappedLine(numM[2], { indent: 7.5, gapAfter: 2 });
        i++;
        continue;
      }

      await addWrappedLine(line);
      i++;
    }
  }

  // formatQCM before renderMarkdown for the same reason the web page does it:
  // the source crams answer choices onto one line, and renderMarkdown would
  // wrap that into a paragraph. It emits "- " bullets, which the bulletPlainM
  // branch above already lays out one per line.
  await renderMarkdown(formatQCM(c.enonce_md || "Énoncé non disponible."));

  // Plus de ligne « Source » depuis le 2026-09-26 : la source d'un sujet reste
  // dans concours.json pour la console, elle n'est plus publiée (voir
  // app/concours/[id]/page.js).

  if (corrigeMd && cahier) {
    doc.addPage();
    y = topY + 1;
    pal = CORRIGE;
    const ar = c.langue === "ar";
    drawPill(doc, {
      x: ar ? pageW - marginX : marginX,
      yBase: y,
      text: ar ? "التصحيح" : "CORRIGÉ",
      size: 8,
      fill: CORRIGE.fill,
      color: [255, 255, 255],
      font: ar ? ARABIC_FONT : "helvetica",
      alignRight: ar,
      padX: 3.4,
      h: 6,
    });
    y += 8;
    await renderMarkdown(formatQCM(corrigeMd));
  } else if (corrigeMd) {
    doc.addPage();
    y = topY;
    doc.setFont(bodyFont, "bold");
    doc.setFontSize(14 * fontScale);
    doc.setTextColor(...branding.textColor);
    doc.text("Corrigé", marginX, y);
    y += 6;
    doc.setDrawColor(200, 200, 210);
    doc.line(marginX, y, pageW - marginX, y);
    y += 6;
    await renderMarkdown(formatQCM(corrigeMd));
  }

  // Scanned pages sit inside the same content area as the text: the label
  // used to be drawn at a fixed 15mm and the scan from 20mm, i.e. right on
  // top of the running header (its URL line is at 14mm, its rule at 16.5mm)
  // and, at the bottom, under the footer.
  const scans = images ? c.images || [] : [];
  for (const [idx, imgPath] of scans.entries()) {
    try {
      const dataUrl = await loadImageAsDataURL(pub(imgPath));
      const { width, height } = await getImageDimensions(dataUrl);
      doc.addPage();
      doc.setFont(bodyFont, "bold");
      doc.setFontSize(10);
      doc.setTextColor(90, 90, 100);
      doc.text(scans.length > 1 ? `Extrait scanné (${idx + 1}/${scans.length})` : "Extrait scanné", marginX, topY);
      const imgTop = topY + 4;
      const availW = pageW - marginX * 2;
      const availH = bottomLimit - imgTop;
      const scale = Math.min(availW / width, availH / height, 1);
      const imgW = width * scale;
      const imgH = height * scale;
      const format = (dataUrl.match(/data:image\/(\w+);/) || [])[1]?.toUpperCase() || "JPEG";
      doc.addImage(dataUrl, format === "JPG" ? "JPEG" : format, (pageW - imgW) / 2, imgTop, imgW, imgH);
    } catch {
      // Skip images that fail to load rather than aborting the whole PDF.
    }
  }

  if (cahier) {
    const ar = c.langue === "ar";
    addCahierFurniture(doc, branding, { crumb: entete?.crumb || (ar ? "مباراة الماستر" : niveauLabels(c).crumb), title: pageTitle, rtl: ar });
  } else {
    addPageFurniture(doc, branding, { title: pageTitle });
  }
  return doc;
}

export async function downloadConcoursPdf(c) {
  const doc = await buildConcoursPdf(c);
  // Année inconnue (« non précisée », « SD ») laissée hors du nom ; un 2e
  // sujet du même master la même année (id en « …AIF2 ») devient « sujet_2 ».
  const annee = /\d/.test(c.annee || "") ? c.annee : "";
  const variante = /\D(\d)$/.exec(c.id || "")?.[1];
  doc.save(pdfFileName([c.master_fr || c.master_reel || c.filiere, c.etablissement, annee, variante && `sujet ${variante}`], c.id));
  trackPdfDownload("concours", c.id);
}
