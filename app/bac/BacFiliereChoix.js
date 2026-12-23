"use client";

import { useEffect, useState } from "react";

// Choix de la filière (SE / SGC) sur les pages du 2ème Bac dont le programme
// change d'une filière à l'autre. Les deux plans sont dans la page (rendus au
// build) ; ce bouton dit lequel montrer, par l'attribut data-fil du bloc
// .bac-space (voir bac.css). Le choix est gardé dans le navigateur : l'élève
// ne le fait qu'une fois. Rien ne passe par l'URL ni par le serveur.
const CLE = "sc_bac_filiere";
const EVENEMENT = "sc:bac-filiere";

function filiereGardee() {
  try {
    return localStorage.getItem(CLE);
  } catch {
    return null;
  }
}

function garderFiliere(code) {
  try {
    localStorage.setItem(CLE, code);
  } catch {}
}

export default function BacFiliereChoix({ filieres, defaut, label = "Ma filière" }) {
  const [choix, setChoix] = useState(defaut);

  const montrer = (code) => {
    setChoix(code);
    const bloc = document.querySelector(".bac-space");
    if (bloc) bloc.dataset.fil = code;
    window.dispatchEvent(new Event(EVENEMENT));
  };

  useEffect(() => {
    const garde = filiereGardee();
    if (!garde || garde === defaut || !filieres.some((f) => f.code === garde)) return;
    montrer(garde);
    // Changer de plan change la hauteur de la page : on revient sur l'ancre
    // demandée (#examens, #sgc-3), que le navigateur avait visée avant.
    const cible = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (cible) cible.scrollIntoView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choisir = (code) => {
    montrer(code);
    garderFiliere(code);
  };

  return (
    <div className="b2-choix" role="group" aria-label={label}>
      {filieres.map((f) => (
        <button key={f.code} type="button" className={`b2-choix-btn${choix === f.code ? " active" : ""}`} aria-pressed={choix === f.code} onClick={() => choisir(f.code)}>
          <strong>{f.court}</strong>
          {f.label !== f.court && <span>{f.label}</span>}
        </button>
      ))}
    </div>
  );
}

// Page d'une filière : la visiter vaut choix.
export function RetenirFiliere({ code }) {
  useEffect(() => garderFiliere(code), [code]);
  return null;
}

// Accueil du Bac : signale la carte de la filière déjà choisie.
export function MarquerFiliere() {
  useEffect(() => {
    const garde = filiereGardee();
    const bloc = document.querySelector(".bac-space");
    if (garde && bloc) bloc.dataset.mienne = garde;
  }, []);
  return null;
}

// Page chapitre : amène le chapitre ouvert au milieu du sommaire de gauche, qui
// défile seul (sinon le chapitre 15 est hors de vue). La page ne bouge pas.
export function CentrerSommaire() {
  useEffect(() => {
    const centrer = () => {
      // Une liste par filière : celle qui est affichée.
      const actif = [...document.querySelectorAll(".b2-side-scroll a.active")].find((a) => a.offsetParent);
      const boite = actif?.closest(".b2-side-scroll");
      if (!boite || !actif) return;
      const ecart = actif.getBoundingClientRect().top - boite.getBoundingClientRect().top;
      boite.scrollTop += ecart - (boite.clientHeight - actif.offsetHeight) / 2;
    };
    centrer();
    window.addEventListener(EVENEMENT, centrer);
    return () => window.removeEventListener(EVENEMENT, centrer);
  }, []);
  return null;
}
