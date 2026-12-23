"use client";

import { LETTRES, epreuveParCle, reponseDe, typeParCle } from "../../lib/tafem";

// PDF d'un test du TAFEM : les textes à lire, les questions, puis le corrigé expliqué.
// Sert au générateur et au bouton « Télécharger le PDF » de chaque sujet.
// `etapes` : sortie de construireTest (lib/tafemTirage.js). `numero` : numéro imprimé
// (celui du livret pour un vrai sujet, l'ordre du tirage sinon). `avant` : note en tête.
export async function pdfTafem({ etapes, entete, revision = false, numero = (q, i) => i, avant = "" }) {
  const { buildConcoursPdf } = await import("../_shared/concoursPdf");
  const enonce = avant ? [avant, ""] : [];
  const corrige = [];
  let i = 0;
  for (const e of etapes) {
    const titre = revision ? "Questions à refaire" : epreuveParCle(e.epreuve).label;
    if (e.lecture) {
      for (const t of e.lecture)
        enonce.push(
          `## Texte à mémoriser : ${t.titre}`,
          "",
          ...t.paragraphes.flatMap((p) => [p, ""]),
          ...(t.annee ? ["*Texte rédigé par SaadConcours, ce n'est pas l'article du livret.*", ""] : []),
        );
      continue;
    }
    enonce.push(`## ${titre}${revision ? "" : ` (${e.questions.length} questions, ${e.minutes} min)`}`, "");
    corrige.push(`## ${titre}`, "");
    for (const q of e.questions) {
      const n = numero(q, ++i);
      enonce.push(`### Question ${n}`, "", ...q.enonce.split("\n").flatMap((l) => [l, ""]), ...q.options.map((o, k) => `- **${LETTRES[k]})** ${o}`), "");
      corrige.push(`**Question ${n}. ${reponseDe(q)}** ${q.explication} *Méthode : ${typeParCle[q.type].reflexe}*`, "");
    }
  }
  // Les polices du PDF n'ont ni l'espace fine insécable, ni le signe « parallèle », ni la racine.
  const net = (l) => l.join("\n").replace(/\u202f/g, "\u00a0").replace(/∥/g, "//").replace(/(\d)√/g, "$1 × √").replace(/√(?:\(([^)]*)\)|(\d+))/g, (_, a, b) => `racine(${a || b})`);
  return buildConcoursPdf({ id: "", enonce_md: net(enonce), corrige_md: net(corrige), entete }, undefined, { compress: true });
}
