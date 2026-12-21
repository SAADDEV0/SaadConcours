import { marked } from "marked";
import { getAllFaq } from "@/lib/store";
import { renderMarkdownWithMath } from "./mathMarkdown";

// « Questions fréquentes » sous un chapitre (Licence, Droit, Bac, Prépa).
// Les questions viennent de public/data/faq.json (recette K6) : des questions
// d'élèves rédigées pour le chapitre, et les meilleures questions posées en
// commentaire, ajoutées depuis /admin/commentaires. Rendu au build, dans la
// page statique : aucun appel au Worker.
// Pas de balisage FAQPage (BANQUE_PROMPTS §1.7) : une section visible normale.

const TEXTES = {
  fr: { titre: "Questions fréquentes", invite: "Une autre question sur ce chapitre ?", lien: "Pose-la en commentaire" },
  ar: { titre: "أسئلة شائعة", invite: "عندك سؤال آخر حول هذا الفصل؟", lien: "اطرحه في التعليقات" },
};

export default async function FaqChapitre({ path, lang = "fr" }) {
  const toutes = await getAllFaq();
  const items = (Array.isArray(toutes) ? toutes : []).filter((x) => x && x.path === path && x.q && x.a);
  if (!items.length) return null;
  const ar = lang === "ar";
  const t = TEXTES[ar ? "ar" : "fr"];
  return (
    <section className="faq-ch" id="questions-frequentes" dir={ar ? "rtl" : undefined} lang={ar ? "ar" : undefined} aria-labelledby="faq-ch-titre">
      <h2 className="faq-ch-titre" id="faq-ch-titre">
        {t.titre}
      </h2>
      <div className="faq-ch-list">
        {items.map((x) => (
          <div className="faq-ch-item" key={x.id}>
            <h3 className="faq-ch-q">{x.q}</h3>
            <div className="faq-ch-a cours-content bac-md" dangerouslySetInnerHTML={{ __html: renderMarkdownWithMath(marked, x.a) }} />
          </div>
        ))}
      </div>
      <p className="faq-ch-invite">
        {t.invite} <a href="#commentaires">{t.lien}</a>
      </p>
    </section>
  );
}
