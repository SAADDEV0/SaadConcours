"use client";

import { useEffect, useState } from "react";

// Choix de la filière (SE / SGC) sur les pages du 2ème Bac dont le programme
// change d'une filière à l'autre. Les deux plans sont dans la page (rendus au
// build) ; ce bouton dit lequel montrer, par l'attribut data-fil du bloc
// .bac-space (voir bac.css). Le choix est gardé dans le navigateur : l'élève
// ne le fait qu'une fois. Rien ne passe par l'URL ni par le serveur.
const CLE = "sc_bac_filiere";

export default function BacFiliereChoix({ filieres, defaut, label = "Ma filière" }) {
  const [choix, setChoix] = useState(defaut);

  const montrer = (code) => {
    setChoix(code);
    const bloc = document.querySelector(".bac-space");
    if (bloc) bloc.dataset.fil = code;
  };

  useEffect(() => {
    let garde = null;
    try {
      garde = localStorage.getItem(CLE);
    } catch {}
    if (garde && garde !== defaut && filieres.some((f) => f.code === garde)) montrer(garde);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choisir = (code) => {
    montrer(code);
    try {
      localStorage.setItem(CLE, code);
    } catch {}
  };

  return (
    <div className="bac-fil-choix" role="group" aria-label={label}>
      <span className="bac-fil-choix-label">{label}</span>
      {filieres.map((f) => (
        <button key={f.code} type="button" className={`bac-year-tab${choix === f.code ? " active" : ""}`} aria-pressed={choix === f.code} onClick={() => choisir(f.code)}>
          <span className="bac-fil-long">{f.label}</span>
          <span className="bac-fil-court">{f.court}</span>
        </button>
      ))}
    </div>
  );
}

// Page d'une filière : la visiter vaut choix.
export function RetenirFiliere({ code }) {
  useEffect(() => {
    try {
      localStorage.setItem(CLE, code);
    } catch {}
  }, [code]);
  return null;
}
