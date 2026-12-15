import { getPublicConcours, getCorrigeIdsLocal, getSettings } from "@/lib/store";
import AdSlot from "../_shared/AdSlot";
import { Icon } from "../_shared/icons";
import { chromeHtml, footerHtml } from "../_shared/chrome";
import { breadcrumbJsonLd, collectionJsonLd } from "../_shared/listingSchema";
import JsonLd from "../_shared/JsonLd";
import { isMaster, isMasterDroit } from "@/lib/concoursNiveaux";
import ConcoursListing from "./ConcoursListing";
import HubNav from "./_hub/HubNav";
import { contenuOuvert } from "@/lib/espaces";

// Served as prerendered HTML revalidated hourly instead of rendered per
// request. lib/github.js reads the data JSON with `cache: "no-store"` (
// concours.json is 2.59MB, past Next's 2MB fetch-cache entry limit), and a
// no-store fetch in the render path opts the whole route out of static
// generation -- confirmed by building with and without GITHUB_TOKEN, where
// these routes flip between `o` and `f`.
//
// No revalidation window at all: freshness comes from deploys, not ISR.
// Every admin edit commits to GitHub, which triggers a redeploy that rebuilds
// every page -- so an hourly revalidate was re-rendering pages that were
// already current and billing Fluid CPU for it.
export const dynamic = "force-static";
export const revalidate = false;

// Server-rendered on first load (unlike the old client-only SPA version) so
// the full list of concours — real <a href="/concours/[id]"> links and text —
// is already in the raw HTML for crawlers. ConcoursExplorer then hydrates on
// top to power the filters/search without wiping this initial markup unless
// the visitor actually filters (or lands with a ?q= link).
export default async function ConcoursPage() {
  const tous = await getPublicConcours().catch(() => []);
  const settings = await getSettings().catch(() => null);
  // Un corrigé peut n'exister qu'en fichier (public/data/corriges/<id>.md) :
  // sans ce drapeau, la carte n'affichait pas « Corrigé » et le compteur du
  // haut de page oubliait ces sujets.
  const corrigeIds = getCorrigeIdsLocal();
  // Les concours de licence d'excellence ont leur propre page
  // (/concours/licence-excellence), les Masters de droit aussi
  // (/concours/droit) : celle-ci ne liste que le Master économie-gestion.
  const concours = tous
    .filter(isMaster)
    .map((c) => (!c.corrige_md && corrigeIds.has(c.id) ? { ...c, corrige_from_github: true } : c));
  const nbEtabs = new Set(concours.map((c) => c.etablissement).filter(Boolean)).size;
  const nbVilles = new Set(concours.map((c) => c.ville).filter(Boolean)).size;
  const nbCorriges = concours.filter((c) => c.corrige_md || c.corrige_from_github).length;
  const aDesMastersDroit = tous.some(isMasterDroit);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Concours", path: "/concours" }]),
          collectionJsonLd({
            name: "Sujets de concours d'accès aux Masters au Maroc",
            description:
              "Sujets de concours réellement tombés aux Masters économie-gestion des universités marocaines (FSJES, ENCG), avec énoncés complets et corrigés détaillés.",
            path: "/concours",
            items: concours.map((c) => ({
              name: `${c.master_reel || c.filiere || "Concours"} — ${c.etablissement} ${c.annee}`,
              path: `/concours/${encodeURIComponent(c.id)}`,
            })),
          }),
        ]}
      />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "concours" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">

          <section className="bac-hero">
            <h1>Concours d'accès aux Masters — sujets réels</h1>
            <div className="bac-hero-stats">
              <span className="bac-stat">
                <strong>{concours.length}</strong> sujets
              </span>
              <span className="bac-stat">
                <strong>{nbEtabs}</strong> établissements
              </span>
              <span className="bac-stat">
                <strong>{nbVilles}</strong> villes
              </span>
              <span className="bac-stat">
                <strong>{nbCorriges}</strong> corrigés
              </span>
            </div>
          </section>

          {/* Générateur de concours : sujet d'entraînement tiré des vrais concours. */}
          <a className="gen-promo" href="/concours/generateur">
            <span className="gen-promo-icon" aria-hidden="true">
              <Icon name="dice" size={26} />
            </span>
            <span className="gen-promo-text">
              <strong>Générateur de concours</strong>
              <span>
                Choisis tes modules et obtiens un sujet d&apos;entraînement tiré des vrais concours, avec correction, note
                sur 20 et chrono.
              </span>
            </span>
            <span className="sp-btn primary gen-promo-btn">
              Générer un concours
              <Icon name="arrow-right" size={17} />
            </span>
          </a>

          <ConcoursListing
            concours={concours}
            sideLinks={[
              ...(aDesMastersDroit ? [{ href: "/concours/droit", label: "Concours Master Droit" }] : []),
              { href: "/concours/licence-excellence", label: "Concours Licence d'excellence" },
              ...(contenuOuvert("qcm") ? [{ href: "/evaluation", label: "QCM d'entraînement" }] : []),
              { href: "/cours", label: "Cours Licence FSJES" },
            ]}
          />

          <HubNav concours={tous} />

          {/* Texte de la page (requête principale du site, « concours master
             maroc ») : sous la liste, qu'un élève voit en premier, mais
             toujours dans le HTML servi. */}
          <AdSlot settings={settings} placement="list_bottom" />

          <section className="sp-about">
            <h2>Des sujets réellement tombés, classés et corrigés</h2>
            <p>
              {concours.length} sujets de concours d'accès aux Masters économie-gestion réellement tombés dans les
              universités marocaines (FSJES, ENCG, facultés privées), classés par ville, établissement, filière et
              année. Chaque fiche donne l'énoncé complet, les scans du sujet original quand ils existent, un corrigé
              indicatif lorsqu'il est disponible, et un export PDF gratuit, sans inscription.
            </p>
          </section>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />

    </>
  );
}
