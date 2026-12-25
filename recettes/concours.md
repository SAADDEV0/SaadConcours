<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> Concours : schéma de `concours.json`, formats, scans, recettes C1 à C8, C10, C12.
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

## C. CONCOURS

### Schéma d'une entrée `concours.json`
```json
{
  "id": "2024_Rabat_FSJES_Agdal_GFCF",
  "annee": "2024",
  "ville": "Rabat",
  "etablissement": "FSJES Agdal",
  "filiere": "Finance d'Entreprise & Ingénierie Financière",
  "master_reel": "Gestion Financière et Comptabilité Financière",
  "modules": ["Comptabilité Générale", "Mathématiques Financières"],
  "difficulte": "3/5",
  "notions_cles": "Résumé en 2-4 phrases : format de l'épreuve, durée, thèmes et notions testées.",
  "enonce_md": "…énoncé transcrit…",
  "corrige_md": "…corrigé (sans bandeau)…",
  "source": "- fsjesmaster.com — <titre de la page> : <url>",
  "images": ["images/Rabat/2024_Rabat_FSJES_Agdal_GFCF/2024_Rabat_FSJES_Agdal_GFCF_p1.webp"],
  "categorie": "FCA",
  "niveau": "licence_excellence",
  "date_ajout": "AAAA-MM-JJ"
}
```
Règles des champs :
- `id` : `<annee>_<Ville sans accent ni espace>_<Etab>_<Master abrégé>` (ex. `2019_Casablanca_FSJES_AinSebaa_CCAF`).
  Année inconnue → préfixe `SD_`. Doublon de même master/année → suffixe `2`.
- `annee` : année de la session (celle du concours, pas de l'année universitaire suivante).
- `ville` : **forme accentuée** (`Meknès`, `Kénitra`, `Tétouan`, `Béni Mellal`, `El Jadida`, `Fès`, `Salé`).
  Le dossier d'images, lui, suit la valeur exacte de `ville`.
- `etablissement` : réutiliser **l'orthographe déjà présente** en base pour cette faculté
  (`node` : lister les valeurs distinctes avant d'écrire). Ex. `FSJES Ain Chock`, `FSJES Ain Sebaâ`, `FSJES Agdal`.
- `filiere` : **exactement** une sous-filière de `lib/taxonomy.js` ; `categorie` = son code
  (FCA, MRH, MCL, EAPP, EDMQ, DRT). Elle range le sujet dans son hub de master
  (`/concours/master/<slug>`, `lib/concoursHubs.js`) : jamais l'intitulé du master ici, il va dans
  `master_reel` (45 sujets corrigés le 2026-10-29).
- `master_reel` : intitulé officiel du master tel qu'écrit sur le sujet.
- `difficulte` : `"1/5"` à `"5/5"` (jugée sur la longueur, la technicité, le barème négatif).
- `source` : format `- <site> — <titre de la page> : <url>` ; sujet fourni par moi → `- Lien / origine du sujet : https://saadconcours.space`.
  **Donnée interne, jamais publiée** (depuis le 2026-09-26) : ni sur la fiche, ni dans le PDF, ni en
  JSON-LD. Même règle dans le texte : ne pas nommer le site d'origine dans `enonce_md` / `corrige_md`
  (écrire « une version publiée en ligne », « un corrigé publié en ligne »).
- `date_ajout` : date du jour.
- `date_maj` : date du jour quand une fiche existante change de façon visible (titre, énoncé, corrigé,
  scans ; recettes C3, C4, C5). Sert de `lastmod` au sitemap et de `dateModified` au JSON-LD : sans elle,
  Google ne sait pas qu'une page a changé. La console la pose seule (`updateConcours`, `lib/store.js`) ;
  un script qui modifie `concours.json` doit la poser lui-même.
- `niveau` : **absent pour un concours de Master** ; `"licence_excellence"` pour un concours d'accès à une
  licence d'excellence (voir [C9](concours-speciaux.md#c9--concours-de-licence-dexcellence)). Source de vérité : `lib/concoursNiveaux.js`.

> **Brouillon** : `"statut": "brouillon"` masque un concours sur tout le site (liste, fiche, sitemap, accueil). Absence du champ = publié. Ne pas le poser sur un concours ajouté par recette, sauf demande explicite.

### Format de `enonce_md`
- En-tête en gras : université — faculté ; master + année universitaire ; date, durée, nature de l'épreuve.
- Consignes en italique, barème si présent, numérotation **identique au sujet**.
- QCM : `**Question N :** …` (ou `**N.** …`) puis options `a)`, `b)`… (ou `A)`, `a.`) **une par ligne,
  chacune avec sa lettre**. C'est ce qui les affiche en cases sur la fiche (voir [C10](#c10--mise-en-forme-des-qcm-options-en-cases)) :
  jamais d'options séparées par « / », de cases ☐ ou de tirets sans lettre, jamais deux options sur
  une même ligne, et une proposition illisible s'écrit `c) *[absente du scan]*` plutôt que d'être sautée.
- Tableaux du sujet → tableaux Markdown. Pas de réponse dans l'énoncé.

### Format de `corrige_md`
- **Aucun bandeau « corrigé indicatif / pas une correction officielle / vérifie les calculs »**,
  nulle part : ni dans `corrige_md`, ni sur la page du concours, ni dans le PDF. Le doublon a été
  retiré le 14 déc. 2026 (8e refus AdSense), puis la dernière ligne « Ce n'est pas la correction
  officielle de la faculté » le 15 déc. 2026 (demande de Saad) : un corrigé ne doute pas de lui-même.
  Jamais non plus « vérifie avec ton professeur » ou « refais le calcul » dans une réponse : la formule cache souvent une
  réponse fausse (2026-12-25 : sur 16 corrigés qui hésitaient, 16 réponses ont changé). Refaire la question, puis trancher. Une note en tête
  (`> …`) ne sert que pour une information utile : durée, sujet au choix, annotations d'un
  candidat sur le scan non reprises, faculté déduite.
- QCM : pour chaque question, la bonne lettre en gras + justification courte (calcul ou règle).
- Exercices : démarche → calculs posés → résultat encadré en gras → piège à éviter.
- Dissertation : plan détaillé (introduction avec accroche/définitions/problématique/annonce,
  parties, conclusion) avec exemples marocains, pas une copie rédigée.
- Barème négatif : le rappeler et conseiller la stratégie de réponse.

### Scans (images)
- **Règle absolue (à ma demande, 2026-10-06)** : un scan publié ne porte **que mon filigrane**
  saadconcours.space. Tout autre filigrane, logo ou adresse de site est effacé avant publication,
  **en priorité ceux de fsjesmaster** (« www.fsjesmaster.com », « masterfsjes.blogspot.com », en
  noir, gris, blanc, rose ou en diagonale), puis ceux des autres sites, profs ou groupes WhatsApp.
  Méthodes ci-dessous (`nettoyer-scans.mjs`, effacement sur la photo d'origine,
  `recomposer-scan.mjs`). Chaque page est relue à l'œil après traitement ; un scan dont la marque
  d'un tiers reste visible n'est pas publié en l'état : reprendre le nettoyage, et à défaut le
  signaler dans le compte rendu.
  **Seule exception, à ma demande (2026-10-06)** : `2025_Rabat_FSJESAgdal_MSRH` garde le filigrane
  « LAGRANE SAID » (et sa ligne WhatsApp en bas de la page 4) sous le mien. Ne pas le nettoyer lors
  d'un passage sur toute la base ; l'exception ne vaut pour aucun autre sujet.
- **Lisibilité d'abord (à ma demande, 2026-10-07) : je veux voir le scan, jamais un scan blanchi.**
  Le texte publié doit être **au moins aussi noir et lisible que sur la photo d'origine**, sur
  chaque ligne. Une page où des mots pâlissent ou disparaissent ne part pas, même sans filigrane
  tiers. Avant d'écrire dans `public/images`, faire un aperçu (`--sortie=` ou le scratchpad), le
  comparer à la photo page par page, et en cas de doute garder le texte, quitte à laisser des
  traces pâles du filigrane (à signaler dans le compte rendu). Si l'effacement du filigrane et
  la lisibilité s'opposent, **la lisibilité gagne**.
  Précédent : EMS Aït Melloul 2024. Avec `nettoyer-scans.mjs` et `"seuil": 200`, la page 1 (photo
  grise, impression pâle, surligneur jaune, stylo bleu) ressortait illisible. Ce type de photo
  passe par `node scripts/nettoyer-photo.mjs <photo> <scratchpad>/<id>_pN.png "<zones>" [blanc]
  [noir]`, puis `filigrane-scans.mjs`. Ce script ne prend pas de seuil fixe : canal max (le jaune
  disparaît), fond égalisé, stylo bleu effacé, encre foncée par une courbe. La ligne
  « www.fsjesmaster.com » du bas s'efface par les rectangles `zones`. Réglage 200 / 130 par défaut
  (le filigrane gris en diagonale disparaît) ; 212 / 165 pour une impression pâle.
- Convertir **et filigraner** en une étape (depuis le 2026-10-04, à ma demande) :
  `node scripts/filigrane-scans.mjs <photo> public/images/<ville>/<id>/<id>_p1.webp [<photo2> …_p2.webp]`
  (webp, largeur max 1600 px, qualité 80, « saadconcours.space » en diagonale discrète + étiquette
  en bas à droite, posée sur une bande blanche ajoutée sous la feuille pour ne jamais masquer le
  sujet — précédent : MRH Aïn Sebaâ 2022, options de la Q26 cachées). Toujours partir de la photo
  d'origine, jamais d'un webp déjà filigrané. `--recadrer` ne rogne pas le côté où la feuille sort
  déjà du cadre (le texte y touche le bord).
  Photo d'une feuille posée sur une table ou prise de travers : ajouter `--rotation=90` (ou 180,
  270, sens horaire) et `--recadrer` (ne garde que la feuille). Vérifier le résultat sur un aperçu :
  une colonne coupée = feuille trop ombrée, ajuster le seuil « papier » du script
  (précédent : AIF Aïn Chock 2026).
  Nom : `<id>_p1.webp`, `<id>_p2.webp`… dans `public/images/<ville>/<id>/`.
- Ne garder que les pages du sujet (pas les logos, pubs, bannières du site source).
- Scans repris d'un autre site (avec son accord), qui portent son filigrane : depuis le 2026-10-04,
  `node scripts/nettoyer-scans.mjs public/images/<ville>/<id>/<id>_p1.webp […]` écrase le fichier
  par une version nettoyée puis filigranée : fond égalisé en niveaux de gris, filigranes clairs ou
  colorés effacés, ligne « www.fsjesmaster.com » repérée par comparaison au modèle
  `scripts/nettoyer-scans.fsjesmaster.png` puis blanchie, recadrage, puis `filigraner()`.
  Les images qui portent déjà l'étiquette saadconcours.space sont ignorées (pas de double filigrane).
  Relire les zones effacées (le script les affiche) : une ligne du sujet effacée → `"bande": false`
  dans `scripts/nettoyer-scans.exceptions.json` ; une marque floue ratée et vérifiée à l'œil →
  `"seuilBande": 0.33`. Limites : un filigrane en diagonale aussi foncé que le texte reste visible
  en gris clair (seuil 238 ; plus bas, le texte fin des QCM disparaît, précédent CCA Agadir 2019).
  **Texte trop clair** (photo grise, petite ou agrandie, et surtout avec un `seuil` abaissé) : le script
  ne rend noir que ce qui est plus sombre que `noir` (60 par défaut), le reste sort gris pâle. Monter
  `"noir": 170` dans les exceptions fonce l'encre sans faire revenir le filigrane (au-dessus de `seuil`,
  tout reste blanc). Toujours comparer l'aperçu à la photo : le texte doit être aussi noir que l'original
  (précédent : EICSU FEG Marrakech 2026, jugé « très éclairé » après publication).
  Passage de 2026-10-04 : 684 scans traités, environ 460 marques fsjesmaster effacées, et une
  centaine encore visible (marque collée au texte, petite ou très floue).
  **Ne pas passer `nettoyer-scans.mjs` sur mes propres photos sans filigrane tiers** : son seuil dur
  (238) blanchit le texte fin et les zones ombrées (précédent : GFC Aïn Sebaâ 2026, Q25–Q26 effacées,
  refait le 2026-10-06). Pour une photo de téléphone (ombre, fond de tissu, petite résolution) :
  niveaux de gris, fond égalisé (division par le fond médian/flou à 1/8), courbe douce
  (papier ≥ 0,95 → blanc, ≤ 0,50 → noir, gamma 1,2), netteté σ 1 ; bords sombres reliés au cadre
  effacés ; tissu ou feuille voisine blanchis par un polygone tracé à la main autour de la feuille ;
  redresser l'inclinaison (`rotate` sur fond blanc) ; puis `filigrane-scans.mjs`.
- Photos qui portent le filigrane d'un tiers (ex. « Prof … whatsapp ») **et** des annotations au
  stylo bleu d'un ancien lecteur (soulignements, ratures, chiffres en marge) : même script, avec
  `"encre": true` (efface le stylo bleu) et, sur une photo nette, `"seuil": 200` (filigrane gris plus
  foncé que d'habitude) dans `nettoyer-scans.exceptions.json`. Photo collée dans le chat : la copier
  dans le scratchpad sous le nom `<id>_pN.webp`, puis
  `node scripts/nettoyer-scans.mjs --source=<scratchpad> public/images/<ville>/<id>/<id>_pN.webp`
  (`--sortie=<dossier>` pour un aperçu avant d'écrire). Limites : un stylo qui raye une ligne du sujet
  emporte le haut des lettres, et un stylo noir ne se distingue pas de l'encre imprimée. Reconstituer
  ces passages sur la copie, avant nettoyage, avec les glyphes intacts du même scan (même date ou même
  mot ailleurs sur la page, recalés sur la ligne de base). Un trait de tableau coupé se redessine à
  partir de sa partie intacte ; blanchir les cellules vides où le lecteur a écrit (précédent : AIFF
  Kénitra 2025).
- Pièges vus le 2026-12-04 (lots de 26 concours) :
  - avec `--source=…`, toujours passer le chemin complet `public/images/<ville>/<id>/<id>_pN.webp`.
    Un nom nu écrit l'image nettoyée à la racine du dépôt et laisse le scan brut dans `public/` ;
  - photo teintée (bleue, violette) annoncée « déjà fait » : refaire la source en niveaux de gris à
    partir du canal rouge (`extractChannel("red").normalise({lower:1,upper:55})`), puis relancer ;
  - la bande automatique du bas peut avaler une ligne de texte : `"bande": false` et une zone
    `effacer` serrée autour de la marque, mesurée sur une grille posée sur la photo d'origine ;
  - scans wadifa-info.com : recadrer d'abord le bandeau vert du bas (« wadifa-info.com ») ; ensuite
    le script efface bien le fond (tissu, main qui tient la feuille).
- Pièges vus le 2026-12-17 (articles fsjesmaster de 2024) : la marque noire « www.fsjesmaster.com » est
  posée **en milieu ou en bas de page, sur les dernières lignes du sujet**, et la bande automatique ne la
  voit pas (MSDG Agdal 2024, FBA Meknès 2024). La masquer sur la photo d'origine par un rectangle de la
  couleur du papier, puis recomposer en Times les mots qu'elle cachait s'ils sont lisibles en partie
  (MSDG p2 « D. Nulle », p5 « tampon ; », « initial ; »). Bandeau jaune fsjesmaster d'une seule colonne
  (CCA El Jadida 2022) : le masquer, ne pas rogner toute la largeur, l'autre colonne continue dessous.
  Toujours contrôler le bas de chaque page sur une planche d'aperçus avant d'écrire dans `public/`.

- Filigranes que `nettoyer-scans.mjs` ne voit pas (précédent : 23 concours de Fès, 2026-10-05) :
  « masterfsjes.blogspot.com » **rose** avec un liseré sombre, « www.fsjesmaster.com » en lettres
  **blanches** au milieu de la page, ou en noir gras posé dans un blanc du sujet. Les effacer sur la
  photo d'origine **avant** `nettoyer-scans.mjs --source=…` : pixels roses (r > 120, r − g > 45) ou
  lettres plus claires que le papier, plus leur liseré à 3 px, remplacés par la couleur du papier
  voisin (70e centile, jamais du blanc pur : la photo est grise et un aplat blanc laisse un cadre).
  Seuil du liseré **relatif au papier** (0,72 × papier) : un seuil fixe rate les photos sombres.
  Ne jamais élargir le masque au-delà de 3 px : sur une ligne du sujet, il emporte les mots.
  Marque noire dans un blanc : rectangle serré, rempli de la couleur du papier. Diagonale grise
  restante : `"seuil": 200` dans les exceptions.
- Filigrane en lettres **blanches opaques** posé sur le texte (« Prof … », « whatsapp : 06… ») et logo
  dans un cadre blanc (« L'Agrégé ») : le texte dessous est perdu. `node scripts/recomposer-scan.mjs
  <photo> <scratchpad>/<id>_pN.webp scripts/recomposer-scan/<id>_pN.json` efface les lettres (seuil
  relatif au papier mesuré au-dessus et au-dessous, **jamais** `papier + 10` seul : le fond d'un tableau,
  plus clair que la page, part avec), vide les cellules et lignes touchées, redessine les traits de
  tableau, puis **recompose le texte caché en Times New Roman** (police des sujets FSJES) : ligne de base,
  longueur et inclinaison mesurées sur la photo (`largeur`, `angle`). Ne recomposer qu'un texte lisible en
  partie ou certain (titre, consigne) ; sinon `[illisible sur le scan]` dans l'énoncé. Logo sur un
  encadré tramé : `trame` (répète un morceau de fond sans texte), pas un aplat. Ensuite
  `nettoyer-scans.mjs --source=<scratchpad>`. Précédent : CCA FSJES Fès 2024 (titre du tableau A,
  « Soldes Débiteurs », lignes 1 du T.A.F).

### C1 — Ajouter N concours depuis internet
0. **Réserve d'abord : `concours left.md`** (racine du dépôt). « ajoute N concours » (avec ou sans
   filtre ville / master / année) = prendre les N premières lignes non cochées de ce fichier qui
   correspondent au filtre, **du haut vers le bas** (section 1 = 2018 → 2024 d'abord), sans relancer de
   recherche web. La ligne donne la source : passer directement à l'étape 3 (contrôle anti-doublon,
   surtout le recoupement du texte d), puis 5 → 8. Après l'ajout : cocher et déplacer chaque ligne
   dans « Déjà ajoutés » avec son `id`, ou dans « Écartés » avec la raison, et mettre à jour le
   compteur « Reste ». Ne faire les étapes 1-2 (recherche web) que si la réserve n'a plus assez de
   sujets pour le filtre, ou sur « cherche d'autres concours » : les trouvailles vont alors **dans
   `concours left.md`** (section de la bonne période), puis on présente la liste.
   **fsjesmaster bloqué** : si ses pages renvoient la page Google « trafic exceptionnel » (curl comme
   Chrome, cas du 2026-12-16), ne pas chercher à la contourner. Prendre les lignes suivantes d'une autre
   source (wadifa-info.com : scans en `/content/modeles/<n°>/page_01.jpg`, bandeau vert du bas à rogner
   avant `filigrane-scans.mjs`), laisser les lignes fsjesmaster non cochées et le dire dans le compte rendu.
   Chercher d'abord **la même ligne** chez wadifa : depuis décembre 2026 son catalogue
   (`/fr/modeles-concours/acces-master-doctorat`, réf. 5850 à 6125) reprend beaucoup de sujets de la réserve
   (10 sur 10 le 2026-12-21). Vérifier que la copie est complète (« page 1/4 », fin de phrase, dernière
   question) : deux y étaient tronquées. Scans pâles : agrandir ×2 et foncer avant `filigrane-scans.mjs`.
   Le titre wadifa peut se tromper d'année : comparer le scan aux fiches de la même faculté (le « MIIEL
   2024-2025 » était le scan de `2023_Rabat_FSJESAgdal_MIIEL`).
1. **Inventaire** : charger `concours.json`, lister les `source` (URLs) et les couples
   (établissement, master, année) déjà présents.
2. **Collecte** : sources par ordre de préférence : `fsjesmaster.com`, puis `economie-gestion.com`,
   `almaster-maroc.com`, autres. Méthode éprouvée pour fsjesmaster (Python absent de ce poste →
   tout en Node/curl, dans le scratchpad) :
   - index complet : `https://www.fsjesmaster.com/feeds/posts/default?alt=json&max-results=150&start-index=N`
     (N = 1, 151, 301… ≈ 855 articles) ; filtrer les titres « Concours / Exemple » + mots-clés de la filière ;
   - dans chaque page, le sujet est dans `<div class="pS post-body …">` ; ne garder que les `<img>`
     `blogger.googleusercontent.com` en **portrait** (`data-original-width/height` < 0,85 : les carrés
     sont des vignettes de couverture) et remplacer le segment de taille (`/s320-rw/`, `/w…-h…/`) par
     `/s0/` pour la pleine résolution ;
   - page qui répond par une redirection « google.com/sorry » (limitation de débit) : réessayer avec
     `?m=1` et un User-Agent de navigateur. Pour ces articles, le flux JSON ne donne qu'un résumé ;
   - certains articles n'ont que le texte du sujet (pas de scan) : acceptables, `images: []`, à
     défaut de mieux ;
   - écarter les sélections de **doctorat** et les pages « Correction du concours » sans énoncé.
   Autres sources (précédent : recherche CCA Aïn Chock, 2026-10-03) :
   - **Studocu** : curl et WebFetch ne voient qu'une page anti-robot. Ouvrir le document dans le
     navigateur intégré : le texte de chaque page est dans `div.pf` > `div.t` (le lire par
     `textContent`, `innerText` est vide). Les fonds `bg*.png` ne contiennent que les filets, pas
     de scan → `images: []`. Le titre Studocu peut se tromper d'année : se fier à l'en-tête ;
   - blog disparu (ex. fsjesmaroc.info) : passer par `archive.org/wayback/available?url=…` ;
   - **mesconcours.ma** ressaisit des sujets sans scan et mélange des reconstitutions : son
     « CCA Aïn Chock 2022/2023 » est la reconstitution non officielle déjà en base
     (`…_CCA_Entrainement`). Ne rien en tirer sans scan ou autre source qui le confirme.
3. **Priorités par défaut** si je ne filtre pas :
   1. **sous-filières** les moins couvertes : compter `filiere` par sous-filière de
      `lib/taxonomy.js` (beaucoup d'anciennes entrées ont un `filiere` hors taxonomie : les
      rattacher par leur `categorie` et leur intitulé) ;
   2. années récentes d'abord, en couvrant 2010 → 2025 si je le demande ;
   3. villes / facultés peu couvertes (Oujda, Fès, Tanger, Tétouan, Béni Mellal, El Jadida, Settat…).
   **Contrôle anti-doublon obligatoire, avant rédaction** : (a) URL source déjà présente dans un
   champ `source` ; (b) même `id` ; (c) même ville + même année + intitulé de master proche ;
   (d) recoupement du texte : 5-grammes d'une phrase caractéristique de l'énoncé comparés à tous les
   `enonce_md` (> 30 % = doublon). Un score élevé entre deux **sessions différentes** d'une même
   faculté peut venir d'une trame recyclée (même cas, autres montants) : comparer montants et questions
   avant de conclure. S'il s'agit bien de deux épreuves distinctes, garder les deux et le signaler dans
   la fiche (précédent : CCA Aïn Chock 2017 et 2019 formation initiale, 55 % de texte commun).
   Attention aux épreuves communes (Meknès, Kénitra) : le sujet
   général peut déjà exister dans une entrée d'un autre master — c'est l'épreuve de **spécialité**
   qui décide.
4. Écarter : sujets illisibles, simples annonces d'inscription, listes de résultats, doublons.
   Si moins de N sujets valides existent, livrer ce qui existe et le dire.
5. Pour **chaque** sujet retenu : télécharger les scans → effacer les filigranes d'autres sites
   (fsjesmaster surtout) et filigraner saadconcours.space (§ Scans, règle absolue) → lire les images →
   transcrire `enonce_md` → rédiger `corrige_md` (§ formats ci-dessus) → remplir tous les champs.
6. Écrire les N entrées dans `concours.json` + les miroirs `extraits/<id>.md` et
   `corriges/<id>.md` (copie exacte de `enonce_md` / `corrige_md`, terminée par `\n`).
7. Contrôles : chaque `id` unique, `filiere` ∈ taxonomie, `categorie` cohérente, chaque image
   référencée existe sur disque et ne montre aucun filigrane autre que saadconcours.space (vérifié
   à l'œil, page par page), miroirs identiques au JSON, `git diff --numstat` de
   `concours.json` = ajouts seulement, JSON valide. Rendu : passer `enonce_md`/`corrige_md` dans
   `marked` (lignes `|…|` non converties en `<table>` = tableau cassé). QCM : `node scripts/audit-qcm.mjs <id>`
   ne doit lister le sujet nulle part (règle de [C10](#c10--mise-en-forme-des-qcm-options-en-cases)). **Avec `GITHUB_TOKEN`
   défini, `npm run dev` ne montre pas les nouvelles fiches** : le site lit alors les données sur
   `raw.githubusercontent.com`, et elles n'apparaissent qu'après le push. Sans jeton (cas de ce poste
   en septembre 2026), `dev` et `build` lisent le dépôt local : `npm run check` contrôle alors les
   nouvelles pages avant le push.
8. Fin de recette (§1.5). Message : « Ajoute N concours … » + liste (master, faculté, année, format d'épreuve).

### C2 — Ajouter un concours fourni (photo, PDF, lien)
Comme C1 étapes 5 → 8, à partir du fichier ou du lien que je donne. Si des infos manquent sur le
sujet (année, faculté), les déduire de l'en-tête ; à défaut, **demander**.
- Photos collées dans le chat : seules celles du **premier message** sont enregistrées sur disque
  (dossier `images/` de la session). Celles envoyées en cours de tâche ne sont lisibles qu'à l'écran :
  transcrire quand même, `images: []`, et le signaler dans `notions_cles` et le compte rendu
  (précédent : AIF Aïn Chock 2025, questionnaires B et C). Pour publier les scans, me demander
  de déposer les fichiers (ex. dans `C:\Users\saad\Downloads`) puis les filigraner.
- **PDF scanné** : sur ce poste, `Read` ne lit pas les pages d'un PDF (pdftoppm absent), et un chemin
  accentué du Bureau (« Document numérisé 23.pdf ») peut être introuvable pour lui. Copier le PDF dans
  le scratchpad avec un joker Bash (`cp ~/Desktop/Document\ num*23.pdf …`), puis extraire en Node les
  flux `/Subtype /Image` en `DCTDecode` (un JPEG par page, `/Length` donne la taille) et les lire.
  Scan à plat sans filigrane tiers : `filigrane-scans.mjs --recadrer` directement sur ces JPEG
  (précédent : LCI FP Larache 2025).
- **Sujet déjà en base** (même faculté, master, année, mêmes questions) : ne pas créer de doublon.
  Compléter la fiche existante : remplacer ses scans par les photos fournies (filigranées, recadrées ;
  surtout si les anciens portent le filigrane d'un autre site), relire l'énoncé, rédiger le corrigé
  s'il manque. Vérifier aussi le miroir `corriges/<id>.md` : il peut contenir un brouillon absent
  du JSON (précédent : MRH Aïn Sebaâ 2022).
- Faculté absente de l'en-tête : la déduire des questions reprises d'une session déjà en base
  (précédent : MRH Aïn Sebaâ 2025, Q41 à Q50 identiques à 2018 et 2023) ou du master déjà rattaché
  (AIF → Aïn Chock), et le dire dans le bandeau du corrigé.
- Ne pas mentionner le questionnaire (A, B…) quand une seule version de la session est en base,
  sauf demande.
- Plusieurs questionnaires (A, B, C…) d'une même session = textes différents → une fiche chacun
  (`…_AIF`, `…_AIF2`), chacune renvoyant à l'autre dans `notions_cles`.

### C3 — Rédiger ou refaire un corrigé
- `corrige le concours X` : relire les scans **et** `enonce_md`, rédiger/refaire `corrige_md`,
  mettre à jour `corriges/<id>.md`.
- `ajoute les corrigés manquants` / `ajoute N corrigés` : lister les entrées sans `corrige_md`,
  traiter en priorité les plus récentes et les QCM/exercices chiffrés (les plus demandés).
- Tous les calculs vérifiés ; incohérences du sujet signalées dans le corrigé.

### C4 — Corriger un énoncé / un extrait
1. Rouvrir les scans de `images` et comparer ligne à ligne avec `enonce_md`.
2. Corriger fautes de transcription, chiffres, numérotation, tableaux, questions manquantes.
3. Mettre à jour `extraits/<id>.md` ; si un chiffre corrigé change une réponse, mettre aussi à jour
   `corrige_md` + `corriges/<id>.md`.
4. Commit : « Corrige l'énoncé du concours <master> <faculté> <année> » + liste des corrections.
- `vérifie tous les extraits` : contrôle mécanique d'abord (miroir `.md` ≠ JSON, énoncé vide,
  images manquantes), puis relecture des cas suspects.

### C5 — Modifier un concours
Appliquer la modification demandée à l'entrée ; si `enonce_md` ou `corrige_md` change, réécrire
le miroir correspondant ; si `id` ou `ville` change, déplacer le dossier d'images et mettre à jour
`images`.

### C6 — Supprimer un concours
1. Retrouver l'entrée (par `id`, ou par description → **montrer l'`id` trouvé avant de supprimer**
   s'il y a plusieurs candidats).
2. Retirer l'entrée de `concours.json`, supprimer `extraits/<id>.md`, `corriges/<id>.md` et
   `public/images/<ville>/<id>/`.
3. Chercher les liens vers `/concours/<id>` dans `blog.json` et les signaler/corriger.
4. L'URL était indexée : ajouter `/concours/<id> /concours/<id gardé ou page liste> 301` dans
   `public/_redirects` (redirection servie par Cloudflare avant le Worker, jamais un `redirect()` Next).
   **Ses scans aussi** : une règle par image, `/images/<Ville>/<id>/<id>_pN.webp` vers la même page
   de la fiche gardée (ou vers la fiche si elle a moins de pages), chemin encodé (`Mekn%C3%A8s`) —
   Googlebot-Image redemandait encore les scans des 12 doublons un mois après (404, 2026-10-22).
5. Commit : « Supprime le concours <id> » + raison.

**Doublons** (`supprime les doublons`) : ne jamais se fier au seul titre. Un doublon = même
épreuve publiée deux fois : scans identiques octet pour octet (hash), même URL source, énoncé
recouvert à > 75 % (bardeaux de 5 mots). Des masters d'une même faculté qui partagent **une**
page de tronc commun (Meknès 2022/2023) ne sont pas des doublons, ni deux sujets de même titre
dont les textes diffèrent (`SD_…AinChock_CCA` / `CCA2`). Une session qui reprend une partie des
questions d'une autre année n'est pas un doublon non plus : on la garde (décision du 2026-10-11). Garder la fiche au corrigé le plus
complet et à la source la plus précise ; montrer la liste avant de supprimer (précédent :
12 doublons supprimés le 2026-09-26).

### C7 — Concours blanc
- Construit à partir de l'**analyse de fréquence** des modules sur les sessions réelles du même
  master en base (précédent : `2026_Rabat_FSJESAgdal_GFCF_ConcoursBlancSaadConcours`).
- `id` : `<annee>_<Ville>_<Etab>_<Master>_ConcoursBlancSaadConcours`, `source` :
  `- Sujet original conçu par SaadConcours (pas un sujet officiel de la <fac>) : …`, `images: []`.
- Même format de questions que le vrai concours (QCM, barème, durée), corrigé complet.
- Mettre à jour l'article de blog de préparation du master s'il existe.

### C8 — Nettoyer / normaliser la base concours
Problèmes connus : villes en double (`Meknes`/`Meknès`, `Kenitra`/`Kénitra`, `Tetouan`/`Tétouan`,
`ElJadida`/`El Jadida`, `BeniMellal`/`Béni Mellal`), plusieurs orthographes d'un même établissement
(Aïn Sebaâ), `difficulte` vide.
1. Produire d'abord un **rapport** (valeurs distinctes + nombre d'entrées) et le montrer.
2. Après accord : normaliser `ville`/`etablissement` **sans changer les `id`** ni les chemins
   d'images (les chemins restent valides tels quels).

### C10 — Mise en forme des QCM (options en cases)
**Le design de référence** : `/concours/2026_Rabat_FSJESAgdal_GFCF_ConcoursBlancSaadConcours`, où
chaque proposition est une case encadrée avec sa lettre (`li.qcm-opt`, styles `.enonce-content
li.qcm-opt` dans `app/globals.css`). Ce n'est pas une mise en page à écrire à la main : la fiche
(`app/concours/[id]/page.js`) passe l'énoncé dans `formatQCM(md, { tagChoices: true })` puis
`markQcmOptions` (`app/_shared/concoursFormat.js`), qui encadrent automatiquement les options d'un
sujet reconnu comme QCM. **Le travail consiste donc à écrire l'énoncé dans un format que le
formateur reconnaît** (règle « QCM » du § Format de `enonce_md`), jamais à ajouter du HTML.

Ce que le formateur reconnaît (depuis le 2026-10-06) :
- options lettrées `a)` `A)` `a.` `a:` `a -`, une par ligne, ou plusieurs sur une ligne quand il y en a
  au moins trois (« a) … b) … c) … ») ; lignes vides entre options acceptées (précédent : GFC Aïn
  Sebaâ 2025, options séparées par des lignes vides, **0 case** sur la fiche avant correction) ;
- un sujet est un QCM s'il a au moins 5 jeux de 3 options ou plus ; ses questions à deux
  propositions (Vrai / Faux, a/b) sont alors encadrées aussi, sauf en retrait (sous-questions
  d'exercice) ;
- lettres dans le désordre (« c, e, d, b, a ») ou suite d'une question précédente (« e, f, g, h »)
  acceptées. Une lettre qui se répète ouvre un nouveau jeu (précédent : MRH Aïn Sebaâ 2025 Q43,
  « a, A, B, C » imprimé ainsi, la première option reste hors case).

Recette `fais le design du QCM X` / `c'est un QCM` (souvent avec l'en-tête d'un sujet collé) :
1. Retrouver la fiche (établissement, master, année), `node scripts/audit-qcm.mjs <id>`.
2. Fiche listée en « QCM sans cases » : réécrire les options au bon format. Cas déjà rencontrés :
   options séparées par « / » sur la ligne de la question (CCA Souissi 2020), cases ☐ (Marketing
   ENCG El Jadida 2023), tirets sans lettre et options en tableau `| a. … | b. … |` (Actuariat ENCG
   Casablanca 2022 ; attention aux puces qui ne sont pas des options, ex. « aux conditions
   suivantes : - 12 % … »), **options absentes de l'énoncé** (Actuariat Aïn Sebaâ 2017 : les relire
   sur les scans, recette C4). Garder les lettres du sujet. Numéros de question en `**N.**` plutôt
   qu'en `N.` en début de ligne (sinon Markdown en fait une liste numérotée).
3. Fiche listée en « options hors case » : regarder chaque ligne affichée. Deux options collées
   sur une ligne (« a) Oui  b) Non ») → une par ligne. Sous-questions d'exercice en retrait, sujet
   tronqué (une seule option) : normal, ne rien faire.
4. Si des lettres apparaissent ou changent, relire le corrigé (JSON **et** `corriges/<id>.md`, qui
   peut porter un corrigé absent du JSON) : il doit citer les bonnes lettres. Un corrigé rédigé
   sans les options peut citer des lettres fausses (précédent : Actuariat Aïn Sebaâ 2017, refait).
5. Contrôle de rendu sans serveur : `formatQCM` + `marked` + `markQcmOptions` sur l'énoncé, compter
   `class="qcm-opt"`. Le `npm run dev` d'une autre conversation qui tourne dans le même dossier
   partage `.next` : un second serveur y renvoie des 404/500 sur les fiches ; ne pas l'arrêter, faire
   le contrôle en Node (bundle `esbuild --loader:.js=jsx`, les modules de `app/_shared` importent du JSX).
6. Fin de recette (§1.5). Commit : « Met en forme le QCM <master> <faculté> <année> » + ce qui a
   été réécrit.

`mets en forme tous les QCM` : `node scripts/audit-qcm.mjs` sur toute la base, traiter chaque fiche
listée comme ci-dessus. Restent normalement listées (vérifié le 2026-10-06) : 5 études de cas
(Finance et Banque Marrakech 2019, Économétrie Aïn Chock 2023, DEIP Mohammedia 2018, Management
Logistique Tétouan 2019, Finance ENCG Settat, dont le QCM final n'a que 2 questions retrouvées).
Si une règle du formateur change, la mesurer avant/après sur toute la base (nombre de cases par
fiche) : aucune étude de cas ne doit passer en QCM.

### C12 — Concours de l'enseignement (Taalim) — supprimé
**Espaces ENCG et Taalim supprimés le 2026-10-29** (« delete ENCG and Taalim section, they are unused,
keep Droit — la FSJES, c'est l'économie-gestion et le droit »). Pages, console, données (`encg.json`, les
4 sujets Taalim et leurs scans), niveaux `post_bac` / `taalim` et catégorie ENS retirés ; anciennes adresses en
301 (`public/_redirects`). Les sujets de **Master** passés dans une ENCG restent des concours de Master (C1).
**Le TAFEM a été rouvert le 2026-12-22** (`/tafem`) : « ajoute un sujet TAFEM » suit X2 (`recettes/site.md`).
Une demande « ajoute un cours ENCG » ou « ajoute un sujet Taalim » : **ne pas recréer l'espace**, le signaler et
demander. Un sujet de Master d'une ENCG suit C1/C2.
