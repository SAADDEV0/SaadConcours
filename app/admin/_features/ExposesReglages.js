"use client";

import Icon from "../_ui/Icon";
import { ErrorState, Field, SectionTitle, Skeleton, Switch } from "../_ui/kit";
import { useToast } from "../_ui/feedback";
import { useSettingsForm } from "../_lib/settings";
import { EXPOSE_SETTING_KEYS, offreExposes } from "@/lib/exposes";

// Exposés sur commande (/boutique/exposes) : prix et pages de base affichés sur
// le site. Le prix de chaque commande se règle dans l'app EnvoiPdf.
export default function ExposesReglages() {
  const s = useSettingsForm(EXPOSE_SETTING_KEYS);
  const toast = useToast();
  if (s.error) return <ErrorState error={s.error} onRetry={s.reload} />;
  if (!s.form) return <Skeleton rows={2} />;
  const o = offreExposes(s.form);
  const nombre = (k) => (e) => s.set(k, e.target.value === "" ? null : Number(e.target.value));
  return (
    <section className="ax-card" style={{ marginTop: 16 }}>
      <SectionTitle>Exposés sur commande</SectionTitle>
      <p className="ax-sub">
        Prix de base affiché sur /boutique/exposes. Le client paie en deux fois : {o.prix1} DH pour {o.pages1} pages, puis {o.prix2} DH pour {o.pages2} pages.
      </p>
      <div className="ax-grid c2">
        <Field label="Prix total (DH)" htmlFor="exposePrix">
          <input id="exposePrix" className="ax-input" type="number" min="1" value={s.form.exposePrix ?? ""} onChange={nombre("exposePrix")} />
        </Field>
        <Field label="Nombre de pages" htmlFor="exposePages">
          <input id="exposePages" className="ax-input" type="number" min="2" value={s.form.exposePages ?? ""} onChange={nombre("exposePages")} />
        </Field>
      </div>
      <Switch checked={s.form.exposesActif !== false} onChange={(v) => s.set("exposesActif", v)} label="Service ouvert sur le site" />
      <button
        type="button"
        className="ax-btn primary"
        style={{ marginTop: 12 }}
        disabled={!s.dirty || s.saving}
        onClick={async () => {
          try {
            await s.save("Exposés sur commande");
            toast.success("Exposés enregistrés", "Visible sur le site après le prochain déploiement.");
          } catch (err) {
            toast.error("Échec", err.message);
          }
        }}
      >
        <Icon name="save" /> Enregistrer
      </button>
    </section>
  );
}
