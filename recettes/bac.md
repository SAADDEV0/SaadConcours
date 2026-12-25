<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> B. Bac : B1, B2. Pour B1, lire aussi `recettes/controle-cours.md` (§1.9).
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

## B. BAC (Sciences Économiques & Gestion)

### Deux filières en 2ème Bac : SE et SGC (2026-12-22)
La 2ème Bac se divise en **Sciences Économiques** (SE) et **Sciences de Gestion Comptable** (SGC). Tout est dans
`lib/bacProgramme.js` :
- `filieres` du niveau : une page par filière, `/bac/2bac/sciences-economiques` et
  `/bac/2bac/sciences-gestion-comptable` (`app/bac/BacFilierePage.js`) ;
- `PLANS` : pour les trois matières différentes au national (comptabilité & maths financières, EGS, EOAE), le plan officiel
  de chaque filière, avec parties et barème sur 20. Les autres matières sont communes ;
- **un chapitre commun = une seule page** (jamais deux copies du même cours), citée dans les deux plans. Un chapitre propre
  à une filière n'est cité que dans le sien et porte le badge « Filière … seulement ». Un nouveau chapitre s'ajoute donc à
  son unité **et** au plan de sa filière ;
- le choix SE / SGC de la page matière est fait en CSS (page statique, aucun appel Worker) ;
- seuls les chapitres rédigés sont comptés, listés et indexés (règle 1.6).
- **dessin (refonte du 2026-12-23)** : styles propres au Bac dans `app/bac/b2.css` (préfixe `b2-`, chargé sur `/bac/*`
  seulement), morceaux communs dans `app/bac/BacUi.js` (barème sur 20, parties, chiffres). Ne pas modifier `bac.css` ni
  `space.css` pour le Bac : ils servent à tout le site. Icône et couleur d'une matière : `BAC` dans
  `app/_shared/categoryStyle.js`. Le barème et les compteurs viennent de `PLANS` et du contenu, rien n'est écrit à la main.

**Sources du programme** : les *cadres de référence* de l'examen national (Centre national de l'évaluation et des examens,
version 2014), un par matière et par filière. Ils donnent les parties, le barème et ce qui n'est **pas** évalué. Lire ensuite les
sujets et corrigés de la filière dans `public/bac/nationaux/` pour reprendre le type des questions, avec des entreprises et des
chiffres inventés.

**QCM** : pas de formule `$…$` dans les questions ni les réponses. Le QCM ne passe pas par KaTeX (`$A$1` y est une adresse
Excel) : écrire `(1 + t)ⁿ`, `A₁`, `×`.

**Comptabilité : les règles du corrigé officiel** (cadres 2014 et corrigés nationaux 2018-2025, relevées le 2026-12-22).
Elles priment sur les manuels et sur le cours FSJES :
- TVA des régularisations en **3458** (achats, RRR à obtenir) et **4458** (ventes), pas 34552/4455 ;
- stocks : SI annulé au début, SF constaté au 31/12 ; provision sur stocks = création + annulation totale ;
- amortissement au 1er jour du mois, mois de cession compris ; dégressif : base figée après le passage au taux constant ;
- créance irrécouvrable : 6182 si elle était provisionnée, 6585 sinon ; provision calculée sur le HT ;
- IS : son montant est donné en comptabilité (le calcul est en droit) ; trop versé en 3458 ;
- bilan financier : 4 masses à l'actif, 3 au passif (trésorerie-passif dans les DCT) ; CAF par la méthode additive seulement ;
- seuil de rentabilité : CF × CA / M/CV quand le taux de marge a plusieurs décimales.

**Économie générale & Statistiques : les règles du corrigé officiel** (cadre et corrigés nationaux 2018-2025, relevées le 2026-12-22) :
- calcul = tableau **Formule | Application numérique | Résultat | Lecture** ; la lecture cite le lieu, la date et l'indicateur ;
- deux décimales ; ajustement par la **méthode développée**, puis interprétation du **signe de a** en citant les deux variables ;
- indices : Laspeyres, Paasche, Fisher et indice de valeur ; théories du sous-développement classées internes / externes ;
- synthèse : accroche, définition, problématique, annonce, deux parties **rédigées**, conclusion avec ouverture ;
- chiffres du Maroc : dernière année du HCP, de Bank Al-Maghrib et de l'Office des changes (2025 au 2026-12-22) ;
- graphiques : `<figure style="margin:1.2rem 0"><svg viewBox="0 0 420 270" … stroke="currentColor" font-size="14">` sans ligne
  vide ; les moyennes s'écrivent `$\bar{x}$` (le caractère x̄ s'affiche mal), jamais dans un QCM.

### B1 — Rédiger des chapitres Bac
> **Avant d'écrire** : check programme marocain, check comptabilité marocaine, check SEO et minimums
> d'exercices et de détails du [§1.9 0)](controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) (règle du 2026-12-07).

1. La structure (niveaux, matières, unités, **slugs de chapitres**) est fixée par
   `lib/bacProgramme.js` : ne jamais inventer un slug, le reprendre de là. Un chapitre absent du
   programme se déduit des dossiers des sujets nationaux et de leurs corrigés (`pdftotext -enc UTF-8`
   sur `public/bac/nationaux/`), filière par filière : SE et SGC n'ont pas les mêmes dossiers. L'ajouter
   en fin de matière pour ne pas décaler la numérotation (précédent : statistiques EGS, 2026-10-30).
2. Écrire dans `lib/bacContenu/<niveau>/<matiere-court>[-N].js` (découper en plusieurs fichiers
   par unité si la matière est longue, comme `egs-1.js`, `egs-2.js`…) :
   ```js
   const md = String.raw;
   export default {
     "<slug-du-chapitre>": {
       cours: md`…`, exercices: md`…`, resume: md`…`,
       qcm: [{ q: "…", choix: ["…"], bonne: 0, explication: "…" }],
     },
   };
   ```
3. Déclarer dans `CONTENU` de `lib/bacContenu/index.js` sous la clé `"<niveau>/<slug-matière>"`
   (fusion `{ ...a, ...b }` si plusieurs fichiers).
4. Niveau Bac marocain (programme officiel, manuels, exemples du national), barèmes fiscaux de
   l'année en cours ; matières en arabe rédigées en arabe.
5. Vérifier que `public/data/bac.json` ne contient pas déjà une surcharge admin du même chapitre
   (elle masquerait le nouveau contenu) — sinon le signaler.
6. `rédige toute la 1ère Bac` : procéder matière par matière, un commit par matière. La 1ère Bac est
   masquée (`available: false` dans `BAC_NIVEAUX`) : la repasser à `true` seulement quand chaque
   matière a ses chapitres rédigés (règle 1.6), puis vérifier `npm run check`.
7. Contrôle SEO + système marocain [§1.9](controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) :
   `node scripts/controle-cours.mjs /bac/2bac/<slug-matière>` (programme officiel du ministère, barèmes
   et taux de l'année en cours).
8. **Guide de la page matière** (2026-12-24) : une page matière maigre (moins d'environ 500 mots) reçoit un
   guide rédigé dans `lib/guidesHubs.js` (clé = chemin de la page, affiché par `app/_shared/GuideHub.js`
   sous les chapitres). Contenu : comment la matière est notée (source officielle), un exemple traité,
   les pièges, les liens vers chaque chapitre. **Un plan propre à chaque matière**, jamais un gabarit
   recopié (règle 1.6). Faits : droit, informatique de gestion, anglais, mathématiques, `/prepa/ecs`, `/prepa/ect`,
   `/plan-comptable/classe-8` et `/evaluation` (pour une autre page : y poser `<GuideHub path=… />`). À tenir à jour :
   les taux du guide de droit à chaque loi de finances, le tableau « 30 sujets relus » du guide d'anglais
   quand une session s'ajoute (B2).

### B2 — Examens nationaux 2ème Bac
Affichage : **pas de page par examen**. Les PDF sont listés en liens directs dans la section
« Examens nationaux » de la page matière (`/bac/2bac/<matière>#examens`), servis en assets
Cloudflare (aucun coût Worker). Les anciennes pages `/examens/<id>` ont été supprimées le
2026-09-24 : 289 pages de ~90 mots autour d'un PDF, cause du refus AdSense (règle 1.6).
1. **SE ≠ SGC** : économie générale & statistiques, EOAE et comptabilité ont des sujets
   différents par filière (`filiere: "se"` / `"sgc"`). Maths, philosophie et anglais ont un sujet
   commun (`filiere: "commun"`, un seul exemplaire). Droit et informatique de gestion ne sont pas
   au national. `id` = `se-2024-normale`, `sgc-2024-rattrapage`, ou `2024-normale` (commun).
2. Sources, dans l'ordre : AlloSchool (sections « Examens nationaux » des cours 2Bac SE et SGC ;
   la page élément contient le lien `assets/documents/…pdf`, parfois masqué en `index.ph%70/`),
   puis profelhamdaoui.com pour les trous (ses fichiers « EGS-SGC » de la page maths SGC sont en
   réalité des sujets de maths : ne pas les utiliser), fayssalmaths.com pour les maths.
3. Scripts dans le scratchpad (Node) : lister → télécharger (vérifier l'en-tête `%PDF-`) →
   dédoublonner par sha1 → **contrôler chaque PDF** avec `pdfjs-dist` : code d'épreuve de
   l'en-tête (`NS/RS` sujet, `NR/RR` corrigé ; N = normale, R = rattrapage ; 50 compta SE,
   51 compta SGC, 52 EGS SE, 53 EGS SGC, 54 EOAE SE, 55 EOAE SGC, 26/62 maths, 05 philo,
   12 anglais). Un code incohérent = document mal classé chez la source → l'écarter ou le
   remplacer. Les années d'en-tête sont souvent mal encodées (« 0202 », « 2102 ») : ne pas s'y fier.
4. Écrire `lib/bacNationaux.json` (champs : filiere, matiere, annee, session, docs[type, langue?,
   part?, file, size, src]) et copier les PDF sous `public/bac/nationaux/`. Ajouter toute nouvelle
   source dans `NATIONAL_SOURCES` (`lib/bacNationaux.js`).
5. `.gitattributes` déclare `*.pdf binary` : ne jamais l'enlever (sinon `core.autocrlf` corrompt
   les PDF). Vérifier après `git add` que la taille de chaque blob = taille du fichier.
6. Contrôles : `npm run check`, 200 sur chaque PDF listé (le garde-fou vérifie que chaque lien
   pointe vers un fichier existant de `public/`).
   Plafonds Cloudflare gratuits : 25 Mio par fichier, 20 000 fichiers d'assets.

---
