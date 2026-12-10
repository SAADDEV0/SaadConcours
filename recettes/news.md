<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> N. News (concours ouverts) : N1.
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

## N. NEWS (concours ouverts)

### N1 — News concours ouverts
**Section retirée du site public le 2026-09-24** (page `/news`, pages `/news/<id>`, bouton du
header, encarts de l'accueil) : c'était une copie automatique d'almaster-maroc.com, donc du contenu
« scrapé » refusé par AdSense (règle 1.6). `public/data/news.json`, le scraper et l'écran de la
console restent, mais rien n'est affiché. Une demande sur les news → rappeler ce retrait et
demander avant toute remise en ligne (elle exigerait un contenu rédigé, pas une copie).
- Schéma : `{ id (16 hex aléatoires), titre, etablissement, ville, filiere, date_limite (AAAA-MM-JJ|null), cloture, lien_inscription, source, date_publication }`.
- Ajouter : insérer en **tête** du tableau (le fichier est trié par `date_publication`
  décroissante, comme le fait le scraper), `date_publication` = aujourd'hui.
- Supprimer : par `id` ou par titre (confirmer si plusieurs correspondances).
- `lance le scraper news` : `scripts/fetch_almaster.py` (workflow
  `.github/workflows/update-news.yml`, sans cron depuis le 04/10/2026 : lancement à la main) ; le scraper est désactivable dans `settings.json`
  (`newsScraperEnabled`).

---
