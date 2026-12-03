import fs from "node:fs";
import path from "node:path";
import { UNIVERSITES } from "../../lib/universites";
import { villeHubs, villeHref } from "../../lib/concoursHubs";

// Bande de logos des universités (accueil) : défile lentement de droite à
// gauche, s'arrête au survol, reste immobile (et passe à la ligne) pour qui a
// demandé moins d'animations. Logos en couleur sur une carte blanche
// (lisibles aussi en mode sombre). Rendue au build : seules les
// universités dont le logo est dans public/images/universites/ apparaissent.
const EXTENSIONS = ["webp", "png", "jpg", "jpeg", "svg"];

function logosPresents() {
  try {
    const dir = path.join(process.cwd(), "public", "images", "universites");
    return UNIVERSITES.map((u) => {
      const fichier = EXTENSIONS.map((ext) => `${u.key}.${ext}`).find((f) => fs.existsSync(path.join(dir, f)));
      return fichier ? { ...u, fichier } : null;
    }).filter(Boolean);
  } catch {
    return [];
  }
}

export default function BandeUniversites({ concours }) {
  const liste = logosPresents();
  if (liste.length < 3) return null;
  const hubs = new Set(villeHubs(concours).map((h) => h.ville));
  // Une moitié de bande doit dépasser la largeur d'un grand écran, sinon un
  // vide passe pendant la boucle : la liste est répétée jusqu'à ~10 logos.
  // Seul le premier exemplaire de chaque logo est lu et atteint au clavier.
  const tours = Math.max(1, Math.ceil(10 / liste.length));
  const items = (moitie) =>
    Array.from({ length: tours }, (_, t) =>
      liste.map((u) => {
        const cache = moitie > 0 || t > 0;
        const img = (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/images/universites/${u.fichier}`} alt={cache ? "" : u.nom} loading="lazy" decoding="async" height={64} />
        );
        const key = `${u.key}-${t}`;
        return hubs.has(u.ville) ? (
          <a key={key} className="uni-logo" href={villeHref(u.ville)} title={`${u.nom} : sujets de concours`} tabIndex={cache ? -1 : undefined} aria-hidden={cache || undefined}>
            {img}
          </a>
        ) : (
          <span key={key} className="uni-logo" title={u.nom} aria-hidden={cache || undefined}>
            {img}
          </span>
        );
      })
    ).flat();
  return (
    <section className="uni-band" aria-labelledby="uniBandTitle">
      <h2 id="uniBandTitle" className="uni-band-title">
        Sujets des universités de tout le Maroc
      </h2>
      <div className="uni-marquee">
        <div className="uni-track" style={{ "--uni-n": liste.length * tours }}>
          <div className="uni-set">{items(0)}</div>
          {/* Copie pour la boucle sans couture : ignorée des lecteurs d'écran. */}
          <div className="uni-set" aria-hidden="true">
            {items(1)}
          </div>
        </div>
      </div>
    </section>
  );
}
