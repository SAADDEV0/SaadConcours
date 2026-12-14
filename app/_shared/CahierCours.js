// Annonce du cahier de préparation d'un module : page du module (complète,
// avec son h2) et fin des pages de chapitre (`compact`). Un simple <a> vers la
// fiche /boutique/<id> : la page reste statique, sans appel au Worker, et le
// clic « Commander » reste compté sur la fiche.
// Cahier en arabe (`langue: "ar"`, ex. قانون الأسرة) : annonce en arabe, de droite à gauche.
import { accrocheCourte, deModule, formatPrix, produitImage } from "../../lib/boutique";
import { Icon } from "./icons";

// Une seule ligne de texte sous le titre d'un chapitre : sur téléphone la
// colonne latérale passe sous tout le contenu, et l'encadré de fin de
// chapitre n'est vu que par ceux qui lisent jusqu'au bout. Volontairement
// discret (pas de bandeau ni de bouton, demande de Saad du 2026-11-08 : « trop
// de boutons »).
export function CahierLien({ cahier, label }) {
  if (!cahier) return null;
  const ar = cahier.langue === "ar";
  return (
    <a className="sp-cahier-lien" href={`/boutique/${encodeURIComponent(cahier.id)}`} dir={ar ? "rtl" : undefined} lang={ar ? "ar" : undefined}>
      <Icon name="book-open" size={15} />
      {label || (ar ? "دفتر التحضير" : "Cahier de préparation")} · {formatPrix(cahier.prix, cahier.devise)}
    </a>
  );
}

// Carte sous les boutons d'un sujet de Master (page /concours/<id>) : la
// simple ligne CahierLien passait pour du texte (retour de Saad du
// 2026-12-14 : « le cahier n'est pas bien clair »). Couverture, titre, ce que
// contient le cahier, prix et « Voir le cahier », le tout un seul lien vers la
// fiche. Teintée, sans animation : visible sans gêner la lecture du sujet.
export function CahierCarte({ cahier }) {
  if (!cahier) return null;
  const href = `/boutique/${encodeURIComponent(cahier.id)}`;
  const cover = produitImage(cahier.couverture);
  const contenu = String(cahier.sousTitre || "").split(",")[0].trim();
  return (
    <a className="sp-cahier-carte" href={href}>
      {cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={cover} alt="" width={52} height={70} loading="lazy" decoding="async" />
      )}
      <span className="sp-cahier-carte-txt">
        <span className="sp-cahier-carte-kicker">
          <Icon name="book-open" size={14} />
          Cahier de préparation
        </span>
        <strong>{cahier.matiere ? `Réussir le concours du ${cahier.matiere}` : cahier.titre}</strong>
        <em>
          {contenu}
          {cahier.pages ? ` · ${cahier.pages} pages` : ""}
        </em>
      </span>
      <span className="sp-cahier-carte-cta">
        <b>{formatPrix(cahier.prix, cahier.devise)}</b>
        <span>
          Voir le cahier <Icon name="arrow-right" size={16} />
        </span>
      </span>
    </a>
  );
}

// Annonce en tête de la colonne latérale (au-dessus du sommaire, demande de
// Saad du 2026-12-03), sticky sur ordinateur : couverture, titre, prix et
// « Voir le cahier », le tout un seul lien vers la fiche. Pas de bouton
// d'achat ni d'animation : une carte teintée, rien qui clignote. Sur
// téléphone, la colonne passe sous le contenu (bac.css), l'annonce aussi.
export function CahierSide({ cahier, titre }) {
  if (!cahier) return null;
  const href = `/boutique/${encodeURIComponent(cahier.id)}`;
  const cover = produitImage(cahier.couverture);
  const ar = cahier.langue === "ar";
  return (
    <a className="bac-side-card sp-cahier-side" href={href} dir={ar ? "rtl" : undefined} lang={ar ? "ar" : undefined}>
      <span className="sp-cahier-side-kicker">
        <Icon name="library" size={15} />
        {titre || (ar ? "دفتر التحضير" : "Cahier de préparation")}
      </span>
      <span className="sp-cahier-side-row">
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt="" width={56} height={75} loading="lazy" decoding="async" />
        )}
        <span>
          <strong>{cahier.titre}</strong>
          <em>
            <b>{formatPrix(cahier.prix, cahier.devise)}</b> · PDF
          </em>
        </span>
      </span>
      <span className="sp-cahier-side-cta">
        {ar ? "اطلع على الدفتر" : "Voir le cahier"}
        <Icon name={ar ? "arrow-left" : "arrow-right"} size={16} />
      </span>
    </a>
  );
}

export default function CahierCours({ cahier, module, compact = false }) {
  if (!cahier) return null;
  const href = `/boutique/${encodeURIComponent(cahier.id)}`;
  const cover = produitImage(cahier.couverture);
  const Titre = compact ? "strong" : "h2";
  const ar = cahier.langue === "ar";
  const t = ar
    ? {
        kicker: "حضّر امتحانك",
        note: "الدرس يبقى مجانيا هنا. الدفتر يضيف التدريب والمنهجية في ملف PDF واحد.",
        voir: "اطلع على الدفتر",
        // 3 à 10 (et 103 à 110…) : pluriel ; sinon singulier (11 صفحة، 110 صفحات، 112 صفحة)
        pages: (n) => ` · ${n} ${n % 100 >= 3 && n % 100 <= 10 ? "صفحات" : "صفحة"}`,
        envoi: " · يرسل PDF عبر واتساب",
      }
    : {
        kicker: "Prépare ton examen",
        note: "Le cours reste gratuit ici. Le cahier ajoute l'entraînement et la méthode, dans un seul PDF.",
        voir: `Voir le cahier ${deModule(module)}`,
        pages: (n) => ` · ${n} pages`,
        envoi: " · PDF envoyé sur WhatsApp",
      };
  return (
    <section id={compact ? undefined : "cahier"} className={`sp-cahier${compact ? " compact" : ""}`} dir={ar ? "rtl" : undefined} lang={ar ? "ar" : undefined}>
      {cover && (
        <a className="sp-cahier-cover" href={href}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover} alt={`Couverture : ${cahier.titre}`} width={96} height={128} loading="lazy" decoding="async" />
        </a>
      )}
      <div className="sp-cahier-body">
        <span className="sp-cahier-kicker">{t.kicker}</span>
        <Titre className="sp-cahier-title">{cahier.titre}</Titre>
        <p>{compact ? accrocheCourte(cahier) : cahier.sousTitre}</p>
        {!compact && <p className="sp-cahier-note">{t.note}</p>}
        <div className="sp-cahier-foot">
          <a className="sp-btn primary" href={href}>
            {t.voir} <Icon name={ar ? "arrow-left" : "arrow-right"} size={18} />
          </a>
          <span className="sp-cahier-prix">
            <strong>{formatPrix(cahier.prix, cahier.devise)}</strong>
            {cahier.pages ? t.pages(cahier.pages) : ""}
            {t.envoi}
          </span>
        </div>
      </div>
    </section>
  );
}
