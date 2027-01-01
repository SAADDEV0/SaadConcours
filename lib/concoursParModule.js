// Relie chaque module de cours FSJES aux sujets de concours qui comportent une
// épreuve dans ce module — affiché sur la page du module et sur ses chapitres.
//
// Pourquoi : les pages concours n'étaient liées que depuis /concours (3,8 Mo)
// et entre elles. Search Console (septembre 2026) en montrait 209 « détectées,
// actuellement non indexées » : Google connaissait l'URL par le sitemap mais ne
// venait pas la lire, faute de liens depuis des pages qu'il visite. Les ~190
// pages de cours leur en donnent.
//
// Lu sur le checkout (fs), une fois par processus, et non via
// getPublicConcours() : ces pages sont prérendues au build, et chacune aurait
// retéléchargé les 3,3 Mo de concours.json depuis GitHub (194 fois en CI).
// Le build tourne sur le commit déployé, les données sont donc les mêmes.

import fs from "node:fs";
import path from "node:path";
import { isCnaem, isMasterDroit, optionCnaem } from "./concoursNiveaux.js";
import { contenuOuvert } from "./espaces.js";
import { droitIdArabe, droitModuleHref, droitOuvert } from "./droit.js";
import { isPrepaPublie, prepaModuleHref, prepaOption, prepaOptionOuverte } from "./prepa.js";

// Les libellés d'épreuve de concours.json sont libres (238 variantes) : on
// les reconnaît par mots-clés, sur un texte sans accents ni ponctuation.
const MOTIFS = {
  comptagen1_cours: /comptabilite generale|comptabilite des operations courantes/,
  // Comptabilité générale 2 (S2, tronc commun) : travaux de fin d'exercice.
  // Un libellé « Comptabilité générale » seul couvre les deux modules.
  comptagen2_cours: /comptabilite generale|travaux d inventaire|operations de fin d exercice/,
  comptaana_cours: /comptabilite analytique|comptabilite de gestion|seuil de rentabilite/,
  comptasoc_cours: /comptabilite des societes/,
  comptaapprof_cours: /comptabilite approfondie/,
  controlegestion_cours: /controle de gestion/,
  analysefin_cours: /analyse financiere|diagnostic financier|gestion financiere|finance d entreprise|plan de financement|gestion de tresorerie/,
  mathfin_cours: /mathematiques financieres|evaluation de projets d investissement/,
  choixinvest_cours: /choix d investissement|investissement et (de )?financement|modes? de financement|plan de financement|evaluation de projets d investissement|cout du capital|gestion financiere|finance d entreprise|politique financiere/,
  fiscalite_cours: /fiscalit|\btva\b/,
  // Fiscalité des Entreprises 2 (S6, GFF) : IR hors salaires, droits d'enregistrement,
  // fiscalité locale et procédures. Un libellé « Fiscalité » seul couvre les deux.
  fiscalite2_cours: /fiscalit|droit fiscal|impot sur le revenu|droits d enregistrement|controle fiscal|contentieux fiscal|procedures fiscales/,
  audit_cours: /\baudit\b/,
  marketing_cours: /marketing|etudes de marche|strategie de marque|comportement du consommateur/,
  // Marketing opérationnel (S5, filière MAC) : épreuves d'action commerciale,
  // de vente, de distribution et de marketing digital.
  marketingop_cours: /marketing operationnel|strategique et operationnel|action commerciale|gestion commerciale|management commercial|techniques commerciales|techniques de vente|strategies? commerciales?|marketing digital|marketing et distribution|^distribution$|communication commerciale|marketing communication|marketing et communication|force de vente|merchandising/,
  // Filière MAC (S5) : introduction au commerce électronique, étude de marché, CRM.
  // Les épreuves « Marketing » seules portent souvent sur les études et le
  // comportement du consommateur ; celles de marketing digital sur la vente en ligne.
  ecommerce_cours: /commerce electronique|\be commerce\b|\becommerce\b|vente en ligne|marketing digital|transformation digitale|strategie digitale|^digital$/,
  // Management du commerce électronique (S6) : mêmes sujets que l'introduction, plus la stratégie marketing en ligne.
  mgtecommerce_cours: /commerce electronique|\be commerce\b|\becommerce\b|vente en ligne|marketing digital|transformation digitale|strategie digitale|^digital$/,
  etudemarche_cours: /etudes? de marche|recherche marketing|comportement du consommateur|^marketing$/,
  crm_cours: /relation client|\bcrm\b|marketing relationnel|fidelisation|action commerciale|techniques de vente/,
  grh_cours: /ressources humaines|\bgrh\b|gpec|droit du travail|gestion sociale|\bsirh\b/,
  // Contrôle de gestion sociale (S5, filière MRH) : indicateurs sociaux, masse
  // salariale et tableaux de bord, demandés dans les épreuves de GRH des masters RH.
  cgsocial_cours: /gestion sociale|bilan social|audit social|masse salariale|tableaux? de bord social|ressources humaines|\bgrh\b/,
  managementstrat_cours: /management strategique|strategie d entreprise|strategie et management|strategie et structures/,
  introgestion_cours: /theories? des organisations|management des organisations|management et organisations?|management general|^management$/,
  managementorg_cours: /theories? des organisations|management (des|et) (theories des )?organisations?|management theories des organisations|management general|^management$|culture generale (economique et )?manageriale|culture generale du management|comportement organisationnel/,
  // Module du tronc commun (S2) : mêmes épreuves de management général que
  // l'introduction à la gestion et le management des organisations.
  // Sociologie des organisations (S3) : les épreuves de théorie des
  // organisations portent aussi sur Weber, Crozier, Sainsaulieu et le
  // néo-institutionnalisme.
  sociologieorg_cours: /sociologie (des organisations|du travail|de l entreprise)|theories? des organisations|comportement organisationnel/,
  managementfond_cours: /management fondamental|fondements du management|principes de management|management general|^management$|management (des|et) organisations?|culture generale (economique et )?manageriale|culture generale du management/,
  droitsocietes_cours: /droit des societes|droit commercial/,
  // Épreuves de culture juridique des Masters de droit (sources du droit,
  // règle de droit) : programme de l'introduction à l'étude du droit.
  introdroit_cours: /introduction (a l etude )?du droit|culture juridique|sources du droit/,
  // Le droit des affaires (S5) englobe le droit commercial et le droit des
  // sociétés : leurs épreuves de concours portent sur les deux modules.
  droitaffaires_cours: /droit des affaires|droit commercial|droit des societes|entreprises en difficulte|effets de commerce|droit bancaire/,
  // Module d'ouverture du parcours Économie (S1) : les épreuves d'économie
  // générale ou d'analyse économique reprennent son programme (circuit,
  // monnaie, marché et État, pensée économique, croissance et développement).
  introeco_cours: /economie generale|analyse economique|sciences economiques|^economie$|culture (generale )?economique|culture economique generale|economie du developpement/,
  // Microéconomie 1 (S1) : marché et consommateur ; Microéconomie 2 (S2) :
  // producteur, coûts et structures de marché. Un libellé « Microéconomie »
  // seul couvre les deux modules.
  micro_cours: /microeconomie|theorie du consommateur/,
  micro2_cours: /microeconomie|theorie de la production|theorie du producteur|structures? de marche|concurrence et marches/,
  // Économie d'entreprise (S1, parcours Économie) : théories de la firme,
  // croissance et concentration, environnement économique de l'entreprise.
  ecoentreprise_cours: /economie (de l |d )?entreprise|economie industrielle|theories? de la firme|environnement de l entreprise/,
  // Macroéconomie 1 (S1) : mesure de l'activité ; Macroéconomie 2 (S2) :
  // modèle keynésien, IS-LM, offre et demande globales. Un libellé
  // « Macroéconomie » seul couvre les deux modules.
  macro1_cours: /macroeconomie|comptabilite nationale|agregats macroeconomiques|circuit economique/,
  macro_cours: /macroeconomie|modele keynesien|is lm|economie monetaire|monnaie et politique monetaire|politique economique/,
  // Un libellé « Statistiques » seul couvre les trois modules ; « statistique
  // inférentielle » relève de l'échantillonnage (estimation, tests).
  stats_cours: /statisti(?!que inferentielle)|series chronologiques/,
  probas_cours: /probabilit|^statistiques?$/,
  echantillonnage_cours: /echantillonnage|estimation|statistique inferentielle|intervalle de confiance|tests? d hypotheses|^statistiques?$/,
  econometrie_cours: /econometrie/,
  // Les épreuves de culture générale des concours portent surtout sur
  // l'économie et l'actualité marocaines.
  ecomaroc_cours: /economie marocaine|economie du maroc|^culture generale$|culture generale economique|actualite economique/,
  // Économie monétaire et financière (S4 Économie) : monnaie, création monétaire,
  // système financier, politique monétaire, régulation bancaire.
  ecomonetaire_cours: /economie monetaire|theorie monetaire|monnaie et politique monetaire|politique monetaire|economie bancaire|systeme bancaire|culture bancaire|systeme financier|marches monetaires|crypto monnaies/,
  // Gestion de trésorerie (S6 GFF) : budget de trésorerie, financements et placements à court terme.
  tresorerie_cours: /tresorerie|gestion financiere|finance d entreprise/,
  // Analyse et traitement des données (S4 Gestion) : ACP, AFC, classification.
  analysedonnees_cours: /analyse (des|de) donnees|traitement des donnees|analyse multidimensionnelle|analyse factorielle|composantes principales|data analys/,
  logicielr_cours: /logiciel r\b|langage r\b|rstudio|logiciels? statistiques?|\bspss\b|\bstata\b/,
  // Crédits bancaires et gestion des risques crédits (S6, Techniques de banque et assurance).
  creditbancaire_cours: /credits? bancaires?|risques? de credit|risques? bancaires?|gestion des risques bancaires|techniques bancaires|operations bancaires|culture bancaire|economie bancaire/,
  // Histoire de la pensée économique (S3) : reprend les chapitres « pensée économique »
  // d'introeco ; les épreuves d'économie générale et de culture économique en posent souvent.
  histpensee_cours: /pensee economique|doctrines economiques|courants (de pensee )?economiques|histoire des (faits et des )?(idees|doctrines|faits) economiques|economie generale|culture economique|analyse economique/,
  maths_cours: /analyse mathematique|algebre|^mathematiques$|mathematiques appliquees/,
  // Algèbre linéaire (S2 Économie, « Mathématiques 2 ») : épreuves d'algèbre des concours,
  // dont l'exercice de réduction de matrice de chaque sujet de maths du CNAEM ECT.
  algebre_cours: /algebre|calcul matriciel|espaces? vectoriels?|diagonalisation/,
  languessoft_cours: /anglais|communication professionnelle|langue et expression/,
  // MTU (S1) : dissertation, note de synthèse et culture générale demandent ses méthodes d'écrit.
  mtu_cours: /methodologie|note de synthese|dissertation|culture generale/,
  // Filière Économie internationale et logistique (S5) : les épreuves
  // d'économie internationale couvrent à la fois le versant monétaire et
  // institutionnel (introecoint) et les théories de l'échange (theoriescomint).
  introecoint_cours: /economie internationale|relations economiques internationales|organisations internationales|politique de change|economie monetaire internationale/,
  theoriescomint_cours: /commerce international|economie internationale|relations economiques internationales/,
  droitdouanier_cours: /douan|incoterms/,
  iaeconum_cours: /intelligence artificielle|economie numerique|big data|economie du savoir|transformation digitale|strategie digitale/,
  // Filière Économie internationale et logistique (S6).
  logistiqueint_cours: /logistique|supply chain|transport international|transport et logistique|incoterms|commerce international et douane/,
  marketingint_cours: /marketing international|management international|commerce international|marketing export|strategie d internationalisation/,
  rologistique_cours: /recherche operationnelle|gestion des stocks|programmation lineaire|aide a la decision|supply chain management|logistique et supply chain/,
  silogistique_cours: /systemes? d information|supply chain management|gestion des stocks|\berp\b|transformation digitale/,
  // Technologies algorithmiques et logistiques (S6) : logistique, recherche opérationnelle, ordonnancement.
  techalgo_cours: /logistique|supply chain|recherche operationnelle|ordonnancement|gestion de (la )?production/,
  entrepreneuriat_cours: /entrepreneuriat|entrepreneuriale|creation d entreprise|business plan|plan d affaires|gestion de projets?|management de projets?|evaluation de projets/,
  // Filière Économétrie appliquée (S5) : son « Économie internationale »
  // relève d'introecoint et theoriescomint, son économétrie d'econometrie.
  microapprof_cours: /microeconomie|economie industrielle|theorie des jeux|economie publique|equilibre general/,
  iaro_cours: /recherche operationnelle|programmation lineaire|aide a la decision|intelligence artificielle/,
  comptanat_cours: /comptabilite nationale|agregats macroeconomiques|tableau entrees sorties/,
  // Macroéconomie approfondie (S6, Économétrie appliquée) : croissance (Solow, croissance
  // endogène), IS-LM-BP, anticipations et crédibilité. « Macroéconomie » seul la lie aussi.
  macroapprof_cours: /macroeconomie|croissance economique|croissance et developpement|economie du developpement|theories? de la croissance|politique economique/,
  // Gestion du risque en banque et assurance (S5, Techniques de banque et assurance) :
  // risques de marché, de taux, de liquidité, opérationnel et risques de l'assureur.
  risquebancaire_cours: /gestion des risques|risques? bancaires?|\bassurances?\b|actuari|culture bancaire|economie bancaire|gestion de portefeuille|reglementation prudentielle/,
  infofinance_cours: /informatique appliquee a la finance|informatique financiere|tableur|\bexcel\b|modelisation financiere|\bvba\b/,
  // Informatique de gestion (S3 Économie, S4 Gestion) : bureautique, Excel, bases de données.
  informatiquegestion_cours: /informatique de gestion|^informatique$|bases? de donnees|\bsql\b|systemes? d.information|bureautique|tableur|\bexcel\b/,
  // Achats et approvisionnements internationaux (S5, Économie internationale et logistique) :
  // segmentation, sourcing, coût total, négociation, suivi des fournisseurs.
  achatsint_cours: /\bachats?\b|approvisionnements?|supply chain|gestion des stocks|logistique et commerce international|commerce international et logistique/,
  // Fintech et innovations financières (S6, Gestion financière et fiscale) : paiements numériques,
  // financement collaboratif, blockchain et crypto-actifs, régulation.
  fintech_cours: /fintech|blockchain|crypto|finance digitale|banque digitale|monetique|paiements? (electroniques?|mobiles?|numeriques?)|innovations? financieres?/,
  // Politiques économiques structurelles (S6, Économétrie appliquée ; aussi S5 « Politiques économiques
  // et territoires ») : croissance potentielle, politique industrielle, concurrence, emploi, réformes.
  politiquesstruct_cours: /politiques? (economiques? )?structurelles?|reformes? structurelles?|politique industrielle|politique de la concurrence|politiques? de l emploi|politiques? economiques?|politiques publiques|economie du developpement|developpement territorial|droit de la concurrence/,
  // Économie de l'environnement (S6, Économétrie appliquée ; « Économie et environnement » ailleurs).
  // Pas « environnement » seul : il désigne aussi l'environnement de l'entreprise ou juridique.
  ecoenvironnement_cours: /economie de l environnement|economie et environnement|environnement et developpement|developpement durable|economie verte|changement climatique|politiques? climatiques?|ressources naturelles|transition energetique|economie de l energie/,
  // Planification et Développement Régional (S5, filière Politiques économiques et territoires, rangée en Économétrie appliquée).
  devregional_cours: /economie territoriale|economie regionale|economie spatiale|developpement (territorial|regional|local)|amenagement du territoire|planification|regionalisation|gouvernance territoriale|collectivites territoriales/,
  // Statistiques Territoriales (S5, filière Politiques économiques et territoires, rangée en Économétrie appliquée).
  statterritoriales_cours: /statistiques? territoriales?|statistique spatiale|analyse spatiale|economie territoriale|economie regionale|demographie|inegalites? (regionales|territoriales|spatiales)/,
  // Finances Locales (S5, filière Politiques économiques et territoires, rangée en Économétrie appliquée) :
  // budget communal, ressources et fiscalité locale, analyse financière, emprunt des collectivités.
  finlocales_cours: /finances? locales?|fiscalite locale|finances des collectivites|collectivites (territoriales|locales)|budget (communal|local)|decentralisation/,
  // Management Public et Gouvernance Territoriale (S6, même filière) : nouvelle gestion publique, coopération
  // intercommunale, performance, contrôle de gestion public, participation, évaluation des politiques publiques.
  mgtpublic_cours: /management public|gestion publique|gouvernance (territoriale|publique|locale)|administration publique|politiques publiques|evaluation des politiques|service public|modernisation de l administration/,
  // Droit Bancaire (S5, filière Banque et assurance, rangée en Techniques de banque et assurance) : loi 103-12,
  // agrément et contrôle, compte, secret bancaire, protection de la clientèle, banques participatives, garantie des dépôts.
  droitbancaire_cours: /droit bancaire|legislation bancaire|reglementation bancaire|droit des operations bancaires|finance participative|banques? participatives?|finance islamique/,
  // Réglementation et Code des Assurances (S5, même filière) : loi 17-99, contrat d'assurance, dommages et
  // personnes, assurance automobile obligatoire, intermédiaires, ACAPS.
  droitassurances_cours: /droit des assurances|code des assurances|reglementation des assurances|legislation des assurances|\bassurances?\b/,
  // Analyse appliquée des données en finance et assurance (S6, même filière) : fréquence et coût des sinistres,
  // GLM, crédibilité, provisions, score de crédit, volatilité. Pas « statistique » seul : ce sont d'autres cours.
  donneesfinass_cours: /actuari|retraite et de l assurance|series chronologiques|econometrie financiere|scoring/,
};

// Masters de droit (niveau master_droit) : leurs épreuves mènent aussi aux
// cours de Droit (public/data/droit.json), par module en français ; un sujet
// en arabe (`langue: "ar"`) mène au même module en arabe (droitIdArabe). Les
// modules en renvoi vers un cours FSJES (droit commercial, droit des
// sociétés…) n'ont pas de page : leur version française passe par MOTIFS.
const MOTIFS_DROIT = {
  "introduction-etude-droit-s1": /introduction (a l etude )?du droit|culture juridique|sources du droit/,
  "sociologie-droit-s1": /sociologie (du droit|juridique)/,
  "theorie-generale-droit-constitutionnel-s1": /droit constitutionnel/,
  "introduction-science-politique-s1": /science politique|sciences politiques|communication politique/,
  "vie-politique-contemporaine-s1": /vie politique|systeme politique marocain|histoire politique|science politique|sciences politiques/,
  "introduction-economie-gestion-s1": /droit economique|droit de la concurrence|economie generale|culture economique|introduction a l economie/,
  "theorie-generale-obligations-s2": /obligations|contrats|droit civil|responsabilite civile/,
  "droit-commercial-fondamental-s2": /droit commercial|droit des affaires|fonds de commerce|commercant/,
  "droit-penal-general-s2": /droit penal|sciences criminelles|droit criminel/,
  "introduction-relations-internationales-s2": /relations internationales|geopolitique/,
  "organisation-administrative-s2": /organisation administrative|droit administratif|collectivites territoriales|gestion publique territoriale/,
  "droit-famille-s3": /droit de la famille|code de la famille|statut personnel|successions/,
  "successions-droits-patrimoniaux-s6": /successions?\b|heritage|liberalites|patrimoine familial/,
  "droit-social-s3": /droit social|droit du travail/,
  "responsabilite-civile-s3": /responsabilite civile|responsabilite delictuelle|accidents de la circulation|indemnisation/,
  "droit-environnement-s3": /droit de l environnement|protection de l environnement|droit environnemental|developpement durable/,
  "droit-transactions-electroniques-s2": /transactions electroniques|commerce electronique|signature electronique|droit du numerique|cybercriminalite|donnees personnelles/,
  "criminologie-s4": /criminologie|victimologie|sciences criminelles|politique criminelle|penologie/,
  "finances-publiques-s3": /finances publiques/,
  "action-administrative-s3": /action administrative|service public|marches publics/,
  "droit-societes-s4": /droit des societes|entreprises en difficulte|difficultes de l entreprise/,
  "organisation-judiciaire-s4": /organisation judiciaire|procedure civile|modes alternatifs|arbitrage|mediation|contentieux judiciaire/,
  "droit-foncier-s4": /droit foncier|immatriculation fonciere|droits reels|droit immobilier|urbanisme/,
  "contentieux-administratif-s4": /contentieux administratif|justice administrative/,
  "droits-homme-libertes-publiques-s4": /droits de l homme|libertes publiques/,
  "droit-international-public-s3": /droit international public/,
  "histoire-idees-politiques-s4": /idees politiques|pensee politique/,
  "histoire-faits-institutions-sociales-s1": /histoire des institutions|faits sociaux|institutions sociales|histoire du maroc|institutions politiques marocaines/,
  "droit-international-prive-s5": /droit international prive|conflits? de lois|conflits? de juridictions|nationalite marocaine|condition des etrangers|exequatur/,
  "procedure-civile-s5": /procedure civile|contentieux judiciaire|voies d execution|recouvrement des creances/,
  "procedure-penale-s6": /procedure penale|procedures? judiciaires? penales?|enquete penale|garde a vue|detention preventive/,
  "contrats-speciaux-s6": /contrats speciaux|contrats nommes|contrat de vente|vente immobiliere|baux|bail|cautionnement|mandat civil/,
  "droit-concurrence-consommation-s5": /droit de la concurrence|droit de la consommation|protection du consommateur|pratiques anticoncurrentielles|concentrations? economiques?/,
  "droit-propriete-intellectuelle-s6": /propriete intellectuelle|propriete industrielle|droits? d.auteur|brevets?|contrefacon|droit des marques/,
  "marches-publics-s5": /marches publics|commande publique/,
  "comptabilite-publique-s6": /comptabilite publique|comptables? publics?|execution (du budget|budgetaire)|juridictions financieres|cour des comptes|depenses? publiques?/,
  "gestion-biens-publics-s6": /biens publics|domanialite|domaine (public|prive)|domanial|patrimoine (public|de l.etat)|expropriation/,
  "audit-controle-finances-publiques-s6": /(audit|controle) (public|interne|externe|des finances publiques|de gestion publi\w*|budgetaire)|controle superieur des finances|inspection generale des finances|audit (et|ou) controle|controle et audit|evaluation des politiques publiques/,
  "gouvernance-services-publics-s5": /gouvernance (des services publics|publique|administrative)|bonne gouvernance|management public|modernisation de l.administration|services? publics?/,
  "droit-urbanisme-environnement-s5": /urbanisme|amenagement (urbain|du territoire)|planification urbaine|permis de construire|lotissements?|droit de l.environnement/,
  "modes-alternatifs-reglement-conflits-s6": /modes alternatifs|reglement (amiable|alternatif)|arbitrage|mediation/,
  "droit-preuve-authentification-s5": /droit de la preuve|preuve (litterale|par ecrit|electronique|civile)|modes? de preuve|acte authentique|authentification des actes|notariat|droit notarial|adoul/,
  "deontologie-professions-juridiques-s6": /deontologie|ethique (judiciaire|professionnelle)|professions? (juridiques?|judiciaires?)|profession d.avocat/,
};
// Modules qui n'existent qu'en arabe.
const MOTIFS_DROIT_AR = {
  "droit-procedures-ar-s4": /procedure civile|procedure penale|procedures judiciaires|voies d execution/,
  "droit-bancaire-ar-s6": /droit bancaire|legislation bancaire|reglementation bancaire|operations bancaires|finance participative|banques? participatives?/,
  "droit-assurances-ar-s5": /droit des assurances|code des assurances|droit de l.assurance|contrat d.assurance|legislation des assurances/,
  "finances-locales-ar-s5": /finances? locales?|fiscalite locale|finances des collectivites|collectivites (territoriales|locales)|budget (communal|local)/,
  "gouvernance-territoriale-ar-s5": /gouvernance (territoriale|locale)|regionalisation|decentralisation|deconcentration|collectivites territoriales|organisation territoriale/,
  "conflits-travail-ar-s6": /conflits? (du|de|collectifs? (du|de)) travail|contentieux social|inspection du travail|droit de greve|negociation collective/,
  "droit-organisations-internationales-ar-s5": /organisations? internationales?/,
  "droit-entreprises-difficulte-ar-s5": /entreprises? en difficulte|difficultes (de l |des )entreprises?|redressement judiciaire|procedures collectives/,
  "droit-penal-affaires-ar-s6": /droit penal (des affaires|economique|financier|des societes)|criminalite (economique|financiere|en col blanc)|blanchiment/,
  "droit-diplomatique-consulaire-ar-s5": /droit (diplomatique|consulaire)|relations (diplomatiques|consulaires)|immunites? diplomatiques?|consulaire/,
  "accidents-travail-maladies-professionnelles-ar-s6": /accidents? du travail|maladies? professionnelles?|risques? professionnels?/,
  "justice-constitutionnelle-ar-s6": /(justice|contentieux|juridiction|controle|cour|conseil) constitutionnel(le)?|controle de (la )?constitutionnalite|exception d.inconstitutionnalite/,
  "droit-parlementaire-ar-s5": /droit parlementaire|parlements?\b|(institution|travail|controle|procedure) parlementaire|procedure legislative|motion de censure/,
  "protection-sociale-ar-s5": /protection sociale|securite sociale|couverture (medicale|sociale)|assurance maladie|regimes? de retraite|prevoyance sociale/,
  "droit-fiscal-ar-s5": /droit fiscal|fiscalite(?! locale)|legislation fiscale|contentieux fiscal|procedures? fiscales?/,
  "theories-relations-internationales-ar-s5": /theories? des relations internationales|relations internationales/,
};

// Sujets du CNAEM et cours de la prépa (public/data/prepa.json) : liés entre eux seulement.
// Les cours de prépa sont séparés des cours de la Licence (décision du 2026-11-21, lib/prepa.js) :
// une fiche CNAEM ne mène pas à un cours FSJES, et un cours FSJES ne liste pas de sujet du CNAEM.
// Clé = id du cours de prépa ; le sujet doit être de la même option (ECT ou ECS).
const MOTIFS_PREPA = {
  "analyse-ect": /analyse mathematique|^mathematiques$|integrales?|series numeriques/,
  "probabilites-ect": /probabilites?|statistiques?/,
  "algebre-ect": /algebre( lineaire)?|matrices|chaines? de markov/,
  "algebre-ecs": /algebre( lineaire)?|matrices|chaines? de markov/,
  "gestion-ect":
    /management|gestion des ressources humaines|comptabilite (generale|analytique)|analyse financiere|controle de gestion|choix d investissement|marketing/,
  "economie-ect":
    /economie (generale|du maroc|internationale)|macroeconomie|commerce international|politique de change/,
  "informatique-gestion-ect": /informatique de gestion|^informatique$|bases? de donnees|sql|algorithmique/,
};

const normaliser = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

let index = null;

function construireIndex() {
  let liste = [];
  try {
    liste = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public", "data", "concours.json"), "utf8"));
  } catch {
    return {};
  }
  // Même filtre que getPublicConcours (isConcoursPublic, lib/store.js) : un
  // brouillon n'est lié nulle part.
  const publics = liste.filter((c) => c?.statut !== "brouillon");
  const out = {};
  const lignes = (motif, sujets) => sujets.filter((c) => (Array.isArray(c.modules) ? c.modules : []).some((m) => motif.test(normaliser(m))));
  const prepas = lireJson("prepa.json").filter(isPrepaPublie);
  const entrees = [
    ...Object.entries(MOTIFS).map(([coursId, motif]) => [coursId, lignes(motif, publics.filter((c) => !isCnaem(c)))]),
    ...Object.entries(MOTIFS_PREPA)
      .map(([coursId, motif]) => [coursId, motif, prepas.find((p) => p.id === coursId)])
      .filter(([, , p]) => p)
      .map(([coursId, motif, p]) => [coursId, lignes(motif, publics.filter((c) => isCnaem(c) && optionCnaem(c).court === prepaOption(p.option).court))]),
  ];
  for (const [coursId, sujets] of entrees) {
    out[coursId] = sujets
      // Plus récent d'abord ; les sujets non datés (« SD ») à la fin.
      .sort((a, b) => (Number(b.annee) || 0) - (Number(a.annee) || 0) || a.id.localeCompare(b.id))
      .map((c) => ({
        id: c.id,
        annee: c.annee,
        titre: c.master_reel || c.filiere || c.etablissement,
        etablissement: c.etablissement,
        ville: c.ville,
        categorie: c.categorie,
      }));
  }
  return out;
}

// Tous les sujets publiés qui ont une épreuve dans ce module de cours.
export function concoursDuModule(coursId) {
  if (!index) index = construireIndex();
  return index[coursId] || [];
}

// Une sélection différente par chapitre, pour que chaque sujet du module soit
// lié depuis au moins une page de chapitre et pas seulement les plus récents.
export function concoursDuChapitre(coursId, indexChapitre, n = 4) {
  const tous = concoursDuModule(coursId);
  if (tous.length <= n) return tous;
  const debut = (indexChapitre * n) % tous.length;
  return Array.from({ length: n }, (_, k) => tous[(debut + k) % tous.length]);
}

// Sens inverse : sur la fiche d'un concours, les modules de cours qui couvrent
// ses épreuves.
//
// Pourquoi : Search Console (9 octobre 2026) montrait 208 pages de cours sur
// 515 « détectées, actuellement non indexées », et 7 modules indexés sur 28.
// Les pages concours sont les plus indexées du site (89) et Google les
// réexplore souvent, mais aucune ne liait un module de cours : les liens
// n'allaient que des cours vers les concours.
//
// Même lecture sur le checkout que construireIndex, pour la même raison : sans
// elle, chacune des ~300 fiches prérendues retéléchargerait cours.json (2,9 Mo).
let modules = null;
let modulesDroit = null;

function lireJson(fichier) {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "public", "data", fichier), "utf8"));
  } catch {
    return [];
  }
}

function lireModules() {
  return new Map(
    lireJson("cours.json")
      .filter((c) => c?.available)
      .map((c) => [c.id, { id: c.id, module: c.module, semestre: c.semestre, href: `/cours/${c.id}`, espace: "Cours Licence FSJES" }])
  );
}

// Un module de Droit n'a de page que publié et découpé en chapitres
// (isDroitPublie, lib/droit.js), et seulement quand l'espace est ouvert.
function lireModulesDroit() {
  if (!droitOuvert()) return new Map();
  return new Map(
    lireJson("droit.json")
      .filter((c) => c?.available && !c.renvoi && /^# CHAPITRE \d+/m.test(c.content || ""))
      .map((c) => [c.id, { id: c.id, module: c.module, semestre: c.semestre, href: droitModuleHref(c), espace: "Cours de Droit", langue: c.langue }])
  );
}

// Cours de prépa publiés, dans l'option dont l'onglet est ouvert (lib/prepa.js).
let modulesPrepa = null;
function lireModulesPrepa() {
  return new Map(
    lireJson("prepa.json")
      .filter((c) => isPrepaPublie(c) && prepaOptionOuverte(c.option))
      .map((c) => [c.id, { id: c.id, module: c.module, href: prepaModuleHref(c), espace: `Cours ${prepaOption(c.option).long}`, option: c.option }])
  );
}

export function modulesDuConcours(concours, n = 6) {
  if (!modules) modules = lireModules();
  const epreuves = (Array.isArray(concours?.modules) ? concours.modules : []).map(normaliser);
  const out = [];
  const ajouter = (m) => m && !out.includes(m) && out.push(m);
  // Sujet du CNAEM : seulement les cours de prépa de son option, jamais un cours de la Licence.
  if (isCnaem(concours)) {
    if (!modulesPrepa) modulesPrepa = lireModulesPrepa();
    const option = optionCnaem(concours).court;
    for (const epreuve of epreuves) {
      for (const [id, motif] of Object.entries(MOTIFS_PREPA)) {
        const m = modulesPrepa.get(id);
        if (m && prepaOption(m.option).court === option && motif.test(epreuve)) ajouter(m);
      }
    }
    return out.slice(0, n);
  }
  // Master de droit : les cours de Droit d'abord, dans la langue du sujet.
  if (isMasterDroit(concours)) {
    if (!modulesDroit) modulesDroit = lireModulesDroit();
    const arabe = concours.langue === "ar";
    for (const epreuve of epreuves) {
      for (const [id, motif] of Object.entries(MOTIFS_DROIT)) if (motif.test(epreuve)) ajouter(modulesDroit.get(arabe ? droitIdArabe(id) : id));
      if (arabe) for (const [id, motif] of Object.entries(MOTIFS_DROIT_AR)) if (motif.test(epreuve)) ajouter(modulesDroit.get(id));
    }
  }
  // Dans l'ordre des épreuves du sujet : la première matière du concours
  // donne le premier module proposé.
  for (const epreuve of epreuves) {
    for (const [coursId, motif] of Object.entries(MOTIFS)) {
      if (motif.test(epreuve)) ajouter(modules.get(coursId));
    }
  }
  return out.slice(0, n);
}
