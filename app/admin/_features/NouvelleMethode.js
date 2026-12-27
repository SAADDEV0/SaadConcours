"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Icon from "../_ui/Icon";
import { Empty, ErrorState, Hero, Seg, Skeleton, Stat, Tabs, useTab } from "../_ui/kit";
import { api } from "../_lib/api";
import { dateFr, matchQuery, num } from "../_lib/format";

// Où en est chaque cours et chaque cahier par rapport à la nouvelle méthode
// (décembre 2026). Lecture seule : les données viennent de
// lib/nouvelleMethode.json, écrit par scripts/nouvelle-methode.mjs. Les deux
// listes de priorités (« Cours à refaire », « Cahiers à faire ») sont classées
// avec les vues des 30 derniers jours, lues en direct.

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

// Cahiers à faire : les cours de licence. La 2ème Bac et la Prépa n'ont pas de
// cahier dans la boutique.
const AVEC_CAHIER = ["Économie-Gestion", "Droit FR", "Droit AR"];

export default function NouvelleMethode({ cours, cahiers }) {
  const { aRefaire, aFaire } = useMemo(() => {
    const couverts = new Set(cahiers.map((c) => c.cours?.id).filter(Boolean));
    const avecCahier = cours.map((c) => ({ ...c, cahier: couverts.has(c.id) }));
    return {
      aRefaire: avecCahier.filter((c) => c.etat === "ancien"),
      aFaire: avecCahier.filter((c) => !c.cahier && AVEC_CAHIER.includes(c.espace)),
    };
  }, [cours, cahiers]);
  const tabs = [
    { key: "cours", label: "Cours", icon: "notebook", count: cours.length },
    { key: "cahiers", label: "Cahiers", icon: "bag", count: cahiers.length },
    { key: "cours-a-refaire", label: "Cours à refaire", icon: "refresh", count: aRefaire.length },
    { key: "cahiers-a-faire", label: "Cahiers à faire", icon: "plus", count: aFaire.length },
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

      {tab === "cours-a-refaire" || tab === "cahiers-a-faire" ? (
        <Priorites key={tab} type={tab} list={tab === "cours-a-refaire" ? aRefaire : aFaire} />
      ) : (
        <Suivi {...{ tab, list, espaces, visibles, filtre, setFiltre, espace, setEspace, q, setQ }} />
      )}
    </>
  );
}

function Suivi({ tab, list, espaces, visibles, filtre, setFiltre, espace, setEspace, q, setQ }) {
  return (
    <>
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

// Choix proposés au-dessus de chaque liste de priorités.
const CHOIX = {
  "cours-a-refaire": [
    { value: "tous", label: "Tous", garde: () => true },
    { value: "avec", label: "Cahier existant", garde: (c) => c.cahier },
    { value: "sans", label: "Sans cahier", garde: (c) => !c.cahier },
  ],
  "cahiers-a-faire": [
    { value: "tous", label: "Tous", garde: () => true },
    { value: "prets", label: "Cours au point", garde: (c) => c.etat !== "ancien" },
    { value: "attente", label: "Cours à refaire d'abord", garde: (c) => c.etat === "ancien" },
  ],
};

// Liste classée du cours le plus vu au moins vu (cours + chapitres, 30 jours).
// Le rang est celui de la liste entière : un filtre ne le change pas.
function Priorites({ type, list }) {
  const [vues, setVues] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [choix, setChoix] = useState("tous");
  const [espace, setEspace] = useState("");
  const [q, setQ] = useState("");

  const charger = useCallback(() => {
    api("/api/admin/metrics?scope=courses&preset=30d")
      .then((d) => {
        setVues(d.views);
        setErreur(null);
      })
      .catch((err) => setErreur(err.message));
  }, []);
  useEffect(charger, [charger]);

  const classes = useMemo(
    () =>
      list
        .map((c) => ({ ...c, vues: vues?.[c.href] || 0 }))
        .sort((a, b) => b.vues - a.vues || (a.semestre || "S9").localeCompare(b.semestre || "S9") || a.nom.localeCompare(b.nom, "fr"))
        .map((c, i) => ({ ...c, rang: i + 1 })),
    [list, vues]
  );
  if (erreur) return <ErrorState error={erreur} onRetry={charger} />;
  if (!vues) return <Skeleton rows={8} />;

  const options = CHOIX[type];
  const garde = options.find((o) => o.value === choix).garde;
  const visibles = classes.filter((c) => garde(c) && (!espace || c.espace === espace) && matchQuery(`${c.nom} ${c.id} ${c.semestre} ${c.espace}`, q));
  const refaire = type === "cours-a-refaire";

  return (
    <>
      <div className="ax-toolbar">
        <Seg ariaLabel="Filtre" value={choix} onChange={setChoix} options={options.map((o) => ({ value: o.value, label: `${o.label} (${num(list.filter(o.garde).length)})` }))} />
        <div className="ax-search">
          <Icon name="search" size="sm" />
          <input className="ax-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un cours…" aria-label="Rechercher" />
        </div>
        <select className="ax-select" value={espace} onChange={(e) => setEspace(e.target.value)} aria-label="Espace">
          <option value="">Espace : tous</option>
          {[...new Set(list.map((c) => c.espace))].map((e) => (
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
                <th>Rang</th>
                <th>Cours</th>
                <th>Vues (30 j)</th>
                <th>{refaire ? "Cahier" : "État du cours"}</th>
                {refaire && <th className="ax-hide-sm">Contenu</th>}
              </tr>
            </thead>
            <tbody>
              {visibles.map((c) => (
                <tr key={c.id}>
                  <td className="ax-num">{c.rang}</td>
                  <td style={{ maxWidth: 520 }}>
                    <a className="ax-cell-title" style={{ whiteSpace: "normal" }} href={c.href} target="_blank" rel="noreferrer">
                      <bdi>{c.nom}</bdi>
                    </a>
                    <span className="ax-cell-sub">{[c.espace, c.semestre].filter(Boolean).join(" · ")}</span>
                  </td>
                  <td className="ax-num">{num(c.vues)}</td>
                  <td>
                    {refaire ? (
                      <span className={`ax-pill ${c.cahier ? "green" : "amber"}`}>{c.cahier ? "Existe" : "À faire"}</span>
                    ) : (
                      <span className={`ax-pill ${c.etat === "ancien" ? "amber" : "green"}`}>{c.etat === "ancien" ? "À refaire d'abord" : "Au point"}</span>
                    )}
                  </td>
                  {refaire && (
                    <td className="ax-hide-sm">
                      <ContenuCours c={c} />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="ax-hint ax-mt">
        Classement en direct : vues du cours et de tous ses chapitres sur les 30 derniers jours.
        {refaire ? " Mots, exercices et QCM : valeurs du chapitre le plus faible." : " Cours de licence sans cahier dans la boutique (ni 2ème Bac, ni Prépa)."}
      </p>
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
