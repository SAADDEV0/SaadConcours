<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> K. Cours Licence FSJES : schéma de `cours.json`, convention du Markdown, K1 à K4, norme « cours détaillé ». Lire aussi `recettes/controle-cours.md` (§1.9).
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

### Schéma d'une entrée `cours.json`
```json
{
  "id": "controlegestion_cours",
  "module": "Contrôle de Gestion",
  "title": "Cours — Contrôle de Gestion (S5)",
  "description": "2-3 phrases : ce que couvre le cours, pour qui.",
  "available": true,
  "category": "compta",
  "parcours": "gestion",
  "filiere": "",
  "semestre": "S5",
  "content": "# 📊 CONTRÔLE DE GESTION — Cours Complet (S5)\n…"
}
```
- `id` : `<module_court>_cours`, minuscules, sans accents.
- `category` : un code de `COURS_CATEGORIES` (`compta`, `finance`, `economie`, `quant`,
  `management`, `marketing`, `droit`, `methodo`).
- `parcours` : `gestion`, `economie` ou `""` (commun) ; `semestre` : `S1`…`S6` ;
  `filiere` (S5-S6 seulement) : `mrh`, `gff`, `mac`, `tba`, `eco_appliquee`, `eil` ou `""`.

### Convention du Markdown `content` (obligatoire — `lib/fsjesChapitres.js` découpe dessus)
```
# <emoji> <MODULE> — Cours Complet (Sx)
> Licence Fondamentale Sciences Économiques et Gestion — Semestre Sx — Système universitaire marocain (LMD)

# PARTIE 1 — <TITRE>            (facultatif, regroupe des chapitres)
# CHAPITRE 1 — <TITRE EN CAPITALES>
…cours : définitions en citation, tableaux, exemples marocains chiffrés…
## ✏️ EXERCICE 1 — <Nom de l'entreprise / thème>
…énoncé…
## ✅ CORRECTION 1
…correction détaillée…

# 🧾 FORMULAIRE
# 📝 CONSEILS POUR L'EXAMEN
```
Chaque chapitre = cours → au moins un exercice → correction détaillée.

### K1 — Ajouter un cours (Licence FSJES)
> **Avant d'écrire** : recherche des polycopiés, TD et examens des professeurs (Google, Scribd, sites
> marocains) et cours bâti dessus, check programme marocain, check comptabilité marocaine, check SEO et minimums
> d'exercices et de détails du [§1.9 0)](controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) (règle du 2026-12-07).

1. Vérifier que le module n'existe pas déjà (`module` / `id`), y compris sous un autre intitulé
   dans une autre filière : ne jamais le dupliquer. Mettre `filiere` à `""` (commun au parcours)
   et ajouter une ligne d'en-tête qui donne les deux intitulés. Précédent : « Introduction à
   l'économétrie » (S5 EIL) = `econometrie_cours`, octobre 2026.
   Vérifier aussi `droit.json` : si la matière y a déjà un cours rédigé, ne pas
   en écrire un second (règle 1.6) — me le signaler et proposer de faire de l'un un renvoi.
   Un intitulé peut être couvert par deux modules existants : « Économie internationale » (S5
   Économétrie appliquée) = `introecoint_cours` + `theoriescomint_cours`, passés à `filiere: ""`,
   chacun avec la ligne d'en-tête qui renvoie à l'autre. Filière Économétrie appliquée (S5) publiée
   le 2026-10-14 : `microapprof_cours`, `iaro_cours`, `comptanat_cours` + ces modules communs.
   Une matière déjà traitée comme chapitre d'un autre module : créer le module et y **déplacer** ces
   chapitres (K3, « Séparer un module »), jamais une deuxième version. Le programme national en ligne
   (`tcn_*.pdf` de l'UMI) peut être injoignable : les descriptifs des facultés donnent alors le plan.
   Le tableau de correspondance ancienne / nouvelle licence de la FEG Settat
   (`feg.uh1.ac.ma/wp-content/uploads/2025/10/Tableaux_Correspondance_Modules_Licence-S1-a-S6.pdf`)
   liste les modules de la nouvelle licence Économie du S1 au S6 (sans leur contenu).
   Module voisin de cours existants : n'écrire que l'angle propre au module et renvoyer aux autres.
   Précédent : `ajoute le cours economie d'entreprise s1 economie` (2026-11-09) → `ecoentreprise_cours`
   (S1, parcours économie, 8 chapitres) : angle économique (théories de la firme, gouvernance, VA et
   partage, investissement, financement, croissance et concentration, innovation et
   internationalisation) ; formes juridiques, fonctions et environnement renvoient à
   `introgestion_cours`, production et coûts à `micro2_cours`. Dans un `$$…$$`, pas de « ✔ » :
   écrire `\checkmark`.
   Précédent : `ajoute cours compta general 2 s2 economie et gestion` (2026-11-13) → `comptagen2_cours`
   (S2, `parcours: ""` car module du tronc commun des deux parcours). La maquette `tcn_economie.pdf`
   reprend par erreur le descriptif de Microéconomie 2 sous ce titre : le plan vient de `tcn_gestion.pdf`
   (amortissements, provisions pour dépréciation, provisions pour risques et charges, régularisations des
   charges et des produits, états de synthèse). 11 chapitres ; les chapitres « Rappel » 2 et 3 de
   `comptaapprof_cours` et l'en-tête de `comptagen1_cours` renvoient au nouveau cours. Dégressif : le
   décompte de la durée restante après une première annuité réduite varie selon les facultés ; les
   exercices partent d'une acquisition en janvier ou ne demandent que les premières annuités.
   Précédent : `ajoute cours fiscalite 2 s6 filiere finance` (2026-11-14) → `fiscalite2_cours` « Fiscalité des Entreprises 2 » (S6,
   `filiere: "gff"`, 9 chapitres). « Filière finance » = GFF. Aucun descriptif officiel en ligne : angle
   propre au S6, sans doublon avec `fiscalite_cours` (S5 : TVA, IS, IR salaires) — IR hors salaires
   (revenu global, RNR/RNS, CPU, auto-entrepreneur, agricole, fonciers, capitaux mobiliers, profits
   fonciers), droits d'enregistrement, taxes locales, procédures. Sources vérifiées : texte du CGI 2026
   (PDF complet sur upsilon-consulting.com/documents/cgi-2026-maroc.pdf, extrait avec `pdftotext -enc UTF-8`)
   et loi 47-06 consolidée au 3 juillet 2025 (adala.justice.gov.ma, lois 07-20 et 14-25). Points 2026 :
   charges de famille 600 DH/personne, plafond 3 600 DH (art. 74) ; cessions de parts de sociétés non
   immobilières exonérées de droits d'enregistrement (art. 129-IV-25°) ; TP au taux de la **classe**
   (C3 10 %, C2 20 %, C1 30 %), pas selon le montant de la valeur locative.
   Précédent : `ajoute ce cours Histoire de la pensée économique` (2026-11-15, module repéré dans la
   maquette de la FSJES Mohammedia, fsjesm.ma/12367-2/) → `histpensee_cours` (S3, parcours économie,
   10 chapitres : méthodes, avant l'économie politique avec Ibn Khaldoun, mercantilisme, physiocrates,
   Smith, classiques après Smith, Marx, marginalistes, Keynes, débats contemporains). Les chapitres 8 et 9
   d'`introeco_cours` (« pensée économique ») ont été **déplacés** et répartis dans le nouveau module
   (301 vers les chapitres Smith et Keynes), le chapitre 10 d'introeco est devenu le 8 (même slug) et ses
   renvois pointent vers `/cours/histpensee_cours`. `umi.ac.ma` était injoignable (DNS) : plan classique
   du module, sans descriptif officiel. Un titre de chapitre de plus de 80 caractères donne un slug
   tronqué qui finit par « - » : le raccourcir avant publication.
   Précédent : `Algèbre linéaire prépa` (2026-11-16, demande faite pour l'espace Prépa ECT / ECS) →
   `algebre_cours` « Algèbre Linéaire » (S2, parcours économie, `category: "quant"`, 9 chapitres). Une
   matière de prépa qui existe aussi en licence s'écrit **une fois, en cours FSJES** : ici le module
   « Mathématiques 2 » du S2 Économie (`tcn_economie.pdf` : modèles linéaires d'équilibre, espaces
   vectoriels, applications linéaires, matrices, déterminants, Cramer et Gauss), plus deux chapitres
   d'approfondissement prépa ECT / CNAEM (valeurs propres et diagonalisation ; puissances $A^n$, binôme,
   suites $X_{n+1} = AX_n + B$, point fixe). Le calcul matriciel déjà traité dans `maths_cours` (ch. 7-8 :
   produit, déterminant, comatrice, Cramer, Gauss) est **lié**, pas réécrit. Liens : `MOTIFS` (`algebre_cours`,
   les 4 sujets de maths CNAEM ECT s'y rattachent), paragraphe `sp-about` de `/concours/cnaem`, `llms.txt`.
   Pas d'onglet vers un cours dans l'espace Prépa : `espaceOfPath` donnerait l'espace Prépa à la page du
   cours (href plus long que `/cours`) et changerait l'espace retenu des étudiants de licence.
   Les matrices à diagonaliser sont construites comme $PDP^{-1}$ avec $P$ entière de déterminant ±1
   (inverse entière, calculs faisables à la main), et chaque exemple est vérifié en fractions
   exactes (petit module BigInt dans le scratchpad : produit, inverse, déterminant, rang, puissances).
   Précédent : capture d'écran de la maquette « Semestre 6 » + `ajoute les 5 modules` (2026-11-17) →
   filière Économie internationale et logistique (`parcours: "economie"`, `filiere: "eil"`), 5 modules
   écrits et commités un par un : `logistiqueint_cours` (7 ch. : chaîne logistique, Incoterms 2020,
   maritime, aérien-routier-multimodal, assurance et responsabilité, documents et crédit documentaire,
   entrepôts et coût rendu), `marketingint_cours` (7 ch. : Uppsala/EPRG, culture, sélection des pays,
   modes d'entrée, produit, escalade des prix, distribution-communication), `rologistique_cours` (7 ch.,
   `quant` : modélisation, Wilson et remises, stock de sécurité, prévision, localisation, tournées,
   flots et files), `silogistique_cours` (6 ch. : coup de fouet, GS1/RFID, ERP-MRP, WMS-TMS, EDI et
   PortNet/BADR, tableaux de bord), `entrepreneuriat_cours` (7 ch. en deux `# PARTIE` : entreprendre,
   gérer un projet). Angle propre à chaque module : simplexe, transport, affectation, PERT et compression
   restent dans `iaro_cours` (renvois) ; Wilson part de `comptaana_cours` ; les 4P de `marketing_cours` ;
   statuts et fiscalité de l'auto-entrepreneur alignés sur `droitsocietes_cours` et `fiscalite2_cours`.
   Chiffres vérifiés en ligne : Tanger Med 10,24 millions d'EVP en 2024 ; Convention de Montréal
   26 DTS/kg depuis le 28 décembre 2024 ; adhésion du Maroc aux règles de Hambourg (1981). Tous les
   calculs refaits par script (énumération exhaustive pour sacs à dos, tournées et localisation ;
   Edmonds-Karp pour le flot ; Erlang pour M/M/s ; clés GTIN/SSCC). Assemblage par script
   (`k/<id>/head.md`, `cNN.md`, `sNN.js`, `annexe.md`, `meta.json`) + contrôle automatique (3 exercices
   et 10 QCM par chapitre, descriptions de 100 à 160 caractères, `$` appariés, pas de `*` dans les QCM :
   écrire « quantité économique » plutôt que « Q* »). Liens ajoutés dans les guides blog des masters
   Logistique et Commerce international. Le même jour, la maquette « Semestre 4 » Gestion (4 modules) était
   déjà entièrement couverte : le signaler plutôt que réécrire ; la FSJES Mohammedia y ajoute
   Informatique de gestion et Analyse et traitement des données (non rédigés, à proposer).
   Précédent : `ajoute cours Controle de gestion social s5` (2026-11-17) → `cgsocial_cours` « Contrôle de
   Gestion Sociale » (S5, `parcours: "gestion"`, `filiere: "mrh"`, `category: "management"`, 8 chapitres),
   premier module de la filière MRH. Aucun descriptif détaillé en ligne (la FEG Kénitra, feg.uit.ac.ma, ne
   donne que l'intitulé dans sa maquette MRH, à côté de « Diagnostic et bilan social ») : plan classique
   (missions et système d'information social, effectifs et ETP, mouvements et absentéisme, masse salariale
   et coût employeur, effets niveau, masse, report, GVT et noria, budget et écarts sur effectif, structure
   et salaire moyen, coûts cachés ISEOR et ROI, tableaux de bord, bilan social et audit social). Angle propre,
   avec renvois : processus RH dans `grh_cours`, paie et IR dans `fiscalite_cours`, Code du travail dans
   `droit-social-s3`, budgets et écarts généraux dans `controlegestion_cours`. Charges patronales 2026
   recoupées sur plusieurs sites de paie (CNSS non lisible en ligne) : CNSS 8,98 % plafonnée à 6 000 DH
   (1,05 % court terme dont IPE + 7,93 % long terme), allocations familiales 6,40 %, AMO 4,11 %, TFP 1,60 %,
   soit 21,09 % sous le plafond puis 12,11 % ; SMIG 17,92 DH/h au 1er janvier 2026 (décret 2-25-983). Le
   plafond CNSS s'apprécie sur le brut du mois : un treizième mois ne supporte pas une seconde fois la part
   plafonnée. Le Code du travail n'impose pas de bilan social ; rapport ESG des émetteurs : circulaire
   AMMC 03/19 (publié depuis 2020). `MOTIFS` : gestion sociale, bilan et audit social, masse salariale,
   ressources humaines, GRH. Lien ajouté dans le guide `les_matieres_a_preparer_pour_le_master_grh`.
   Précédent : capture « Semestre 2 » (Économie) + `ajoute cours pour filiere economie` (2026-11-19). Cinq des six
   modules existaient (`stats_cours`, `managementfond_cours`, `algebre_cours` = Mathématiques 2, `comptagen2_cours`,
   `macro1_cours`). Manquait **Microéconomie II** : dans `tcn_economie.pdf`, Micro 1 (S1) = consommateur seul et
   Micro 2 (S2) = producteur (court terme, long terme), marché, CPP, monopole (naturel, bilatéral) ; dans
   `tcn_gestion.pdf`, Micro 1 (S1) couvre tout (consommateur, producteur, CPP, oligopole, monopole) et Micro 2 (S2)
   n'a pas de descriptif. Programme déjà traité aux chapitres 5 à 8 de `micro_cours` : séparation (K3) en
   `micro_cours` « Microéconomie 1 » (S1, commun, ch. 1-4 : marché, élasticités, consommateur) et `micro2_cours`
   « Microéconomie 2 » (S2, `parcours: ""`, `category: "economie"`, 6 chapitres en deux `# PARTIE`) : les 4 chapitres
   déplacés gardent leur titre (301 `/cours/micro_cours/<slug>` → `/cours/micro2_cours/<slug>`, et les 301
   `/encg/microeconomie-s1/…` repointées directement) + 2 chapitres neufs : équilibre du producteur à long terme
   (isocoût, lagrangien, demandes conditionnelles, sentier d'expansion, coût de long terme, substitution) et
   oligopole (HHI, Cournot, Stackelberg, Bertrand, cartel et dilemme du prisonnier, Chamberlin, monopsone et
   monopole bilatéral, transaction carburants du Conseil de la concurrence : 1,84 milliard de DH, 23 novembre 2023).
   Le paragraphe Cournot de l'ancien chapitre 8 renvoie au chapitre 6. En-têtes croisés (« Parcours Gestion : le
   programme du S1 couvre aussi ces chapitres »), renvois mis à jour dans `iaeconum`, `microapprof`, `ecoentreprise`,
   `histpensee`, le guide du S1 Gestion et le cahier boutique. `micro.js` est lu en CRLF par Node : normaliser les fins de ligne en LF avant de chercher les blocs de chapitre. Limite connue : `macro1_cours` (commun depuis le 2026-11-30) est classé
   S1, donc absent du filtre « S2 Économie » (un cours n'a qu'un semestre).
   **Décision de Saad du 2026-12-06** (« pour le site micro 1 contient le consommateur et micro 2 producteur pour
   economie et gestion ») : sur le site, **Microéconomie 1 (S1) = consommateur** et **Microéconomie 2 (S2) =
   producteur**, pour **les deux parcours**. Les en-têtes « Parcours Gestion : le programme du S1 couvre aussi ces
   chapitres » sont retirés (en-têtes de `micro_cours` et `micro2_cours`, guide `comment_valider_le_s1_gestion_fsjes_maroc`).
   Ne plus les réintroduire, même si la maquette Gestion met le producteur en Micro 1.
   Précédent : `Intro au commerce électronique, Étude de marché, CRM, add this` (2026-11-25, modules S5 de la filière
   Commerce et marketing de la FSJES Mohammedia, fsjesm.ma/12367-2/) → 3 cours `filiere: "mac"`, `category: "marketing"`,
   6 chapitres chacun : `ecommerce_cours` (formes, modèle d'affaires et contribution par commande, site et tunnel,
   paiement et paiement à la livraison, e-logistique, droit), `etudemarche_cours` (brief et valeur de l'information,
   documentaire et ratios en chaîne, qualitatif, questionnaire, échantillonnage, khi-deux et rapport), `crm_cours`
   « Gestion de la Relation Client (CRM) » (relationnel, données et loi 09-08, Pareto/RFM/CLV actualisée, NPS et
   attrition, programmes et groupe témoin, outils). Angle propre, avec renvois : le chapitre 2 de `marketing_cours`
   (étude de marché de base), les chapitres 6 (CLV simple) et 8 (SEO, SEA, ROAS) de `marketingop_cours`, `iaeconum_cours`
   (plateformes), `echantillonnage_cours` et `stats_cours`. Loi 31-08 vérifiée sur le texte (pdftotext du PDF de
   mahkamaty.com ; celui d'adala est scanné) : art. 29 (informations de l'offre), 32 (confirmation écrite, au plus tard
   à la livraison), 36 (rétractation 7 jours, 30 sans confirmation, à compter de la réception), 37 (remboursement sous
   15 jours), 38 (exclusions), 39 (exécution sous 30 jours). Quand `cours.json` et `lib/fsjesContenu/index.js` portent
   déjà les changements non commités d'une autre tâche (ici `marchecapitaux_cours`), committer une version construite
   sur `HEAD` (`git show HEAD:<fichier>` → même script d'injection → `git hash-object -w` + `git update-index --cacheinfo`),
   puis `git commit` sans chemin : le travail de l'autre tâche reste intact dans la copie de travail.
   Précédent : `add 2 missing courses` (2026-11-27, sans titre précisé) → deux modules pris dans `courses titles left.md`,
   en privilégiant le tronc commun puis une filière riche en épreuves de concours : `ecomonetaire_cours` « Économie
   Monétaire et Financière » (S4, `parcours: "economie"`, 7 ch. : monnaie, agrégats et contreparties, création monétaire
   et multiplicateur, demande de monnaie, système financier et rationnement, BAM et politique monétaire, crises et
   régulation bancaire) et `tresorerie_cours` « Gestion de Trésorerie » (S6, `filiere: "gff"`, 6 ch. : délais et loi 69-21,
   budget de trésorerie et TVA, dates de valeur et échelle d'intérêts, financements à court terme, placements et
   équilibrage, risques de change et de taux). Le chapitre « change et SMI » prévu pour l'économie monétaire existait déjà
   (ch. 3 et 4 d'`introecoint_cours`) : remplacé par la régulation bancaire, avec renvoi. Ne pas lier un cours non commité
   d'une autre tâche (`marchecapitaux_cours`) : le lien serait cassé dans le build. Repères vérifiés : taux directeur
   2,25 % maintenu le 22 septembre 2026 ; amende 69-21 = taux directeur + 0,85 % par mois supplémentaire ; TVA exigible à
   l'encaissement et déduction au paiement (CGI). `lib/datesContenu.json` du commit = version de `HEAD` + les seules clés
   des nouveaux modules (le fichier régénéré contient aussi les dates du travail non commité de l'autre tâche).
   Précédent : `ajoute 2 cours left` (2026-11-27, même règle) → `analysedonnees_cours` « Analyse et Traitement des
   Données » (S4, `parcours: "gestion"`, `category: "quant"`, 6 ch. : préparation et valeurs aberrantes, matrices de
   corrélations et inertie, ACP choix des axes, ACP interprétation, AFC, CAH et k-means) et `creditbancaire_cours`
   « Crédits Bancaires et Gestion des Risques Crédits » (S6, `filiere: "tba"`, 6 ch. : crédit et risque, demande
   d'entreprise et DSCR, particuliers, garanties, scoring-EL-RAROC, classement et provisions). « Informatique de gestion »
   écartée : le cours existe dans l'espace Prépa ECT (règle 1.6), marqué ↔ dans la liste. Classement et provisions
   vérifiés sur le texte de la circulaire **19/G/2002** (PDF bkam.ma, `pdftotext`) : 90 / 180 / 360 jours, 9 mensualités
   → compromise, contagion sauf particuliers, 20 / 50 / 100 % nets des agios réservés et des garanties, quotités 100 /
   80 / 50 %, hypothèque ramenée à 25 % après 5 ans et 0 % après 10 ans. Circulaire **1/W/2025** (créances sensibles)
   en vigueur le 1er janvier 2027 : seulement présentée, ses taux n'ayant pas été lus sur le texte officiel. Division des
   risques : seule l'annonce de BAM (janvier 2016, 20 % → 15 %) est citée, sans texte en vigueur vérifié. Fin 2025 :
   8,26 % de créances en souffrance, 102,3 milliards de DH (rapport DSB). Calculs (valeurs propres par Jacobi, AFC,
   Ward, k-means, annuités, RAROC) refaits par script.
   Précédent : `ajoute 2 cours left` (2026-11-28) → les deux modules du tronc commun restants (Sociologie, Problèmes
   économiques et sociaux, S4 Économie) ont été écartés car leur programme recoupe largement des cours publiés
   (`sociologieorg_cours`, `ecomaroc_cours`, `macro_cours`, `introeco_cours`) ; de même « Méthodes de prévision » (`stats_cours`
   ch. 6, `econometrie_cours` ch. 8, `rologistique_cours` ch. 4). Ces recoupements sont notés ↔ dans la liste. Modules
   retenus, dans des filières existantes de `LICENCE_FILIERES` (une filière de la maquette absente de la taxonomie, comme
   Politiques économiques et territoires, demanderait d'abord de l'y ajouter) : `macroapprof_cours` « Macroéconomie
   Approfondie » (S6, `filiere: "eco_appliquee"`, `category: "economie"`, 6 ch. : comptabilité de la croissance, Solow, règle
   d'or et convergence, croissance endogène, IS-LM-BP, Barro-Gordon) et `risquebancaire_cours` « Gestion du Risque en Banque
   et Assurance » (S5, `filiere: "tba"`, `category: "finance"`, 6 ch. : cadre prudentiel, VaR, impasses et duration, LCR et
   NSFR, risque opérationnel, assureur et réassurance ; le risque de crédit renvoie à `creditbancaire_cours`). Repères
   vérifiés en ligne : BAM fonds propres de base 9 % et solvabilité 12 % ; LCR par la circulaire 15/G/2013 ; risque
   opérationnel par la 26/G/2006 (indicateur de base, standard, standard alternative) ; SBR de l'ACAPS au 1er janvier
   2027 pour 13 des 25 entreprises ; dirham : panier 60/40 depuis avril 2015, bande de ± 5 % depuis le 9 mars 2020. Non
   vérifié, donc non écrit : un minimum CET1 de 8 % au Maroc, la formule marocaine de la marge de solvabilité des
   assureurs. Assemblage et contrôles par `assemble.mjs` (≥ 1 000 mots par chapitre, 3 exercices, 10 QCM sans `*` ni `$`,
   descriptions de 100 à 160 caractères, `$` appariés, liens `/cours/` existants et commités). Liens ajoutés dans les guides
   blog des masters Économétrie et Banque-assurance.
   Précédent : `ajoute 2 cours left` (2026-11-29) → écartés pour recoupement : Marketing stratégique (`marketing_cours` ch. 3 et 8,
   `managementstrat_cours` ch. 5 à 7), Tests d'hypothèses et Théorie des sondages (`echantillonnage_cours` ch. 2 et 6), Techniques
   du commerce international et Paiements internationaux (`logistiqueint_cours`). Une filière de la maquette Mohammedia se range dans
   la filière la plus proche de `LICENCE_FILIERES`, avec les deux intitulés dans l'en-tête : « Commerce international et
   logistique » → `eil`, « Comptabilité – Finance – Fiscalité » → `gff`. Modules retenus : `achatsint_cours` « Achats et
   Approvisionnements Internationaux » (S5, `filiere: "eil"`, `category: "management"`, 6 ch. : fonction achats et levier, ABC et
   Kraljic, sourcing et grille pondérée, coût total de possession, négociation et contrat, suivi et évaluation des fournisseurs ;
   le coût rendu de `logistiqueint_cours` ch. 7 et la liquidation de `droitdouanier_cours` ch. 3 sont rappelés et liés, pas
   réécrits) et `fintech_cours` « Fintech et Innovations Financières » (S6, `filiere: "gff"`, `category: "finance"`, 6 ch. :
   modèles et écosystème, paiements et établissements de paiement, financement collaboratif, blockchain et crypto-actifs,
   néobanques et assurtech, régulation et regtech ; l'IA reste légère, le module « IA et e-finance » restant à écrire). Repères
   vérifiés : plafonds de la loi 15-18 sur la FAQ de l'AMMC (par projet 450 000 / 3 M / 5 M DH, par contributeur personne
   physique 250 000 / 300 000 / 500 000 DH, cumul 1 M, investisseurs providentiels hors plafonds ; BAM pour don et prêt, AMMC
   pour investissement ; promotion immobilière exclue) ; 13,8 millions de comptes de paiement fin 2024 (BAM) ; acquisition ouverte
   le 1er mai 2025 ; Morocco Fintech Center constitué le 15 janvier 2025. Projet de loi sur les crypto-actifs : présenté comme
   **non publié** au Bulletin officiel, avec « à vérifier » (calendrier non confirmé) ; aucun taux de commission commerçant réel
   n'est cité (taux marqués hypothétiques).
   Précédent : `ajoute 2 cours left` (2026-11-29, deuxième passage) → écartés pour recoupement, en plus des précédents : Transport
   international de marchandises et Fondamentaux de la logistique (`logistiqueint_cours`, `rologistique_cours`), Cadre juridique du
   commerce international (Incoterms et crédit documentaire déjà dans `logistiqueint_cours`), IA et e-finance / IA et e-banque
   (`fintech_cours` ch. 5 et 6, `iaro_cours` ch. 8, scoring de `creditbancaire_cours` ch. 5), Finance et risques (`risquebancaire_cours`).
   Modules retenus, rangés tous deux en `filiere: "eco_appliquee"` (S6, `parcours: "economie"`, `category: "economie"`) :
   `politiquesstruct_cours` « Politiques Économiques Structurelles » (6 ch. : conjoncturel et structurel avec croissance potentielle,
   politique industrielle et charte 03-22, concurrence et HHI, marché du travail par les flux, capital humain et innovation, réformes de
   l'État et économie politique des réformes) et `ecoenvironnement_cours` « Économie de l'Environnement » (« Économie et environnement » de
   la filière Politiques économiques et territoires ; 6 ch. : pollution optimale et VET, évaluation et ACB avec Ramsey, norme contre taxe,
   permis et MACF, pêche-Hotelling-eau, durabilité et climat). Les externalités (`microapprof_cours` ch. 8) et la croissance
   (`macroapprof_cours`) sont rappelées et liées, pas réécrites. Repères vérifiés en ligne : CDN de juin 2021 (45,5 % dont 18,3 %
   inconditionnels, par rapport au tendanciel ; CDN 2035 soumise en septembre 2025) ; MACF définitif au 1er janvier 2026, six secteurs,
   premières obligations financières en 2027 (CESE : 3,7 % des échanges avec l'UE concernés, dont 2,9 % d'engrais) ; les 52 % de 2030 sont
   une part de **capacité** renouvelable (39,6 % à 46 % en 2025 selon l'organisme) ; seuils de la loi 40-21 (1,2 milliard de DH mondial,
   400 millions au Maroc, 40 % de part de marché ; le caractère cumulatif ou alternatif est renvoyé au texte) ; charte 03-22 : prime
   territoriale de 10 % (liste A) ou 15 % (liste B), cumul plafonné à 30 % du primable ; HCP 2025 : chômage 13 %, 37,2 % chez les 15-24 ans,
   20,5 % chez les femmes (méthode changée en 2026) ; NMD (mai 2021) : PIB par habitant doublé, 45 % d'activité féminine, 80 % d'emploi
   formel en 2035 ; aide sociale directe depuis décembre 2023 (500 DH minimum, environ 25 milliards de DH en 2024) ; dotation en eau de 600
   à 650 m³ par habitant selon les sources ; dessalement d'environ 1,3 milliard de m³ en 2030 (ministère). Non écrit faute de sources
   concordantes : taux de la prime commune (les exercices prennent des taux marqués hypothétiques), prix de la bouteille de butane.
   `MOTIFS` : jamais « environnement » seul (il désigne aussi l'environnement de l'entreprise) ; ces intitulés sont rares dans les sujets
   (13 sujets liés pour les politiques structurelles, 8 pour l'environnement). Lien ajouté dans le guide blog du master Économétrie.
   Précédent : `ajoute 2 cours left` (2026-11-30) → écartés pour recoupement, en plus des précédents : Politiques budgétaires et
   fiscales (solde, dette et soutenabilité déjà dans `ecomaroc_cours` ch. 7, multiplicateur et IS-LM dans `macro_cours`, loi de
   finances dans `finances-publiques-s3`), Politiques monétaires et financières (`ecomonetaire_cours` ch. 6). Deux modules S5 de la
   filière Politiques économiques et territoires, rangés en `filiere: "eco_appliquee"` (`parcours: "economie"`), avec un partage net
   des notions pour éviter le doublon entre eux : `devregional_cours` « Planification et Développement Régional » (`category:
   "economie"`, 6 ch. : disparités et convergence σ/β, localisation Weber-Thünen-Christaller-Reilly, agglomération et modèle
   centre-périphérie de Krugman, base économique et multiplicateur régional, planification et loi organique 111-14, politiques
   régionales-péréquation-double différence) et `statterritoriales_cours` « Statistiques Territoriales » (`category: "quant"`,
   6 ch. : sources et TAAM, Williamson-Gini-Theil décomposé, QL-Krugman-Herfindahl-Hoover, shift-share, Moran-Geary-LISA-Hansen,
   indicateurs composites et Alkire-Foster). Les mesures fines (Gini, Theil, indices de spécialisation, shift-share) ne sont que dans
   le second ; le premier n'utilise que le PIB par habitant relatif et le coefficient de variation, et renvoie au second. Repères
   vérifiés : texte de la loi organique 111-14 (PDF français d'adala, `pdftotext`) : PDR établi la première année du mandat pour
   six ans, actualisable à partir de la troisième année (art. 83), SRAT (art. 88), compétences propres (art. 82), 5 % de l'IS, 5 % de
   l'IR et 20 % de la taxe sur les contrats d'assurance + crédits du budget général vers 10 milliards de DH à l'horizon 2021
   (art. 188), FMNS (art. 229, Chef du gouvernement) et FSIR (art. 234-235, ministre de l'Intérieur), AREP ; RGPH 2024 : 36 828 330
   habitants, 0,85 % par an, urbanisation 62,8 % (60,4 % en 2014), Casablanca-Settat 20,9 % de la population ; comptes régionaux
   HCP 2023 : 32,2 / 15,7 / 10,6 % du PIB (58,5 % à trois) ; pauvreté multidimensionnelle 2024 : 6,8 % (3,0 % urbain, 13,1 % rural,
   environ 72 % des pauvres en milieu rural ; la presse mélange souvent pauvreté et vulnérabilité, 8,1 %) ; PRDTS 2017-2023 :
   environ 50 milliards de DH. Non écrit faute de source sûre : un plancher de transferts aux régions du projet de loi organique
   031-26 (2026, non adopté). Dans un tableau Markdown, une valeur absolue s'écrit `\lvert … \rvert` (un `|` casse la ligne) ; en
   `sed`, `\l` dans le remplacement met en minuscule : corriger ces lignes par Node ou par l'outil d'édition. `MOTIFS` : 17 sujets
   liés au développement régional (économie et gouvernance territoriales, collectivités territoriales), 6 aux statistiques
   territoriales. Lien ajouté dans le guide blog du master Économétrie.
   Précédent : `ajoute 2 cours left` (2026-11-30, deuxième passage) → les deux derniers modules sans renvoi de la filière Politiques
   économiques et territoires, rangés en `filiere: "eco_appliquee"` (`parcours: "economie"`) : `finlocales_cours` « Finances Locales »
   (S5, `category: "economie"`, 6 ch. : cadre et fédéralisme financier avec Oates-Tiebout et taux de dépendance, budget en deux parties et
   règle d'or, cycle vote-visa-arrêté, ressources-recouvrement-potentiel fiscal, épargnes de gestion/brute/nette et capacité de
   désendettement, emprunt-capacité d'emprunt-prospective) et `mgtpublic_cours` « Management Public et Gouvernance Territoriale » (S6,
   `category: "management"`, 6 ch. : Weber-Niskanen-NGP, gouvernance territoriale et coopération intercommunale avec partage des coûts,
   performance et loi organique 130-13, contrôle de gestion public et coût complet d'un service, participation-pétitions-Arnstein-loi 31-13,
   évaluation avec contrefactuel et coût-efficacité). Angle propre, avec renvois : taxes locales calculées dans `fiscalite2_cours` ch. 8,
   ressources des régions et péréquation dans `devregional_cours` ch. 6, collectivités et contrôle dans `organisation-administrative-s2`,
   ordonnateur-comptable et Cour des comptes dans `finances-publiques-s3`, modes de gestion dans `action-administrative-s3` (Droit).
   Ces deux cours servent aussi de renvoi pour « Finance locale » et « Gouvernance territoriale » de la licence de Droit public (à
   signaler, pas à réécrire). Textes vérifiés par `pdftotext` sur les PDF d'adala : loi organique 113-14 (articles 78, 119-125 pétitions
   100/200/400 signataires et associations de plus de 3 ans, 130-131 sociétés de développement local à 34 % au moins et majorité publique,
   133-134, 152-204 : deux parties équilibrées, excédent en deuxième partie, recettes d'équipement jamais en contrepartie du
   fonctionnement, vote au 15 novembre, visa au 20 novembre, refus sous 15 jours, résultat arrêté au 31 janvier) ; loi organique 130-13
   (article 39 programme et projet de performance, article 66 rapport annuel de performance et audit de performance, article 69 :
   entrée en vigueur 2016, article 39 en 2018, rapports en 2020). Part des collectivités dans la TVA : 30 % depuis 1986, 32 % par la loi de
   finances 2025 (presse et déclarations ministérielles concordantes ; le texte du PLF 2026 ne fixe pas le taux). Seuils d'analyse
   financière (10 % d'épargne brute, durée de désendettement) présentés comme conventions, pas comme règles marocaines. `MOTIFS` : 6
   sujets liés aux finances locales, 7 au management public. Lien ajouté dans le guide blog du master Économétrie.
   Précédent : `ajoute 2 cours left` (2026-12-03) → les deux modules juridiques de la filière Banque et assurance, rangés en
   `filiere: "tba"` (`parcours: "gestion"`, `category: "droit"`, S5) : `droitbancaire_cours` « Droit Bancaire » (6 ch. : loi 103-12,
   opérations de banque, monopole et banques participatives ; agrément, gouvernance et contrôle ; compte bancaire, Code de commerce
   art. 487-507 ; secret bancaire et anti-blanchiment ; protection de la clientèle et responsabilité ; difficultés, résolution et
   garantie des dépôts) et `droitassurances_cours` « Réglementation et Code des Assurances » (6 ch. : opération d'assurance, code,
   ACAPS, takaful ; formation et vie du contrat, non-paiement de la prime ; déclarations, nullité, réduction proportionnelle,
   prescription ; dommages, règle proportionnelle de capitaux, cumul, subrogation, EVCAT ; personnes, bénéficiaire, réduction, rachat,
   erreur sur l'âge ; automobile obligatoire, FGAC, intermédiaires, bancassurance, sanctions de l'ACAPS). Angle propre, avec
   renvois : contrats bancaires dans `droitaffaires_cours` ch. 8, risques, solvabilité et réassurance dans `risquebancaire_cours`,
   crédit dans `creditbancaire_cours`. Ces deux cours servent aussi de renvoi pour « Droit bancaire » et « Droit des assurances » de la
   licence de Droit privé et pour « القانون البنكي » et « قانون التأمين » (à signaler, pas à réécrire). Textes vérifiés par `pdftotext` :
   loi 103-12 (adala, version BO 2015), Code de commerce (adala, version consolidée), loi 17-99 consolidée (PDF de l'ACAPS). **Tous les
   délais du code des assurances sont francs (article 331)** : calendrier de non-paiement = jour de l'envoi non compté, suspension le
   lendemain du 20e jour, résiliation le lendemain du 30e (mise en demeure le 12 mars → suspension le 2 avril, résiliation le 12 avril).
   Loi 87-21 (résolution bancaire, 2026) citée avec « à vérifier » faute de texte au BO consulté ; plafond de garantie des dépôts et
   capital minimum des banques donnés comme hypothèses d'exercice. `MOTIFS` : 8 sujets liés au droit bancaire et à la finance
   participative, 1 à l'assurance (la « culture actuarielle » n'est pas du droit des assurances). Liens ajoutés dans le guide blog du
   master Banque, assurance et marchés financiers. Checkout partiel (`core.sparseCheckout`) : les PDF `/bac/nationaux` et `/cahiers`
   sont absents en local, l'audit les compte en liens cassés (574) ; filtrer ces chemins pour lire les vrais liens cassés.
   Précédent : `ajoute 2 cours left` (2026-12-06) → deux modules « logiciels » du S5 : `logicielr_cours` « Analyse des Données avec
   le Logiciel R » (`filiere: "eco_appliquee"`, `category: "quant"`, 6 ch. : RStudio, import et dplyr, descriptives et graphiques,
   tests, régression `lm`, ACP et CAH) et `infofinance_cours` « Informatique Appliquée à la Finance » (`filiere: "tba"`,
   `category: "finance"`, 6 ch. : modèle sur tableur, emprunts VPM/INTPER/TAUX, VAN/TRI/PRIX.TITRE/DUREE, rentabilité-risque-bêta et
   TCD, valeur cible/tables/Solveur/Monte-Carlo/VaR, VBA et lois 09-08, 103-12, 05-20). Angle propre : la théorie est **liée**
   (`stats_cours`, `echantillonnage_cours`, `econometrie_cours`, `analysedonnees_cours`, `mathfin_cours`, `choixinvest_cours`,
   `marchecapitaux_cours`, `risquebancaire_cours`, bases du tableur dans `/prepa/ect/informatique-gestion`), le cours montre la
   commande ou la formule et la lecture du résultat. Toutes les sorties et tous les chiffres recalculés par Node (quantile type 7,
   `lm`, khi-deux, VPM, VAN, TRI, bêta, VaR). **Le signe `$` dans du code casse KaTeX** (`protectMath` le prend même dans un bloc
   de code) : en R écrire `tab[["col"]]` et jamais l'opérateur dollar dans un bloc ; une référence Excel absolue (dollar B dollar 1)
   seulement en code en ligne, converti en `<code>` avec `&#36;` ; jamais de référence absolue hors code. Noms de fonctions d'Excel
   en français, point-virgule, virgule décimale. `MOTIFS` : 0 sujet pour R (aucune épreuve sur logiciel dans les sujets actuels,
   motif gardé pour les prochains), 2 pour l'informatique financière (épreuves « tableur » et « Excel »). Liens ajoutés dans les
   guides blog des masters Économétrie et Banque, assurance et marchés financiers.
   Précédent : `ajoute 2 cours left` (2026-12-21) → un module de Gestion et un de Droit : `donneesfinass_cours` « Analyse Appliquée
   des Données en Finance et Assurance » (`filiere: "tba"`, `category: "quant"`, 6 ch. : prime pure et ratio combiné, Poisson et
   binomiale négative, GLM et crédibilité, Chain Ladder, score logistique, EWMA/GARCH/Kupiec) et
   `successions-droits-patrimoniaux-s6` (voir `cours-droit.md`). Aucun descriptif ni polycopié marocain trouvé pour ce module :
   plan bâti sur les méthodes absentes du site, le reste lié (`risquebancaire_cours` pour la VaR et la PSAP,
   `creditbancaire_cours` pour la grille de score, `logicielr_cours`). Chiffres du secteur : rapport 2025 sur la stabilité
   financière (BAM, ACAPS, AMMC). Barème officiel du bonus-malus non trouvé : exemple présenté comme « système d'école ».
   Tous les nombres recalculés par Node. `MOTIFS` : actuariat, séries chronologiques, scoring.

   Précédent : `ajoute 2 cours left` (2026-12-24) → les deux derniers modules sans renvoi d'Économie-Gestion :
   `techalgo_cours` « Technologies Algorithmiques et Logistiques » (`filiere: "eil"`, `category: "quant"`, 6 ch. : tri et
   dichotomie, bin packing, SPT/EDD/Johnson, entrepôt, robots, simulation) et `mgtecommerce_cours` « Management du Commerce
   Électronique » (`filiere: "mac"`, `category: "marketing"`, 6 ch. : stratégie, catalogue et prix, acquisition, opérations,
   équipe et fraude, développement). Intitulés confirmés par la maquette de la FSJES Mohammedia ; aucun polycopié marocain
   trouvé pour ces modules : plans bâtis sur ce que le site n'avait pas, avec renvois vers `rologistique_cours`,
   `silogistique_cours`, `ecommerce_cours`, `marketingop_cours` ch. 8 et `crm_cours`. Chiffres : rapport BAM 2025 sur les
   moyens de paiement, enquête ANRT 2024. **Il ne reste en Économie-Gestion que des cases ↔** : la prochaine demande
   « ajoute N cours left » se sert en Droit, sauf si un angle propre est défini pour un ↔.
2. Plan calqué sur le programme national du module (chapitres réellement enseignés en FSJES).
3. Rédiger `content` selon la convention ci-dessus (cours complet, pas un résumé).
4. Si demandé ou si c'est un module prioritaire : faire aussi [K2](#k2--compléter-un-cours-par-chapitres).
5. `ajoute les cours du S3` : lister les modules du semestre manquants, les créer tous.
6. Contrôle : ouvrir `/cours/<id>` en local (`npm run dev`) et vérifier que les chapitres sont détectés.
7. Ajouter l'`id` du module dans `MOTIFS` (`lib/concoursParModule.js`) avec les mots-clés des épreuves
   de concours correspondantes : c'est ce qui affiche « Sujets de concours avec une épreuve de … »
   sur le module et ses chapitres, et « Réviser les matières de ce sujet » sur les fiches concours
   concernées. Ces liens dans les deux sens sont ce qui amène Google à explorer les pages concours
   et les pages de cours. Sans cette étape, le nouveau module n'a aucun lien depuis les concours.
8. **Contrôle SEO + système marocain** ([§1.9](controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06)) :
   `node scripts/controle-cours.mjs <id>` jusqu'à zéro ❌, puis la checklist à la main.
9. Fin de recette. Si un article de blog « valider le Sx » existe, y ajouter le lien.
   Précédent : `ajoute informatique de gestion s3 economie` (2026-12-26) → `informatiquegestion_cours` (S3, `parcours: "economie"` ;
   le module est au S4 en Gestion : l'en-tête et la description citent les deux semestres). Il avait été écarté à cause du
   cours de prépa ; angle propre : ordinateur, réseaux et sécurité, Word et PowerPoint, quatre chapitres Excel,
   Merise (un chapitre, exemples propres) et Access. SQL en détail reste en prépa, Solveur et VBA dans `infofinance_cours`. L'id `infogestion_cours` est pris par des 301.
   Plan tiré du descriptif de la FSJES Aïn Sebaâ, d'un support Excel d'Aïn Chock et d'examens Access de Mohammedia ;
   Merise ajouté car le module y est consacré dans d'autres facultés (Tétouan, Tanger) : le programme varie, l'en-tête le dit.
   **Formules Excel dans le Markdown** : `$B$1` serait lu comme une formule KaTeX, donc `<code>&#36;B&#36;1</code>` avec
   `&lt;`, `&gt;` et `&quot;` ; au-delà de 26 caractères, `<wbr>` après chaque point-virgule, sinon la page déborde
   sur téléphone. Le script d'assemblage fait les deux à partir de brouillons où `§` remplace le dollar.

### K2 — Compléter un cours par chapitres
Fichier `lib/fsjesContenu/<module>.js`, indexé par **numéro** de `# CHAPITRE N` :
```js
// <Module> (Sx) — compléments par chapitre.
const md = String.raw;

export default {
  1: {
    titre: "Titre du chapitre en casse normale",
    resume: md`## L'essentiel — …\n- points clés…`,
    exercices: md`### Exercice 2 — …\n…\n<details><summary>Voir le corrigé</summary>\n\n…\n\n</details>`,
    qcm: [{ q: "…", choix: ["…", "…", "…", "…"], bonne: 1, explication: "…" }],
  },
};
```
- `bonne` = index (0-based) dans `choix`. **12 questions de QCM et plus** par chapitre, **5 exercices
  supplémentaires corrigés** et plus (numérotés à partir de 2, l'exercice 1 est celui du Markdown),
  minimums du §1.9 0) depuis le 2026-12-07.
- Attention : dans `String.raw`, échapper les backticks et `${`.
- **Déclarer** le fichier dans `SUPPLEMENTS` de `lib/fsjesContenu/index.js`
  (`<id du cours>: <import>`), sinon il n'est pas affiché.
- Avant le commit : contrôle SEO + système marocain [§1.9](controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06)
  (`node scripts/controle-cours.mjs <id>` : il lit aussi les résumés, exercices et QCM ajoutés).

### Norme « cours détaillé » (réécriture des cours FSJES, septembre 2026)
Tous les cours sont réécrits sur ce modèle ; tout nouveau cours doit le suivre.
- **Chapitre (Markdown de `cours.json`)** : bloc `> 🎯 **Objectifs du chapitre**`, sections
  `## N.1 …` expliquées en phrases (pas seulement des tableaux), définitions en citation
  `> **Définition — …**`, exemples chiffrés d'entreprises marocaines (DH, villes, CGNC, lois),
  une section `## N.x Méthode : …`, puis `## ⚠️ Les pièges à éviter`, puis l'exercice type
  examen (`## ✏️ EXERCICE` / `## ✅ CORRECTION`, plusieurs questions, correction détaillée).
  Cible : **1 500 mots et plus** pour l'onglet Cours (1 200 pour les modules très formalisés),
  minimums du §1.9 0) depuis le 2026-12-07 (avant : 1 100 / 900).
  Rien après l'exercice : tout ce qui suit `## ✏️ EXERCICE` part dans l'onglet Exercices.
- **Compléments** : `titre` (**jamais modifié** sur un chapitre publié : il fixe l'URL),
  `description` (meta description propre au chapitre, 100 à 160 caractères), `resume`
  (8 à 12 puces avec les formules), `exercices` (**5 exercices corrigés et plus** dans `<details>`,
  difficulté croissante, corrections pas à pas), `qcm` (**12 questions et plus**, texte brut : pas de LaTeX ni de gras, pas d'option « ci-dessus » car
  les choix sont mélangés).
- Les chapitres peuvent être réordonnés ou complétés (le slug vient du titre, pas du numéro) :
  on n'en supprime jamais un qui est publié.
- Procédure éprouvée : rédiger chaque chapitre dans le scratchpad (`k/<id>/cNN.md` +
  `k/<id>/sNN.js`, plus `head.md`, `annexe.md`, `meta.json`), assembler par script
  (content + fichier de compléments `const chapitres = {…}; export default chapitres;`),
  puis contrôler : toutes les anciennes URL présentes, 6 exercices et 12 QCM par chapitre,
  descriptions uniques, tableaux convertis par `marked`, `$` appariés. Recalculer chaque
  chiffre avec Node avant de l'écrire. Un commit par cours.
- À l'assemblage, n'indenter que le code JS : le Markdown des gabarits md`…` reste en
  colonne 0, sinon `### Exercice` et les puces `- ` ne sont plus reconnus (exercices et
  résumé comptés à zéro). KaTeX est rendu dans le navigateur : contrôler les formules sur
  la page (`.katex-error`, `$` restés bruts), pas avec curl.
- Droit marocain : vérifier les articles sur le texte du Code de commerce (loi 15-95), en
  tenant compte des réformes : livre V remplacé par la loi 73-17 (2018), régime pénal du
  chèque revu par la loi 71-24 (2026). Ne reprendre que ce sur quoi les sources concordent.

### K3 — Modifier ou supprimer un cours
- Refaire un cours (`refais le cours X`) : même démarche que K1 — d'abord la recherche des
  polycopiés, TD et examens des professeurs ([§1.9 0) point 0](controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06)),
  puis réécriture complète bâtie sur ces documents, à la norme « cours détaillé ». Les titres des
  chapitres publiés restent (URL) ; un chapitre nouveau peut s'ajouter, aucun n'est supprimé.
  `refaire les 3 cours plus visités` (2026-12-17) : les modules les plus cliqués dans Search Console
  (28 jours, filtre `/cours/`), hors cours déjà refaits → `introgestion_cours`, `macro1_cours`,
  `ecomaroc_cours`. Quand le cours a déjà une bonne base, on l'**enrichit** chapitre par chapitre plutôt
  que de tout réécrire : sections nouvelles insérées avant `## N.k Méthode` (puis renumérotation),
  exercices 4 à 6 et QCM ajoutés aux compléments, résumés refaits si moins de 8 puces. Chiffres
  marocains récents : la note du HCP « Comptes nationaux des secteurs institutionnels » (décembre) donne
  PIB, RNBD, épargne, FBCF et capacités de financement par secteur. Pièges : le serveur local garde
  `cours.json` en mémoire (`lib/store.js`) → relancer `npm run dev` avant
  `controle-cours` (depuis le 2026-12-27, un simple `touch lib/store.js` ne suffit plus) ;
  un chapitre dont le titre existe aussi dans un autre module reçoit un titre SEO « partagé » qui peut
  dépasser 65 caractères → champ `moduleCourt` dans `cours.json` (ex. « Sciences de gestion »).
  Plusieurs cours refaits dans la même tâche : un commit par cours, `cours.json` et
  `lib/datesContenu.json` indexés cours par cours (version de l'index + l'entrée du cours, `git
  hash-object -w` + `git update-index --cacheinfo`), puis `git commit` sans chemin ; ne pas committer
  les lignes de `datesContenu.json` étrangères à la tâche (ex. pages Bac absentes du sparse-checkout).
  `refaire les 2 cours les plus visités (sans cours déjà refaits)` (2026-12-19) → `maths_cours` et `probas_cours`
  (classement Search Console du 17 décembre : micro, introgestion, macro1, ecomaroc, introdroit et comptagen1 déjà
  refaits). Chrome déconnecté et navigateur intégré sans compte Google : le classement a été relu dans le transcript
  de la session du 17 (`~/.claude/projects/…/*.jsonl`, grep sur `saadconcours.space/cours/`) ; D1 (`wrangler d1
  execute`) demande un `CLOUDFLARE_API_TOKEN`. Programme : `tcn_gestion.pdf` / `tcn_economie.pdf` se téléchargent
  sur **www**.umi.ac.ma (sans `www`, pas de réponse). Mathématiques S1 = fonctions d'une variable (ln, exp, élasticité,
  Taylor, optimisation), fonctions de deux variables, intégrales, suites, matrices : les chapitres « deux variables » et
  « primitives et calcul intégral » vivent dans la Prépa ECT (sortis de `maths_cours` le 2026-11-21, 301 en place) →
  pas réécrits (règle 1.6), mais liés **depuis les chapitres** 5 et 6 : le texte placé avant `# CHAPITRE 1` n'est
  affiché nulle part sur le site. Sources lues : fdc.ma (Pr. Ait Cheikh, cours, TD corrigés et examen blanc de
  probabilités ; Pr. Mourbat, séries ; Pr. Zahraoui), TD et notes « Mathématiques pour l'économie » de H. El Mahjour
  (TC Gestion). Une section nouvelle par chapitre (avant `## N.k Méthode`), exercices 4 à 6, 3 QCM, résumés à 9-11
  puces ; assemblage par script avec contrôle d'aller-retour du fichier de compléments (tableaux `choix` écrits
  `["a", "b"]`, comme l'original, sinon tout le fichier apparaît modifié).
  `refais le cours le plus visité (pas les cours déjà refaits)` (2026-12-20) → `managementorg_cours` (classement du
  17 décembre : il ne reste ensuite que `choixinvest_cours` dans le top 10 ; au-delà, relire Search Console).
  Programme : maquette `tcn_gestion.pdf` (S3, « Management des organisations »). Sources : examens blancs corrigés de
  Management II (fdc.ma, Pr Temnati et Pr Debbagh) ; les PDF de la Pr Benhida arrivent tronqués par `curl`.
  Sections nouvelles choisies **absentes des autres cours de management** (`managementfond`, `introgestion`,
  `managementstrat` ont déjà les rôles de Mintzberg, Katz, PDCA, biais, SWOT) : grep sur `cours.json` et
  `lib/fsjesContenu/` avant de choisir. Pièges d'assemblage : (1) `String.replace(x, chaîne)` interprète `$2`, `$$`,
  `$&` du LaTeX → toujours `replace(x, () => chaîne)` ; (2) le fichier de compléments est en CRLF dans la copie de
  travail → normaliser en LF, réécrire en CRLF ; (3) un `### Exercice` collé à `</details>` sans ligne vide est avalé
  par le bloc HTML (exercice non compté) ; (4) le module a un cahier payant (`docs/cahier-<module>/contenu/*.mjs`) :
  comparer les cas (titres, villes, auteurs) et réécrire tout exercice trop proche (règle « cahier exclusif »).
  `npm run dates:contenu` retire les pages Bac absentes du sparse-checkout : n'indexer que les lignes du module.
  `refais Introduction aux Sciences Économiques` (2026-12-21) → `introeco_cours`, enrichi chapitre par chapitre. Maquette :
  `https://www.umi.ac.ma/wp-content/uploads/2026/03/tcn_economie.pdf` (avec `www`). Supports lisibles : Khouilid (Aïn Chock,
  mastercours.ma), Abdellaoui (FSJES Fès) et « Introduction à l'économie » (mcours.net), TD de l'EST Laâyoune. Les courants
  restent dans `histpensee` : un seul tableau ici. Bonnes réponses des QCM réparties entre A, B, C et D. **Deux sessions
  peuvent modifier `cours.json` en même temps** : ne remplacer que le `content` du module dans le fichier actuel (jamais
  réécrire depuis HEAD) et n'indexer que ses lignes (`git hash-object -w` + `git update-index --cacheinfo`).
  `refais le cours le plus visité (tu ne refais pas les cours déjà refaits)` (2026-12-21) → `choixinvest_cours` (dernier
  du top 10 du 17 décembre : **le top 10 est épuisé**, la prochaine demande doit relire Search Console, 28 jours, filtre
  `/cours/`, et écarter les cours dont le dernier commit est « cours refait »). Programme : descriptif de la licence de la
  FSJES Aïn Chock (`fdc.ma/OLD_SITE/FDC/upLoadAvis/Descriptif.pdf`) ; Scribd (cours de la FSJES Agadir) illisible sans
  compte, Hamliri chapitre 5 en 404 sur fdc.ma, moutamadris.ma renvoie du HTML à `curl`. Sections choisies hors de ce que
  couvrent déjà le module et `analysefin`, `creditbancaire`, `tresorerie` (grep sur `cours.json`) : post-audit, inflation,
  TRI multiples, durée optimale de renouvellement, options réelles, politique de dividende, emprunt bonifié, bêta
  désendetté, BPA. Contrôle KaTeX des 9 chapitres en une fois : iframes ouvertes l'une après l'autre dans l'onglet du
  serveur local (`window.open` navigue l'onglet lui-même) ; une iframe retirée avant la fin du chargement laisse des
  « Cannot read properties of undefined (reading 'ParseError') » dans la console : recharger une page seule pour
  vérifier qu'ils ne viennent pas du cours. Le texte avant `# CHAPITRE 1` (plan du cours) n'est pas affiché, mais le
  formulaire final l'est : y ajouter une ligne par notion nouvelle.
  `refais Économie d'Entreprise` (2026-12-21) → `ecoentreprise_cours` (enrichi : une section, 3 exercices et 2-3 QCM par
  chapitre). La maquette `tcn_economie.pdf` ne donne que le titre et 45 h pour ce module : plan conservé. Chiffres : HCP,
  comptes des secteurs institutionnels 2025 (sociétés non financières), OMTPME, Conseil de la concurrence, OMPIC. Si une
  autre session modifie `cours.json` en même temps, indexer un blob « HEAD + mon cours » (`git hash-object -w`,
  `git update-index --cacheinfo`) au lieu du fichier entier.
  `refaire les 2 cours les plus visités et non encore refaits` (2026-12-22) → `comptaana_cours` (deuxième en vues, après le cours
  arabe d'introduction au droit, voir `cours-droit.md`). Plan des 8 chapitres conservé, enrichi (1-2 sections avant « Méthode »,
  exercices 4-6, 2 QCM, 1 puce), et **chapitre 9 ajouté** « direct costing et coût marginal », demandé par le programme national (S3)
  et absent. Coûts préétablis : une seule section d'ouverture, le reste est un renvoi vers `controlegestion_cours`. Tous les chiffres
  recalculés avec Node. Un **cahier payant existe** (`cahier-comptabilite-analytique-s3`, Drive seulement) : son texte se lit dans
  la visionneuse Drive en faisant défiler le document ; comparer les situations avant de publier de nouveaux exercices.
  Contrôle KaTeX : les formules sont rendues **dans le navigateur**, le HTML du serveur garde les `$` ; compter `.katex-error` là.
  `refaits Comptabilité Générale 2 et cahier de préparation` (2026-12-23) → `comptagen2_cours` (commit 01b8ee9), 11 chapitres
  gardés avec leurs identifiants, 34 points nouveaux tirés des polycopiés et TD de la FSJES Aïn Chock (fdc.ma), puis le cahier
  (V2, 2e édition). Pièges de comptes trouvés dans l'ancienne version : amende à moins d'un an en 4505 (et non 4508), terrain en
  2930, reprise sur titres en 7392, ristourne sur services en 7129. Chaque numéro se vérifie dans le PCGE, puis dans le cahier.
  `Analyse Financière S4 refaits et fais cahier de preparation` (2026-12-23) → `analysefin_cours` (commit 716a07f), 10 chapitres
  gardés avec leurs identifiants, puis le premier cahier du module (V2). Le cahier reprend les chapitres du cours et y renvoie,
  avec des entreprises et des chiffres nouveaux.
  `refaits Statistique Descriptive` (2026-12-26) → `stats_cours` (S2), 6 chapitres gardés, enrichis (2-3 sections avant « Méthode »,
  exercices 4-6, 3-4 QCM, résumés à 10-11 puces). Programme : descriptif de la licence de la FSJES Aïn Chock, « Statistique I »
  (`fdc.ma/OLD_SITE/FDC/upLoadAvis/Descriptif.pdf` ; umi.ac.ma ne répondait pas). Sources : polycopiés Atmani et Daamouch (Aïn Chock),
  Oukarfi (Aïn Sebaâ), TD et contrôles S2 corrigés du Pr El Merouani (Tétouan, elmerouani.jimdofree.com). Chiffres : IPC 2025 et
  Gini 2022 du HCP. Deux pièges : (1) `✔`, `✅`, `❌` ou `⚠` **dans une formule** `$…$` devient une icône SVG et la formule
  reste en texte brut (`EMOJI_TONE` de `mathMarkdown.js`) : mettre le symbole hors des `$` ; `.katex-error` ne le voit pas, il faut
  aussi chercher les `$` restés dans le texte de la page ; (2) `controle-cours` ne compte pas un exercice dont le titre contient
  « corrigé » (« effectifs corrigés ») : changer le titre.
  `refais le cours` Mathématiques Financières S2 (2026-12-26, 67fae62) → `mathfin_cours`, 9 chapitres et titres gardés, sections
  ajoutées avant une section « Méthode », 54 exercices, 119 QCM. Sources : examen blanc et TD Aazi, cours Benomar et Nokairi (Aïn
  Chock, fdc.ma), cours et TD corrigés de Tanger (a.fsjest.ma). Chiffres datés : taux maximum de Bank Al-Maghrib, 13,21 % jusqu'au
  31/03/2027 (ch. 6, **à changer chaque 1er avril**, aussi dans le cahier) ; loi 31-08, articles 103 et 132. À refaire pour tout
  cours chiffré : recalculer par script toutes les égalités des formules (429 contrôlées ici, quelques arrondis faux trouvés).
  `refais le cours Management Stratégique S6` (2026-12-26, cbc9a96) → `managementstrat_cours`, 8 chapitres et titres gardés, 2 à 5
  sections ajoutées par chapitre avant une section « Méthode », exercices 4-7, 14 QCM. Sources : Pr Driss Baakil (FSJES Aïn Sebaâ),
  résumé S6 2020-2021 (pdfcoffee), Benhida « Management II » (Aïn Chock), sujets de concours Master de la base. Notions demandées
  aux concours et absentes de l'ancien cours : impartition, épuration et sophistication, DAS et FCS, dix écoles, seconde matrice du
  BCG. Seuils de notification au Conseil de la concurrence : décret du 22 mai 2023 (1,2 Md DH dans le monde ; 400 MDH au Maroc,
  deux parties à 50 MDH ; 40 % du marché), à revérifier à chaque reprise. Les seuils HHI (1 500 et 2 500) sont ceux des manuels.
  `refais Sociologie des Organisations S3` (2026-12-27) → `sociologieorg_cours` : 7 chapitres et titres gardés, enrichis (2-3 sections avant
  « Méthode », exercices 4-6, 3 QCM), et 3 chapitres **ajoutés** d'après le programme de la Faculté d'Économie et de Gestion de Fès (sommaire
  du support S3 2026-2027, Studocu ; le reste est payant) : 6 attitudes et comportements, 7 motivation et personnalité, 10 conflits et risques
  psychosociaux ; les anciens 6 et 7 deviennent 8 et 9 (URL inchangées). Le leadership et la décision restent dans `managementorg_cours` (lien).
  Autres sources : e-learning d'Oujda, Toulouse (Roggero), Tizi Ouzou, examen blanc de Management II sur fdc.ma. `www.umi.ac.ma` : certificat
  refusé ce jour-là. Droit relu dans `docs/_textes` : Code du travail (art. 9, 24, 40, 549 à 581), loi organique 97-15 sur la grève, loi 55-19.
  QCM : l'ancien fichier avait presque toujours la réponse B → bonnes réponses réparties par script. Cas à ne pas refaire : centre d'appels
  Bab Rayan, Rabat (cahier Management des organisations).
  `refaits controle de gestion avec son cahier` (2026-12-28) → `controlegestion_cours` : 9 chapitres et titres gardés, enrichis (3-4 sections avant
  « Méthode », exercices 4-6, 3 QCM), et 2 chapitres **ajoutés** : 10 approvisionnements et investissements, 11 états de synthèse prévisionnels et
  critique du budget (programmes S6 de Casablanca et de Tanger). Sources : Pr Lotfi et Pr Nokairi (FSJES Aïn Chock, fdc.ma : `curl` expire, l'agent
  web-fetch enregistre le PDF), Pr Bencheikh (FSJES Tanger, `a.fsjest.ma`), OFPPT M207. L'exemple d'Atlas Distribution (ex. 6) continue au
  chapitre 11 : ne pas changer ses chiffres d'un seul côté. Contrôles : un script qui réévalue chaque égalité écrite en LaTeX (622) et chaque ligne
  « Total » des tableaux ; formules testées d'un coup dans l'onglet local avec `katex.renderToString` sur le HTML des chapitres (plus rapide que des
  iframes). Simplexe et graphique : renvoi vers `iaro_cours` ; dates de valeur : `tresorerie_cours` ; VAN : `choixinvest_cours`.
  `refaits 2 cours avec cahier` (2027-01-01) → choix fait dans l'onglet « Cours à refaire » de `/admin/nouvelle-methode` (vues sur 30 jours),
  en gardant les modules qui ont déjà un vieux cahier : `droitsocietes_cours` (383216a) et `droit-famille-ar-s3` (détail dans `cours-droit.md`).
  Droit des sociétés : 8 chapitres, 48 exercices, 112 QCM. Lois 44.24 (modifie la 17-95) et 45.24 (modifie la 5-96) de 2024 intégrées : gérant ou
  associé unique décédé ; la loi 5-96 se lit sur la version arabe consolidée du 22 août 2024 (adala.justice.gov.ma). Sources : Pr Hilani,
  Pr Zouhri et Pr Seffar (FSJES Aïn Chock, fdc.ma), FSJES Mohammedia ; aucun TD ni examen de professeur trouvé. Les autres cours qui parlent
  de la SARL (`droitaffaires_cours` surtout) n'ont pas été relus sur ces deux lois.
  `refais 2 cours avec cahier` (2027-01-01, 2e série) → même méthode : `droitaffaires_cours` (d60805b, 10 chapitres, 60 exercices) et
  `introduction-etude-droit-musulman-s1` (8cebe0d, détail dans `cours-droit.md`). Droit des affaires : loi 71-24 sur le chèque (interdiction
  de 5 ans, amendes de 0,5 à 1,5 %), loi 58-25, 21-18 (sûretés mobilières), 69-21 (délais de paiement). Le Code de commerce se lit sur la
  version arabe consolidée de 2026 (adala.justice.gov.ma) : extraction avec PyMuPDF, puis `docs/_outils/article-ar.mjs`.
- **Taux de l'année (loi de finances)** — passage au barème 2027 fait le 2026-12-25 (LF n° 60-26, BO 7568 bis du
  11 décembre 2026). À refaire chaque décembre, dans cet ordre : `fiscalite_cours` (ch. 1, 4, 6, 7, formulaire),
  `fiscalite2_cours` (tous les chapitres sauf 8), `grh_cours` ch. 5, `comptasoc_cours` ch. 3, `entrepreneuriat_cours` ch. 4,
  `ecomaroc_cours` ch. 7, leurs compléments `lib/fsjesContenu/`, puis le Bac (`2bac/droit-1.js`), `lib/guidesHubs.js` et
  `finances-publiques-ar-s3`. 2027 : IR 60 000 / 80 000 / 100 000 / 180 000 à 0, 10, 20, 34, 37 % (− 6 000, 14 000, 28 000,
  33 400) ; charges de famille 700 DH, plafond 4 200 ; frais professionnels 45 %, plafond 35 000 ; intérêts d'un particulier
  28 % (26 en 2028, 24, 22, puis 20 en 2031) ; même client CPU / auto-entrepreneur 20 % au-delà de 100 000 ; dispense de
  retenue sur loyers 60 000 ; profits fonciers exonérés jusqu'à 200 000 ; retraite 18 % du RGI. Dividendes : le taux suit
  l'**exercice d'origine** des bénéfices (10 % à partir de ceux de 2026), pas la date du versement. Barèmes différents déjà
  votés pour 2028, 2029, 2030 et 2031. Le BO arabe s'extrait mal avec `pdftotext` : rendre les pages en images.
  Titre Google d'un chapitre trop long : champ facultatif `titreGoogle` (≤ 65 caractères) dans `lib/fsjesContenu/`.
- Modifier : éditer `content` (respecter la convention), ou le fichier de compléments, puis
  contrôle [§1.9](controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06)
  (`node scripts/controle-cours.mjs <id>`) : une réécriture est l'occasion de remettre les chiffres
  à l'année en cours.
- Supprimer : retirer l'entrée de `cours.json`, supprimer son fichier `lib/fsjesContenu/…` et sa
  ligne dans `index.js`, chercher les liens `/cours/<id>` dans `blog.json` et les corriger.
- Séparer un module en deux (`le cours X doit être séparé en Y (Sx) et Z (Sy)`, précédent :
  Statistiques et Probabilités → `stats_cours` S2 + `probas_cours` S3, 2026-09-27) : le module
  d'origine garde son `id` (ses URL et les liens du blog restent valides) ; les chapitres déplacés
  gardent leur `titre`, donc leur slug, et chaque ancienne URL `/cours/<ancien>/<slug>` reçoit une
  301 vers `/cours/<nouveau>/<slug>` dans `public/_redirects`. Découper les compléments par script
  (blocs de l'ancien fichier renumérotés), compléter chaque nouveau module jusqu'à un programme
  complet (norme « cours détaillé »), séparer `MOTIFS` et relier les deux modules entre eux
  (liens dans les chapitres et l'annexe).
  Deuxième précédent : `ajoute macroéconomie 1 dans S1 gestion` (2026-10-28). L'ancien
  « Macroéconomie » (S2) contenait le programme des deux modules : ses chapitres 1 à 4
  (comptabilité nationale, agrégats, ERE, consommation et investissement) sont passés dans
  `macro1_cours` (S1, parcours gestion) + un chapitre « Classiques et keynésiens » ;
  `macro_cours` est devenu « Macroéconomie 2 » (S2, commun) avec deux chapitres ajoutés
  (marché du travail et offre globale, modèle OG-DG). Le programme officiel est celui du
  **tronc commun national** du réseau des doyens (maquettes publiées par l'UMI, mars 2026 :
  `umi.ac.ma/wp-content/uploads/2026/03/tcn_gestion.pdf` et `tcn_economie.pdf`, texte extrait
  avec `pdftotext`). Gestion : Macro 1 en S1, Macro 2 en S2 ; Économie : Macro 1 en S2,
  Macro 2 en S3. Le S1 Gestion y compte 7 modules (Macroéconomie 1 incluse) : le guide
  `comment_valider_le_s1_gestion_fsjes_maroc` a été mis à jour en conséquence.
  **Correction du 2026-11-30 (Saad : « macroéconomie est pour gestion et économie »)** : `macro1_cours`
  et `macro_cours` sont tous deux `parcours: ""` (communs). Un cours n'a qu'un `semestre` : on garde
  celui de Gestion (S1 pour Macro 1, S2 pour Macro 2). Vérifié dans les maquettes (texte extrait avec
  `pdftotext -layout`) : en Économie, les **programmes** ne suivent pas les noms. Macro 1 Économie (S2) =
  OG-DG, IS-LM, offre agrégée → couverte par `macro_cours` ch. 3-5 ; Macro 2 Économie (S3) = consommation et
  investissement keynésiens, multiplicateur, monnaie, IS-LM et politiques → `macro_cours` ch. 1-3 +
  `macro1_cours` ch. 4. Le descriptif de Macro 1 Gestion est vide dans la maquette ; Macro 2 Gestion = biens
  et services, monnaie, IS-LM, travail, OA-DA, Phillips (= `macro_cours`). Les en-têtes des deux cours
  orientent l'étudiant d'Économie vers les bons chapitres. Même règle pour tout module du tronc commun
  dont le semestre ou le contenu change selon le parcours : comparer les deux maquettes, pas seulement les titres.
  Troisième précédent : `ajoute cours estimation et echantillonnage s4 economie` (2026-10-30). Les chapitres 7
  et 8 de `probas_cours` ont rejoint `echantillonnage_cours` (S4, parcours économie), qui compte 6 chapitres :
  lois utiles, techniques d'échantillonnage, distributions, estimation ponctuelle, intervalle de confiance,
  tests. Quand un chapitre publié est réparti sur plusieurs chapitres, il ne garde pas son titre : son ancienne
  URL part en 301 vers le chapitre qui en reprend l'essentiel (ici `l-estimation-par-intervalle-de-confiance`).
  Mettre à jour aussi la 301 plus ancienne qui visait cette URL, pour éviter une redirection en deux temps.
  Quatrième précédent : `ajoute cours Méthodologie de travail universitaire et fais cahier de préparation` + un support
  PDF (2026-12-22). `mtu_cours` (S1, 9 chapitres) : 5 chapitres nouveaux et les 4 chapitres de méthode de
  `languessoft_cours` (organisation, notes, sources, écrits), déplacés puis enrichis jusqu'aux minimums §1.9 ;
  4 redirections 301, `languessoft_cours` garde 4 chapitres et renvoie à la MTU. **Un support de professeur peut être
  périmé** : celui-ci décrivait la licence de 2023 (30 + 6 + 6 modules) ; l'arrêté n° 1890-25 (BO n° 7488 du
  5 mars 2026) fixe 34 + 4 + 4. Vérifier au Bulletin officiel toute règle de validation, de crédits ou de part à
  distance avant de la reprendre. Un module transversal n'est pas dans « courses titles left.md » : rien à cocher.

---

**Plan détaillé** (2026-12-25) : la page d'un cours (licence, droit, prépa) affiche le plan de chaque chapitre
(`app/_shared/PlanDetaille.js`), tiré automatiquement des titres `##` / `###` de l'onglet Cours, avec un lien vers
chaque section (`app/_shared/ancresCours.js`). Rien à écrire en plus : des titres précis suffisent.

### K4 — Cours ENCG — supprimé
**Espaces ENCG et Taalim supprimés le 2026-10-29** (« delete ENCG and Taalim section, they are unused,
keep Droit — la FSJES, c'est l'économie-gestion et le droit »). Pages, console, données (`encg.json`, les
4 sujets Taalim et leurs scans), niveaux `post_bac` / `taalim` et catégorie ENS retirés ; anciennes adresses en
301 (`public/_redirects`). Les sujets de **Master** passés dans une ENCG restent des concours de Master (C1).
**Le TAFEM a été rouvert le 2026-12-22** (`/tafem`) : « ajoute un sujet TAFEM » suit X2 (`recettes/site.md`).
Une demande « ajoute un cours ENCG » ou « ajoute un sujet Taalim » : **ne pas recréer l'espace**, le signaler et
demander. Un sujet de Master d'une ENCG suit C1/C2.
