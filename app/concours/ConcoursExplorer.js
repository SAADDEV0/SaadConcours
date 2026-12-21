"use client";

import { useEffect } from "react";
import { chromeScript, queueTrackEvent } from "../_shared/chrome";
import { downloadConcoursPdf } from "../_shared/concoursPdf";
import { avecFenetrePdf, offreCahier, OFFRE_GENERATEUR } from "../_shared/pdfPrepa";
import { cahierDuConcours } from "../../lib/boutique";
import { isMaster } from "../../lib/concoursNiveaux";
import { FILIERE_CATEGORIES, categoryOptions, subFiliereOptions } from "../../lib/taxonomy";
import { concoursCardHtml, concoursGroupsHtml, compareConcoursRecents, anneeNum, anneeLabel } from "../_shared/concoursCard";
import { difficulteNote } from "../_shared/format";

// Tris proposés par le <select id="sortSelect"> (ConcoursListing.js).
// « recents » est l'ordre dans lequel le serveur a déjà rendu la grille.
const SORTS = {
  recents: compareConcoursRecents,
  ajouts: (a, b) => String(b.date_ajout || "").localeCompare(String(a.date_ajout || "")) || compareConcoursRecents(a, b),
  // Années non datées toujours en fin de liste, quel que soit le sens.
  anciens: (a, b) => (anneeNum(a) < 0) - (anneeNum(b) < 0) || anneeNum(a) - anneeNum(b) || compareConcoursRecents(a, b),
  facile: (a, b) => (difficulteNote(a.difficulte) ?? 9) - (difficulteNote(b.difficulte) ?? 9) || compareConcoursRecents(a, b),
  difficile: (a, b) => (difficulteNote(b.difficulte) ?? 0) - (difficulteNote(a.difficulte) ?? 0) || compareConcoursRecents(a, b),
};

// Hydrates the server-rendered /concours page: fills the filter <select>s,
// wires the download buttons on the already-visible cards, and only
// replaces the grid's innerHTML once the visitor actually filters/searches
// — the initial unfiltered list stays exactly what the server sent.
export default function ConcoursExplorer({ initialData, pageSize = 24 }) {
  useEffect(() => {
    chromeScript();

    const ALL = initialData || [];
    let filtered = ALL;
    // Nombre de cartes visibles : remis à une page à chaque filtre ou tri.
    let shown = pageSize;

    const $ = (sel) => document.querySelector(sel);

    // Catégories de la taxonomie qui ont au moins un sujet dans cette liste :
    // les Masters de droit (DRT) ne s'affichent que sur /concours/droit, et
    // inversement les catégories d'économie-gestion n'y apparaissent pas.
    const presentes = new Set(ALL.map((c) => c.categorie).filter(Boolean));
    const CATEGORIES = FILIERE_CATEGORIES.filter((cat) => presentes.has(cat.code));

    // initialData ne porte que les données des cartes (concoursListItem) :
    // le texte des sujets (énoncé, notions clés) n'est chargé qu'au
    // premier PDF, depuis le fichier statique que
    // Cloudflare sert sans invoquer le Worker (~1 Mo compressé, une fois).
    let fullById = null;
    let fullPromise = null;
    // Fiches de la boutique, pour proposer le cahier du Master dans la fenêtre
    // du PDF. Injoignable : pas de cahier, le générateur est proposé.
    let boutiquePromise = null;
    function loadBoutique() {
      if (!boutiquePromise) {
        boutiquePromise = fetch("/data/boutique.json")
          .then((r) => (r.ok ? r.json() : []))
          .catch(() => []);
      }
      return boutiquePromise;
    }

    function loadFull() {
      if (!fullPromise) {
        fullPromise = fetch("/data/concours.json")
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
          .then((list) => {
            // Le fichier statique garde les chemins des scans : on suit la
            // carte rendue au build, qui sait s'ils sont masqués (réglage
            // `scansMasques`), pour qu'un PDF n'en contienne pas.
            const hasImg = new Map(ALL.map((c) => [c.id, c.hasImg]));
            fullById = new Map(list.map((c) => [c.id, hasImg.get(c.id) === false ? { ...c, images: [] } : c]));
            return fullById;
          })
          .catch(() => {
            fullPromise = null;
            return null;
          });
      }
      return fullPromise;
    }

    // Debounced: only reports a search term once the visitor has paused
    // typing (~1s), so a term is tallied once per real search, not once per
    // keystroke while it's still being composed. See lib/analytics.js
    // trackSearchMiss — this is the dashboard's only signal for "content
    // visitors are looking for but the catalogue doesn't have".
    let searchMissTimer = null;
    function reportSearchMissDebounced(query) {
      clearTimeout(searchMissTimer);
      searchMissTimer = setTimeout(() => {
        queueTrackEvent({ t: "search-miss", query });
      }, 900);
    }

    function uniq(arr) {
      return [...new Set(arr)].filter(Boolean).sort();
    }

    // Un filtre qui n'offre qu'une valeur (sujets nationaux sans ville, une
    // seule session, un seul établissement) ne trie rien : il est caché.
    function hideIfSingle(el, n) {
      const field = el.closest(".sp-field");
      if (field) field.style.display = n < 2 ? "none" : "";
    }

    function fillSelect(sel, values) {
      const el = $(sel);
      hideIfSingle(el, values.filter(Boolean).length);
      values.forEach((v) => {
        const opt = document.createElement("option");
        opt.value = v;
        opt.textContent = v;
        el.appendChild(opt);
      });
    }

    function fillFiliereSelect(categorieCode) {
      const el = $("#filterFiliere");
      el.innerHTML = '<option value="">Toutes les filières</option>';
      if (categorieCode) {
        subFiliereOptions(categorieCode).forEach((o) => {
          const opt = document.createElement("option");
          opt.value = o.value;
          opt.textContent = o.label;
          el.appendChild(opt);
        });
        return;
      }
      CATEGORIES.forEach((cat) => {
        const group = document.createElement("optgroup");
        group.label = cat.label;
        cat.sousFilieres.forEach((s) => {
          const opt = document.createElement("option");
          opt.value = s;
          opt.textContent = s;
          group.appendChild(opt);
        });
        el.appendChild(group);
      });
    }

    function stripDiacritics(s) {
      return String(s || "")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "");
    }

    function normalizeModuleKey(s) {
      return stripDiacritics(s)
        .toLowerCase()
        .trim()
        .replace(/\s+/g, " ");
    }

    // French stopwords dropped from search tokens: without this, typing
    // "management de commerce" never matches a title stored as "Management
    // du Commerce..." because "de" isn't a substring of "du".
    const SEARCH_STOPWORDS = new Set(["de", "du", "des", "le", "la", "les", "et", "un", "une", "au", "aux", "en"]);

    function searchNormalize(s) {
      return stripDiacritics(s).toLowerCase();
    }

    // Splits the query into significant words so "rabat agdal" matches a
    // record where "Rabat" (ville) and "Agdal" (etablissement) are stored in
    // separate fields, not just adjacent in one string.
    function searchTokens(q) {
      const tokens = searchNormalize(q)
        .split(/[^a-z0-9]+/)
        .filter((t) => t.length >= 2 && !SEARCH_STOPWORDS.has(t));
      if (tokens.length) return tokens;
      const fallback = searchNormalize(q).trim();
      return fallback ? [fallback] : [];
    }

    function fillModuleSelect() {
      const el = $("#filterModule");
      el.innerHTML = '<option value="">Tous les modules</option>';

      const byKey = new Map();
      ALL.forEach((c) => {
        const code = c.categorie || "";
        (c.modules || []).forEach((raw) => {
          const key = normalizeModuleKey(raw);
          if (!key) return;
          if (!byKey.has(key)) byKey.set(key, { forms: new Map(), catCounts: new Map() });
          const entry = byKey.get(key);
          entry.forms.set(raw, (entry.forms.get(raw) || 0) + 1);
          entry.catCounts.set(code, (entry.catCounts.get(code) || 0) + 1);
        });
      });

      const byCategorie = {};
      byKey.forEach((entry) => {
        const display = [...entry.forms.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "fr"))[0][0];
        const home = [...entry.catCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];
        if (!byCategorie[home]) byCategorie[home] = [];
        byCategorie[home].push(display);
      });

      CATEGORIES.forEach((cat) => {
        const mods = byCategorie[cat.code];
        if (!mods || !mods.length) return;
        const group = document.createElement("optgroup");
        group.label = cat.label;
        mods
          .sort((a, b) => a.localeCompare(b, "fr"))
          .forEach((m) => {
            const opt = document.createElement("option");
            opt.value = m;
            opt.textContent = m;
            group.appendChild(opt);
          });
        el.appendChild(group);
      });
      const uncategorized = byCategorie[""];
      if (uncategorized && uncategorized.length) {
        const group = document.createElement("optgroup");
        group.label = "Autres";
        uncategorized
          .sort((a, b) => a.localeCompare(b, "fr"))
          .forEach((m) => {
            const opt = document.createElement("option");
            opt.value = m;
            opt.textContent = m;
            group.appendChild(opt);
          });
        el.appendChild(group);
      }
    }

    function wireDownloadButtons() {
      document.querySelectorAll("#grid [data-id]").forEach((card) => {
        const btn = card.querySelector(".card-dl");
        if (!btn || btn.dataset.wired === "1") return;
        btn.dataset.wired = "1";
        btn.addEventListener("click", async (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (btn.dataset.busy === "1") return;
          btn.dataset.busy = "1";
          const id = card.dataset.id;
          // Fenêtre « Ton PDF se prépare… » ouverte dès le clic : la lecture
          // de concours.json (plusieurs Mo) fait partie de l'attente. La suite
          // proposée (le cahier du Master, sinon le générateur) est réglée
          // quand le sujet est connu — d'où l'offre passée par une promesse.
          let introuvable = false;
          const donnees = Promise.all([loadFull(), loadBoutique()]);
          const offre = donnees.then(([full, boutique]) => {
            const c = full?.get(id);
            if (!c) return null;
            const cahier = isMaster(c) ? cahierDuConcours(boutique, c) : null;
            return offreCahier(cahier) || OFFRE_GENERATEUR;
          });
          try {
            await avecFenetrePdf(
              async () => {
                const c = (await donnees)[0]?.get(id);
                if (!c) {
                  introuvable = true;
                  throw new Error("sujet introuvable");
                }
                await downloadConcoursPdf(c);
              },
              { offre },
            );
          } catch {
            // Message d'erreur déjà affiché dans la fenêtre.
          } finally {
            btn.dataset.busy = "";
          }
          // Fichier injoignable : la fiche du sujet a son propre bouton PDF.
          if (introuvable) window.location.href = `/concours/${encodeURIComponent(id)}`;
        });
      });
    }

    const FILTER_SELECTS = ["#filterVille", "#filterCategorie", "#filterFiliere", "#filterEtab", "#filterAnnee", "#filterModule"];

    // Badge du bouton « Filtres », bouton « Voir les N résultats » de la
    // feuille (téléphone) et pastilles des filtres actifs au-dessus de la
    // liste : un filtre posé reste visible, et se retire d'un geste.
    function syncFilterPanel() {
      const label = `${filtered.length} sujet${filtered.length > 1 ? "s" : ""}`;
      // Pastilles de catégorie : suivent le <select> du panneau.
      const cat = $("#filterCategorie").value;
      document.querySelectorAll(".sp-cat-chip").forEach((b) => {
        const on = (b.dataset.cat || "") === cat;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      // La catégorie a ses pastilles : elle ne compte pas dans le badge.
      const actifs = FILTER_SELECTS.filter((id) => id !== "#filterCategorie" && $(id).value);
      document.querySelectorAll(".sp-filter-badge").forEach((b) => {
        b.textContent = String(actifs.length);
        b.hidden = actifs.length === 0;
      });
      $("#filterApply").textContent = filtered.length ? `Voir les ${label}` : "Aucun résultat";
      const chips = $("#activeFilters");
      if (chips) {
        chips.innerHTML = actifs
          .map((id) => {
            const el = $(id);
            const text = el.options[el.selectedIndex]?.textContent || el.value;
            return `<button type="button" class="sp-active-chip" data-clear="${id}" aria-label="Retirer le filtre ${text.replace(/"/g, "&quot;")}">${text.replace(/</g, "&lt;")}<svg class="ic" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>`;
          })
          .join("");
      }
    }

    // Bouton « Voir plus » : caché quand toutes les cartes sont visibles.
    function syncMore() {
      const restants = Math.max(0, filtered.length - shown);
      $("#moreWrap").hidden = restants === 0;
      $("#moreCount").textContent = `(${restants} restant${restants > 1 ? "s" : ""})`;
    }

    // Groupes par année seulement quand la liste est triée par année.
    function groupe() {
      const sort = $("#sortSelect").value;
      return sort === "recents" || sort === "anciens";
    }

    // Ajoute des lignes à la liste : dans le groupe de leur année (créé au
    // besoin) quand la liste est groupée, sinon dans une liste unique.
    function appendRows(grid, items) {
      if (!groupe()) {
        let rows = grid.querySelector(":scope > .sp-year-group > .sp-rows");
        if (!rows) {
          grid.insertAdjacentHTML("beforeend", '<section class="sp-year-group"><div class="sp-rows"></div></section>');
          rows = grid.querySelector(":scope > .sp-year-group > .sp-rows");
        }
        rows.insertAdjacentHTML("beforeend", items.map((c) => concoursCardHtml(c)).join(""));
        return;
      }
      let rest = items;
      const last = grid.lastElementChild;
      if (last && rest.length && last.dataset.annee === anneeLabel(rest[0])) {
        const same = [];
        while (rest.length && anneeLabel(rest[0]) === last.dataset.annee) same.push(rest.shift());
        last.querySelector(".sp-rows").insertAdjacentHTML("beforeend", same.map((c) => concoursCardHtml(c, { annee: false })).join(""));
      }
      if (rest.length) grid.insertAdjacentHTML("beforeend", concoursGroupsHtml(rest));
    }

    function renderGrid() {
      $("#resultsCount").textContent = `${filtered.length} sujet${filtered.length > 1 ? "s" : ""}`;
      syncFilterPanel();
      const grid = $("#grid");
      shown = pageSize;
      if (filtered.length === 0) {
        grid.innerHTML = `<div class="sp-empty sp-rows-empty">Aucun sujet ne correspond. Essaie un autre mot, ou retire un filtre.</div>`;
        syncMore();
        return;
      }
      grid.innerHTML = "";
      appendRows(grid, filtered.slice(0, shown));
      wireDownloadButtons();
      syncMore();
    }

    // Les cartes suivantes ne sont pas dans le HTML (la page n'en envoie
    // qu'une page) : on les ajoute par paquets depuis initialData, et le focus
    // passe sur la première ajoutée pour que le clavier enchaîne naturellement.
    $("#moreBtn").onclick = () => {
      const grid = $("#grid");
      const suivants = filtered.slice(shown, shown + pageSize);
      appendRows(grid, suivants);
      const premier = grid.querySelectorAll(".sp-row")[shown];
      shown += suivants.length;
      wireDownloadButtons();
      syncMore();
      premier?.focus({ preventScroll: true });
    };

    function sortFiltered() {
      const cmp = SORTS[$("#sortSelect").value] || SORTS.recents;
      filtered = [...filtered].sort(cmp);
    }

    function applyFilters() {
      const ville = $("#filterVille").value;
      const categorie = $("#filterCategorie").value;
      const filiere = $("#filterFiliere").value;
      const etab = $("#filterEtab").value;
      const annee = $("#filterAnnee").value;
      // Named moduleFilter, not `module`: a bare `module` binding collides
      // with the CommonJS free variable the bundler injects, which webpack
      // flags (@next/next/no-assign-module-variable) as a real hazard.
      const moduleFilter = $("#filterModule").value;
      const q = $("#searchInput").value.trim().toLowerCase();

      filtered = ALL.filter((c) => {
        if (ville && c.ville !== ville) return false;
        if (categorie && c.categorie !== categorie) return false;
        if (filiere && c.filiere !== filiere) return false;
        if (etab && c.etablissement !== etab) return false;
        if (annee && String(c.annee) !== annee) return false;
        if (moduleFilter) {
          const key = normalizeModuleKey(moduleFilter);
          if (!(c.modules || []).some((m) => normalizeModuleKey(m) === key)) return false;
        }
        // La recherche ne porte que sur le titre du master (celui affiché sur
        // la carte), la faculté et la ville : pas sur l'énoncé, les notions
        // ni les modules.
        if (q) {
          const hay = searchNormalize([c.master_reel || c.filiere, c.master_fr, c.etablissement, c.ville].join(" "));
          const tokens = searchTokens(q);
          if (!tokens.every((t) => hay.includes(t))) return false;
        }
        return true;
      });

      sortFiltered();
      renderGrid();

      if (q.length >= 2 && filtered.length === 0) reportSearchMissDebounced(q);
      else clearTimeout(searchMissTimer);
    }

    function initFilters() {
      const villes = uniq(ALL.map((c) => c.ville));
      const etabs = uniq(ALL.map((c) => c.etablissement));
      const annees = uniq(ALL.map((c) => c.annee)).sort((a, b) => String(b).localeCompare(String(a)));

      fillSelect("#filterVille", villes);
      const catEl = $("#filterCategorie");
      hideIfSingle(catEl, categoryOptions().filter((o) => presentes.has(o.value)).length);
      categoryOptions()
        .filter((o) => presentes.has(o.value))
        .forEach((o) => {
          const opt = document.createElement("option");
          opt.value = o.value;
          opt.textContent = o.label;
          catEl.appendChild(opt);
        });
      fillFiliereSelect("");
      fillSelect("#filterEtab", etabs);
      fillSelect("#filterAnnee", annees);
      fillModuleSelect();

      $("#filterCategorie").addEventListener("change", () => {
        fillFiliereSelect($("#filterCategorie").value);
        applyFilters();
      });
      ["#filterVille", "#filterFiliere", "#filterEtab", "#filterAnnee", "#filterModule"].forEach((id) => {
        $(id).addEventListener("change", applyFilters);
      });
      $("#searchInput").addEventListener("input", applyFilters);
      // Le filtrage est instantané : « Entrée » ferme seulement le clavier mobile.
      $("#listSearchForm").addEventListener("submit", (e) => {
        e.preventDefault();
        $("#searchInput").blur();
      });
      $("#sortSelect").addEventListener("change", () => {
        sortFiltered();
        renderGrid();
      });
      $("#resetBtn").addEventListener("click", () => {
        ["#filterVille", "#filterCategorie", "#filterEtab", "#filterAnnee", "#filterModule"].forEach((id) => ($(id).value = ""));
        fillFiliereSelect("");
        $("#searchInput").value = "";
        applyFilters();
      });
      // Pastilles de catégorie : posent la catégorie du panneau.
      document.querySelectorAll(".sp-cat-chip").forEach((b) => {
        b.onclick = () => {
          $("#filterCategorie").value = b.dataset.cat || "";
          fillFiliereSelect($("#filterCategorie").value);
          applyFilters();
        };
      });
      // Pastille d'un filtre actif : la toucher retire ce filtre. Propriété
      // plutôt qu'addEventListener : l'effet tourne deux fois en StrictMode.
      $("#activeFilters").onclick = (e) => {
        const chip = e.target.closest("[data-clear]");
        if (!chip) return;
        const id = chip.getAttribute("data-clear");
        $(id).value = "";
        if (id === "#filterCategorie") fillFiliereSelect("");
        applyFilters();
      };
    }

    initFilters();
    wireDownloadButtons();

    const statPill = document.getElementById("statPill");
    if (statPill) statPill.textContent = `${ALL.length} concours`;

    // Prefills from ?q= so a direct link lands on filtered results instead
    // of the full list.
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) {
      $("#searchInput").value = q;
      applyFilters();
    }
  }, [initialData, pageSize]);

  return null;
}
