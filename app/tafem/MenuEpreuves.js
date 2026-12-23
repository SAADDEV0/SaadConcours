"use client";

import { useEffect, useState } from "react";

// Menu des 4 épreuves d'un sujet, collé sous l'en-tête : il dit où l'on est dans
// les 100 questions et mène à chaque épreuve. Simples liens sans JavaScript.
export default function MenuEpreuves({ epreuves }) {
  const [actif, setActif] = useState("");
  const slugs = epreuves.map((e) => e.slug).join(" ");

  useEffect(() => {
    const vues = new Set();
    // Une bande étroite sous le menu : l'épreuve qui la traverse est celle qu'on lit.
    const io = new IntersectionObserver(
      (entrees) => {
        for (const x of entrees) vues[x.isIntersecting ? "add" : "delete"](x.target.id);
        setActif(slugs.split(" ").find((s) => vues.has(s)) || "");
      },
      { rootMargin: "-160px 0px -65% 0px" },
    );
    for (const s of slugs.split(" ")) {
      const el = document.getElementById(s);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [slugs]);

  return (
    <nav className="tf-menu" aria-label="Épreuves du sujet">
      {epreuves.map((e) => (
        <a key={e.slug} href={`#${e.slug}`} className={`tf-menu-ep esp-c-${e.c}${actif === e.slug ? " on" : ""}`} aria-current={actif === e.slug ? "true" : undefined}>
          <strong>{e.court}</strong>
          <span>{e.plage || "absente"}</span>
        </a>
      ))}
    </nav>
  );
}
