"use client";

import { useEffect } from "react";
import { loadEzoic } from "./EzoicSlot";

// Liste des partenaires et cookies d'Ezoic, que leur script remplit dans
// <span id="ezoic-privacy-policy-embed"> (exigé par Ezoic sur la page de
// confidentialité). Rendu seulement quand la régie est "ezoic" ; charge les
// scripts Ezoic sur cette page, sans aucun emplacement publicitaire.
export default function EzoicPrivacy() {
  useEffect(() => {
    loadEzoic({ anchor: false });
  }, []);
  return <span id="ezoic-privacy-policy-embed" />;
}
