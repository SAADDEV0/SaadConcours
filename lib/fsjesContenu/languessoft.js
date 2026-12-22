// Langues étrangères et soft skills (S1) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
// Les chapitres de méthode (notes, organisation, recherche, écrits) sont dans mtu.js depuis le 2026-12-22.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Langues et soft skills au S1 : de quoi parle-t-on ?",
    description: "Langues et soft skills au S1 : rôle des modules transversaux, organisation selon la faculté, hard et soft skills, niveaux CECRL et plan d'action étudiant.",
    resume: md`
## L'essentiel — Langues et soft skills au S1

- Modules transversaux : apprendre à apprendre, rédiger, communiquer ; contenu propre à chaque faculté.
- Dès la première séance : **contenu**, **mode d'évaluation**, **coefficient**.
- Ils comptent dans la moyenne : +7 points dans un module sur sept = +1 point de moyenne.
- Hard skills (techniques) / soft skills (communication, organisation, esprit critique, équipe, adaptabilité, résolution de problèmes, intelligence émotionnelle).
- **CECRL** : A1-A2 élémentaire, B1-B2 indépendant, C1-C2 expérimenté ; viser B2 en français, B1-B2 en anglais.
- Plan d'action : bilan, objectifs SMART, ressources, créneaux, évaluation mensuelle.
`,
    exercices: md`
### Exercice 2 — Hard ou soft ?

Classez : 1) maîtriser un tableur ; 2) gérer un conflit dans un groupe ; 3) calculer une TVA ; 4) respecter une échéance ; 5) présenter un exposé clair ; 6) traduire un contrat.

<details><summary>Voir le corrigé</summary>

Hard skills : 1, 3, 6. Soft skills : 2 (travail en équipe, intelligence émotionnelle), 4 (organisation), 5 (communication orale). Certaines compétences combinent les deux : un bon exposé exige aussi des connaissances techniques.

</details>

### Exercice 3 — Objectifs SMART

Transformez en objectifs SMART : a) « Je veux parler mieux anglais » ; b) « Je veux être plus organisé » ; c) « Je veux moins stresser à l'oral ».

<details><summary>Voir le corrigé</summary>

a) « Écouter chaque jour 15 minutes d'un podcast économique en anglais et noter cinq mots nouveaux, jusqu'à la fin du semestre. » b) « Chaque dimanche soir, établir mon planning de la semaine et cocher les tâches réalisées. » c) « Prendre la parole au moins une fois par séance de travaux dirigés pendant quatre semaines. »

</details>
`,
    qcm: [
      { q: "Les modules transversaux du S1 visent surtout à :", choix: ["Ajouter des connaissances techniques", "Apprendre à apprendre, rédiger et communiquer", "Remplacer les modules disciplinaires", "Préparer au baccalauréat"], bonne: 1, explication: "Ils facilitent la réussite dans les autres modules." },
      { q: "Le programme des modules de langues et de soft skills :", choix: ["Est identique dans toutes les facultés", "Varie selon la faculté", "N'existe pas", "Est fixé par les étudiants"], bonne: 1, explication: "Le syllabus de l'enseignant fait foi." },
      { q: "Dans un semestre de 7 modules de même poids, gagner 7 points dans un module augmente la moyenne de :", choix: ["7 points", "1 point", "0,5 point", "3 points"], bonne: 1, explication: "7 / 7." },
      { q: "Parmi ces compétences, laquelle est une soft skill ?", choix: ["Calculer un amortissement", "Gérer son temps", "Programmer en Python", "Tenir un journal comptable"], bonne: 1, explication: "Compétence comportementale transversale." },
      { q: "Le CECRL comporte :", choix: ["3 niveaux", "6 niveaux", "10 niveaux", "4 niveaux"], bonne: 1, explication: "De A1 à C2." },
      { q: "Le niveau B2 correspond à un utilisateur :", choix: ["Élémentaire", "Indépendant avancé", "Débutant", "Maîtrise totale"], bonne: 1, explication: "Il comprend un article spécialisé et argumente." },
      { q: "La première chose à relever dans un module est :", choix: ["La couleur du support", "Le contenu, l'évaluation et le coefficient", "Le nom des autres étudiants", "L'horaire de la cafétéria"], bonne: 1, explication: "Trois informations essentielles." },
      { q: "Un objectif SMART est notamment :", choix: ["Vague", "Mesurable et daté", "Impossible", "Secret"], bonne: 1, explication: "Spécifique, mesurable, atteignable, réaliste, temporel." },
      { q: "Les soft skills sont recherchées par les recruteurs car :", choix: ["Elles remplacent le diplôme", "Elles restent utiles quand les techniques évoluent", "Elles ne s'apprennent pas", "Elles sont faciles à mesurer"], bonne: 1, explication: "Capacité à apprendre et à coopérer." },
      { q: "Le niveau C1 correspond à :", choix: ["Un utilisateur expérimenté autonome", "Un débutant", "Un utilisateur élémentaire", "Un niveau inexistant"], bonne: 0, explication: "Usage courant en contexte professionnel." },
    ],
  },

  2: {
    titre: "Le français de spécialité",
    description: "Français de spécialité : registre universitaire, connecteurs logiques, vocabulaire économique, erreurs fréquentes, courriel et lettre formels, exercices.",
    resume: md`
## L'essentiel — Le français de spécialité

- Registre soutenu : précis, impersonnel, vocabulaire technique, chiffres avec unités.
- **Connecteurs** : addition, cause, conséquence, opposition, concession (bien que + subjonctif), illustration, but, conclusion.
- Vocabulaire : PIB, croissance, inflation, pouvoir d'achat, chômage, balance commerciale, déficit, taux directeur, investissement, valeur ajoutée ; verbes d'évolution.
- Nominalisation : « les prix augmentent » → « l'augmentation des prix ».
- Erreurs : a/à, ces/ses, ce/se, ou/où, accord du participe passé avec avoir, « malgré que », « pallier à », pléonasmes, anglicismes.
- Courriel formel : objet précis, formule d'appel, présentation, demande claire, formule de politesse, signature complète.
`,
    exercices: md`
### Exercice 2 — Faits ou opinions ?

Classez : 1) « Le taux de chômage s'établit à 13 % selon l'enquête nationale. » 2) « Cette politique est une erreur. » 3) « Les exportations ont progressé de 8 % en un an. » 4) « Il faudrait baisser les impôts. »

<details><summary>Voir le corrigé</summary>

Faits (vérifiables, chiffrés, sourcés) : 1 et 3. Opinions (jugements, recommandations) : 2 et 4. Dans une synthèse, les opinions doivent être attribuées à leur auteur (« selon l'auteur… »).

</details>

### Exercice 3 — Registre

Réécrivez en registre soutenu : « Franchement, les boîtes galèrent parce que les banques veulent pas leur filer du fric. »

<details><summary>Voir le corrigé</summary>

« Les entreprises rencontrent des difficultés, car les banques se montrent réticentes à leur accorder des crédits. » Ou, avec une nominalisation : « Les difficultés des entreprises s'expliquent par la réticence des banques à leur accorder des financements. »

</details>
`,
    qcm: [
      { q: "Quel connecteur exprime la concession ?", choix: ["Donc", "Bien que", "Par exemple", "En outre"], bonne: 1, explication: "Suivi du subjonctif." },
      { q: "Quel connecteur exprime la conséquence ?", choix: ["Car", "Par conséquent", "Cependant", "Notamment"], bonne: 1, explication: "Relation de cause à effet." },
      { q: "La forme correcte est :", choix: ["Les décisions qu'il a pris", "Les décisions qu'il a prises", "Les décisions qu'il a prisent", "Les décisions qu'il a prise"], bonne: 1, explication: "Accord avec le COD placé avant." },
      { q: "La forme correcte est :", choix: ["Pallier à un manque", "Pallier un manque", "Palier à un manque", "Pallier de un manque"], bonne: 1, explication: "Pallier est transitif direct." },
      { q: "Le PIB mesure :", choix: ["Les prix", "La valeur de la production sur le territoire", "Le chômage", "Les exportations seules"], bonne: 1, explication: "Sur une année." },
      { q: "La nominalisation de « l'État intervient » est :", choix: ["L'État intervenant", "L'intervention de l'État", "L'État a intervenu", "Intervenir l'État"], bonne: 1, explication: "Style plus dense." },
      { q: "« Au jour d'aujourd'hui » est :", choix: ["Correct et soutenu", "Un pléonasme à éviter", "Un anglicisme", "Une expression juridique"], bonne: 1, explication: "Dire « aujourd'hui »." },
      { q: "Dans un courriel formel à un professeur, on évite :", choix: ["L'objet précis", "Le tutoiement et les émoticônes", "La formule de politesse", "La signature"], bonne: 1, explication: "Registre soutenu." },
      { q: "« Ces » est :", choix: ["Un possessif", "Un démonstratif", "Un verbe", "Une préposition"], bonne: 1, explication: "« Ses » est possessif." },
      { q: "Le taux directeur est :", choix: ["Le taux de chômage", "Le taux auquel la banque centrale prête aux banques", "Le taux de TVA", "Le taux de croissance"], bonne: 1, explication: "Instrument de politique monétaire." },
    ],
  },

  3: {
    titre: "L'anglais des affaires (Business English)",
    description: "Business English : vocabulaire des affaires, temps utiles, décrire une tendance et un graphique, courriel professionnel, faux amis et lecture rapide.",
    resume: md`
## L'essentiel — Business English

- Vocabulaire : company, subsidiary, shareholder, revenue, profit, loss, loan, market share, to hire, training, GDP, unemployment rate.
- Temps : present simple (faits), present continuous (en cours), past simple (date précise), present perfect (période non terminée), passive voice.
- Tendances : rise, increase, grow, soar / fall, decrease, decline, plummet / level off, peak, fluctuate ; adverbes slightly, steadily, sharply.
- Prépositions : increase **by** 20% (ampleur), **from** 100 **to** 120 (niveaux), stable **at** 50.
- Courriel : subject, Dear…, I am writing to…, Please find attached…, I look forward to hearing from you, Kind regards.
- Faux amis : actually (en fait), eventually (finalement), library (bibliothèque), benefit (avantage), training (formation).
- Lecture : skimming (idée générale), scanning (information précise).
`,
    exercices: md`
### Exercice 2 — Choose the right preposition

Complete: a) Unemployment fell ___ 2 points. b) Prices rose ___ 40 ___ 44 dirhams. c) The rate remained stable ___ 3%. d) There was an increase ___ 10%.

<details><summary>Voir le corrigé</summary>

a) **by** ; b) **from** … **to** ; c) **at** ; d) **of**.

</details>

### Exercice 3 — Tenses

Put the verbs in the correct tense: a) Our company (export) to Spain every year. b) Sales (rise) by 8% last year. c) Since 2020, the firm (open) three new branches. d) At the moment, we (recruit) new staff.

<details><summary>Voir le corrigé</summary>

a) **exports** (present simple, habitude). b) **rose** (past simple, date précise). c) **has opened** (present perfect, depuis 2020). d) **are recruiting** (present continuous, action en cours).

</details>
`,
    qcm: [
      { q: "« Chiffre d'affaires » se traduit par :", choix: ["Benefit", "Revenue (turnover)", "Cash", "Business number"], bonne: 1, explication: "Turnover en anglais britannique." },
      { q: "« Filiale » se dit :", choix: ["Branch", "Subsidiary", "Headquarters", "Factory"], bonne: 1, explication: "Branch = succursale." },
      { q: "« Actually » signifie :", choix: ["Actuellement", "En fait", "Éventuellement", "Finalement"], bonne: 1, explication: "Actuellement = currently." },
      { q: "Pour indiquer l'ampleur d'une hausse, on utilise :", choix: ["To", "By", "At", "In"], bonne: 1, explication: "Increased by 20%." },
      { q: "« To plummet » signifie :", choix: ["Augmenter fortement", "Chuter fortement", "Se stabiliser", "Fluctuer"], bonne: 1, explication: "Baisse brutale." },
      { q: "« Sales have increased since 2020 » utilise :", choix: ["Le past simple", "Le present perfect", "Le futur", "Le present continuous"], bonne: 1, explication: "Période non terminée." },
      { q: "Une formule de clôture courante dans un courriel professionnel est :", choix: ["See you!", "Kind regards", "Bye", "Cheers mate"], bonne: 1, explication: "Registre professionnel." },
      { q: "Le skimming consiste à :", choix: ["Chercher un chiffre précis", "Survoler un texte pour l'idée générale", "Traduire mot à mot", "Apprendre par cœur"], bonne: 1, explication: "Le scanning cherche une information précise." },
      { q: "« Formation professionnelle » se traduit par :", choix: ["Formation", "Training", "Education only", "Form"], bonne: 1, explication: "Faux ami." },
      { q: "« To level off » signifie :", choix: ["Se stabiliser", "Monter", "Descendre fortement", "Licencier"], bonne: 0, explication: "Après une hausse ou une baisse." },
    ],
  },

  4: {
    titre: "Communication orale, travail en équipe et employabilité",
    description: "Communication orale et employabilité : préparer un exposé, gérer le trac, travail en équipe, CV, lettre de motivation, entretien STAR et stage, avec exercices.",
    resume: md`
## L'essentiel — Oral, équipe, employabilité

- Exposé : consigne, message central, plan annoncé, support sobre (une idée par diapositive), répétitions chronométrées.
- Présentation : voix lente, regard vers toute la salle, posture, respect du temps ; trac géré par préparation et respiration ; questions : écouter, reformuler, répondre brièvement.
- Équipe : étapes de **Tuckman** (formation, tension, normalisation, performance) ; objectif, rôles, planning, document partagé ; désaccord : parler des faits.
- Employabilité : stages, projets, langues, numérique, réseau ; ANAPEC, services d'orientation.
- CV d'une page, sans faute, adapté à l'offre ; lettre « vous – moi – nous ».
- Entretien : méthode **STAR** (situation, tâche, action, résultat) ; convention et rapport de stage.
`,
    exercices: md`
### Exercice 2 — Corriger une diapositive

Une diapositive contient un paragraphe de 12 lignes, en police 14, sans titre, avec trois graphiques non sourcés. Proposez cinq améliorations.

<details><summary>Voir le corrigé</summary>

1) Ajouter un **titre** explicite. 2) Remplacer le paragraphe par trois ou quatre **mots-clés**. 3) Augmenter la **taille** de police (au moins 24). 4) Garder **un seul** graphique, le plus parlant, et répartir les autres sur d'autres diapositives. 5) Indiquer la **source** de chaque graphique.

</details>

### Exercice 3 — Améliorer un CV

Un CV comporte : l'adresse « bogoss2007@… », une rubrique « Loisirs : dormir, sortir », des expériences sans dates, et deux pages avec une photo de vacances. Corrigez.

<details><summary>Voir le corrigé</summary>

Adresse professionnelle (prénom.nom) ; activités valorisantes et vraies (sport en club, bénévolat, lecture de presse économique) ; dates et missions précises avec verbes d'action pour chaque expérience ; réduire à **une page** ; retirer la photo ou utiliser une photo sobre si l'entreprise la demande.

</details>
`,
    qcm: [
      { q: "La première étape de la préparation d'un exposé est :", choix: ["Faire les diapositives", "Analyser la consigne et définir le message central", "Choisir les couleurs", "Apprendre par cœur"], bonne: 1, explication: "Tout découle du message." },
      { q: "Une bonne diapositive contient :", choix: ["Un long paragraphe", "Une idée, un titre et des mots-clés", "Le texte que l'on va lire", "Dix graphiques"], bonne: 1, explication: "Le support aide, il ne remplace pas l'orateur." },
      { q: "Selon Tuckman, l'étape où les désaccords apparaissent est :", choix: ["La formation", "La tension", "La normalisation", "La performance"], bonne: 1, explication: "Étape normale de la vie d'un groupe." },
      { q: "Face à un membre inactif, il faut d'abord :", choix: ["Le dénoncer publiquement", "Lui parler des faits et chercher une solution", "Faire son travail sans rien dire", "Abandonner l'exposé"], bonne: 1, explication: "Puis informer l'enseignant si nécessaire." },
      { q: "La méthode STAR signifie :", choix: ["Style, Ton, Accent, Rythme", "Situation, Tâche, Action, Résultat", "Stage, Travail, Avenir, Réussite", "Sujet, Thèse, Argument, Réponse"], bonne: 1, explication: "Structure des réponses d'entretien." },
      { q: "Un CV d'étudiant tient idéalement sur :", choix: ["Une page", "Trois pages", "Une demi-ligne", "Cinq pages"], bonne: 0, explication: "Clair et sans faute." },
      { q: "La structure classique d'une lettre de motivation est :", choix: ["Moi – moi – moi", "Vous – moi – nous", "Nous – vous – eux", "Introduction – conclusion"], bonne: 1, explication: "Entreprise, candidat, projet commun." },
      { q: "Pendant un exposé, le regard doit :", choix: ["Fixer l'écran", "Balayer toute la salle", "Rester sur les notes", "Fixer uniquement l'enseignant"], bonne: 1, explication: "Pour impliquer le public." },
      { q: "Le stage est encadré par :", choix: ["Un simple accord oral", "Une convention de stage", "Un contrat de vente", "Aucun document"], bonne: 1, explication: "Signée par l'université, l'entreprise et l'étudiant." },
      { q: "À une question dont on ignore la réponse, il vaut mieux :", choix: ["Inventer", "Le reconnaître et proposer une piste", "Ignorer la question", "Changer de sujet"], bonne: 1, explication: "Honnêteté et réflexion." },
    ],
  },
};

export default chapitres;
