import { LETTRES, typeParCle, lienMethode } from "../../lib/tafem";

// Une question de QCM avec sa réponse repliée : énoncé, quatre propositions, puis
// l'explication et le réflexe de méthode du type. Rendu au build, sans JavaScript.
export function Enonce({ texte }) {
  return String(texte)
    .split("\n")
    .map((l, i) => <p key={i}>{l}</p>);
}

export default function Question({ q, titre, niveau = 3, methode = true }) {
  const T = `h${niveau}`;
  const type = typeParCle[q.type];
  return (
    <article className="tf-q cd-card" id={q.annee ? undefined : `q${q.n}`}>
      <div className="tf-q-head">
        <T className="tf-q-num">{titre}</T>
        <span className="tf-q-type">{type.label}</span>
      </div>
      <div className="tf-q-enonce">
        <Enonce texte={q.enonce} />
      </div>
      <ol className="tf-opts">
        {q.options.map((o, i) => (
          <li key={i} className="tf-opt">
            <span className="tf-lettre">{LETTRES[i]}</span>
            <span>{o}</span>
          </li>
        ))}
      </ol>
      <details className="gen-corrige">
        <summary>Voir la réponse{methode ? " et la méthode" : ""}</summary>
        <p>
          <strong className="tf-bonne">Réponse {LETTRES[q.bonne]}.</strong> {q.explication}
        </p>
        {methode && (
          <p className="tf-methode">
            <strong>Méthode.</strong> {type.reflexe} <a href={lienMethode(q.type)}>Voir la fiche « {type.label} »</a>
          </p>
        )}
      </details>
    </article>
  );
}
