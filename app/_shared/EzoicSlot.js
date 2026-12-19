"use client";

import { useEffect, useState } from "react";

// Emplacement Ezoic (intégration JavaScript « standalone », PLAN_EZOIC.md §4).
// Rendu par AdSlot quand la régie est "ezoic" et que la page est dans le
// pilote (adPlacements.js › ezoicConfig). Même boîte `.ad-slot` qu'AdSense :
// la hauteur est réservée (CLS 0) et Ezoic ne peut servir que des tailles qui
// y tiennent (EZOIC_SIZES) ; la boîte se replie si rien n'est servi.
//
// Les scripts Ezoic (consentement Gatekeeper puis sa.min.js) ne sont chargés
// QUE sur les pages qui ont un emplacement Ezoic, après l'hydratation, jamais
// dans le <head> du site : aucune page sans pub ne paie leur poids, et rien ne
// bloque le premier rendu. Vignettes, interstitiels, vidéo et rails latéraux
// sont coupés ici en plus du tableau de bord Ezoic.

const SCRIPTS = [
  "https://cmp.gatekeeperconsent.com/min.js",
  "https://the.gatekeeperconsent.com/cmp.min.js",
  "https://www.ezojs.com/ezoic/sa.min.js",
  "https://ezoicanalytics.com/analytics.js",
];

let started = false;
let pending = [];
let flushTimer = null;
let anchorAllowed = true;

function ez() {
  window.ezstandalone = window.ezstandalone || {};
  window.ezstandalone.cmd = window.ezstandalone.cmd || [];
  return window.ezstandalone;
}

function addScript(i) {
  if (i >= SCRIPTS.length) return;
  const s = document.createElement("script");
  s.src = SCRIPTS[i];
  s.async = true;
  s.setAttribute("data-cfasync", "false");
  // Consentement d'abord, puis sa.min.js : chacun attend le précédent.
  s.onload = s.onerror = () => addScript(i + 1);
  document.head.appendChild(s);
}

// Charge Ezoic une seule fois par page. `anchor` = bannière collante du bas
// autorisée (réglable dans la console ; les appareils se choisissent chez Ezoic).
export function loadEzoic({ anchor = true } = {}) {
  if (typeof window === "undefined") return;
  if (!anchor) anchorAllowed = false;
  if (started) return;
  started = true;
  const e = ez();
  e.cmd.push(() => {
    window.ezstandalone.config({
      disableInterstitial: true,
      disableVideo: true,
      disableLeftSideRail: true,
      disableRightSideRail: true,
      disableSidebarFloating: true,
      anchorAdExpansion: false,
    });
  });
  addScript(0);
}

// Regroupe les emplacements d'une même page en un seul showAds().
function queueShow(slot) {
  pending.push(slot);
  if (flushTimer) return;
  flushTimer = setTimeout(() => {
    const slots = pending;
    pending = [];
    flushTimer = null;
    ez().cmd.push(() => {
      if (!anchorAllowed) window.ezstandalone.setEzoicAnchorAd(false);
      window.ezstandalone.showAds(slots);
    });
  }, 0);
}

function detailMatches(detail, id) {
  if (!detail) return false;
  return [detail.id, detail.placeholderId, detail.divId, detail.placeholder]
    .filter((v) => v != null)
    .some((v) => String(v) === String(id) || String(v).endsWith(`-${id}`));
}

export default function EzoicSlot({ ad, className = "" }) {
  const [unfilled, setUnfilled] = useState(false);
  const id = ad.placeholder;

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 860px)").matches;
    loadEzoic({ anchor: ad.anchor });
    queueShow({ id, required: false, sizes: mobile ? ad.sizes.mobile : ad.sizes.desktop });
    const onComplete = (ev) => {
      if (detailMatches(ev.detail, id) && ev.detail.filled === false) setUnfilled(true);
    };
    window.addEventListener("ezSlotComplete", onComplete);
    return () => {
      window.removeEventListener("ezSlotComplete", onComplete);
      // Navigation côté client : l'annonce de cette page ne doit pas rester.
      ez().cmd.push(() => window.ezstandalone.destroyPlaceholders(id));
    };
  }, [id, ad.anchor, ad.sizes]);

  return (
    <aside
      className={`ad-slot ad-slot-${ad.format} ad-slot-ezoic${className ? ` ${className}` : ""}`}
      aria-label="Publicité"
      data-ad-placement={ad.key}
      data-ad-status={unfilled ? "unfilled" : undefined}
      style={{ "--ad-reserve-m": `${ad.reserve.mobile}px`, "--ad-reserve-d": `${ad.reserve.desktop}px` }}
    >
      <span className="ad-slot-label">Publicité</span>
      <div id={`ezoic-pub-ad-placeholder-${id}`} />
    </aside>
  );
}
