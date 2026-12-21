"use client";

import { useEffect, useState } from "react";
import { chromeScript } from "../../_shared/chrome";
import { downloadCoursPdf } from "../../_shared/coursPdf";
import { avecFenetrePdf } from "../../_shared/pdfPrepa";
import { renderMathWhenReady } from "../../_shared/mathMarkdown";
import { Icon } from "../../_shared/icons";

// Page module (server-rendered, see page.js) : header behavior, KaTeX render
// of the "Synthèse du module" section and the full-course PDF button, which
// lives in the hero so it's visible without scrolling — wired imperatively
// by id rather than rendered here. Shows the admin edit shortcut the same
// way BacChapitreClient does (only on the admin's own browser).
// `source` : fichier qui porte le Markdown du module (les cours de Droit
// vivent dans droit.json) ; `editHref` : écran de la console qui le modifie.
// `offre` : suite proposée dans la fenêtre « Ton PDF se prépare… »
// (app/_shared/pdfPrepa.js) — le cahier du module, sinon son examen blanc.
export default function CoursDetailClient({ cours, offre = null, source = "/data/cours.json", editHref = "/admin/cours" }) {
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    chromeScript();
    const annexe = document.getElementById("coursAnnexe");
    if (annexe) renderMathWhenReady(annexe);

    // Le Markdown du module n'est pas inscrit dans la page (trop lourd) : il
    // est lu au clic dans public/data/cours.json, servi en asset statique.
    const pdfBtn = document.getElementById("coursPdfBtn");
    const onPdf = async () => {
      if (pdfBtn.disabled) return;
      pdfBtn.disabled = true;
      try {
        await avecFenetrePdf(
          async () => {
            const list = await fetch(source).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
            const complet = list.find((x) => x.id === cours.id);
            if (!complet) throw new Error("module introuvable");
            // Fiche complète (catégorie, semestre, filière : couleur et page de
            // garde du PDF), complétée par ce que la page a reçu.
            await downloadCoursPdf({ ...complet, ...cours, content: complet.content });
          },
          { offre, ar: cours.langue === "ar" },
        );
      } catch {
        // Réseau coupé : la fenêtre le dit, le bouton redevient cliquable.
      } finally {
        pdfBtn.disabled = false;
      }
    };
    pdfBtn?.addEventListener("click", onPdf);
    try {
      setAdmin(localStorage.getItem("sc_no_track") === "1");
    } catch {}
    return () => pdfBtn?.removeEventListener("click", onPdf);
  }, [cours, offre, source]);

  if (!admin) return null;
  return (
    <a className="bac-edit-fab" href={editHref}>
      <Icon name="pen" size={17} />
      Modifier ce module
    </a>
  );
}
