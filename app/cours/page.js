import { getAllBoutique, getAllCours } from "@/lib/store";
import { chromeHtml, footerHtml } from "../_shared/chrome";
import { COURS_CATEGORIES, LICENCE_PARCOURS, LICENCE_SEMESTRES, LICENCE_FILIERES, coursSortComparator, licenceParcoursLabel, licenceFiliereLabel } from "../../lib/coursTaxonomy";
import { fsjesModule } from "../../lib/fsjesChapitres";
import { cahierDuCours } from "../../lib/boutique";
import { droitOuvert } from "../../lib/droit";
import { contenuOuvert } from "../../lib/espaces";
import { breadcrumbJsonLd, collectionJsonLd } from "../_shared/listingSchema";
import JsonLd from "../_shared/JsonLd";
import CoursExplorer from "./CoursExplorer";
import { Icon } from "../_shared/icons";
import { coursCatStyle } from "../_shared/categoryStyle";

// Served as prerendered HTML instead of rendered per request. lib/github.js
// reads the data JSON with `cache: "no-store"` (concours.json is 2.59MB, past
// Next's 2MB fetch-cache entry limit), and a no-store fetch in the render
// path opts the whole route out of static generation.
//
// No revalidation window at all: freshness comes from deploys, not ISR.
// Every admin edit commits to GitHub, which triggers a redeploy that rebuilds
// every page.
export const dynamic = "force-static";
export const revalidate = false;

// Une ligne par module, regroupées par semestre. Toutes les lignes sont dans
// le HTML servi (liens réels pour les robots) ; CoursExplorer ne fait que les
// masquer selon les filtres.
// Seuls les champs affichés sont passés à la carte : le Markdown complet du
// module n'a rien à faire dans les props sérialisées de la page.
function carteModule(c, boutique) {
  const { chapitres } = fsjesModule(c);
  return {
    cahier: Boolean(cahierDuCours(boutique, c.id)),
    id: c.id,
    module: c.module,
    description: c.description,
    available: c.available,
    parcours: c.parcours,
    semestre: c.semestre,
    filiere: c.filiere,
    category: c.category,
    nbChapitres: chapitres.length,
    search: [c.module, c.title, c.description, ...chapitres.map((x) => x.titre)].join(" ").toLowerCase(),
  };
}

// Une ligne par module dans une liste groupée par semestre (refonte 2026-12) :
// le nom, une ligne de description (complète dans le HTML), puis le nombre de
// chapitres, le parcours ou la filière, et le cahier s'il existe.
function ModuleRow({ c }) {
  const tag = c.filiere ? licenceFiliereLabel(c.filiere) : c.parcours ? `Parcours ${licenceParcoursLabel(c.parcours)}` : "Tronc commun";
  const st = coursCatStyle(c.category);
  const inner = (
    <>
      <span className={`ico-badge esp-c-${st.couleur}`} aria-hidden="true">
        <Icon name={st.icone} size={18} strokeWidth={2} />
      </span>
      <span className="sp-row-main">
        <span className="sp-row-title">{c.module}</span>
        <span className="sp-row-desc">{c.description}</span>
        <span className="sp-row-meta">
          <span>{c.available ? `${c.nbChapitres} chapitres` : "En préparation"}</span>
          <span>{tag}</span>
          {c.cahier && <span>Cahier de préparation</span>}
        </span>
      </span>
      <span className="sp-row-chev" aria-hidden="true">
        ›
      </span>
    </>
  );
  const props = {
    className: "sp-row sp-row-module sp-row-ic",
    "data-parcours": c.parcours || "",
    "data-semestre": c.semestre || "",
    "data-filiere": c.filiere || "",
    "data-category": c.category || "",
    "data-search": c.search,
  };
  return c.available ? (
    <a href={`/cours/${encodeURIComponent(c.id)}`} {...props}>
      {inner}
    </a>
  ) : (
    <div {...props} aria-disabled="true">
      {inner}
    </div>
  );
}

export default async function CoursPage() {
  const cours = (await getAllCours().catch(() => [])).sort(coursSortComparator);
  const publies = cours.filter((c) => c.available);
  const boutique = await getAllBoutique();
  const nbCahiers = publies.filter((c) => cahierDuCours(boutique, c.id)).length;
  const totalChapitres = publies.reduce((n, c) => n + fsjesModule(c).chapitres.length, 0);
  // Modules du S1-S2 communs aux deux parcours, cités dans le texte du bas.
  const basesS1S2 = publies
    .filter((c) => (c.semestre === "S1" || c.semestre === "S2") && !c.parcours && !c.filiere)
    .map((c) => c.module.toLowerCase())
    .join(", ");
  const groupes = [
    ...LICENCE_SEMESTRES.map((s) => ({ code: s.code, label: `${s.label}${s.specialisation ? " — Spécialisation" : ""}`, list: cours.filter((c) => c.semestre === s.code) })),
    { code: "", label: "Autres modules", list: cours.filter((c) => !c.semestre) },
  ].filter((g) => g.list.length);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Cours", path: "/cours" }]),
          collectionJsonLd({
            name: "Cours FSJES S1 à S6 par module et par chapitre",
            description:
              "Cours FSJES de Licence Économie & Gestion découpés en chapitres (comptabilité, analyse financière, management, marketing, macroéconomie...) : cours, exercices corrigés, résumé et QCM.",
            path: "/cours",
            items: publies.map((c) => ({ name: c.module, path: `/cours/${encodeURIComponent(c.id)}` })),
          }),
        ]}
      />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "cours" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">

          <section className="bac-hero">
            <h1>Cours FSJES : Licence Économie & Gestion, S1 à S6</h1>
            <p>Chaque module découpé en chapitres, comme en amphi : le cours, des exercices corrigés, un résumé et un QCM.</p>
            <div className="bac-hero-stats">
              <span className="bac-stat">
                <strong>{publies.length}</strong> modules
              </span>
              <span className="bac-stat">
                <strong>{totalChapitres}</strong> chapitres
              </span>
              <span className="bac-stat">
                <strong>{LICENCE_SEMESTRES.length}</strong> semestres
              </span>
            </div>
          </section>

          {/* Examen blanc Licence (app/cours/examen-blanc), comme le générateur sur /concours. */}
          <a className="gen-promo" href="/cours/examen-blanc">
            <span className="gen-promo-icon" aria-hidden="true">
              <Icon name="dice" size={26} />
            </span>
            <span className="gen-promo-text">
              <strong>Examen blanc Licence</strong>
              <span>Choisis ton module et ton programme (partiel ou final) : QCM et exercices corrigés tirés au hasard, avec ta note sur 20.</span>
            </span>
            <span className="sp-btn primary gen-promo-btn">
              Faire un examen blanc
              <Icon name="arrow-right" size={17} />
            </span>
          </a>

          <div className="sp-listing sp-listing-wide" id="coursFilters">
            <div className="sp-list-tools">
              <form className="sp-search" role="search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="7.5" />
                  <path d="m21 21-4.5-4.5" />
                </svg>
                <input type="search" id="coursSearchInput" placeholder="Module, chapitre, notion…" aria-label="Rechercher un module ou un chapitre" autoComplete="off" enterKeyHint="search" />
              </form>
              <button type="button" className="sp-filter-btn" data-sheet-open="coursSheet" aria-controls="coursSheet" aria-expanded="false">
                <Icon name="sliders" size={16} />
                Filtres
                <span className="sp-filter-badge" id="coursFilterBadge" hidden />
              </button>
            </div>

            {/* Le semestre, filtre le plus utilisé : contrôle segmenté toujours
               visible. Parcours, filière et matière sont dans le panneau. */}
            <div className="sp-seg-row">
              <div className="sp-seg" role="group" aria-label="Semestre">
                <button type="button" className="sp-seg-btn active" data-semestre="" aria-pressed="true">
                  Tous
                </button>
                {LICENCE_SEMESTRES.map((s) => (
                  <button key={s.code} type="button" className="sp-seg-btn" data-semestre={s.code} aria-pressed="false">
                    {s.code}
                  </button>
                ))}
              </div>
              <span className="sp-count" id="coursResultsCount" aria-live="polite">
                {cours.length} module{cours.length > 1 ? "s" : ""}
              </span>
            </div>

            {groupes.map((g) => (
              <section key={g.code || "autres"} className="sp-year-group cours-group" data-groupe={g.code}>
                <h2 className="sp-year">{g.label}</h2>
                <div className="sp-mod-cards">
                  {g.list.map((c) => (
                    <ModuleRow key={c.id} c={carteModule(c, boutique)} />
                  ))}
                </div>
              </section>
            ))}
            <div className="sp-empty" id="coursEmpty" hidden>
              Aucun module ne correspond à ces filtres.
            </div>
          </div>

          {/* Panneau des filtres : feuille du bas sur téléphone, fenêtre centrée sur ordinateur. */}
          <div className="sheet sp-filter-sheet" id="coursSheet" role="dialog" aria-modal="true" aria-label="Filtrer les modules">
            <div className="sheet-head">
              <span className="sheet-title">Filtres</span>
              <button type="button" className="sheet-close" data-sheet-close aria-label="Fermer les filtres">
                <Icon name="x" size={18} />
              </button>
            </div>
            <div className="sp-fields">
              <label className="sp-field">
                <span>Parcours</span>
                <select id="filterParcours">
                  <option value="">Tous les parcours</option>
                  {LICENCE_PARCOURS.map((p) => (
                    <option key={p.code} value={p.code}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="sp-field">
                <span>Filière (S5-S6)</span>
                <select id="filterFiliere">
                  <option value="">Toutes les filières</option>
                  {LICENCE_FILIERES.map((f) => (
                    <option key={f.code} value={f.code} data-parcours={f.parcours}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="sp-field">
                <span>Matière</span>
                <select id="filterCategorie">
                  <option value="">Toutes les matières</option>
                  {COURS_CATEGORIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="sp-sheet-actions">
              <button type="button" className="sp-btn" id="coursResetBtn">
                Réinitialiser
              </button>
              <button type="button" className="sp-btn primary" id="coursApply" data-sheet-close>
                Voir les modules
              </button>
            </div>
          </div>

          <section className="sp-about">
            <h2>Les cours de la FSJES, semestre par semestre</h2>
            <p>
              La Licence Économie et Gestion des FSJES (facultés des sciences juridiques, économiques et sociales) se fait en six semestres. Le S1 et le S2 posent les bases{basesS1S2 && <> : {basesS1S2}</>}. Dès le début, une partie des modules
              diffère selon le parcours <strong>Gestion</strong> ou <strong>Économie</strong> ; au S5 et au S6, chaque étudiant suit
              une filière ({LICENCE_FILIERES.map((f) => f.label).join(", ")}).
            </p>
            <p>
              Les cours suivent le programme national de la Licence, commun aux FSJES du Maroc : Agadir, Casablanca, Fès, Marrakech,
              Meknès, Oujda, Rabat, Settat, Tanger, Tétouan… L&apos;ordre des chapitres peut changer d&apos;un professeur à
              l&apos;autre, mais les notions sont les mêmes. Chaque chapitre réunit le cours expliqué, des exercices avec leur
              corrigé détaillé, un résumé à relire avant l&apos;examen et un QCM pour vérifier ce qui est acquis. Tout est gratuit
              et sans inscription.
            </p>
            <p>
              {contenuOuvert("qcm") && (
                <>
                  Pour s&apos;entraîner sur tout un module, les <a href="/evaluation">QCM d&apos;évaluation</a> reprennent le
                  programme en conditions d&apos;examen.{" "}
                </>
              )}
              Après le S4, les{" "}
              <a href="/concours/licence-excellence">sujets des concours de licence d&apos;excellence</a> montrent ce qui est
              demandé pour l&apos;accès en S5.
            </p>
            {nbCahiers > 0 && (
              <p>
                Pour préparer l&apos;examen, {nbCahiers} modules ont aussi un <a href="/boutique">cahier de préparation en PDF</a> : QCM corrigés, exercices et trois examens
                blancs. Le cours reste gratuit.
              </p>
            )}
            {droitOuvert() && (
              <p>
                La FSJES prépare aussi à la licence de Droit : ses <a href="/droit">cours de Droit</a>, en français et en
                arabe, suivent le tronc commun puis les filières droit privé et droit public, avec la même organisation par
                chapitre.
              </p>
            )}
          </section>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />

      <CoursExplorer />
    </>
  );
}
