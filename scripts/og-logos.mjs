// Logos des universités en filigrane blanc pour les images de partage
// (app/_shared/ogImage.js), 2026-12-06.
//
// Les logos de public/images/universites/ sont en couleur sur fond blanc, en
// WebP — format que next/og ne sait pas dessiner. Ce script en tire une
// silhouette blanche sur fond transparent (l'opacité de chaque pixel = son
// écart au blanc), en PNG, dans assets/og-logos/. Les fichiers produits sont
// versionnés : le build n'en dépend pas.
//
// À relancer après l'ajout ou le remplacement d'un logo :
//   node scripts/og-logos.mjs
import sharp from "sharp";
import { mkdir, readdir, rm } from "node:fs/promises";
import { join, parse } from "node:path";

const SRC = "public/images/universites";
const OUT = "assets/og-logos";
const HEIGHT = 110;

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

for (const file of (await readdir(SRC)).sort()) {
  const { name } = parse(file);
  const { data, info } = await sharp(join(SRC, file))
    .resize({ height: HEIGHT })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const [r, g, b, a] = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2], data[i * 4 + 3]];
    // Écart au blanc : 0 sur le fond, ~255 sur l'encre (noire ou colorée).
    const ink = Math.max(255 - r, 255 - g, 255 - b) / 255;
    const alpha = Math.min(1, ink * 1.4) * (a / 255);
    out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = 255;
    out[i * 4 + 3] = Math.round(alpha * 255);
  }
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile(join(OUT, `${name}.png`));
  console.log(`  ${name}.png ${info.width}x${info.height}`);
}
