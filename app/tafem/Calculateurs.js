"use client";

import { useState } from "react";
import { virgule } from "../_shared/genCommun";

const nombre = (s) => {
  const x = Number(String(s).replace(",", "."));
  return s === "" || !Number.isFinite(x) ? null : x;
};

// Score au barème officiel : +3, −1, 0 sur 100 questions.
export function CalculScore() {
  const [justes, setJustes] = useState("55");
  const [fausses, setFausses] = useState("25");
  const j = nombre(justes);
  const f = nombre(fausses);
  const ok = j !== null && f !== null && j >= 0 && f >= 0 && j + f <= 100 && Number.isInteger(j) && Number.isInteger(f);
  return (
    <div className="tf-calcul cd-card">
      <h3>Calculer un score</h3>
      <div className="tf-champs">
        <label>
          Réponses justes
          <input type="number" inputMode="numeric" min="0" max="100" value={justes} onChange={(e) => setJustes(e.target.value)} />
        </label>
        <label>
          Réponses fausses
          <input type="number" inputMode="numeric" min="0" max="100" value={fausses} onChange={(e) => setFausses(e.target.value)} />
        </label>
      </div>
      <p className="tf-resultat" aria-live="polite">
        {ok ? (
          <>
            <strong>{3 * j - f} points sur 300</strong>
            <span>
              {3 * j} gagnés, {f} perdu{f > 1 ? "s" : ""}, {100 - j - f} question{100 - j - f > 1 ? "s" : ""} sans réponse
            </span>
          </>
        ) : (
          <span>Entre deux nombres entiers dont le total ne dépasse pas 100.</span>
        )}
      </p>
    </div>
  );
}

// Note de présélection : 75 % national, 25 % régional.
export function CalculPreselection() {
  const [national, setNational] = useState("14");
  const [regional, setRegional] = useState("13");
  const n = nombre(national);
  const r = nombre(regional);
  const ok = n !== null && r !== null && n >= 0 && n <= 20 && r >= 0 && r <= 20;
  return (
    <div className="tf-calcul cd-card">
      <h3>Estimer sa note de présélection</h3>
      <div className="tf-champs">
        <label>
          Examen national
          <input type="number" inputMode="decimal" min="0" max="20" step="0.01" value={national} onChange={(e) => setNational(e.target.value)} />
        </label>
        <label>
          Examen régional
          <input type="number" inputMode="decimal" min="0" max="20" step="0.01" value={regional} onChange={(e) => setRegional(e.target.value)} />
        </label>
      </div>
      <p className="tf-resultat" aria-live="polite">
        {ok ? (
          <>
            <strong>{virgule(0.75 * n + 0.25 * r)} sur 20</strong>
            <span>
              0,75 × {virgule(n)} + 0,25 × {virgule(r)}
            </span>
          </>
        ) : (
          <span>Entre deux notes entre 0 et 20.</span>
        )}
      </p>
    </div>
  );
}
