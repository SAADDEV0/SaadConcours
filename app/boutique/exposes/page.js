import { notFound } from "next/navigation";
import { getSettings } from "@/lib/store";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import { Icon } from "../../_shared/icons";
import { clampDescription } from "../../_shared/seoText";
import { EXPOSES_HREF, EXPOSE_EXEMPLE, commandeExposeHref, offreExposes } from "../../../lib/exposes";
import ProduitClient, { ApercuGalerie } from "../[id]/ProduitClient";

// Exposés sur commande : page statique, comme les fiches de la boutique. Aucun
// emplacement publicitaire ici (règles Google sur la rédaction de devoirs, voir
// recette V5).
export const dynamic = "force-static";
export const revalidate = false;

const SITE_URL = "https://www.saadconcours.space";
const URL_PAGE = `${SITE_URL}${EXPOSES_HREF}`;

export async function generateMetadata() {
  const o = offreExposes(await getSettings().catch(() => null));
  const title = "Exposé sur commande en droit : PDF et Word, payé en 2 fois";
  const description = clampDescription(
    `Exposé universitaire sur ton sujet, en PDF et Word, avec notes et bibliographie : ${o.pages} pages à ${o.prix} DH, payées en deux fois. Exemple à feuilleter.`
  );
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: URL_PAGE },
    openGraph: { type: "website", title, description, url: URL_PAGE, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ExposesPage() {
  const o = offreExposes(await getSettings().catch(() => null));
  if (!o.actif) notFound();

  const etapes = [
    ["message", "Tu envoies ton sujet", "Sur WhatsApp : le sujet, ta faculté, ta filière et ta date limite. On fixe ensemble le plan, le nombre de pages, le prix et le délai."],
    ["coins", `Premier paiement : ${o.prix1} DH`, "La moitié du prix. La rédaction commence après ce paiement."],
    ["file", `Partie 1 : ${o.pages1} pages`, "Tu la reçois en PDF et tu la lis avant de payer la suite."],
    ["coins", `Deuxième paiement : ${o.prix2} DH`, "L'autre moitié, seulement après avoir reçu la première partie."],
    ["check-circle", `Partie 2 : ${o.pages2} pages`, "Tu reçois la suite et l'exposé complet, en PDF et en Word."],
  ];

  const contenu = [
    "Une page de couverture avec ta faculté, ton module et les noms du groupe",
    "Une introduction avec la problématique et l'annonce du plan",
    "Un plan équilibré en parties et sous-parties",
    "Des notes de bas de page qui citent les lois, les décisions et les ouvrages",
    "Une conclusion, une bibliographie et une table des matières",
    "Un fichier Word modifiable en plus du PDF",
  ];

  const aEnvoyer = [
    ["file-pen", "Ton sujet", "Le titre exact donné par le professeur, et son plan s'il en a imposé un."],
    ["school", "Ta faculté et ta filière", "Avec le module, le semestre et le nom de l'encadrant pour la couverture."],
    ["calendar", "Ta date limite", "Le jour où tu rends l'exposé, pour savoir si le délai est tenable."],
    ["book-open", "Ton cours", "Des photos ou le PDF du cours aident à garder les mots de ton professeur."],
  ];

  const faq = [
    [
      "Le prix est-il toujours le même ?",
      `Non. ${o.prix} DH est le prix pour ${o.pages} pages. Il change selon le sujet, le nombre de pages et le délai. Tu connais le prix exact avant de payer.`,
    ],
    ["Pourquoi payer en deux fois ?", `Tu vois la première moitié avant de payer la seconde. ${o.prix1} DH au début, puis ${o.prix2} DH quand tu as reçu les ${o.pages1} premières pages.`],
    [
      "Comment utiliser l'exposé ?",
      "C'est un document de travail : lis-le, ajoute ce que ton professeur a dit en cours, reformule avec tes mots et prépare tes réponses aux questions. C'est toi qui le présentes. Vérifie aussi ce que ta faculté autorise.",
    ],
    ["Comment je paie ?", "Nous t'indiquons les moyens de paiement disponibles dans la conversation WhatsApp."],
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Exposé sur commande",
    url: URL_PAGE,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "MA",
    offers: { "@type": "Offer", price: o.prix, priceCurrency: "MAD", url: URL_PAGE },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Boutique", item: `${SITE_URL}/boutique` },
      { "@type": "ListItem", position: 3, name: "Exposé sur commande", item: URL_PAGE },
    ],
  };

  return (
    <>
      {[serviceJsonLd, breadcrumbJsonLd].map((j) => (
        // eslint-disable-next-line react/no-danger
        <script key={j["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "boutique" }) }} />
      <ProduitClient id="exposes" />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href="/boutique">Boutique</a> <span>/</span> <span>Exposé sur commande</span>
          </nav>

          <div className="shop-detail">
            <div className="shop-detail-cover shop-expose-cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={EXPOSE_EXEMPLE.pages[0].image} alt={`Couverture d'un exemple d'exposé : ${EXPOSE_EXEMPLE.titre}`} width="1000" height="1414" />
              <span className="shop-badge">Exemple</span>
            </div>
            <div className="shop-detail-main">
              <h1>Exposé sur commande</h1>
              <p className="shop-detail-sub">Envoie ton sujet et reçois un exposé rédigé, avec ses notes et sa bibliographie, en PDF et en Word. Tu paies en deux fois.</p>
              <div className="shop-buybox">
                <div className="shop-buybox-price">
                  <strong>{o.prix} DH</strong>
                  <span>
                    pour {o.pages} pages, soit {o.prix1} DH puis {o.prix2} DH
                  </span>
                </div>
                <a className="sp-btn primary shop-buy" href={commandeExposeHref(o)} target="_blank" rel="noopener" data-shop-buy="exposes">
                  <Icon name="message" size={18} />
                  Envoyer mon sujet sur WhatsApp
                </a>
                <ul className="shop-reassure">
                  <li>
                    <Icon name="coins" size={15} /> Le prix change selon le sujet et les pages : il est fixé avant de payer
                  </li>
                  <li>
                    <Icon name="eye" size={15} /> <a href="#exemple">Feuilleter 6 pages d&apos;un exposé déjà fait</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <section className="bac-group">
            <h2 className="bac-section-title">Comment ça se passe</h2>
            <ol className="shop-parcours">
              {etapes.map(([icon, titre, texte], i) => (
                <li key={titre}>
                  <span className="shop-parcours-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div className="shop-parcours-body shop-expose-etape">
                    <h3>
                      <Icon name={icon} size={18} /> {titre}
                    </h3>
                    <p>{texte}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="bac-group" id="exemple">
            <h2 className="bac-section-title">Un exemple à feuilleter</h2>
            <p className="shop-intro">
              Six pages d&apos;un exposé de droit pénal de 26 pages, « <bdi lang="ar">{EXPOSE_EXEMPLE.titre}</bdi> ». Le filigrane est là pour l&apos;exemple : il n&apos;est pas sur les exposés commandés.
            </p>
            <ApercuGalerie pages={EXPOSE_EXEMPLE.pages} titre={EXPOSE_EXEMPLE.titre} />
          </section>

          <section className="bac-group">
            <h2 className="bac-section-title">Ce que tu reçois</h2>
            <ul className="shop-points">
              {contenu.map((t) => (
                <li key={t}>
                  <Icon name="check-circle" size={17} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bac-group">
            <h2 className="bac-section-title">Ce que tu dois envoyer</h2>
            <div className="shop-conseils">
              {aEnvoyer.map(([icon, titre, texte]) => (
                <div key={titre}>
                  <Icon name={icon} size={22} />
                  <strong>{titre}</strong>
                  <span>{texte}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="sp-about" dir="rtl" lang="ar">
            <h2>عرض حسب الطلب</h2>
            <p>
              أرسل موضوعك على واتساب، ونتفق على التصميم وعدد الصفحات والثمن والأجل. ثمن {o.pages} صفحة هو {o.prix} درهم، ويتغير حسب الموضوع وعدد الصفحات. الأداء على دفعتين: {o.prix1} درهم قبل كتابة الجزء الأول
              ({o.pages1} صفحة)، ثم {o.prix2} درهم بعد التوصل به لكتابة الجزء الثاني ({o.pages2} صفحة).
            </p>
            <a className="sp-btn primary" href={commandeExposeHref(o, true)} target="_blank" rel="noopener" data-shop-buy="exposes">
              <Icon name="message" size={18} />
              أرسل موضوعي على واتساب
            </a>
          </section>

          <section className="sp-about shop-faq">
            <h2>Questions fréquentes</h2>
            {faq.map(([q, r]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{r}</p>
              </details>
            ))}
          </section>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
