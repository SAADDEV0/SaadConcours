# Concours qui restent à ajouter

Liste des sujets de **master** trouvés en ligne et absents de `public/data/concours.json`.
Recherche faite le 2026-12-04 (fsjesmaster.com : flux complet ; wadifa-info.com : catalogue
« accès master-doctorat » ; economie-gestion.com). C'est la **réserve de la commande « ajoute N concours »**
(recette C1 de `BANQUE_PROMPTS.md`) : on pioche ici, du haut vers le bas, avant toute nouvelle recherche.

Règles de tenue :
- Une ligne = un sujet : `session · master · faculté · format · source`. « 2018-2019 » = champ `annee` 2018.
- Après publication d'un sujet, cocher la ligne et la **déplacer** dans « Déjà ajoutés » avec son `id`.
- Sujet écarté au moment de l'ajout (illisible, incomplet, doublon révélé par le texte) : le déplacer
  dans « Écartés » avec la raison, pour ne pas le revoir.
- Doublons : contrôlés le 2026-12-04 sur ville + année + intitulé seulement (les 3/4 des fiches n'ont pas
  d'URL source et la comparaison d'images ne marche pas contre nos scans nettoyés). Le contrôle texte de C1
  (étape 3 d) reste obligatoire au moment de l'ajout.
- **fsjesmaster.com bloqué** : beaucoup de ces lignes existent aussi sur wadifa-info.com (réf. 5850 à 6125,
  ajoutées depuis le 4 décembre) ; y chercher la même faculté et la même année avant de passer la ligne.
- Nouvelle recherche (« cherche d'autres concours ») : ajouter les trouvailles ici, dans la bonne section.

**Reste : 123 sujets** (26 de 2018 à 2024, 59 de 2014 à 2017, 27 avant 2014, 11 sans année)
+ 4 pages à rouvrir + 27 PDF economie-gestion à vérifier.

---

## ✅ Déjà ajoutés depuis la liste

- [x] 2022-2023 · Management de la Propriété Intellectuelle, Innovation et Transfert Technologique (MPIITT) · FEG Béni Mellal · 3 pages · https://www.wadifa-info.com/fr/modele-concours/2932/modele-de-concours-d-acces-au-master-management-de-la-propriete-intellectuelle-innovatio → `2022_BeniMellal_FEG_MPIITT` (2026-12-16)
- [x] 2022-2023 · Master spécialisé 2eR2c · FEG Béni Mellal · 3 pages · https://www.wadifa-info.com/fr/modele-concours/2933/modele-de-concours-d-acces-au-master-master-specialise-2er2c-faculte-d-economie-et-de-ge → `2022_BeniMellal_FEG_2eR2c` (2026-12-16)
- [x] 2021-2022 · Finance, Fiscalité & Comptabilité (FFC) · FSJES Tanger · 4 pages · https://www.wadifa-info.com/fr/modele-concours/2914/modele-de-concours-d-acces-au-master-finance-fiscalite-comptabilite-ffc-fsjes-tanger-uni → `2021_Tanger_FSJES_Tanger_FFC` (2026-12-16)
- [x] 2014-2015 · Management Logistique · FSJES Casablanca · 1 page · https://www.wadifa-info.com/fr/modele-concours/4633/modele-du-test-ecrit-d-inscription-au-master-management-logistique-fsjes-universite-hassan → `2014_Casablanca_FSJES_AinChock_ManagementLogistique` (2026-12-16)
- [x] 2014-2015 · Stratégie & Management des Ressources Humaines · FSJES Marrakech · 1 page · https://www.wadifa-info.com/fr/modele-concours/4628/modele-du-test-ecrit-d-acces-au-master-strategie-management-des-ressources-humaines-fsjes → `2014_Marrakech_FSJES_SMRH` (2026-12-16)
- [x] 2024-2025 · Sciences de Gestion (MSDG) · FSJES Agdal (Rabat) · 8 scans · https://www.fsjesmaster.com/2024/09/master-msdg-2024-fsjes-agdal.html → `2024_Rabat_FSJESAgdal_MSDG` (2026-12-17)
- [x] 2024-2025 · Finance Banque et Assurance (FBA) · FSJES Meknès · 2 scans · https://www.fsjesmaster.com/2024/09/master-finance-banque-assurance-2024-fsjes-meknes.html → `2024_Meknes_FSJES_Meknes_FBA` (2026-12-17)
- [x] 2022-2023 · Sciences Économiques · FSJES Agdal (Rabat) · 1 scan · https://www.fsjesmaster.com/2022/10/exemple-master-sciences-.html → `2022_Rabat_FSJESAgdal_SciencesEconomiques` (2026-12-17)
- [x] 2022-2023 · Comptabilité Contrôle Audit (CCA) · FSJES El Jadida · 1 scan · https://www.fsjesmaster.com/2023/08/cca-fsjes-eljadida-2022.html → `2022_ElJadida_FSJES_ElJadida_CCA` (2026-12-17)
- [x] 2022-2023 · Economie de l'énergie et de la Finance · FSJES Marrakech · 1 scan · https://www.fsjesmaster.com/2023/09/master-economie-de-lenergie-et-de-la-finance-2022-fsjes-marrakech.html → `2022_Marrakech_FSJES_EEF` (2026-12-17)
- [x] 2021-2022 · Finance Islamique · FSJES Agdal (Rabat) · texte (QCM) · https://www.fsjesmaster.com/2021/10/concours-master-finance-islamique-2021-fsjes-agdal.html → `2021_Rabat_FSJESAgdal_FinanceIslamique` (2026-12-18)
- [x] 2021-2022 · Sciences de Gestion · FSJES Agdal (Rabat) · 25 captures · https://www.fsjesmaster.com/2021/10/cocnours-sciences-de-gestion-2021-fsjes-agdal.html → `2021_Rabat_FSJESAgdal_MSDG` (2026-12-18)
- [x] 2020-2021 · Economie Finance et Développement (EFD) · FSJES Oujda · 1 scan · https://www.wadifa-info.com/fr/modele-concours/5970/modele-de-concours-d-acces-au-master-economie-finance-et-developpement-efd-fsjes-oujda-uni → `2020_Oujda_FSJES_Oujda_EFD` (2026-12-21)
- [x] 2019-2020 · Economie Finance et Développement (EFD) · FSJES Oujda · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6058/modele-de-concours-d-acces-au-master-economie-finance-et-developpement-efd-fsjes-oujda-uni → `2019_Oujda_FSJES_Oujda_EFD` (2026-12-21)
- [x] 2019-2020 · Economie Finance Et Emergence Economique · FSJES Oujda · 1 scan · https://www.wadifa-info.com/fr/modele-concours/5968/modele-de-concours-d-acces-au-master-economie-finance-et-emergence-economique-efee-fsjes-o → `2019_Oujda_FSJES_Oujda_EFEE` (2026-12-21)
- [x] 2019-2020 · Banque Assurance (BA) · FSJES Kénitra · 1 scan · https://www.wadifa-info.com/fr/modele-concours/5915/modele-de-concours-d-acces-au-master-banque-assurance-ba-fsjes-kenitra-universite-ibn-tofa → `2019_Kenitra_FSJES_BA` (2026-12-21)
- [x] 2019-2020 · Management Finance d'Entreprise · FSJES Settat · 7 scans · https://www.wadifa-info.com/fr/modele-concours/6000/modele-de-concours-d-acces-au-master-management-finance-d-entreprise-fsjes-settat-universi → `2019_Settat_FSJES_MFE` (2026-12-21)
- [x] 2018-2019 · Analyse Economique et Modélisation (EAM) · FSJES Souissi (Rabat) · 2 scans · https://www.wadifa-info.com/fr/modele-concours/6038/modele-de-concours-d-acces-au-master-economie-appliquee-et-modelisation-eam-fsjes-souissi → `2018_Rabat_FSJESSouissi_EAM` (2026-12-21)
- [x] 2018-2019 · Economie et Évaluation des Politiques Publiques · FSJES Agdal (Rabat) · 2 scans · https://www.wadifa-info.com/fr/modele-concours/6034/modele-de-concours-d-acces-au-master-economie-et-evaluation-des-politiques-publiques-fsjes → `2018_Rabat_FSJESAgdal_EEPP` (2026-12-21)
- [x] 2018-2019 · Finance Islamique · FSJES Agdal (Rabat) · 3 scans · https://www.wadifa-info.com/fr/modele-concours/5945/modele-de-concours-d-acces-au-master-finance-islamique-fsjes-agdal-universite-mohammed-v-d → `2018_Rabat_FSJESAgdal_FinanceIslamique` (2026-12-21)
- [x] 2018-2019 · Economie Internationale · FSJES Aïn Chock (Casablanca) · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6006/modele-de-concours-d-acces-au-master-economie-internationale-fsjes-ain-chock-universite-ha → `2018_Casablanca_FSJES_AinChock_EconomieInternationale` (2026-12-21)
- [x] 2018-2019 · Sujet d'ordre général (épreuve commune) · FSJES Meknès · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6080/modele-de-concours-d-acces-au-master-sujet-d-ordre-general-toutes-filieres-fsjes-meknes-un → `2018_Meknes_FSJES_Meknes_OrdreGeneral` (2026-12-21)
- [x] 2018-2019 · Finance Publique et Fiscalité · FSJES Agdal (Rabat) · 5 scans · https://www.wadifa-info.com/fr/modele-concours/3284/modele-de-concours-d-acces-au-master-finances-publiques-fiscalite-master-specialise-fsje → `2018_Rabat_FSJESAgdal_MFPF` (2026-12-25) ; page 6 sur 6 absente
- [x] 2018-2019 · Stratégie et Management des Ressources Humaines · FSJES Marrakech · 2 scans · https://www.wadifa-info.com/fr/modele-concours/1541/modele-examen-test-ecrit-d-acces-au-master-strategie-management-des-ressources-humaines-un → `2018_Marrakech_FSJES_SMRH` (2026-12-25)
- [x] 2018-2019 · Finance Banque et Assurance · FSJES Meknès · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6030/modele-de-concours-d-acces-au-master-finance-banque-et-assurance-fsjes-meknes-universite-m → `2018_Meknes_FSJES_Meknes_FBA` (2026-12-25)
- [x] 2018-2019 · Finance et Fiscalité · FSJES Meknès · 2 scans · https://www.wadifa-info.com/fr/modele-concours/5966/modele-de-concours-d-acces-au-master-finance-et-fiscalite-fsjes-meknes-universite-moulay-i → `2018_Meknes_FSJES_Meknes_FinanceFiscalite` (2026-12-25)
- [x] 2018-2019 · Économie et Ingénierie Financière (EIF) · FSJES Oujda · 2 scans · https://www.wadifa-info.com/fr/modele-concours/5997/modele-de-concours-d-acces-au-master-economie-et-ingenierie-financiere-eif-fsjes-oujda-uni → `2018_Oujda_FSJES_Oujda_EIF` (2026-12-25)
- [x] 2018-2019 · Economie Finance et Développement (EFD) · FSJES Oujda · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6032/modele-de-concours-d-acces-au-master-economie-finance-et-developpement-efd-fsjes-oujda-uni → `2018_Oujda_FSJES_Oujda_EFD` (2026-12-25)
- [x] 2018-2019 · Financement Banques et Investissement (FBI) · FSJES Oujda · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6029/modele-de-concours-d-acces-au-master-financement-banques-et-investissement-fbi-fsjes-oujda → `2018_Oujda_FSJES_Oujda_FBI` (2026-12-25)
- [x] 2018-2019 · Finances de Marchés et de l'Entreprise (FME) · FSJES Souissi (Rabat) · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6060/modele-de-concours-d-acces-au-master-finances-de-marches-et-de-l-entreprise-fme-fsjes-soui → `2018_Rabat_FSJESSouissi_FME` (2026-12-25)
- [x] 2018-2019 · Ingénierie Touristique · FSJES Souissi (Rabat) · 1 scan · https://www.wadifa-info.com/fr/modele-concours/5936/modele-de-concours-d-acces-au-master-ingenierie-touristique-fsjes-souissi-universite-moham → `2018_Rabat_FSJESSouissi_IngenierieTouristique` (2026-12-25)
- [x] 2017-2018 · Finance Islamique · FSJES Agdal (Rabat) · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6064/modele-de-concours-d-acces-au-master-finance-islamique-fsjes-agdal-universite-mohammed-v-d → `2017_Rabat_FSJESAgdal_FinanceIslamique` (2026-12-25)
- [x] 2020-2021 (épreuve de février 2021) · Economie Finance Et Emergence Economique · FSJES Oujda · 1 scan · https://www.wadifa-info.com/fr/modele-concours/5925/modele-de-concours-d-acces-au-master-economie-finance-et-emergence-economique-efee-fsjes-o → `2020_Oujda_FSJES_Oujda_EFEE` (2026-12-27) · la page fsjesmaster 2021-2022 (https://www.fsjesmaster.com/2021/11/master-efee-2021-fsjes-oujda.html) reste à comparer : l'ajouter seulement si le texte diffère
- [x] 2017-2018 · Sciences de gestion · FSJES Agdal (Rabat) · 4 scans · https://www.wadifa-info.com/fr/modele-concours/4753/modele-de-concours-d-acces-master-sciences-de-gestion-fsjes-agdal-rabat-universite-mohamme + https://www.wadifa-info.com/fr/modele-concours/4754/modele-de-concours-d-acces-master-sciences-de-gestion-fsjes-agdal-rabat-universite-mohamme → `2017_Rabat_FSJESAgdal_SciencesGestion` (2026-12-27)
- [x] 2017-2018 · Management et Stratégie des Organisations · FSJES Marrakech · 3 scans · https://www.wadifa-info.com/fr/modele-concours/4751/modele-de-concours-d-acces-master-management-et-strategie-des-organisations-fsjes-marrakec → `2017_Marrakech_FSJES_MSO` (2026-12-27)
- [x] 2017-2018 · Finance Banque et Assurance · FSJES Meknès · 2 scans · https://www.wadifa-info.com/fr/modele-concours/2919/modele-de-concours-d-acces-au-master-finance-banque-et-assurance-fsjes-meknes-universite → `2017_Meknes_FSJES_Meknes_FBA` (2026-12-27)
- [x] 2017-2018 · Économie et Ingénierie Financière (EIF) · FSJES Oujda · 1 scan · https://www.wadifa-info.com/fr/modele-concours/5949/modele-de-concours-d-acces-au-master-economie-et-ingenierie-financiere-eif-fsjes-oujda-uni → `2017_Oujda_FSJES_Oujda_EIF` (2026-12-27)
- [x] 2017-2018 · Economie Finance et Développement (EFD) · FSJES Oujda · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6061/modele-de-concours-d-acces-au-master-economie-finance-et-developpement-efd-fsjes-oujda-uni → `2017_Oujda_FSJES_Oujda_EFD` (2026-12-27)
- [x] 2017-2018 · Financement Banques et Investissement (FBI) · FSJES Oujda · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6008/modele-de-concours-d-acces-au-master-financements-banque-et-investissements-fbi-fsjes-oujd → `2017_Oujda_FSJES_Oujda_FBI` (2026-12-27)
- [x] 2017-2018 · Comptabilité Contrôle Audit (CCA) · FSJES Souissi (Rabat) · 4 pages · https://www.wadifa-info.com/fr/modele-concours/6020/modele-de-concours-d-acces-au-master-comptabilite-controle-et-audit-cca-fsjes-souissi-univ → `2017_Rabat_FSJESSouissi_CCA` (2026-12-27)
- [x] 2017-2018 · Ingénierie et Management de la Qualité (IMQ) · FSJES Tanger · 2 scans · https://www.wadifa-info.com/fr/modele-concours/5982/modele-de-concours-d-acces-au-master-ingenierie-et-management-de-la-qualite-imq-fsjes-tang → `2017_Tanger_FSJES_Tanger_IMQ` (2026-12-27)
- [x] 2017-2018 · Logistique Portuaire et Transport International · FSJES Tanger · 1 scan · https://www.wadifa-info.com/fr/modele-concours/5944/modele-de-concours-d-acces-au-master-logistique-portuaire-et-transport-international-lpti → `2017_Tanger_FSJES_Tanger_LPTI` (2026-12-27)
- [x] 2016-2017 · Finance Islamique · FSJES Marrakech · 1 scan · https://www.wadifa-info.com/fr/modele-concours/6066/modele-de-concours-d-acces-au-master-finance-islamique-fsjes-marrakech-universite-cadi-ayy → `2016_Marrakech_FSJES_FinanceIslamique` (2026-12-27)

---

## 1. Sessions 2018 → 2024 (à faire en premier)

- [ ] 2020-2021 · Finances Audit et Contrôle de Gestion (FACG) · ENCG Kénitra · 1 scan · https://www.fsjesmaster.com/2022/10/master-facg-2020-encg-kenitra.html
- [ ] 2020-2021 · Gestion Financière et Comptable · ENCG Kénitra · 1 scan · https://www.fsjesmaster.com/2021/07/master-gestion-financiere-et-comptable-2020-encg-kenitra.html
- [ ] 2020-2021 · Finance Islamique · FSJES Agdal (Rabat) · 16 scans · https://www.fsjesmaster.com/2021/09/master-finance-islamique-2020.html
- [ ] 2020-2021 · Sciences de Gestion · FSJES Agdal (Rabat) · 19 scans · https://www.fsjesmaster.com/2020/12/master-sciences-de-gestion-fsjes-agdal-2020.html
- [ ] 2020-2021 · Ingénierie Comptable Fiscale et Financière (ICFF) · FSJES Mohammedia · 3 scans · https://www.fsjesmaster.com/2023/09/concours-master-icff-2020-fsjes-mohammedia.html
- [ ] 2020-2021 · Finances de Marchés et de l'Entreprise (FME) · FSJES Souissi (Rabat) · texte (QCM) · https://www.fsjesmaster.com/2024/07/exemple-master-fme-2020-fsjes-souissi.html
- [ ] 2020-2021 · Marketing Stratégique Management Commercial et d'Entreprises (MSMCE) · FSJES Souissi (Rabat) · texte (QCM) · https://www.fsjesmaster.com/2022/10/exemple-concours-msmce-2020-fsjes-souissi.html
- [ ] 2019-2020 · Finances Audit et Contrôle de Gestion (FACG) · ENCG Kénitra · 1 scan · https://www.fsjesmaster.com/2020/12/facg-encg-kenitra-2019.html
- [ ] 2019-2020 · Gestion Financière et Comptable · ENCG Kénitra · 2 scans · https://www.fsjesmaster.com/2021/07/master-gestion-financiere-et-comptable-2019-encg-kenitra.html
- [ ] 2019-2020 · Management Stratégique et Logistique · FSJES Agadir · 2 scans · https://www.fsjesmaster.com/2023/09/master-management-strategique-et-logistique-2019-fsjes-agadir.html
- [ ] 2019-2020 · Sciences de Gestion · FSJES Agdal (Rabat) · 4 scans · https://www.fsjesmaster.com/2023/08/master-sciences-de-gestion-2019-fsjes-agdal.html · copie wadifa 5947 tronquée (fin de la balance, NB et point 9) : attendre fsjesmaster
- [ ] 2019-2020 · Comptabilité Contrôle Audit (CCA) · FSJES El Jadida · 4 scans · https://www.fsjesmaster.com/2020/10/exemple-concours-cca-2019-fsjes-el-jadida.html · copie wadifa 5978 incomplète (page 4 sur 4 absente) : attendre fsjesmaster
- [ ] 2019-2020 · Ingénierie et Management de la Qualité (IMQ) · FSJES El Jadida · 1 scan · https://www.fsjesmaster.com/2023/09/master-imq-2019-fsjes-jadida.html
- [ ] 2019-2020 · Management et Stratégie des Organisations (MSO) · FSJES Marrakech · 3 scans · https://www.fsjesmaster.com/2020/10/concours-master-mso-2019-fsjes-marrakech.html
- [ ] 2019-2020 · Analyse Économique et Modélisation · FSJES Souissi (Rabat) · 2 scans · https://www.fsjesmaster.com/2023/09/concours-master-analyse-economique-et-modelisation-2019-fsjes-souissi.html
- [ ] 2018-2019 · Finances Audit et Contrôle de Gestion (FACG) · ENCG Kénitra · 1 scan · https://www.fsjesmaster.com/2020/06/exemple-de-concours-master-facg-2018-2019-encg-kenitra.html
- [ ] 2018-2019 · Economie et Finance Alternatives · FSJES Agadir · 2 scans · https://www.fsjesmaster.com/2020/06/exemple-concours-master-economie-et-finance-alternatives-2018-2019-fsjes-agadir.html
- [ ] 2018-2019 · Management Stratégique des Ressources Humaines (MSRH) · FSJES Agdal (Rabat) · 2 scans · https://www.fsjesmaster.com/2020/05/master-management-strategique-des-ressources-humaines-2018-2019.html
- [ ] 2018-2019 · Sciences Economiques · FSJES Agdal (Rabat) · 1 scan · https://www.fsjesmaster.com/2019/06/master-Sciences-Economiques-2018-2019.html
- [ ] 2018-2019 · Comptabilité Contrôle Audit (CCA) · FSJES El Jadida · 3 scans · https://www.fsjesmaster.com/2022/10/blog-post_111.html
- [ ] 2018-2019 · Management et Stratégie des Organisations (MSO) · FSJES Marrakech · 2 scans · https://www.fsjesmaster.com/2020/09/exemple-master-mso-2018-2019-fsjes-marrakech.html · copie wadifa 1544 sans le texte joint (« L'identité managériale ») : attendre fsjesmaster
- [ ] 2018-2019 · Finance Audit et Contrôle de Gestion (FACG) · FSJES Meknès · 2 scans · https://www.fsjesmaster.com/2019/07/master-finance-audit-et-controle-de-gestion-2018-2019.html
- [ ] 2018-2019 · Audit et Contrôle de Gestion · FSJES Mohammedia · 2 scans · https://www.fsjesmaster.com/2019/06/master-audit-et-controle-de-gestion-2018-2019.html · copie wadifa 5993 : dates et montants illisibles : attendre fsjesmaster
- [ ] 2018-2019 · Audit et Contrôle de Gestion (ACG) · FSJES Settat · 4 scans · https://www.fsjesmaster.com/2019/05/master-audit-et-controle-de-gestion-2018.html
- [ ] 2018-2019 · Management Finance d'Entreprise · FSJES Settat · 7 scans · https://www.fsjesmaster.com/2019/07/master-management-finance-dentreprise-2018-2019.html · copie wadifa 6062 : prix du robot effacé, exercice insoluble : attendre fsjesmaster
- [ ] 2018-2019 · Comptabilité Contrôle Audit (CCA) · FSJES Souissi (Rabat) · 4 scans · https://www.fsjesmaster.com/2019/06/exemple-cca-souissi-2018-2019.html

## 2. Sessions 2014 → 2017

- [ ] 2017-2018 · Comptabilité Contrôle Audit (CCA) · FP El Jadida · 3 scans · https://www.fsjesmaster.com/2018/06/cca-fp-el-jadida-2017-2018.html
- [ ] 2017-2018 · Gestion des Ressources Humaines · FSJES Aïn Chock (Casablanca) · 2 scans · https://www.fsjesmaster.com/2020/09/exemple-concours-master-grh-ain-chock.html
- [ ] 2017-2018 · Management Touristique et Hôtelier · FSJES Aïn Chock (Casablanca) · 2 scans · https://www.fsjesmaster.com/2019/09/master-management-touristique-et-hotelier-2017-2018.html
- [ ] 2017-2018 · Finance Audit · FSJES Kénitra · 1 scan · https://www.fsjesmaster.com/2021/07/master-finance-audit-fsjes-kenitra.html
- [ ] 2017-2018 · Management Audit et Contrôle (MAC) · FSJES Kénitra · 4 scans · https://www.fsjesmaster.com/2021/07/exemple-master-mac-2017-2018.html
- [ ] 2017-2018 · Ingénierie de la Décision · FSJES Settat · 3 images larges (demi-pages ?) · https://www.fsjesmaster.com/2020/05/exemple-concours-master-ingenierie-de-la-decision-2017-2018.html
- [ ] 2017-2018 · Management Finance d'Entreprise · FSJES Settat · 3 scans · https://www.fsjesmaster.com/2019/04/master-management-finance-dentreprise.html
- [ ] 2017-2018 · Management des Entreprises et Gestion de projet · FSJES Souissi (Rabat) · 4 images larges (demi-pages ?) · https://www.fsjesmaster.com/2020/05/exemple-concours-master-management-des-entreprises-et-gestion-de-projet-2017-2018.html
- [ ] 2017-2018 · Finance Fiscalité et Comptabilité · FSJES Tanger · 2 scans · https://www.fsjesmaster.com/2021/06/fsjes-tanger-finance-fiscalite-et-comptabilite-fsjes-tanger.html · copie wadifa 5973 : une colonne du tableau illisible : attendre fsjesmaster
- [ ] 2016-2017 · Comptabilité Contrôle Audit (CCA) · FP Béni Mellal · 5 scans · https://www.fsjesmaster.com/2017/01/cca-fp-beni-mellal.html
- [ ] 2016-2017 · Economie Appliquée · FSJES Agadir · 4 scans · https://www.fsjesmaster.com/2020/06/exemple-concours-master-economie-appliquee-2016-2017-fsjes-agadir.html
- [ ] 2016-2017 · Finance Islamique · FSJES Agdal (Rabat) · 1 scan · https://www.fsjesmaster.com/2017/06/concours-master-finance-islamique-2016-2017.html
- [ ] 2016-2017 · Gestion des Risques Financiers et Assurantiels (GRFA) · FSJES Agdal (Rabat) · 2 scans · https://www.fsjesmaster.com/2017/06/master-gestion-des-risques-financiers-et-assurantiels-2016-2017.html · copie wadifa 6089 : un exposant illisible, exercice insoluble : attendre fsjesmaster
- [ ] 2016-2017 · Sciences de Gestion · FSJES Agdal (Rabat) · 6 scans · https://www.fsjesmaster.com/2020/05/exemple-de-concours-master-sciences-de-gestion-2016-2017.html · copie wadifa 5999 incomplète (2 scans sur 6) : attendre fsjesmaster
- [ ] 2016-2017 · Sciences Economiques · FSJES Agdal (Rabat) · 1 scan · https://www.fsjesmaster.com/2019/06/master-Sciences-Economiques-2016-2017.html
- [ ] 2016-2017 · Economie Sociale et Développement Durable · FSJES Marrakech · 1 image large (demi-page ?) · https://www.fsjesmaster.com/2020/05/exemple-concours-master-economie-sociale-et-develeppement-durable.html
- [ ] 2016-2017 · Management et Stratégie des Organisations · FSJES Marrakech · 4 scans · https://www.fsjesmaster.com/2018/08/master-management-et-strategie-des-organisations-2016.html
- [ ] 2016-2017 · AFCG et ESIF et FFO et MSC · FSJES Meknès · 1 scan · https://www.fsjesmaster.com/2017/08/exemple-concours-master-afcg-et-esif-et-ffo-et-msc.html
- [ ] 2016-2017 · Finance Audit et Contrôle de Gestion (FACG) · FSJES Meknès · 1 scan · https://www.fsjesmaster.com/2019/07/master-finance-audit-et-controle-de-gestion-2016-2017.html
- [ ] 2016-2017 · Fiscalité et Finance des Organisations · FSJES Meknès · 3 scans · https://www.fsjesmaster.com/2019/07/master-fiscalite-et-finance-des-organisations-2016-2017.html
- [ ] 2016-2017 · Audit et Contrôle de Gestion (ACG) · FSJES Mohammedia · 2 scans · https://www.fsjesmaster.com/2017/06/master-audit-et-controle-de-gestion-2016-2017.html
- [ ] 2016-2017 · Economie Finance et Développement (EFD) · FSJES Oujda · 1 scan · https://www.fsjesmaster.com/2019/10/efd-2016.html
- [ ] 2016-2017 · Management Bancaire et Finance Internationale · FSJES Salé · 1 scan · https://www.fsjesmaster.com/2020/06/exemple-master-management-bancaire-et-finance-internationale-2016-2017-fsjes-sale.html
- [ ] 2016-2017 · Comptabilité Contrôle Audit (CCA) · FSJES Souissi (Rabat) · 3 scans · https://www.fsjesmaster.com/2018/06/cca-souissi-2016-2017.html
- [ ] 2016-2017 · Management Hôtelier et Touristique · FSJES Souissi (Rabat) · 1 scan · https://www.fsjesmaster.com/2017/06/concours-master-management-hotelier-et-touristique-2016-2017.html
- [ ] 2016-2017 · Économie et Management des Organisations · FSJES Tanger · 1 scan · https://www.fsjesmaster.com/2017/08/exemple-master-economie-et-management-des-organisations.html
- [ ] 2016-2017 · Finance Fiscalité et Comptabilité · FSJES Tanger · 1 scan · https://www.fsjesmaster.com/2021/06/finance-fiscalite-et-comptabilite-fsjes-tanger.html
- [ ] 2016-2017 · Logistique Portuaire et Transport International · FSJES Tanger · 1 scan · https://www.fsjesmaster.com/2017/06/logistique-portuaire-et-transport-international-2016-2017.html
- [ ] 2015-2016 · Ingénierie de Projets et Management d’Affaires (IPMA) · FP El Jadida · 2 scans · https://www.fsjesmaster.com/2017/01/ipma-fp-el-jadida.html
- [ ] 2015-2016 · in Logistics Management and Strategy · FP Tétouan · 1 scan · https://www.fsjesmaster.com/2017/04/master-in-logistics-management-and-strategy.html
- [ ] 2015-2016 · Management des Ressources Humaines (MRH) · FSJES Agadir · 2 scans · https://www.fsjesmaster.com/2017/01/master-management-des-ressources-humaines-ibn-zohr-agadir.html
- [ ] 2015-2016 · Finance Islamique · FSJES Agdal (Rabat) · 4 scans · https://www.fsjesmaster.com/2017/06/finance-islamique-2015-2016-fsjes-agdal.html
- [ ] 2015-2016 · Gestion des Risques Financiers et Assurantiels (GRFA) · FSJES Agdal (Rabat) · 1 scan · https://www.fsjesmaster.com/2017/06/master-gestion-des-risques-financiers-et-assurantiels.html
- [ ] 2015-2016 · Régulation et Supervision des Activités et des Entreprises Financières · FSJES Agdal (Rabat) · 1 scan · https://www.fsjesmaster.com/2020/05/exemple-master-regulation-et-supervision-des-activites-et-des-entreprises-financieres-2016.html
- [ ] 2015-2016 · Sciences de Gestion · FSJES Agdal (Rabat) · 5 scans · https://www.fsjesmaster.com/2017/06/master-sciences-de-gestion-2015-2016.html
- [ ] 2015-2016 · Sciences Economiques · FSJES Agdal (Rabat) · 1 scan · https://www.fsjesmaster.com/2017/06/concours-master-sciences-economiques-2015-2016.html
- [ ] 2015-2016 · Management Audit et Contrôle (MAC) · FSJES Kénitra · 2 scans · https://www.fsjesmaster.com/2017/08/exemple-concours-master-management-audit-et-controle.html
- [ ] 2015-2016 · Management des Ressources Humaines (MRH) · FSJES Marrakech · 2 scans · https://www.fsjesmaster.com/2017/02/mrh-marrakech2015.html
- [ ] 2015-2016 · Management et Stratégie des Organisations · FSJES Marrakech · 2 scans · https://www.fsjesmaster.com/2017/02/master-management-et-strategie-des-organisations2015.html
- [ ] 2015-2016 · FACG et ESIF et ESGT et EMI · FSJES Meknès · 1 scan · https://www.fsjesmaster.com/2017/06/concours-master-facg-et-esif-et-esgt-et-emi-2015.html
- [ ] 2015-2016 · Contrôle de Gestion et Ingénierie Financière (CGIF) · FSJES Mohammedia · 5 scans · https://www.fsjesmaster.com/2019/04/cgif-2015-2016.html
- [ ] 2015-2016 · Management Bancaire et Finance Internationale · FSJES Salé · 1 scan · https://www.fsjesmaster.com/2020/05/exemple-master-management-bancaire-et-finance-internationale-2015.html
- [ ] 2015-2016 · Finances de Marchés et de l’Entreprise (FME) · FSJES Souissi (Rabat) · 1 scan · https://www.fsjesmaster.com/2017/06/concours-master-finance-de-marche-et-d-entreprise-2015-2016.html
- [ ] 2015-2016 · Management Hôtelier et Touristique · FSJES Souissi (Rabat) · 1 image large (demi-page ?) · https://www.fsjesmaster.com/2020/05/exemple-concours-master-management-hotelier-et-touristique-2015-2016.html
- [ ] 2015-2016 · Économie et Management des Organisations · FSJES Tanger · 1 scan · https://www.fsjesmaster.com/2017/06/master-economie-et-management-des-organisations.html
- [ ] 2015-2016 · Finance Banque et Marchés · FSJES Tanger · 1 scan · https://www.fsjesmaster.com/2017/06/master-finance-banque-et-marches.html
- [ ] 2014-2015 · Finance Audit et Controle de Gestion · FP Tétouan · 2 scans · https://www.fsjesmaster.com/2017/04/finance-audit-et-controle-de-gestion-fptetouan.html
- [ ] 2014-2015 · Economie Appliquée · FSJES Agadir · 5 scans · https://www.fsjesmaster.com/2020/06/exemple-concours-master-economie-appliquee-2014-2015-fsjes-agadir.html
- [ ] 2014-2015 · Finance Islamique · FSJES Agdal (Rabat) · 3 scans · https://www.fsjesmaster.com/2017/06/finance-islamique-2014-2015-fsjes-agdal.html
- [ ] 2014-2015 · Sciences Economiques · FSJES Agdal (Rabat) · 1 scan · https://www.fsjesmaster.com/2017/06/concours-master-sciences-economiques-2014-2015.html
- [ ] 2014-2015 · Banque Assurance (BA) · FSJES Kénitra · 1 scan · https://www.fsjesmaster.com/2022/10/master-banque-assurance-2014.html
- [ ] 2014-2015 · Management des Ressources Humaines (MRH) · FSJES Marrakech · 1 scan · https://www.fsjesmaster.com/2017/02/mrh-marrakech.html
- [ ] 2014-2015 · Management et Stratégie des Organisations · FSJES Marrakech · 1 scan · https://www.fsjesmaster.com/2017/01/master-management-et-strategie-des-organisations.html
- [ ] 2014-2015 · Contrôle de Gestion et Ingénierie Financière (CGIF) · ENSET Mohammedia · 6 scans · https://www.fsjesmaster.com/2019/03/cgif-2014-2015.html
- [ ] 2014-2015 · Management des Ressources Humaines · FSJES Mohammedia · 1 scan · https://www.fsjesmaster.com/2017/06/mrh-mohammedia.html
- [ ] 2014-2015 · Ingénierie de la Décision · FSJES Settat · 1 scan · https://www.fsjesmaster.com/2023/07/master-ingenierie-de-la-decision-2014.html
- [ ] 2014-2015 · Commerce International · FSJES Souissi (Rabat) · 1 scan · https://www.fsjesmaster.com/2017/06/concours-master-commerce-international-2014-2015.html
- [ ] 2014-2015 · Comptabilité Contrôle Audit (CCA) · FSJES Souissi (Rabat) · 3 images larges (demi-pages ?) · https://www.fsjesmaster.com/2017/06/concours-master-comptabilite-controle-audit-2014-2015.html
- [ ] 2014-2015 · Finance Audit et Contrôle de Gestion (FACG) · FSJES Tétouan · 2 scans · https://www.fsjesmaster.com/2022/10/facg-2014-fsjes-tetouan.html

## 3. Sessions avant 2014

- [ ] 2013-2014 · Gestion des Risques Financiers et Assurantiels (GRFA) · FSJES Agdal (Rabat) · 2 scans · https://www.fsjesmaster.com/2017/06/master-gestion-des-risques-financiers-et-assurantiels-2013-2014.html
- [ ] 2013-2014 · Monnaie, Finance, Banque · FSJES Agdal (Rabat) · 1 scan · https://www.fsjesmaster.com/2017/06/master-monnaie-finance-banque-2013-2014.html
- [ ] 2013-2014 · Management Financier de l'Entreprise · FSJES Marrakech · 1 scan · https://www.fsjesmaster.com/2020/05/exemple-concours-master-management-financier-de-lentreprise-2013-2014.html
- [ ] 2013-2014 · Économie spatiale et gouvernance territoriale · FSJES Meknès · 1 page · https://www.wadifa-info.com/fr/modele-concours/4649/modele-du-concours-d-acces-au-master-economie-spatiale-et-gouvernance-territoriale-fsjes-m
- [ ] 2013-2014 · EMI et ESGT · FSJES Meknès · 1 scan · https://www.fsjesmaster.com/2017/06/concours-master-emi-et-esgt-2013-2014.html
- [ ] 2013-2014 · Audit et Contrôle de Gestion (ACG) · FSJES Mohammedia · 1 image large (demi-page ?) · https://www.fsjesmaster.com/2019/01/master-audit-et-controle-de-gestion-2013-2014.html
- [ ] 2013-2014 · Economie et Finances Internationales (EFI) · FSJES Oujda · 1 scan · https://www.fsjesmaster.com/2019/10/efi-2013.html
- [ ] 2013-2014 · Ingénierie Financière Publique (IFP) · FSJES Salé · 2 scans · https://www.fsjesmaster.com/2017/06/master-ingenierie-financiere-publique-2013-2014.html
- [ ] 2013-2014 · Ingénierie de la Décision · FSJES Settat · 1 scan · https://www.fsjesmaster.com/2020/05/exemple-concours-master-ingenierie-de-la-decision-2013-2014.html
- [ ] 2013-2014 · Comptabilité Contrôle Audit (CCA) · FSJES Souissi (Rabat) · 3 scans · https://www.fsjesmaster.com/2020/04/exemple-concours-master-comptabilite-controle-audit-2013.html
- [ ] 2013-2014 · Management des Organisations · FSJES Tanger · 1 scan · https://www.fsjesmaster.com/2017/06/master-management-des-organisations.html
- [ ] 2012-2013 · Gestion des Risques Financiers et Assurantiels (GRFA) · FSJES Agdal (Rabat) · 4 images larges (demi-pages ?) · https://www.fsjesmaster.com/2017/06/master-gestion-des-risques-financiers-et-assurantiels-2012-2013.html
- [ ] 2012-2013 · Management Finance d'Entreprise · FSJES Settat · 1 scan · https://www.fsjesmaster.com/2019/04/master-management-finance-dentreprise-2012-2013.html
- [ ] 2012-2013 · Comptabilité Contrôle Audit (CCA) · FSJES Souissi (Rabat) · 2 images larges (demi-pages ?) · https://www.fsjesmaster.com/2017/06/concours-master-comptabilite-controle-audit-2012-2013.html
- [ ] 2011-2012 · Economie appliquée · FSJES Agadir · 1 scan · https://www.fsjesmaster.com/2017/01/master-economie-appliquee-ibn-zohr-agadir.html
- [ ] 2011-2012 · Gestion des Risques Financiers et Assurantiels (GRFA) · FSJES Agdal (Rabat) · 3 scans · https://www.fsjesmaster.com/2017/06/concours-master-gestion-des-risques.html
- [ ] 2011-2012 · Sciences de Gestion · FSJES Agdal (Rabat) · 2 scans · https://www.fsjesmaster.com/2020/04/exemple-de-concours-master-sciences-de-gestion-2011-2012.html
- [ ] 2010-2011 · Management Stratégique et Logistique · FSJES Agadir · 1 scan · https://www.fsjesmaster.com/2017/01/master-management-strategique-et-logistique-ibn-zohr-agadir.html
- [ ] 2010-2011 · Sciences de Gestion · FSJES Agdal (Rabat) · 4 scans · https://www.fsjesmaster.com/2017/06/master-sciences-de-gestion-2010-2011.html
- [ ] 2010-2011 · Economie du Territoire et Stratégies des Acteurs · FSJES Meknès · 1 scan · https://www.fsjesmaster.com/2017/04/economie-du-territoire-et-strategies-des-acteurs-2010.html
- [ ] 2010-2011 · FACG et ESIF et EMI · FSJES Meknès · 1 scan · https://www.fsjesmaster.com/2017/06/concours-master-facg-et-esif-et-emi.html
- [ ] 2010-2011 · Audit et Contrôle de Gestion (ACG) · FSJES Mohammedia · 2 scans · https://www.fsjesmaster.com/2019/01/master-audit-et-controle-de-gestion-2010-2011.html
- [ ] 2010-2011 · Finance et Ingénierie Bancaire · FSJES Mohammedia · 3 images larges (demi-pages ?) · https://www.fsjesmaster.com/2017/06/master-finance-et-ingenierie-bancaire.html
- [ ] 2010-2011 · Ingénierie Financière Publique (IFP) · FSJES Salé · 1 scan · https://www.fsjesmaster.com/2017/06/master-ingenierie-financiere-publique-2010-2011.html
- [ ] 2009-2010 · Sciences de Gestion · FSJES Agdal (Rabat) · 2 scans · https://www.fsjesmaster.com/2017/06/master-sciences-de-gestion-2009-2010.html
- [ ] 2008-2009 · Finance, Audit et Contrôle de gestion · FSJES Meknès · 1 scan · https://www.fsjesmaster.com/2017/06/master-finance-audit-et-contole-de-gestion.html
- [ ] 2007-2008 · Affaires Internationales et Stratégies des Acteurs · FSJES Meknès · 1 scan · https://www.fsjesmaster.com/2017/04/affaires-internationales-et-strategies-des-acteurs.html

## 4. Année à lire sur le scan

- [ ] année ? · Finances Audit et Contrôle de Gestion (FACG) · ENCG Kénitra · 1 scan · https://www.fsjesmaster.com/2021/07/facg-encg-kenitra.html
- [ ] année ? · Finance Islamique · FP Tétouan · 1 scan · https://www.fsjesmaster.com/2017/02/finance-islamique-fp-tetouan.html
- [ ] année ? · Communication des organisations · FLSH Agadir (pas une FSJES, à confirmer) · 1 scan · https://www.fsjesmaster.com/2017/01/master-communication-des-organisations-ibn-zohr-agadir.html
- [ ] année ? · Gestion des Risques Financiers et Assurantiels (GRFA) · FSJES Agdal (Rabat) · 2 scans · https://www.fsjesmaster.com/2017/06/master-gestion-des-risques-financiers-et-assurantiels-dissertation.html
- [ ] année ? · Commerce International · FSJES Aïn Chock (Casablanca) · 1 image large (demi-page ?) · https://www.fsjesmaster.com/2017/06/master-commerce-internationale.html
- [ ] année ? · Management des Risques · FSJES Aïn Sebaâ (Casablanca) · 1 image large (demi-page ?) · https://www.fsjesmaster.com/2017/06/master-management-des-risques.html
- [ ] année ? · Études Euro-Méditerranéennes · FSJES Aïn Sebaâ (Casablanca) · 1 page · https://www.wadifa-info.com/fr/modele-concours/4629/modele-du-concours-d-acces-au-master-etudes-euro-mediterraneennes-fsjes-ain-sebaa-universi
- [ ] année ? · Management des Organisations et des Projets · FSJES Mohammedia · 1 scan · https://www.fsjesmaster.com/2017/06/master-mop.html
- [ ] année ? · Management des Organisations et des Projets · FSJES Mohammedia · 1 image large (demi-page ?) · https://www.fsjesmaster.com/2017/06/master-management-des-organisations-et-des-projets.html
- [ ] année ? · Marketing et Management Commercial · FSJES Souissi (Rabat) · 1 page · https://www.wadifa-info.com/fr/modele-concours/4616/modele-du-concours-d-acces-au-master-specialise-marketing-et-management-commercial-fsjes-s
- [ ] année ? · Ingénierie et Management de la Qualité (IMQ) · FSJES Tanger · 2 scans · https://www.fsjesmaster.com/2017/06/master-management-de-la-qualite.html

Note : les deux « Management des Organisations et des Projets » de Mohammedia sont peut-être le même sujet
publié deux fois ; comparer avant d'en ajouter deux.

## 5. Pages fsjesmaster à rouvrir

Le site a renvoyé sa page de limitation de débit lors de la recherche : rouvrir plus tard, normalement
(pas de contournement).

- [ ] Banque Assurance (BA) 2017-2018 - Fsjes Kénitra · https://www.fsjesmaster.com/2022/10/exemple-master-ba-2017-fsjes-kenitra.html · copie wadifa 5958 : chiffres coupés : attendre fsjesmaster
- [ ] Communication des Organisations 2022-2023 - FLSH Agadir · https://www.fsjesmaster.com/2022/09/master-communication-des-organisations-2022-flsh-agadir.html
- [ ] Contrôle de Gestion et Ingénierie Financière (CGIF) 2016-2017 - Fsjes Mohammedia · https://www.fsjesmaster.com/2020/04/exemple-concours-master-cgif-2016.html
- [ ] Marchés Financiers et Economie Appliquée 2018-2019 - Fsjes Mohammedia · https://www.fsjesmaster.com/2019/06/master-mfea-2018-219.html · copie wadifa 5990 illisible : attendre fsjesmaster

Le sujet FLSH Agadir (Communication des organisations) n'est pas une FSJES : à confirmer avant ajout.

## 6. PDF economie-gestion.com non vérifiés

Le site répond par une page anti-robot (Anubis) : pas de contournement. À ouvrir dans le navigateur
intégré ; certains peuvent déjà être en base sous une autre source.

- [ ] 4-master-mrh-fp-beni-mellal.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/4-master-mrh-fp-beni-mellal.pdf
- [ ] QCM-master-mrh-fp-beni-mellal-corrigé.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/QCM-master-mrh-fp-beni-mellal-corrigé.pdf
- [ ] Epreuves-Master-Management-de-la-Chaine-Logistique-FSJES.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Epreuves-Master-Management-de-la-Chaine-Logistique-FSJES.pdf
- [ ] Logistique-et-commerce-internationnal-FSJES-2-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Logistique-et-commerce-internationnal-FSJES-2-converti.pdf
- [ ] master-audit-controle-de-gestion-1-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/master-audit-controle-de-gestion-1-converti.pdf
- [ ] Master-e-Management-des-ressources-humaines-Fsjes-Mohammedia-2015-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-e-Management-des-ressources-humaines-Fsjes-Mohammedia-2015-converti.pdf
- [ ] master-management-chaine-logistique2-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/master-management-chaine-logistique2-converti.pdf
- [ ] master-management-chaine-logistique-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/master-management-chaine-logistique-converti.pdf
- [ ] master-management-logiqtique-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/master-management-logiqtique-converti.pdf
- [ ] Master-Management-logistique-et-supply-chaine-FSJES-KENITRA-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-Management-logistique-et-supply-chaine-FSJES-KENITRA-converti.pdf
- [ ] 1-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/1-converti.pdf
- [ ] 776398187-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/776398187-converti.pdf
- [ ] 594337128-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/594337128-converti.pdf
- [ ] 908894218-converti.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/908894218-converti.pdf
- [ ] Master-Comptabilite-Sciences-de-Gestion-2013-14-FSJES-RABAT.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-Comptabilite-Sciences-de-Gestion-2013-14-FSJES-RABAT.pdf
- [ ] Master-Comptabilité-Contrôle-et-Audit-Souissi-Rabat.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-Comptabilité-Contrôle-et-Audit-Souissi-Rabat.pdf
- [ ] les-concours-daccès-master-CCA-Béni-Mellal-les-3-Promo-Mabraq.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/les-concours-daccès-master-CCA-Béni-Mellal-les-3-Promo-Mabraq.pdf
- [ ] master-de-Ingénierie-financiere-publique-FSJES-de-Salé-20122013.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/master-de-Ingénierie-financiere-publique-FSJES-de-Salé-20122013.pdf
- [ ] Master-Finance-FSJES-CASABLANCA.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-Finance-FSJES-CASABLANCA.pdf
- [ ] Master-Finance-dentreprise.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-Finance-dentreprise.pdf
- [ ] Master-Gestion-informatique-de-lentreprise-FP-Tétouan.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-Gestion-informatique-de-lentreprise-FP-Tétouan.pdf
- [ ] Master-Ingénierie-Comptable-Fiscale-et-Financière-FSJES-Mohammedia.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-Ingénierie-Comptable-Fiscale-et-Financière-FSJES-Mohammedia.pdf
- [ ] Master-science-de-gestion-fsjes-agdal-rabat.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-science-de-gestion-fsjes-agdal-rabat.pdf
- [ ] Master-Sciences-de-Gestion.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-Sciences-de-Gestion.pdf
- [ ] 13325664_10209113983347757_6722014920532668649_n-converted.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/13325664_10209113983347757_6722014920532668649_n-converted.pdf
- [ ] Master-Stratégie-et-Management-des-Ressources-Humaines-FSJES-Marrakech.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/Master-Stratégie-et-Management-des-Ressources-Humaines-FSJES-Marrakech.pdf
- [ ] MASTER-gestion-inormatique-de-lentreprie-fp-martil.pdf · https://www.economie-gestion.com/wp-content/uploads/2019/06/MASTER-gestion-inormatique-de-lentreprie-fp-martil.pdf

---

## ❌ Écartés (ne pas reprendre)

- CCA / CGSI / FEIF FSJES Agadir 2017-2018 (wadifa 3287) : même QCM que `2016_Agadir_ENCG_FSJES_CCA`, déjà en base sans
  scans et datée 2016. L'épreuve est du 23/09/2017 et ces 7 pages permettent de compléter et redater la fiche (2026-12-27).
- Sciences de Gestion FSJES Agdal « 2012-2013 » (wadifa 2939) : même sujet (cas KOGIMA) que
  `2014_Rabat_FSJES_Agdal_SciencesGestion`, déjà en base mais sans la page 2 ni corrigé : ces 2 scans
  permettent de compléter la fiche (2026-12-21).
- MIIEL FSJES Agdal « 2024-2025 » (wadifa 3962) : même scan que `2023_Rabat_FSJESAgdal_MIIEL`, déjà en base (2026-12-16).
- MPO FEG Guelmim 2024, AEI Aïn Chock 2024, FME Souissi 2024, Marketing Aïn Chock 2020, Banque Assurance
  Kénitra 2016, Évaluation des politiques publiques et Développement durable des territoires Meknès 2018 :
  pages fsjesmaster sans sujet (bannière seule).
- GPADD Aïn Chock 2014 et EMI Meknès 2017 : déjà en base.
- « Économie et Management des Organisations 2012 — FSJES Oujda » : même scan que « EMO 2015 — Tanger »
  (gardé dans la liste) ; lire l'en-tête pour savoir lequel est juste.
- wadifa : Aït Melloul 2026 (illisible, déjà écarté), modèle 1507 (incomplet), sujets sciences /
  informatique / santé / ANCFCC (hors périmètre).
- Guides, articles de conseils, bourses, entretiens oraux : pas des sujets.
