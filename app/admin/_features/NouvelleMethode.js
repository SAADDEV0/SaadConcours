"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Icon from "../_ui/Icon";
import { Empty, Hero, Seg, Stat, Tabs, useTab } from "../_ui/kit";
import { dateFr, matchQuery, num } from "../_lib/format";

// Où en est chaque cours et chaque cahier par rapport à la nouvelle méthode
// (décembre 2026). Lecture seule : les données viennent de
// lib/nouvelleMethode.json, écrit par scripts/nouvelle-methode.mjs.

const ETATS = {
  refait: { label: "Refait", tone: "green" },
  complete: { label: "Complété", tone: "green", title: "Cours récent gardé tel quel, avec des exercices et des QCM ajoutés" },
  nouveau: { label: "Nouveau", tone: "violet", title: "Écrit directement avec la nouvelle méthode" },
  ancien: { label: "Pas refait", tone: "amber" },
};

const FILTRES = [
  { value: "refaits", label: "Refaits", garde: (x) => x.etat === "refait" || x.etat === "complete" },
  { value: "nouveaux", label: "Nouveaux", garde: (x) => x.etat === "nouveau" },
  { value: "anciens", label: "Pas refaits", garde: (x) => x.etat === "ancien" },
  { value: "tous", label: "Tous", garde: () => true },
];

const compte = (list, filtre) => list.filter(FILTRES.find((f) => f.value === filtre).garde).length;
// Cahier à refaire dont le cours est déjà au point : les premiers à reprendre.
const estPret = (c) => c.etat === "ancien" && c.cours && c.cours.etat !== "ancien";

// Les plus récents d'abord ; sans date (pas refaits) : cahiers prêts, puis semestre.
function trier(a, b) {
  return (b.date || "").localeCompare(a.date || "") || Number(estPret(b)) - Number(estPret(a)) || (a.semestre || "S9").localeCompare(b.semestre || "S9") || a.nom.localeCompare(b.nom, "fr");
}

function Etat({ etat }) {
  const e = ETATS[etat];
  return (
    <span className={`ax-pill ${e.tone}`} title={e.title}>
      {e.label}
    </span>
  );
}

export default function NouvelleMethode({ cours, cahiers }) {
  const tabs = [
    { key: "cours", label: "Cours", icon: "notebook", count: cours.length },
    { key: "cahiers", label: "Cahiers", icon: "bag", count: cahiers.length },
  ];
  const [tab, setTab] = useTab(tabs);
  const [filtre, setFiltre] = useState("refaits");
  const [espace, setEspace] = useState("");
  const [q, setQ] = useState("");

  const list = tab === "cours" ? cours : cahiers;
  const espaces = useMemo(() => [...new Set(list.map((x) => x.espace))], [list]);
  const visibles = useMemo(() => {
    const garde = FILTRES.find((f) => f.value === filtre).garde;
    return list.filter((x) => garde(x) && (!espace || x.espace === espace) && matchQuery(`${x.nom} ${x.id} ${x.semestre} ${x.espace}`, q)).sort(trier);
  }, [list, filtre, espace, q]);

  function changerOnglet(key) {
    setEspace("");
    setTab(key);
  }

  return (
    <>
      <Hero eyebrow="Contenu · Suivi" title="Nouvelle méthode">
        Les cours et les cahiers refaits avec la nouvelle méthode, ceux écrits directement avec elle, et ceux qui restent à refaire.
      </Hero>

      <div className="ax-grid ax-section" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
        <Stat icon="notebook" label="Cours refaits" value={num(compte(cours, "refaits"))} foot={`+ ${num(compte(cours, "nouveaux"))} nouveaux`} />
        <Stat icon="clock" label="Cours pas refaits" value={num(compte(cours, "anciens"))} foot={`sur ${num(cours.length)} cours`} />
        <Stat icon="bag" label="Cahiers refaits" value={num(compte(cahiers, "refaits"))} foot={`+ ${num(compte(cahiers, "nouveaux"))} nouveaux`} />
        <Stat icon="clock" label="Cahiers pas refaits" value={num(compte(cahiers, "anciens"))} foot={`dont ${num(cahiers.filter(estPret).length)} avec un cours déjà refait`} />
      </div>

      <Tabs tabs={tabs} value={tab} onChange={changerOnglet} />

      <div className="ax-toolbar">
        <Seg ariaLabel="État" value={filtre} onChange={setFiltre} options={FILTRES.map((f) => ({ value: f.value, label: `${f.label} (${num(compte(list, f.value))})` }))} />
        <div className="ax-search">
          <Icon name="search" size="sm" />
          <input className="ax-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tab === "cours" ? "Rechercher un cours…" : "Rechercher un cahier…"} aria-label="Rechercher" />
        </div>
        <select className="ax-select" value={espace} onChange={(e) => setEspace(e.target.value)} aria-label="Espace">
          <option value="">Espace : tous</option>
          {espaces.map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>
        <span className="ax-count ax-right">{`${num(visibles.length)} résultat${visibles.length > 1 ? "s" : ""}`}</span>
      </div>

      {!visibles.length ? (
        <Empty icon="search" title="Aucun résultat">
          Change le filtre ou la recherche.
        </Empty>
      ) : (
        <div className="ax-table-wrap">
          <table className="ax-table">
            <thead>
              <tr>
                <th>{tab === "cours" ? "Cours" : "Cahier"}</th>
                <th>État</th>
                <th className="ax-hide-sm">{tab === "cours" ? "Contenu" : "Cours du module"}</th>
                <th className="w-actions">
                  <span className="ax-sr">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visibles.map((x) => (
                <tr key={x.id}>
                  <td style={{ maxWidth: 520 }}>
                    <a className="ax-cell-title" style={{ whiteSpace: "normal" }} href={x.href} target="_blank" rel="noreferrer">
                      <bdi>{x.nom}</bdi>
                    </a>
                    <span className="ax-cell-sub">
                      {[x.espace, x.semestre, x.pages && `${x.pages} pages`].filter(Boolean).join(" · ")}
                    </span>
                    {x.changements && (
                      <details className="ax-hint">
                        <summary style={{ cursor: "pointer" }}>Ce qui a changé</summary>
                        <ul dir="auto" style={{ margin: "4px 0 0", paddingInlineStart: 18 }}>
                          {x.changements.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </td>
                  <td>
                    <Etat etat={x.etat} />
                    {(x.date || x.corrige) && <span className="ax-cell-sub">{x.date ? dateFr(x.date) : `corrigé le ${dateFr(x.corrige)}`}</span>}
                  </td>
                  <td className="ax-hide-sm">{tab === "cours" ? <ContenuCours c={x} /> : <CoursDuCahier c={x} />}</td>
                  <td className="w-actions">
                    <span className="ax-row-actions">
                      <a className="ax-btn ghost icon sm" href={x.href} target="_blank" rel="noreferrer" aria-label="Voir sur le site" title="Voir sur le site">
                        <Icon name="external" size="sm" />
                      </a>
                      {x.edit && (
                        <Link className="ax-btn ghost icon sm" href={x.edit} aria-label="Modifier" title="Modifier">
                          <Icon name="edit" size="sm" />
                        </Link>
                      )}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {tab === "cours" && filtre !== "nouveaux" && (
        <p className="ax-hint ax-mt">Mots, exercices et QCM : valeurs du chapitre le plus faible. Objectif par chapitre : 1 500 mots (1 200 en maths, stats et informatique), 6 exercices, 12 QCM.</p>
      )}
    </>
  );
}

function ContenuCours({ c }) {
  if (c.chapitresOk !== undefined) {
    return (
      <>
        {c.chapitresOk}/{c.chapitres} chapitres au niveau
      </>
    );
  }
  return (
    <>
      {c.chapitres} chapitres
      <span className="ax-cell-sub">
        {num(c.mots)} mots · {c.exercices} exercices · {c.qcm} QCM
      </span>
    </>
  );
}

function CoursDuCahier({ c }) {
  if (!c.cours) return <span className="ax-muted">—</span>;
  return (
    <>
      <Etat etat={c.cours.etat} />
      {c.remarque && <span className="ax-cell-sub">{c.remarque}</span>}
    </>
  );
}
