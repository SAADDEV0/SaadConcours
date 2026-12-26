// Management stratégique (S6) — compléments par chapitre : description SEO, résumé, exercices 2 à 7, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Du management à la stratégie",
    description: "Management et stratégie : fonctions PODC, rôles de Mintzberg, efficacité et efficience, niveaux de décision d'Ansoff, niveaux de stratégie et DAS.",
    resume: md`
## L'essentiel — Du management à la stratégie

- **Management** : orienter l'organisation vers ses objectifs en coordonnant ses ressources ; cycle **PODC** (planifier, organiser, diriger, contrôler).
- **Mintzberg** : 10 rôles du manager en trois familles (interpersonnels, informationnels, décisionnels).
- **Efficacité** = résultat / objectif ; **efficience** = résultat / moyens ; **pertinence** = adéquation des objectifs et des moyens au contexte.
- **Ansoff** : décisions stratégiques (long terme, risque élevé), tactiques (organisation des moyens), opérationnelles (courantes).
- **Management stratégique** : « faire les bonnes choses » ; **management opérationnel** : « bien faire les choses ».
- **Stratégie** : objectifs à long terme, choix d'actions, allocation des ressources (Chandler) ; position unique et choix (Porter).
- **Finalité → mission → métier → vision → objectifs SMART** ; rythme annuel : $t = (V_f / V_i)^{1/n} - 1$.
- Trois niveaux : **groupe** (corporate), **activité** (business), **fonctionnel**.
- Démarche **LCAG** : diagnostic externe et interne → choix → mise en œuvre → contrôle ; stratégie délibérée et **émergente**.
- **DAS** : mêmes FCS, mêmes concurrents, technologies proches ; axes d'**Abell** (clients, fonctions, technologies).
- **Six critères** de segmentation : clientèle, usage, distribution, concurrence, technologie, structure des coûts ; taux de partage = coûts partagés / coût total.
- **Parties prenantes** (Freeman) et **gouvernance** : la direction arbitre entre des attentes différentes.
`,
    exercices: md`
### Exercice 2 — Rôles du manager

Associez chaque activité d'une directrice d'agence bancaire à un rôle de Mintzberg :
1. Elle représente la banque à l'inauguration d'une école.
2. Elle lit chaque matin la presse économique et les notes de la direction régionale.
3. Elle répartit le budget de prospection entre ses conseillers.
4. Elle négocie un accord de domiciliation des salaires avec une entreprise.
5. Elle apaise un conflit entre deux conseillers.

<details><summary>Voir le corrigé</summary>

1. **Symbole** (rôle interpersonnel).
2. **Observateur** (rôle informationnel).
3. **Répartiteur de ressources** (rôle décisionnel).
4. **Négociateur** (rôle décisionnel).
5. **Régulateur** (rôle décisionnel), mais aussi **leader** (rôle interpersonnel).

</details>

### Exercice 3 — Efficacité et efficience de deux usines

| Usine | Objectif (unités) | Production réalisée | Coût total (DH) |
|---|---:|---:|---:|
| A | 50 000 | 52 000 | 3 120 000 |
| B | 50 000 | 45 000 | 2 475 000 |

1. Calculez l'efficacité et le coût unitaire de chaque usine.
2. Quelle usine est la plus performante ? Nuancez.

<details><summary>Voir le corrigé</summary>

**1)** A : efficacité **104 %**, coût unitaire $3\,120\,000 / 52\,000 = \mathbf{60}$ DH. B : efficacité **90 %**, coût unitaire $2\,475\,000 / 45\,000 = \mathbf{55}$ DH.

**2)** A est plus **efficace**, B plus **efficiente**. Le jugement dépend du contexte : si la demande est forte, les unités manquantes de B sont des ventes perdues ; si la demande est faible, la production supplémentaire de A risque de finir en stock. La performance doit être appréciée par rapport à la **pertinence** des objectifs.

</details>

### Exercice 4 — Finalité, mission, métier ou objectif ?

Une école privée de langues d'Oujda écrit dans sa brochure :
1. « Former des jeunes capables de travailler partout dans le monde. »
2. « Nous concevons et animons des cours de langues en petits groupes. »
3. « Atteindre 900 inscrits à la rentrée 2028. »
4. « Permettre à chaque famille de l'Oriental d'accéder aux langues, quel que soit son revenu. »
5. « Devenir la première école de langues de l'Oriental. »

Associez chaque phrase à une notion : finalité, mission, métier, vision, objectif. Précisez laquelle est SMART.

<details><summary>Voir le corrigé</summary>

**Démarche** : pour chaque phrase, on cherche la question à laquelle elle répond.

1. **Mission** : elle dit ce que l'école apporte et à qui (des jeunes).
2. **Métier** : elle décrit un savoir-faire (concevoir et animer des cours).
3. **Objectif** : un nombre et une date.
4. **Finalité** sociétale : la raison profonde de l'école, sans échéance.
5. **Vision** : l'image future souhaitée.

Seule la phrase 3 est **SMART** : elle est précise (inscrits), mesurable (900) et datée (rentrée 2028). On vérifierait encore qu'elle est réaliste en la comparant au nombre actuel d'inscrits.

</details>

### Exercice 5 — Le centre de relation client de Rabat

Un centre d'appels prévoyait de traiter 180 000 appels avec 45 agents, pour un budget de 9,9 MDH. Il a traité 171 000 appels avec 40 agents, pour 9,234 MDH.

1. Calculez le taux d'efficacité.
2. Calculez la productivité par agent, prévue et réelle.
3. Calculez le coût par appel, prévu et réel.
4. Rédigez un commentaire de quatre lignes pour la direction.

<details><summary>Voir le corrigé</summary>

**1)** Efficacité $= 171\,000 / 180\,000 = \mathbf{95\,\%}$ : l'objectif est manqué de 5 %.

**2)** Productivité prévue : $180\,000 / 45 = \mathbf{4\,000}$ appels par agent. Productivité réelle : $171\,000 / 40 = \mathbf{4\,275}$ appels par agent, soit $+6{,}9\,\%$.

**3)** Coût prévu : $9\,900\,000 / 180\,000 = \mathbf{55}$ DH par appel. Coût réel : $9\,234\,000 / 171\,000 = \mathbf{54}$ DH par appel.

**4)** Le centre est **moins efficace** que prévu (95 %) mais **plus efficient** : chaque agent traite plus d'appels et chaque appel coûte 1 DH de moins. Le retard vient surtout de l'effectif : il manque 5 agents. Avec 45 agents à la productivité réelle, le centre aurait traité $45 \times 4\,275 = 192\,375$ appels et dépassé son objectif. Il reste à vérifier la **qualité** : une productivité plus forte peut cacher des appels trop courts et des clients mécontents.

</details>

### Exercice 6 — Combien de DAS pour cette imprimerie ?

Une imprimerie de Casablanca fabrique des manuels scolaires, des cahiers et des étiquettes alimentaires.

| | Manuels | Cahiers | Étiquettes |
|---|---|---|---|
| Clients | Éditeurs, librairies | Librairies, grossistes | Industriels agroalimentaires |
| Machines | Offset, reliure | Offset, reliure | Flexographie |
| Concurrents | Imprimeurs scolaires | Imprimeurs scolaires | Fabricants d'emballages |
| Coût total (MDH) | 14 | 10 | 12 |
| dont partagé avec les deux autres (MDH) | 8,4 | 7 | 1,8 |

1. Calculez le taux de partage des coûts de chaque produit.
2. Proposez un découpage en DAS et justifiez-le par au moins trois critères.
3. Citez deux FCS propres à chaque DAS.

<details><summary>Voir le corrigé</summary>

**1)** Manuels : $8{,}4 / 14 = \mathbf{60\,\%}$. Cahiers : $7 / 10 = \mathbf{70\,\%}$. Étiquettes : $1{,}8 / 12 = \mathbf{15\,\%}$.

**2)** **Deux DAS** :
- **Imprimerie scolaire** (manuels et cahiers) : clients voisins, mêmes machines, mêmes concurrents, coûts en majorité partagés ;
- **Étiquettes alimentaires** : clients industriels, technologie différente, autres concurrents, coûts presque tous spécifiques (85 %).

**3)** Imprimerie scolaire : capacité à livrer avant la rentrée, coût du papier. Étiquettes : respect des normes de contact alimentaire, délais courts et qualité d'impression.

**Attention** : manuels et cahiers sont deux **produits** différents, mais un seul DAS. Le critère n'est pas le produit, c'est la combinaison de facteurs clés de succès.

</details>

### Exercice 7 — Dissertation guidée (synthèse)

**Sujet** : « Dans un environnement instable, la planification stratégique garde-t-elle un sens ? »

Rédigez une introduction complète, un plan détaillé en deux parties avec exemples, et une conclusion.

<details><summary>Voir le corrigé</summary>

**Introduction** — *Accroche* : sécheresses, hausses de l'énergie et arrivée d'acteurs numériques ont bousculé en quelques années les prévisions de nombreuses entreprises marocaines. *Définition* : la planification stratégique est une démarche formelle qui fixe des objectifs à plusieurs années et programme les moyens de les atteindre. *Problématique* : faut-il renoncer à planifier quand l'avenir devient difficile à prévoir ? *Annonce* : la planification reste utile pour orienter l'entreprise (I), à condition d'être souple et de laisser place à l'apprentissage (II).

**I. La planification donne une direction**
- A. Elle oblige à faire un diagnostic et des choix : allocation des ressources entre DAS, comme le montrent Chandler et le modèle LCAG.
- B. Elle coordonne et rassure : les services, les banques et les actionnaires disposent d'un cadre commun. Exemple : une cimenterie qui investit pour vingt ans ne peut pas décider au jour le jour.

**II. Elle doit rester ouverte à l'imprévu**
- A. Ses limites : rationalité limitée (Simon), rigidité, coupure entre ceux qui pensent et ceux qui font. Pour Mintzberg, une partie de la stratégie réalisée est **émergente**.
- B. Les solutions : scénarios, plan glissant revu chaque année, veille, marges de manœuvre laissées aux équipes. Exemple : un commerçant qui teste la vente en ligne sur une ville avant de généraliser.

**Conclusion** — La planification ne prédit pas l'avenir : elle prépare l'entreprise à y réagir. Le plan compte moins que la réflexion qu'il impose. *Ouverture* : les données en temps réel permettent-elles d'aller vers une stratégie continue ?

**Ce qui rapporte des points** : définir les termes, citer deux ou trois auteurs à bon escient, illustrer chaque idée, et répondre clairement à la question posée.

</details>
`,
    qcm: [
      { q: "Le cycle PODC comprend :", choix: ["Planifier, organiser, diriger, contrôler", "Produire, organiser, décider, contrôler", "Prévoir, observer, diffuser, compter", "Piloter, ordonner, déléguer, communiquer"], bonne: 0, explication: "Fonctions héritées de Fayol." },
      { q: "L'efficience mesure :", choix: ["L'atteinte des objectifs", "L'adéquation au contexte", "La satisfaction des clients", "Le rapport entre résultats et moyens consommés"], bonne: 3, explication: "Faire mieux avec moins." },
      { q: "Selon Ansoff, une décision stratégique est :", choix: ["À court terme et répétitive", "À long terme et difficilement réversible", "Prise par les chefs d'équipe", "Sans risque"], bonne: 1, explication: "Elle engage l'entreprise face à son environnement." },
      { q: "Le choix d'un fournisseur de fournitures de bureau est une décision :", choix: ["Opérationnelle", "Stratégique", "Tactique", "Corporate"], bonne: 0, explication: "Courante et réversible." },
      { q: "Pour Chandler, la stratégie consiste notamment à :", choix: ["Fixer les prix", "Recruter les cadres", "Déterminer les objectifs à long terme et allouer les ressources", "Tenir la comptabilité"], bonne: 2, explication: "Définition de 1962." },
      { q: "La stratégie qui se forme sans avoir été planifiée est dite :", choix: ["Délibérée", "Émergente", "Fonctionnelle", "Générique"], bonne: 1, explication: "Concept de Mintzberg." },
      { q: "Un DAS regroupe des activités qui ont en commun :", choix: ["Le même siège social", "Le même prix", "Le même directeur", "Les mêmes facteurs clés de succès et concurrents"], bonne: 3, explication: "C'est la base de la segmentation stratégique." },
      { q: "Les trois axes d'Abell sont :", choix: ["Prix, produit, place", "Forces, faiblesses, opportunités", "Clients, fonctions, technologies", "Coûts, qualité, délais"], bonne: 2, explication: "À qui, quoi, comment." },
      { q: "Choisir les activités d'un groupe relève de la stratégie :", choix: ["De groupe (corporate)", "Fonctionnelle", "D'activité", "Opérationnelle"], bonne: 0, explication: "Allocation des ressources entre DAS." },
      { q: "Objectif 200 unités, réalisé 180 unités. L'efficacité est de :", choix: ["111 %", "20 %", "90 %", "180 %"], bonne: 2, explication: "180 / 200." },
      { q: "« Faire les bonnes choses » résume :", choix: ["Le management opérationnel", "Le contrôle budgétaire", "Le management stratégique", "L'efficience"], bonne: 2, explication: "Bien faire les choses relève du management opérationnel." },
      { q: "« Trier, presser et certifier l'amande d'argan » décrit pour une coopérative :", choix: ["Son métier", "Sa vision", "Sa finalité", "Son objectif"], bonne: 0, explication: "Le métier est le savoir-faire maîtrisé." },
      { q: "Un produit coûte 10 MDH, dont 7 MDH partagés avec un autre produit. Ce critère conduit plutôt à :", choix: ["Séparer les deux produits en deux DAS", "Abandonner l'un des deux", "Créer une filiale", "Regrouper les deux produits dans un même DAS"], bonne: 3, explication: "Le taux de partage est de 70 % : les coûts communs dominent." },
      { q: "Passer de 20 à 24,2 MDH de ventes en deux ans suppose une croissance annuelle moyenne de :", choix: ["21 %", "10,5 %", "10 %", "12,1 %"], bonne: 2, explication: "(24,2 / 20) puissance 1/2 donne 1,10." },
    ],
  },

  2: {
    titre: "Les théories des organisations",
    description: "Théories des organisations : Taylor, Fayol, Weber, Mayo, Simon, contingence, Crozier, coûts de transaction, agence, ressources et néo-institutionnalisme.",
    resume: md`
## L'essentiel — Les théories des organisations

- **Classiques** : Taylor (organisation scientifique du travail), Fayol (administration, unité de commandement), Weber (bureaucratie légale-rationnelle).
- **Relations humaines** : Mayo (Hawthorne, organisation informelle), Maslow, Herzberg, McGregor, Likert.
- **Simon** : **rationalité limitée**, solution satisfaisante ; Cyert et March : l'entreprise comme coalition ; modèle de la « poubelle ».
- **Systémique** : l'organisation est un système ouvert ; **contingence** : pas de meilleure structure universelle.
- Burns et Stalker (mécaniste / organique), Lawrence et Lorsch (différenciation / intégration), Woodward (technologie), Aston (taille).
- **Crozier** : le pouvoir vient de la maîtrise d'une **zone d'incertitude**.
- **Coûts de transaction** (Coase, Williamson) : marché ou hiérarchie selon la spécificité des actifs, l'incertitude et la fréquence.
- **Agence** (Jensen et Meckling) : principal et agent ; coûts d'agence = contrôle + incitation + perte résiduelle.
- **Ressources** (Penrose, Barney) ; **néo-institutionnalisme** : isomorphisme coercitif, mimétique, normatif.
- **Dix écoles** (Mintzberg) : 3 normatives (conception, planification, positionnement), 6 descriptives (entrepreneuriale, cognitive, apprentissage, pouvoir, culturelle, environnementale), 1 de synthèse (configuration).
- **Adaptation** (partir de l'environnement, Porter) ou **intention** (partir des ressources, Hamel et Prahalad).
`,
    exercices: md`
### Exercice 2 — Quelle théorie ?

Associez chaque situation à une théorie :
1. Une banque adopte les mêmes outils de conformité que ses concurrentes sous la pression de la banque centrale.
2. Un dirigeant choisit le premier fournisseur acceptable sans comparer toutes les offres.
3. Une start-up sans hiérarchie formelle réussit sur un marché très changeant.
4. Des actionnaires lient la rémunération du PDG au cours de bourse.
5. Un constructeur automobile intègre la fabrication d'une pièce très spécifique.

<details><summary>Voir le corrigé</summary>

1. **Néo-institutionnalisme** (isomorphisme coercitif).
2. **Simon** (rationalité limitée, solution satisfaisante).
3. **Contingence** (structure organique adaptée à un environnement instable, Burns et Stalker).
4. **Théorie de l'agence** (mécanisme d'incitation pour aligner les intérêts).
5. **Coûts de transaction** (actif spécifique : la hiérarchie est préférable au marché).

</details>

### Exercice 3 — Faire ou faire faire

Une entreprise hésite à externaliser son service informatique. Coût interne annuel : 2 400 000 DH. Offre d'un prestataire : 1 800 000 DH par an, plus des coûts de transaction estimés (sélection, contrat, contrôle) de 250 000 DH par an. Ses logiciels sont très spécifiques et les données sensibles.

1. Comparez les coûts.
2. Quels risques la théorie de Williamson met-elle en évidence ?
3. Quelle solution proposer ?

<details><summary>Voir le corrigé</summary>

**1)** Externalisation : $1\,800\,000 + 250\,000 = 2\,050\,000$ DH, soit une économie apparente de **350 000 DH** par an.

**2)** Actifs **spécifiques** (logiciels propres) et **incertitude** élevée : risque d'**opportunisme** du prestataire (hausses de prix une fois l'entreprise dépendante, qualité insuffisante), coûts de changement élevés, risques sur la confidentialité des données ; les coûts de transaction réels pourraient dépasser l'estimation.

**3)** Externaliser les activités **standard** (infrastructure, assistance aux utilisateurs) et garder en interne le **cœur** (logiciels spécifiques, sécurité des données), ou signer un contrat long avec des clauses de réversibilité, de niveau de service et de confidentialité.

</details>

### Exercice 4 — À quelle école appartient ce dirigeant ?

Cinq dirigeants racontent comment est née leur stratégie :
1. « J'ai toujours vu cette usine dans ma tête, bien avant de trouver le terrain. »
2. « Notre service du plan a rédigé un document de 80 pages avec un calendrier. »
3. « Nous avons essayé, raté, corrigé. Au bout de trois ans, une ligne s'est dessinée. »
4. « Les directions du Nord et du Sud ont fini par trouver un compromis. »
5. « Nous avons étudié la rentabilité de chaque segment, puis choisi le plus attractif. »

Nommez l'école de pensée stratégique et dites si elle est normative ou descriptive.

<details><summary>Voir le corrigé</summary>

1. École **entrepreneuriale** (vision du fondateur) : descriptive.
2. École de la **planification** (processus formel) : normative.
3. École de l'**apprentissage** (essais, émergence) : descriptive.
4. École du **pouvoir** (négociation interne) : descriptive.
5. École du **positionnement** (analyse du secteur) : normative.

**Astuce** : cherchez le verbe. Voir → entrepreneuriale ; planifier → planification ; essayer → apprentissage ; négocier → pouvoir ; analyser → positionnement.

</details>

### Exercice 5 — Combien coûte la délégation ?

Les associés d'une chaîne de pharmacies vétérinaires de Beni Mellal ont nommé un directeur salarié. Sans aucun contrôle, ils estiment perdre 3,1 MDH par an à cause de décisions contraires à leurs intérêts. Ils envisagent : un audit annuel (0,40 MDH), un comité de suivi (0,25 MDH) et une prime liée au résultat (0,60 MDH). La perte résiduelle tomberait à 0,90 MDH.

1. Classez chaque montant dans une catégorie de coûts d'agence.
2. Calculez le coût d'agence total avec le dispositif.
3. Le dispositif est-il rentable ?
4. Faut-il chercher à supprimer toute perte résiduelle ?

<details><summary>Voir le corrigé</summary>

**1)** Audit et comité : coûts de **contrôle** (0,65 MDH). Prime : coût d'**incitation** (0,60 MDH). Le reste : **perte résiduelle** (0,90 MDH).

**2)** $0{,}40 + 0{,}25 + 0{,}60 + 0{,}90 = \mathbf{2{,}15\ MDH}$.

**3)** Oui : le coût passe de 3,10 à 2,15 MDH, soit un gain de $\mathbf{0{,}95\ MDH}$ par an.

**4)** Non. Chaque contrôle supplémentaire coûte de l'argent et peut démotiver le directeur. On s'arrête quand un dirham de contrôle évite moins d'un dirham de perte. C'est pourquoi une perte résiduelle subsiste toujours.

</details>

### Exercice 6 — Nettoyage industriel : marché ou hiérarchie ?

Une usine de Mohammedia assure elle-même le nettoyage de ses cuves pour 2,40 MDH par an. Un prestataire propose 2,00 MDH ; le suivi du contrat coûterait 0,15 MDH.

1. Calculez l'économie apparente.
2. Le nettoyage demande un robot conçu pour ces cuves, que le prestataire serait seul à posséder. Au renouvellement, il pourrait augmenter son prix de 18 %. Refaites le calcul.
3. Quelle notion de Williamson explique ce résultat ? Quelle solution proposez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Coût externe : $2{,}00 + 0{,}15 = 2{,}15$ MDH. Économie : $2{,}40 - 2{,}15 = \mathbf{0{,}25\ MDH}$ par an.

**2)** Nouveau prix : $2{,}00 \times 1{,}18 = 2{,}36$ MDH ; coût externe : $2{,}36 + 0{,}15 = \mathbf{2{,}51\ MDH}$. L'externalisation coûte désormais 0,11 MDH **de plus** que le nettoyage interne.

**3)** La **spécificité des actifs** : le robot ne sert qu'à ce client et le client n'a pas d'autre prestataire. L'usine s'expose à l'**opportunisme**. Solutions : garder l'activité ; ou acheter le robot et n'externaliser que la main-d'œuvre ; ou signer un contrat long avec une formule de révision des prix.

**Leçon** : comparer deux prix ne suffit pas, il faut imaginer la situation **au renouvellement**.

</details>

### Exercice 7 — La clinique du Souss (synthèse)

Une clinique d'Agadir compte 320 salariés. Son fondateur, médecin, décide de tout. Les chirurgiens refusent le nouveau logiciel de planning du bloc, dont ils sont les seuls à comprendre les contraintes. La clinique vise une accréditation « parce que les cliniques de Casablanca l'ont obtenue ». Un groupe concurrent ouvre à proximité. La directrice administrative a testé, sans en parler, la prise de rendez-vous par téléphone mobile dans un service : les absences ont baissé, et l'idée s'étend.

1. Expliquez le comportement des chirurgiens.
2. Pourquoi viser l'accréditation ? Nommez la théorie.
3. À quelle école de pensée rattachez-vous le fondateur ? Et la prise de rendez-vous mobile ?
4. La structure actuelle est-elle adaptée ? Utilisez la contingence.
5. Proposez trois recommandations reliées à vos réponses.

<details><summary>Voir le corrigé</summary>

**1)** **Crozier** : la connaissance des contraintes du bloc est une **zone d'incertitude**. Le logiciel rend cette information visible et réduit le pouvoir des chirurgiens. Leur refus est rationnel de leur point de vue.

**2)** **Néo-institutionnalisme** : isomorphisme **mimétique** (imiter les cliniques de référence), renforcé par une pression **normative** du corps médical. L'accréditation apporte de la légitimité auprès des patients et des assureurs, et peut aussi améliorer la qualité.

**3)** Fondateur : école **entrepreneuriale**. Rendez-vous mobile : école de l'**apprentissage**, car une initiative locale devient peu à peu une stratégie **émergente**.

**4)** Non. La taille (320 salariés) et un environnement devenu concurrentiel, donc plus instable, appellent plus de **délégation** (groupe d'Aston, Burns et Stalker). Tout faire remonter au fondateur ralentit la clinique.

**5)** Recommandations :
- associer deux chirurgiens au paramétrage du logiciel, pour transformer leur savoir en rôle reconnu (réponse 1) ;
- utiliser l'accréditation comme projet qualité, avec des indicateurs utiles aux patients, et non comme simple image (réponse 2) ;
- créer un comité de direction avec des délégations écrites et un budget d'expérimentation pour les services (réponses 3 et 4).

**Barème sur 20** : 4 points par question ; la moitié pour la théorie juste, l'autre moitié pour son application aux faits.

</details>
`,
    qcm: [
      { q: "La bureaucratie comme forme rationnelle d'organisation a été décrite par :", choix: ["Taylor", "Mayo", "Simon", "Weber"], bonne: 3, explication: "Autorité légale-rationnelle." },
      { q: "La rationalité limitée est un concept de :", choix: ["Henri Fayol", "Herbert Simon", "Michael Porter", "Max Weber"], bonne: 1, explication: "Les décideurs cherchent une solution satisfaisante." },
      { q: "Selon Burns et Stalker, un environnement instable appelle une structure :", choix: ["Organique", "Mécaniste", "Bureaucratique", "Centralisée"], bonne: 0, explication: "Souple et peu formalisée." },
      { q: "Lawrence et Lorsch mettent en évidence le couple :", choix: ["Offre et demande", "Prix et qualité", "Différenciation et intégration", "Centralisation et coûts"], bonne: 2, explication: "Plus de différenciation exige plus d'intégration." },
      { q: "Pour Crozier, le pouvoir d'un acteur vient principalement :", choix: ["De son salaire", "De la maîtrise d'une zone d'incertitude", "De son âge", "De son diplôme uniquement"], bonne: 1, explication: "Expertise, information, relations, règles." },
      { q: "Les coûts de transaction sont :", choix: ["Les coûts de production", "Les impôts", "Les salaires", "Les coûts liés au recours au marché"], bonne: 3, explication: "Rechercher, négocier, contrôler un contrat." },
      { q: "Selon Williamson, des actifs très spécifiques incitent à :", choix: ["Recourir au marché", "Supprimer l'activité", "Intégrer l'activité (hiérarchie)", "Baisser les prix"], bonne: 2, explication: "Le risque d'opportunisme est élevé." },
      { q: "Dans la théorie de l'agence, le dirigeant salarié est :", choix: ["L'agent", "Le principal", "Le régulateur", "Le prescripteur"], bonne: 0, explication: "Les actionnaires sont le principal." },
      { q: "Imiter les entreprises qui réussissent en situation d'incertitude est un isomorphisme :", choix: ["Coercitif", "Normatif", "Mimétique", "Économique"], bonne: 2, explication: "DiMaggio et Powell." },
      { q: "Les expériences de Hawthorne ont révélé l'importance :", choix: ["De l'organisation informelle et de la considération", "Du chronométrage", "De la bureaucratie", "Des coûts de transaction"], bonne: 0, explication: "École des relations humaines." },
      { q: "Parmi ces écoles de pensée stratégique, laquelle est normative ?", choix: ["L'école du pouvoir", "L'école culturelle", "L'école de l'apprentissage", "L'école du positionnement"], bonne: 3, explication: "Conception, planification et positionnement disent comment il faut faire." },
      { q: "Pour l'école de l'apprentissage, la stratégie :", choix: ["Émerge peu à peu des essais et des erreurs", "Résulte d'un plan formel", "Dépend de la seule vision du fondateur", "Est imposée par l'environnement"], bonne: 0, explication: "C'est la stratégie émergente de Mintzberg." },
      { q: "La vision fondée sur l'intention stratégique part :", choix: ["De l'analyse du secteur", "Des attentes de l'État", "Des ressources et des compétences de l'entreprise", "Des prix des concurrents"], bonne: 2, explication: "Hamel et Prahalad : l'entreprise transforme le jeu concurrentiel." },
      { q: "Contrôle 0,5 MDH, incitation 0,3 MDH, perte résiduelle 0,7 MDH. Le coût d'agence total est de :", choix: ["0,8 MDH", "1,5 MDH", "0,1 MDH", "1,2 MDH"], bonne: 1, explication: "On additionne les trois composantes." },
    ],
  },

  3: {
    titre: "Le diagnostic externe",
    description: "Diagnostic externe : PESTEL, cinq forces de Porter, barrières à l'entrée, concentration (CR4, indice HHI), groupes stratégiques et facteurs clés de succès.",
    resume: md`
## L'essentiel — Le diagnostic externe

- But : identifier **opportunités** et **menaces**, DAS par DAS, au niveau du macro-environnement et du secteur.
- **PESTEL** : politique, économique, socioculturel, technologique, écologique, légal ; ne garder que les facteurs significatifs.
- **Cinq forces** (Porter) : rivalité, nouveaux entrants, substituts, pouvoir des clients, pouvoir des fournisseurs ; + pouvoirs publics. Forces fortes = rentabilité faible.
- **Barrières à l'entrée** : économies d'échelle, capitaux, distribution, réglementation, marque.
- Concentration : $CR_4$ ; $HHI = \sum s_i^2$ (0 à 10 000) ; fusion de $a$ et $b$ : $\Delta HHI = 2ab$.
- **Conseil de la concurrence** : notification si CA mondial > 1,2 milliard de DH, ou CA au Maroc > 400 MDH, ou part de marché > 40 %.
- **Groupes stratégiques**, barrières à la mobilité, stade du secteur (croissance, maturité, déclin).
- **FCS** : ce que toute entreprise doit maîtriser pour réussir ; grille du diagnostic interne.
- **Taille du marché** = population × taux de consommateurs × quantité × prix.
- **Diamant de Porter** : facteurs, demande intérieure, industries liées, rivalité ; + État et hasard.
- **Criticité** = probabilité × impact ; **scénarios** (Godet) : chercher les décisions robustes.
- **Veille** : concurrentielle, technologique, commerciale, réglementaire ; repérer les signaux faibles.
`,
    exercices: md`
### Exercice 2 — Barrières à l'entrée

Pour chacun des secteurs suivants, citez deux barrières à l'entrée et évaluez la menace des nouveaux entrants : 1) téléphonie mobile ; 2) restauration rapide ; 3) raffinage de sucre ; 4) vente de vêtements en ligne.

<details><summary>Voir le corrigé</summary>

1. **Licence** délivrée par l'autorité de régulation, investissements massifs dans le réseau : menace **faible**.
2. Marques et franchises connues, emplacements ; mais capitaux modestes : menace **forte**.
3. Économies d'échelle, capitaux très élevés, accès à la matière première : menace **faible**.
4. Notoriété, logistique et coûts d'acquisition des clients ; mais faibles capitaux de départ : menace **forte**.

</details>

### Exercice 3 — Indice de concentration

Deux marchés ont les structures suivantes : marché X : 4 entreprises de 25 % chacune ; marché Y : une entreprise de 55 % et 9 entreprises de 5 %.

1. Calculez le $CR_4$ et le HHI de chaque marché.
2. Pourquoi le HHI est-il plus informatif que le $CR_4$ ?

<details><summary>Voir le corrigé</summary>

**1)** X : $CR_4 = 100\,\%$ ; $HHI = 4 \times 625 = \mathbf{2\,500}$. Y : $CR_4 = 55 + 15 = 70\,\%$ ; $HHI = 3\,025 + 9 \times 25 = \mathbf{3\,250}$.

**2)** Le $CR_4$ est plus élevé pour X, mais le HHI indique que Y est plus concentré : il donne plus de poids aux grandes entreprises (parts au carré) et révèle la **domination** d'un acteur, que le $CR_4$ ne distingue pas.

</details>

### Exercice 4 — Le marché des lunettes à Settat

Une province compte 240 000 adultes. 35 % portent des lunettes et en changent en moyenne tous les trois ans. Le prix moyen d'un équipement est de 850 DH. Un opticien y réalise 2,975 MDH de ventes.

1. Estimez le nombre d'équipements vendus par an.
2. Estimez la taille du marché en valeur.
3. Calculez la part de marché de l'opticien.

<details><summary>Voir le corrigé</summary>

**1)** Porteurs : $240\,000 \times 0{,}35 = 84\,000$. Renouvellement tous les trois ans : $84\,000 / 3 = \mathbf{28\,000}$ équipements par an.

**2)** $28\,000 \times 850 = \mathbf{23{,}8\ MDH}$ par an.

**3)** $2{,}975 / 23{,}8 = \mathbf{12{,}5\,\%}$.

**Piège** : oublier la durée de renouvellement et multiplier 84 000 par 850. On trouverait un marché trois fois trop grand et une part de marché de 4,2 %.

</details>

### Exercice 5 — Faut-il notifier la fusion ?

Trois projets de rapprochement (chiffres en millions de DH, parts de marché en %) :

| Projet | CA mondial cumulé | CA au Maroc de chaque partie | Parts de marché |
|---|---:|---|---|
| 1 | 620 | 260 et 150 | 12 et 8 |
| 2 | 900 | 380 et 30 | 25 et 10 |
| 3 | 210 | 120 et 60 | 28 et 15 |

1. Dites, pour chaque projet, si la notification au Conseil de la concurrence est obligatoire.
2. Calculez la variation du HHI dans les projets 1 et 3. Quel projet inquiète le plus ?

<details><summary>Voir le corrigé</summary>

**1)**
- **Projet 1** : CA au Maroc $260 + 150 = 410 > 400$ MDH et chaque partie dépasse 50 MDH → **notification obligatoire**.
- **Projet 2** : CA mondial 900 < 1 200 ; CA au Maroc 410 MDH, mais une seule partie dépasse 50 MDH ; part de marché $25 + 10 = 35\,\% < 40\,\%$ → **aucun seuil atteint**.
- **Projet 3** : les chiffres d'affaires sont faibles, mais la part de marché est de $28 + 15 = 43\,\% > 40\,\%$ → **notification obligatoire**.

**2)** Projet 1 : $2 \times 12 \times 8 = \mathbf{192}$. Projet 3 : $2 \times 28 \times 15 = \mathbf{840}$. Le projet 3 inquiète le plus : petites entreprises, mais marché étroit où elles pèseraient lourd.

**À retenir** : la taille des entreprises ne suffit pas ; c'est leur poids **sur un marché** qui menace la concurrence.

</details>

### Exercice 6 — Le diamant du textile marocain

Classez ces informations dans le diamant de Porter et dites si chacune renforce (+) ou affaiblit (−) l'avantage du Maroc :
1. Les ateliers livrent l'Espagne par camion en quelques jours.
2. Une grande partie des tissus est importée.
3. De nombreux ateliers se disputent les commandes des mêmes enseignes.
4. Les jeunes clientes marocaines suivent la mode et changent vite de goûts.
5. Un accord permet d'exporter vers l'Union européenne sans droits de douane, sous conditions d'origine.
6. Une crise lointaine perturbe le transport maritime depuis l'Asie.

<details><summary>Voir le corrigé</summary>

| Fait | Face du diamant | Effet |
|---|---|:--:|
| 1 | Facteurs (position géographique, logistique) | + |
| 2 | Industries liées et de soutien (amont faible) | − |
| 3 | Stratégie, structure et rivalité | + (pousse à la productivité), mais pression sur les prix |
| 4 | Demande intérieure exigeante | + |
| 5 | État (accords commerciaux) | + |
| 6 | Hasard | + (les enseignes cherchent des fournisseurs proches) |

**Conclusion** : l'avantage repose sur la **proximité** et la réactivité ; le maillon à renforcer est l'**amont** (filature, tissage, teinture). Une politique industrielle cohérente viserait d'abord ce point.

</details>

### Exercice 7 — Location de voitures à Marrakech (synthèse)

Une agence locale possède 80 véhicules. Marché régional : deux enseignes internationales détiennent 30 % et 22 %, une chaîne nationale 18 %, et trente agences locales 1 % chacune. Les clients réservent sur des comparateurs en ligne. Les véhicules s'achètent auprès de quelques importateurs. Les applications de transport avec chauffeur progressent. Ouvrir une agence demande un agrément et un parc minimum. Le trafic de l'aéroport augmente.

1. Calculez le $CR_3$ et le HHI. Qualifiez le marché.
2. Évaluez les cinq forces.
3. Notez la criticité (probabilité × impact, de 1 à 5) de trois facteurs et classez-les.
4. Déduisez trois FCS et une recommandation pour l'agence locale.

<details><summary>Voir le corrigé</summary>

**1)** $CR_3 = 30 + 22 + 18 = \mathbf{70\,\%}$. $HHI = 900 + 484 + 324 + 30 \times 1 = \mathbf{1\,738}$. Marché **moyennement concentré** : trois acteurs dominants et une frange de petites agences.

**2)**

| Force | Intensité | Argument |
|---|---|---|
| Rivalité | **Forte** | Service peu différencié, prix visibles en ligne |
| Nouveaux entrants | **Moyenne** | Agrément et parc minimum, mais investissement accessible |
| Substituts | **Moyenne à forte** | Applications avec chauffeur, taxis, train |
| Clients | **Forte** | Comparateurs, aucun coût de changement |
| Fournisseurs | **Moyenne** | Peu d'importateurs, mais plusieurs marques |

**3)** Une notation possible :

| Facteur | Type | P | I | Criticité |
|---|---|:--:|:--:|:--:|
| Guerre des prix sur les comparateurs | Menace | 5 | 4 | **20** |
| Hausse du trafic aérien | Opportunité | 4 | 4 | **16** |
| Applications avec chauffeur | Menace | 4 | 3 | **12** |

Les notes peuvent varier d'un étudiant à l'autre : c'est la **justification** qui compte.

**4)** **FCS** : visibilité et avis en ligne, taux d'utilisation du parc, qualité et propreté des véhicules. **Recommandation** : l'agence ne peut pas gagner la guerre des prix contre des enseignes au parc plus grand. Elle peut viser un segment mal servi, par exemple les familles marocaines résidant à l'étranger : livraison à l'aéroport, sièges enfants, assurance expliquée, location d'un mois.

</details>
`,
    qcm: [
      { q: "Le diagnostic externe identifie :", choix: ["Les forces et faiblesses", "Les opportunités et menaces", "Les ressources internes", "Les coûts de production"], bonne: 1, explication: "Il porte sur l'environnement." },
      { q: "Dans PESTEL, le stress hydrique relève de la dimension :", choix: ["Écologique", "Politique", "Légale", "Technologique"], bonne: 0, explication: "Environnement naturel." },
      { q: "Des économies d'échelle importantes constituent :", choix: ["Un produit de substitution", "Un pouvoir des clients", "Une barrière à l'entrée", "Une opportunité"], bonne: 2, explication: "Elles désavantagent les nouveaux entrants." },
      { q: "Le pouvoir des clients est fort lorsque :", choix: ["Ils sont nombreux et dispersés", "Ils sont concentrés et achètent des produits standard", "Les coûts de changement sont élevés", "Le produit est unique"], bonne: 1, explication: "Ils peuvent faire jouer la concurrence." },
      { q: "Parts de 50 %, 30 % et 20 %. Le HHI vaut :", choix: ["100", "10 000", "2 500", "3 800"], bonne: 3, explication: "2 500 + 900 + 400." },
      { q: "Un HHI de 10 000 correspond à :", choix: ["Une concurrence parfaite", "Un duopole égal", "Un monopole", "Un marché atomisé"], bonne: 2, explication: "Une entreprise détient 100 % du marché." },
      { q: "Au Maroc, le contrôle des concentrations relève :", choix: ["Du Conseil de la concurrence", "De Bank Al-Maghrib", "De l'OMPIC", "De la CNSS"], bonne: 0, explication: "Loi 104-12 sur la liberté des prix et de la concurrence." },
      { q: "Un groupe stratégique rassemble des entreprises :", choix: ["D'un même pays", "Qui ont le même actionnaire", "D'un même secteur qui suivent des stratégies proches", "De secteurs différents"], bonne: 2, explication: "La rivalité y est plus forte." },
      { q: "La visioconférence est, pour les compagnies aériennes, :", choix: ["Un produit de substitution", "Un concurrent direct", "Un fournisseur", "Une barrière à l'entrée"], bonne: 0, explication: "Elle répond autrement au besoin de réunion." },
      { q: "Les facteurs clés de succès sont :", choix: ["Les forces propres d'une entreprise", "Les objectifs financiers", "Les produits phares", "Les éléments que toute entreprise doit maîtriser pour réussir dans un secteur"], bonne: 3, explication: "Ils découlent de l'analyse externe." },
      { q: "Deux entreprises détenant 20 % et 10 % du marché fusionnent. Le HHI augmente de :", choix: ["30", "900", "200", "400"], bonne: 3, explication: "La variation vaut 2 × 20 × 10 = 400." },
      { q: "Le diamant de Porter explique :", choix: ["L'avantage d'un pays dans une activité", "La rentabilité d'une entreprise", "Le cycle de vie d'un produit", "La structure d'un groupe"], bonne: 0, explication: "Quatre faces, plus l'État et le hasard." },
      { q: "Au Maroc, une concentration doit être notifiée notamment lorsque la part de marché cumulée des parties dépasse :", choix: ["10 %", "25 %", "40 %", "60 %"], bonne: 2, explication: "Les seuils de chiffre d'affaires s'appliquent en alternative." },
      { q: "Une décision « robuste » en prospective est une décision :", choix: ["Très coûteuse", "Bonne dans tous les scénarios étudiés", "Prise par l'État", "Impossible à modifier"], bonne: 1, explication: "Elle reste utile quel que soit l'avenir." },
    ],
  },

  4: {
    titre: "Le diagnostic interne",
    description: "Diagnostic interne : chaîne de valeur de Porter, ressources et compétences, modèle VRIO, compétences clés, benchmarking et profil concurrentiel pondéré.",
    resume: md`
## L'essentiel — Le diagnostic interne

- But : identifier **forces** et **faiblesses**, toujours **par rapport aux concurrents** et au regard des **FCS**.
- **Chaîne de valeur**, activités principales : logistique interne, production, logistique externe, commercialisation, services.
- Activités de **soutien** : infrastructure, ressources humaines, développement technologique, approvisionnements.
- On y cherche les inducteurs de coûts, les sources de différenciation et les **liaisons** ; on compare les coûts activité par activité.
- Ressources **tangibles**, **intangibles**, **humaines** ; compétence = capacité à les combiner.
- **VRIO** (Barney) : pas de valeur → désavantage ; pas rare → parité ; imitable → avantage temporaire ; quatre « oui » → avantage durable.
- **Compétences clés** (Prahalad et Hamel) ; **capacités dynamiques** (Teece) ; **arbre des compétences** (Giget) : racines, tronc, branches.
- **Profil concurrentiel** : score = somme des poids × notes, sur les FCS.
- Rentabilité économique = résultat d'exploitation / capitaux investis ; rentabilité financière = résultat net / capitaux propres.
- **Capacité de financement** = autofinancement + emprunt possible + trésorerie disponible.
- Emprunt possible : le plus faible de (capitaux propres − dettes) et (4 × CAF − dettes).
- Avantage **durable** s'il repose sur des ressources VRIO ; **temporaire** s'il est facile à copier.
`,
    exercices: md`
### Exercice 2 — Chaîne de valeur d'un hôtel

Classez les activités d'un hôtel de Marrakech dans la chaîne de valeur : 1) achats alimentaires ; 2) accueil et enregistrement des clients ; 3) formation des réceptionnistes ; 4) site de réservation en ligne ; 5) ménage des chambres ; 6) comptabilité ; 7) gestion des avis clients après le séjour.

<details><summary>Voir le corrigé</summary>

- **Activités principales** : 2 (production du service / commercialisation), 5 (production du service), 4 (commercialisation et vente), 7 (services après séjour).
- **Activités de soutien** : 1 (approvisionnements), 3 (gestion des ressources humaines), 6 (infrastructure).

Dans les services, la « production » et la relation client se confondent en grande partie.

</details>

### Exercice 3 — VRIO d'une banque

Une banque dispose : a) d'un réseau d'agences dans toutes les villes ; b) d'une application mobile récente, semblable à celle des concurrents ; c) d'une relation de confiance de plusieurs décennies avec la diaspora marocaine en Europe ; d) d'une équipe d'analystes des risques très expérimentée mais peu écoutée par la direction commerciale.

Appliquez la grille VRIO et concluez.

<details><summary>Voir le corrigé</summary>

- a) Réseau d'agences : valeur oui, rareté faible (les grandes banques en ont un) : **parité**.
- b) Application semblable : **parité** (valeur, mais ni rare ni difficile à imiter).
- c) Relation avec la diaspora : valeur, rareté, difficile à imiter (histoire, confiance) et exploitée : **avantage durable**.
- d) Équipe d'analystes : valeur, rareté, imitation difficile, mais mauvaise **organisation** : **avantage non exploité** ; il faut l'associer aux décisions de crédit.

</details>

### Exercice 4 — Où perd-on de l'argent ?

Deux fabricants de matelas comparent le coût d'un matelas standard (en DH) :

| Activité | Berkane | Fès |
|---|---:|---:|
| Approvisionnements | 410 | 440 |
| Production | 190 | 150 |
| Logistique | 95 | 60 |
| Commercialisation | 80 | 110 |
| Soutien | 65 | 60 |
| **Prix de vente** | **980** | **1 020** |

1. Calculez le coût total et la marge de chaque fabricant.
2. Calculez les écarts par activité.
3. Citez une force et deux faiblesses de Berkane, puis deux actions.

<details><summary>Voir le corrigé</summary>

**1)** Berkane : $410 + 190 + 95 + 80 + 65 = \mathbf{840}$ DH ; marge $980 - 840 = \mathbf{140}$ DH (14,3 % du prix). Fès : $440 + 150 + 60 + 110 + 60 = \mathbf{820}$ DH ; marge $1\,020 - 820 = \mathbf{200}$ DH (19,6 %).

**2)** Écarts Berkane − Fès : approvisionnements −30 ; production +40 ; logistique +35 ; commercialisation −30 ; soutien +5 ; total **+20**.

**3)** **Force** : achats moins chers (−30). **Faiblesses** : production (+40) et logistique (+35). **Actions** : revoir les réglages et les pertes de mousse dans l'atelier ; grouper les livraisons ou ouvrir un dépôt relais près des grandes villes. La commercialisation moins chère s'accompagne d'un prix plus bas de 40 DH : la marque est peut-être sous-investie.

</details>

### Exercice 5 — A-t-elle les moyens de son usine ?

Une société d'emballage de Berrechid présente : capitaux propres 55 MDH ; dettes financières 30 MDH ; CAF 12 MDH ; dividendes 4 MDH ; trésorerie disponible 3 MDH. Elle projette une usine de 34 MDH.

1. Calculez l'autofinancement et les deux plafonds d'emprunt.
2. Calculez la capacité de financement. Le projet est-il possible ?
3. Que se passe-t-il si les associés renoncent aux dividendes cette année ?

<details><summary>Voir le corrigé</summary>

**1)** Autofinancement : $12 - 4 = \mathbf{8}$ MDH. Plafond 1 : $55 - 30 = 25$ MDH. Plafond 2 : $4 \times 12 - 30 = \mathbf{18}$ MDH. On retient le plus faible : 18 MDH.

**2)** $8 + 18 + 3 = \mathbf{29\ MDH}$. Il manque $34 - 29 = \mathbf{5\ MDH}$ : le projet n'est pas finançable en l'état.

**3)** L'autofinancement passe à 12 MDH et la capacité à $12 + 18 + 3 = \mathbf{33\ MDH}$. Il manque encore 1 MDH : un léger report de trésorerie, un crédit-bail sur une machine ou un apport des associés suffirait.

**Leçon** : la politique de dividendes est aussi une décision stratégique.

</details>

### Exercice 6 — Dessiner l'arbre des compétences

Une entreprise de Larache cultive et surgèle des fraises. Elle maîtrise la sélection des plants, la surgélation rapide et la certification exigée par les clients européens. Elle vend des fraises surgelées aux industriels et des sachets aux supermarchés. Le prix de la fraise baisse.

1. Construisez l'arbre : racines, tronc, branches.
2. Proposez deux nouvelles branches cohérentes et une branche à éviter.
3. Le directeur veut supprimer le laboratoire de sélection des plants pour économiser. Qu'en pensez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** **Racines** : agronomie et sélection des plants, connaissance des normes européennes, maîtrise du froid. **Tronc** : récolte organisée, ligne de surgélation rapide, contrôle qualité. **Branches** : fruits surgelés pour industriels ; sachets pour supermarchés.

**2)** **Cohérentes** : framboises et myrtilles surgelées (mêmes racines, même tronc) ; purées de fruits pour pâtissiers (mêmes racines, tronc complété). **À éviter** : une chaîne de cafés, qui demanderait d'autres racines (restauration, gestion de points de vente).

**3)** Mauvaise économie : le laboratoire est une **racine**. Il nourrit toutes les branches actuelles et futures, et il est difficile à reconstituer. Mieux vaut réduire une branche peu rentable.

</details>

### Exercice 7 — Diagnostic interne d'Oasis Dattes (synthèse)

« Oasis Dattes », à Errachidia, conditionne des dattes haut de gamme. Données : chiffre d'affaires 48 MDH ; résultat d'exploitation 5,4 MDH ; capitaux investis 30 MDH ; résultat net 3,6 MDH ; capitaux propres 20 MDH.

| FCS | Poids | Oasis | Concurrent |
|---|---:|---:|---:|
| Accès aux meilleures dattes | 35 % | 5 | 3 |
| Emballage et marque | 25 % | 2 | 4 |
| Distribution | 25 % | 3 | 4 |
| Coûts | 15 % | 3 | 4 |

Ressources : contrats de confiance avec 200 producteurs depuis vingt ans ; chambre froide récente, identique à celle des concurrents ; une recette de dattes fourrées appréciée mais facile à copier ; un fichier de 15 000 clients en ligne jamais utilisé.

1. Calculez les scores du profil concurrentiel.
2. Calculez la rentabilité économique, la rentabilité financière et la marge nette.
3. Appliquez VRIO aux quatre ressources.
4. Rédigez la conclusion du diagnostic en cinq lignes.

<details><summary>Voir le corrigé</summary>

**1)** Oasis : $0{,}35 \times 5 + 0{,}25 \times 2 + 0{,}25 \times 3 + 0{,}15 \times 3 = 1{,}75 + 0{,}50 + 0{,}75 + 0{,}45 = \mathbf{3{,}45}$. Concurrent : $1{,}05 + 1{,}00 + 1{,}00 + 0{,}60 = \mathbf{3{,}65}$.

**2)** Rentabilité économique : $5{,}4 / 30 = \mathbf{18\,\%}$. Rentabilité financière : $3{,}6 / 20 = \mathbf{18\,\%}$. Marge nette : $3{,}6 / 48 = \mathbf{7{,}5\,\%}$.

**3)**

| Ressource | V | R | I | O | Conclusion |
|---|:--:|:--:|:--:|:--:|---|
| Contrats avec 200 producteurs | Oui | Oui | Oui (confiance de vingt ans) | Oui | **Avantage durable** |
| Chambre froide | Oui | Non | — | — | **Parité** |
| Recette de dattes fourrées | Oui | Oui | Non | — | **Avantage temporaire** |
| Fichier clients | Oui | Oui | Assez | Non | **Avantage non exploité** |

**4)** Oasis Dattes est rentable (18 %) grâce à un accès privilégié aux meilleures dattes, ressource rare et difficile à imiter. Elle reste pourtant derrière son concurrent (3,45 contre 3,65), car elle valorise mal cette qualité : emballage, marque et distribution sont faibles. La priorité est de transformer l'avantage d'approvisionnement en avantage **visible** du client : marque d'origine, coffrets, vente directe au fichier de 15 000 clients. La recette doit être lancée vite, avant d'être copiée.

</details>
`,
    qcm: [
      { q: "Le diagnostic interne identifie :", choix: ["Les forces et faiblesses", "Les opportunités et menaces", "Les parts de marché des concurrents", "Les évolutions réglementaires"], bonne: 0, explication: "Il porte sur l'entreprise elle-même." },
      { q: "Dans la chaîne de valeur, les approvisionnements sont une activité :", choix: ["Principale", "Externe", "De soutien", "De production"], bonne: 2, explication: "Ils soutiennent toutes les activités." },
      { q: "Le service après-vente est une activité :", choix: ["De soutien", "Principale", "D'infrastructure", "De développement technologique"], bonne: 1, explication: "Il crée directement de la valeur pour le client." },
      { q: "Une marque et des brevets sont des ressources :", choix: ["Tangibles", "Financières", "Humaines", "Intangibles"], bonne: 3, explication: "Actifs immatériels." },
      { q: "Dans VRIO, une ressource de valeur mais possédée par tous les concurrents conduit à :", choix: ["Un avantage durable", "Un désavantage", "Une parité concurrentielle", "Un avantage temporaire"], bonne: 2, explication: "Elle n'est pas rare." },
      { q: "Une ressource valorisable et rare mais facile à imiter procure :", choix: ["Un avantage temporaire", "Un avantage durable", "Une parité", "Un désavantage"], bonne: 0, explication: "Les concurrents la copieront." },
      { q: "Les compétences clés sont associées à :", choix: ["Porter", "Weber", "Prahalad et Hamel", "Ansoff"], bonne: 2, explication: "Article de 1990." },
      { q: "Résultat d'exploitation 8 MDH, capitaux investis 50 MDH. La rentabilité économique est :", choix: ["16 %", "8 %", "6,25 %", "42 %"], bonne: 0, explication: "8 / 50." },
      { q: "Le benchmarking consiste à :", choix: ["Fixer des prix", "Licencier du personnel", "Calculer le HHI", "Comparer ses performances aux meilleures pratiques"], bonne: 3, explication: "Pour repérer les écarts et progresser." },
      { q: "Poids 60 % et 40 %, notes 4 et 2. Le score pondéré vaut :", choix: ["3", "3,2", "6", "2,8"], bonne: 1, explication: "2,4 + 0,8." },
      { q: "CAF 10 MDH, dettes financières 25 MDH, capitaux propres 45 MDH. L'emprunt possible, plafonné à 4 fois la CAF, est de :", choix: ["20 MDH", "15 MDH", "40 MDH", "45 MDH"], bonne: 1, explication: "4 × 10 − 25 = 15, plus faible que 45 − 25 = 20." },
      { q: "Dans l'arbre des compétences de Giget, les produits vendus correspondent :", choix: ["Aux racines", "Au tronc", "Au sol", "Aux branches"], bonne: 3, explication: "Les racines sont les compétences de base." },
      { q: "Une entreprise a un coût supérieur de 5 DH à celui du concurrent, mais un prix supérieur de 12 DH. Sa marge unitaire est :", choix: ["Supérieure de 7 DH", "Inférieure de 5 DH", "Identique", "Inférieure de 17 DH"], bonne: 0, explication: "12 − 5 = 7." },
      { q: "Rare, utile, inimitable, mais ignorée par la direction : cette ressource procure :", choix: ["Un avantage durable", "Une parité", "Un avantage non exploité", "Un désavantage"], bonne: 2, explication: "Il manque le O de VRIO." },
    ],
  },

  5: {
    titre: "La synthèse du diagnostic : SWOT, BCG et McKinsey",
    description: "Synthèse du diagnostic : SWOT et TOWS, matrice BCG, matrice McKinsey pondérée, matrice Arthur D. Little et limites des modèles de portefeuille.",
    resume: md`
## L'essentiel — La synthèse du diagnostic : SWOT, BCG et McKinsey

- **SWOT** : forces et faiblesses (internes), opportunités et menaces (externes) ; sélective, relative, orientée vers l'action.
- **TOWS** : SO (développer), ST (se défendre), WO (corriger), WT (se replier).
- **BCG** : croissance du marché × **PDM relative** = PDM de l'entreprise / PDM du principal concurrent.
- Vedette (investir), **vache à lait** (financer les autres), **dilemme** (choisir), poids mort (céder ou niche).
- Trajectoire du succès : dilemme → vedette → vache à lait ; trajectoire de l'échec : vedette → dilemme → poids mort.
- **Flux net** d'un DAS = liquidités dégagées − investissements nécessaires ; la somme doit être tenable.
- **McKinsey** : attrait × atouts, moyennes pondérées ; neuf cases : investir, sélectivité, récolter ou désinvestir.
- **ADL** : maturité du métier (4 phases) × position concurrentielle (5 niveaux) → développement naturel, sélectif, réorientation, abandon.
- **Seconde matrice BCG** : volume, spécialisation, fragmenté, impasse concurrentielle.
- La première matrice BCG n'est fiable que pour les activités de **volume**.
- Limites communes : synergies ignorées, seuils arbitraires, notes subjectives.
`,
    exercices: md`
### Exercice 2 — Flux de liquidités dans le BCG

Un groupe possède quatre DAS : A (vache à lait, génère 60 MDH par an), B (vedette, besoin net 10 MDH), C et D (dilemmes, besoins de 35 MDH chacun pour devenir vedettes).

1. Le groupe peut-il financer tous ses projets sans endettement ?
2. Que recommandez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Ressources : 60 MDH ; besoins : $10 + 35 + 35 = 80$ MDH : il manque **20 MDH**.

**2)** Financer B (vedette) en priorité, puis **un seul** dilemme, celui qui a le plus de chances de devenir leader (atouts, attrait) ; céder ou abandonner l'autre, ou chercher un partenaire pour le cofinancer. Disperser les ressources entre deux dilemmes risquerait de n'en faire réussir aucun.

</details>

### Exercice 3 — Score McKinsey

Un DAS obtient les notes (sur 5) suivantes. Attrait : croissance 2 (40 %), rentabilité 3 (30 %), concurrence 2 (30 %). Atouts : part de marché 4 (50 %), coûts 4 (30 %), marque 3 (20 %).

1. Calculez l'attrait et les atouts.
2. Placez le DAS (seuils 2,33 et 3,66) et indiquez la stratégie.

<details><summary>Voir le corrigé</summary>

**1)** Attrait : $0{,}8 + 0{,}9 + 0{,}6 = \mathbf{2{,}3}$ ; atouts : $2 + 1{,}2 + 0{,}6 = \mathbf{3{,}8}$.

**2)** Attrait **faible**, atouts **forts** : case de **sélectivité** — rentabiliser la position (limiter les investissements, maximiser les flux de trésorerie), à la manière d'une vache à lait.

</details>

### Exercice 4 — Placer des activités dans la matrice ADL

Un groupe de Nador exerce quatre métiers :
1. Vente de cartes postales et pellicules photo : ventes en baisse chaque année, position marginale.
2. Entretien de panneaux solaires : marché en forte croissance, position forte.
3. Distribution de gaz en bouteille : marché stable, position dominante.
4. Location de vélos électriques : marché qui démarre, position défendable.

Donnez la phase, la case ADL et une action concrète pour chaque métier.

<details><summary>Voir le corrigé</summary>

| Métier | Phase | Position | Orientation | Action |
|---|---|---|---|---|
| 1. Photo | Déclin | Marginale | **Abandon** | Vendre le stock, fermer |
| 2. Panneaux solaires | Croissance | Forte | **Développement naturel** | Former des techniciens, ouvrir une antenne |
| 3. Gaz | Maturité | Dominante | **Développement naturel** | Maintenir la qualité, dégager des liquidités |
| 4. Vélos | Démarrage | Défendable | **Développement naturel** | Tester sur un quartier avant d'investir |

Dans un métier qui démarre, presque toutes les positions permettent d'investir, car rien n'est encore joué. Le **risque** est pourtant maximal : on avance par étapes.

</details>

### Exercice 5 — Volume, spécialisation, fragmenté ou impasse ?

Classez ces activités dans la seconde matrice du BCG et donnez la clé de la réussite :
1. Raffinage de sucre.
2. Plomberie à domicile.
3. Parfums de niche à la fleur d'oranger.
4. Fabrication de rond à béton standard, avec des machines identiques partout.

<details><summary>Voir le corrigé</summary>

1. **Volume** : peu de différenciation, fort avantage de taille. Clé : la capacité et le coût unitaire.
2. **Fragmenté** : mille façons de se distinguer (rapidité, confiance, quartier), aucune ne donne un avantage massif. Clé : une gestion simple, la réputation locale.
3. **Spécialisation** : beaucoup de façons de se distinguer, avantage important pour celui qui domine le créneau. Clé : la marque et l'exclusivité.
4. **Impasse** : tous ont les mêmes machines et les mêmes coûts, la taille ne départage plus. Clé : énergie moins chère, fermeture des capacités en trop, ou sortie.

**Piège** : confondre volume et impasse. Dans les deux cas le produit est banal ; la différence tient à l'existence, ou non, d'un avantage de coût pour le plus grand.

</details>

### Exercice 6 — Un portefeuille qui bouge

Un groupe de Khouribga compare deux années (seuils : 10 % et 1) :

| DAS | Croissance N | PDM rel. N | Croissance N+3 | PDM rel. N+3 |
|---|---:|---:|---:|---:|
| Engins de chantier | 13 % | 1,4 | 6 % | 1,3 |
| Formation technique | 16 % | 0,6 | 15 % | 1,1 |
| Pièces détachées | 12 % | 1,2 | 11 % | 0,8 |

1. Donnez le quadrant de chaque DAS en N et en N+3.
2. Nommez la trajectoire suivie : succès, échec ou vieillissement normal.
3. Quel DAS doit inquiéter la direction ? Que faire ?

<details><summary>Voir le corrigé</summary>

**1) et 2)**

| DAS | N | N+3 | Trajectoire |
|---|---|---|---|
| Engins | Vedette | **Vache à lait** | Évolution normale du succès : le marché ralentit, la position tient |
| Formation | Dilemme | **Vedette** | **Succès** : l'investissement a payé |
| Pièces | Vedette | **Dilemme** | **Échec** : la part de marché a reculé sur un marché encore porteur |

**3)** Les **pièces détachées** : le marché croît toujours de 11 %, donc la perte vient de l'entreprise elle-même. On cherche la cause (prix, délais, nouveau concurrent en ligne ?), puis on décide vite. Les liquidités des engins, devenus vache à lait, peuvent financer la reconquête, mais la formation en réclame aussi. Si l'argent manque, mieux vaut soutenir pleinement un seul des deux.

</details>

### Exercice 7 — Le groupe Tensift (synthèse)

« Tensift », groupe familial de Marrakech :

| DAS | CA (MDH) | Croissance | PDM | PDM 1er concurrent | Liquidités dégagées | Investissements |
|---|---:|---:|---:|---:|---:|---:|
| Plâtre | 160 | 2 % | 24 % | 16 % | 38 | 6 |
| Piscines | 70 | 13 % | 9 % | 18 % | 5 | 24 |
| Climatisation | 90 | 12 % | 22 % | 20 % | 14 | 19 |
| Papeterie | 30 | −3 % | 4 % | 16 % | 1 | 2 |

Pour les piscines : attrait 3,9 sur 5 ; atouts : marque 3 (40 %), réseau d'installateurs 4 (35 %), coûts 2 (25 %).

1. Placez les DAS dans la matrice BCG (seuils : 10 % et 1).
2. Calculez les flux nets et le solde du groupe. Commentez.
3. Calculez les atouts des piscines. Où se situe ce DAS dans la matrice McKinsey (niveaux : 2,33 et 3,66) ?
4. La sécheresse conduit des communes à limiter le remplissage des piscines. Que changez-vous dans votre analyse ?
5. Recommandez une allocation des ressources.

<details><summary>Voir le corrigé</summary>

**1)** Plâtre : $24/16 = 1{,}5$ et 2 % → **vache à lait**. Piscines : $9/18 = 0{,}5$ et 13 % → **dilemme**. Climatisation : $22/20 = 1{,}1$ et 12 % → **vedette**. Papeterie : $4/16 = 0{,}25$ et −3 % → **poids mort**.

**2)** Flux nets : plâtre +32 ; piscines −19 ; climatisation −5 ; papeterie −1. Solde : $32 - 19 - 5 - 1 = \mathbf{+7}$ MDH. Le portefeuille est financièrement équilibré, mais il dépend d'**une seule** activité, le plâtre.

**3)** Atouts : $0{,}40 \times 3 + 0{,}35 \times 4 + 0{,}25 \times 2 = 1{,}2 + 1{,}4 + 0{,}5 = \mathbf{3{,}1}$ : niveau **moyen**. Attrait 3,9 : **élevé**. Case : **investir**.

**4)** La restriction d'eau est une **menace écologique et légale** qui fait baisser l'attrait (risque, croissance future). Le BCG, qui regarde la croissance passée, ne la voit pas. Si l'attrait tombait à 3, le DAS passerait en **sélectivité**.

**5)** Recommandation :
- **plâtre** : maintenir la position, investir le strict nécessaire ;
- **climatisation** : priorité d'investissement pour défendre une avance faible (1,1) ;
- **piscines** : investissement **sélectif**, vers des bassins économes en eau, l'entretien et la rénovation ; réduire le budget de 24 à une quinzaine de MDH ;
- **papeterie** : céder ;
- surveiller la dépendance au plâtre, qui assure presque toutes les liquidités.

</details>
`,
    qcm: [
      { q: "Dans une SWOT, une réglementation plus stricte qui gêne l'entreprise est :", choix: ["Une faiblesse", "Une force", "Une menace", "Une opportunité"], bonne: 2, explication: "Elle vient de l'environnement." },
      { q: "L'option WO de la matrice TOWS consiste à :", choix: ["Utiliser ses forces contre les menaces", "Corriger ses faiblesses pour saisir des opportunités", "Se retirer", "Utiliser ses forces pour saisir les opportunités"], bonne: 1, explication: "Par exemple par un partenariat." },
      { q: "Dans la matrice BCG, l'axe vertical mesure :", choix: ["La part de marché relative", "La rentabilité", "Le chiffre d'affaires", "Le taux de croissance du marché"], bonne: 3, explication: "Il reflète les besoins de financement." },
      { q: "Une vache à lait :", choix: ["Consomme beaucoup de liquidités", "Est sur un marché en forte croissance", "Génère des liquidités", "A une PDM relative inférieure à 1"], bonne: 2, explication: "Marché mature, position dominante." },
      { q: "Le leader détient 40 %, le second 25 %. La PDM relative du leader vaut :", choix: ["1,6", "0,625", "40", "0,4"], bonne: 0, explication: "40 / 25." },
      { q: "Pour un dilemme, la stratégie recommandée est :", choix: ["Rentabiliser sans investir", "Toujours abandonner", "Investir massivement ou se retirer", "Maintenir à l'identique"], bonne: 2, explication: "Il faut devenir leader ou partir." },
      { q: "La matrice McKinsey croise :", choix: ["Attrait du secteur et atouts de l'entreprise", "Croissance et PDM relative", "Maturité et position", "Prix et qualité"], bonne: 0, explication: "À partir de critères pondérés." },
      { q: "La matrice Arthur D. Little utilise :", choix: ["Le HHI", "La marge brute", "Le taux d'intérêt", "La maturité du secteur"], bonne: 3, explication: "Croisée avec la position concurrentielle." },
      { q: "Une limite majeure des matrices de portefeuille est :", choix: ["Leur complexité mathématique", "L'ignorance des synergies entre activités", "Leur coût", "L'absence de graphique"], bonne: 1, explication: "Les DAS sont supposés indépendants." },
      { q: "Attrait élevé et atouts forts : la matrice McKinsey recommande de :", choix: ["Investir", "Désinvestir", "Récolter", "Attendre"], bonne: 0, explication: "Zone de développement." },
      { q: "Dans la seconde matrice du BCG, une activité où la taille fait l'avantage est une activité :", choix: ["Fragmentée", "De spécialisation", "De volume", "En impasse"], bonne: 2, explication: "Le ciment ou le câblage automobile en sont des exemples." },
      { q: "Matrice ADL : métier en déclin et position marginale. L'orientation est :", choix: ["L'abandon", "Le développement naturel", "Le développement sélectif", "L'investissement massif"], bonne: 0, explication: "Aucune perspective ni avantage." },
      { q: "Un DAS dégage 12 MDH et demande 30 MDH d'investissements. Son flux net est de :", choix: ["+42 MDH", "+18 MDH", "−30 MDH", "−18 MDH"], bonne: 3, explication: "12 − 30 = −18 : il doit être financé par les autres DAS." },
      { q: "Une vedette qui perd des parts de marché alors que le marché reste en forte croissance devient :", choix: ["Une vache à lait", "Un dilemme", "Un poids mort", "Une activité fragmentée"], bonne: 1, explication: "Sa PDM relative passe sous 1 : trajectoire de l'échec." },
    ],
  },

  6: {
    titre: "Les stratégies génériques (niveau business)",
    description: "Stratégies génériques de Porter : domination par les coûts, différenciation, focalisation, effet d'expérience, horloge de Bowman et océan bleu.",
    resume: md`
## L'essentiel — Les stratégies génériques (niveau business)

- Deux sources d'avantage (Porter) : **coûts plus bas** ou **différenciation** ; cible large ou étroite.
- Trois stratégies : **domination par les coûts**, **différenciation**, **focalisation**.
- **Coûts** : échelle, expérience, standardisation, localisation, achats ; risques : imitation, rupture technologique, guerre des prix.
- **Effet d'expérience** : le coût baisse à chaque doublement de la **production cumulée** ; à 80 % : $C = C_0 (Q/Q_0)^{\log_2 0{,}8}$.
- **Différenciation** : attribut unique, valorisé, perceptible, difficile à imiter ; prime de prix > surcoût.
- **Sophistication** (vers le haut) et **épuration** (vers le bas) : $\Delta$ marge = $\Delta$ prix − $\Delta$ coût.
- **Focalisation** : mieux servir un segment ; risque de rétrécissement.
- **Baisse de prix** : volume supplémentaire nécessaire = $b / (m - b)$ ; très élevé quand la marge est faible.
- **Voie médiane** : ni assez bon marché, ni assez différent ; stratégies hybrides et **horloge de Bowman** (prix × valeur perçue).
- **Océan bleu** : grille **ERAC** (exclure, réduire, augmenter, créer) et canevas stratégique.
- Positions : leader, challenger, suiveur, spécialiste ; hypercompétition (D'Aveni).
- Coûts et différenciation demandent des organisations et des tableaux de bord **différents**.
`,
    exercices: md`
### Exercice 2 — Courbe d'expérience à 85 %

Un fabricant de panneaux solaires a un coût unitaire de 2 000 DH pour une production cumulée de 5 000 panneaux ; sa courbe d'expérience est de 85 %.

1. Quel sera le coût unitaire à 10 000, 20 000 et 40 000 panneaux cumulés ?
2. Quel sera le coût à 30 000 panneaux cumulés ? (On donne $6^{\log_2 0{,}85} \approx 0{,}657$.)

<details><summary>Voir le corrigé</summary>

**1)** 10 000 : $2\,000 \times 0{,}85 = \mathbf{1\,700}$ DH ; 20 000 : $1\,700 \times 0{,}85 = \mathbf{1\,445}$ DH ; 40 000 : $1\,445 \times 0{,}85 \approx \mathbf{1\,228{,}25}$ DH.

**2)** 30 000 = 6 fois 5 000 : $2\,000 \times 0{,}657 \approx \mathbf{1\,314}$ DH.

</details>

### Exercice 3 — Identifier la stratégie générique

Identifiez la stratégie générique de chaque entreprise et un risque associé :
1. Une compagnie aérienne à bas prix sans repas ni bagage gratuit.
2. Une marque de montres de luxe.
3. Une clinique spécialisée uniquement dans la chirurgie de l'œil.
4. Un grand distributeur qui négocie des prix d'achat très bas grâce à ses volumes.

<details><summary>Voir le corrigé</summary>

1. **Domination par les coûts** (low cost) : risque de guerre des prix et de hausse du carburant.
2. **Différenciation** (image, savoir-faire) : risque de contrefaçon et de banalisation de la marque.
3. **Focalisation** (différenciation sur un segment) : risque d'entrée des grands hôpitaux sur ce créneau.
4. **Domination par les coûts** (pouvoir d'achat, volumes) : risque de dégrader les relations avec les fournisseurs et l'image.

</details>

### Exercice 4 — Sophistiquer ou épurer ?

Une salle de sport de Kénitra vend son abonnement 300 DH par mois, pour un coût de 240 DH par adhérent. Deux projets :
- **A** : ajouter un coach et une piscine ; coût +130 DH ; prix 450 DH.
- **B** : supprimer l'accueil, les cours et les douches ; coût −110 DH ; prix 220 DH.

1. Calculez la marge par adhérent dans les trois cas.
2. La salle compte 800 adhérents. Combien en faut-il, avec A puis avec B, pour garder la même marge totale ?
3. Que vérifieriez-vous avant de choisir ?

<details><summary>Voir le corrigé</summary>

**1)** Référence : $300 - 240 = \mathbf{60}$ DH. Projet A : $450 - 370 = \mathbf{80}$ DH. Projet B : $220 - 130 = \mathbf{90}$ DH.

**2)** Marge totale actuelle : $800 \times 60 = 48\,000$ DH par mois. Avec A : $48\,000 / 80 = \mathbf{600}$ adhérents. Avec B : $48\,000 / 90 \approx \mathbf{534}$ adhérents.

**3)** Le nombre d'habitants prêts à payer 450 DH dans le quartier ; la réaction des adhérents actuels à la perte des douches ; l'investissement de la piscine (il n'apparaît pas dans le coût mensuel et change tout le calcul) ; la présence de concurrents à bas prix.

A est une **sophistication** ($+150 > +130$), B une **épuration** ($-110$ de coût contre $-80$ de prix).

</details>

### Exercice 5 — La tentation de la guerre des prix

Une marque marocaine de lessive vend un sac 50 DH, avec un coût variable de 37,50 DH. Elle vend 200 000 sacs par an. Un concurrent étranger arrive à 46 DH. La direction veut s'aligner.

1. Calculez le taux de marge sur coût variable.
2. Quelle baisse de prix, en %, représente l'alignement ? Quelle hausse de volume faut-il ?
3. Quel nombre de sacs faut-il vendre ? Vérifiez par la marge totale.
4. Proposez deux réponses autres que la baisse de prix.

<details><summary>Voir le corrigé</summary>

**1)** $m = (50 - 37{,}5) / 50 = \mathbf{25\,\%}$.

**2)** $b = 4 / 50 = \mathbf{8\,\%}$. Hausse nécessaire : $0{,}08 / (0{,}25 - 0{,}08) = 0{,}08 / 0{,}17 \approx \mathbf{47{,}1\,\%}$.

**3)** Marge totale actuelle : $200\,000 \times 12{,}5 = 2\,500\,000$ DH. Nouvelle marge par sac : $46 - 37{,}5 = 8{,}5$ DH. Volume : $2\,500\,000 / 8{,}5 \approx \mathbf{294\,118}$ sacs, soit bien +47,1 %.

**4)** Lancer un petit sac à 20 DH ou une **seconde marque** à bas prix pour ne pas abîmer la marque principale ; renforcer la différence visible (adaptée à l'eau dure, parfum, confiance) ; offrir aux épiceries une meilleure livraison ou un crédit court. Dans tous les cas, l'entreprise évite de se battre sur le terrain où le concurrent est le plus fort.

</details>

### Exercice 6 — L'horloge stratégique des cafés

Cinq cafés d'une même avenue de Rabat :
1. Café noir à 6 DH, debout, sans service.
2. Café torréfié sur place à 28 DH, baristas formés, décor soigné.
3. Café à 12 DH, salle agréable, prise électrique et wifi : la qualité dépasse celle des voisins au même prix.
4. Café ordinaire à 25 DH, salle vieillie.
5. Salon privé sur réservation, 120 DH la dégustation.

Placez chaque café sur l'horloge de Bowman et dites lequel est en danger.

<details><summary>Voir le corrigé</summary>

1. **Prix bas, valeur faible** : épuration, viable pour les clients pressés.
2. **Différenciation** : prix et valeur supérieurs.
3. **Hybride** : valeur supérieure à prix modéré ; position forte si les coûts sont maîtrisés.
4. **Prix élevé, valeur faible** : position d'**échec**. Les clients iront au 2 (mieux pour 3 DH de plus) ou au 3 (mieux et moins cher).
5. **Différenciation ciblée** : prix très élevé, clientèle étroite.

Le café 4 doit bouger : baisser son prix vers 12 DH, ce qui suppose de baisser ses coûts, ou rénover pour justifier 25 DH. Rester immobile est le seul choix perdant.

</details>

### Exercice 7 — Pompes solaires de Midelt (synthèse)

« Atlas Pompes » assemble des pompes solaires agricoles. À 1 000 pompes cumulées, le coût unitaire du secteur était de 8 000 DH. La courbe d'expérience est de 75 %. Production cumulée : Atlas 2 000 ; leader importateur 8 000. Prix du marché : 6 800 DH. Atlas connaît bien les agriculteurs de montagne, installe en 48 heures et répare sur place ; l'importateur vend sans installer.

1. Calculez le coût et la marge unitaires de chacun.
2. Le leader baisse son prix à 5 800 DH. Conséquence pour Atlas s'il s'aligne ?
3. Atlas propose « pompe + installation + dépannage deux ans » : surcoût 700 DH, prix 8 200 DH. Calculez la marge et comparez.
4. Quelle stratégie générique recommandez-vous ? Donnez deux conditions et deux risques.

<details><summary>Voir le corrigé</summary>

**1)** Atlas : un doublement → $8\,000 \times 0{,}75 = \mathbf{6\,000}$ DH ; marge $6\,800 - 6\,000 = \mathbf{800}$ DH. Leader : $8\,000 = 1\,000 \times 2^3$, trois doublements → $8\,000 \times 0{,}75^3 = \mathbf{3\,375}$ DH ; marge **3 425** DH.

**2)** À 5 800 DH, Atlas perd $6\,000 - 5\,800 = \mathbf{200}$ DH par pompe. Le leader gagne encore 2 425 DH. La guerre des prix est perdue d'avance.

**3)** Coût : $6\,000 + 700 = 6\,700$ DH ; marge : $8\,200 - 6\,700 = \mathbf{1\,500}$ DH, presque le double des 800 DH actuels. La prime ($8\,200 - 6\,800 = 1\,400$ DH) dépasse le surcoût (700 DH).

**4)** **Focalisation par la différenciation** sur les agriculteurs de montagne.
- *Conditions* : que les agriculteurs valorisent vraiment le dépannage (une panne en été détruit la récolte) ; que les équipes tiennent les 48 heures.
- *Risques* : l'importateur signe un accord avec des installateurs locaux ; le segment reste étroit et dépend des aides à l'irrigation.

**Lien avec le cours** : l'expérience interdit à Atlas la domination par les coûts, mais son savoir-faire local lui ouvre une autre porte.

</details>
`,
    qcm: [
      { q: "Selon Porter, les deux sources d'avantage concurrentiel sont :", choix: ["Prix et publicité", "Coûts bas et différenciation", "Taille et ancienneté", "Brevets et marques"], bonne: 1, explication: "Combinées à une cible large ou étroite." },
      { q: "L'effet d'expérience se mesure en fonction de :", choix: ["La production annuelle", "Le chiffre d'affaires", "Le nombre de salariés", "La production cumulée"], bonne: 3, explication: "Le coût baisse à chaque doublement de la production cumulée." },
      { q: "Courbe à 80 %, coût 50 DH : après un doublement de la production cumulée, le coût est :", choix: ["30 DH", "45 DH", "40 DH", "10 DH"], bonne: 2, explication: "50 × 0,8." },
      { q: "Une stratégie de différenciation est viable si :", choix: ["La prime de prix dépasse le surcoût de la différenciation", "Le prix est le plus bas", "Le produit est standard", "La part de marché est maximale"], bonne: 0, explication: "La différence doit être payée par les clients." },
      { q: "Servir mieux que les généralistes un segment particulier est une stratégie :", choix: ["De domination par les coûts", "D'intégration", "De focalisation", "De diversification"], bonne: 2, explication: "Aussi appelée concentration." },
      { q: "L'enlisement dans la voie médiane désigne :", choix: ["L'absence de choix clair entre coûts et différenciation", "Une stratégie de niche", "Une stratégie de croissance externe", "Un océan bleu"], bonne: 0, explication: "Stuck in the middle." },
      { q: "Dans la grille ERAC, la lettre C signifie :", choix: ["Concentrer", "Contrôler", "Coûter", "Créer"], bonne: 3, explication: "Exclure, réduire, augmenter, créer." },
      { q: "L'horloge stratégique de Bowman croise :", choix: ["Coûts et volumes", "Prix et valeur perçue", "Croissance et PDM", "Attrait et atouts"], bonne: 1, explication: "Elle distingue les positions viables et non viables." },
      { q: "Une entreprise qui attaque le leader sur ses points faibles est :", choix: ["Un challenger", "Un suiveur", "Un spécialiste", "Un monopole"], bonne: 0, explication: "Typologie de Kotler." },
      { q: "Un risque majeur de la domination par les coûts est :", choix: ["La prime de prix", "L'excès de fidélité des clients", "Une rupture technologique rendant l'expérience obsolète", "La rareté des produits"], bonne: 2, explication: "L'avantage accumulé peut disparaître." },
      { q: "Retirer des services dont certains clients n'ont pas besoin pour baisser le coût et le prix est :", choix: ["Une sophistication", "Une épuration", "Une intégration", "Un recentrage"], bonne: 1, explication: "C'est une différenciation vers le bas." },
      { q: "Taux de marge de 30 %, baisse de prix de 10 %. Pour garder la même marge totale, le volume doit augmenter de :", choix: ["10 %", "30 %", "33 %", "50 %"], bonne: 3, explication: "0,10 / (0,30 − 0,10) = 50 %." },
      { q: "Surcoût de 40 DH, prime de prix de 65 DH. La marge unitaire :", choix: ["Augmente de 25 DH", "Baisse de 25 DH", "Augmente de 105 DH", "Ne change pas"], bonne: 0, explication: "65 − 40 = 25." },
      { q: "Sur l'horloge de Bowman, vendre cher une offre de faible valeur mène :", choix: ["À une stratégie hybride", "À une focalisation", "À l'échec, sauf monopole", "À un océan bleu"], bonne: 2, explication: "Le client trouve mieux ailleurs." },
    ],
  },

  7: {
    titre: "Les stratégies de croissance (niveau corporate)",
    description: "Stratégies de croissance : spécialisation, intégration, diversification, externalisation, croissance interne, acquisitions, alliances et internationalisation.",
    resume: md`
## L'essentiel — Les stratégies de croissance (niveau corporate)

- Directions : **spécialisation**, **intégration verticale** (amont, aval) et **horizontale**, **diversification** liée ou conglomérale, **recentrage** ; matrice d'Ansoff.
- **Trois tests** de Porter avant de se diversifier : attrait du secteur, coût d'entrée, mieux-être.
- **Externalisation** : comparer le coût interne au prix + coûts de transaction ; ne pas externaliser une compétence clé.
- **Impartition** : sous-traitance, cotraitance, concession, franchise, licence ; partenaires indépendants.
- Modalités : croissance **interne** (lente, maîtrisée), **externe** (rapide, prime), **conjointe** (alliances, joint-ventures).
- **Alliances** : complémentaires, de co-intégration, additives ; GIE (loi 13-97).
- **Acquisition** : création de valeur = VA des synergies − prime − coûts d'intégration.
- **Internationalisation** : export, licence ou franchise, joint-venture, filiale ; **Uppsala** (progressivité).
- **Quatre stratégies internationales** : internationale, multidomestique, globale, transnationale (Bartlett et Ghoshal).
- **Retrait** : redressement, récolte, cession, liquidation.
- Céder si le prix net dépasse la VA des flux futurs diminuée des investissements de redressement.
- Procédures de difficulté : prévention, sauvegarde, redressement, liquidation (loi 73-17).
`,
    exercices: md`
### Exercice 2 — Qualifier les directions de croissance

Qualifiez chaque opération :
1. Un producteur d'huile d'olive rachète un réseau de boutiques.
2. Une banque rachète une banque concurrente.
3. Un cimentier crée une activité de béton prêt à l'emploi.
4. Un groupe de télécommunications rachète une chaîne d'hôtels.
5. Un groupe cède ses activités non stratégiques pour se concentrer sur l'agroalimentaire.

<details><summary>Voir le corrigé</summary>

1. **Intégration verticale en aval** (vers la distribution).
2. **Intégration horizontale** (croissance externe).
3. **Intégration verticale en aval** (ou diversification liée) : le béton utilise le ciment.
4. **Diversification conglomérale** (aucun lien de métier).
5. **Recentrage**.

</details>

### Exercice 3 — Valeur des synergies

Une entreprise paie 80 MDH une cible valant 70 MDH seule. Les synergies attendues sont de 4 MDH par an pendant 8 ans, au taux de 8 % ; les coûts d'intégration sont de 3 MDH.

1. Calculez la prime et la valeur actuelle des synergies ($(1 - 1{,}08^{-8}) / 0{,}08 \approx 5{,}7466$).
2. L'acquisition crée-t-elle de la valeur ?

<details><summary>Voir le corrigé</summary>

**1)** Prime : $80 - 70 = \mathbf{10}$ MDH ; VA des synergies : $4 \times 5{,}7466 \approx \mathbf{22{,}99}$ MDH.

**2)** Création de valeur : $22{,}99 - 10 - 3 \approx \mathbf{9{,}99}$ MDH : oui, si les synergies se réalisent comme prévu ; la marge de sécurité est confortable.

</details>

### Exercice 4 — Quelle forme de partenariat ?

Nommez la forme utilisée :
1. Une boulangère d'Azrou ouvre un magasin sous l'enseigne d'un réseau et lui verse 5 % de ses ventes.
2. Deux bureaux d'études répondent ensemble à un appel d'offres et sont tous deux responsables.
3. Une usine de Tit Mellil fabrique des vis selon le plan d'un constructeur.
4. Un laboratoire de Casablanca produit un médicament breveté par un groupe suisse, contre redevance.
5. Trois coopératives de safran de Taliouine partagent un laboratoire d'analyse dans une structure commune.
6. Deux constructeurs rivaux fabriquent ensemble une boîte de vitesses que chacun monte sur ses propres voitures.

<details><summary>Voir le corrigé</summary>

1. **Franchise** (marque, savoir-faire, redevance).
2. **Cotraitance** (responsabilité commune).
3. **Sous-traitance** (exécution selon les instructions du donneur d'ordre).
4. **Licence**.
5. **GIE** : mise en commun d'un moyen, indépendance conservée.
6. Alliance de **co-intégration** : composant commun, produits finals concurrents.

</details>

### Exercice 5 — Garder ou vendre la filiale ?

Un groupe de Fès possède une filature. Sans rien changer, elle rapportera 2,5 MDH par an pendant six ans. Avec un plan de redressement de 9 MDH payé aujourd'hui, elle rapporterait 5 MDH par an pendant six ans. Un acheteur propose 12 MDH ; les frais de cession sont de 0,6 MDH. Taux : 10 % (coefficient sur six ans : 4,3553).

1. Calculez la valeur de chaque option.
2. Quelle option choisir sur le seul critère financier ?
3. Quel gain annuel après redressement rendrait le plan équivalent à la vente ?
4. La filature fournit le fil d'une autre filiale. Que faut-il ajouter au raisonnement ?

<details><summary>Voir le corrigé</summary>

**1)**
- Garder sans changer : $2{,}5 \times 4{,}3553 \approx \mathbf{10{,}89}$ MDH.
- Redresser : $5 \times 4{,}3553 - 9 = 21{,}78 - 9 \approx \mathbf{12{,}78}$ MDH.
- Céder : $12 - 0{,}6 = \mathbf{11{,}40}$ MDH.

**2)** Le **redressement** arrive en tête (12,78), devant la cession (11,40) et le statu quo (10,89).

**3)** On cherche $F$ tel que $F \times 4{,}3553 - 9 = 11{,}40$, soit $F = 20{,}40 / 4{,}3553 \approx \mathbf{4{,}68}$ MDH par an. L'écart avec les 5 MDH prévus n'est que de 6 % : une petite erreur de prévision suffit à renverser la décision.

**4)** La **synergie** : si la filature est vendue, l'autre filiale devra acheter son fil ailleurs, avec un risque de prix et de délai. On ajoute la valeur de cette sécurité à l'option « garder », ou on exige de l'acheteur un contrat de fourniture.

</details>

### Exercice 6 — Quatre entreprises, quatre stratégies internationales

Rattachez chaque entreprise à une stratégie de Bartlett et Ghoshal, et justifiez par les deux pressions :
1. Un fabricant de puces électroniques vend le même composant dans 40 pays depuis deux usines.
2. Un assureur possède des filiales dans huit pays africains ; chacune conçoit ses contrats.
3. Un artisan de Safi exporte ses poteries sans les modifier.
4. Un groupe agroalimentaire a confié la recherche à sa filiale marocaine, les achats à sa filiale ivoirienne, et adapte les recettes à chaque pays.

<details><summary>Voir le corrigé</summary>

| Entreprise | Pression sur les coûts | Besoin d'adaptation | Stratégie |
|---|---|---|---|
| 1. Puces | Forte | Faible | **Globale** |
| 2. Assureur | Faible | Fort (droit, habitudes) | **Multidomestique** |
| 3. Potier | Faible | Faible | **Internationale** |
| 4. Agroalimentaire | Forte | Fort (goûts) | **Transnationale** |

Dans le cas 4, l'indice décisif est la **spécialisation des filiales au service de tout le groupe** : la compétence n'est plus seulement au siège.

</details>

### Exercice 7 — Le groupe Boufekrane (synthèse)

« Boufekrane », groupe de Meknès, produit des boissons gazeuses. Ses ventes stagnent. Trois projets :
- **P1** : racheter « Zitoun », fabricant de jus d'olive et de vinaigres. Prix demandé 90 MDH ; résultat net 7,5 MDH ; les entreprises comparables valent 9 fois leur résultat net ; synergies de distribution 4 MDH par an pendant 8 ans ; intégration 3 MDH.
- **P2** : former une alliance avec Zitoun : Boufekrane distribue ses produits, gain net 1,8 MDH par an pendant 8 ans, sans investissement.
- **P3** : acheter un immeuble de bureaux à louer.

Taux 10 % ; coefficient sur huit ans : 5,3349.

1. Qualifiez la direction et la modalité de chaque projet.
2. Appliquez les trois tests de Porter à P1 et P3.
3. Calculez la création de valeur de P1.
4. Calculez la valeur de P2 et comparez.
5. Rédigez une recommandation en six lignes.

<details><summary>Voir le corrigé</summary>

**1)** P1 : **diversification liée** par **croissance externe**. P2 : même direction, par **croissance conjointe** (alliance complémentaire). P3 : **diversification conglomérale**, diversification de placement.

**2)** P1 — attrait : produits de consommation courante, demande régulière ; coût d'entrée : à calculer (question 3) ; mieux-être : oui, la distribution est partagée. P3 — attrait possible ; coût d'entrée au prix du marché ; mieux-être : **non**, l'immeuble rapporterait autant à n'importe quel propriétaire. P3 échoue au troisième test.

**3)** Valeur sans synergies : $7{,}5 \times 9 = 67{,}5$ MDH. Prime : $90 - 67{,}5 = \mathbf{22{,}5}$ MDH. VA des synergies : $4 \times 5{,}3349 \approx \mathbf{21{,}34}$ MDH. Création de valeur : $21{,}34 - 22{,}5 - 3 = \mathbf{-4{,}16}$ MDH. À ce prix, P1 **détruit** de la valeur.

**4)** $1{,}8 \times 5{,}3349 \approx \mathbf{9{,}60}$ MDH, sans capital engagé. P2 est nettement préférable.

**5)** Le groupe doit écarter P3, sans lien avec ses compétences, et refuser P1 au prix demandé. Il commence par l'**alliance** (P2), qui crée environ 9,6 MDH de valeur et permet de connaître Zitoun de l'intérieur. Le contrat prévoit une durée, un partage clair des gains et un droit de priorité en cas de vente. Si l'acquisition redevient possible, le prix maximal est de $67{,}5 + 21{,}34 - 3 = \mathbf{85{,}84}$ MDH ; pour créer autant de valeur que l'alliance, il faudrait payer au plus environ 76,2 MDH.

</details>
`,
    qcm: [
      { q: "Racheter un fournisseur est une intégration :", choix: ["Horizontale", "Verticale en aval", "Conglomérale", "Verticale en amont"], bonne: 3, explication: "On remonte la filière vers les fournisseurs." },
      { q: "La diversification conglomérale se caractérise par :", choix: ["De fortes synergies", "Le rachat de concurrents", "L'absence de lien entre les activités", "Le rachat de distributeurs"], bonne: 2, explication: "Elle répartit les risques sans synergies." },
      { q: "Le recentrage consiste à :", choix: ["Céder les activités périphériques pour se concentrer sur le métier de base", "Se diversifier", "Racheter des concurrents", "S'internationaliser"], bonne: 0, explication: "Concentration des ressources." },
      { q: "On évite d'externaliser :", choix: ["Le gardiennage", "Le nettoyage", "Une compétence clé", "Le transport standard"], bonne: 2, explication: "Elle fonde l'avantage concurrentiel." },
      { q: "La croissance externe présente l'avantage de :", choix: ["La rapidité", "L'absence de prime", "L'absence de risque culturel", "La lenteur"], bonne: 0, explication: "Accès immédiat à des parts de marché et à des compétences." },
      { q: "Une filiale commune à deux entreprises s'appelle :", choix: ["Une licence", "Une franchise", "Une holding", "Une joint-venture"], bonne: 3, explication: "Mode de croissance conjointe." },
      { q: "Prix payé 100, valeur de la cible 85. La prime est de :", choix: ["185", "15", "85", "17,6 %"], bonne: 1, explication: "100 − 85." },
      { q: "Selon le modèle d'Uppsala, l'internationalisation est :", choix: ["Progressive", "Immédiate et totale", "Toujours par acquisition", "Impossible pour les PME"], bonne: 0, explication: "Marchés proches d'abord, engagement croissant." },
      { q: "Le mode d'entrée qui offre le contrôle le plus élevé est :", choix: ["L'exportation", "La licence", "La filiale à 100 %", "La franchise"], bonne: 2, explication: "Mais il exige l'engagement le plus fort." },
      { q: "Une acquisition crée de la valeur si :", choix: ["La prime est élevée", "La VA des synergies dépasse la prime et les coûts d'intégration", "La cible est grande", "Le prix est payé comptant"], bonne: 1, explication: "C'est la condition économique de la réussite." },
      { q: "Le test du « mieux-être » de Porter vérifie :", choix: ["Le bien-être des salariés", "Que l'activité gagne à appartenir au groupe", "Que le secteur est à la mode", "Que le prix est payé comptant"], bonne: 1, explication: "Sans gain mutuel, la diversification n'a pas de sens stratégique." },
      { q: "Exploiter une marque et un savoir-faire contre une redevance, dans son propre magasin, est :", choix: ["Une cotraitance", "Une filiale", "Une franchise", "Une fusion"], bonne: 2, explication: "Le franchisé reste indépendant." },
      { q: "Forte pression sur les coûts et fort besoin d'adaptation locale appellent une stratégie :", choix: ["Transnationale", "Globale", "Internationale", "Multidomestique"], bonne: 0, explication: "Typologie de Bartlett et Ghoshal." },
      { q: "Une filiale vaut 20 MDH si on la garde. Offre de 23 MDH, frais de cession 1 MDH. Sur le plan financier, il faut :", choix: ["La garder : elle vaut plus que l'offre", "Investir 23 MDH", "Attendre toujours", "La céder : le gain est de 2 MDH"], bonne: 3, explication: "23 − 1 − 20 = 2." },
    ],
  },

  8: {
    titre: "Structures, culture et conduite du changement",
    description: "Structures organisationnelles, configurations de Mintzberg, culture d'entreprise selon Schein, résistances au changement, modèles de Lewin et de Kotter.",
    resume: md`
## L'essentiel — Structures, culture et conduite du changement

- **Chandler** : la structure suit la stratégie ; on décrit une structure par sa spécialisation, sa formalisation, sa centralisation et sa configuration.
- Structures : simple, **fonctionnelle** (mono-activité), **divisionnelle** (groupe diversifié), **matricielle** (double rattachement), par projets, en réseau.
- **Mintzberg**, six parties : sommet stratégique, ligne hiérarchique, centre opérationnel, technostructure, support logistique, idéologie.
- Coordination : ajustement mutuel, supervision directe, standardisation (procédés, résultats, qualifications, normes).
- Configurations : entrepreneuriale, mécaniste, professionnelle, divisionnalisée, adhocratie, missionnaire.
- **Culture** (Schein) : artefacts, valeurs affichées, présupposés ; force ou frein ; influence de la culture nationale (Hofstede).
- **Résistances** : peur, perte de statut ou de pouvoir, habitudes, manque d'information.
- **Lewin** : décristallisation, déplacement, recristallisation ; champ de forces.
- **Kotter** : urgence, coalition, vision, communication, obstacles, victoires rapides, consolidation, ancrage.
- **7S de McKinsey** : stratégie, structure, systèmes, valeurs partagées, savoir-faire, personnel, style ; tout doit être cohérent.
- **Déclinaison** : plan stratégique → plan opérationnel → budget → plan d'action.
- **Contrôle stratégique** : vérifier l'exécution d'abord, la stratégie ensuite ; matrice de Bonoma (succès, sauvetage ou ruine, trouble, échec).
`,
    exercices: md`
### Exercice 2 — Identifier la configuration de Mintzberg

Associez chaque organisation à une configuration : 1) un CHU ; 2) une start-up de jeux vidéo ; 3) une boulangerie dirigée par son fondateur ; 4) une chaîne de montage automobile ; 5) un groupe industriel à cinq divisions ; 6) une association humanitaire.

<details><summary>Voir le corrigé</summary>

1. **Professionnelle** (standardisation des qualifications des médecins).
2. **Adhocratie** (ajustement mutuel, innovation).
3. **Entrepreneuriale** (supervision directe).
4. **Mécaniste** (standardisation des procédés).
5. **Divisionnalisée** (standardisation des résultats).
6. **Missionnaire** (standardisation des normes, idéologie).

</details>

### Exercice 3 — Champ de forces de Lewin

Une université veut généraliser l'enseignement hybride (présentiel et à distance). Identifiez trois forces motrices et trois forces de résistance, puis proposez une action pour réduire chaque résistance.

<details><summary>Voir le corrigé</summary>

- **Forces motrices** : effectifs d'étudiants en hausse, attentes des étudiants habitués au numérique, possibilités offertes par les plateformes.
- **Forces de résistance** et actions :
  - manque de compétences numériques de certains enseignants → **formation** et accompagnement pédagogique ;
  - crainte d'une surcharge de travail → **reconnaissance** du temps de conception des cours (décharges, primes) ;
  - équipements insuffisants → **investissement** dans les salles et le réseau, pilote sur quelques filières (victoire rapide).

Réduire les résistances est plus efficace que d'augmenter la pression.

</details>

### Exercice 4 — Trouver le S qui bloque

Une mutuelle de Rabat veut devenir « la mutuelle la plus proche de ses adhérents ». Constats :
- a) chaque agence doit demander l'accord du siège pour rembourser plus de 200 DH ;
- b) les agents sont évalués sur le nombre de dossiers fermés par jour ;
- c) les directeurs d'agence donnent des ordres sans expliquer ;
- d) les agents n'ont jamais été formés à l'accueil ;
- e) tous disent : « l'adhérent est d'abord un numéro ».

Reliez chaque constat à un S et proposez une correction.

<details><summary>Voir le corrigé</summary>

| Constat | S concerné | Correction |
|---|---|---|
| a | **Structure** (centralisation) | Déléguer les remboursements courants aux agences |
| b | **Systèmes** (évaluation) | Mesurer la satisfaction et le délai de réponse |
| c | **Style** | Former les directeurs, réunions d'écoute hebdomadaires |
| d | **Savoir-faire** | Formation à l'accueil et aux situations difficiles |
| e | **Valeurs partagées** | Faire témoigner des adhérents, exemplarité de la direction |

La **stratégie** est claire, mais cinq S sur sept la contredisent. Commencer par b) et a) : ce sont des éléments « durs », rapides à changer, qui montrent aux agents que le discours est sérieux.

</details>

### Exercice 5 — Bonne idée, mauvaise exécution ?

Pour chaque cas, indiquez la case de la matrice de Bonoma et la première action à mener :
1. Une chaîne de pressings lance la collecte à domicile. Le marché existe, les concurrents y réussissent, mais l'application tombe en panne et les livreurs arrivent en retard.
2. Un éditeur imprime un annuaire papier très soigné, livré à l'heure, que personne n'achète.
3. Un distributeur de produits frais ouvre des dépôts bien placés, avec des équipes formées : les ventes doublent.
4. Une entreprise lance un produit sans clientèle, avec des vendeurs non formés et des ruptures de stock.

<details><summary>Voir le corrigé</summary>

1. **Trouble** : bonne stratégie, mauvaise exécution. Réparer l'application et organiser les tournées **avant** de renoncer.
2. **Sauvetage ou ruine**, ici la ruine : l'exécution parfaite d'une mauvaise stratégie. Arrêter l'annuaire papier et réutiliser les données autrement.
3. **Succès** : consolider, former la relève, surveiller les imitateurs.
4. **Échec** : tout est à revoir. Revenir au diagnostic du besoin avant toute nouvelle dépense.

**Indice à chercher dans un sujet** : les concurrents réussissent-ils avec la même idée ? Si oui, le problème est l'exécution.

</details>

### Exercice 6 — Décliner un objectif jusqu'à l'équipe

Une école de conduite de Tanger veut passer de 1 200 à 1 600 élèves par an en deux ans. Elle compte 10 moniteurs ; chacun peut former 125 élèves par an.

1. Calculez le taux de croissance annuel et l'objectif de la première année.
2. Combien de moniteurs faut-il la première année ? Et la seconde ?
3. En moyenne, 4 demandes de renseignement donnent 1 inscription. Combien de demandes par mois faut-il la première année ?
4. Présentez la déclinaison en quatre niveaux : stratégique, opérationnel, budget, action.

<details><summary>Voir le corrigé</summary>

**1)** $(1\,600 / 1\,200)^{1/2} - 1 \approx \mathbf{15{,}5\,\%}$. Première année : $1\,200 \times 1{,}1547 \approx \mathbf{1\,386}$ élèves.

**2)** Année 1 : $1\,386 / 125 = 11{,}1$, donc **12 moniteurs** (2 recrutements). Année 2 : $1\,600 / 125 = 12{,}8$, donc **13 moniteurs** (1 de plus).

**3)** $1\,386 \times 4 = 5\,544$ demandes par an, soit **462 par mois**.

**4)** *Stratégique* : devenir la première école de conduite de la ville, 1 600 élèves en deux ans. *Opérationnel* : recruter 3 moniteurs, acheter 3 véhicules, ouvrir l'inscription en ligne. *Budget* : salaires, véhicules, publicité, mois par mois. *Action* : chaque semaine, traiter environ 107 demandes et rappeler chaque contact sous 24 heures.

</details>

### Exercice 7 — Rachat à Casablanca (synthèse)

« Nord Assurances » (Tanger, 400 salariés, règles strictes, avancement à l'ancienneté) rachète « Klik », jeune entreprise de Casablanca (45 salariés, moins de 30 ans en moyenne) qui vend des assurances sur téléphone. Six mois après, douze développeurs sont partis, les projets attendent la signature de quatre directeurs, et les agents de Nord disent : « Klik va nous remplacer. » Le directeur général pense avoir fait une erreur en achetant Klik.

1. Donnez la configuration de Mintzberg de chaque entreprise.
2. Analysez le choc culturel avec les trois niveaux de Schein.
3. Avec les 7S, citez trois incohérences.
4. Le directeur a-t-il raison ? Utilisez la matrice de Bonoma.
5. Proposez un plan en suivant cinq étapes de Kotter, avec deux indicateurs.

<details><summary>Voir le corrigé</summary>

**1)** Nord : configuration **mécaniste** (procédures, technostructure). Klik : **adhocratie** (petites équipes, ajustement mutuel).

**2)** *Artefacts* : bureaux ouverts et tutoiement chez Klik, notes de service et titres chez Nord. *Valeurs affichées* : vitesse et essai contre sécurité et respect des règles. *Présupposés* : « se tromper vite, c'est apprendre » contre « se tromper, c'est une faute ». Le conflit vient du troisième niveau, le moins visible.

**3)** **Structure** : quatre signatures pour un projet numérique. **Systèmes** : avancement à l'ancienneté, sans attrait pour de jeunes développeurs. **Style** : contrôle a priori, contraire aux habitudes de Klik. La **stratégie** (vendre en ligne) est contredite par ces trois S.

**4)** Probablement pas. L'idée est saine : les clients achètent de plus en plus par téléphone et Klik avait fait ses preuves. Les départs et les lenteurs montrent un problème d'**exécution** : case **trouble**. Abandonner maintenant ferait perdre le prix payé et la compétence.

**5)** Plan :
- **Urgence** : montrer les chiffres (douze départs, délais de signature, ventes en ligne des concurrents).
- **Coalition** : comité mixte, codirigé par un cadre respecté de Nord et la fondatrice de Klik.
- **Vision et communication** : « l'agent conseille, Klik simplifie » ; dire clairement que les agents ne seront pas remplacés, et le garantir par une prime sur les contrats en ligne de leur zone.
- **Obstacles** : une seule signature pour les projets de moins d'un certain montant ; Klik garde ses méthodes et ses locaux.
- **Victoire rapide** : une déclaration de sinistre sur téléphone, conçue par une équipe mixte et lancée en trois mois.

*Indicateurs* : taux de départ des développeurs ; délai moyen de validation d'un projet.

</details>
`,
    qcm: [
      { q: "« La structure suit la stratégie » est une thèse de :", choix: ["Mintzberg", "Porter", "Chandler", "Lewin"], bonne: 2, explication: "Étude des grandes entreprises américaines." },
      { q: "La structure adaptée à un groupe diversifié est en général :", choix: ["Divisionnelle", "Fonctionnelle", "Simple", "Entrepreneuriale"], bonne: 0, explication: "Divisions par produit ou marché." },
      { q: "Le double rattachement hiérarchique caractérise la structure :", choix: ["Fonctionnelle", "Divisionnelle", "Matricielle", "Simple"], bonne: 2, explication: "Fonction et projet ou produit." },
      { q: "Selon Mintzberg, la technostructure regroupe :", choix: ["Les analystes qui standardisent le travail", "Les ouvriers", "La direction générale", "Les services de restauration"], bonne: 0, explication: "Méthodes, planification, contrôle de gestion." },
      { q: "La configuration d'un hôpital est :", choix: ["Mécaniste", "Entrepreneuriale", "Divisionnalisée", "Professionnelle"], bonne: 3, explication: "Coordination par les qualifications." },
      { q: "L'adhocratie se coordonne principalement par :", choix: ["La supervision directe", "L'ajustement mutuel", "La standardisation des procédés", "La standardisation des résultats"], bonne: 1, explication: "Adaptée à l'innovation." },
      { q: "Selon Schein, le niveau le plus profond de la culture est :", choix: ["Les présupposés fondamentaux", "Les artefacts", "Les valeurs affichées", "Le logo"], bonne: 0, explication: "Croyances souvent inconscientes." },
      { q: "La première étape du modèle de Lewin est :", choix: ["La recristallisation", "Le déplacement", "La décristallisation", "L'évaluation"], bonne: 2, explication: "Remettre en cause l'équilibre existant." },
      { q: "Chez Kotter, la première étape est de :", choix: ["Former les salariés", "Créer un sentiment d'urgence", "Ancrer le changement", "Recruter"], bonne: 1, explication: "Huit étapes du changement." },
      { q: "Une source classique de résistance au changement est :", choix: ["La clarté de la vision", "La participation", "La formation", "La peur de perdre son statut ou son pouvoir"], bonne: 3, explication: "Enjeux de pouvoir (Crozier)." },
      { q: "Au centre du modèle des 7S se trouvent :", choix: ["Les valeurs partagées", "Les systèmes", "La structure", "Le personnel"], bonne: 0, explication: "Elles relient les six autres éléments." },
      { q: "Bonne stratégie et mauvaise exécution : dans la matrice de Bonoma, c'est la case :", choix: ["Succès", "Échec", "Sauvetage", "Trouble"], bonne: 3, explication: "Le risque est d'abandonner une stratégie qui était bonne." },
      { q: "Le document qui traduit la stratégie en recettes et en dépenses sur un an est :", choix: ["Le plan stratégique", "L'organigramme", "Le budget", "La charte des valeurs"], bonne: 2, explication: "Il découle du plan opérationnel." },
      { q: "Le contrôle stratégique vérifie surtout :", choix: ["La ponctualité des salariés", "Que les hypothèses de la stratégie restent vraies", "Les factures du mois", "La propreté des ateliers"], bonne: 1, explication: "Il complète le contrôle de gestion et le contrôle opérationnel." },
    ],
  },
};

export default chapitres;
