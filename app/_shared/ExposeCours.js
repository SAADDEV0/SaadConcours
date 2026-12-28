// Annonce des exposés sur commande sur les pages de cours de Droit (demande de
// Saad du 2026-12-26 : « ne dérange pas l'utilisateur, comme le cahier »). Une
// seule carte par page, dans la colonne latérale, sous le sommaire ; sur
// téléphone la colonne passe sous le contenu (bac.css), l'annonce aussi. Ni
// teinte, ni bouton, ni image : le cahier du module reste l'annonce principale.
// Simple lien vers la page du service : aucun appel au Worker.
// Rien ne s'affiche quand le service est fermé (`exposesActif`, recette V5).
import { formatPrix } from "../../lib/boutique";
import { EXPOSES_HREF, offreExposes } from "../../lib/exposes";
import { Icon } from "./icons";

export function ExposeSide({ settings, ar = false }) {
  const o = offreExposes(settings);
  if (!settings || !o.actif) return null;
  const prix = formatPrix(o.prix, "MAD");
  return (
    <a className="bac-side-card sp-expose-side" href={EXPOSES_HREF} dir={ar ? "rtl" : undefined} lang={ar ? "ar" : undefined}>
      <strong>
        <Icon name="file-pen" size={16} />
        {ar ? "هل لديك عرض تحضره؟" : "Un exposé à préparer ?"}
      </strong>
      <span>
        {ar ? (
          <>
            وثيقة عمل حول موضوعك، بصيغتي PDF وWord، في {o.pages} {o.pages % 100 >= 3 && o.pages % 100 <= 10 ? "صفحات" : "صفحة"} بثمن <bdi dir="ltr">{prix}</bdi>، تؤدى على
            دفعتين.
          </>
        ) : (
          `Un document de travail sur ton sujet, en PDF et Word : ${o.pages} pages à ${prix}, payées en deux fois.`
        )}
      </span>
      <em>
        {ar ? "التفاصيل" : "Voir comment ça marche"}
        <Icon name={ar ? "arrow-left" : "arrow-right"} size={15} />
      </em>
    </a>
  );
}
