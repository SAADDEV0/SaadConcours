import { concoursGroupsHtml, concoursListItem, compareConcoursRecents, CONCOURS_PAGE_SIZE } from "../_shared/concoursCard";
import { FILIERE_CATEGORIES } from "../../lib/taxonomy";
import ConcoursExplorer from "./ConcoursExplorer";
import { Icon } from "../_shared/icons";
import { concoursCatStyle } from "../_shared/categoryStyle";

// Libellés courts des catégories, pour les pastilles au-dessus de la liste
// (les libellés complets restent dans le panneau de filtres).
const CATEGORIE_COURTE = {
  FCA: "Finance & Audit",
  MRH: "Management & RH",
  MCL: "Marketing & Commerce",
  EAPP: "Économie",
  EDMQ: "Data & Économétrie",
  DRT: "Droit",
  CPGE: "Prépa",
};

// Recherche, filtres et liste de sujets, communs aux pages de liste (/concours
// pour le Master, /concours/licence-excellence, /concours/droit,
// /concours/cnaem). Chaque page passe sa propre liste déjà filtrée par niveau.
//
// Refonte 2026-12 : en tête, la recherche, le bouton « Filtres » et le tri ;
// dessous, une pastille par catégorie présente (le filtre le plus utilisé,
// toujours à portée) ; les filtres rares (ville, établissement, année,
// filière, module) sont dans un panneau qui glisse du bas. Sur grand écran
// (space.css, .sp-listing-layout), ce panneau devient une colonne fixe à
// droite de la liste. Les sujets sont regroupés par année.
export default function ConcoursListing({ concours: liste, gridTitle = "Tous les sujets", sideLinks = [], pageSize = CONCOURS_PAGE_SIZE }) {
  const concours = [...liste].sort(compareConcoursRecents);
  const nbResultats = `${concours.length} sujet${concours.length > 1 ? "s" : ""}`;
  const restants = Math.max(0, concours.length - pageSize);
  const presentes = new Set(concours.map((c) => c.categorie).filter(Boolean));
  const categories = FILIERE_CATEGORIES.filter((cat) => presentes.has(cat.code));
  return (
    <>
      <div className="sp-listing-layout">
        <div className="sp-listing">
          <div className="sp-list-tools">
            {/* Recherche posée au-dessus de la liste qu'elle filtre (titre du
               master, faculté, ville) ; /recherche cherche dans tout le site. */}
            <form className="sp-search" role="search" id="listSearchForm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7.5" />
                <path d="m21 21-4.5-4.5" />
              </svg>
              <input
                type="search"
                id="searchInput"
                placeholder="Master, faculté, ville…"
                aria-label="Rechercher un concours par titre du master, faculté ou ville"
                autoComplete="off"
                enterKeyHint="search"
              />
            </form>
            <button type="button" className="sp-filter-btn" data-sheet-open="filterSheet" aria-controls="filterSheet" aria-expanded="false">
              <Icon name="sliders" size={16} />
              Filtres
              <span className="sp-filter-badge" hidden />
            </button>
            <label className="sp-sort">
              <span className="sr-only">Trier</span>
              <select id="sortSelect" defaultValue="recents" aria-label="Trier les sujets">
                <option value="recents">Plus récents</option>
                <option value="ajouts">Derniers ajoutés</option>
                <option value="anciens">Plus anciens</option>
                <option value="facile">Plus faciles</option>
                <option value="difficile">Plus difficiles</option>
              </select>
            </label>
          </div>

          {categories.length > 1 && (
            <div className="sp-cat-chips" role="group" aria-label="Catégorie">
              <button type="button" className="sp-cat-chip active" data-cat="" aria-pressed="true">
                Tout
              </button>
              {categories.map((cat) => (
                <button key={cat.code} type="button" className={`sp-cat-chip esp-c-${concoursCatStyle(cat.code).couleur}`} data-cat={cat.code} aria-pressed="false" title={cat.label}>
                  <Icon name={concoursCatStyle(cat.code).icone} size={15} strokeWidth={2} />
                  {CATEGORIE_COURTE[cat.code] || cat.label}
                </button>
              ))}
            </div>
          )}

          <div className="sp-results-head">
            <h2 className="sr-only">{gridTitle}</h2>
            <div className="sp-active-filters" id="activeFilters" />
            <span className="sp-count" id="resultsCount" aria-live="polite">
              {nbResultats}
            </span>
          </div>

          <div
            className="sp-groups"
            id="grid"
            dangerouslySetInnerHTML={{
              // Les premières lignes seulement : la suite vient de initialData
              // (« Voir plus », filtres). Chaque fiche reste liée en HTML depuis
              // son hub de ville et de master (lib/concoursHubs.js). Le CNAEM
              // n'en a pas : sa page passe un `pageSize` qui affiche tout.
              __html: concoursGroupsHtml(concours.slice(0, pageSize)),
            }}
          />
          <div className="sp-more" id="moreWrap" hidden={restants === 0}>
            <button type="button" className="sp-btn sp-more-btn" id="moreBtn">
              Voir plus de sujets <span id="moreCount">({restants} restants)</span>
            </button>
          </div>

          {sideLinks.length > 0 && (
            <nav className="sp-see-also" aria-label="Pour aller plus loin">
              <span>Voir aussi</span>
              {sideLinks.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </nav>
          )}
        </div>

        {/* Panneau des filtres : feuille du bas, colonne de droite sur grand écran. */}
        <div className="sheet sp-filter-sheet" id="filterSheet" role="dialog" aria-modal="true" aria-label="Filtrer les sujets">
          <div className="sheet-head">
            <span className="sheet-title">Filtres</span>
            <button type="button" className="sheet-close" data-sheet-close aria-label="Fermer les filtres">
              <Icon name="x" size={18} />
            </button>
          </div>
          <div className="sp-fields">
            <label className="sp-field">
              <span>Catégorie</span>
              <select id="filterCategorie">
                <option value="">Toutes les catégories</option>
              </select>
            </label>
            <label className="sp-field">
              <span>Filière</span>
              <select id="filterFiliere">
                <option value="">Toutes les filières</option>
              </select>
            </label>
            <label className="sp-field">
              <span>Ville</span>
              <select id="filterVille">
                <option value="">Toutes les villes</option>
              </select>
            </label>
            <label className="sp-field">
              <span>Établissement</span>
              <select id="filterEtab">
                <option value="">Tous les établissements</option>
              </select>
            </label>
            <label className="sp-field">
              <span>Année</span>
              <select id="filterAnnee">
                <option value="">Toutes les années</option>
              </select>
            </label>
            <label className="sp-field">
              <span>Module au programme</span>
              <select id="filterModule">
                <option value="">Tous les modules</option>
              </select>
            </label>
          </div>
          <div className="sp-sheet-actions">
            <button type="button" className="sp-btn" id="resetBtn">
              Réinitialiser
            </button>
            <button type="button" className="sp-btn primary" id="filterApply" data-sheet-close>
              Voir les {nbResultats}
            </button>
          </div>
        </div>
      </div>

      {/* Données des lignes seulement : voir concoursListItem. */}
      <ConcoursExplorer initialData={concours.map(concoursListItem)} pageSize={pageSize} />
    </>
  );
}
