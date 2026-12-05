"use client";

// Builds and downloads the PDF of an évaluation (QCM with the correct
// answers highlighted). Lived inline in EvaluationDetailClient.js until the
// admin's PDF studio needed to preview it too — one builder, two callers,
// same reasoning as coursPdf.js / concoursPdf.js.

import { trackPdfDownload } from "./chrome";
import { addPageFurniture, contentBounds, loadPdfSettings, pdfFileName, resolvePdfBranding, sanitizePdfText } from "./pdfTheme";
import { coverDateString, maybeDrawCoverPage } from "./pdfCover";
import { drawPdfVerse } from "./pdfVerse";
import { convertMathSpansToPlainText, latexToPlainText } from "./latexPlainText";
import { ensureEvaluationPdfScripts, ensureMathPdfScripts } from "./pdfScripts";
import { MATH_RE, fitMathSvg, mathLineMetrics, prerenderMathSvgs, stashMath } from "./pdfMath";
import { CORRIGE, INK, RULE, addCahierFurniture, cahierBranding, drawCahierCard, drawPill, quizCouleur } from "./pdfDesign";

const ALL_CHAPTERS = "Tous";

function questionCount(n) {
  return `${n} question${n > 1 ? "s" : ""}`;
}

// `chapter` is the chapter the visitor filtered on ("Tous" = the whole quiz);
// `questions` the questions actually shown for it.
export async function buildEvaluationPdf({ quiz, questions, chapter = ALL_CHAPTERS }, brandingOverride) {
  const qs = questions || quiz.questions || [];
  const chapterLabel = chapter === ALL_CHAPTERS ? "Tous les chapitres" : chapter;
  const [settings] = await Promise.all([brandingOverride ? null : loadPdfSettings(), ensureEvaluationPdfScripts()]);
  let branding = brandingOverride || (await resolvePdfBranding(settings));
  if (branding.cahier) {
    branding = await cahierBranding(branding, quizCouleur(quiz));
    return buildCahierEvaluation({ quiz, qs, chapterLabel }, branding);
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const bodyFont = branding.fontFamily || "helvetica";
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

  // Title cover page, drawn on the document's first page before the
  // questions (see pdfCover.js).
  if (
    maybeDrawCoverPage(doc, branding, {
      eyebrow: quiz.module || "Évaluation",
      title: quiz.title,
      subtitle: [quiz.description, `${chapterLabel} — ${questionCount(qs.length)}`],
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

  // Questions and answers come straight from the quiz JSON, which uses real
  // minus signs, arrows and Greek letters — sanitizePdfText keeps a single
  // one of them from flipping its line into UTF-16 (spaced-out characters,
  // twice as wide as measured, spilling off the page).
  //
  // Some questions/options/justifications also carry **bold** markdown and
  // $...$ LaTeX: convertMathSpansToPlainText gives formulas the same
  // readable-plain-text fallback coursPdf.js uses; bold is stripped rather
  // than rendered (each line is drawn as a single run, the same
  // simplification concoursPdf.js's plain body text uses).
  function wrapText(text, size, bold, indent, color, font) {
    doc.setFont(font || bodyFont, bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const clean = convertMathSpansToPlainText(String(text ?? "")).replace(/\*\*/g, "");
    const wrapped = doc.splitTextToSize(sanitizePdfText(clean), maxWidth - indent);
    for (const wl of wrapped) {
      ensureSpace(size * 0.42 * lineSpacing);
      doc.text(wl, marginX + indent, y);
      y += size * 0.42 * lineSpacing;
    }
  }

  wrapText(quiz.title, 15 * fontScale, true, 0, branding.textColor);
  y += 1;
  doc.setDrawColor(200, 200, 210);
  doc.line(marginX, y, pageW - marginX, y);
  y += 6;
  wrapText(`Module : ${quiz.module} — ${chapterLabel} — ${questionCount(qs.length)} — Généré depuis SaadConcours`, 9 * fontScale, false, 0, [120, 120, 130]);
  y += 6;

  qs.forEach((q, idx) => {
    ensureSpace(14);
    wrapText(`Q${idx + 1}. ${q.question}`, 11 * fontScale, true, 0, branding.textColor);
    y += 1.5;
    q.options.forEach((o) => {
      const isCorrect = q.correct.includes(o.letter);
      ensureSpace(9);
      wrapText(`${o.letter}. ${o.text}`, 9.5 * fontScale, false, 5, isCorrect ? [30, 140, 90] : [70, 70, 80]);
    });
    y += 1;
    ensureSpace(9);
    const correctLetters = q.correct.join(", ").toUpperCase();
    wrapText(
      `${q.correct.length > 1 ? "Réponses correctes" : "Réponse correcte"} : ${correctLetters}${q.justification ? " — " + q.justification : ""}`,
      9 * fontScale,
      true,
      0,
      [30, 140, 90]
    );
    y += 5;
  });

  addPageFurniture(doc, branding, { title: quiz.title });
  return doc;
}

// Design Cahier : cartouche (questions, chapitre, nom, note), chaque question
// dans un cadre avec des cases à cocher, puis la grille des réponses et les
// justifications en fin de document, pour s'entraîner sans voir la solution.
async function buildCahierEvaluation({ quiz, qs, chapterLabel }, branding) {
  // Formules LaTeX composées pour de vrai (MathJax → SVG → svg2pdf.js),
  // comme dans les cours et les sujets : les scripts de maths doivent être
  // là avant de créer le document (jsPDF copie ses plugins à la création).
  const allTexts = qs.flatMap((q) => [q.question, ...(q.options || []).map((o) => o.text), q.justification || ""]);
  const hasMath = allTexts.some((t) => String(t ?? "").includes("$"));
  if (hasMath) await ensureMathPdfScripts().catch(() => {});

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const font = "helvetica";
  doc.setFont(font, "normal");
  const fontScale = (branding.fontSize || 10.5) / 10.5;
  const lineSpacing = branding.lineSpacing || 1;
  const marginX = branding.marginX ?? 18;
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const maxWidth = pageW - marginX * 2;
  const { top: topY, bottom: bottomLimit } = contentBounds(branding, pageH);
  const accent = branding.accentColor;
  const dark = branding.accentDark;
  const tint = branding.accentTint;
  let y = await drawPdfVerse(doc, branding, topY);

  // Tous les textes du QCM dans un seul magasin de formules, puis découpés.
  const SEP = "\u0007";
  const mdClean = (s) =>
    String(s ?? "")
      .replace(/\*\*/g, "")
      .replace(/\*\(([^)]*)\)\*/g, "($1)")
      .replace(/(^|\s)\*([^*\s][^*]*)\*/g, "$1$2");
  const { text: stashedAll, store } = stashMath(allTexts.map(mdClean).join(`\n${SEP}\n`));
  if (hasMath && typeof doc.svg === "function") await prerenderMathSvgs(store);
  const stashed = stashedAll.split(SEP).map((s) => s.replace(/\s*\n\s*/g, " ").trim());
  let cursor = 0;
  const pieces = qs.map((q) => {
    const question = stashed[cursor++];
    const options = (q.options || []).map(() => stashed[cursor++]);
    const justification = stashed[cursor++];
    return { question, options, justification };
  });

  // Mots d'un texte : morceaux de texte, ou formule (SVG mis à la taille du texte).
  function richWords(raw, size, bold = false) {
    const words = [];
    const pushText = (t) => {
      for (const p of sanitizePdfText(t).split(/(\s+)/)) {
        if (!p) continue;
        if (/^\s+$/.test(p)) {
          if (words.length) words[words.length - 1].space = true;
        } else {
          words.push({ text: p, bold, space: false });
        }
      }
    };
    let last = 0;
    for (const m of String(raw).matchAll(MATH_RE)) {
      if (m.index > last) pushText(raw.slice(last, m.index));
      const entry = store[Number(m[1])];
      if (entry?.svg && typeof doc.svg === "function") {
        const k = size / (entry.display ? 12 : 10.5);
        words.push({ svg: { svg: entry.svg.svg, wMM: entry.svg.wMM * k, hMM: entry.svg.hMM * k, ascentMM: entry.svg.ascentMM * k }, space: false });
      } else {
        pushText(` ${latexToPlainText(entry?.raw || "")} `);
      }
      last = m.index + m[0].length;
    }
    if (last < String(raw).length) pushText(String(raw).slice(last));
    return words;
  }

  // Découpe en lignes ; chaque ligne garde la place que ses formules demandent.
  function layout(raw, { width, size, bold = false, prefix = null }) {
    const words = [...(prefix ? [prefix] : []), ...richWords(raw, size, bold)];
    const setStyle = (b) => {
      doc.setFont(font, b ? "bold" : "normal");
      doc.setFontSize(size);
    };
    setStyle(false);
    const spaceW = doc.getTextWidth(" ");
    const lines = [[]];
    let lw = 0;
    for (const w of words) {
      if (w.svg) {
        w.fit = fitMathSvg(w.svg, width);
        w.w = w.fit.wMM;
      } else {
        setStyle(w.bold);
        w.w = doc.getTextWidth(w.text);
      }
      const line = lines[lines.length - 1];
      const prev = line[line.length - 1];
      const gap = prev?.space ? spaceW : 0;
      if (prev && (prev.space || prev.svg || w.svg) && lw + gap + w.w > width) {
        lines.push([w]);
        lw = w.w;
      } else {
        line.push(w);
        lw += gap + w.w;
      }
    }
    const step = size * 0.42 * lineSpacing + 0.4;
    const out = lines
      .filter((l) => l.length)
      .map((l) => ({ words: l, ...mathLineMetrics(l.filter((w) => w.svg).map((w) => w.fit), step) }));
    return { lines: out, height: out.reduce((s, l) => s + l.extraTop + l.height, 0), size, spaceW };
  }

  // Dessine les lignes à partir de la ligne de base `y` ; renvoie le y suivant.
  async function draw(block, x, yStart, color) {
    let ly = yStart;
    for (const [n, line] of block.lines.entries()) {
      if (n) ly += line.extraTop;
      let cx = x;
      let i = 0;
      while (i < line.words.length) {
        const w = line.words[i];
        if (w.svg) {
          await doc.svg(w.fit.svg.cloneNode(true), { x: cx, y: ly - w.fit.ascentMM, width: w.fit.wMM, height: w.fit.hMM });
          doc.setFont(font, "normal");
          cx += w.w + (w.space ? block.spaceW : 0);
          i++;
          continue;
        }
        let j = i;
        let seg = w.text;
        while (line.words[j].space && line.words[j + 1] && !line.words[j + 1].svg && line.words[j + 1].bold === w.bold) {
          j++;
          seg += ` ${line.words[j].text}`;
        }
        doc.setFont(font, w.bold ? "bold" : "normal");
        doc.setFontSize(block.size);
        doc.setTextColor(...(w.color || color));
        doc.text(seg, cx, ly);
        cx += doc.getTextWidth(seg) + (line.words[j].space ? block.spaceW + 0.15 : 0);
        i = j + 1;
      }
      ly += line.height;
    }
    return ly;
  }

  y = drawCahierCard(doc, branding, {
    y: y - 4,
    eyebrow: `Évaluation · ${quiz.module || "QCM"}`,
    title: quiz.title,
    cells: [
      ["Questions", String(qs.length)],
      ["Chapitre", chapterLabel],
      ["Nom", " "],
      ["Note", `      / ${qs.length}`],
    ],
  });

  const qSize = 9.8 * fontScale;
  const oSize = 9.2 * fontScale;

  for (const [idx, q] of qs.entries()) {
    const piece = pieces[idx];
    const tag = `Q${idx + 1}`;
    doc.setFont(font, "bold");
    doc.setFontSize(7.5);
    const tagW = doc.getTextWidth(tag) + 3.6;
    const qBlock = layout(piece.question, { width: maxWidth - 7 - tagW - 3, size: qSize, bold: true });
    const oBlocks = (q.options || []).map((o, k) => ({ letter: String(o.letter || "").toUpperCase(), block: layout(piece.options[k], { width: maxWidth - 7 - 13, size: oSize }) }));
    const h = 4 + qBlock.height + 1.6 + oBlocks.reduce((s, o) => s + o.block.height + 1.2, 0) + 1.6;
    if (y + h > bottomLimit && y > topY + 10) {
      doc.addPage();
      y = topY;
    }
    const top = y - 4;
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.3);
    doc.roundedRect(marginX, top, maxWidth, h, 2, 2, "S");

    // Étiquette « Q1 » + énoncé.
    const qBase = top + 6 + (qBlock.lines[0]?.extraTop || 0);
    doc.setFillColor(...accent);
    doc.roundedRect(marginX + 3.5, qBase - 3.6, tagW, 4.8, 1.2, 1.2, "F");
    doc.setFont(font, "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text(tag, marginX + 3.5 + tagW / 2, qBase - 0.2, { align: "center" });
    let ly = await draw(qBlock, marginX + 3.5 + tagW + 3, qBase, INK);
    ly += 1.6;

    // Choix avec case à cocher.
    for (const o of oBlocks) {
      const base = ly + (o.block.lines[0]?.extraTop || 0);
      doc.setDrawColor(154, 160, 173);
      doc.setLineWidth(0.3);
      doc.roundedRect(marginX + 5.5, base - 2.9, 3.4, 3.4, 0.6, 0.6, "S");
      doc.setFont(font, "bold");
      doc.setFontSize(oSize);
      doc.setTextColor(...dark);
      doc.text(o.letter, marginX + 11, base);
      ly = (await draw(o.block, marginX + 16.5, base, [60, 64, 74])) + 1.2;
    }
    y = top + h + 7;
  }

  // Corrigé : grille des réponses puis justifications.
  doc.addPage();
  y = topY + 1;
  drawPill(doc, { x: marginX, yBase: y, text: "CORRIGÉ", size: 8, fill: CORRIGE.fill, color: [255, 255, 255], padX: 3.4, h: 6 });
  doc.setFont(font, "bold");
  doc.setFontSize(12);
  doc.setTextColor(...INK);
  doc.text("Grille des réponses", marginX + 26, y + 0.4);
  y += 8;
  const cols = 6;
  const gap = 1.8;
  const cw = (maxWidth - gap * (cols - 1)) / cols;
  qs.forEach((q, idx) => {
    const col = idx % cols;
    if (col === 0 && idx) y += 8;
    if (col === 0 && y + 7 > bottomLimit) {
      doc.addPage();
      y = topY;
    }
    const x = marginX + col * (cw + gap);
    doc.setFillColor(...tint);
    doc.roundedRect(x, y - 4.4, cw, 6.4, 1.2, 1.2, "F");
    doc.setFont(font, "normal");
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    doc.text(`Q${idx + 1}`, x + 2.4, y);
    doc.setFont(font, "bold");
    doc.setTextColor(...dark);
    doc.text((q.correct || []).join(", ").toUpperCase(), x + cw - 2.4, y, { align: "right" });
  });
  y += 12;

  const withWhy = qs.map((q, idx) => ({ q, idx })).filter(({ idx }) => pieces[idx].justification);
  if (withWhy.length) {
    if (y + 12 > bottomLimit) {
      doc.addPage();
      y = topY;
    }
    doc.setFont(font, "bold");
    doc.setFontSize(11);
    doc.setTextColor(...CORRIGE.dark);
    doc.text("Justifications", marginX, y);
    y += 6;
    const jSize = 8.8 * fontScale;
    for (const { q, idx } of withWhy) {
      const head = { text: `Q${idx + 1} — ${(q.correct || []).join(", ").toUpperCase()} :`, bold: true, space: true, color: CORRIGE.dark };
      const block = layout(pieces[idx].justification, { width: maxWidth - 3, size: jSize, prefix: head });
      const need = block.height + 2.4;
      if (y + need > bottomLimit) {
        doc.addPage();
        y = topY;
      }
      const base = y + (block.lines[0]?.extraTop || 0);
      doc.setFillColor(...CORRIGE.fill);
      doc.rect(marginX, base - 3, 0.8, block.height, "F");
      y = (await draw(block, marginX + 3, base, [60, 64, 74])) + 2.4;
    }
  }

  addCahierFurniture(doc, branding, { crumb: "Évaluation", title: quiz.module || quiz.title });
  return doc;
}

export async function downloadEvaluationPdf({ quiz, questions, chapter = ALL_CHAPTERS }) {
  const doc = await buildEvaluationPdf({ quiz, questions, chapter });
  doc.save(pdfFileName([quiz.title, chapter === ALL_CHAPTERS ? "" : chapter], quiz.id));
  trackPdfDownload("evaluation", quiz.id);
}
