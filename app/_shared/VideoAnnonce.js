"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  annonceDejaTraitee,
  EVT_VIDEO_VUE,
  LECTEUR_VIDEO,
  LIEN_ABONNEMENT,
  marquerVideoFermee,
  marquerVideoVue,
  VIDEO_ANNONCE as V,
} from "../../lib/videoAnnonce";

// Annonce de la dernière vidéo YouTube, en bas à gauche de toutes les pages
// publiques (demande de Saad, 2026-12-24). Le bouton WhatsApp reste à droite.
// - une carte qui ne bloque rien : grande sur l'accueil et sur la première page
//   de la visite, petite vignette sur les autres pages et dès que l'élève
//   descend, pour ne couvrir ni le cours ni la barre de recherche ;
// - fermée d'un clic, ou vidéo regardée : elle ne revient plus pour cette vidéo ;
// - rien de YouTube n'est chargé avant le clic (ni script ni cookie), la
//   miniature est servie par le site ;
// - rendue dans le navigateur, en position fixe : absente du HTML indexé,
//   aucun décalage de mise en page.
const CLE_VISITE = "sc_video_montree";
const DELAI_MS = 2500;
const REPLI_PX = 260;

// Une première page de visite, déjà passée ou non (mémoire de l'onglet).
function visiteCommencee() {
  try {
    return Boolean(sessionStorage.getItem(CLE_VISITE));
  } catch {
    return false;
  }
}
function commencerVisite() {
  try {
    sessionStorage.setItem(CLE_VISITE, "1");
  } catch {
    // Stockage indisponible : la grande carte reviendra à la page suivante.
  }
}

const Lecture = () => (
  <span className="vid-play" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5.6v12.8c0 .8.9 1.3 1.5.8l9.6-6.4c.6-.4.6-1.2 0-1.6L9.5 4.8C8.9 4.3 8 4.8 8 5.6Z" />
    </svg>
  </span>
);

export default function VideoAnnonce() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [replie, setReplie] = useState(false);
  const [grande, setGrande] = useState(false);
  const [lecture, setLecture] = useState(false);
  const dialogue = useRef(null);
  const cache = !V.actif || !pathname || pathname.startsWith("/admin");

  useEffect(() => {
    if (cache || annonceDejaTraitee()) return;
    // Première page de la visite : on laisse lire avant d'annoncer. Ensuite la
    // carte est déjà connue, elle est là tout de suite.
    const dejaMontree = visiteCommencee();
    const t = setTimeout(() => {
      commencerVisite();
      setGrande(!dejaMontree);
      setReplie(window.scrollY > REPLI_PX);
      setVisible(true);
    }, dejaMontree ? 0 : DELAI_MS);
    return () => clearTimeout(t);
  }, [cache]);

  useEffect(() => {
    if (!visible) return;
    const surDefilement = () => setReplie(window.scrollY > REPLI_PX);
    // Vidéo regardée ailleurs (fenêtre du PDF) : la carte n'a plus de raison d'être.
    const surVue = () => setVisible(false);
    window.addEventListener("scroll", surDefilement, { passive: true });
    window.addEventListener(EVT_VIDEO_VUE, surVue);
    return () => {
      window.removeEventListener("scroll", surDefilement);
      window.removeEventListener(EVT_VIDEO_VUE, surVue);
    };
  }, [visible]);

  useEffect(() => {
    if (lecture && !dialogue.current?.open) dialogue.current?.showModal();
  }, [lecture]);

  const fermer = () => {
    marquerVideoFermee();
    setVisible(false);
  };

  if (cache || !visible) return null;

  return (
    <>
      <aside className={`vid-annonce${replie || !(grande || pathname === "/") ? " is-replie" : ""}`} aria-label="Nouvelle vidéo SaadConcours">
        <button type="button" className="vid-image" onClick={() => setLecture(true)} aria-label={`Regarder la vidéo (${V.duree})`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={V.image} width="560" height="315" alt="" />
          <Lecture />
          <span className="vid-duree" aria-hidden="true">{V.duree}</span>
        </button>
        <div className="vid-texte">
          <span className="vid-etiquette">{V.etiquette}</span>
          <strong>{V.accroche}</strong>
          <div className="vid-actions">
            <button type="button" className="vid-voir" onClick={() => setLecture(true)}>Regarder</button>
            <a className="vid-abo" href={LIEN_ABONNEMENT} target="_blank" rel="noopener">S&apos;abonner</a>
          </div>
        </div>
        <button type="button" className="vid-fermer" aria-label="Fermer l'annonce" onClick={fermer}>×</button>
      </aside>

      {lecture && (
        <dialog
          ref={dialogue}
          className="vid-dialogue"
          aria-label="Vidéo SaadConcours"
          onClose={() => {
            setLecture(false);
            marquerVideoVue();
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
        >
          <div className="vid-boite">
            <div className="vid-cadre">
              <iframe
                src={LECTEUR_VIDEO}
                title={V.titre}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="vid-pied">
              <a className="vid-abo-plein" href={LIEN_ABONNEMENT} target="_blank" rel="noopener">S&apos;abonner à la chaîne</a>
              <button type="button" className="vid-quitter" onClick={() => dialogue.current?.close()}>Fermer</button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
