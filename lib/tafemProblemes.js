// Problèmes à nombres variables pour le générateur du TAFEM : chaque modèle
// reçoit un tirage à graine et rend un énoncé, quatre propositions, la bonne
// réponse calculée et l'explication avec ces mêmes nombres. Les modèles reprennent
// les types des vrais sujets (lib/tafem.js), jamais leurs énoncés. Les nombres sont
// choisis pour que tout tombe juste de tête : ni calculatrice ni brouillon au TAFEM.

const entre = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const parmi = (r, liste) => liste[Math.floor(r() * liste.length)];
const deux = (r, liste) => {
  const a = parmi(r, liste);
  let b = a;
  while (b === a) b = parmi(r, liste);
  return [a, b];
};
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const ppcm = (a, b) => (a / pgcd(a, b)) * b;
// Espace insécable fine entre les milliers, virgule décimale.
export const nb = (x) => {
  const [e, d] = String(Math.round(x * 100) / 100).split(".");
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + (d ? `,${d}` : "");
};
const heure = (min) => `${Math.floor(min / 60)} h${min % 60 ? ` ${String(min % 60).padStart(2, "0")}` : ""}`;
const PRENOMS = ["Salma", "Yassine", "Hajar", "Omar", "Imane", "Mehdi", "Nour", "Anas", "Kenza", "Ilyas"];

// Quatre propositions rangées par ordre croissant : la bonne, les pièges utiles
// (erreurs classiques), puis des valeurs voisines si les pièges se confondent.
function choix(bonne, pieges, pas, ecrire) {
  const vals = [bonne];
  const ajouter = (v) => {
    if (vals.length < 4 && v > 0 && Number.isFinite(v) && !vals.some((x) => ecrire(x) === ecrire(v))) vals.push(v);
  };
  pieges.forEach(ajouter);
  for (let k = 1; vals.length < 4; k++) {
    ajouter(bonne + k * pas);
    ajouter(bonne - k * pas);
  }
  vals.sort((a, b) => a - b);
  return { options: vals.map(ecrire), bonne: vals.indexOf(bonne) };
}

export const MODELES = [
  // ── Ensembles
  {
    id: "ens-aucun", type: "ensembles",
    faire(r) {
      const commun = entre(r, 4, 9), a = commun + entre(r, 5, 12), b = commun + entre(r, 4, 11), aucun = entre(r, 3, 11);
      const total = a + b - commun + aucun;
      const [x, y] = deux(r, ["le basket", "la natation", "le tennis", "le judo", "la course"]);
      return {
        d: { a, b, commun, total },
        enonce: `Dans un groupe de ${total} élèves, ${a} pratiquent ${x}, ${b} pratiquent ${y} et ${commun} pratiquent les deux. Combien d'élèves ne pratiquent aucun de ces deux sports ?`,
        ...choix(aucun, [aucun + commun, a + b - commun, total - a], 1, nb),
        explication: `Au moins un sport : ${a} + ${b} − ${commun} = ${a + b - commun}. Aucun : ${total} − ${a + b - commun} = ${aucun}.`,
      };
    },
  },
  {
    id: "ens-un-seul", type: "ensembles",
    faire(r) {
      const commun = entre(r, 5, 15), a = commun + entre(r, 6, 20), b = commun + entre(r, 6, 20);
      const seul = a + b - 2 * commun;
      return {
        d: { a, b, commun },
        enonce: `Dans une entreprise, ${a} salariés parlent anglais, ${b} parlent espagnol et ${commun} parlent les deux langues. Combien de salariés parlent une seule de ces deux langues ?`,
        ...choix(seul, [a + b - commun, a + b, a - commun], 2, nb),
        explication: `Anglais seul : ${a} − ${commun} = ${a - commun}. Espagnol seul : ${b} − ${commun} = ${b - commun}. Total : ${seul}. Le piège est de retirer la partie commune une seule fois.`,
      };
    },
  },
  {
    id: "ens-minimum", type: "ensembles",
    faire(r) {
      const a = 5 * entre(r, 12, 18), b = 5 * entre(r, 11, 18), mini = a + b - 100;
      return {
        d: { a, b },
        enonce: `Sur 100 candidats, ${a} ont réussi l'épreuve de français et ${b} l'épreuve de calcul. Quel est le nombre minimum de candidats qui ont réussi les deux épreuves ?`,
        ...choix(mini, [Math.min(a, b), Math.abs(a - b), 100 - Math.min(a, b)], 5, nb),
        explication: `Minimum de la partie commune : ${a} + ${b} − 100 = ${mini}. Les ${100 - a} et ${100 - b} échecs concernent au plus ${200 - a - b} personnes différentes.`,
      };
    },
  },
  {
    id: "ens-tableau", type: "ensembles",
    faire(r) {
      const gb = entre(r, 5, 12), gt = entre(r, 4, 11), fb = entre(r, 4, 12), ft = entre(r, 3, 10);
      const total = gb + gt + fb + ft;
      return {
        d: { total, garcons: gb + gt, boursiers: gb + fb, fb },
        enonce: `Une classe de ${total} élèves compte ${gb + gt} garçons. ${gb + fb} élèves sont boursiers, dont ${fb} filles. Combien de garçons ne sont pas boursiers ?`,
        ...choix(gt, [gb, ft, total - gb - fb], 1, nb),
        explication: `Garçons boursiers : ${gb + fb} − ${fb} = ${gb}. Garçons non boursiers : ${gb + gt} − ${gb} = ${gt}. Un tableau à deux lignes et deux colonnes évite l'erreur.`,
      };
    },
  },
  // ── Pourcentages
  {
    id: "pct-successifs", type: "pourcentages",
    faire(r) {
      const h = parmi(r, [10, 20, 25, 30, 40, 50]), b = parmi(r, [10, 20, 30, 40]);
      const fin = ((100 + h) * (100 - b)) / 100;
      return {
        d: { h, b },
        enonce: `Le prix d'un article augmente de ${h} %, puis baisse de ${b} %. Quel pourcentage du prix de départ représente le prix final ?`,
        ...choix(fin, [100 + h - b, 100 - h + b, 100], 2, (x) => `${nb(x)} %`),
        explication: `Coefficients : ${nb(1 + h / 100)} × ${nb(1 - b / 100)} = ${String(fin / 100).replace(".", ",")}, soit ${nb(fin)} %. Additionner ${h} − ${b} donne une réponse fausse.`,
      };
    },
  },
  {
    id: "pct-depart", type: "pourcentages",
    faire(r) {
      const p = parmi(r, [10, 20, 25, 30, 40]), prix = 100 * entre(r, 2, 12);
      const solde = (prix * (100 - p)) / 100;
      return {
        d: { p, solde },
        enonce: `Après une remise de ${p} %, une veste coûte ${nb(solde)} DH. Quel était son prix avant la remise ?`,
        ...choix(prix, [Math.round((solde * (100 + p)) / 100), solde + p, prix + 100], 50, (x) => `${nb(x)} DH`),
        explication: `${nb(solde)} DH représentent ${100 - p} % du prix. On divise : ${nb(solde)} ÷ ${nb(1 - p / 100)} = ${nb(prix)} DH. Ajouter ${p} % au prix soldé ne redonne pas le prix de départ.`,
      };
    },
  },
  {
    id: "pct-reste", type: "pourcentages",
    faire(r) {
      const a = parmi(r, [20, 30, 40, 50, 60]), b = parmi(r, [10, 20, 30, 40, 50]);
      const rep = ((100 - a) * b) / 100, n = parmi(r, PRENOMS);
      return {
        d: { a, b },
        enonce: `${n} consacre ${a} % de son budget au loyer, puis ${b} % du reste aux transports. Quel pourcentage de son budget total les transports représentent-ils ?`,
        ...choix(rep, [b, (a * b) / 100, 100 - a - b], 3, (x) => `${nb(x)} %`),
        explication: `Après le loyer, il reste ${100 - a} %. Transports : ${b} % de ${100 - a} % = ${nb(rep)} %. Les ${b} % ne portent pas sur le budget entier.`,
      };
    },
  },
  {
    id: "pct-interet", type: "pourcentages",
    faire(r) {
      const taux = entre(r, 2, 6), jours = parmi(r, [30, 45, 60, 90, 120]), capital = 12000 * entre(r, 1, 6);
      const interet = (capital * taux * jours) / 36000;
      return {
        d: { capital, jours, interet },
        enonce: `Un capital de ${nb(capital)} DH placé pendant ${jours} jours rapporte ${nb(interet)} DH d'intérêts simples. Quel est le taux annuel ? (année de 360 jours)`,
        ...choix(taux, [taux + 1, taux - 1, taux + 2], 1, (x) => `${nb(x)} %`),
        explication: `Sur une année : ${nb(interet)} × 360 ÷ ${jours} = ${nb((interet * 360) / jours)} DH. Taux : ${nb((interet * 360) / jours)} ÷ ${nb(capital)} = ${taux} %.`,
      };
    },
  },
  // ── Partages
  {
    id: "part-bouteille", type: "partages",
    faire(r) {
      const [n, mot] = parmi(r, [[4, "le quart"], [3, "le tiers"], [5, "le cinquième"]]);
      const part = entre(r, 6, 24), total = part * n, reste = total - part;
      return {
        d: { n, reste },
        enonce: `On vide ${mot} d'un réservoir plein. Il reste ${reste} litres. Quelle est la capacité totale du réservoir ?`,
        ...choix(total, [reste + n, reste * n, reste + Math.round(reste / n)], n, (x) => `${nb(x)} litres`),
        explication: `${reste} litres représentent ${n - 1} parts sur ${n}. Une part : ${reste} ÷ ${n - 1} = ${part}. Total : ${part} × ${n} = ${total} litres.`,
      };
    },
  },
  {
    id: "part-proportion", type: "partages",
    faire(r) {
      const [a, b] = deux(r, [2, 3, 4, 5, 7]), part = 100 * entre(r, 3, 12), total = part * (a + b);
      const petit = Math.min(a, b), grand = Math.max(a, b);
      return {
        d: { a: petit, b: grand, total },
        enonce: `Deux associés se partagent un bénéfice de ${nb(total)} DH proportionnellement à ${petit} et ${grand}. Combien reçoit celui qui a la plus grande part ?`,
        ...choix(grand * part, [petit * part, total / 2, (grand - petit) * part], part, (x) => `${nb(x)} DH`),
        explication: `${petit} + ${grand} = ${a + b} parts. Une part : ${nb(total)} ÷ ${a + b} = ${nb(part)} DH. La plus grande : ${grand} × ${nb(part)} = ${nb(grand * part)} DH.`,
      };
    },
  },
  {
    id: "part-fractions", type: "partages",
    faire(r) {
      const [x, y] = parmi(r, [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7]]);
      const den = x * y, resteNum = den - x - y, unite = 50 * entre(r, 2, 12), total = unite * den, reste = resteNum * unite;
      return {
        d: { x, y, reste },
        enonce: `Une association reçoit 1/${x} de son budget de la commune, 1/${y} de la région et ${nb(reste)} DH de ses membres. Quel est son budget total ?`,
        ...choix(total, [reste * x, reste * y, total + unite], unite * 2, (v) => `${nb(v)} DH`),
        explication: `1/${x} + 1/${y} = ${x + y}/${den}. Il reste ${resteNum}/${den}, soit ${nb(reste)} DH, donc 1/${den} = ${nb(unite)} DH et le budget vaut ${nb(total)} DH.`,
      };
    },
  },
  {
    id: "part-machines", type: "partages",
    faire(r) {
      const m = parmi(r, [4, 6, 8, 10]), j = parmi(r, [4, 6, 8, 10]), taux = entre(r, 5, 15), q = m * j * taux;
      return {
        d: { m, j, q },
        enonce: `${m} machines fabriquent ${nb(q)} pièces en ${j} jours. Au même rythme, combien de pièces ${m / 2} machines fabriquent-elles en ${j / 2} jours ?`,
        ...choix(q / 4, [q / 2, q, q / 8], taux, nb),
        explication: `Moitié moins de machines : ${nb(q)} ÷ 2 = ${nb(q / 2)}. Moitié moins de jours : ${nb(q / 2)} ÷ 2 = ${nb(q / 4)}. On divise deux fois, donc par 4.`,
      };
    },
  },
  // ── Moyennes
  {
    id: "moy-manquante", type: "moyennes",
    faire(r) {
      const n = entre(r, 4, 6), moy = entre(r, 11, 15), notes = [];
      for (let i = 0; i < n - 1; i++) notes.push(entre(r, 9, 17));
      let manque = moy * n - notes.reduce((a, b) => a + b, 0);
      // On ramène la note cherchée entre 6 et 19 en ajustant les notes connues.
      while (manque < 6 || manque > 19) {
        const i = entre(r, 0, n - 2), s = manque < 6 ? -1 : 1;
        if (notes[i] + s >= 6 && notes[i] + s <= 19) { notes[i] += s; manque -= s; }
      }
      const s = notes.reduce((a, b) => a + b, 0);
      return {
        d: { n, moy, notes },
        enonce: `${parmi(r, PRENOMS)} a obtenu ${notes.join(", ").replace(/, (\d+)$/, " et $1")} à ses ${n - 1} premiers tests. Quelle note faut-il au ${n}e test pour avoir ${moy} de moyenne ?`,
        ...choix(manque, [moy, manque + 1, manque - 1], 1, nb),
        explication: `Total nécessaire : ${moy} × ${n} = ${moy * n}. Total actuel : ${s}. Il faut ${moy * n} − ${s} = ${manque}.`,
      };
    },
  },
  {
    id: "moy-ecart", type: "moyennes",
    faire(r) {
      const moy = entre(r, 30, 60), demi = entre(r, 2, 7), e = 2 * demi;
      return {
        d: { moy, e },
        enonce: `La moyenne des âges de deux frères est ${moy} ans. L'aîné a ${e} ans de plus que le cadet. Quel est l'âge de l'aîné ?`,
        ...choix(moy + demi, [moy + e, moy - demi, moy], 1, (x) => `${nb(x)} ans`),
        explication: `L'aîné est au-dessus de la moyenne de la moitié de l'écart : ${moy} + ${demi} = ${moy + demi} ans. Le cadet a ${moy - demi} ans.`,
      };
    },
  },
  // ── Divisibilité
  {
    id: "mul-consecutifs", type: "multiples",
    faire(r) {
      const k = parmi(r, [3, 5]), m = entre(r, 12, 60), s = k * m, grand = m + (k - 1) / 2;
      return {
        d: { k, s },
        enonce: `La somme de ${k} entiers consécutifs est ${s}. Quel est le plus grand de ces entiers ?`,
        ...choix(grand, [m, m - (k - 1) / 2, grand + 1], 1, nb),
        explication: `L'entier du milieu vaut ${s} ÷ ${k} = ${m}. Le plus grand est ${(k - 1) / 2} rang${k > 3 ? "s" : ""} plus loin : ${grand}.`,
      };
    },
  },
  {
    id: "mul-rangee", type: "multiples",
    faire(r) {
      const p = entre(r, 12, 28), rang = entre(r, 6, 18), place = entre(r, 1, p - 1), siege = p * (rang - 1) + place;
      return {
        d: { p, siege },
        enonce: `Une salle a des rangées de ${p} places, numérotées à partir du premier rang. Dans quelle rangée se trouve la place ${siege} ?`,
        ...choix(rang, [rang - 1, rang + 1, rang + 2], 1, (x) => `la ${nb(x)}e`),
        explication: `${p} × ${rang - 1} = ${p * (rang - 1)} : les ${rang - 1} premières rangées s'arrêtent à la place ${p * (rang - 1)}. La place ${siege} est donc dans la ${rang}e.`,
      };
    },
  },
  {
    id: "mul-ppcm", type: "multiples",
    faire(r) {
      const [a, b] = parmi(r, [[12, 18], [15, 20], [10, 25], [16, 24], [20, 30], [18, 24], [12, 20], [24, 36], [15, 25]]);
      const m = ppcm(a, b), dep = 60 * entre(r, 6, 9);
      return {
        d: { a, b, dep },
        enonce: `Deux bus partent ensemble d'une gare à ${heure(dep)}. Le premier part ensuite toutes les ${a} minutes, le second toutes les ${b} minutes. À quelle heure partiront-ils de nouveau ensemble ?`,
        ...choix(dep + m, [dep + a + b, dep + a * b, dep + 2 * m], 15, heure),
        explication: `PPCM de ${a} et ${b} = ${m} minutes${m >= 60 ? `, soit ${heure(m)}` : ""}. ${heure(dep)} + ${m} min = ${heure(dep + m)}.`,
      };
    },
  },
  {
    id: "mul-reste", type: "multiples",
    faire(r) {
      const d = entre(r, 6, 9), q = entre(r, 14, 60), reste = entre(r, 1, d - 1), n = d * q + reste;
      return {
        d: { d, q, reste },
        enonce: `En divisant un nombre par ${d}, on trouve un quotient égal à ${q} et un reste égal à ${reste}. Quel est ce nombre ?`,
        ...choix(n, [d * q, d * (q + reste), n + d], d - 1, nb),
        explication: `Nombre = diviseur × quotient + reste : ${d} × ${q} + ${reste} = ${d * q} + ${reste} = ${n}.`,
      };
    },
  },
  // ── Vitesse et travail
  {
    id: "vit-travail", type: "vitesse",
    faire(r) {
      const [a, b, t] = parmi(r, [[3, 6, 2], [6, 12, 4], [4, 12, 3], [10, 15, 6], [12, 24, 8], [20, 30, 12], [5, 20, 4], [9, 18, 6], [15, 30, 10]]);
      const [x, y] = deux(r, PRENOMS);
      return {
        d: { a, b },
        enonce: `${x} peut faire un travail en ${a} heures, ${y} en ${b} heures. Combien d'heures mettent-ils ensemble ?`,
        ...choix(t, [(a + b) / 2, a + b, b - a], 1, (v) => `${nb(v)} heures`),
        explication: `Part faite en une heure : 1/${a} + 1/${b} = 1/${t}. Il faut donc ${t} heures. À deux, on met toujours moins de temps que le plus rapide.`,
      };
    },
  },
  {
    id: "vit-croisement", type: "vitesse",
    faire(r) {
      const v1 = 10 * entre(r, 6, 10), v2 = 10 * entre(r, 5, 9), t = entre(r, 2, 5), dist = (v1 + v2) * t;
      return {
        d: { v1, v2, dist },
        enonce: `Deux villes sont distantes de ${nb(dist)} km. Une voiture part de la première à ${v1} km/h, une autre part de la seconde au même moment à ${v2} km/h, dans sa direction. Au bout de combien d'heures se croisent-elles ?`,
        ...choix(t, [t + 1, t + 2, t - 1], 1, (v) => `${nb(v)} heure${v > 1 ? "s" : ""}`),
        explication: `En sens contraire, les vitesses s'additionnent : ${v1} + ${v2} = ${v1 + v2} km/h. ${nb(dist)} ÷ ${v1 + v2} = ${t} heures.`,
      };
    },
  },
  {
    id: "vit-poursuite", type: "vitesse",
    faire(r) {
      const e = parmi(r, [10, 15, 20]), t = entre(r, 2, 4), v = 5 * entre(r, 10, 14), avance = e * t;
      return {
        d: { v, e, avance },
        enonce: `Un camion roule à ${v} km/h avec ${avance} km d'avance sur une voiture qui roule à ${v + e} km/h dans le même sens. En combien d'heures la voiture le rattrape-t-elle ?`,
        ...choix(t, [t + 1, t - 1, t + 2], 1, (x) => `${nb(x)} heure${x > 1 ? "s" : ""}`),
        explication: `Dans le même sens, on soustrait les vitesses : ${v + e} − ${v} = ${e} km/h. ${avance} ÷ ${e} = ${t} heures.`,
      };
    },
  },
  {
    id: "vit-horaire", type: "vitesse",
    faire(r) {
      const lever = 5 * entre(r, 72, 84), prep = 5 * entre(r, 4, 8), dej = 5 * entre(r, 2, 5), trajet = 5 * entre(r, 3, 9);
      const arrivee = lever + prep + dej + trajet, n = parmi(r, PRENOMS), dist = entre(r, 2, 6);
      return {
        d: { lever, prep, dej, arrivee },
        enonce: `${n} se lève à ${heure(lever)}, met ${prep} minutes à se préparer et ${dej} minutes à déjeuner, puis part au lycée, à ${dist} km. L'arrivée est à ${heure(arrivee)}. Combien de temps dure le trajet ?`,
        ...choix(trajet, [trajet + dej, trajet + 5, trajet + prep], 5, (x) => `${nb(x)} minutes`),
        explication: `Départ : ${heure(lever)} + ${prep + dej} min = ${heure(lever + prep + dej)}. Jusqu'à ${heure(arrivee)}, il s'écoule ${trajet} minutes. La distance de ${dist} km ne sert à rien.`,
      };
    },
  },
  // ── Équations
  {
    id: "equ-age", type: "equations",
    faire(r) {
      const k = parmi(r, [2, 3]), passe = entre(r, 8, 18), futur = parmi(r, k === 2 ? [4, 6, 8, 10, 12] : [4, 6, 8, 10, 12].map((x) => x + (passe % 2)));
      // x + futur = k (x − passe)
      const x = (k * passe + futur) / (k - 1);
      return {
        d: { k, passe, futur },
        enonce: `Dans ${futur} ans, une personne aura le ${k === 2 ? "double" : "triple"} de l'âge qu'elle avait il y a ${passe} ans. Quel est son âge actuel ?`,
        ...choix(x, [x + futur, x - passe, x + 2], 2, (v) => `${nb(v)} ans`),
        explication: `On teste ${nb(x)} : dans ${futur} ans, ${nb(x + futur)} ; il y a ${passe} ans, ${nb(x - passe)} ; et ${nb(x + futur)} = ${k} × ${nb(x - passe)}.`,
      };
    },
  },
  {
    id: "equ-tetes", type: "equations",
    faire(r) {
      const poules = entre(r, 6, 20), lapins = entre(r, 5, 18), tetes = poules + lapins, pattes = 2 * poules + 4 * lapins;
      return {
        d: { tetes, pattes },
        enonce: `Une ferme élève des poules et des lapins. On compte ${tetes} têtes et ${pattes} pattes. Combien y a-t-il de lapins ?`,
        ...choix(lapins, [poules, pattes / 4, tetes - lapins + 1], 1, nb),
        explication: `Avec 2 pattes chacun : ${tetes} × 2 = ${2 * tetes}. Il manque ${pattes - 2 * tetes} pattes, 2 par lapin : ${lapins} lapins (et ${poules} poules).`,
      };
    },
  },
  {
    id: "equ-magasins", type: "equations",
    faire(r) {
      const n = parmi(r, [3, 4]), p = parmi(r, [5, 10, 15, 20]);
      const etapes = [];
      let x = 0;
      for (let i = 0; i < n; i++) etapes.push((x = 2 * (x + p)));
      return {
        d: { n, p },
        enonce: `Dans chacun de ses ${n} achats, une personne dépense la moitié de ce qu'elle a, plus ${p} DH. Après le dernier, il ne lui reste rien. Combien avait-elle au départ ?`,
        ...choix(x, [etapes[n - 2], 2 * n * p, x + 2 * p], p, (v) => `${nb(v)} DH`),
        explication: `On remonte depuis 0 : avant chaque achat, elle avait 2 × (reste + ${p}). On trouve ${etapes.map(nb).join(", ")} DH.`,
      };
    },
  },
  {
    id: "equ-cadeau", type: "equations",
    faire(r) {
      // n amis paient p ; si k se retirent, chacun paie q. n p = (n − k) q
      const [n, k] = parmi(r, [[10, 2], [12, 2], [12, 3], [15, 3], [15, 5], [8, 2], [9, 3], [10, 5]]);
      const g = pgcd(n, n - k), u = entre(r, 4, 12), p = ((n - k) / g) * u, q = (n / g) * u;
      return {
        d: { k, p, q },
        enonce: `Des amis achètent un cadeau et paient ${nb(p)} DH chacun. Si ${k} d'entre eux se retiraient, les autres paieraient ${nb(q)} DH chacun. Combien coûte le cadeau ?`,
        ...choix(n * p, [(n - k) * p, n * q, (n + k) * p], p, (v) => `${nb(v)} DH`),
        explication: `Les ${k} absents représentent ${k} × ${nb(q)} = ${nb(k * q)} DH, répartis en ${nb(q - p)} DH de plus par personne sur l'ensemble : ${nb(k * q)} ÷ ${nb(q - p)} = ${n} amis. Le cadeau coûte ${n} × ${nb(p)} = ${nb(n * p)} DH.`,
      };
    },
  },
  // ── Suites
  {
    id: "sui-ecarts", type: "suites",
    faire(r) {
      const a = entre(r, 2, 15), e = entre(r, 2, 5), pas = entre(r, 1, 4), s = [a];
      for (let i = 0; i < 5; i++) s.push(s[i] + e + pas * i);
      const rep = s[5];
      return {
        d: { s: s.slice(0, 5) },
        enonce: `Compléter la suite : ${s.slice(0, 5).join(" ; ")} ; …`,
        ...choix(rep, [rep - pas, s[4] + e, rep + pas], 2, nb),
        explication: `Écarts : ${[0, 1, 2, 3].map((i) => s[i + 1] - s[i]).join(", ")}. Ils augmentent de ${pas} à chaque fois : le suivant est ${rep - s[4]}, donc ${s[4]} + ${rep - s[4]} = ${rep}.`,
      };
    },
  },
  {
    id: "sui-double", type: "suites",
    faire(r) {
      const a = entre(r, 2, 7), c = entre(r, 1, 4), signe = parmi(r, [1, -1]) , s = [signe < 0 ? a + c : a];
      for (let i = 0; i < 5; i++) s.push(2 * s[i] + signe * c);
      const rep = s[5];
      return {
        d: { s: s.slice(0, 5) },
        enonce: `Compléter la suite : ${s.slice(0, 5).join(" ; ")} ; …`,
        ...choix(rep, [2 * s[4], rep - 2 * signe * c + (c === 1 ? 3 : 0), s[4] + (s[4] - s[3])], 2, nb),
        explication: `Chaque terme est le double du précédent, ${signe > 0 ? "plus" : "moins"} ${c} : 2 × ${s[4]} ${signe > 0 ? "+" : "−"} ${c} = ${rep}.`,
      };
    },
  },
  {
    id: "sui-alternee", type: "suites",
    faire(r) {
      const a = entre(r, 3, 12), b = entre(r, 40, 60), p = entre(r, 2, 6), q = entre(r, 3, 7);
      const s = [a, b, a + p, b - q, a + 2 * p, b - 2 * q], rep = a + 3 * p;
      return {
        d: { s },
        enonce: `Compléter la suite : ${s.join(" ; ")} ; …`,
        ...choix(rep, [b - 3 * q, a + 2 * p + 1, rep + p], 2, nb),
        explication: `Deux suites se croisent. Rangs impairs : ${a}, ${a + p}, ${a + 2 * p} (+${p}). Rangs pairs : ${b}, ${b - q}, ${b - 2 * q} (−${q}). Le terme cherché est de rang impair : ${a + 2 * p} + ${p} = ${rep}.`,
      };
    },
  },
  {
    id: "sui-croisement", type: "suites",
    faire(r) {
      // Un carré, multiple de m, au croisement d'une colonne de carrés et d'une ligne de multiples.
      const m = parmi(r, [3, 5, 7, 11]), k = m === 11 ? 1 : entre(r, 1, 2), c = m * k, rep = c * c;
      const carres = [4, 5, 7, 8, 10, 13].filter((x) => x % m).slice(0, 4).map((x) => x * x);
      const mult = [4, 6, 8, 13].map((x) => x * m);
      const autreCarre = [12, 14, 16, 17].filter((x) => x % m && x !== c)[0] ** 2;
      return {
        d: { m, carres, mult },
        enonce: `Quel nombre se trouve au croisement de ces deux séries ?\nColonne : ${carres[0]} ; ${carres[1]} ; ? ; ${carres[2]} ; ${carres[3]}.\nLigne : ${mult[0]} ; ${mult[1]} ; ? ; ${mult[2]} ; ${mult[3]}.`,
        ...choix(rep, [autreCarre, m * 17, m * 19], m, nb),
        explication: `La colonne ne contient que des carrés, la ligne que des multiples de ${m}. Seul ${rep} = ${c}² est aussi un multiple de ${m}.`,
      };
    },
  },
  // ── Intervalles
  {
    id: "int-echelle", type: "intervalles",
    faire(r) {
      const n = entre(r, 8, 16), e = entre(r, 18, 30), l = (n - 1) * e;
      return {
        d: { n, l },
        enonce: `Sur une échelle, il y a ${nb(l)} cm entre le premier et le dernier échelon. L'échelle compte ${n} échelons régulièrement espacés. Quel est l'écart entre deux échelons ?`,
        ...choix(e, [Math.round(l / n), Math.round(l / (n + 1)), e + 2], 1, (x) => `${nb(x)} cm`),
        explication: `${n} échelons font ${n - 1} intervalles : ${nb(l)} ÷ ${n - 1} = ${e} cm. Diviser par ${n} est l'erreur prévue par les propositions.`,
      };
    },
  },
  {
    id: "int-cloture", type: "intervalles",
    faire(r) {
      const e = parmi(r, [2, 3, 4, 5]), a = e * entre(r, 8, 18), b = e * entre(r, 5, 12), per = 2 * (a + b), n = per / e;
      return {
        d: { a, b, e },
        enonce: `On entoure un terrain rectangulaire de ${a} m sur ${b} m avec un piquet tous les ${e} mètres, en commençant par un coin. Combien de piquets faut-il ?`,
        ...choix(n, [n + 1, n - 1, n / 2], 2, nb),
        explication: `Périmètre : 2 × (${a} + ${b}) = ${per} m. Sur un contour fermé, autant de piquets que d'intervalles : ${per} ÷ ${e} = ${n}.`,
      };
    },
  },
  {
    id: "int-escargot", type: "intervalles",
    faire(r) {
      const m = entre(r, 3, 6), desc = entre(r, 1, m - 1), gain = m - desc, k = entre(r, 4, 9), h = gain * k + m, jours = k + 1;
      return {
        d: { m, desc, h },
        enonce: `Un escargot grimpe un mur de ${h} mètres. Chaque jour il monte de ${m} mètres, chaque nuit il redescend de ${desc} mètre${desc > 1 ? "s" : ""}. Il part un matin. Au bout de combien de jours atteint-il le sommet ?`,
        ...choix(jours, [Math.ceil(h / gain), jours - 1, jours + 1], 1, (x) => `${nb(x)} jours`),
        explication: `Il gagne ${gain} m par jour complet. Après ${k} jours, il est à ${gain * k} m. Le ${jours}e jour, il monte de ${m} m et atteint ${h} m : il ne redescend plus.`,
      };
    },
  },
  {
    id: "int-tournoi", type: "intervalles",
    faire(r) {
      const n = parmi(r, [16, 32, 64, 48, 24, 40, 52, 28]);
      return {
        d: { n },
        enonce: `Un tournoi à élimination directe réunit ${n} joueurs : un joueur battu quitte le tournoi. Combien de matchs faut-il jouer, finale comprise ?`,
        ...choix(n - 1, [n, n / 2, 2 * (n - 1)], 1, nb),
        explication: `Chaque match élimine un joueur. Il faut éliminer ${n - 1} joueurs pour garder un vainqueur, donc ${n - 1} matchs.`,
      };
    },
  },
];

// Une question à partir d'un modèle. `cle` rend l'identifiant unique dans un sujet.
export function genererProbleme(modele, r, cle) {
  const { d, ...q } = modele.faire(r);
  return { id: `g-${modele.id}-${cle}`, epreuve: "problemes", type: modele.type, modele: modele.id, ...q, d };
}
