import { bacChapitreHref, bacTextDir } from "../../lib/bacProgramme";
import { bacMatStyle } from "../_shared/categoryStyle";
import { Icon } from "../_shared/icons";

// Morceaux communs aux pages du 2ème Bac (accueil, filière, matière, chapitre).
// Rendus au build, sans JavaScript. Styles : b2.css.

export const nombre = (n) => String(n).replace(".", ",");
export const points = (n) => `${nombre(n)}\u00a0point${n >= 2 ? "s" : ""}`;
export const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;

export function PastilleMatiere({ m, size = 22 }) {
  const st = bacMatStyle(m.slug);
  return (
    <span className={`ico-badge esp-c-${st.couleur}`} aria-hidden="true">
      <Icon name={st.icone} size={size} strokeWidth={2} />
    </span>
  );
}

// Partie la plus notée d'un plan. Quand le cadre note deux parties ensemble
// (`avec`), le total est porté par la première.
export function partiePrincipale(parties) {
  return parties.filter((p) => p.points).reduce((max, p) => (!max || p.points > max.points ? p : max), null);
}

// Barème du national sur 20 : une case par partie, large comme ses points.
// La partie la plus notée est pleine. `ancre(p)` : lien vers la partie.
export function Bareme({ parties, ancre, titre }) {
  const notees = parties.filter((p) => p.points);
  const principale = partiePrincipale(parties);
  const reste = Math.round((20 - notees.reduce((n, p) => n + p.points, 0)) * 10) / 10;
  return (
    <div className="b2-bareme">
      <div className="b2-bareme-titre">
        <strong>{titre}</strong>
        <span>
          Le plus noté : {principale.titre.charAt(0).toLowerCase() + principale.titre.slice(1)}, {points(principale.points)}
          {reste > 0 && `. Présentation de la copie : ${points(reste)}`}
        </span>
      </div>
      <ol className="b2-bareme-barre">
        {notees.map((p) => {
          // Une partie sans note propre est comptée avec celle qui la précède.
          const suivante = parties[p.numero];
          const numeros = p.avec && suivante && !suivante.points ? `${p.numero} et ${suivante.numero}` : p.numero;
          return (
            <li key={p.numero} style={{ flexGrow: p.points }}>
              <a href={ancre(p)} className={p === principale ? "max" : undefined} title={`${p.titre} : ${points(p.points)}`}>
                <span className="b2-bareme-pts">{nombre(p.points)}</span>
                <span className="b2-bareme-nom">
                  <span className="sr-only">points, </span>
                  {String(numeros).includes("et") ? "Parties" : "Partie"} {numeros}
                  <span className="sr-only"> : {p.titre}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// Un chapitre pas encore rédigé n'a pas de page (voir generateStaticParams du
// chapitre) : titre seul, sans lien ni badge « Bientôt ».
// `propre(c)` : libellé court quand le chapitre n'existe que dans une filière.
function Chapitres({ m, chapitres, contenu, propre }) {
  return (
    <ol className="bac-chap-list b2-chaps">
      {chapitres.map((c) => {
        const marque = propre?.(c);
        const corps = (
          <>
            <span className="bac-chap-num">{c.numero}</span>
            <span className="bac-chap-title">
              {c.titre}
              {marque && <span className="b2-propre">{marque}</span>}
            </span>
          </>
        );
        return (
          <li key={c.slug}>
            {contenu[c.slug] ? (
              <a className="bac-chap-row" href={bacChapitreHref(m, c)}>
                {corps}
              </a>
            ) : (
              <div className="bac-chap-row">{corps}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

// Une partie (ou une unité) : son titre et ses points à gauche, ses chapitres
// à droite. `Titre` : niveau de titre voulu par la page.
export function Partie({ m, id, surtitre, titre, note, avec, chapitres, contenu, propre, Titre = "h3" }) {
  // Toute la partie est propre à la filière : dit une fois, sous son titre.
  const partiePropre = propre && chapitres.every((c) => propre(c)) ? propre(chapitres[0]) : null;
  return (
    <section id={id} className="b2-partie" {...bacTextDir(m)}>
      <header className="b2-partie-tete">
        {surtitre && <span className="b2-partie-no">{surtitre}</span>}
        <Titre>{titre}</Titre>
        {partiePropre && <span className="b2-propre">{partiePropre}</span>}
        {note && (
          <span className="b2-partie-pts">
            <strong>{points(note)}</strong> au national{avec && `, ${avec}`}
          </span>
        )}
      </header>
      <Chapitres m={m} chapitres={chapitres} contenu={contenu} propre={partiePropre ? null : propre} />
    </section>
  );
}

// Chiffres du panneau d'en-tête : [[valeur, libellé], …].
export function Chiffres({ items, className = "" }) {
  return (
    <ul className={`b2-chiffres ${className}`}>
      {items.map(([n, label]) => (
        <li key={label}>
          <strong>{n}</strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
