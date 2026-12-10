<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> R. Réseaux sociaux : R1 (carrousels). Vidéos : `promo-video/BANQUE_PROMPTS_VIDEO.md`.
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

## R. RÉSEAUX SOCIAUX

### R1 — Carrousels Instagram / Facebook des concours
Format validé le 2026-10-04 : **l'extrait est donné dans le post, le corrigé reste sur le site.**
- Outil : `/admin/social` → rail « Sujet » → type « Concours », post « Carrousel » (code :
  `app/admin/_features/social/carousel.js`). Toutes les images en portrait 1080×1350.
- Carrousel : 1) l'affiche du studio ; 2) le sujet, **au choix « Scans » (par défaut depuis le
  2026-10-06 : les pages scannées `images` du sujet original, entières sur une feuille) ou
  « Énoncé »** (`enonce_md` remis en page sur des feuilles blanches) — bascule en haut de
  l'aperçu, gardée dans le style (`style.source`) et suivie par le robot ; sans scan on retombe
  sur l'énoncé et inversement ; **8 pages au maximum** ; 3) une image finale « Cherche sur
  Google : saadconcours <sigle> <fac> <ville> <année> » (`googleQuery()` dans `captions.js`).
- Sujet trop long : **pas de découpage en plusieurs posts.** Énoncé : on coupe au dernier début
  de partie (exercice, dossier, question numérotée…) qui tient dans les 8 pages ; scans : les
  N premières pages. L'image finale dit alors « La suite du sujet et le corrigé détaillé ».
- Texte du post : pas de lien. Instagram ne le rend pas cliquable (« lien dans la bio »), et
  Facebook montre moins les posts qui sortent de Facebook : le lien suivi (UTM) va **en premier
  commentaire** (`facebook-premier-commentaire.txt`).
- **Publication sur clic, jamais sans permission** (ajoutée le 2026-10-04) : l'admin coche
  des concours dans la liste (20 max par envoi), clique « Relire et publier N » : la fenêtre
  de relecture montre le texte Instagram et Facebook de chacun, **modifiable un par un**, avec
  le ton et la fin de texte communs, puis « Maintenant » ou « En série » (un toutes les N
  heures). Un texte retouché part tel quel ; les autres sont écrits par le robot. Aussi « Publier sur Instagram +
  Facebook » et « Programmer » pour le concours affiché. **Rien ne choisit ni ne publie de
  concours sans ce clic** : pas de lot automatique. Ces boutons ne font que mettre des entrées
  `auto: true` dans la file KV (`/api/admin/social/publish`, une seule requête Worker).
- **Suivi** : dans la liste, filtre « À publier / Publiés / Tous », compteur « X / Y
  publiés », et une pastille par concours : ✓ IG FB (avec les dates), ⏳ en cours, ⚠ échec.
  La confirmation prévient si un concours coché a déjà été publié. Le travail est fait par `.github/workflows/social-publish.yml`
  (toutes les 15 min, gratuit, dépôt public) avec `scripts/social/publier.mjs` : dessin des
  JPEG sur le runner, hébergement sur la branche `social-media` (réécrite à chaque passage),
  envoi à l'API Meta, puis statut `published` ou `failed` + motif dans la file (onglet
  « Planning & historique », bouton « Réessayer »).
- **Règle : zéro charge Cloudflare.** Rien de lourd dans le Worker. Pas d'images servies par
  le site, pas de boucle de requêtes depuis l'admin (une requête par clic, même pour un lot).
- Secrets GitHub requis : `META_PAGE_ID`, `META_PAGE_TOKEN` (jeton de Page longue durée,
  permissions `pages_manage_posts`, `pages_read_engagement`, `instagram_basic`,
  `instagram_content_publish`), `KV_REST_API_URL`, `KV_REST_API_TOKEN` (les mêmes que pour le
  Worker), `META_IG_USER_ID` facultatif. Sans eux, le workflow s'arrête en quelques secondes.
- Tester le dessin en local : `npm i --no-save --no-package-lock --prefix .social @napi-rs/canvas@0`,
  empaqueter avec esbuild comme dans le workflow, puis `node .social/publier.mjs render <id>`.
- ZIP (publication à la main via Meta Business Suite) : toujours possible, un dossier par
  concours : `01.png…`, `instagram.txt`, `facebook.txt`, `facebook-premier-commentaire.txt`.
- **Réserve (2026-11-01)** : la file du Studio (`admin:social:plan`) ne garde que les 3 jours à venir et le mois écoulé, car à 380 entrées `/api/admin/social` tombait en 1102 quatre fois sur cinq. Une date plus lointaine va dans `admin:social:reserve` (ZSET), le publié de plus d'un mois dans `admin:social:done` (HASH), et le robot fait passer les entrées de l'un à l'autre à chaque passage (`lib/socialReserve.mjs`, `ranger()` dans `publier.mjs`). Le plafond de 400 ne se rencontre donc plus, et un gros lot peut partir d'un coup. Un contenu renvoyé après un 503 retombe sur la même ligne de la réserve ; pour une date proche, relire la file avant de renvoyer.
- **Cahiers, cours, articles** : le robot publie aussi `kind` `boutique`, `cours` et `blog`, en post à une image (boutons « Programmer » et « Publier » du Studio, ou `kind` dans `/api/admin/social/publish`). Cahier : l'affiche de la boutique, jamais un autre visuel. Cours et article : le visuel du Studio au format portrait. Texte : `linkCaption`, lien en bio ou en premier commentaire. Tester : `node .social/publier.mjs render boutique:<id>`. Ne pas programmer un cours qui a des écarts connus avec son cahier.
- Les nouveaux concours n'exigent rien de plus : ils entrent dans le prochain lot programmé.
- **Arabe sur les posts (corrigé le 2026-11-08)** : le robot n'avait que Roboto, les masters de droit sortaient en carrés vides. Le workflow installe `fonts-noto-core` et `fonts-dejavu-core`, `FONT` (`visual.js`) nomme « Noto Sans Arabic » et « DejaVu Sans », un énoncé ou un tableau arabe se pose de droite à gauche (`isRtl`, `drawLine` de `carousel.js`). Tester le rendu comme sur le runner : `SOCIAL_FONTS_DIR=<dossier avec seulement Roboto, Noto Sans Arabic, DejaVu Sans> node .social/publier.mjs render <id> enonce`.
- **Planning reconstruit le 2026-11-08** (« programme beaucoup de posts, avec les modèles du Studio ») : réserve vidée puis renvoyée en lots par `/api/admin/social/publish` (un appel par type et thème, 60 au plus), depuis la console ouverte (`fetch` avec la session admin ; sauvegarde des ids dans le `localStorage` de la console, clé `sc_reserve_backup_2026-11-08`). Créneaux (UTC) : concours 19:00 chaque jour, cours et articles en alternance 12:00, cahiers 20:30 chaque jour jusqu'au 25 janvier (S1, S3, S5 mêlés), puis tous les 3 jours jusqu'au 15 juin (S2 compris). Thèmes tournants : master `brand/ocean/nuit/emeraude/rose`, droit `noir/emeraude/nuit`, licence d'excellence `ocean/brand/nuit`, cours à la couleur du semestre (badge GRATUIT), articles `nuit/clair/rose/ocean` ; motifs `vagues/halo/points/grille`. Cahiers : ton `question/motivant/info` (jamais `urgent` : il annonce une « offre limitée » qui n'existe pas) et fin de texte avec le numéro WhatsApp.
- Un même contenu programmé deux fois avec le même `design` et le même thème n'a qu'**une** ligne dans la réserve (membre `kind|design|thème|id`) : pour répéter un cahier, changer le `design` (champ `round`).

---
