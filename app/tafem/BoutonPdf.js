"use client";

import { useState } from "react";
import { Icon } from "../_shared/icons";
import { avecFenetrePdf, offreTafem } from "../_shared/pdfPrepa";
import { construireTest } from "../../lib/tafemTirage";
import { pdfTafem } from "./pdfTafem";

// Télécharge un vrai sujet : textes à lire, questions, puis corrigé. Le PDF est
// fabriqué dans le navigateur, à partir du même fichier que la page, sous la
// fenêtre « Ton PDF se prépare… » commune aux cours et aux concours.
export default function BoutonPdf({ annee, duree, note = "" }) {
  const [etat, setEtat] = useState("");
  const fabriquer = async () => {
    const r = await fetch(`/data/tafem/sujet-${annee}.json`);
    if (!r.ok) throw new Error(String(r.status));
    const sujet = await r.json();
    const doc = await pdfTafem({
      etapes: construireTest({ mode: "sujet", annee, graine: 1 }, { sujet }),
      numero: (q) => q.n,
      avant: note,
      entete: {
        eyebrow: `Concours d'accès aux ENCG · Session ${annee}`,
        crumb: "Sujet TAFEM corrigé",
        titre: `Sujet du TAFEM ${annee} avec corrigé`,
        page: `TAFEM ${annee}, sujet et corrigé`,
        cellules: [
          ["Session", String(annee)],
          ["Questions", String(sujet.questions.length)],
          ["Durée", duree],
          ["Barème", "+3 / −1 / 0"],
        ],
      },
    });
    doc.save(`TAFEM ${annee} - Sujet et corrigé - SaadConcours.pdf`);
  };
  const telecharger = async () => {
    setEtat("en-cours");
    try {
      await avecFenetrePdf(fabriquer, { offre: offreTafem(annee) });
      setEtat("");
    } catch {
      setEtat("erreur");
    }
  };
  return (
    <>
      <button type="button" className="sp-btn primary" onClick={telecharger} disabled={etat === "en-cours"}>
        <Icon name="download" size={18} />
        {etat === "en-cours" ? "Préparation du PDF…" : "Télécharger le PDF"}
      </button>
      {etat === "erreur" && (
        <p className="gen-erreur" role="alert">
          Le PDF n&apos;a pas pu être préparé. Réessaie dans un instant.
        </p>
      )}
    </>
  );
}
