// Compléments rédigés des cours de Droit, chapitre par chapitre (numéro du
// "# CHAPITRE N" dans public/data/droit.json) : même format que
// lib/fsjesContenu (titre, description, resume, exercices, qcm). Le cours et
// le premier exercice viennent du Markdown du module ; un résumé peut aussi
// s'écrire dans le Markdown (« ## ⚡ RÉSUMÉ », voir lib/fsjesChapitres.js).
//
// Ajouter un fichier : `import obligations from "./droit-des-obligations-s2.js";`
// puis `"droit-des-obligations-s2": obligations` dans SUPPLEMENTS (clé = id du
// module dans droit.json). `titre` fixe l'URL du chapitre : ne pas le changer
// sur un chapitre publié. Un titre en arabe donne l'adresse chapitre-N.

import theorieGeneraleDroitConstitutionnel from "./theorie-generale-droit-constitutionnel-s1.js";
import introductionSciencePolitique from "./introduction-science-politique-s1.js";
import introductionEtudeDroitMusulman from "./introduction-etude-droit-musulman-s1.js";
import sociologieDroit from "./sociologie-droit-s1.js";
import introductionEtudeDroitAr from "./introduction-etude-droit-ar-s1.js";
import introductionEtudeChariaAr from "./introduction-etude-charia-ar-s1.js";
import theorieGeneraleDroitConstitutionnelAr from "./theorie-generale-droit-constitutionnel-ar-s1.js";
import introductionSciencePolitiqueAr from "./introduction-science-politique-ar-s1.js";
import sociologieJuridiqueAr from "./sociologie-juridique-ar-s1.js";
import theorieGeneraleObligationsS2 from "./theorie-generale-obligations-s2.js";
import droitPenalGeneralS2 from "./droit-penal-general-s2.js";
import introductionRelationsInternationalesS2 from "./introduction-relations-internationales-s2.js";
import organisationAdministrativeS2 from "./organisation-administrative-s2.js";
import grandsSystemesConstitutionnelsS2 from "./grands-systemes-constitutionnels-s2.js";
import droitFamilleS3 from "./droit-famille-s3.js";
import droitSocialS3 from "./droit-social-s3.js";
import financesPubliquesS3 from "./finances-publiques-s3.js";
import actionAdministrativeS3 from "./action-administrative-s3.js";
import droitPenalSpecialS3 from "./droit-penal-special-s3.js";
import droitInternationalPublicS3 from "./droit-international-public-s3.js";
import organisationJudiciaireS4 from "./organisation-judiciaire-s4.js";
import droitFoncierS4 from "./droit-foncier-s4.js";
import contentieuxAdministratifS4 from "./contentieux-administratif-s4.js";
import droitsHommeLibertesPubliquesS4 from "./droits-homme-libertes-publiques-s4.js";
import histoireIdeesPolitiquesS4 from "./histoire-idees-politiques-s4.js";
import theorieGeneraleObligationsContratsArS2 from "./theorie-generale-obligations-contrats-ar-s2.js";
import droitCommercialFondamentalArS2 from "./droit-commercial-fondamental-ar-s2.js";
import droitPenalGeneralArS2 from "./droit-penal-general-ar-s2.js";
import introductionRelationsInternationalesArS2 from "./introduction-relations-internationales-ar-s2.js";
import introductionDroitAdministratifOrganisationAdministrativeArS2 from "./introduction-droit-administratif-organisation-administrative-ar-s2.js";
import grandsSystemesConstitutionnelsArS2 from "./grands-systemes-constitutionnels-ar-s2.js";
import introductionEconomieGestionArS1 from "./introduction-economie-gestion-ar-s1.js";
import introductionEconomieGestionS1 from "./introduction-economie-gestion-s1.js";
import droitFamilleArS3 from "./droit-famille-ar-s3.js";
import droitSocialArS3 from "./droit-social-ar-s3.js";
import droitPenalSpecialArS3 from "./droit-penal-special-ar-s3.js";
import financesPubliquesArS3 from "./finances-publiques-ar-s3.js";
import actionAdministrativeArS3 from "./action-administrative-ar-s3.js";
import droitInternationalPublicArS3 from "./droit-international-public-ar-s3.js";
import organisationJudiciaireArS4 from "./organisation-judiciaire-ar-s4.js";
import contentieuxAdministratifArS4 from "./contentieux-administratif-ar-s4.js";
import droitsHommeLibertesPubliquesArS4 from "./droits-homme-libertes-publiques-ar-s4.js";
import droitSocietesArS4 from "./droit-societes-ar-s4.js";
import droitFoncierArS4 from "./droit-foncier-ar-s4.js";
import histoirePenseePolitiqueArS4 from "./histoire-pensee-politique-ar-s4.js";
import droitProceduresArS4 from "./droit-procedures-ar-s4.js";
import criminologieArS4 from "./criminologie-ar-s4.js";
import viePolitiqueContemporaineS1 from "./vie-politique-contemporaine-s1.js";
import droitEnvironnementS3 from "./droit-environnement-s3.js";
import responsabiliteCivileS3 from "./responsabilite-civile-s3.js";
import criminologieS4 from "./criminologie-s4.js";
import droitTransactionsElectroniquesS2 from "./droit-transactions-electroniques-s2.js";
import histoireFaitsInstitutionsSocialesS1 from "./histoire-faits-institutions-sociales-s1.js";
import droitInternationalPriveS5 from "./droit-international-prive-s5.js";
import modesAlternatifsReglementConflitsS6 from "./modes-alternatifs-reglement-conflits-s6.js";
import marchesPublicsS5 from "./marches-publics-s5.js";
import droitProprieteIntellectuelleS6 from "./droit-propriete-intellectuelle-s6.js";
import droitConcurrenceConsommationS5 from "./droit-concurrence-consommation-s5.js";
import contratsSpeciauxS6 from "./contrats-speciaux-s6.js";
import contratsSpeciauxArS6 from "./contrats-speciaux-ar-s6.js";
import droitConcurrenceConsommationArS5 from "./droit-concurrence-consommation-ar-s5.js";
import droitProprieteIntellectuelleArS6 from "./droit-propriete-intellectuelle-ar-s6.js";
import droitInternationalPriveArS5 from "./droit-international-prive-ar-s5.js";
import modesAlternatifsReglementConflitsArS6 from "./modes-alternatifs-reglement-conflits-ar-s6.js";
import marchesPublicsArS5 from "./marches-publics-ar-s5.js";
import droitEnvironnementArS3 from "./droit-environnement-ar-s3.js";
import droitTransactionsElectroniquesArS2 from "./droit-transactions-electroniques-ar-s2.js";
import droitBancaireArS6 from "./droit-bancaire-ar-s6.js";
import droitAssurancesArS5 from "./droit-assurances-ar-s5.js";
import financesLocalesArS5 from "./finances-locales-ar-s5.js";
import gouvernanceTerritorialeArS5 from "./gouvernance-territoriale-ar-s5.js";
import successionsDroitsPatrimoniaux from "./successions-droits-patrimoniaux-s6.js";
import successionsDroitsPatrimoniauxAr from "./successions-droits-patrimoniaux-ar-s6.js";
import procedureCivile from "./procedure-civile-s5.js";
import procedurePenale from "./procedure-penale-s6.js";
import procedurePenaleAr from "./procedure-penale-ar-s6.js";
import procedureCivileAr from "./procedure-civile-ar-s5.js";
import droitPreuve from "./droit-preuve-authentification-s5.js";
import conflitsTravailAr from "./conflits-travail-ar-s6.js";
import organisationsInternationalesAr from "./droit-organisations-internationales-ar-s5.js";
import droitDifficultesAr from "./droit-entreprises-difficulte-ar-s5.js";
import droitPenalAffairesAr from "./droit-penal-affaires-ar-s6.js";
import deontologieJudiciaire from "./deontologie-professions-juridiques-s6.js";
import deontologieAr from "./deontologie-professions-juridiques-ar-s6.js";
import diplomatiqueConsulaireAr from "./droit-diplomatique-consulaire-ar-s5.js";
import accidentsTravailAr from "./accidents-travail-maladies-professionnelles-ar-s6.js";
import justiceConstitutionnelleAr from "./justice-constitutionnelle-ar-s6.js";
import comptabilitePublique from "./comptabilite-publique-s6.js";
import droitParlementaireAr from "./droit-parlementaire-ar-s5.js";
import comptabilitePubliqueAr from "./comptabilite-publique-ar-s6.js";
import protectionSocialeAr from "./protection-sociale-ar-s5.js";
import urbanismeEnvironnement from "./droit-urbanisme-environnement-s5.js";
import urbanismeEnvironnementAr from "./droit-urbanisme-environnement-ar-s5.js";
import droitFiscalAr from "./droit-fiscal-ar-s5.js";
import theoriesRelationsInternationalesAr from "./theories-relations-internationales-ar-s5.js";
import gouvernanceServicesPublics from "./gouvernance-services-publics-s5.js";
import gouvernanceServicesPublicsAr from "./gouvernance-services-publics-ar-s5.js";
import gestionBiensPublics from "./gestion-biens-publics-s6.js";
import gestionBiensPublicsAr from "./gestion-biens-publics-ar-s6.js";
import auditFinancesPubliques from "./audit-controle-finances-publiques-s6.js";
import auditFinancesPubliquesAr from "./audit-controle-finances-publiques-ar-s6.js";

const SUPPLEMENTS = {
  "droit-international-prive-s5": droitInternationalPriveS5,
  "modes-alternatifs-reglement-conflits-s6": modesAlternatifsReglementConflitsS6,
  "marches-publics-s5": marchesPublicsS5,
  "droit-propriete-intellectuelle-s6": droitProprieteIntellectuelleS6,
  "droit-concurrence-consommation-s5": droitConcurrenceConsommationS5,
  "contrats-speciaux-s6": contratsSpeciauxS6,
  "contrats-speciaux-ar-s6": contratsSpeciauxArS6,
  "droit-concurrence-consommation-ar-s5": droitConcurrenceConsommationArS5,
  "droit-propriete-intellectuelle-ar-s6": droitProprieteIntellectuelleArS6,
  "droit-international-prive-ar-s5": droitInternationalPriveArS5,
  "modes-alternatifs-reglement-conflits-ar-s6": modesAlternatifsReglementConflitsArS6,
  "marches-publics-ar-s5": marchesPublicsArS5,
  "droit-environnement-ar-s3": droitEnvironnementArS3,
  "droit-transactions-electroniques-ar-s2": droitTransactionsElectroniquesArS2,
  "droit-bancaire-ar-s6": droitBancaireArS6,
  "droit-assurances-ar-s5": droitAssurancesArS5,
  "finances-locales-ar-s5": financesLocalesArS5,
  "gouvernance-territoriale-ar-s5": gouvernanceTerritorialeArS5,
  "histoire-faits-institutions-sociales-s1": histoireFaitsInstitutionsSocialesS1,
  "criminologie-s4": criminologieS4,
  "droit-transactions-electroniques-s2": droitTransactionsElectroniquesS2,
  "criminologie-ar-s4": criminologieArS4,
  "vie-politique-contemporaine-s1": viePolitiqueContemporaineS1,
  "droit-environnement-s3": droitEnvironnementS3,
  "responsabilite-civile-s3": responsabiliteCivileS3,
  "droit-procedures-ar-s4": droitProceduresArS4,
  "histoire-pensee-politique-ar-s4": histoirePenseePolitiqueArS4,
  "droit-foncier-ar-s4": droitFoncierArS4,
  "droit-societes-ar-s4": droitSocietesArS4,
  "droits-homme-libertes-publiques-ar-s4": droitsHommeLibertesPubliquesArS4,
  "contentieux-administratif-ar-s4": contentieuxAdministratifArS4,
  "organisation-judiciaire-ar-s4": organisationJudiciaireArS4,
  "droit-international-public-ar-s3": droitInternationalPublicArS3,
  "action-administrative-ar-s3": actionAdministrativeArS3,
  "finances-publiques-ar-s3": financesPubliquesArS3,
  "droit-penal-special-ar-s3": droitPenalSpecialArS3,
  "droit-social-ar-s3": droitSocialArS3,
  "droit-famille-ar-s3": droitFamilleArS3,
  "introduction-economie-gestion-ar-s1": introductionEconomieGestionArS1,
  "introduction-economie-gestion-s1": introductionEconomieGestionS1,
  "grands-systemes-constitutionnels-ar-s2": grandsSystemesConstitutionnelsArS2,
  "introduction-droit-administratif-organisation-administrative-ar-s2": introductionDroitAdministratifOrganisationAdministrativeArS2,
  "introduction-relations-internationales-ar-s2": introductionRelationsInternationalesArS2,
  "droit-penal-general-ar-s2": droitPenalGeneralArS2,
  "droit-commercial-fondamental-ar-s2": droitCommercialFondamentalArS2,
  "theorie-generale-obligations-contrats-ar-s2": theorieGeneraleObligationsContratsArS2,
  "histoire-idees-politiques-s4": histoireIdeesPolitiquesS4,
  "droits-homme-libertes-publiques-s4": droitsHommeLibertesPubliquesS4,
  "contentieux-administratif-s4": contentieuxAdministratifS4,
  "droit-foncier-s4": droitFoncierS4,
  "organisation-judiciaire-s4": organisationJudiciaireS4,
  "droit-international-public-s3": droitInternationalPublicS3,
  "droit-penal-special-s3": droitPenalSpecialS3,
  "action-administrative-s3": actionAdministrativeS3,
  "finances-publiques-s3": financesPubliquesS3,
  "droit-social-s3": droitSocialS3,
  "droit-famille-s3": droitFamilleS3,
  "grands-systemes-constitutionnels-s2": grandsSystemesConstitutionnelsS2,
  "organisation-administrative-s2": organisationAdministrativeS2,
  "introduction-relations-internationales-s2": introductionRelationsInternationalesS2,
  "droit-penal-general-s2": droitPenalGeneralS2,
  "theorie-generale-obligations-s2": theorieGeneraleObligationsS2,
  "sociologie-juridique-ar-s1": sociologieJuridiqueAr,
  "introduction-science-politique-ar-s1": introductionSciencePolitiqueAr,
  "theorie-generale-droit-constitutionnel-ar-s1": theorieGeneraleDroitConstitutionnelAr,
  "introduction-etude-charia-ar-s1": introductionEtudeChariaAr,
  "introduction-etude-droit-ar-s1": introductionEtudeDroitAr,
  "sociologie-droit-s1": sociologieDroit,
  "introduction-etude-droit-musulman-s1": introductionEtudeDroitMusulman,
  "introduction-science-politique-s1": introductionSciencePolitique,
  "theorie-generale-droit-constitutionnel-s1": theorieGeneraleDroitConstitutionnel,
  "successions-droits-patrimoniaux-s6": successionsDroitsPatrimoniaux,
  "successions-droits-patrimoniaux-ar-s6": successionsDroitsPatrimoniauxAr,
  "procedure-civile-s5": procedureCivile,
  "procedure-penale-s6": procedurePenale,
  "procedure-penale-ar-s6": procedurePenaleAr,
  "procedure-civile-ar-s5": procedureCivileAr,
  "droit-preuve-authentification-s5": droitPreuve,
  "conflits-travail-ar-s6": conflitsTravailAr,
  "droit-organisations-internationales-ar-s5": organisationsInternationalesAr,
  "droit-entreprises-difficulte-ar-s5": droitDifficultesAr,
  "droit-penal-affaires-ar-s6": droitPenalAffairesAr,
  "deontologie-professions-juridiques-s6": deontologieJudiciaire,
  "deontologie-professions-juridiques-ar-s6": deontologieAr,
  "droit-diplomatique-consulaire-ar-s5": diplomatiqueConsulaireAr,
  "accidents-travail-maladies-professionnelles-ar-s6": accidentsTravailAr,
  "justice-constitutionnelle-ar-s6": justiceConstitutionnelleAr,
  "comptabilite-publique-s6": comptabilitePublique,
  "droit-parlementaire-ar-s5": droitParlementaireAr,
  "comptabilite-publique-ar-s6": comptabilitePubliqueAr,
  "protection-sociale-ar-s5": protectionSocialeAr,
  "droit-urbanisme-environnement-s5": urbanismeEnvironnement,
  "droit-urbanisme-environnement-ar-s5": urbanismeEnvironnementAr,
  "droit-fiscal-ar-s5": droitFiscalAr,
  "theories-relations-internationales-ar-s5": theoriesRelationsInternationalesAr,
  "gouvernance-services-publics-s5": gouvernanceServicesPublics,
  "gouvernance-services-publics-ar-s5": gouvernanceServicesPublicsAr,
  "gestion-biens-publics-s6": gestionBiensPublics,
  "gestion-biens-publics-ar-s6": gestionBiensPublicsAr,
  "audit-controle-finances-publiques-s6": auditFinancesPubliques,
  "audit-controle-finances-publiques-ar-s6": auditFinancesPubliquesAr,
};

export function droitSupplement(id) {
  return SUPPLEMENTS[id] || null;
}
