// Liste compacte de sujets de concours liés à un module de cours
// (lib/concoursParModule.js) : page du module et pages de chapitre FSJES.
import { Icon } from "./icons";

export default function ConcoursLies({ id, titre, intro, sujets, lienTous }) {
  if (!sujets.length) return null;
  return (
    <section id={id} className="bac-semestre">
      <h2 className="bac-semestre-title">
        <span className="bac-semestre-code">
          <Icon name="library" size={16} />
        </span>
        {titre}
      </h2>
      {intro && <p className="sp-concours-intro">{intro}</p>}
      <ul className="sp-concours-list">
        {sujets.map((s) => (
          <li key={s.id}>
            <a href={`/concours/${encodeURIComponent(s.id)}`}>
              <span className="sp-concours-annee">
                <Icon name="calendar" size={13} strokeWidth={2.2} />
                {/^\d{4}$/.test(String(s.annee)) ? s.annee : "—"}
              </span>
              <span className="sp-concours-titre" dir="auto">
                {s.titre}
              </span>
              <span className="sp-concours-lieu">
                <Icon name="pin" size={13} strokeWidth={2} />
                <span>
                  {s.etablissement}
                  {s.ville ? ` · ${s.ville}` : ""}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {lienTous && (
        <a className="sp-concours-more" href={lienTous.href}>
          {lienTous.label} →
        </a>
      )}
    </section>
  );
}
