import { getAllPrepa, getPublicConcours, getCorrigeIdsLocal, getSettings } from "@/lib/store";
import { PREPA_OPTIONS, isPrepaPublie, prepaModuleHref, prepaOptionHref, prepaOptionOuverte } from "@/lib/prepa";
import AdSlot from "../../_shared/AdSlot";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import { breadcrumbJsonLd, collectionJsonLd } from "../../_shared/listingSchema";
import JsonLd from "../../_shared/JsonLd";
import { isCnaem, optionCnaem } from "@/lib/concoursNiveaux";
import ConcoursListing from "../ConcoursListing";

// Sujets du CNAEM (concours national d'accès aux écoles de management), passé
// en fin de classe prépa ECT ou ECS. Même contrainte que /concours : page
// prérendue, servie depuis les assets Cloudflare sans invoquer le Worker.
export const dynamic = "force-static";
export const revalidate = false;

const PATH = "/concours/cnaem";

export const metadata = {
  title: "Concours CNAEM : sujets ECT et ECS avec corrigés",
  description:
    "Sujets réels du CNAEM (accès aux ENCG après la prépa ECT ou ECS) : économie-droit, gestion, mathématiques, entreprise, HGGMC, avec corrigés détaillés.",
  alternates: { canonical: PATH },
  // Un openGraph posé ici remplace celui de la racine, image comprise.
  openGraph: { title: "Concours CNAEM : sujets ECT et ECS avec corrigés", url: PATH, images: ["/opengraph-image"] },
};

// Épreuves écrites et coefficients, notice officielle du CNAEM, session 2026
// (total 30 dans chaque option). À revoir à chaque nouvelle notice.
const NOTICE = "2026";
const EPREUVES = {
  ECT: [
    { nom: "Gestion, management et informatique", duree: "4 h", coef: 8 },
    { nom: "Mathématiques", duree: "4 h", coef: 6 },
    { nom: "Économie-droit", duree: "4 h", coef: 6 },
    { nom: "Dissertation de culture générale", duree: "3 h", coef: 3 },
    { nom: "Anglais", duree: "2 h", coef: 3 },
    { nom: "Résumé de texte", duree: "2 h", coef: 2 },
    { nom: "Culture arabe et traduction", duree: "2 h", coef: 2 },
  ],
  ECS: [
    { nom: "Mathématiques et informatique", duree: "4 h", coef: 10 },
    { nom: "L'entreprise et son environnement", duree: "4 h", coef: 5 },
    { nom: "Histoire, géographie et géopolitique du monde contemporain", duree: "4 h", coef: 5 },
    { nom: "Dissertation de culture générale", duree: "3 h", coef: 3 },
    { nom: "Anglais", duree: "2 h", coef: 3 },
    { nom: "Résumé de texte", duree: "2 h", coef: 2 },
    { nom: "Culture arabe et traduction", duree: "2 h", coef: 2 },
  ],
};

function compte(list, f) {
  const m = new Map();
  for (const c of list) {
    const k = f(c);
    if (k) m.set(k, (m.get(k) || 0) + 1);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]), "fr"));
}

function buildFaq({ total, anneeMin, anneeMax, options }) {
  return [
    {
      question: "Qu'est-ce que le CNAEM ?",
      answer:
        "Le Concours national d'accès aux écoles de management (CNAEM) est le concours que passent, en fin de deuxième année, les élèves des classes préparatoires économiques et commerciales (CPGE), option technologique (ECT) ou scientifique (ECS). Il ouvre l'accès en première année du cycle grande école des douze ENCG et de deux écoles privées associées (ESCA et Rabat Business School) : 1 240 places à la session 2026.",
    },
    {
      question: "Comment se déroule le concours ?",
      answer:
        "Trois jours d'écrits en mai (admissibilité), puis des oraux en juin (admission) : un entretien individuel sur le projet du candidat, un entretien sur un texte de presse tiré au sort et un entretien en anglais. Un candidat dont la moyenne à l'écrit est inférieure à 4/20 ne peut pas être admissible (arrêté n° 1066.25 du 21 avril 2025). L'écrit et l'oral comptent chacun pour la moitié de la note finale. Les places sont ensuite attribuées en ligne selon le classement et les vœux.",
    },
    {
      question: "Quelles sont les épreuves écrites de l'option ECT ?",
      answer:
        "Gestion, management et informatique (4 h, coefficient 8), mathématiques (4 h, coefficient 6) et économie-droit (4 h, coefficient 6), plus les épreuves communes aux deux options : dissertation de culture générale (3 h, coefficient 3), anglais (2 h, coefficient 3), résumé de texte (2 h, coefficient 2) et culture arabe et traduction (2 h, coefficient 2). Ce sont les chiffres de la notice de la session 2026.",
    },
    {
      question: "Quelles sont les épreuves écrites de l'option ECS ?",
      answer:
        "Mathématiques et informatique (4 h, coefficient 10), l'entreprise et son environnement (4 h, coefficient 5) et histoire, géographie et géopolitique du monde contemporain (4 h, coefficient 5), plus les mêmes épreuves communes que l'option ECT. Les mathématiques pèsent donc un tiers du total des coefficients.",
    },
    {
      question: "Quels sujets trouve-t-on ici ?",
      answer: `${total} sujets des sessions ${anneeMin} à ${anneeMax}, ${options}, avec leurs annexes et leurs tableaux. En option ECT : économie-droit, mathématiques et gestion, management et informatique. En option ECS : mathématiques et informatique, l'entreprise et son environnement, histoire, géographie et géopolitique. Épreuve commune : anglais. Les articles de presse et les extraits d'ouvrages des dossiers sont résumés, avec leur référence.`,
    },
    {
      question: "Comment les corrigés sont-ils rédigés ?",
      answer:
        "Les corrigés de SaadConcours donnent les calculs posés et vérifiés, des plans détaillés pour la note de synthèse et la réflexion argumentée, et les articles de loi cités pour le cas de droit. Les règles de droit marocain sont celles en vigueur à la date du sujet : quand un texte a changé depuis, le corrigé le signale.",
    },
  ];
}

export default async function CnaemPage() {
  const tous = await getPublicConcours().catch(() => []);
  const settings = await getSettings().catch(() => null);
  const corrigeIds = getCorrigeIdsLocal();
  const concours = tous
    .filter(isCnaem)
    .map((c) => (!c.corrige_md && corrigeIds.has(c.id) ? { ...c, corrige_from_github: true } : c));
  const nbCorriges = concours.filter((c) => c.corrige_md || c.corrige_from_github).length;
  const annees = concours.map((c) => Number(c.annee)).filter((n) => n > 1990);
  const anneeMin = annees.length ? Math.min(...annees) : "";
  const anneeMax = annees.length ? Math.max(...annees) : "";
  const epreuves = compte(concours, (c) => c.epreuve);
  const options = compte(concours, (c) => (optionCnaem(c).commune ? null : optionCnaem(c).court));
  const nbCommuns = concours.filter((c) => optionCnaem(c).commune).length;
  const parOption = options.map(([o, n]) => `${n} en option ${o}`);
  const optionsTexte = nbCommuns
    ? `${parOption.join(", ")} et ${nbCommuns} commun${nbCommuns > 1 ? "s" : ""} aux deux options`
    : parOption.join(" et ");
  const faqs = buildFaq({ total: concours.length, anneeMin, anneeMax, options: optionsTexte });
  // Cours de la prépa (lib/prepa.js), une liste par option, séparés des cours de la Licence : la page n'envoie pas vers /cours.
  const prepa = (await getAllPrepa()).filter(isPrepaPublie);
  const coursPrepa = PREPA_OPTIONS.filter((o) => prepaOptionOuverte(o.code))
    .map((o) => ({ ...o, cours: prepa.filter((c) => c.option === o.code) }))
    .filter((o) => o.cours.length > 0);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Concours", path: "/concours" },
            { name: "CNAEM", path: PATH },
          ]),
          collectionJsonLd({
            name: "Sujets du concours CNAEM (classes prépa ECT et ECS)",
            description:
              "Sujets réels du Concours national d'accès aux écoles de management (CNAEM), options ECT et ECS, avec énoncés complets et corrigés détaillés.",
            path: PATH,
            items: concours.map((c) => ({
              name: `CNAEM ${c.annee} ${optionCnaem(c).court} — ${c.epreuve || c.master_reel}`,
              path: `/concours/${encodeURIComponent(c.id)}`,
            })),
          }),
        ]}
      />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "concours-cnaem" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <section className="bac-hero">
            <h1>Concours CNAEM : sujets ECT et ECS avec corrigés</h1>
            <div className="bac-hero-stats">
              <span className="bac-stat">
                <strong>{concours.length}</strong> sujets
              </span>
              <span className="bac-stat">
                <strong>{epreuves.length}</strong> épreuves
              </span>
              {anneeMin && (
                <span className="bac-stat">
                  <strong>
                    {anneeMin}–{anneeMax}
                  </strong>{" "}
                  sessions
                </span>
              )}
              <span className="bac-stat">
                <strong>{nbCorriges}</strong> corrigés
              </span>
            </div>
          </section>

          <ConcoursListing
            concours={concours}
            gridTitle="Sujets du CNAEM"
            // Concours national, sans hub de ville ni de master : un sujet absent
            // de la première page n'aurait aucun lien en HTML.
            pageSize={Math.max(concours.length, 1)}
            sideLinks={coursPrepa.flatMap((o) => o.cours.map((c) => ({ href: prepaModuleHref(c), label: `Cours prépa ${o.court} : ${c.module}` })))}
          />

          {epreuves.length > 0 && (
            <section className="bac-group">
              <h2 className="bac-section-title">Les épreuves réunies ici</h2>
              <div className="sp-chips sp-le-modules">
                {epreuves.map(([e, n]) => (
                  <span key={e} className="bac-res-chip on">
                    {e} · {n} sujet{n > 1 ? "s" : ""}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section className="cd-card" style={{ marginTop: 24 }}>
            <h2>Épreuves écrites et coefficients (notice {NOTICE})</h2>
            {Object.entries(EPREUVES).map(([opt, liste]) => (
              <div key={opt} style={{ marginTop: 12 }}>
                <h3>Option {opt === "ECT" ? "technologique (ECT)" : "scientifique (ECS)"}</h3>
                <table className="sp-table">
                  <thead>
                    <tr>
                      <th>Épreuve</th>
                      <th>Durée</th>
                      <th>Coefficient</th>
                    </tr>
                  </thead>
                  <tbody>
                    {liste.map((e) => (
                      <tr key={e.nom}>
                        <td>{e.nom}</td>
                        <td>{e.duree}</td>
                        <td>{e.coef}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
            <p>
              Total des coefficients : 30 dans chaque option. En économie-droit (ECT), la sous-épreuve d&apos;économie
              (2 h 30, 60 % de la note) associe une note de synthèse sur dossier et une réflexion argumentée ; la
              sous-épreuve de droit (1 h 30, 40 %) est un cas pratique. En mathématiques (ECT), les exercices sont
              indépendants et l&apos;un d&apos;eux au moins porte sur les probabilités. L&apos;épreuve de gestion part d&apos;une entreprise
              réelle présentée en annexes et la découpe en dossiers indépendants (comptabilité de gestion, finance,
              marketing, management, tableur).
            </p>
            <p>
              En option ECS, l&apos;épreuve « L&apos;entreprise et son environnement » réunit deux sous-épreuves de 2 h qui
              comptent chacune pour moitié : économie et droit, puis gestion et management. En histoire, géographie et
              géopolitique, le candidat choisit une dissertation parmi deux sujets.
            </p>
          </section>

          <AdSlot settings={settings} placement="list_bottom" />

          <section className="sp-about">
            <h2>Préparer le CNAEM avec des sujets réels</h2>
            <p>
              {concours.length} sujets du CNAEM ({optionsTexte}), des sessions {anneeMin} à {anneeMax} : énoncés complets
              avec leurs annexes, corrigés détaillés dossier par dossier et export PDF gratuit, sans inscription.
            </p>
            {coursPrepa.map((o) => (
              <p key={o.code}>
                Pour apprendre les notions que demandent ces sujets,{" "}
                <a href={prepaOptionHref(o.code)}>les cours de la prépa {o.court}</a> sont écrits pour les épreuves de
                l&apos;option :{" "}
                {o.cours.map((c, i) => (
                  <span key={c.id}>
                    {i > 0 ? (i === o.cours.length - 1 ? " et " : ", ") : ""}
                    <a href={prepaModuleHref(c)}>{c.module.toLowerCase()}</a>
                  </span>
                ))}
                , avec des exercices corrigés dans l&apos;esprit du concours.
              </p>
            ))}
          </section>

          <section className="cd-card sp-le-faq">
            <h2>Questions fréquentes</h2>
            {faqs.map((f) => (
              <div key={f.question} className="faq-item">
                <h3 className="faq-question">{f.question}</h3>
                <p className="faq-answer">{f.answer}</p>
              </div>
            ))}
          </section>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
