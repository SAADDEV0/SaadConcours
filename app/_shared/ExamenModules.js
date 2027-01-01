// Modules d'un examen blanc (/cours, /droit, /prepa/<option>), sous le guide :
// la liste complète dans le HTML, avec le lien vers chaque cours. L'outil
// (ExamenClient) n'affiche qu'un semestre à la fois. Rendu au build.
export default function ExamenModules({ modules }) {
  const groupes = new Map();
  for (const m of modules) groupes.set(m.semestre || "", [...(groupes.get(m.semestre || "") || []), m]);
  return (
    <section className="guide-hub exb-liste" aria-labelledby="exb-liste-titre">
      <h2 id="exb-liste-titre">Les modules de l&apos;examen blanc</h2>
      <p>Pour revoir un cours avant de lancer un tirage. Le chiffre donne le nombre de QCM et d&apos;exercices corrigés du module.</p>
      {[...groupes].map(([semestre, liste]) => (
        <div key={semestre || "tous"}>
          {semestre && <h3>Semestre {semestre.slice(1)}</h3>}
          <ul>
            {liste.map((m) => (
              <li key={m.slug}>
                <a href={m.href} dir="auto">
                  {m.label}
                </a>
                <span>
                  {m.qcm} QCM, {m.ex} {m.ex > 1 ? "exercices" : "exercice"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
