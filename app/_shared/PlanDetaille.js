import { sectionsDuCours } from "./ancresCours";

// Plan détaillé d'un module (pages /cours/[id] et /droit/[id]) : les sections de
// chaque chapitre, avec un lien direct vers la section. L'étudiant qui cherche
// une notion précise la trouve sans ouvrir les chapitres un par un.
// Lu dans le cours lui-même : rien à tenir à jour. Rien ne s'affiche si les
// chapitres n'ont pas de sections.
export default function PlanDetaille({ chapitres, hrefChapitre, ar = false }) {
  const plan = chapitres.map((ch) => ({ ch, sections: sectionsDuCours(ch.cours) })).filter((p) => p.sections.length > 1);
  if (!plan.length) return null;
  const dir = ar ? "rtl" : undefined;
  const lang = ar ? "ar" : undefined;
  return (
    <section id="plan" className="bac-semestre plan-detaille" dir={dir} lang={lang}>
      <h2 className="bac-section-title">{ar ? "التصميم المفصل للدرس" : "Plan détaillé du cours"}</h2>
      {plan.map(({ ch, sections }, i) => (
        <details key={ch.slug} className="fs-sommaire" open={i === 0}>
          <summary className="fs-sommaire-title">
            {ch.numero}. {ch.titre}
          </summary>
          <ol>
            {sections.map((s) => (
              <li key={s.ancre}>
                <a href={`${hrefChapitre(ch)}#${s.ancre}`}>{s.texte}</a>
              </li>
            ))}
          </ol>
        </details>
      ))}
    </section>
  );
}
