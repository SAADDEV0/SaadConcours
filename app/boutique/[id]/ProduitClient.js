"use client";

import { useEffect, useRef, useState } from "react";
import ChromeInit from "../../_shared/ChromeInit";
import { queueTrackEvent } from "../../_shared/chrome";
import { Icon } from "../../_shared/icons";

// Même panneau WhatsApp / Facebook / Telegram / copier le lien que sur les
// concours et le blog : un étudiant partage la fiche du cahier à son groupe.
export function ShareButton({ titre, prix }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => setOpen(false));
  }

  useEffect(() => {
    if (!open) return;
    function onDocClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);

  const url = typeof window !== "undefined" ? window.location.href : "";
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`${titre}${prix ? ` · ${prix}` : ""} sur SaadConcours`);

  return (
    <div className="share-wrap" ref={wrapRef}>
      <button type="button" className="reset-btn share-btn" onClick={() => setOpen((o) => !o)}>
        <Icon name="share" size={18} />
        Partager
      </button>
      {open && (
        <div className="share-panel">
          <a className="share-opt" href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <Icon name="message" size={18} />
            WhatsApp
          </a>
          <a className="share-opt" href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <Icon name="users" size={18} />
            Facebook
          </a>
          <a className="share-opt" href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <Icon name="send" size={18} />
            Telegram
          </a>
          <button type="button" className="share-opt" onClick={copyLink}>
            <Icon name="link" size={18} />
            Copier le lien
          </button>
        </div>
      )}
    </div>
  );
}

// Quelques pages du cahier en images filigranées (lib/boutiqueApercus.json,
// scripts/apercu-cahiers.py). Chaque vignette est un lien vers la grande image :
// sans JavaScript, elle s'ouvre seule ; avec, une visionneuse page par page.
export function ApercuGalerie({ pages, ar, titre }) {
  const [ouverte, setOuverte] = useState(-1);
  const dlgRef = useRef(null);
  const n = pages.length;

  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return;
    if (ouverte >= 0 && !dlg.open) dlg.showModal();
    if (ouverte < 0 && dlg.open) dlg.close();
  }, [ouverte]);

  useEffect(() => {
    if (ouverte < 0) return;
    // Précharge la page suivante pour que « Suivante » soit immédiat.
    const suivante = pages[(ouverte + 1) % n];
    if (suivante) new window.Image().src = suivante.image;
    const onKey = (e) => {
      if (e.key === "ArrowRight") setOuverte((i) => (ar ? (i - 1 + n) % n : (i + 1) % n));
      if (e.key === "ArrowLeft") setOuverte((i) => (ar ? (i + 1) % n : (i - 1 + n) % n));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [ouverte, n, ar, pages]);

  const ouvrir = (i) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setOuverte(i);
  };
  const p = ouverte >= 0 ? pages[ouverte] : null;
  const txt = ar
    ? { page: "صفحة", prec: "السابقة", suiv: "التالية", fermer: "إغلاق", sur: "من" }
    : { page: "Page", prec: "Précédente", suiv: "Suivante", fermer: "Fermer", sur: "sur" };

  return (
    <>
      <ul className="shop-apercu">
        {pages.map((pg, i) => (
          <li key={pg.image}>
            <a href={pg.image} onClick={ouvrir(i)} aria-label={`${pg.legende} (${txt.page} ${pg.page})`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pg.mini} alt={`${titre} : ${pg.legende}`} loading="lazy" decoding="async" width="400" height="566" />
              <span className="shop-apercu-zoom" aria-hidden="true">
                <Icon name="eye" size={16} />
              </span>
            </a>
            <span className="shop-apercu-leg">
              <strong>{pg.legende}</strong>
              <span>
                {txt.page} {pg.page}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <dialog
        ref={dlgRef}
        className="shop-apercu-dlg"
        onClose={() => setOuverte(-1)}
        onClick={(e) => e.target === e.currentTarget && setOuverte(-1)}
        dir={ar ? "rtl" : undefined}
        lang={ar ? "ar" : undefined}
      >
        {p && (
          <div className="shop-apercu-box">
            <div className="shop-apercu-bar">
              <span>
                <strong>{p.legende}</strong> · {txt.page} {p.page} · {ouverte + 1} {txt.sur} {n}
              </span>
              <button type="button" className="reset-btn shop-apercu-x" onClick={() => setOuverte(-1)} aria-label={txt.fermer}>
                <Icon name="x" size={20} />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={`${titre} : ${p.legende}`} width="1000" height="1414" />
            <div className="shop-apercu-nav">
              <button type="button" className="sp-btn" onClick={() => setOuverte((ouverte - 1 + n) % n)}>
                {txt.prec}
              </button>
              <button type="button" className="sp-btn" onClick={() => setOuverte((ouverte + 1) % n)}>
                {txt.suiv}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

// Compte une vue de la fiche (une fois par session) et chaque clic sur
// « Commander » : c'est ce qui permet de voir dans l'admin quels cahiers
// attirent et lesquels donnent lieu à une demande sur WhatsApp.
export default function ProduitClient({ id }) {
  useEffect(() => {
    try {
      const key = "sc_shop:" + id;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        queueTrackEvent({ t: "shop", id, type: "view" });
      }
    } catch {
      queueTrackEvent({ t: "shop", id, type: "view" });
    }
    const onClick = (e) => {
      const a = e.target.closest?.("[data-shop-buy]");
      if (a) queueTrackEvent({ t: "shop", id, type: "click" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [id]);
  return <ChromeInit />;
}
