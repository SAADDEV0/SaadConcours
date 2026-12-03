"use client";

import { useEffect } from "react";

function norm(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

// Filtre les sections prérendues de /boutique (niveau, semestre, recherche)
// sans rechargement : comme sur /cours, toutes les cartes restent dans le HTML
// servi et le filtre ne fait que les masquer.
export default function BoutiqueExplorer({ initialData }) {
  useEffect(() => {
    const ALL = initialData || [];
    // Lien /boutique?niveau=… (fiche d'un cahier) : les cahiers de Master ont
    // leur puce « Master » dans la rangée des semestres.
    let niveau = new URLSearchParams(location.search).get("niveau") || "";
    let semestre = "";
    if (niveau === "master") {
      niveau = "";
      semestre = "Master";
    }
    const groupes = [...document.querySelectorAll(".bac-group[data-groupe]")];
    const search = document.getElementById("shopSearch");
    const count = document.getElementById("shopCount");
    const empty = document.getElementById("shopEmpty");
    // Une seule rangée : puces semestre (« Tous » = data-semestre vide) et
    // puces niveau pour les cahiers hors semestre ; une puce remplace l'autre.
    const chips = [...document.querySelectorAll("#shopFiltres [data-semestre], #shopFiltres [data-niveau]")];
    if (!groupes.length) return undefined;

    function apply() {
      const terms = norm(search?.value).split(/\s+/).filter(Boolean);
      const list = ALL.filter((p) => {
        if (niveau && p.niveau !== niveau) return false;
        if (semestre && p.semestre !== semestre) return false;
        if (!terms.length) return true;
        const hay = norm([p.titre, p.sousTitre, p.matiere, (p.sommaire || []).join(" "), (p.pointsForts || []).join(" ")].join(" "));
        return terms.every((t) => hay.includes(t));
      });
      const ids = new Set(list.map((p) => p.id));
      groupes.forEach((g) => {
        const cartes = [...g.querySelectorAll(".shop-card")];
        cartes.forEach((c) => {
          c.hidden = !ids.has(c.dataset.id);
        });
        g.hidden = cartes.every((c) => c.hidden);
      });
      if (empty) empty.hidden = list.length > 0;
      if (count) count.textContent = `${list.length} cahier${list.length > 1 ? "s" : ""}`;
      chips.forEach((c) => {
        const actif = c.dataset.niveau != null ? c.dataset.niveau === niveau && !semestre : c.dataset.semestre === semestre && !niveau;
        c.classList.toggle("active", actif);
        c.setAttribute("aria-pressed", actif ? "true" : "false");
      });
    }

    const onChip = (e) => {
      niveau = e.currentTarget.dataset.niveau || "";
      semestre = e.currentTarget.dataset.semestre || "";
      apply();
    };
    chips.forEach((c) => c.addEventListener("click", onChip));
    search?.addEventListener("input", apply);
    apply();
    return () => {
      chips.forEach((c) => c.removeEventListener("click", onChip));
      search?.removeEventListener("input", apply);
    };
  }, [initialData]);
  return null;
}
