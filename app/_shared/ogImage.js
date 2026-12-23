import { ImageResponse } from "next/og";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { logoSvg } from "./appIcon";

// Shared by every route's opengraph-image.js (root site default + one per
// concours/cours/quiz/blog/droit detail page): the card WhatsApp/Facebook/
// Telegram show when a link is shared.
//
// Carte « affiche » : fond d'encre indigo (le dégradé du logo), titre blanc
// en Literata, et une pastille de couleur par type de page (`kind` :
// concours, cours, qcm, blog, droit) pour qu'on reconnaisse d'un coup d'œil,
// dans un fil WhatsApp ou Facebook, ce que contient le lien.
export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

const BG = "linear-gradient(135deg, #1e1b4b 0%, #312e81 58%, #5b21b6 100%)";
const WHITE = "#ffffff";
const TEXT_SOFT = "#c7d2fe";
const NIGHT = "#1e1b4b";
const GOLD = "#fbbf24";

const KINDS = {
  concours: { label: "Concours Master", color: GOLD },
  cours: { label: "Cours", color: "#5eead4" },
  qcm: { label: "QCM corrigé", color: "#f9a8d4" },
  blog: { label: "Article", color: "#7dd3fc" },
  droit: { label: "Cours de droit", color: "#d8b4fe" },
  tafem: { label: "TAFEM", color: "#fdba74" },
};

// Fond : les logos des universités d'origine des sujets, en filigrane blanc,
// en rangées inclinées sur toute la carte (2026-12-06, à la place du chapeau
// seul). Silhouettes PNG tirées des logos de l'accueil par
// scripts/og-logos.mjs (next/og ne lit pas le WebP).
const LOGO_DIR = join(process.cwd(), "assets", "og-logos");
const LOGO_H = 84;
let logosPromise;
function loadLogos() {
  logosPromise ??= readdir(LOGO_DIR)
    .then((files) =>
      Promise.all(
        files
          .filter((f) => f.endsWith(".png"))
          .sort()
          .map(async (f) => {
            const buf = await readFile(join(LOGO_DIR, f));
            // Largeur et hauteur dans l'en-tête IHDR du PNG.
            const w = buf.readUInt32BE(16);
            const h = buf.readUInt32BE(20);
            return { src: `data:image/png;base64,${buf.toString("base64")}`, width: Math.round((w * LOGO_H) / h) };
          })
      )
    )
    .catch(() => []);
  return logosPromise;
}

function logoWall(logos) {
  if (!logos.length) return null;
  const rows = [];
  for (let r = 0; r < 6; r++) {
    // Chaque rangée commence plus loin dans la liste : pas deux fois le même
    // logo l'un au-dessus de l'autre.
    const row = [];
    for (let i = 0; i < 9; i++) row.push(logos[(r * 4 + i) % logos.length]);
    rows.push(row);
  }
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        position: "absolute",
        left: -300,
        top: -230,
        width: 2200,
        gap: 54,
        opacity: 0.26,
        transform: "rotate(-9deg)",
      }}
    >
      {rows.map((row, r) => (
        <div key={r} style={{ display: "flex", alignItems: "center", gap: 84, marginLeft: r % 2 ? -160 : 0 }}>
          {row.map((l, i) => (
            <img key={i} src={l.src} width={l.width} height={LOGO_H} alt="" />
          ))}
        </div>
      ))}
    </div>
  );
}

// Les images sont prérendues au build (force-static), où les .ttf du dépôt
// sont lisibles. Si une image venait à être dessinée par le Worker (id
// inconnu au build), la lecture échoue et la carte retombe sur la police
// par défaut au lieu de planter.
const FONT_FILES = [
  ["Literata", 600, "Literata-600.ttf"],
  ["Literata", 700, "Literata-700.ttf"],
  ["Jakarta", 600, "PlusJakartaSans-600.ttf"],
  ["Jakarta", 700, "PlusJakartaSans-700.ttf"],
];
let fontsPromise;
function loadFonts() {
  fontsPromise ??= Promise.all(
    FONT_FILES.map(async ([name, weight, file]) => ({
      name,
      weight,
      style: "normal",
      data: await readFile(join(process.cwd(), "assets", "og-fonts", file)),
    }))
  ).catch(() => []);
  return fontsPromise;
}

function clip(text, max) {
  const s = String(text || "").replace(/\s+/g, " ").trim();
  return s.length > max ? s.slice(0, max - 1).replace(/[\s,;:.–—-]+\S*$/, "") + "…" : s;
}

// Taille du titre selon sa longueur : un nom de master court s'affiche en
// grand, un titre d'article long tient sur trois lignes.
function titleSize(len) {
  if (len <= 34) return 80;
  if (len <= 50) return 72;
  if (len <= 60) return 64;
  if (len <= 90) return 54;
  return 46;
}

export async function buildOgImage({ kind, eyebrow, title, subtitle }) {
  const [fonts, logos] = await Promise.all([loadFonts(), loadLogos()]);
  const t = clip(title, 120);
  const sub = clip(subtitle, 110);
  const k = KINDS[kind];
  const eb = clip(eyebrow, k ? 44 : 60);
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          position: "relative",
          width: "100%",
          height: "100%",
          backgroundImage: BG,
          fontFamily: "Jakarta",
          color: WHITE,
        }}
      >
        {logoWall(logos)}
        {/* Voile sous le texte : les logos restent visibles sans gêner la lecture du titre. */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            backgroundImage: "linear-gradient(90deg, rgba(30,27,75,0.62) 0%, rgba(30,27,75,0.3) 60%, rgba(30,27,75,0) 100%)",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "52px 72px 48px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {logoSvg(60)}
            <div style={{ display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>
              Saad<span style={{ color: GOLD }}>Concours</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {(k || eb) && (
              <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 24 }}>
                {k && (
                  <div
                    style={{
                      display: "flex",
                      padding: "9px 20px",
                      borderRadius: 999,
                      background: k.color,
                      color: NIGHT,
                      fontSize: 24,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: 1.5,
                    }}
                  >
                    {k.label}
                  </div>
                )}
                {eb && (
                  <div
                    style={{
                      display: "flex",
                      fontSize: 26,
                      fontWeight: 700,
                      color: k ? TEXT_SOFT : GOLD,
                      textTransform: "uppercase",
                      letterSpacing: 2,
                    }}
                  >
                    {eb}
                  </div>
                )}
              </div>
            )}
            <div
              style={{
                display: "flex",
                fontFamily: "Literata",
                fontSize: titleSize(t.length),
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: -1,
                maxWidth: 1000,
              }}
            >
              {t}
            </div>
            {sub && (
              <div
                style={{
                  display: "flex",
                  marginTop: 20,
                  fontSize: 30,
                  fontWeight: 600,
                  lineHeight: 1.35,
                  color: TEXT_SOFT,
                  maxWidth: 960,
                }}
              >
                {sub}
              </div>
            )}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 24, fontWeight: 600, color: TEXT_SOFT }}>
              {["Sujets réels", "Corrigés", "QCM", "Gratuit"].map((w) => (
                <div key={w} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ display: "flex", width: 10, height: 10, borderRadius: 5, background: GOLD }} />
                  {w}
                </div>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                padding: "12px 26px",
                borderRadius: 999,
                background: WHITE,
                color: NIGHT,
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              saadconcours.space
            </div>
          </div>
        </div>
      </div>
    ),
    { ...ogImageSize, fonts }
  );
}
