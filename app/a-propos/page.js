import { estExercices } from "../_shared/evalCard";
import { getPublicConcours, getAllCours, getAllDroit, getPublicQuiz, getAllBlog, getCorrigeIdsLocal } from "@/lib/store";
import { droitModule, droitOuvert, isDroitPublie } from "../../lib/droit";
import { BAC_MATIERES } from "../../lib/bacProgramme";
import { fsjesModule } from "../../lib/fsjesChapitres";
import { chromeHtml, footerHtml } from "../_shared/chrome";
import { formatDateFr } from "../_shared/format";
import ChromeInit from "../_shared/ChromeInit";

// Prerendered, like /faq: every admin edit commits to GitHub and redeploys,
// which rebuilds this page — so the figures below are always the live ones
// without the Worker ever rendering it per request.
export const dynamic = "force-static";
export const revalidate = false;

const SITE_URL = "https://www.saadconcours.space";

export const metadata = {
  title: "À propos",
  description:
    "Qui tient SaadConcours, ce que couvrent ses cours (Bac, économie-gestion, droit), d'où viennent les sujets de concours et comment sont faits les corrigés.",
  alternates: { canonical: "/a-propos" },
};

const P = { color: "var(--text-dim)", lineHeight: 1.7 };
const H2 = { fontSize: "1.1rem", marginTop: 28 };

// Every number on this page is computed from the datasets the site actually
// serves — an About page that overstates the catalogue is exactly the kind of
// thing a quality review checks against the rest of the site.
async function getFigures() {
  const [concours, cours, droit, quiz, blog] = await Promise.all([
    getPublicConcours().catch(() => []),
    getAllCours().catch(() => []),
    droitOuvert() ? getAllDroit().catch(() => []) : [],
    getPublicQuiz().catch(() => []),
    getAllBlog().catch(() => []),
  ]);
  // Pas getCorrigeIds() : voir getCorrigeIdsLocal dans lib/store.js.
  const corrigeIds = getCorrigeIdsLocal();
  const annees = concours.map((c) => Number(c.annee)).filter(Boolean);
  return {
    concours: concours.length,
    // A corrigé can live only in public/data/corriges/ — see getCorrigeIds.
    corriges: concours.filter((c) => (c.corrige_md || "").trim().length > 0 || corrigeIds.has(c.id)).length,
    villes: new Set(concours.map((c) => c.ville).filter(Boolean)).size,
    etablissements: new Set(concours.map((c) => c.etablissement).filter(Boolean)).size,
    anneeMin: annees.length ? Math.min(...annees) : null,
    anneeMax: annees.length ? Math.max(...annees) : null,
    cours: cours.filter((c) => c.available).length,
    chapitresFsjes: cours.filter((c) => c.available).reduce((n, c) => n + fsjesModule(c).chapitres.length, 0),
    droit: droit.filter(isDroitPublie).length,
    chapitresDroit: droit.filter(isDroitPublie).reduce((n, c) => n + droitModule(c).chapitres.length, 0),
    droitArabe: droit.some((c) => isDroitPublie(c) && c.langue === "ar"),
    matieresBac: BAC_MATIERES.filter((m) => m.niveau === "2bac" && !m.masquee).length,
    chapitresBac: BAC_MATIERES.filter((m) => m.niveau === "2bac" && !m.masquee).reduce((n, m) => n + m.chapitres.length, 0),
    quiz: quiz.filter((q) => q.available && !estExercices(q)).length,
    questions: quiz.filter((q) => q.available).reduce((n, q) => n + (q.questions?.length || 0), 0),
    articles: blog.filter((b) => b.available).length,
    // Fiches corrigées ou complétées après leur mise en ligne (date_maj, posée
    // par la console et par les recettes C3, C4, C5) : la preuve que le site
    // est relu, plutôt qu'une promesse.
    misesAJour: concours
      .filter((c) => c.date_maj && c.date_maj > (c.date_ajout || ""))
      .sort((a, b) => String(b.date_maj).localeCompare(String(a.date_maj)))
      .slice(0, 8),
  };
}

export default async function AProposPage() {
  const f = await getFigures();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/a-propos`,
    name: "À propos de SaadConcours",
    // L'organisation est décrite une fois, dans app/layout.js (même @id).
    mainEntity: {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: "SaadConcours",
      url: SITE_URL,
      parentOrganization: { "@type": "Organization", name: "SaadGroup" },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "" }) }} />
      <ChromeInit />

      <div className="cd-view" style={{ maxWidth: 720 }}>
        <nav className="cd-breadcrumb">
          <a href="/">Accueil</a> <span>/</span> <span>À propos</span>
        </nav>

        <h1 style={{ fontSize: "1.5rem", marginBottom: 6 }}>À propos de SaadConcours</h1>
        <p style={P}>
          SaadConcours est un site indépendant consacré aux études d&apos;économie, de gestion et de droit au Maroc, du
          lycée au master : des cours du Bac Sciences Économiques et Gestion, de la Licence FSJES en économie et gestion{f.droit > 0 && " et en droit"} rédigés chapitre par chapitre, avec exercices corrigés, résumés et QCM, et les sujets réels des concours d&apos;accès aux
          masters — FSJES, ENCG, facultés polydisciplinaires — pour s&apos;y préparer.
        </p>

        <h2 style={H2}>Qui tient le site</h2>
        <p style={P}>
          SaadConcours fait partie de SaadGroup. Il est créé et tenu par Saad, qui en assure l&apos;édition : choix des sujets et des cours
          publiés, mises à jour, corrections des erreurs signalées et réponses aux messages envoyés depuis la page{" "}
          <a href="/contact">Contact</a>. Les informations légales (éditeur, hébergeur) sont sur la page{" "}
          <a href="/mentions-legales">Mentions légales</a>.
        </p>

        <h2 style={H2}>Pourquoi ce site existe</h2>
        <p style={P}>
          Quand on prépare un concours de master au Maroc, les anciens sujets sont la ressource la plus utile… et la
          plus difficile à trouver. Ils circulent en photos floues sur des groupes Facebook et WhatsApp, sans année,
          sans faculté, souvent incomplets, et presque jamais corrigés. SaadConcours part de ce constat : retrouver
          ces sujets, les retranscrire proprement, les classer, et y ajouter une correction quand c&apos;est
          possible — pour qu&apos;un étudiant de licence puisse s&apos;entraîner sur ce qui tombe vraiment, au lieu
          de réviser au hasard.
        </p>

        <h2 style={H2}>Ce que tu trouves ici</h2>
        <ul style={{ ...P, paddingLeft: 20 }}>
          <li>
            <a href="/concours">{f.concours} sujets de concours</a>
            {f.anneeMin && f.anneeMax ? ` (de ${f.anneeMin} à ${f.anneeMax})` : ""}, provenant de{" "}
            {f.etablissements} établissements dans {f.villes} villes, retranscrits en texte et accompagnés du scan
            original quand il existe ;
          </li>
          <li>{f.corriges} corrigés détaillés, rédigés sujet par sujet ;</li>
          <li>
            les <a href="/bac/2bac">cours du 2ᵉ Bac Sciences Économiques et Gestion</a> : {f.matieresBac} matières
            et {f.chapitresBac} chapitres, avec cours, exercices, résumé et QCM ;
          </li>
          <li>
            les <a href="/cours">cours de la Licence Économie et Gestion</a> (FSJES) : {f.cours} modules du S1 au S6
            découpés en {f.chapitresFsjes} chapitres, chacun avec son cours, ses exercices corrigés, son résumé et son QCM ;
          </li>
          {f.droit > 0 && (
            <li>
              les <a href="/droit">cours de Droit</a> (FSJES) : {f.droit} modules{f.droitArabe ? " en français et en arabe" : ""}{" "}
              découpés en {f.chapitresDroit} chapitres, avec exercices corrigés, résumé et QCM ;
            </li>
          )}
          {f.quiz > 0 && (
            <li>
              <a href="/evaluation">{f.quiz} QCM d&apos;auto-évaluation</a> totalisant {f.questions} questions
              corrigées ;
            </li>
          )}
          <li>
            <a href="/blog">{f.articles} articles</a> de méthode : déroulement du concours, choix du master,
            dossier de candidature, oral.
          </li>
        </ul>

        <h2 style={H2}>D&apos;où viennent les sujets</h2>
        <p style={P}>
          Ce sont des épreuves réellement données par les facultés et les écoles. Chaque sujet provient d&apos;un
          document public — archive de sujets publiée en ligne, page d&apos;une faculté, copie transmise par un
          candidat — et il est retranscrit à partir de ce document (tableaux, formules et énoncés compris), puis classé
          par année, ville, établissement, filière et modules concernés, pour pouvoir filtrer exactement ce qu&apos;on
          cherche. Quand un passage est illisible sur le document d&apos;origine, la fiche le dit au lieu de deviner.
          Un titulaire de droits qui souhaite le retrait d&apos;un document peut le demander depuis la page{" "}
          <a href="/contact">Contact</a>.
        </p>

        <h2 style={H2}>Comment les corrigés sont rédigés</h2>
        <p style={P}>
          Les facultés ne publient presque jamais de corrigé officiel. Les corrigés de SaadConcours sont donc rédigés
          à partir du scan réel et de sa transcription, puis vérifiés en recoupant les chiffres avec ceux de
          l&apos;énoncé (totaux d&apos;un bilan, cohérence d&apos;un calcul d&apos;annuité, etc.). Un bandeau le
          rappelle sur chaque corrigé : ce sont des corrections indicatives pour s&apos;entraîner, pas des barèmes officiels. Toute donnée manquante dans
          la source est indiquée explicitement plutôt qu&apos;inventée.
        </p>

        <h2 style={H2}>Comment le site est tenu à jour</h2>
        <p style={P}>
          Les nouveaux sujets sont ajoutés au fil des sessions de concours, et les fiches existantes sont corrigées
          quand une erreur est signalée. Pour les dates de candidature et les conditions d&apos;admission, c&apos;est
          toujours l&apos;annonce officielle de l&apos;établissement qui fait foi.
        </p>
        {f.misesAJour.length > 0 && (
          <>
            <p style={P}>Les dernières fiches corrigées ou complétées après leur mise en ligne :</p>
            <ul style={{ ...P, paddingLeft: 20 }}>
              {f.misesAJour.map((c) => (
                <li key={c.id}>
                  <a href={`/concours/${encodeURIComponent(c.id)}`}>
                    {c.master_fr || c.master_reel || c.filiere} — {c.etablissement}
                    {/^\d{4}$/.test(String(c.annee)) ? ` ${c.annee}` : ""}
                  </a>{" "}
                  <span style={{ color: "var(--text-faint)" }}>(mise à jour le {formatDateFr(c.date_maj)})</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <h2 style={H2}>Ce que SaadConcours n&apos;est pas</h2>
        <p style={P}>
          Le site n&apos;est affilié à aucune université ni à aucun établissement et ne gère aucune candidature. Les
          cours, les sujets, les corrigés et les QCM sont en accès libre, sans compte. Le site peut afficher de la
          publicité pour couvrir ses frais — voir la page <a href="/confidentialite">Confidentialité</a>.
        </p>

        <h2 style={H2}>Une erreur, un sujet à proposer ?</h2>
        <p style={P}>
          Si tu repères une erreur dans un énoncé ou un corrigé, ou si tu as un sujet de concours qui n&apos;est pas
          encore sur le site, écris-nous depuis la page <a href="/contact">Contact</a>. Chaque signalement est lu,
          et c&apos;est ce qui permet au catalogue de s&apos;améliorer.
        </p>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
