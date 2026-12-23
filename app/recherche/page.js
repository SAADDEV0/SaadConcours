import { evalCompteLibelle } from "../_shared/evalCard";
import { getPublicConcours, getAllCours, getAllDroit, getAllPrepa, getAllMaster, getPublicQuiz, getAllBlog } from "@/lib/store";
import { chromeHtml, footerHtml } from "../_shared/chrome";
import { isCnaem, isLicenceExcellence, isMasterDroit, optionCnaem } from "@/lib/concoursNiveaux";
import { droitModule, droitModuleHref, droitChapitreHref, droitOuvert, droitRenvois, isDroitPublie } from "../../lib/droit";
import { droitRangLabelFr } from "../../lib/droitTaxonomy";
import { masterChapitreHref, masterCoursHref, masterCoursModule, masterCoursVisibles, masterPublic } from "../../lib/master";
import { isPrepaPublie, prepaChapitreHref, prepaModule, prepaModuleHref, prepaOption, prepaOptionOuverte } from "../../lib/prepa";
import { contenuOuvert } from "../../lib/espaces";
import { categoryLabel } from "../../lib/blogTaxonomy";
import { BAC_MATIERES, BAC_NIVEAUX, bacMatiereHref, bacChapitreHref, bacFiliereHref } from "../../lib/bacProgramme";
import { getBacMatiereEffectif } from "../../lib/bacContenuEffectif";
import { licenceSemestreLabel } from "../../lib/coursTaxonomy";
import { fsjesModule, fsjesChapitreHref } from "../../lib/fsjesChapitres";
import { PCGE, pcgeClasseHref, pcgeCompteHref, pcgeListe } from "../../lib/planComptable";
import { notionsDuSujet } from "../../lib/rechercheTexte";
import { EPREUVES, typesDe } from "../../lib/tafem";
import { SUJETS as TAFEM_SUJETS } from "../../lib/tafemDonnees";
import RechercheClient from "./RechercheClient";
import { Icon } from "../_shared/icons";

// Recherche dans tout le site : sujets de concours, cours (modules, matières,
// chapitres), QCM et articles. Page statique : l'index est calculé au build
// et posé dans la page (~100 Ko avant compression, une vingtaine après) ; la
// recherche elle-même se fait dans le navigateur, sans appeler le Worker.
export const dynamic = "force-static";
export const revalidate = false;

export const metadata = {
  title: "Rechercher un concours, un cours ou un QCM",
  description: "Recherche dans tous les sujets de concours, cours du Bac, d'économie-gestion et de droit, QCM et articles de SaadConcours.",
  alternates: { canonical: "/recherche" },
  // Page d'outil : utile aux visiteurs, sans contenu propre à indexer.
  robots: { index: false, follow: true },
};

// Entrée d'index : k = famille, t = titre, s = sous-titre affiché, u = lien,
// x = texte cherché en plus (non affiché), n = notions d'un sujet de concours.
// Recherches proposées tant que le champ est vide.
const SUGGESTIONS = ["TAFEM", "CCA", "Finance", "Audit", "Marketing", "Agadir", "Casablanca", "Rabat", "Comptabilité générale", "Macroéconomie", "2025"];

function entree(k, t, s, u, x = "") {
  return { k, t, s, u, ...(x ? { x } : {}) };
}

export default async function RecherchePage() {
  const [concours, cours, droit, prepa, master, quiz, blog] = await Promise.all([
    getPublicConcours().catch(() => []),
    getAllCours().catch(() => []),
    droitOuvert() ? getAllDroit().catch(() => []) : [],
    getAllPrepa().catch(() => []),
    getAllMaster().catch(() => []),
    getPublicQuiz().catch(() => []),
    getAllBlog().catch(() => []),
  ]);

  const index = [];
  for (const c of concours) {
    const lieu = [c.etablissement, c.ville && !String(c.etablissement || "").includes(c.ville) ? c.ville : ""].filter(Boolean).join(", ");
    const e = entree(
      "concours",
      c.master_reel || c.filiere || `${c.etablissement} — ${c.ville}`,
      isCnaem(c) ? `CNAEM · ${c.annee} · Prépa ${optionCnaem(c).court}` : `${lieu} · ${c.annee}${isLicenceExcellence(c) ? " · Licence d'excellence" : isMasterDroit(c) ? " · Master de droit" : ""}`,
      `/concours/${encodeURIComponent(c.id)}`,
      [c.master_fr, c.filiere, ...(c.modules || []), isCnaem(c) ? "cnaem prepa cpge classes preparatoires encg" : isLicenceExcellence(c) ? "licence excellence" : isMasterDroit(c) ? "master droit juridique" : "master"].filter(Boolean).join(" ")
    );
    const n = notionsDuSujet(c, `${e.t} ${e.s} ${e.x}`);
    index.push(n ? { ...e, n } : e);
  }
  for (const c of cours.filter((x) => x.available)) {
    const { chapitres } = fsjesModule(c);
    const sem = c.semestre ? licenceSemestreLabel(c.semestre) : "";
    index.push(entree("cours", c.module, ["Licence FSJES", sem, `${chapitres.length} chapitres`].filter(Boolean).join(" · "), `/cours/${encodeURIComponent(c.id)}`, c.description || ""));
    for (const ch of chapitres) {
      index.push(entree("chapitre", ch.titre, `${c.module} · Chapitre ${ch.numero}`, fsjesChapitreHref(c, ch)));
    }
  }
  for (const c of droit.filter(isDroitPublie)) {
    const { chapitres } = droitModule(c);
    index.push(entree("cours", c.module, ["Droit", c.semestre, droitRangLabelFr(c), `${chapitres.length} chapitres`].filter(Boolean).join(" · "), droitModuleHref(c), [c.description, "droit"].filter(Boolean).join(" ")));
    for (const ch of chapitres) {
      index.push(entree("chapitre", ch.titre, `${c.module} · Droit · Chapitre ${ch.numero}`, droitChapitreHref(c, ch)));
    }
  }
  for (const c of prepa.filter((x) => isPrepaPublie(x) && prepaOptionOuverte(x.option))) {
    const { chapitres } = prepaModule(c);
    const o = prepaOption(c.option);
    index.push(entree("cours", c.module, [`Prépa ${o.court}`, "CNAEM", `${chapitres.length} chapitres`].join(" · "), prepaModuleHref(c), [c.description, "prepa cpge classes preparatoires cnaem encg", o.court.toLowerCase()].join(" ")));
    for (const ch of chapitres) {
      index.push(entree("chapitre", ch.titre, `${c.module} · Prépa ${o.court} · Chapitre ${ch.numero}`, prepaChapitreHref(c, ch)));
    }
  }
  // Cours de Master : aucun avant le lancement (MASTER_LANCE).
  for (const c of masterCoursVisibles(master)) {
    const { chapitres } = masterCoursModule(c);
    index.push(entree("cours", c.module, ["Cours de Master", masterPublic(c), `${chapitres.length} chapitres`].join(" · "), masterCoursHref(c), `${c.description} master pfe memoire`));
    for (const ch of chapitres) index.push(entree("chapitre", ch.titre, `${c.module} · Master · Chapitre ${ch.numero}`, masterChapitreHref(c, ch)));
  }
  // Module de Droit commun avec la Licence : une entrée qui mène au cours FSJES.
  // Une matière couverte par deux cours FSJES : une entrée par partie.
  for (const c of droitRenvois(droit, cours)) {
    for (const cible of c.cibles) {
      const titre = c.cibles.length > 1 ? `${c.module} : ${cible.module}` : c.module;
      index.push(entree("cours", titre, ["Droit", c.semestre, "cours de la Licence FSJES"].filter(Boolean).join(" · "), `/cours/${encodeURIComponent(cible.id)}`, [c.description, "droit"].filter(Boolean).join(" ")));
    }
  }
  for (const f of BAC_NIVEAUX.find((n) => n.code === "2bac").filieres) {
    index.push(entree("cours", `2ème Bac ${f.label}`, `Filière ${f.court} · programme, cours et examens`, bacFiliereHref("2bac", f.code), `bac ${f.code} 2bac filiere programme`));
  }
  for (const m of BAC_MATIERES.filter((x) => x.niveau === "2bac" && !x.masquee)) {
    // Chapitres rédigés seulement : les autres n'ont pas de page.
    const contenu = await getBacMatiereEffectif(m.niveau, m.slug);
    const chapitres = m.chapitres.filter((ch) => contenu[ch.slug]);
    index.push(entree("cours", m.nom, `2ᵉ Bac SE et SGC · ${chapitres.length} chapitres`, bacMatiereHref(m), m.description || ""));
    for (const ch of chapitres) {
      const filieres = ch.filieres.length === 1 ? `2ᵉ Bac ${ch.filieres[0].toUpperCase()}` : "2ᵉ Bac";
      index.push(entree("chapitre", ch.titre, `${m.court || m.nom} · ${filieres}`, bacChapitreHref(m, ch)));
    }
  }
  // TAFEM (/tafem) : le guide, les quatre épreuves, chaque fiche de méthode, les sujets.
  if (contenuOuvert("tafem")) {
    const mots = "tafem encg concours post-bac bac";
    index.push(entree("cours", "TAFEM : guide et méthodes", "Post-bac · Accès aux ENCG", "/tafem", mots));
    index.push(entree("qcm", "Générateur de tests TAFEM", "Post-bac · Test par épreuve ou complet", "/tafem/generateur", mots));
    for (const e of EPREUVES) {
      index.push(entree("cours", `TAFEM : ${e.label}`, `Post-bac · Épreuve ${e.n} · Méthode`, `/tafem/${e.slug}`, mots));
      for (const t of typesDe(e.key)) index.push(entree("chapitre", t.label, `TAFEM · ${e.court} · Fiche de méthode`, `/tafem/${e.slug}#${t.key}`, mots));
    }
    for (const s of TAFEM_SUJETS) index.push(entree("concours", `Sujet TAFEM ${s.annee} corrigé`, `ENCG · ${s.annee} · Post-bac`, `/tafem/sujets/${s.annee}`, `${mots} ${s.themes}`));
  }
  for (const q of quiz.filter((x) => x.available)) {
    index.push(entree("qcm", q.title, evalCompteLibelle(q), `/evaluation/${encodeURIComponent(q.id)}`, q.module || ""));
  }
  for (const p of blog.filter((x) => x.available)) {
    index.push(entree("article", p.title, categoryLabel(p.category), `/blog/${encodeURIComponent(p.id)}`, p.excerpt || ""));
  }

  // Plan comptable marocain : les classes, puis chaque compte (numéro + intitulé,
  // pour qu'une recherche « 6111 » ou « TVA récupérable » le trouve).
  for (const c of PCGE) index.push(entree("compte", `Classe ${c.num} : ${c.titre}`, `Plan comptable marocain · ${c.etat}`, pcgeClasseHref(c), "pcge plan comptable"));
  for (const x of pcgeListe().filter((y) => y.niveau === "compte")) {
    index.push(entree("compte", `${x.code} ${x.titre}`, `Plan comptable · Classe ${x.classe}`, pcgeCompteHref(x.code)));
  }

  const nbConcours = index.filter((e) => e.k === "concours").length;
  const nbCours = index.filter((e) => e.k === "cours").length;
  const nbChapitres = index.filter((e) => e.k === "chapitre").length;

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "recherche" }) }} />

      <div className="bac-space">
        <div className="bac-wrap" style={{ maxWidth: 820 }}>
          <h1 className="sr-only">Rechercher sur SaadConcours</h1>
          <form className="sr-form" role="search" id="srForm" action="/recherche" method="get">
            <Icon name="search" size={19} />
            <input
              type="search"
              name="q"
              id="srInput"
              placeholder="Concours, cours, chapitre, faculté, ville…"
              aria-label="Rechercher dans tout le site"
              autoComplete="off"
              enterKeyHint="search"
            />
          </form>
          <div className="sr-status" id="srStatus" aria-live="polite" />
          {/* État sans recherche, rendu au serveur : de quoi s'orienter (et une
             vraie page pour les robots). RechercheClient le reprend tel quel
             quand le champ est vide. */}
          <div id="srResults">
            <div className="sr-group">
              <div className="sr-group-head">
                <h2>Souvent cherché</h2>
              </div>
              <div className="home-suggest" style={{ margin: 0 }}>
                {SUGGESTIONS.map((q) => (
                  <a key={q} href={`/recherche?q=${encodeURIComponent(q)}`} data-q={q}>
                    {q}
                  </a>
                ))}
              </div>
            </div>
            <div className="sr-group">
              <div className="sr-group-head">
                <h2>Comment chercher</h2>
              </div>
              <p className="sr-help">
                Tape le nom d&apos;un master (CCA, Finance, Audit, GRH, Marketing), d&apos;une faculté (FSJES Aïn
                Chock, ENCG Settat), d&apos;une ville ou d&apos;une année : la recherche couvre les {nbConcours} sujets
                de concours, les {nbCours} cours du Bac, de la Licence et du Droit et leurs {nbChapitres} chapitres, les QCM
                d&apos;entraînement et les articles du blog. Plusieurs mots se combinent : « CCA Agadir 2023 » ne garde
                que les sujets qui contiennent les trois. Les accents et les majuscules ne comptent pas, et les petits
                mots (« de », « la », « du ») sont ignorés. Pour un cours, cherche une notion du programme : « bilan »,
                « TVA », « amortissement », « élasticité ». La recherche marche aussi en arabe : « القانون »,
                « المالية العامة ».
              </p>
            </div>
            <div className="sr-group">
              <div className="sr-group-head">
                <h2>Parcourir</h2>
              </div>
              <div className="home-links">
                <a className="home-link" href="/concours">
                  <strong>Concours Master</strong>
                  <span>Tous les sujets, par ville et filière</span>
                </a>
                {contenuOuvert("concours-droit") && (
                  <a className="home-link" href="/concours/droit">
                    <strong>Concours Master Droit</strong>
                    <span>Masters de droit des FSJES, en français et en arabe</span>
                  </a>
                )}
                {contenuOuvert("concours-cnaem") && (
                  <a className="home-link" href="/concours/cnaem">
                    <strong>Concours CNAEM</strong>
                    <span>Prépa ECT et ECS : sujets d&apos;accès aux ENCG</span>
                  </a>
                )}
                <a className="home-link" href="/concours/licence-excellence">
                  <strong>Licence d&apos;excellence</strong>
                  <span>Concours d&apos;accès en S5</span>
                </a>
                <a className="home-link" href="/cours">
                  <strong>Cours Licence FSJES</strong>
                  <span>Modules du S1 au S6</span>
                </a>
                {contenuOuvert("droit-cours") && (
                  <a className="home-link" href="/droit">
                    <strong>Cours de Droit</strong>
                    <span>Tronc commun, droit privé et droit public</span>
                  </a>
                )}
                <a className="home-link" href="/bac/2bac">
                  <strong>Cours 2ᵉ Bac SEG</strong>
                  <span>Toutes les matières</span>
                </a>
                {contenuOuvert("qcm") && (
                  <a className="home-link" href="/evaluation">
                    <strong>QCM d&apos;entraînement</strong>
                    <span>Concours blancs corrigés</span>
                  </a>
                )}
                <a className="home-link" href="/blog">
                  <strong>Blog</strong>
                  <span>Méthode et orientation</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />

      <RechercheClient index={index} />
    </>
  );
}
