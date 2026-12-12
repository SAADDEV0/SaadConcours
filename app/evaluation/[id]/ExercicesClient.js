"use client";

import { useEffect } from "react";
import { chromeScript } from "../../_shared/chrome";
import { renderMathWhenReady } from "../../_shared/mathMarkdown";

// Série d'exercices corrigés (quiz.json, `type: "exercices"`) : tout le texte
// est déjà dans le HTML du serveur (énoncés et corrigés repliés dans des
// <details>). Ce composant ne fait que brancher l'en-tête du site et composer
// les formules, comme BlogDetailClient.
export default function ExercicesClient() {
  useEffect(() => {
    chromeScript();
    document.querySelectorAll(".enonce-content").forEach(renderMathWhenReady);
  }, []);
  return null;
}
