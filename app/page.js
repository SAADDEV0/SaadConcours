import { getPublicConcours, getSettings, getAllCours, getAllDroit, getPublicQuiz, getAllBlog, getCorrigeIdsLocal } from "@/lib/store";
import { chromeHtml, footerHtml } from "./_shared/chrome";
import { compareConcoursRecents, concoursCardHtml } from "./_shared/concoursCard";
import { formatDateFr } from "./_shared/format";
import { isLicenceExcellence, isMaster, isMasterDroit } from "@/lib/concoursNiveaux";
import { droitModule, droitOuvert, droitRenvois, isDroitPublie } from "../lib/droit";
import { DROIT_LANGUES, DROIT_SEMESTRES, droitSortComparator } from "../lib/droitTaxonomy";
import { categoryInfo } from "../lib/blogTaxonomy";
import { BAC_MATIERES, bacMatiereHref } from "../lib/bacProgramme";
import { LICENCE_SEMESTRES } from "../lib/coursTaxonomy";
import { fsjesModule } from "../lib/fsjesChapitres";
import { ESPACES_ACTIFS, espaceClass } from "../lib/espaces";
import { EPREUVES, TYPES as TAFEM_TYPES } from "../lib/tafem";
import { SUJETS as TAFEM_SUJETS, lireSujet as lireSujetTafem, nbQuestionsReelles } from "../lib/tafemDonnees";
import HomeClient from "./HomeClient";
import AdSlot from "./_shared/AdSlot";
import BandeUniversites from "./_shared/BandeUniversites";
import { Icon } from "./_shared/icons";
import { ICONE_WHATSAPP, lienChaine } from "./_shared/ChaineWhatsapp";
import { PCGE, PCGE_HUB, pcgeClasseHref, pcgeNbComptes } from "../lib/planComptable";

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

// Accueil, de haut en bas :
// 1. ce qu'est le site, la recherche, puis les chiffres clés ;
// 2. « Je prépare… » : une tuile colorée par niveau (lib/espaces.js) ;
// 3. une section par niveau, sur un fond de sa couleur : titre, chiffres,
//    bouton d'entrée, puis ses raccourcis (matières du Bac, semestres de la
//    Licence, derniers sujets du Master…) ;
// 4. les outils (plan comptable, guides, chaîne WhatsApp) et les derniers
//    guides ;
// 5. le texte de présentation (référencement), court, en bas.

const SUGGESTIONS = ["CCA", "Finance", "Audit", "Agadir", "Casablanca", "Comptabilité générale"];

function nombre(n) {
  return new Intl.NumberFormat("fr-FR").format(n);
}

export default async function HomePage() {
  const [allConcours, settings, cours, droit, quiz, blog] = await Promise.all([
    getPublicConcours().catch(() => []),
    getSettings().catch(() => null),
    getAllCours().catch(() => []),
    droitOuvert() ? getAllDroit().catch(() => []) : [],
    // Vide tant que la section QCM est cachée (QCM_LANCE) : ses liens, ses
    // chiffres et son bloc disparaissent de l'accueil.
    getPublicQuiz().catch(() => []),
    getAllBlog().catch(() => []),
  ]);
  const corrigeIds = getCorrigeIdsLocal();
  const chaine = lienChaine(settings);
  const aCorrige = (c) => Boolean(c.corrige_md) || corrigeIds.has(c.id);

  const coursPublies = cours.filter((c) => c.available);
  const chapitresFsjes = coursPublies.reduce((n, c) => n + fsjesModule(c).chapitres.length, 0);
  const matieresBac = BAC_MATIERES.filter((m) => m.niveau === "2bac" && !m.masquee);
  const chapitresBac = matieresBac.reduce((n, m) => n + m.chapitres.length, 0);
  const quizPublies = quiz.filter((q) => q.available);

  const master = allConcours.filter(isMaster);
  const licenceExc = allConcours.filter(isLicenceExcellence);
  const etablissements = new Set(allConcours.map((c) => c.etablissement).filter(Boolean)).size;

  // Cinq derniers sujets de master par date d'ajout. Sans date d'ajout, la fin
  // du tableau reste la plus récente (lib/store.js addItem).
  const dates = master.filter((c) => c.date_ajout);
  const recents = dates.length >= 5
    ? [...dates].sort((a, b) => b.date_ajout.localeCompare(a.date_ajout)).slice(0, 5)
    : master.slice(-5).reverse();
  const plusRecent = recents[0]?.date_ajout || "";
  // Masters de droit (niveau master_droit) : leur liste à part, /concours/droit.
  const masterDroit = allConcours.filter(isMasterDroit);
  const recentsDroit = [...masterDroit].sort(compareConcoursRecents).slice(0, 3);
  const recentPosts = blog
    .filter((p) => p.available)
    .sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""))
    .slice(0, 4);
  // Espace Droit : modules rédigés (français et arabe) + modules qui renvoient
  // au cours de la Licence FSJES (lib/droit.js).
  const droitRediges = droit.filter(isDroitPublie);
  const droitModules = [...droitRediges, ...droitRenvois(droit, cours)].sort(droitSortComparator);
  const chapitresDroit = droitRediges.reduce((n, c) => n + droitModule(c).chapitres.length, 0);
  const languesDroit = DROIT_LANGUES.filter((l) => droitRediges.some((c) => (c.langue || "fr") === l.code));
  const semestresDroit = DROIT_SEMESTRES.filter((s) => droitModules.some((c) => c.semestre === s.code));
  const modulesParSemestre = Object.fromEntries(LICENCE_SEMESTRES.map((s) => [s.code, coursPublies.filter((c) => c.semestre === s.code).length]));
  const corriges = allConcours.filter(aCorrige).length;
  const questionsQcm =
    quizPublies.reduce((n, q) => n + (q.questions || []).length, 0) +
    coursPublies.reduce((n, c) => n + fsjesModule(c).chapitres.reduce((k, ch) => k + ch.qcm.length, 0), 0) +
    droitRediges.reduce((n, c) => n + droitModule(c).chapitres.reduce((k, ch) => k + ch.qcm.length, 0), 0);
  const recentsExcellence = [...licenceExc].sort(compareConcoursRecents).slice(0, 3);

  const ligneSujet = (c) =>
    concoursCardHtml({ ...c, hasCorrige: aCorrige(c) }, { dl: false, nouveau: Boolean(plusRecent) && c.date_ajout === plusRecent });

  // Tuiles des niveaux : une ligne de chiffres sous le nom.
  const TUILES = {
    bac: { chiffres: `${matieresBac.length} matières · ${chapitresBac} chapitres · examens nationaux` },
    postbac: { chiffres: `TAFEM : ${nbQuestionsReelles()} questions réelles expliquées, générateur de tests` },
    prepa: { chiffres: "Sujets du CNAEM corrigés, cours de prépa" },
    licence: { chiffres: `${coursPublies.length + droitModules.length} modules · ${nombre(chapitresFsjes + chapitresDroit)} chapitres · ${licenceExc.length} sujets d'excellence` },
    master: { chiffres: `${nombre(master.length)} sujets réels · ${nombre(master.filter(aCorrige).length)} corrigés · ${etablissements} établissements` },
  };
  const nbComptes = PCGE.reduce((n, c) => n + pcgeNbComptes(c), 0);

  // Chiffres et raccourcis de la section de chaque niveau. Un niveau absent
  // d'ici affiche ses onglets.
  const CHIFFRES = {
    bac: [[matieresBac.length, "matières"], [chapitresBac, "chapitres"]],
    postbac: [[nbQuestionsReelles(), "questions réelles"], [TAFEM_TYPES.length, "fiches de méthode"]],
    licence: [[coursPublies.length + droitModules.length, "modules"], [chapitresFsjes + chapitresDroit, "chapitres"], [licenceExc.length, "sujets d'excellence"]],
    master: [[master.length, "sujets réels"], [master.filter(aCorrige).length, "corrigés"], [etablissements, "établissements"]],
  };
  // Carte de raccourci : pastille (icône ou code), titre, une ligne.
  const carte = ({ href, titre, ligne, icone, code, lang }) => (
    <a key={href} className="home-link" href={href}>
      <span className="home-link-ic" aria-hidden="true">
        {icone ? <Icon name={icone} size={18} strokeWidth={2} /> : code}
      </span>
      <span className="home-link-text">
        <strong lang={lang || undefined}>{titre}</strong>
        {ligne && <span>{ligne}</span>}
      </span>
    </a>
  );
  const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
  const SECTIONS = {
    bac: (
      <div className="home-links">
        {matieresBac.map((m) =>
          carte({ href: bacMatiereHref(m), titre: m.nom, lang: m.lang, icone: "book-open", ligne: `${m.chapitres.length} chapitres${m.examen ? " · examen national" : ""}` })
        )}
      </div>
    ),
    postbac: (
      <div className="home-links">
        {EPREUVES.map((e) => carte({ href: `/tafem/${e.slug}`, titre: e.label, icone: e.icon, ligne: `${e.nb} questions · méthode par type` }))}
        {TAFEM_SUJETS.slice(0, 5).map((s) => carte({ href: `/tafem/sujets/${s.annee}`, titre: `Sujet TAFEM ${s.annee}`, icone: "file-pen", ligne: `${lireSujetTafem(s.annee).length} réponses expliquées` }))}
        {carte({ href: "/tafem#sujets", titre: `Les ${TAFEM_SUJETS.length} sujets corrigés`, icone: "file-pen", ligne: `De ${TAFEM_SUJETS[TAFEM_SUJETS.length - 1].annee} à ${TAFEM_SUJETS[0].annee}` })}
        {carte({ href: "/tafem/generateur", titre: "Générateur de tests", icone: "dice", ligne: "Par épreuve ou test complet" })}
      </div>
    ),
    licence: (
      <>
        <div className="home-subhead">
          <h3>Économie et gestion</h3>
          <a href="/cours">Tous les cours</a>
        </div>
        <div className="home-links home-links-semestres">
          {LICENCE_SEMESTRES.filter((s) => modulesParSemestre[s.code] > 0).map((s) =>
            carte({
              href: `/cours?semestre=${s.code}`,
              titre: s.label,
              code: s.code,
              ligne: `${pluriel(modulesParSemestre[s.code], "module")}${s.specialisation ? " · spécialisation" : ""}`,
            })
          )}
        </div>
        {droitModules.length > 0 && (
          <>
            <div className="home-subhead">
              <h3>Droit{languesDroit.length > 1 ? " · français et arabe" : ""}</h3>
              <a href="/droit">Tous les cours</a>
            </div>
            <div className="home-links home-links-semestres">
              {semestresDroit.map((s) =>
                carte({ href: `/droit?semestre=${s.code}`, titre: s.label, code: s.code, ligne: pluriel(droitModules.filter((c) => c.semestre === s.code).length, "module") })
              )}
            </div>
          </>
        )}
        <div className="home-subhead">
          <h3>Après le DEUG : la licence d&apos;excellence</h3>
          <a href="/concours/licence-excellence">Tous les sujets</a>
        </div>
        <div className="sp-rows" dangerouslySetInnerHTML={{ __html: recentsExcellence.map(ligneSujet).join("") }} />
      </>
    ),
    master: (
      <>
        <div className="home-subhead">
          <h3>Derniers sujets ajoutés</h3>
          <a href="/concours">Tous les sujets</a>
        </div>
        <div className="sp-rows" dangerouslySetInnerHTML={{ __html: recents.map(ligneSujet).join("") }} />
        {recentsDroit.length > 0 && (
          <>
            <div className="home-subhead">
              <h3>Masters de droit</h3>
              <a href="/concours/droit">Tous les sujets</a>
            </div>
            <div className="sp-rows" dangerouslySetInnerHTML={{ __html: recentsDroit.map(ligneSujet).join("") }} />
          </>
        )}
      </>
    ),
  };
  const espaceIndexLicence = ESPACES_ACTIFS.findIndex((e) => e.key === "licence");

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "home", rails: true }) }} />

      <main className="hx">
        {/* 1. Ce qu'est le site, la recherche, et le choix du niveau. */}
        <section className="hx-hero">
          <div className="hx-wrap">
            <h1>Cours, sujets réels et corrigés, du Bac au Master.</h1>
            <p className="hx-lead">
              {nombre(allConcours.length)} sujets de concours réellement tombés avec leur corrigé, {nombre(chapitresBac + chapitresFsjes + chapitresDroit)}{" "}
              chapitres de cours en économie, gestion{droitModules.length > 0 && " et droit"}. Gratuit, sans inscription.
            </p>
            <form className="hx-search" action="/recherche" method="get" role="search">
              <Icon name="search" size={20} />
              <input type="search" name="q" placeholder="Un concours, une faculté, un chapitre…" aria-label="Rechercher dans tout le site" autoComplete="off" enterKeyHint="search" />
              <button type="submit" className="sp-btn primary">
                Rechercher
              </button>
            </form>
            <div className="hx-suggest">
              {SUGGESTIONS.slice(0, 5).map((q) => (
                <a key={q} href={`/recherche?q=${encodeURIComponent(q)}`}>
                  {q}
                </a>
              ))}
            </div>
            {/* Rempli dans le navigateur s'il y a un chapitre en cours
               (chrome.js, initProgressMarks). */}
            <div className="hx-resume" data-resume="*" hidden />
          </div>
          <div className="hx-wrap">
            <dl className="home-figures">
              <div className="esp-c-indigo">
                <dt>sujets réels de concours</dt>
                <dd>{nombre(allConcours.length)}</dd>
              </div>
              <div className="home-figure-corrige">
                <dt>corrigés détaillés</dt>
                <dd>{nombre(corriges)}</dd>
              </div>
              <div className="esp-c-teal">
                <dt>chapitres de cours</dt>
                <dd>{nombre(chapitresBac + chapitresFsjes + chapitresDroit)}</dd>
              </div>
              <div className="esp-c-orange">
                <dt>questions de QCM</dt>
                <dd>{nombre(questionsQcm)}</dd>
              </div>
            </dl>
          </div>
          <BandeUniversites concours={allConcours} />
        </section>

        <section className="hx-levels" aria-labelledby="hxLevelsTitle">
          <div className="hx-wrap">
            <h2 id="hxLevelsTitle" className="hx-h2">
              Je prépare…
            </h2>
            <ul className="hx-tiles">
              {ESPACES_ACTIFS.map((e) => (
                <li key={e.key} className={`hx-tile ${espaceClass(e)}`}>
                  <a className="hx-tile-main" href={e.hub} data-espace={e.key}>
                    {e.icone && (
                      <span className="hx-tile-ic" aria-hidden="true">
                        <Icon name={e.icone} size={26} strokeWidth={2} />
                      </span>
                    )}
                    <span className="hx-tile-aud">{e.audience}</span>
                    <span className="hx-tile-name">{e.long}</span>
                    <span className="hx-tile-fig">{TUILES[e.key]?.chiffres || e.desc}</span>
                    <span className="hx-tile-mine">Ton niveau</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Les plus téléchargés cette semaine : lignes vides réservées ici,
           remplies dans le navigateur (app/_shared/topPdf.js), bloc retiré
           s'il n'y a pas assez de téléchargements. */}
        <section className="hx-top" id="topPdf" aria-labelledby="hxTopTitle">
          <div className="hx-wrap">
            <h2 id="hxTopTitle" className="hx-h2">
              Les plus téléchargés cette semaine
            </h2>
            <p className="hx-top-lead">Les sujets et les cours que les étudiants ont le plus téléchargés en PDF ces 7 derniers jours.</p>
            <div className="sp-rows hx-top-list" aria-busy="true">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} className="sp-row hx-top-skel" aria-hidden="true" />
              ))}
            </div>
          </div>
        </section>

        {/* 3. Une section par niveau, sur le fond de sa couleur. */}
        {ESPACES_ACTIFS.map((e, i) => (
          <div key={e.key} className="home-band-group">
            <section className={`home-espace ${espaceClass(e)}`} id={e.key} aria-labelledby={`home-${e.key}-title`}>
              <div className="home-wrap home-espace-grid">
                <header className="home-espace-head">
                  {e.icone && (
                    <span className="home-espace-ic" aria-hidden="true">
                      <Icon name={e.icone} size={24} strokeWidth={2} />
                    </span>
                  )}
                  <p className="home-kicker">{e.audience}</p>
                  <h2 id={`home-${e.key}-title`}>{e.long}</h2>
                  <p className="home-espace-desc">{e.desc}</p>
                  {CHIFFRES[e.key] && (
                    <ul className="home-espace-figures">
                      {CHIFFRES[e.key].map(([n, label]) => (
                        <li key={label}>
                          <strong>{nombre(n)}</strong> {label}
                        </li>
                      ))}
                    </ul>
                  )}
                  <a className="sp-btn primary" href={e.hub} data-espace={e.key}>
                    Ouvrir l&apos;espace {e.label}
                    <Icon name="arrow-right" size={18} />
                  </a>
                </header>
                <div className="home-espace-body">
                  {SECTIONS[e.key] || <div className="home-links">{e.tabs.map((t) => carte({ href: t.href, titre: t.label, icone: t.icone }))}</div>}
                </div>
              </div>
            </section>
            {i === espaceIndexLicence && (
              <div className="hx-wrap">
                <AdSlot settings={settings} placement="home_mid" />
              </div>
            )}
          </div>
        ))}

        {/* 4. Les outils et les derniers guides. */}
        <section className="hx-news" aria-labelledby="hxToolsTitle">
          <div className="hx-wrap">
            <h2 id="hxToolsTitle" className="hx-h2">
              Outils et guides
            </h2>
            <div className="hx-tools">
              <a href={PCGE_HUB} className="esp-c-violet">
                <span className="ico-badge" aria-hidden="true">
                  <Icon name="calculator" size={20} strokeWidth={2} />
                </span>
                <span className="hx-tool-text">
                  <strong>Plan comptable marocain</strong>
                  <span>{nbComptes} comptes, par numéro ou par nom</span>
                </span>
              </a>
              <a href="/blog" className="esp-c-gold">
                <span className="ico-badge" aria-hidden="true">
                  <Icon name="compass" size={20} strokeWidth={2} />
                </span>
                <span className="hx-tool-text">
                  <strong>Guides</strong>
                  <span>Facultés, méthode, choix du master</span>
                </span>
              </a>
              {chaine && (
                <a href={chaine} target="_blank" rel="noopener" className="esp-c-green hx-tool-wa">
                  <span className="ico-badge" aria-hidden="true">
                    {ICONE_WHATSAPP}
                  </span>
                  <span className="hx-tool-text">
                    <strong>Chaîne WhatsApp</strong>
                    <span>Nouveaux cours et sujets corrigés sur ton téléphone</span>
                  </span>
                </a>
              )}
            </div>
            {/* Les 8 classes du plan comptable, liées depuis l'accueil comme avant la
               refonte : ce sont des pages de référence très cherchées. */}
            <nav className="hx-pcge esp-c-violet" aria-label="Classes du plan comptable marocain">
              <span className="hx-pcge-label">Plan comptable, classe par classe</span>
              <div className="hx-pcge-list">
                {PCGE.map((c) => (
                  <a key={c.num} href={pcgeClasseHref(c)}>
                    <b>{c.num}</b>
                    {c.titre}
                  </a>
                ))}
              </div>
            </nav>
            {recentPosts.length > 0 && (
              <div className="hx-guides">
                <div className="hx-subhead">
                  <h3>Derniers guides</h3>
                  <a href="/blog">Tout voir</a>
                </div>
                <div className="sp-rows">
                  {recentPosts.map((p) => {
                    const cat = categoryInfo(p.category);
                    return (
                      <a key={p.id} className="sp-row" href={`/blog/${encodeURIComponent(p.id)}`}>
                        <span className="sp-row-main">
                          <span className="sp-row-title">{p.title}</span>
                          <span className="sp-row-meta">
                            {cat && <span>{cat.label}</span>}
                            <span>{formatDateFr(p.publishedAt)}</span>
                          </span>
                        </span>
                        <span className="sp-row-chev" aria-hidden="true">
                          ›
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 3. À propos (référencement) : court, en bas. */}
        <section className="hx-wrap hx-about">
          <h2>Une plateforme pour tout le parcours, de l&apos;économie au droit</h2>
          <p>
            Au <strong>lycée</strong>, les cours du Bac Sciences Économiques et Sciences de Gestion Comptable suivent le
            programme officiel marocain, matière par matière et chapitre par chapitre, avec les examens nationaux. Après
            le Bac, la méthode et les sujets corrigés du <strong>TAFEM</strong> préparent l&apos;entrée dans les ENCG. En{" "}
            <strong>classe prépa</strong>, les sujets du CNAEM préparent l&apos;accès aux ENCG. À l&apos;<strong>université</strong>, les
            cours de Licence FSJES en économie et gestion couvrent les modules du tronc commun (S1 à S4) et des filières de
            spécialisation (S5-S6).
            {droitModules.length > 0 &&
              ` Ceux de la licence de Droit suivent le tronc commun puis les filières droit privé et droit public, ${
                languesDroit.length > 1 ? "en français et en arabe" : "en français"
              }.`}{" "}
            Après le DEUG, les sujets des concours de <strong>licence d&apos;excellence</strong> préparent l&apos;accès direct en S5 ;
            pour le <strong>Master</strong>, {quizPublies.length ? "la base de sujets réels et les QCM permettent" : "la base de sujets réels permet"}{" "}
            de préparer les concours d&apos;accès des FSJES et des ENCG en conditions réelles.
          </p>
        </section>
      </main>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />

      <HomeClient />
    </>
  );
}
