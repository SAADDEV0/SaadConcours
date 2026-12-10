# SaadConcours

Site Next.js (Cloudflare Workers) de sujets de concours Master, cours FSJES/Bac, QCM et blog.
Présentation et règles d'hébergement : `README.md`.

**Carte vivante du site** : `CARTE_DU_SITE.md` (+ `CARTE_DU_SITE.html`) dit quelle section possède
quelles pages, données, code, écrans admin et recettes, et comment les sections se parlent.
Skills : `carte-du-site` (carte, « où est X », mise à jour), `impact` (avant de toucher du code
partagé : ce que ça casse), `point` (où on en est, quoi faire ensuite).

## Banque de prompts — à lire avant toute tâche de contenu

Les demandes courtes sur le contenu (« ajoute 10 concours », « corrige l'énoncé de X »,
« ajoute le cours Y », « ajoute une évaluation », « ajoute un article », « supprime X »,
« état des lieux », « publie »…) sont des commandes définies dans **`BANQUE_PROMPTS.md`**
(sommaire + règles communes §1 + P1) ; chaque recette vit dans **`recettes/<fichier>.md`**.

Dès qu'une demande porte sur des concours, extraits, corrigés, cours (FSJES ou Bac),
évaluations/QCM, articles de blog, news, suppression ou publication :
1. lire `BANQUE_PROMPTS.md` ;
2. trouver la recette dans le sommaire, puis lire **seulement** son fichier `recettes/…`
   (et ceux que son en-tête dit de lire aussi) — jamais tous les fichiers de `recettes/` ;
3. l'exécuter de bout en bout, sans redemander ce que la recette définit déjà.

Si une nouvelle façon de faire est validée en cours de route, mettre à jour la recette dans
son fichier `recettes/…` (ou §1 de `BANQUE_PROMPTS.md` si c'est une règle commune).

**PDF des cahiers de préparation : un seul stockage, le Drive saadconcours.space@gmail.com**
(bibliothèque de l'app EnvoiPdf). Tout nouveau cahier ou nouvelle édition y va directement avec
`node tools/cahier-drive.js "<pdf>" "<nom boutique>"` (dans `Desktop\EnvoiPDF`) ; aucune copie dans
`G:\My Drive\pdf`, `Desktop\PDF` ou `EnvoiPDF\cahiers`. Détails : `recettes/boutique.md`, V1.

## Vidéos animées (Reels / TikTok / Facebook)

Toute demande de vidéo (« on commence une vidéo sur … », « voilà l'audio », « done » après un
script, retouche ou publication d'une vidéo) suit **`promo-video/BANQUE_PROMPTS_VIDEO.md`**.
Règle clé : pour une nouvelle vidéo, donner d'abord le script ElevenLabs v4 (darija + tachkil) + réglages, puis
**s'arrêter** jusqu'à ce que l'audio soit fourni ; ensuite seulement fabriquer la vidéo en **9:16 seulement** (16:9 sur demande). Avant tout, lire les
**règles générales R1-R7** en tête de ce fichier : format Reel, durée 50 s-1 min 10, darija + tachkil,
couleurs du site, type de sujet (cours / promotion / actualité / loi) avec son montage et son audio.
Pour **tout script ou toute idée de vidéo**, lire aussi **`promo-video/GUIDE_SCRIPT.md`** (comment parlent
les Marocains, accroches, contenus qui font 100K+ vues, montage, légende, vérification finale).
Pour une vidéo en **« style v2 » / « ut style »**, suivre aussi **`promo-video/STYLE_UT_V2.md`** (« UT v2 — Encre & Écran »).
