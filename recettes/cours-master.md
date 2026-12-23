<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> Recette K7 : cours de Master (`/master/cours`). Lire aussi [`recettes/controle-cours.md`](controle-cours.md) (§1.9).
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

### K7 — Cours de Master (« ajoute le cours de master X » · « continue les cours de master »)

**Liste des cours** : `cours master left.md` (ordre à suivre). Pourquoi ces cours et quelles sources : `PLAN_MASTER.md`.
**Modèle à suivre** : `methodologie-recherche-pfe` (cours pilote, 2026-12-23).

**État de la section** : construite en silence. Tant que `MASTER_LANCE = false` (`lib/contenusPublies.mjs`), aucune page
`/master/…`, aucun onglet, aucune ligne de sitemap ni de recherche en production. `npm run dev` montre tout. Un serveur
lancé **avant** la création du premier cours ne voit pas l'onglet : le relancer.

**Où vont les choses**

| Élément | Fichier |
|---|---|
| Fiche + Markdown du cours | `public/data/master.json` |
| Résumé, lexique, exercices 2 à 6, QCM | `lib/masterContenu/<id>.js`, déclaré dans `lib/masterContenu/index.js` |
| Règles, adresses, liste des masters | `lib/master.js` (`MASTERS`) |
| Pages | `app/master/cours/**` |

Fiche : `{ id, masters: ["cca", "finance"], semestre: "S1"…"S4", category, module, title, description,
prerequis: [{ label, href }], available: true, content }`. `masters: []` = « Tous les masters ». `category: "methodo"`
seulement pour un cours sans droit ni comptabilité (repères marocains en ℹ️).

**Étapes**
1. **Sources** (§1.9, 0) : documents de professeurs marocains de Master (cours, TD, examens), puis textes officiels
   (BO, AMMC, BAM, CGNC, ifrs.org…). Lister dans le compte rendu ce qui a été lu, et ce qui n'a pas été trouvé.
2. **Ne pas répéter la Licence** : lire le plan du cours de Licence voisin (colonne « Commence après »). Le cours de Master
   commence là où il s'arrête, avec un plan différent, et **renvoie** vers ses chapitres (`prerequis` + liens dans le texte).
   Un cours par matière, partagé entre plusieurs masters.
3. **Fil rouge** : une ou deux entreprises marocaines inventées, présentées comme telles au début, suivies dans tous les
   chapitres. Articles, rapports et lois cités : réels, ouverts et vérifiés. Jamais de référence de mémoire.
4. **Calculs faits avec Node** avant la rédaction, puis recopiés. Mêmes chiffres dans tous les chapitres.
5. **Rédiger** (convention de `lib/fsjesChapitres.js`) :
   - Markdown : titre `# 🎓 MODULE — Cours Complet (Master)`, intro en `>`, `## 🗺️ PLAN DU COURS`, puis
     `# CHAPITRE N — TITRE` : objectifs, sections numérotées, `## ⚠️ Les pièges à éviter`, `## ✏️ EXERCICE N`,
     `## ✅ CORRECTION N` avec barème indicatif ;
   - annexe : `# 🧾 …` (mémo, listes de contrôle, formules) et `# 📝 SUJET D'EXAMEN TYPE` (dire qu'il est rédigé pour le
     cours) avec corrigé et barème ;
   - compléments : `titre` (fixe l'adresse ; **46 caractères au plus** pour tenir dans le `<title>`, ou une forme
     « Tête : détails » dont la tête est courte), `description` ≤ 155, résumé de 8 à 12 puces + `### Lexique
     français-anglais` (10 à 12 termes), exercices 2 à 6 (2 faciles, 2 moyens, 1 synthèse), 12 QCM (bonne réponse
     répartie entre les quatre places).
   - Le script compte les mots **hors tableaux, exercices et pièges** : viser 2 000 mots bruts par chapitre.
6. **Contrôler** : `node scripts/controle-cours.mjs <id>` sans ❌, checklist §1.9 b), liens testés, et passages communs
   avec les cours de Licence voisins < 10 % (suites de 8 mots ; le pilote est à 0,3 %).
7. **Cocher** `cours master left.md`, puis fin de recette §1.5 (`npm run dates:contenu`, `npm run check`), commit **sans push**.
   Avant le lancement, vérifier que le build ne crée aucune page `/master/cours`.

**Lancement** (seulement sur demande de Saad, prévu à 4 cours) : pages `/master/cca` et `/master/finance`,
`MASTER_LANCE = true`, ligne dans `public/llms.txt`, carte du site, puis P1 et envoi à Search Console.
