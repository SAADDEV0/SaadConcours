// Shields LaTeX math ($...$ / $$...$$) from Markdown parsing.
//
// marked() treats underscores/asterisks as emphasis markers and collapses
// "\\" (LaTeX's row separator in matrices/aligned) down to a single "\" via
// its backslash-escaping — so math like `$x_1 * x_2$` or a `pmatrix` comes
// out of marked.parse() with stray <em> tags or a broken row separator,
// and KaTeX then fails to parse it. Pulling math spans out before
// marked.parse() and splicing the untouched source back in afterwards
// keeps LaTeX byte-for-byte intact all the way to the client-side KaTeX
// auto-render pass.
//
// Placeholders use Unicode Private Use Area code points, which Markdown
// has no syntax for and which pass through marked.parse() as plain text.

import { wrapAccentedMathWords } from "./latexPlainText";
import { iconHtml, iconName } from "./icons";

const OPEN = "";
const CLOSE = "";
const PLACEHOLDER_RE = new RegExp(`${OPEN}(\\d+)${CLOSE}`, "g");

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function protectMath(md) {
  if (!md) return { text: md, restore: (html) => html };

  const store = [];
  // Content authors sometimes write a French word straight into a bare
  // subscript/superscript ("V_n^{début}") instead of "V_n^{\text{début}}" —
  // KaTeX has no accented-glyph support in math mode and renders every
  // letter as its own spaced-out italic variable, so fix it up before KaTeX
  // ever sees the source rather than after it's mis-typeset.
  const stash = (raw) => `${OPEN}${store.push(wrapAccentedMathWords(raw)) - 1}${CLOSE}`;

  let text = md.replace(/\$\$[\s\S]+?\$\$/g, (m) => stash(m));
  // Inline math never spans a blank line (that's a new Markdown paragraph),
  // so bail out of a match that crosses one instead of eating the rest of
  // the document looking for a closing "$".
  text = text.replace(/\$(?:\\\$|[^$])+?\$/g, (m) => (m.includes("\n\n") ? m : stash(m)));

  const restore = (html) => html.replace(PLACEHOLDER_RE, (_, i) => escapeHtml(store[Number(i)]));

  return { text, restore };
}

// Emoji des contenus (« 🎯 Objectifs », « ⚠️ Piège », « ✅ Bonne réponse »)
// rendus avec le jeu d'icônes du site : le même trait sur Windows, Android et
// iOS, aux couleurs du thème. Seul le texte entre les balises est touché
// (jamais un attribut), et un emoji sans icône connue reste tel quel.
const EMOJI_RE = /(\p{Extended_Pictographic})\uFE0F?/gu;
const EMOJI_TONE = { "⚠": "ic-warn", "✅": "ic-ok", "✔": "ic-ok", "❌": "ic-ko" };

export function emojiToIcons(html) {
  return String(html || "").replace(/(^|>)([^<]*)/g, (m, open, text) =>
    open +
    text.replace(EMOJI_RE, (e, ch) => {
      const name = iconName(ch);
      if (!name) return e;
      return iconHtml(name, { size: 18, className: `ic ic-inline${EMOJI_TONE[ch] ? ` ${EMOJI_TONE[ch]}` : ""}` });
    })
  );
}

// Titres à emoji des contenus (« ## ✏️ EXERCICE 3 — … », « ## ⚠️ Les pièges
// à éviter », « ## ✅ CORRECTION 3 », « ## 🗺️ PLAN DU COURS ») rendus comme
// des encadrés typographiques (refonte 2026-12) : l'emoji disparaît, le titre
// reçoit une classe .md-h-<genre>, et les capitales d'en-tête (« EXERCICE 3 »)
// passent en casse normale, sigles gardés (TVA, CPC…). Les pièges et les
// corrections sont en plus encadrés jusqu'au titre suivant de même niveau.
const HEADING_KIND = { "✏": "exo", "✍": "exo", "✅": "ok", "✔": "ok", "⚠": "warn", "🗺": "plan", "📝": "memo", "🧾": "memo", "📌": "memo", "💡": "memo" };
const SIGLES = new Set(["TVA", "CPC", "PCGE", "CGNC", "BFR", "CAF", "QCM", "PIB", "IS", "IR", "TD", "ESG", "ENCG", "FSJES", "CNAEM", "ECT", "ECS", "BTS", "DH", "MAD", "SA", "SARL", "ETIC", "EBE", "ROI", "VAN", "TRI", "IPC", "BAM", "UE", "ONU", "OMC", "FMI", "RH"]);
const MAJ_RE = /^[A-ZÀ-ÖØ-Þ0-9'’ .,\-]+$/u;

function casseNormale(seg) {
  if (!MAJ_RE.test(seg) || !/[A-ZÀ-ÖØ-Þ]{4}/u.test(seg)) return seg;
  let premier = true;
  return seg.replace(/[A-ZÀ-ÖØ-Þ'’]+/gu, (w) => {
    const brut = w.replace(/['’]/g, "");
    if (SIGLES.has(brut) || /^S[1-6]$/.test(brut)) {
      premier = false;
      return w;
    }
    const bas = w.toLocaleLowerCase("fr");
    const out = premier ? bas.charAt(0).toLocaleUpperCase("fr") + bas.slice(1) : bas;
    premier = false;
    return out;
  });
}

export function emojiHeadings(html) {
  const out = String(html || "").replace(/<h([1-4])([^>]*)>\s*(\p{Extended_Pictographic})️?\s*([^<]*)/gu, (m, n, attrs, emoji, reste) => {
    const kind = HEADING_KIND[emoji] || "plain";
    const [tete, ...suite] = reste.split(/(\s+[—–:-]\s+)/);
    const texte = casseNormale(tete) + suite.map((x, i) => (i % 2 ? casseNormale(x) : x)).join("");
    return `<h${n}${attrs} class="md-h md-h-${kind}">${texte}`;
  });
  // Encadrés : un titre « pièges » ou « correction » et tout ce qui le suit
  // jusqu'au prochain titre de même niveau ou plus haut.
  const titres = [...out.matchAll(/<h([1-4])([^>]*)>/g)].map((t) => ({ i: t.index, n: Number(t[1]), kind: (t[2].match(/md-h-(warn|ok|memo)(?![a-z])/) || [])[1] }));
  let res = "";
  let pos = 0;
  titres.forEach((t, k) => {
    if (!t.kind || t.i < pos) return;
    const fin = titres.slice(k + 1).find((u) => u.n <= t.n);
    const j = fin ? fin.i : out.length;
    res += out.slice(pos, t.i) + `<div class="md-box md-box-${t.kind}">` + out.slice(t.i, j) + "</div>";
    pos = j;
  });
  return res + out.slice(pos);
}

export function renderMarkdownWithMath(markedInstance, md, options) {
  const { text, restore } = protectMath(md);
  return emojiToIcons(emojiHeadings(restore(markedInstance.parse(text, options))));
}

const KATEX_DELIMITERS = [
  { left: "$$", right: "$$", display: true },
  { left: "$", right: "$", display: false },
];

// KaTeX's auto-render script loads via a Next <Script strategy="afterInteractive">
// in the root layout, which runs on its own schedule relative to each page's
// useEffect — a plain `if (window.renderMathInElement) {...}` in the effect
// races it and silently renders nothing on a fair share of first loads
// (most visits here land straight on an SEO page from search, so this isn't
// a rare edge case). Poll briefly instead of checking once.
//
// Returns a promise so callers that need the math to actually be on the page
// before proceeding (the PDF export snapshots this element) can await it —
// existing fire-and-forget callers are unaffected since they just don't await.
//
// Connexion lente ou jsdelivr bloqué (vu le 17/12 sur la synthèse d'Économie
// d'entreprise : formules restées en « $$\text{…} » brut) : on n'abandonne
// plus au bout de 5 s. Après 6 s sans KaTeX, les mêmes scripts sont chargés
// depuis cdnjs, et on attend jusqu'à 60 s en tout.
const KATEX_FALLBACK = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9";
let fallbackPromise = null;

function loadScript(src) {
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = s.onerror = () => resolve();
    document.head.appendChild(s);
  });
}

function loadKatexFallback() {
  if (!fallbackPromise) {
    fallbackPromise = (async () => {
      if (!window.katex) await loadScript(`${KATEX_FALLBACK}/katex.min.js`);
      if (!window.renderMathInElement) await loadScript(`${KATEX_FALLBACK}/contrib/auto-render.min.js`);
    })();
    // La feuille de style vient du même CDN que le script : la doubler aussi.
    if (!document.getElementById("katex-css-fallback")) {
      const link = document.createElement("link");
      link.id = "katex-css-fallback";
      link.rel = "stylesheet";
      link.href = `${KATEX_FALLBACK}/katex.min.css`;
      document.head.appendChild(link);
    }
  }
  return fallbackPromise;
}

// Les deux scripts de MathScripts se chargent sans ordre garanti. Quand auto-render arrive avant
// katex (vu le 21/12 sur un chapitre de prépa), il garde une référence vide à katex : chaque appel
// lève une TypeError et les formules restent brutes jusqu'au rechargement de la page. On le
// recharge alors une fois, katex étant là ; l'erreur survient avant toute modification du bloc.
let autoRenderPromise = null;
function rechargerAutoRender() {
  if (!autoRenderPromise) autoRenderPromise = loadScript(`${KATEX_FALLBACK}/contrib/auto-render.min.js`);
  return autoRenderPromise;
}

export function renderMathWhenReady(el) {
  if (!el) return Promise.resolve();
  return new Promise((resolve) => {
    const start = Date.now();
    let rechargements = 0;
    (function attempt() {
      if (window.katex && window.renderMathInElement) {
        try {
          window.renderMathInElement(el, { delimiters: KATEX_DELIMITERS, throwOnError: false });
        } catch (e) {
          if (rechargements++ > 1) throw e;
          rechargerAutoRender().then(attempt);
          return;
        }
        // Les formules ont maintenant leur vraie largeur : chrome.js
        // (markScrollables) repère celles qui dépassent de l'écran.
        window.dispatchEvent(new CustomEvent("sc:content-rendered", { detail: el }));
        resolve();
        return;
      }
      const waited = Date.now() - start;
      if (waited > 60000) {
        resolve();
        return;
      }
      if (waited > 6000) loadKatexFallback();
      setTimeout(attempt, waited < 5000 ? 100 : 300);
    })();
  });
}
