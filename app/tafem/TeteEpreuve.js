import { Icon } from "../_shared/icons";

// Bandeau de couleur qui ouvre une épreuve : page d'un sujet et générateur.
// La couleur vient de la classe .esp-c-* du parent (.tf-ep).
export const plageDe = (questions) => (questions.length ? `${questions[0].n} à ${questions[questions.length - 1].n}` : "");

export default function TeteEpreuve({ e, children }) {
  return (
    <header className="tf-ep-tete">
      <span className="tf-ep-ic" aria-hidden="true">
        <Icon name={e.icon} size={26} strokeWidth={2} />
      </span>
      <div>
        <h2>
          <span>Épreuve {e.n} sur 4</span> {e.label}
        </h2>
        <p>{children}</p>
      </div>
    </header>
  );
}
