"use client";

// Vitesse réelle des visiteurs (LCP, INP, CLS) envoyée à GA4, une fois par
// métrique et par page vue. Sert de référence avant toute régie publicitaire
// (PLAN_EZOIC.md §5–§6) : Search Console n'a pas assez de trafic pour publier
// des Core Web Vitals pour ce site.
//
// Utilise le crochet intégré de Next.js (même bibliothèque web-vitals, déjà
// dans le bundle de Next) : aucune dépendance en plus, rien ne bloque le rendu.
// Ne fait rien si GA4 n'est pas chargé (window.gtag absent).
//
// Dans GA4 : événements « LCP », « INP », « CLS » ; `value` = ms (CLS × 1000),
// `metric_rating` = good / needs-improvement / poor.

import { useReportWebVitals } from "next/web-vitals";

const SUIVIES = new Set(["LCP", "INP", "CLS"]);

export default function WebVitals() {
  useReportWebVitals((metric) => {
    if (!SUIVIES.has(metric.name) || typeof window.gtag !== "function") return;
    window.gtag("event", metric.name, {
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      metric_id: metric.id,
      metric_value: metric.value,
      metric_delta: metric.delta,
      metric_rating: metric.rating,
      non_interaction: true,
    });
  });
  return null;
}
