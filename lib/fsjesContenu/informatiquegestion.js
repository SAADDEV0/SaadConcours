// Informatique de Gestion (S3 Économie, S4 Gestion) : compléments des 9 chapitres.
// Fichier généré par script : le cours et l'exercice 1 sont dans public/data/cours.json.
const chapitres = {
  "1": {
    "titre": "L'environnement informatique : ordinateur, données et système d'exploitation",
    "titreGoogle": "Ordinateur, binaire et système d'exploitation : cours S3",
    "description": "Architecture de l'ordinateur, binaire et hexadécimal, taille des fichiers, système d'exploitation, coût d'un poste : cours S3 et exercices corrigés.",
    "resume": "## L'essentiel — L'environnement informatique\n\n- **Donnée** : fait brut ; **information** : donnée utile à celui qui la reçoit.\n- **Système d'information** : personnes, procédures, matériels, logiciels et données ; il collecte, conserve, traite et diffuse.\n- **Processeur** : calcule ; **mémoire vive** : travail en cours, vidée à l'arrêt ; **stockage** : conservation durable.\n- Périphériques d'**entrée** (clavier, scanner), de **sortie** (écran, imprimante), des **deux** (écran tactile, clé USB).\n- 1 octet = 8 bits, donc $2^8 = 256$ valeurs, de 0 à 255.\n- Décimal vers binaire : divisions par 2, restes lus **de bas en haut** ; quatre bits font un chiffre hexadécimal.\n- 1 Go $= 10^9$ octets ; 1 Gio $= 2^{30}$ octets : un disque de 500 Go s'affiche environ 465,7 dans Windows.\n- Taille d'une image brute = largeur × hauteur × octets par pixel ; taille d'un fichier de données = nombre de fiches × taille d'une fiche.\n- **Système d'exploitation** : processeur, mémoire, fichiers, périphériques, utilisateurs.\n- Logiciel de base ou d'application ; propriétaire ou libre (libre ne veut pas dire gratuit).\n- **Coût total de possession** = achat + licences + entretien + énergie sur toute la durée.",
    "exercices": "### Exercice 2 — Classer le matériel et les logiciels\n\nUne agence de voyages d'Essaouira dresse l'inventaire de son bureau : clavier, imprimante multifonction, Windows, logiciel de réservation, SSD, écran, scanner, mémoire vive, pilote de l'imprimante, tableur.\n\n1. Classez les éléments matériels : traitement, stockage, entrée, sortie, entrée et sortie.\n2. Classez les logiciels : logiciel de base ou d'application.\n3. L'ordinateur s'éteint brusquement. Que devient un devis saisi mais non enregistré ? Pourquoi ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Traitement : la **mémoire vive** (elle garde ce que le processeur utilise). Stockage : **SSD**. Entrée : **clavier, scanner**. Sortie : **écran**. Entrée et sortie : **imprimante multifonction**, car elle imprime et numérise.\n\n**2)** Logiciels de base : **Windows** et le **pilote** de l'imprimante. Applications : le **logiciel de réservation** (application métier) et le **tableur** (application standard).\n\n**3)** Le devis est **perdu** : il n'existait qu'en mémoire vive, et celle-ci se vide sans courant. Seul ce qui a été écrit sur le SSD est conservé. L'enregistrement automatique réduit la perte à quelques minutes de travail.\n\n</details>\n\n### Exercice 3 — Conversions entre bases\n\n1. Convertissez en binaire : 45 et 200.\n2. Convertissez en décimal : $110110_2$ et $11111111_2$.\n3. Convertissez en décimal le nombre hexadécimal $2F_{16}$, puis donnez son écriture binaire.\n4. Combien de bits faut-il au minimum pour donner un code différent à chacun des 1 200 articles d'un magasin ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** $45 = 32 + 8 + 4 + 1$, donc $45_{10} = \\mathbf{101101_2}$. $200 = 128 + 64 + 8$, donc $200_{10} = \\mathbf{11001000_2}$.\n\n**2)** $110110_2 = 32 + 16 + 4 + 2 = \\mathbf{54}$. $11111111_2 = 2^8 - 1 = \\mathbf{255}$ : c'est le plus grand nombre que l'on écrit sur un octet.\n\n**3)** $2F_{16} = 2 \\times 16 + 15 = \\mathbf{47}$. Chaque chiffre donne quatre bits : 2 = 0010 et F = 1111, donc $\\mathbf{00101111_2}$. Vérification : $32 + 8 + 4 + 2 + 1 = 47$.\n\n**4)** Avec $n$ bits, on obtient $2^n$ codes. $2^{10} = 1\\,024$ est insuffisant ; $2^{11} = 2\\,048$ convient. Il faut **11 bits**.\n\n</details>\n\n### Exercice 4 — La photothèque d'un site de vente\n\nUne boutique en ligne d'artisanat de Fès photographie 640 articles, avec 5 photos par article. Une photo mesure 3 000 × 2 000 pixels, sur 3 octets par pixel. La compression JPEG divise la taille par 12. On prend 1 Mo = $10^6$ octets.\n\n1. Calculez la taille d'une photo brute, puis d'une photo compressée.\n2. Calculez la taille totale des photos compressées, en Go.\n3. Une clé USB de 8 Go peut-elle contenir toutes les photos brutes ? Combien au maximum ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Photo brute : $3\\,000 \\times 2\\,000 \\times 3 = 18\\,000\\,000$ octets, soit **18 Mo**. Photo compressée : $18 / 12 = \\mathbf{1{,}5}$ Mo.\n\n**2)** Nombre de photos : $640 \\times 5 = 3\\,200$. Taille : $3\\,200 \\times 1{,}5 = 4\\,800$ Mo, soit **4,8 Go**.\n\n**3)** Photos brutes : $3\\,200 \\times 18 = 57\\,600$ Mo $= 57{,}6$ Go. La clé **ne suffit pas**. Elle en contient $8\\,000 / 18 = 444{,}4$, soit **444 photos** au maximum (on arrondit vers le bas).\n\n</details>\n\n### Exercice 5 — Acheter ou louer douze postes\n\nUne coopérative laitière de Fkih Ben Salah doit équiper 12 postes pour 3 ans. **Achat** : 6 200 DH par poste, licences 950 DH par an, entretien 500 DH par an, revente prévue à 800 DH au bout de 3 ans. **Location** : 320 DH par mois et par poste, licences et entretien compris. L'électricité est la même dans les deux cas.\n\n1. Calculez le coût total par poste de chaque solution.\n2. Calculez l'écart pour les 12 postes.\n3. À partir de quel loyer mensuel les deux solutions coûtent-elles le même prix ?\n4. Donnez un argument non chiffré en faveur de chaque solution.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Achat : $6\\,200 + 3 \\times (950 + 500) - 800 = 6\\,200 + 4\\,350 - 800 = \\mathbf{9\\,750}$ DH. La revente vient en déduction. Location : $320 \\times 36 = \\mathbf{11\\,520}$ DH.\n\n**2)** Écart par poste : $11\\,520 - 9\\,750 = 1\\,770$ DH. Pour 12 postes : $1\\,770 \\times 12 = \\mathbf{21\\,240}$ DH en faveur de l'achat.\n\n**3)** Loyer d'indifférence : $9\\,750 / 36 \\approx \\mathbf{270{,}83}$ DH par mois. Au-dessous de ce loyer, la location devient moins chère.\n\n**4)** L'achat laisse la coopérative propriétaire et libre de garder les postes une quatrième année. La location étale la dépense et confie les pannes au loueur.\n\n</details>\n\n### Exercice 6 — Sujet d'examen : questions courtes\n\n1. Définissez : système d'information, octet, système d'exploitation. (3 points)\n2. Vrai ou faux, en justifiant : a) la mémoire morte se vide à l'arrêt ; b) un logiciel libre est toujours gratuit ; c) 2 Mo = 16 mégabits. (3 points)\n3. Un fichier contient 80 000 factures de 1 500 octets. Quelle est sa taille en Mo ? Combien de fichiers de ce type tiennent sur un disque de 256 Go ? (2 points)\n4. Pourquoi un disque annoncé à 256 Go affiche-t-il une capacité plus faible dans Windows ? Calculez cette capacité. (2 points)\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** **Système d'information** : ensemble organisé de personnes, procédures, matériels, logiciels et données qui collecte, conserve, traite et diffuse l'information. **Octet** : groupe de 8 bits, codant 256 valeurs. **Système d'exploitation** : logiciel de base qui gère les ressources de l'ordinateur et relie matériel, applications et utilisateur.\n\n**2)** a) **Faux** : c'est la mémoire **vive** qui se vide ; la mémoire morte garde le programme de démarrage. b) **Faux** : libre signifie que l'on peut l'utiliser, l'étudier, le modifier et le redistribuer ; un service payant peut l'accompagner. c) **Vrai** : $2 \\times 8 = 16$.\n\n**3)** $80\\,000 \\times 1\\,500 = 120\\,000\\,000$ octets, soit **120 Mo**. Sur 256 Go : $256\\,000 / 120 = 2\\,133{,}3$, soit **2 133 fichiers**.\n\n**4)** Le fabricant compte 1 Go $= 10^9$ octets, Windows divise par $2^{30}$. Capacité affichée : $256 \\times 10^9 / 2^{30} \\approx \\mathbf{238{,}4}$. Aucun octet n'a disparu : seule l'unité est différente.\n\n</details>",
    "qcm": [
      {
        "q": "Un directeur lit : « les ventes de Khouribga ont baissé de 12 % en un mois ». Il s'agit :",
        "choix": [
          "d'une donnée brute",
          "d'une information, car le chiffre est placé dans un contexte utile",
          "d'un logiciel d'application",
          "d'un périphérique de sortie"
        ],
        "bonne": 1,
        "explication": "Une donnée devient une information quand elle prend un sens pour celui qui doit décider."
      },
      {
        "q": "Quel composant perd son contenu quand on coupe le courant ?",
        "choix": [
          "La mémoire vive",
          "Le SSD",
          "La mémoire morte",
          "Le disque dur externe"
        ],
        "bonne": 0,
        "explication": "La mémoire vive garde seulement le travail en cours ; elle se vide à l'arrêt."
      },
      {
        "q": "Combien de valeurs différentes peut-on coder sur un octet ?",
        "choix": [
          "8",
          "128",
          "255",
          "256"
        ],
        "bonne": 3,
        "explication": "Un octet compte 8 bits, donc 2 puissance 8 = 256 valeurs, de 0 à 255."
      },
      {
        "q": "L'écriture binaire de 45 est :",
        "choix": [
          "110101",
          "101011",
          "101101",
          "100101"
        ],
        "bonne": 2,
        "explication": "45 = 32 + 8 + 4 + 1, soit 101101."
      },
      {
        "q": "Le nombre hexadécimal 4D vaut en décimal :",
        "choix": [
          "52",
          "413",
          "77",
          "64"
        ],
        "bonne": 2,
        "explication": "4 × 16 + 13 = 77, car D vaut 13."
      },
      {
        "q": "Lequel de ces éléments est à la fois un périphérique d'entrée et de sortie ?",
        "choix": [
          "Le scanner",
          "L'écran tactile",
          "Le haut-parleur",
          "Le clavier"
        ],
        "bonne": 1,
        "explication": "Il affiche (sortie) et reçoit les gestes de l'utilisateur (entrée)."
      },
      {
        "q": "Le rôle d'un système d'exploitation est surtout de :",
        "choix": [
          "gérer les ressources de la machine et relier matériel, applications et utilisateur",
          "rédiger des documents",
          "calculer les salaires",
          "naviguer sur Internet"
        ],
        "bonne": 0,
        "explication": "C'est un logiciel de base : il gère processeur, mémoire, fichiers, périphériques et comptes."
      },
      {
        "q": "Un fichier contient 50 000 fiches de 600 octets. Sa taille est de :",
        "choix": [
          "3 Mo",
          "300 Mo",
          "83 Mo",
          "30 Mo"
        ],
        "bonne": 3,
        "explication": "50 000 × 600 = 30 000 000 octets, soit 30 Mo."
      },
      {
        "q": "Pourquoi un disque de 500 Go affiche-t-il environ 465 dans Windows ?",
        "choix": [
          "Le disque est en partie défectueux",
          "Le fabricant garde 35 Go pour lui",
          "Les fichiers sont compressés",
          "Windows divise par 1 024 au lieu de 1 000 à chaque changement d'unité"
        ],
        "bonne": 3,
        "explication": "500 milliards d'octets divisés par 2 puissance 30 donnent environ 465,7."
      },
      {
        "q": "Quelle extension désigne un classeur Excel contenant des macros ?",
        "choix": [
          ".xlsx",
          ".accdb",
          ".xlsm",
          ".csv"
        ],
        "bonne": 2,
        "explication": "La lettre m signale les macros ; .xlsx ne peut pas en contenir."
      },
      {
        "q": "Un logiciel libre est un logiciel que l'on peut :",
        "choix": [
          "seulement utiliser pendant un mois",
          "utiliser, étudier, modifier et redistribuer",
          "installer uniquement dans une administration",
          "utiliser sans aucun coût dans tous les cas"
        ],
        "bonne": 1,
        "explication": "Libre décrit des droits, pas un prix : l'assistance et la formation peuvent être payantes."
      },
      {
        "q": "Le coût total de possession d'un poste comprend :",
        "choix": [
          "l'achat, les licences, l'entretien et l'énergie sur la durée d'usage",
          "le prix d'achat seulement",
          "le prix d'achat moins la TVA",
          "les seules dépenses de la première année"
        ],
        "bonne": 0,
        "explication": "On compare deux équipements sur toute leur durée d'usage, pas sur la facture d'achat."
      },
      {
        "q": "Combien de bits au minimum pour coder 1 200 articles différents ?",
        "choix": [
          "11",
          "10",
          "12",
          "8"
        ],
        "bonne": 0,
        "explication": "2 puissance 10 = 1 024 ne suffit pas ; 2 puissance 11 = 2 048 suffit."
      }
    ]
  },
  "2": {
    "titre": "Réseaux, Internet et sécurité des données",
    "description": "Réseau local, adresses IP, Internet, temps de transfert, cloud, cyberattaques, sauvegarde 3-2-1, lois 09-08 et 05-20 : cours S3 et exercices corrigés.",
    "resume": "## L'essentiel — Réseaux, Internet et sécurité\n\n- **Réseau** : équipements reliés pour échanger des données et partager des ressources ; LAN (local), WAN (étendu).\n- **Intranet** : personnel ; **extranet** : partenaires choisis ; **Internet** : tous.\n- **Client-serveur** : gestion centrale ; **poste à poste** : simple, pour quelques machines.\n- **Commutateur** : à l'intérieur d'un réseau ; **routeur** : entre deux réseaux ; **pare-feu** : filtre.\n- Adresse IPv4 : 32 bits ; masque 255.255.255.0 : $2^8 - 2 = 254$ machines.\n- **DNS** : traduit un nom de domaine en adresse IP ; HTTPS : échange chiffré, pas garantie d'honnêteté.\n- **Temps (s) = taille (Mo) × 8 ÷ débit (Mb/s)** ; un envoi utilise le débit **montant**.\n- Nuage : IaaS (machines), PaaS (plateforme), SaaS (logiciel).\n- Menaces : hameçonnage, rançongiciel, cheval de Troie, déni de service, erreur interne.\n- Sauvegarde **3-2-1** : 3 copies, 2 supports, 1 hors site.\n- Incrémentale : depuis la dernière sauvegarde ; différentielle : depuis la dernière complète.\n- Lois marocaines : **09-08** (données personnelles, CNDP), **07-03** (infractions informatiques), **05-20** (cybersécurité, DGSSI), **43-20** (signature électronique).",
    "exercices": "### Exercice 2 — Le bon équipement, le bon réseau\n\nAssociez chaque besoin à la bonne réponse et justifiez en une phrase.\n\n1. Relier les vingt postes d'une même salle de TP.\n2. Relier la salle de TP à Internet.\n3. Empêcher un poste extérieur d'ouvrir une session à distance.\n4. Donner au transporteur un accès limité au suivi des colis.\n5. Publier le règlement intérieur aux seuls salariés.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Un **commutateur** : il relie des machines du même réseau local.\n\n**2)** Un **routeur** : il relie deux réseaux différents, la salle et Internet.\n\n**3)** Un **pare-feu** : il bloque les communications non autorisées.\n\n**4)** Un **extranet** : l'accès est ouvert à un partenaire extérieur identifié, pour une partie seulement des données.\n\n**5)** Un **intranet** : le contenu est réservé au personnel.\n\n</details>\n\n### Exercice 3 — Temps de transfert\n\nOn prend 1 Go = 1 000 Mo.\n\n1. Combien de temps faut-il pour télécharger un fichier de 250 Mo à 40 Mb/s ?\n2. Une vidéo de 3 Go doit être envoyée en 10 minutes au plus. Quel débit montant faut-il ?\n3. Une étudiante de Béni Mellal a un forfait mobile de 12 Go par mois. Une heure de cours en visioconférence consomme 700 Mo. Combien d'heures entières peut-elle suivre ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** $250 \\times 8 / 40 = \\mathbf{50}$ secondes.\n\n**2)** 3 Go = 3 000 Mo = 24 000 mégabits. 10 minutes = 600 s. Débit : $24\\,000 / 600 = \\mathbf{40}$ Mb/s au minimum.\n\n**3)** $12\\,000 / 700 = 17{,}1$, soit **17 heures** entières. Ici on compare des Mo à des Mo : pas de multiplication par 8, car aucun débit n'intervient.\n\n</details>\n\n### Exercice 4 — Lire des adresses IP\n\nUne école privée de Salé utilise trois réseaux au masque 255.255.255.0. Voici cinq postes : A = 192.168.1.15 ; B = 192.168.2.15 ; C = 192.168.1.200 ; D = 192.168.3.7 ; E = 192.168.1.255.\n\n1. Quels postes sont dans le même réseau que A ?\n2. Un technicien a donné l'adresse E à un poste. Pourquoi est-ce impossible ?\n3. L'école veut raccorder 300 tablettes dans un seul réseau de ce type. Est-ce possible ?\n4. Écrivez 192 et 15 sur 8 bits.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Même partie réseau 192.168.1 : le poste **C**. B appartient au réseau 192.168.2 et D au réseau 192.168.3.\n\n**2)** Avec ce masque, l'adresse qui se termine par 255 est réservée à la **diffusion** (message envoyé à toutes les machines). L'adresse terminée par 0 est aussi réservée : elle désigne le réseau.\n\n**3)** Non : un tel réseau compte au plus **254** machines. Il faut deux réseaux, ou un masque plus large.\n\n**4)** $192 = 128 + 64$, donc **11000000**. $15 = 8 + 4 + 2 + 1$, donc **00001111**.\n\n</details>\n\n### Exercice 5 — Un plan de sauvegarde pour un cabinet dentaire\n\nUn cabinet dentaire de Meknès possède 60 Go de dossiers. Chaque jour, du lundi au samedi, 1,5 Go de données changent (des fichiers différents chaque jour). Une sauvegarde complète est faite le dimanche.\n\n1. Calculez le volume copié du lundi au samedi en incrémental, puis en différentiel.\n2. Le serveur tombe en panne le jeudi soir, après la sauvegarde. Quels jeux faut-il restaurer dans chaque cas ?\n3. Le cabinet garde aujourd'hui une seule copie sur une clé branchée au serveur. Critiquez, puis appliquez la règle 3-2-1.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Incrémental : $6 \\times 1{,}5 = \\mathbf{9}$ Go. Différentiel : $1{,}5 \\times (1 + 2 + 3 + 4 + 5 + 6) = 1{,}5 \\times 21 = \\mathbf{31{,}5}$ Go.\n\n**2)** Incrémental : la complète du dimanche + lundi + mardi + mercredi + jeudi, soit **5 jeux**, dans l'ordre. Différentiel : la complète + celle du jeudi, soit **2 jeux**.\n\n**3)** Une seule copie, au même endroit et toujours branchée : un vol, un incendie ou un rançongiciel détruit tout. Règle 3-2-1 : l'original sur le serveur, une copie sur un disque externe **débranché** après usage, et une copie chiffrée hors du cabinet (nuage ou autre local). Il faut aussi tester une restauration. Les dossiers médicaux sont des données **sensibles** : la loi 09-08 impose une protection renforcée.\n\n</details>\n\n### Exercice 6 — Sujet d'examen : serveur ou nuage ?\n\nUne société d'études de Rabat a 25 utilisateurs. **Solution A**, un serveur dans ses locaux : 42 000 DH à l'achat et 6 000 DH par an d'entretien. **Solution B**, le nuage : 55 DH par utilisateur et par mois.\n\n1. Exprimez le coût cumulé de chaque solution au bout de $n$ années.\n2. Au bout de combien de temps les coûts sont-ils égaux ?\n3. Quelle solution choisir pour un projet de 3 ans ? De 6 ans ?\n4. Citez deux avantages et deux risques du nuage, sans parler du prix.\n5. Un salarié reçoit un message : « Votre compte sera fermé, cliquez ici et donnez votre mot de passe. » De quoi s'agit-il et que doit-il faire ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** A : $42\\,000 + 6\\,000\\,n$. B : $55 \\times 25 \\times 12\\,n = 16\\,500\\,n$.\n\n**2)** $42\\,000 + 6\\,000\\,n = 16\\,500\\,n$, donc $n = 42\\,000 / 10\\,500 = \\mathbf{4}$ ans.\n\n**3)** À 3 ans : A = 60 000 DH et B = 49 500 DH, donc le **nuage**. À 6 ans : A = 78 000 DH et B = 99 000 DH, donc le **serveur**, à condition qu'il dure aussi longtemps sans remplacement.\n\n**4)** Avantages : accès depuis n'importe où, sauvegardes et mises à jour assurées par le prestataire. Risques : dépendance à la connexion et au prestataire, incertitude sur le lieu où sont les données.\n\n**5)** C'est un **hameçonnage**. Il ne clique pas, ne répond pas, vérifie l'adresse réelle de l'expéditeur et prévient le responsable informatique. S'il a déjà donné son mot de passe, il le change aussitôt et active la double authentification.\n\n</details>",
    "qcm": [
      {
        "q": "Quel équipement relie le réseau d'une agence à Internet ?",
        "choix": [
          "Le commutateur",
          "Le scanner",
          "Le routeur",
          "La carte mère"
        ],
        "bonne": 2,
        "explication": "Le routeur relie deux réseaux différents ; le commutateur relie les machines d'un même réseau."
      },
      {
        "q": "Un fichier de 600 Mo est téléchargé à 48 Mb/s. La durée est de :",
        "choix": [
          "12,5 secondes",
          "100 secondes",
          "80 secondes",
          "1 000 secondes"
        ],
        "bonne": 1,
        "explication": "600 × 8 ÷ 48 = 100 secondes."
      },
      {
        "q": "Le DNS sert à :",
        "choix": [
          "traduire un nom de domaine en adresse IP",
          "chiffrer les mots de passe",
          "sauvegarder les fichiers",
          "mesurer le débit"
        ],
        "bonne": 0,
        "explication": "C'est l'annuaire d'Internet."
      },
      {
        "q": "Avec le masque 255.255.255.0, un réseau peut compter au plus :",
        "choix": [
          "255 machines",
          "24 machines",
          "1 024 machines",
          "254 machines"
        ],
        "bonne": 3,
        "explication": "2 puissance 8 = 256 adresses, moins celle du réseau et celle de diffusion."
      },
      {
        "q": "Le web est :",
        "choix": [
          "un autre nom du réseau Internet",
          "un logiciel de Microsoft",
          "un réseau local sans fil",
          "un service qui fonctionne sur Internet"
        ],
        "bonne": 3,
        "explication": "Internet est le réseau ; le web, la messagerie et le transfert de fichiers en sont des services."
      },
      {
        "q": "Une entreprise loue un logiciel de comptabilité utilisable depuis un navigateur. C'est un service de type :",
        "choix": [
          "IaaS",
          "LAN",
          "SaaS",
          "FTP"
        ],
        "bonne": 2,
        "explication": "SaaS : le logiciel est fourni prêt à l'emploi."
      },
      {
        "q": "Un message imite une banque et demande un code reçu par SMS. C'est :",
        "choix": [
          "un déni de service",
          "un hameçonnage",
          "une sauvegarde différentielle",
          "un pare-feu"
        ],
        "bonne": 1,
        "explication": "L'attaquant se fait passer pour un organisme connu afin d'obtenir une donnée secrète."
      },
      {
        "q": "La règle 3-2-1 demande :",
        "choix": [
          "trois copies, deux supports, une copie hors du site",
          "trois supports, deux sites, une seule copie",
          "trois mots de passe pour deux comptes",
          "trois sauvegardes par jour"
        ],
        "bonne": 0,
        "explication": "La copie hors du site protège contre l'incendie, le vol et l'inondation."
      },
      {
        "q": "Une sauvegarde incrémentale copie ce qui a changé depuis :",
        "choix": [
          "la dernière sauvegarde, quelle qu'elle soit",
          "la dernière sauvegarde complète uniquement",
          "le début de l'année",
          "la dernière panne"
        ],
        "bonne": 0,
        "explication": "C'est la différentielle qui se réfère toujours à la dernière complète."
      },
      {
        "q": "Au Maroc, la protection des données personnelles relève de :",
        "choix": [
          "la loi 05-20 et de l'AMMC",
          "la loi 15-95 et du tribunal de commerce",
          "la loi 69-21 et de Bank Al-Maghrib",
          "la loi 09-08 et de la CNDP"
        ],
        "bonne": 3,
        "explication": "La CNDP veille au respect de la loi 09-08."
      },
      {
        "q": "Pour envoyer un fichier vers le nuage, le calcul utilise :",
        "choix": [
          "le débit descendant",
          "la somme des deux débits",
          "le débit montant",
          "la fréquence du processeur"
        ],
        "bonne": 2,
        "explication": "Montant pour envoyer, descendant pour recevoir."
      },
      {
        "q": "Un cadenas HTTPS dans le navigateur garantit :",
        "choix": [
          "que le vendeur est honnête",
          "que l'échange avec le site est chiffré",
          "que le site est marocain",
          "que le produit sera livré"
        ],
        "bonne": 1,
        "explication": "Un site frauduleux peut aussi utiliser HTTPS."
      },
      {
        "q": "Le principal défaut d'une organisation client-serveur est :",
        "choix": [
          "l'impossibilité de partager des fichiers",
          "la dépendance de tous les postes envers le serveur",
          "l'absence de gestion des droits",
          "le nombre limité à deux postes"
        ],
        "bonne": 1,
        "explication": "Une panne du serveur bloque l'ensemble des utilisateurs."
      }
    ]
  },
  "3": {
    "titre": "Traitement de texte et présentation : du rapport de stage au diaporama",
    "titreGoogle": "Word et PowerPoint pour le rapport de stage : cours S3",
    "description": "Styles, sommaire automatique, sections, publipostage, diaporama : monter un rapport de stage avec Word et PowerPoint. Cours S3 et exercices corrigés.",
    "resume": "## L'essentiel — Traitement de texte et présentation\n\n- On écrit d'abord, on met en forme ensuite : trois niveaux, **caractère, paragraphe, page et section**.\n- Le bouton **¶** montre les marques invisibles et explique les mises en page qui bougent.\n- **Style** : mise en forme enregistrée sous un nom ; le modifier change tous les éléments concernés.\n- Titre 1, 2, 3 : ils donnent le plan, la numérotation et le **sommaire automatique**.\n- **Saut de page** (Ctrl + Entrée) : change de page ; **saut de section** : change aussi marges, orientation ou pagination.\n- Pour une nouvelle pagination : désactiver **« Lier au précédent »**, puis « À partir de 1 ».\n- Légendes et renvois sont des **champs** : Ctrl + A puis **F9** pour tout mettre à jour.\n- Tableau complet = titre, unité, source.\n- **Publipostage** = document principal + source de données + champs de fusion.\n- Suivi des modifications : accepter ou refuser ; dépôt final en **PDF**.\n- Diaporama : **masque**, une idée par diapositive, six lignes au plus, environ 1 min 30 chacune.",
    "exercices": "### Exercice 2 — Choisir le bon outil\n\nPour chaque besoin, donnez l'outil du traitement de texte à utiliser.\n\n1. Commencer un chapitre en haut d'une nouvelle page.\n2. Mettre une seule page en paysage au milieu d'un document en portrait.\n3. Passer tous les titres de premier niveau en vert.\n4. Écrire « voir tableau 5 » et garder ce numéro exact.\n5. Voir les corrections proposées par un collègue.\n6. Expliquer un sigle sans alourdir la phrase.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Un **saut de page** (Ctrl + Entrée), ou mieux l'option « Saut de page avant » dans le style Titre 1.\n\n**2)** Deux **sauts de section** : un avant et un après la page, car l'orientation est un réglage de section.\n\n**3)** Modifier le **style Titre 1** : tous les titres suivent.\n\n**4)** Un **renvoi** vers la légende du tableau, mis à jour par F9.\n\n**5)** Le **suivi des modifications** de l'onglet Révision.\n\n**6)** Une **note de bas de page**.\n\n</details>\n\n### Exercice 3 — Un sommaire qui ne marche pas\n\nLe sommaire automatique de Salma présente trois défauts : (a) la partie II n'apparaît pas ; (b) une phrase entière du texte apparaît dans le sommaire ; (c) les numéros de page sont anciens. Expliquez chaque défaut et sa correction.\n\n<details><summary>Voir le corrigé</summary>\n\n**a)** Le titre de la partie II a été mis en gras à la main, au style Normal. Le sommaire ne lit que les **styles de titre** : appliquer Titre 1.\n\n**b)** Cette phrase porte par erreur un style de titre, souvent parce qu'on a tapé Entrée puis continué au même style. Lui appliquer le style **Normal**.\n\n**c)** Le sommaire est un champ qui n'a pas été recalculé : clic dans la table, **F9**, « Mettre à jour toute la table ». Après ces corrections, il faut refaire la mise à jour une dernière fois avant l'export en PDF.\n\n</details>\n\n### Exercice 4 — Publipostage pour une association\n\nUne association de quartier de Laâyoune veut écrire à ses 140 adhérents. Le classeur contient les colonnes Civilité, Nom, Quartier, Cotisation, Payé (oui ou non). La cotisation est de 150 DH ; 98 adhérents ont payé.\n\n1. Identifiez le document principal, la source de données et les champs.\n2. L'association veut relancer seulement ceux qui n'ont pas payé. Comment faire ? Combien de lettres seront produites ?\n3. Quel montant reste à encaisser ?\n4. Rédigez la phrase principale avec ses champs de fusion et une règle Si… Alors… Sinon pour la formule d'appel.\n5. La première ligne du classeur contient le titre « Liste des adhérents 2027 ». Quel problème cela pose-t-il ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Document principal : la lettre type. Source : le classeur Excel. Champs : Civilité, Nom, Quartier, Cotisation, Payé.\n\n**2)** Dans « Modifier la liste des destinataires », **filtrer** sur Payé égal à « non ». Lettres produites : $140 - 98 = \\mathbf{42}$.\n\n**3)** $42 \\times 150 = \\mathbf{6\\,300}$ DH.\n\n**4)** Règle : Si Civilité est égal à « Mme », Alors « Chère adhérente », Sinon « Cher adhérent ». Puis : « «Nom», votre cotisation annuelle de «Cotisation» DH n'est pas encore réglée. »\n\n**5)** Le logiciel lit la première ligne comme les **noms des champs**. Avec un titre à cet endroit, il ne trouve plus Civilité ni Nom. Il faut supprimer cette ligne, ou nommer une plage qui commence aux en-têtes.\n\n</details>\n\n### Exercice 5 — Refaire une diapositive\n\nUne diapositive de soutenance porte le titre « Analyse », 14 lignes de texte en taille 14, un tableau de 18 lignes, un fond photographique et cinq animations. L'étudiant a 23 diapositives pour 15 minutes.\n\n1. Relevez cinq défauts et proposez une correction pour chacun.\n2. Calculez le temps moyen par diapositive. Combien en garder ?\n3. Où placer le logo de la faculté pour qu'il apparaisse partout ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Titre vague → un titre qui énonce le message (« Trois clients font 60 % des ventes »). Quatorze lignes → six au plus. Taille 14 → 24 ou plus. Tableau de 18 lignes → un graphique, avec le tableau en annexe. Fond photographique et animations → fond uni contrasté, une animation utile au plus.\n\n**2)** $15 \\times 60 / 23 \\approx \\mathbf{39}$ secondes : trop peu pour expliquer une idée. À 1 min 30 chacune, garder $15 / 1{,}5 = \\mathbf{10}$ diapositives.\n\n**3)** Dans le **masque des diapositives** : il s'affiche sur toutes les pages et ne peut pas être déplacé par erreur.\n\n</details>\n\n### Exercice 6 — Sujet d'examen : organiser un document à trois\n\nTrois étudiants d'Errachidia préparent un dossier de 30 pages sur le tourisme oasien. Chacun écrit sa partie dans son propre fichier, avec sa police et sa numérotation. Ils veulent assembler le tout la veille du dépôt.\n\n1. Quels problèmes vont-ils rencontrer ? Citez-en quatre.\n2. Proposez une organisation dès le premier jour.\n3. Définissez style, section et champ, avec un exemple tiré de leur dossier.\n4. Dressez la liste des contrôles à faire avant l'export en PDF.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Polices et tailles différentes ; numérotation des titres qui recommence à 1 dans chaque partie ; légendes en double (trois « Tableau 1 ») ; bibliographies séparées ; perte de temps et risque d'écraser une version la veille du dépôt.\n\n**2)** Créer un **modèle commun** avec les styles, le plan et les marges. Partager un **fichier unique en ligne** avec historique des versions, chacun écrivant dans sa partie. Prévoir une fin de rédaction trois jours avant le dépôt et désigner une personne pour l'harmonisation.\n\n**3)** **Style** : ensemble de réglages nommé ; ici, Titre 2 pour « Les hébergements ». **Section** : partie du document qui a sa propre mise en page ; ici, la carte en paysage. **Champ** : élément calculé par le logiciel ; ici, le numéro de « Tableau 4 ».\n\n**4)** Champs mis à jour (Ctrl + A, F9) ; sommaire et liste des tableaux exacts ; modifications acceptées et commentaires supprimés ; pagination correcte dans chaque section ; tableaux avec titre, unité et source ; orthographe vérifiée ; PDF relu page par page.\n\n</details>",
    "qcm": [
      {
        "q": "Pour changer la couleur de tous les titres de premier niveau en une fois, il faut :",
        "choix": [
          "sélectionner chaque titre",
          "utiliser un saut de section",
          "changer la police du document",
          "modifier le style Titre 1"
        ],
        "bonne": 3,
        "explication": "Le style est défini une seule fois et s'applique à tous les titres qui le portent."
      },
      {
        "q": "Le sommaire automatique se construit à partir :",
        "choix": [
          "des mots en gras",
          "des sauts de page",
          "des styles de titre",
          "des notes de bas de page"
        ],
        "bonne": 2,
        "explication": "Un titre mis en gras à la main, au style Normal, n'apparaît pas."
      },
      {
        "q": "Mettre une seule page en paysage demande :",
        "choix": [
          "un saut de page avant la page",
          "un saut de section avant et après la page",
          "une nouvelle police",
          "un en-tête différent"
        ],
        "bonne": 1,
        "explication": "L'orientation est un réglage de section."
      },
      {
        "q": "Quelle touche met à jour un sommaire ou un renvoi sélectionné ?",
        "choix": [
          "F9",
          "F4",
          "F1",
          "Échap"
        ],
        "bonne": 0,
        "explication": "F9 recalcule les champs ; Ctrl + A avant F9 traite tout le document."
      },
      {
        "q": "Dans un publipostage, la source de données est :",
        "choix": [
          "la liste des destinataires, une ligne par personne",
          "la lettre type",
          "l'imprimante",
          "le modèle de diapositive"
        ],
        "bonne": 0,
        "explication": "Le document principal contient le texte commun et les champs."
      },
      {
        "q": "Pour numéroter le corps d'un rapport à partir de 1 après des pages en chiffres romains, il faut :",
        "choix": [
          "un simple saut de page",
          "taper les numéros à la main",
          "supprimer la page de garde",
          "un saut de section et la désactivation de « Lier au précédent »"
        ],
        "bonne": 3,
        "explication": "Sans cette désactivation, les deux sections gardent le même pied de page."
      },
      {
        "q": "Le bouton ¶ sert à :",
        "choix": [
          "insérer une formule",
          "créer un paragraphe en gras",
          "afficher les marques invisibles du document",
          "supprimer les espaces"
        ],
        "bonne": 2,
        "explication": "On voit alors les retours, espaces, tabulations et sauts."
      },
      {
        "q": "Un tableau de rapport est complet s'il porte :",
        "choix": [
          "une couleur vive et une ombre",
          "un titre, une unité et une source",
          "au moins dix lignes",
          "une animation"
        ],
        "bonne": 1,
        "explication": "Le lecteur doit comprendre le tableau sans lire le texte autour."
      },
      {
        "q": "Dans un diaporama, le logo présent sur toutes les pages se place :",
        "choix": [
          "dans chaque diapositive, à la main",
          "dans le masque des diapositives",
          "dans les commentaires",
          "dans le mode présentateur"
        ],
        "bonne": 1,
        "explication": "Le masque joue pour le diaporama le rôle des styles pour le texte."
      },
      {
        "q": "Pour une soutenance de 15 minutes, un bon ordre de grandeur est de :",
        "choix": [
          "10 diapositives",
          "2 diapositives",
          "30 diapositives",
          "45 diapositives"
        ],
        "bonne": 0,
        "explication": "On compte environ une minute et demie par diapositive."
      },
      {
        "q": "Le meilleur format pour déposer la version finale d'un rapport est :",
        "choix": [
          "le .docx avec suivi des modifications",
          "le .txt",
          "le .xlsx",
          "le PDF"
        ],
        "bonne": 3,
        "explication": "Le PDF garde la même apparence sur tous les ordinateurs."
      },
      {
        "q": "Un renvoi vers « Tableau 3 » inséré automatiquement :",
        "choix": [
          "ne change jamais",
          "supprime le tableau visé",
          "s'adapte si un tableau est ajouté avant, après mise à jour",
          "fonctionne seulement dans les notes"
        ],
        "bonne": 2,
        "explication": "C'est un champ lié à la légende du tableau."
      },
      {
        "q": "Pour aligner deux colonnes de texte, la bonne pratique est d'utiliser :",
        "choix": [
          "la barre d'espace",
          "des retours à la ligne",
          "une tabulation ou un tableau",
          "des points"
        ],
        "bonne": 2,
        "explication": "Les espaces n'ont pas la même largeur selon la police : l'alignement se défait."
      }
    ]
  },
  "4": {
    "titre": "Excel : cellules, formules et références",
    "description": "Formules Excel, références relatives, absolues et mixtes, fonctions de base, pourcentages, messages d'erreur : cours S3 et exercices corrigés en DH.",
    "resume": "## L'essentiel — Excel : formules et références\n\n- Classeur → feuilles → cellules ; une plage `B3:D8` compte 3 × 6 = 18 cellules.\n- Texte à gauche, nombre et date à droite ; `3/12` est une **date**, `=3/12` vaut 0,25.\n- Toute formule commence par **=** ; priorité : parenthèses, puissance, × et ÷, + et −.\n- `B1` relative ; <code>&#36;B&#36;1</code> absolue ; <code>&#36;B1</code> colonne fixe ; <code>B&#36;1</code> ligne fixe ; touche **F4**.\n- Tableau à double entrée : une seule formule, <code>=&#36;A4*B&#36;3</code>.\n- `A1:A5` = cinq cellules ; `A1;A5` = deux cellules.\n- `NB` compte les nombres, `NBVAL` les cellules non vides ; `MOYENNE` ignore les vides mais compte les zéros.\n- Part : <code>=D4/&#36;D&#36;8</code> ; variation : `=C2/B2-1` ; taux annuel moyen : `=(Vf/Vi)^(1/n)-1`.\n- Le **format** change l'affichage ; `ARRONDI` change la valeur.\n- `#DIV/0!` division par zéro ; `#NOM?` nom mal écrit ; `#VALEUR!` calcul sur du texte ; `#REF!` cellule supprimée ; `#####` colonne étroite.\n- Autre feuille : `=Janvier!D8` ; protection : déverrouiller la saisie, puis protéger la feuille.",
    "exercices": "### Exercice 2 — Prévoir le résultat d'une formule\n\nLes cellules contiennent : A1 = 10 ; A2 = 4 ; A3 = « Fès » ; A4 vide ; A5 = 0 ; A6 = 6. Donnez le résultat de chaque formule.\n\n1. `=A1-A2*2`\n2. `=(A1-A2)*2`\n3. `=A1/A5`\n4. `=A1+A3`\n5. `=NB(A1:A6)` et `=NBVAL(A1:A6)`\n6. `=MOYENNE(A1:A6)` et `=SOMME(A1;A6)`\n7. `=A1<>A2`\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** $10 - 8 = \\mathbf{2}$ : la multiplication passe avant la soustraction.\n\n**2)** $6 \\times 2 = \\mathbf{12}$.\n\n**3)** **#DIV/0!** : A5 vaut 0.\n\n**4)** **#VALEUR!** : on ne peut pas additionner un texte.\n\n**5)** `NB` = **4** (10, 4, 0 et 6) ; `NBVAL` = **5** (le texte compte, la cellule vide non).\n\n**6)** Moyenne : $(10 + 4 + 0 + 6)/4 = \\mathbf{5}$. `SOMME(A1;A6)` additionne seulement deux cellules : **16**.\n\n**7)** **VRAI**, car 10 est différent de 4.\n\n</details>\n\n### Exercice 3 — Recopier une formule\n\nDonnez la formule obtenue après recopie.\n\n1. `=A1*B1` écrite en C1, recopiée en C4.\n2. <code>=A1*&#36;B&#36;1</code> écrite en C1, recopiée en D3.\n3. <code>=&#36;A2+B&#36;1</code> écrite en C2, recopiée en E6.\n4. `=SOMME(B2:B5)` écrite en B6, recopiée en D6.\n5. `=A1+TVA` écrite en B1, recopiée en C2 (TVA est le nom de la cellule F1).\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Trois lignes plus bas : `=A4*B4`.\n\n**2)** Une colonne à droite et deux lignes plus bas : <code>=B3*&#36;B&#36;1</code>.\n\n**3)** Deux colonnes à droite et quatre lignes plus bas. Dans <code>&#36;A2</code>, seule la ligne bouge ; dans <code>B&#36;1</code>, seule la colonne bouge : <code>=&#36;A6+D&#36;1</code>.\n\n**4)** Deux colonnes à droite : `=SOMME(D2:D5)`.\n\n**5)** `=B2+TVA` : un nom ne bouge jamais, il se comporte comme une référence absolue.\n\n</details>\n\n### Exercice 4 — Une grille de tarifs\n\nUne société de location de voitures de Dakhla fixe ses prix. Le tarif journalier est en ligne 3 : B3 = 250 (citadine), C3 = 400 (berline), D3 = 650 (4 × 4). Le nombre de jours est en colonne A : A4 = 1, A5 = 3, A6 = 7. La remise par durée est en colonne F : F4 = 0 %, F5 = 5 %, F6 = 10 %.\n\n1. Écrivez en B4 une seule formule, recopiable dans B4:D6, qui donne le prix de la location après remise.\n2. Calculez les neuf prix.\n3. Quelle formule donne l'économie réalisée sur une berline louée 7 jours ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** <code>=B&#36;3*&#36;A4*(1-&#36;F4)</code>. Le tarif reste en ligne 3 ; la durée reste en colonne A ; la remise reste en colonne F.\n\n**2)** Les prix en DH :\n\n| Jours | Citadine | Berline | 4 × 4 |\n|:--:|---:|---:|---:|\n| 1 | 250 | 400 | 650 |\n| 3 | 712,50 | 1 140 | 1 852,50 |\n| 7 | 1 575 | 2 520 | 4 095 |\n\nExemple : berline, 3 jours : $400 \\times 3 \\times 0{,}95 = 1\\,140$.\n\n**3)** `=C3*A6*F6`, soit $400 \\times 7 \\times 0{,}10 = \\mathbf{280}$ DH.\n\n</details>\n\n### Exercice 5 — Parts et évolutions des ventes\n\nUne entreprise de dattes d'Errachidia a vendu (en tonnes) : Medjoul 48 en 2025 et 60 en 2026 ; Boufeggous 75 et 69 ; Bouskri 27 et 36. Les variétés sont en A3:A5, 2025 en B, 2026 en C, les totaux en ligne 6.\n\n1. Écrivez les formules du total 2025, de la part de la première variété en 2026 (à recopier) et de son taux de variation (à recopier).\n2. Calculez ces résultats pour les trois variétés et le total.\n3. Le directeur additionne les trois taux de variation et annonce la hausse totale. Pourquoi est-ce faux ?\n4. Les ventes totales étaient de 120 tonnes en 2022. Calculez le taux de croissance annuel moyen entre 2022 et 2026.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** B6 : `=SOMME(B3:B5)`. D3 (part 2026) : <code>=C3/&#36;C&#36;6</code>. E3 (variation) : `=C3/B3-1`.\n\n**2)** Totaux : 150 tonnes en 2025 et 165 en 2026.\n\n| Variété | 2025 | 2026 | Part 2026 | Variation |\n|---|---:|---:|---:|---:|\n| Medjoul | 48 | 60 | 36,4 % | + 25 % |\n| Boufeggous | 75 | 69 | 41,8 % | − 8 % |\n| Bouskri | 27 | 36 | 21,8 % | + 33,3 % |\n| **Total** | **150** | **165** | **100 %** | **+ 10 %** |\n\n**3)** Les taux portent sur des bases différentes : ils ne s'additionnent pas. La hausse totale se calcule sur les totaux : $165 / 150 - 1 = 10$ %. La somme des taux donnerait 50,3 %, un chiffre sans signification.\n\n**4)** Quatre années séparent 2022 et 2026 : `=(165/120)^(1/4)-1` $= 1{,}375^{0{,}25} - 1 \\approx \\mathbf{8{,}29}$ % par an.\n\n</details>\n\n### Exercice 6 — Sujet d'examen : une feuille pleine d'erreurs\n\nUne stagiaire a construit ce tableau. Le taux de TVA (20 %) est en B1.\n\n| Cellule | Contenu | Affichage |\n|---|---|---|\n| C4 | `=A4*B4` avec A4 = « Stylo » et B4 = 12 | #VALEUR! |\n| C5 | `=SOME(B4:B9)` | #NOM? |\n| C6 | `=B6*(1+B2)` recopiée depuis C5, B6 = 300 et B2 vide | 300 |\n| C7 | `=B7/B9`, B9 vide | #DIV/0! |\n| C8 | 12.50 aligné à gauche | 12.50 |\n| C10 | `=SOMME(C4:C10)` | Avertissement |\n\n1. Expliquez chaque cas et donnez la correction.\n2. Lequel de ces cas est le plus dangereux ? Pourquoi ?\n3. Comment empêcher la saisie d'un taux de TVA de 200 % en B1 ?\n4. Comment protéger les formules en laissant les quantités modifiables ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** **C4** : on multiplie un texte ; il faut viser la quantité et le prix. **C5** : la fonction s'écrit `SOMME`. **C6** : le taux n'était pas figé ; écrire <code>=B6*(1+&#36;B&#36;1)</code>, soit **360**. **C7** : le diviseur est vide ; compléter B9 ou écrire `=SI(B9=0;\"\";B7/B9)`. **C8** : avec un point, la saisie est un texte ; taper 12,50. **C10** : la somme contient sa propre cellule, c'est une **référence circulaire** ; écrire `=SOMME(C4:C9)`.\n\n**2)** **C6** : la cellule affiche un nombre plausible, 300, sans message. Les autres erreurs se voient, celle-ci passe dans la facture.\n\n**3)** Données › **Validation des données** : décimal compris entre 0 et 0,2, avec un message d'alerte.\n\n**4)** Sélectionner les quantités, Format de cellule › Protection, décocher **Verrouillée**, puis Révision › **Protéger la feuille**.\n\n</details>",
    "qcm": [
      {
        "q": "La saisie 3/12 dans une cellule Standard est interprétée comme :",
        "choix": [
          "une date",
          "la fraction un quart",
          "le nombre 0,25",
          "une erreur"
        ],
        "bonne": 0,
        "explication": "Sans le signe égal, Excel lit le 3 décembre."
      },
      {
        "q": "Combien de cellules contient la plage B3:D8 ?",
        "choix": [
          "10",
          "15",
          "12",
          "18"
        ],
        "bonne": 3,
        "explication": "3 colonnes (B, C, D) × 6 lignes (3 à 8) = 18."
      },
      {
        "q": "Le résultat de =2+3*4^2 est :",
        "choix": [
          "80",
          "146",
          "50",
          "400"
        ],
        "bonne": 2,
        "explication": "4 puissance 2 = 16, puis 3 × 16 = 48, puis + 2 = 50."
      },
      {
        "q": "Quelle fonction compte les cellules non vides, textes compris ?",
        "choix": [
          "NB",
          "NBVAL",
          "SOMME",
          "NB.VIDE"
        ],
        "bonne": 1,
        "explication": "NB ne compte que les nombres."
      },
      {
        "q": "La formule =A1*B1, écrite en C1, est recopiée en D3. D3 contient :",
        "choix": [
          "=A3*B3",
          "=B3*C3",
          "=B1*C1",
          "=A1*B1"
        ],
        "bonne": 1,
        "explication": "Une colonne à droite et deux lignes plus bas pour chaque référence relative."
      },
      {
        "q": "Pour figer uniquement la ligne d'une référence, on place le dollar :",
        "choix": [
          "devant le chiffre",
          "devant la lettre",
          "devant la lettre et le chiffre",
          "à la fin de la formule"
        ],
        "bonne": 0,
        "explication": "Le dollar protège ce qui est écrit juste après lui."
      },
      {
        "q": "Un tableau affiche ##### dans une cellule. Il faut :",
        "choix": [
          "corriger le nom de la fonction",
          "supprimer la ligne",
          "remplacer les zéros",
          "élargir la colonne"
        ],
        "bonne": 3,
        "explication": "La colonne est trop étroite pour le nombre ou la date."
      },
      {
        "q": "Les notes sont 10, 14, une cellule vide et 0. La fonction MOYENNE renvoie :",
        "choix": [
          "6",
          "12",
          "8",
          "24"
        ],
        "bonne": 2,
        "explication": "(10 + 14 + 0) ÷ 3 = 8 : la cellule vide est ignorée, le zéro compte."
      },
      {
        "q": "Une cellule contient 0,256 et affiche 26 %. Si on la multiplie par 1 000, on obtient :",
        "choix": [
          "260",
          "26 000",
          "256",
          "25,6"
        ],
        "bonne": 2,
        "explication": "Le format ne change pas la valeur utilisée dans les calculs."
      },
      {
        "q": "Le message #NOM? signale le plus souvent :",
        "choix": [
          "une division par zéro",
          "un nom de fonction mal écrit ou un texte sans guillemets",
          "une colonne trop étroite",
          "une valeur introuvable"
        ],
        "bonne": 1,
        "explication": "Excel ne reconnaît pas le mot utilisé dans la formule."
      },
      {
        "q": "Le chiffre d'affaires passe de 80 000 à 92 000 DH. Le taux de variation est de :",
        "choix": [
          "15 %",
          "13 %",
          "12 %",
          "87 %"
        ],
        "bonne": 0,
        "explication": "92 000 ÷ 80 000 − 1 = 0,15."
      },
      {
        "q": "La formule =SOMME(A1;A5) additionne :",
        "choix": [
          "cinq cellules",
          "quatre cellules",
          "toute la colonne A",
          "deux cellules"
        ],
        "bonne": 3,
        "explication": "Le point-virgule sépare deux arguments ; les deux-points désignent une plage."
      },
      {
        "q": "Pour qu'un verrouillage de cellule soit effectif, il faut :",
        "choix": [
          "enregistrer en PDF",
          "nommer la cellule",
          "masquer la barre de formule",
          "protéger la feuille"
        ],
        "bonne": 3,
        "explication": "Les cellules sont verrouillées par défaut, mais le verrou n'agit qu'après la protection."
      },
      {
        "q": "Une cellule nommée TVA et utilisée dans une formule recopiée :",
        "choix": [
          "se décale vers le bas",
          "se décale vers la droite",
          "désigne toujours la même cellule",
          "renvoie une erreur après la recopie"
        ],
        "bonne": 2,
        "explication": "Un nom se comporte comme une référence absolue."
      }
    ]
  },
  "5": {
    "titre": "Excel : fonctions conditionnelles, texte et dates",
    "description": "SI, ET, OU, SI imbriqués, NB.SI, SOMME.SI, SOMME.SI.ENS, fonctions texte et dates sur Excel : cours S3 et exercices corrigés (primes, factures).",
    "resume": "## L'essentiel — Fonctions conditionnelles, texte et dates\n\n- <code>=SI(test;<wbr>valeur_si_vrai;<wbr>valeur_si_faux)</code> ; textes entre guillemets, nombres sans guillemets.\n- « Au moins », « à partir de » → `>=` ; « plus de » → `>`.\n- `ET` : toutes les conditions ; `OU` : au moins une ; elles se placent **dans** le SI.\n- SI imbriqués : pour $k$ cas, $k-1$ SI, en partant du seuil le plus haut (ou du plus bas), dans l'ordre.\n- `=NB.SI(plage;critère)` compte ; critère entre guillemets : `\">=5000\"`, `\"Oujda\"`, `\"A*\"`.\n- <code>=SOMME.SI(plage_critère;<wbr>critère;<wbr>plage_somme)</code> ; `MOYENNE.SI` a la même structure.\n- <code>=SOMME.SI.ENS(plage_somme;<wbr>plage1;<wbr>critère1;<wbr>plage2;<wbr>critère2)</code> : la somme vient **en premier**.\n- Comparer à une cellule : `\">=\"&H1`.\n- Texte : `GAUCHE`, `DROITE`, `STXT`, `NBCAR`, `NOMPROPRE`, `SUPPRESPACE` ; assemblage par `&` ; `CNUM` rend un nombre.\n- Dates : `=D2+60` (échéance), `MOIS.DECALER`, `FIN.MOIS`, `AUJOURDHUI()`, `DATEDIF(début;fin;\"y\")`.\n- Retard sans valeur négative : `=MAX(0;arrêté-échéance)`.",
    "exercices": "### Exercice 2 — Traduire des règles\n\nÉcrivez la formule de chaque règle. Le montant est en B2, la ville en C2, l'âge en D2.\n\n1. Livraison gratuite à partir de 600 DH, sinon 35 DH.\n2. Afficher « Local » si la ville est Kénitra, sinon « Extérieur ».\n3. Entrée d'un musée : 10 DH pour les moins de 12 ans **ou** les 60 ans et plus, 30 DH pour les autres.\n4. Remise de 8 % si le montant dépasse 2 000 DH **et** si la ville est Kénitra, sinon aucune remise.\n5. Calculez le résultat des formules 1 et 4 pour 600 DH, puis pour 2 500 DH, à Kénitra.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** `=SI(B2>=600;0;35)`\n\n**2)** <code>=SI(C2=&quot;Kénitra&quot;;<wbr>&quot;Local&quot;;<wbr>&quot;Extérieur&quot;)</code>\n\n**3)** <code>=SI(OU(D2&lt;12;<wbr>D2&gt;=60);<wbr>10;<wbr>30)</code>\n\n**4)** <code>=SI(ET(B2&gt;2000;<wbr>C2=&quot;Kénitra&quot;);<wbr>B2*8%;<wbr>0)</code>\n\n**5)** À 600 DH : livraison **0 DH**, car la borne est incluse ; remise **0 DH**. À 2 500 DH : livraison 0 DH et remise $2\\,500 \\times 8\\ \\% = \\mathbf{200}$ DH.\n\n</details>\n\n### Exercice 3 — Lire une formule imbriquée\n\nLa commission d'un vendeur dépend de ses ventes, en B2 : <code>=SI(B2&lt;20000;<wbr>B2*2%;<wbr>SI(B2&lt;50000;<wbr>B2*3%;<wbr>B2*4%))</code>.\n\n1. Écrivez la règle en français.\n2. Calculez la commission pour 15 000, 20 000, 49 000 et 50 000 DH.\n3. Un vendeur à 49 000 DH retarde une vente. Est-ce logique, au vu du barème ?\n4. Réécrivez la formule en commençant par le seuil le plus haut.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Moins de 20 000 DH de ventes : 2 %. De 20 000 à moins de 50 000 DH : 3 %. À partir de 50 000 DH : 4 %. Le taux s'applique à **toutes** les ventes.\n\n**2)** $15\\,000 \\times 2\\ \\% = \\mathbf{300}$ DH ; $20\\,000 \\times 3\\ \\% = \\mathbf{600}$ DH ; $49\\,000 \\times 3\\ \\% = \\mathbf{1\\,470}$ DH ; $50\\,000 \\times 4\\ \\% = \\mathbf{2\\,000}$ DH.\n\n**3)** Non, au contraire : à 50 000 DH, il gagne 530 DH de plus. Le barème pousse à **atteindre** le seuil avant la fin du mois. Une fois le seuil franchi, le vendeur peut en revanche reporter une vente au mois suivant pour s'en rapprocher de nouveau.\n\n**4)** <code>=SI(B2&gt;=50000;<wbr>B2*4%;<wbr>SI(B2&gt;=20000;<wbr>B2*3%;<wbr>B2*2%))</code>\n\n</details>\n\n### Exercice 4 — Un état de stock\n\nUne droguerie de Larache suit ses articles en lignes 2 à 7 : A = article, B = famille, C = stock, D = stock minimum, E = prix d'achat.\n\n| Article | Famille | Stock | Minimum | Prix |\n|---|---|---:|---:|---:|\n| Javel 5 L | Entretien | 12 | 20 | 18 |\n| Peinture 10 kg | Peinture | 9 | 5 | 210 |\n| Savon noir | Entretien | 40 | 25 | 15 |\n| Pinceau | Peinture | 6 | 15 | 12 |\n| Lessive 3 kg | Entretien | 0 | 10 | 46 |\n| Vernis 1 L | Peinture | 14 | 8 | 65 |\n\n1. En F2 : afficher « Rupture » si le stock est nul, « À commander » s'il est inférieur au minimum, « Correct » sinon.\n2. En G2 : la valeur du stock. Calculez la valeur totale.\n3. Écrivez les formules qui donnent le nombre d'articles à commander, la valeur du stock de la famille Peinture et le nombre d'articles Entretien en stock (stock supérieur à 0).\n4. Donnez tous les résultats.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** <code>=SI(C2=0;<wbr>&quot;Rupture&quot;;<wbr>SI(C2&lt;D2;<wbr>&quot;À commander&quot;;<wbr>&quot;Correct&quot;))</code>. Le test « égal à 0 » vient en premier, sinon la lessive serait classée « À commander ».\n\n**2)** `=C2*E2`. Valeurs : 216 ; 1 890 ; 600 ; 72 ; 0 ; 910. Total : **3 688 DH**.\n\n**3)** <code>=NB.SI(F2:F7;<wbr>&quot;À commander&quot;)</code> ; <code>=SOMME.SI(B2:B7;<wbr>&quot;Peinture&quot;;<wbr>G2:G7)</code> ; <code>=NB.SI.ENS(B2:B7;<wbr>&quot;Entretien&quot;;<wbr>C2:C7;<wbr>&quot;&gt;0&quot;)</code>.\n\n**4)** États : À commander, Correct, Correct, À commander, Rupture, Correct. Donc **2** articles à commander. Peinture : $1\\,890 + 72 + 910 = \\mathbf{2\\,872}$ DH. Entretien en stock : **2** (javel et savon noir).\n\n</details>\n\n### Exercice 5 — Codes, noms et échéances\n\nDans un fichier de Taza, A2 contient `CL-TAZ-0087`, B2 « el fassi », C2 « nadia » et D2 la date de facture 10/02/2027.\n\n1. Écrivez la formule qui extrait la ville `TAZ`, puis celle qui extrait le numéro sous forme de nombre.\n2. Affichez « Nadia El Fassi » dans une seule cellule.\n3. Calculez l'échéance à 60 jours. Le client paie le 30/04/2027 : quel est le retard ?\n4. Expliquez pourquoi `=DROITE(A2;4)+1` fonctionne alors que `=SOMME(DROITE(A2;4);1)` est moins sûr, et donnez l'écriture propre.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** `=STXT(A2;4;3)` : on part du 4e caractère et on en prend 3. `=CNUM(DROITE(A2;4))` renvoie **87**.\n\n**2)** `=NOMPROPRE(C2&\" \"&B2)`. L'espace entre guillemets sépare les deux mots.\n\n**3)** `=D2+60` : il reste 18 jours en février et 31 en mars, soit 49, puis 11 jours en avril. Échéance : **11/04/2027**. Retard : du 11 au 30 avril, **19 jours**.\n\n**4)** L'opérateur + convertit le texte « 0087 » en nombre au passage, alors qu'une fonction peut ignorer un texte lu dans une cellule. L'écriture propre convertit clairement : `=CNUM(DROITE(A2;4))+1`, soit 88.\n\n</details>\n\n### Exercice 6 — Sujet d'examen : l'état des clients\n\nUne imprimerie de Rabat dispose des factures suivantes (lignes 2 à 8) : A = client, B = ville, C = date, D = montant, E = réglé.\n\n| Client | Ville | Date | Montant | Réglé |\n|---|---|---|---:|---:|\n| Atlas Éditions | Rabat | 04/01/2027 | 14 000 | 14 000 |\n| Lycée Ibn Rochd | Salé | 11/01/2027 | 6 500 | 0 |\n| Pharmacie Hana | Rabat | 25/01/2027 | 2 200 | 1 000 |\n| Atlas Éditions | Rabat | 08/02/2027 | 9 800 | 0 |\n| Club Nautique | Salé | 19/02/2027 | 3 600 | 3 600 |\n| Pharmacie Hana | Rabat | 05/03/2027 | 1 900 | 0 |\n| Lycée Ibn Rochd | Salé | 12/03/2027 | 7 000 | 3 500 |\n\n1. En F2 (reste dû) et G2 (état : « Soldée », « Partielle » ou « Impayée »), écrivez les formules.\n2. Remplissez F et G. Calculez le total dû.\n3. Écrivez les formules et résultats : total facturé à Rabat ; reste dû par Pharmacie Hana ; nombre de factures impayées à Salé.\n4. La date d'arrêté est le 31/03/2027, en I1. L'échéance est à 60 jours. En H2, écrivez la formule du retard en jours pour les factures non soldées. Quelles factures sont en retard et de combien ?\n5. Calculez le taux de recouvrement (total réglé ÷ total facturé).\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** F2 : `=D2-E2`. G2 : <code>=SI(F2=0;<wbr>&quot;Soldée&quot;;<wbr>SI(E2=0;<wbr>&quot;Impayée&quot;;<wbr>&quot;Partielle&quot;))</code>.\n\n**2)** Reste dû : 0 ; 6 500 ; 1 200 ; 9 800 ; 0 ; 1 900 ; 3 500. États : Soldée, Impayée, Partielle, Impayée, Soldée, Impayée, Partielle. Total dû : `=SOMME(F2:F8)` → **22 900 DH**.\n\n**3)** Rabat : <code>=SOMME.SI(B2:B8;<wbr>&quot;Rabat&quot;;<wbr>D2:D8)</code> → $14\\,000 + 2\\,200 + 9\\,800 + 1\\,900 = \\mathbf{27\\,900}$ DH. Pharmacie Hana : <code>=SOMME.SI(A2:A8;<wbr>&quot;Pharmacie Hana&quot;;<wbr>F2:F8)</code> → **3 100 DH**. Impayées à Salé : <code>=NB.SI.ENS(B2:B8;<wbr>&quot;Salé&quot;;<wbr>G2:G8;<wbr>&quot;Impayée&quot;)</code> → **1**.\n\n**4)** H2 : <code>=SI(F2=0;<wbr>0;<wbr>MAX(0;<wbr>&#36;I&#36;1-(C2+60)))</code>. Échéances : 12/03 pour le lycée (11/01), 26/03 pour la pharmacie (25/01), 09/04 pour Atlas (08/02). Au 31 mars : le **lycée a 19 jours** de retard et la **pharmacie 5 jours**. Les autres factures non soldées ne sont pas échues.\n\n**5)** Total facturé : 45 000 DH ; total réglé : 22 100 DH. Taux : $22\\,100 / 45\\,000 = \\mathbf{49{,}1}$ %.\n\n</details>",
    "qcm": [
      {
        "q": "« Remise de 5 % à partir de 1 000 DH » s'écrit, avec le montant en B2 :",
        "choix": [
          "=SI(B2>1000;B2*5%;0)",
          "=SI(B2>=1000;B2*5%;0)",
          "=SI(B2<=1000;B2*5%;0)",
          "=SI(B2=1000;B2*5%;0)"
        ],
        "bonne": 1,
        "explication": "« À partir de » inclut la borne."
      },
      {
        "q": "Combien de fonctions SI faut-il pour distinguer 6 cas ?",
        "choix": [
          "5",
          "6",
          "3",
          "7"
        ],
        "bonne": 0,
        "explication": "Le dernier cas est le « sinon » du dernier SI."
      },
      {
        "q": "La fonction ET renvoie VRAI si :",
        "choix": [
          "au moins une condition est vraie",
          "aucune condition n'est vraie",
          "la première condition est vraie",
          "toutes les conditions sont vraies"
        ],
        "bonne": 3,
        "explication": "Une seule condition fausse suffit à renvoyer FAUX."
      },
      {
        "q": "Dans SOMME.SI, la plage à additionner est :",
        "choix": [
          "le premier argument",
          "le deuxième argument",
          "le troisième argument",
          "toujours la colonne A"
        ],
        "bonne": 2,
        "explication": "Où chercher ; quoi chercher ; quoi additionner."
      },
      {
        "q": "Dans SOMME.SI.ENS, la plage à additionner est :",
        "choix": [
          "le dernier argument",
          "le deuxième argument",
          "le premier argument",
          "facultative"
        ],
        "bonne": 2,
        "explication": "C'est l'inverse de SOMME.SI."
      },
      {
        "q": "Une cellule A2 contient CL-TAZ-0087. La formule =STXT(A2;4;3) renvoie :",
        "choix": [
          "CL-",
          "TAZ",
          "0087",
          "AZ-"
        ],
        "bonne": 1,
        "explication": "On prend 3 caractères à partir du quatrième."
      },
      {
        "q": "Une facture du 12 janvier 2027 à 60 jours arrive à échéance le :",
        "choix": [
          "13 mars 2027",
          "12 mars 2027",
          "11 mars 2027",
          "14 mars 2027"
        ],
        "bonne": 0,
        "explication": "19 jours en janvier, 28 en février, puis 13 jours en mars."
      },
      {
        "q": "La formule =SI(A1>10;Bien;Faible) affiche #NOM? parce que :",
        "choix": [
          "la parenthèse manque",
          "le seuil est trop bas",
          "la cellule A1 est vide",
          "les textes ne sont pas entre guillemets"
        ],
        "bonne": 3,
        "explication": "Sans guillemets, Excel cherche des noms définis « Bien » et « Faible »."
      },
      {
        "q": "Pour compter les montants supérieurs à la valeur de H1, le critère s'écrit :",
        "choix": [
          "\">H1\"",
          ">H1",
          "\"H1>\"",
          "\">\"&H1"
        ],
        "bonne": 3,
        "explication": "Le signe est un texte, assemblé à la valeur de la cellule par &."
      },
      {
        "q": "DATEDIF du 15/09/2014 au 31/12/2026 avec \"y\" renvoie :",
        "choix": [
          "13",
          "11",
          "12",
          "4 490"
        ],
        "bonne": 2,
        "explication": "On compte les années révolues : 12 ans au 15/09/2026."
      },
      {
        "q": "Avec MAX(0;arrêté − échéance), une facture non échue affiche :",
        "choix": [
          "un nombre négatif",
          "0",
          "une erreur",
          "la date d'échéance"
        ],
        "bonne": 1,
        "explication": "MAX choisit 0 quand la différence est négative."
      },
      {
        "q": "Pour réunir le prénom en A2 et le nom en B2 avec un espace :",
        "choix": [
          "=A2&\" \"&B2",
          "=A2+B2",
          "=A2&B2",
          "=SOMME(A2;B2)"
        ],
        "bonne": 0,
        "explication": "L'espace doit être écrit comme un texte."
      },
      {
        "q": "NB.SI compte 2 fois « Oujda » alors qu'on en voit 3. La cause probable est :",
        "choix": [
          "un espace en trop dans une cellule",
          "une colonne trop étroite",
          "un format monétaire",
          "une ligne masquée"
        ],
        "bonne": 0,
        "explication": "SUPPRESPACE nettoie les espaces invisibles."
      },
      {
        "q": "Si l'on teste d'abord H2>=10 puis H2>=16, un étudiant à 17 obtient :",
        "choix": [
          "la réponse prévue pour 16",
          "une erreur",
          "les deux réponses",
          "la réponse prévue pour 10"
        ],
        "bonne": 3,
        "explication": "Excel s'arrête au premier test vrai : l'ordre des paliers compte."
      }
    ]
  },
  "6": {
    "titre": "Excel : recherche, emprunts et simulation",
    "description": "RECHERCHEV exacte et approchée, INDEX et EQUIV, barème de l'IR 2027, VPM, tableau d'amortissement et valeur cible : cours S3 et exercices corrigés.",
    "resume": "## L'essentiel — Recherche, emprunts et simulation\n\n- <code>=RECHERCHEV(valeur;<wbr>tableau;<wbr>n°_colonne;<wbr>FAUX)</code> : cherche dans la **première colonne**, lit vers la droite.\n- `FAUX` : valeur exacte (code, nom) ; `VRAI` : plus grande valeur inférieure ou égale (tranches), tableau **trié**.\n- Le tableau se fige avec des dollars ; la colonne se compte **dans le tableau**.\n- Introuvable : `#N/A` ; <code>SIERREUR(formule;<wbr>&quot;message&quot;)</code> le remplace.\n- Barème de l'IR : impôt = revenu × taux − somme à déduire, avec deux recherches approchées.\n- `EQUIV` donne une position, `INDEX` un contenu ; ensemble, ils lisent aussi vers la gauche.\n- <code>=VPM(taux/12;<wbr>mois;<wbr>-capital)</code> : mensualité ; coût du crédit = mensualité × n − capital.\n- `INTPER` : intérêt ; `PRINCPER` : capital remboursé ; `NPM` : durée ; `TAUX` : taux ; `VA` : capital empruntable.\n- <code>=VAN(taux;<wbr>flux)+investissement négatif</code> ; `=TRI(tous les flux)`.\n- **Valeur cible** : une formule à atteindre, une valeur voulue, **une** cellule à modifier.",
    "exercices": "### Exercice 2 — Lire des formules de recherche\n\nOn reprend le catalogue de la papeterie (H3:K7). Donnez le résultat de chaque formule ou expliquez l'erreur.\n\n1. <code>=RECHERCHEV(&quot;P118&quot;;<wbr>H3:K7;<wbr>4;<wbr>FAUX)</code>\n2. <code>=RECHERCHEV(&quot;P120&quot;;<wbr>H3:K7;<wbr>3;<wbr>FAUX)</code>\n3. <code>=RECHERCHEV(&quot;P120&quot;;<wbr>H3:K7;<wbr>3;<wbr>VRAI)</code>\n4. <code>=RECHERCHEV(&quot;Agenda&quot;;<wbr>H3:K7;<wbr>3;<wbr>FAUX)</code>\n5. <code>=RECHERCHEV(&quot;P131&quot;;<wbr>H3:K7;<wbr>5;<wbr>FAUX)</code>\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Quatrième colonne du tableau, le stock : **85**.\n\n**2)** P120 n'existe pas : **#N/A**. C'est une bonne nouvelle, l'erreur est visible.\n\n**3)** Mode approché : la plus grande référence inférieure à P120 est P118. La formule renvoie **22**, le prix d'un autre article. Voilà le danger d'oublier `FAUX`.\n\n**4)** « Agenda » est dans la deuxième colonne, or la recherche se fait dans la première : **#N/A**. Il faut `INDEX` et `EQUIV`.\n\n**5)** Le tableau n'a que 4 colonnes : **#REF!**.\n\n</details>\n\n### Exercice 3 — L'impôt de quatre salariés\n\nAvec le barème 2027 du cours (M3:O7), calculez l'impôt annuel brut pour un revenu net imposable de 58 000, 72 000, 110 000 et 240 000 DH.\n\n1. Donnez pour chacun la ligne du barème trouvée et l'impôt.\n2. Que renvoie la formule pour 80 000 DH exactement ? Vérifiez avec les deux tranches voisines.\n3. Pourquoi ne met-on que les bornes basses dans le tableau ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Résultats :\n\n| Revenu | Borne trouvée | Calcul | Impôt annuel |\n|---:|---:|---|---:|\n| 58 000 | 0 | 0 % | **0** |\n| 72 000 | 60 000 | 7 200 − 6 000 | **1 200** |\n| 110 000 | 100 000 | 37 400 − 28 000 | **9 400** |\n| 240 000 | 180 000 | 88 800 − 33 400 | **55 400** |\n\n**2)** Excel trouve la borne 80 000 : $80\\,000 \\times 0{,}20 - 14\\,000 = 2\\,000$ DH. Avec la tranche précédente : $80\\,000 \\times 0{,}10 - 6\\,000 = 2\\,000$ DH. Les deux coïncident : c'est le rôle de la somme à déduire, qui évite un saut d'impôt au passage d'une tranche.\n\n**3)** En mode approché, Excel cherche la plus grande valeur **inférieure ou égale** : la borne haute est inutile, elle est donnée par la ligne suivante.\n\n</details>\n\n### Exercice 4 — Tarifs d'une messagerie\n\nUne messagerie de Casablanca facture selon la ville et le poids. Le tableau est en A1:D4.\n\n| | A | B | C | D |\n|:--:|---|---:|---:|---:|\n| **1** | Ville | 0 | 5 | 20 |\n| **2** | Rabat | 25 | 40 | 90 |\n| **3** | Fès | 30 | 55 | 120 |\n| **4** | Agadir | 35 | 65 | 150 |\n\nLa ligne 1 donne le poids minimum en kg de chaque tranche. La ville est en F1 et le poids en F2.\n\n1. Écrivez la formule du tarif avec `INDEX` et `EQUIV`.\n2. Calculez le tarif pour Fès et 12 kg, puis pour Agadir et 20 kg.\n3. Écrivez la même recherche avec `RECHERCHEV` et `EQUIV`.\n4. La cellule F1 contient « Fes » sans accent. Que se passe-t-il ? Comment l'éviter ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** <code>=INDEX(B2:D4;<wbr>EQUIV(F1;<wbr>A2:A4;<wbr>0);<wbr>EQUIV(F2;<wbr>B1:D1;<wbr>1))</code>. La ville demande l'exact (0), le poids la tranche (1).\n\n**2)** Fès, 12 kg : ligne 2, tranche « 5 » (colonne 2) : **55 DH**. Agadir, 20 kg : ligne 3, tranche « 20 », borne incluse : **150 DH**.\n\n**3)** <code>=RECHERCHEV(F1;<wbr>A2:D4;<wbr>EQUIV(F2;<wbr>B1:D1;<wbr>1)+1;<wbr>FAUX)</code>. On ajoute 1, car la première colonne du tableau contient la ville.\n\n**4)** « Fes » est différent de « Fès » : **#N/A**. On place en F1 une **liste déroulante** (Validation des données) alimentée par A2:A4 : l'utilisateur choisit, il ne tape plus.\n\n</details>\n\n### Exercice 5 — Un tableau d'amortissement complet\n\nUne crèche de Témara emprunte 90 000 DH à 6 % l'an, remboursés par 3 annuités constantes. L'annuité est de 33 669,88 DH.\n\n1. Donnez la formule Excel de l'annuité.\n2. Dressez le tableau d'amortissement.\n3. Calculez le coût du crédit de deux façons.\n4. Écrivez la formule qui donne directement l'intérêt de l'année 2.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** `=VPM(6%;3;-90000)`. L'échéance est annuelle : ni division du taux, ni multiplication de la durée.\n\n**2)** Le tableau, en DH :\n\n| Année | Capital début | Intérêt | Amortissement | Capital fin |\n|:--:|---:|---:|---:|---:|\n| 1 | 90 000,00 | 5 400,00 | 28 269,88 | 61 730,12 |\n| 2 | 61 730,12 | 3 703,81 | 29 966,08 | 31 764,04 |\n| 3 | 31 764,04 | 1 905,84 | 31 764,04 | 0,00 |\n\n**3)** Somme des intérêts : $5\\,400 + 3\\,703{,}81 + 1\\,905{,}84 = \\mathbf{11\\,009{,}65}$ DH. Ou bien : $33\\,669{,}88 \\times 3 - 90\\,000 = 11\\,009{,}64$ DH ; le centime vient des arrondis.\n\n**4)** `=INTPER(6%;2;3;-90000)` → 3 703,81.\n\n</details>\n\n### Exercice 6 — Sujet d'examen : une salle de sport\n\nUne salle de sport de Mohammedia a 32 000 DH de charges fixes mensuelles. L'abonnement est de 220 DH par mois et le coût variable de 20 DH par abonné. B1 = 220, B2 = 20, B3 = 32000, B4 = nombre d'abonnés, B5 = résultat.\n\n1. Écrivez la formule de B5. Calculez le résultat pour 150 abonnés.\n2. Quels paramètres donner à la valeur cible pour trouver le nombre d'abonnés qui annule le résultat ? Donnez ce nombre.\n3. Même question pour un résultat de 14 000 DH.\n4. La salle investit 160 000 DH et attend 60 000 DH par an pendant 4 ans. Écrivez la formule de la VAN à 10 % et calculez-la.\n5. Un camarade écrit <code>=VAN(10%;<wbr>-160000;<wbr>60000;<wbr>60000;<wbr>60000;<wbr>60000)</code>. Quelle erreur commet-il ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** `=B4*(B1-B2)-B3`. Pour 150 abonnés : $150 \\times 200 - 32\\,000 = \\mathbf{-2\\,000}$ DH, une perte.\n\n**2)** Cellule à définir **B5**, valeur à atteindre **0**, cellule à modifier **B4**. Résultat : $32\\,000 / 200 = \\mathbf{160}$ abonnés, le seuil de rentabilité.\n\n**3)** Même réglage avec 14000 : $(32\\,000 + 14\\,000) / 200 = \\mathbf{230}$ abonnés.\n\n**4)** Recettes en C1:F1 et investissement en B1 d'une autre feuille : `=VAN(10%;C1:F1)+B1`, avec B1 = −160000. Calcul : $60\\,000 \\times (1 - 1{,}1^{-4})/0{,}1 = 190\\,191{,}93$, moins 160 000 : **30 191,93 DH**. Le projet est rentable à 10 %.\n\n**5)** `VAN` considère que le **premier** nombre arrive dans un an : l'investissement est actualisé à tort. Il obtient $30\\,191{,}93 / 1{,}1 = 27\\,447{,}21$ DH au lieu de 30 191,93 DH.\n\n</details>",
    "qcm": [
      {
        "q": "RECHERCHEV cherche la valeur dans :",
        "choix": [
          "la dernière colonne du tableau",
          "la première ligne du tableau",
          "la première colonne du tableau",
          "n'importe quelle colonne"
        ],
        "bonne": 2,
        "explication": "C'est RECHERCHEH qui cherche dans la première ligne."
      },
      {
        "q": "Pour chercher un code article, le quatrième argument de RECHERCHEV est :",
        "choix": [
          "VRAI",
          "FAUX",
          "2",
          "laissé vide"
        ],
        "bonne": 1,
        "explication": "FAUX impose une correspondance exacte."
      },
      {
        "q": "Une référence absente avec FAUX renvoie :",
        "choix": [
          "#N/A",
          "0",
          "#DIV/0!",
          "la ligne précédente"
        ],
        "bonne": 0,
        "explication": "N/A signifie que la valeur n'est pas disponible."
      },
      {
        "q": "Le mode VRAI demande que la première colonne soit :",
        "choix": [
          "triée en ordre décroissant",
          "composée de textes",
          "vide",
          "triée en ordre croissant"
        ],
        "bonne": 3,
        "explication": "Sinon le résultat est faux sans avertissement."
      },
      {
        "q": "Avec le barème 2027, l'impôt annuel brut d'un revenu de 96 000 DH est de :",
        "choix": [
          "19 200 DH",
          "9 600 DH",
          "3 600 DH",
          "5 200 DH"
        ],
        "bonne": 3,
        "explication": "96 000 × 20 % − 14 000 = 5 200 DH."
      },
      {
        "q": "La fonction EQUIV renvoie :",
        "choix": [
          "le contenu d'une cellule",
          "un taux d'intérêt",
          "une position dans une plage",
          "le nombre de cellules vides"
        ],
        "bonne": 2,
        "explication": "INDEX renvoie ensuite le contenu placé à cette position."
      },
      {
        "q": "Un crédit de 60 000 DH à 6 % l'an se rembourse par mensualités. Le taux à placer dans VPM est :",
        "choix": [
          "6 %",
          "6 % divisé par 12",
          "6 % multiplié par 12",
          "60 000 divisé par 12"
        ],
        "bonne": 1,
        "explication": "Le taux et le nombre de périodes doivent parler du mois."
      },
      {
        "q": "Dans un emprunt à annuités constantes, la part d'intérêt :",
        "choix": [
          "diminue à chaque période",
          "augmente à chaque période",
          "reste constante",
          "est nulle la première année"
        ],
        "bonne": 0,
        "explication": "Elle se calcule sur un capital restant dû qui baisse."
      },
      {
        "q": "La fonction PRINCPER donne :",
        "choix": [
          "le capital remboursé dans une échéance",
          "l'intérêt d'une échéance",
          "la durée du prêt",
          "le taux du prêt"
        ],
        "bonne": 0,
        "explication": "INTPER donne l'intérêt ; leur somme est l'échéance."
      },
      {
        "q": "La valeur cible permet de modifier :",
        "choix": [
          "trois cellules au plus",
          "toute une colonne",
          "uniquement des formules",
          "une seule cellule"
        ],
        "bonne": 3,
        "explication": "Pour plusieurs cellules et des contraintes, on utilise le Solveur."
      },
      {
        "q": "Dans la valeur cible, la cellule à définir doit contenir :",
        "choix": [
          "un texte",
          "une date",
          "une formule",
          "une valeur tapée"
        ],
        "bonne": 2,
        "explication": "C'est le résultat de cette formule que l'on veut atteindre."
      },
      {
        "q": "Pour calculer une VAN dans Excel, l'investissement initial est :",
        "choix": [
          "le premier flux dans la parenthèse",
          "ajouté en négatif, en dehors de la parenthèse",
          "ignoré",
          "multiplié par le taux"
        ],
        "bonne": 1,
        "explication": "La fonction actualise dès le premier nombre qu'on lui donne."
      },
      {
        "q": "SIERREUR doit être utilisée avec prudence parce qu'elle :",
        "choix": [
          "ralentit l'impression",
          "masque aussi les vraies fautes de formule",
          "supprime les données",
          "ne fonctionne qu'avec des textes"
        ],
        "bonne": 1,
        "explication": "Un message rassurant peut cacher une référence supprimée."
      },
      {
        "q": "Pour lire une information située à gauche de la colonne clé, on utilise :",
        "choix": [
          "INDEX et EQUIV",
          "RECHERCHEV avec un numéro négatif",
          "SOMME.SI",
          "VPM"
        ],
        "bonne": 0,
        "explication": "RECHERCHEV ne lit que vers la droite."
      }
    ]
  },
  "7": {
    "titre": "Excel : listes de données, tableaux croisés et graphiques",
    "titreGoogle": "Excel : tableau croisé dynamique, filtres et graphiques",
    "description": "Tri, filtres automatiques et avancés, SOUS.TOTAL, tableau croisé dynamique, choix du graphique et prévision sur Excel : cours S3 avec exercices corrigés.",
    "resume": "## L'essentiel — Listes, tableaux croisés et graphiques\n\n- Liste de données : une ligne de titres, une colonne par champ, une ligne par enregistrement, aucun vide.\n- Trier : cliquer **une cellule**, jamais une colonne isolée ; plusieurs niveaux possibles.\n- Filtre automatique : les critères de deux colonnes se cumulent (ET).\n- Filtre avancé : même ligne = **ET** ; lignes différentes = **OU**.\n- `=SOUS.TOTAL(9;plage)` additionne les seules lignes filtrées visibles ; `SOMME` additionne tout.\n- La commande Sous-total demande un **tri préalable**.\n- TCD : Lignes, Colonnes, Valeurs, Filtres ; à **actualiser** après chaque modification.\n- « Nombre de » au lieu de « Somme de » : la colonne contient un texte ou un vide.\n- Comparer → histogramme ; évolution → courbe ; parts → secteurs ; lien → nuage de points.\n- Tendance : `PENTE`, `ORDONNEE.ORIGINE`, `COEFFICIENT.DETERMINATION`, `PREVISION.LINEAIRE` ; les y avant les x.",
    "exercices": "### Exercice 2 — Réparer une liste\n\nUn stagiaire de Tiznit a construit ce fichier : ligne 1 fusionnée « Ventes 2026 », ligne 2 avec les titres « Client », « Montant », « Montant », une ligne vide après chaque mois, une ligne « Total janvier » au milieu, et des noms du type « Idrissi Salma – Tiznit ».\n\n1. Relevez cinq défauts qui empêchent un tableau croisé correct.\n2. Proposez les titres de colonnes d'une liste correcte.\n3. Pourquoi une ligne « Total janvier » fausse-t-elle le tableau croisé ?\n4. Quel outil d'Excel sépare « Idrissi Salma – Tiznit » en deux colonnes ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Cellules fusionnées en ligne 1 ; deux titres identiques ; lignes vides qui coupent la liste ; total placé au milieu ; plusieurs informations dans une même cellule.\n\n**2)** Date, Nom, Prénom, Ville, Montant HT, Montant TTC, par exemple. Chaque titre est unique et chaque colonne a un seul type.\n\n**3)** Excel la traite comme une vente de plus : le montant de janvier est compté **deux fois**.\n\n**4)** **Données › Convertir**, avec le tiret comme séparateur. On peut aussi écrire des formules avec `GAUCHE`, `STXT` et `CHERCHE`.\n\n</details>\n\n### Exercice 3 — Filtre, SOMME et SOUS.TOTAL\n\nUne liste de six réparations d'un garage de Settat, en B2:C7 :\n\n| Marque | Montant |\n|---|---:|\n| Dacia | 850 |\n| Renault | 1 200 |\n| Dacia | 400 |\n| Peugeot | 2 100 |\n| Dacia | 1 650 |\n| Renault | 300 |\n\nEn C9 : `=SOMME(C2:C7)`. En C10 : `=SOUS.TOTAL(9;C2:C7)`. En C11 : `=SOUS.TOTAL(1;C2:C7)`.\n\n1. Donnez les trois résultats sans filtre.\n2. Donnez-les après un filtre sur Dacia.\n3. Quelle formule donnerait le total Dacia sans aucun filtre ?\n4. Quelle formule compte le nombre de lignes visibles ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** C9 = **6 500** ; C10 = **6 500** ; C11 = $6\\,500 / 6 = \\mathbf{1\\,083{,}33}$.\n\n**2)** C9 = **6 500**, inchangé ; C10 = $850 + 400 + 1\\,650 = \\mathbf{2\\,900}$ ; C11 = $2\\,900 / 3 = \\mathbf{966{,}67}$.\n\n**3)** <code>=SOMME.SI(B2:B7;<wbr>&quot;Dacia&quot;;<wbr>C2:C7)</code>\n\n**4)** `=SOUS.TOTAL(3;B2:B7)`, qui compte les cellules non vides visibles, ou `=SOUS.TOTAL(2;C2:C7)` pour les nombres.\n\n</details>\n\n### Exercice 4 — Lire un tableau croisé\n\nUn TCD présente les nuitées d'une chaîne de trois hôtels.\n\n| Nuitées | Marocains | Étrangers | Total |\n|---|---:|---:|---:|\n| Marrakech | 1 800 | 4 200 | 6 000 |\n| Ifrane | 2 700 | 300 | 3 000 |\n| Dakhla | 1 100 | 1 900 | 3 000 |\n| **Total** | **5 600** | **6 400** | **12 000** |\n\n1. Quels champs sont en lignes, en colonnes et en valeurs ?\n2. Calculez : la part de Marrakech dans le total ; la part des étrangers à Marrakech ; la part de Marrakech parmi les étrangers.\n3. Associez chaque pourcentage à l'option d'affichage du TCD.\n4. Rédigez une phrase de conclusion.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Lignes : hôtel (ou ville) ; colonnes : origine des clients ; valeurs : somme des nuitées.\n\n**2)** Marrakech dans le total : $6\\,000 / 12\\,000 = \\mathbf{50\\ \\%}$. Étrangers à Marrakech : $4\\,200 / 6\\,000 = \\mathbf{70\\ \\%}$. Marrakech parmi les étrangers : $4\\,200 / 6\\,400 = \\mathbf{65{,}6\\ \\%}$.\n\n**3)** Dans l'ordre : **% du total général**, **% du total de la ligne**, **% du total de la colonne**.\n\n**4)** Marrakech réalise la moitié des nuitées et attire surtout des étrangers (70 %), alors qu'Ifrane dépend à 90 % de la clientèle marocaine.\n\n</details>\n\n### Exercice 5 — Quel graphique ?\n\nPour chaque demande, choisissez le graphique et justifiez en une phrase.\n\n1. L'évolution du nombre d'abonnés d'une salle de lecture sur 24 mois.\n2. La répartition d'un budget familial en cinq postes.\n3. Les ventes de huit agences, du plus grand au plus petit.\n4. La relation entre la surface d'un appartement et son loyer.\n5. Le chiffre d'affaires en milliers de DH et le taux de marge en % sur 12 mois.\n6. Un journal affiche un histogramme dont l'axe va de 95 à 100, pour les valeurs 96 et 99. Que faut-il en penser ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** **Courbe** : une évolution dans le temps avec beaucoup de points.\n\n**2)** **Secteurs** : des parts d'un total, en nombre réduit.\n\n**3)** **Barres horizontales** triées : les noms longs restent lisibles et le classement saute aux yeux.\n\n**4)** **Nuage de points** : deux variables numériques, un point par appartement.\n\n**5)** **Graphique combiné** : histogramme pour le chiffre d'affaires, courbe pour le taux sur un **axe secondaire**.\n\n**6)** La seconde barre paraît quatre fois plus haute (4 unités contre 1), alors que l'écart réel est de $3/96 = 3{,}1$ %. L'axe d'un histogramme doit commencer à zéro.\n\n</details>\n\n### Exercice 6 — Sujet d'examen : les inscriptions d'une auto-école\n\nUne auto-école de Khouribga a la liste suivante en A1:D9 (titres en ligne 1) :\n\n| Trimestre | Permis | Agence | Montant |\n|---|---|---|---:|\n| T1 | B | Centre | 24 000 |\n| T1 | A | Gare | 6 000 |\n| T1 | B | Gare | 18 000 |\n| T2 | B | Centre | 27 000 |\n| T2 | C | Centre | 15 000 |\n| T2 | A | Gare | 4 000 |\n| T2 | B | Gare | 21 000 |\n| T2 | C | Gare | 5 000 |\n\n1. Construisez le tableau croisé : permis en lignes, agence en colonnes, somme des montants.\n2. Quelle est la part du permis B ?\n3. Écrivez la formule qui donne, sans TCD, le montant du permis B au T2.\n4. Calculez le taux d'évolution du total entre T1 et T2.\n5. Les montants des cinq dernières années (rangs 1 à 5) sont 80, 86, 95, 103 et 111 milliers de DH. Calculez la pente et la prévision du rang 6, puis donnez les formules Excel.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Le tableau :\n\n| | Centre | Gare | Total |\n|---|---:|---:|---:|\n| A | | 10 000 | 10 000 |\n| B | 51 000 | 39 000 | 90 000 |\n| C | 15 000 | 5 000 | 20 000 |\n| **Total** | **66 000** | **54 000** | **120 000** |\n\n**2)** $90\\,000 / 120\\,000 = \\mathbf{75\\ \\%}$.\n\n**3)** <code>=SOMME.SI.ENS(D2:D9;<wbr>A2:A9;<wbr>&quot;T2&quot;;<wbr>B2:B9;<wbr>&quot;B&quot;)</code> → **48 000 DH**.\n\n**4)** T1 : 48 000 DH ; T2 : 72 000 DH. Évolution : $24\\,000 / 48\\,000 = \\mathbf{+50\\ \\%}$.\n\n**5)** Moyenne des rangs : 3 ; moyenne des montants : $475/5 = 95$. Écarts multipliés : $(-2)(-15) + (-1)(-9) + 0 + (1)(8) + (2)(16) = 30 + 9 + 8 + 32 = 79$. Pente : $79/10 = \\mathbf{7{,}9}$. Prévision : $95 + 3 \\times 7{,}9 = \\mathbf{118{,}7}$ milliers de DH. Formules : `=PENTE(montants;rangs)` et <code>=PREVISION.LINEAIRE(6;<wbr>montants;<wbr>rangs)</code>.\n\n</details>",
    "qcm": [
      {
        "q": "Dans une zone de critères, deux critères écrits sur deux lignes différentes sont reliés par :",
        "choix": [
          "ET",
          "NON",
          "SINON",
          "OU"
        ],
        "bonne": 3,
        "explication": "Sur la même ligne, ils seraient reliés par ET."
      },
      {
        "q": "Après un filtre, la fonction SOMME :",
        "choix": [
          "additionne seulement les lignes visibles",
          "renvoie zéro",
          "additionne aussi les lignes masquées",
          "renvoie une erreur"
        ],
        "bonne": 2,
        "explication": "SOUS.TOTAL, elle, ignore les lignes filtrées."
      },
      {
        "q": "Dans SOUS.TOTAL(9;plage), le nombre 9 désigne :",
        "choix": [
          "la moyenne",
          "la somme",
          "le nombre de lignes",
          "le maximum"
        ],
        "bonne": 1,
        "explication": "1 correspond à la moyenne et 4 au maximum."
      },
      {
        "q": "Avant d'utiliser la commande Sous-total par région, il faut :",
        "choix": [
          "trier la liste par région",
          "filtrer la liste",
          "supprimer les titres",
          "créer un graphique"
        ],
        "bonne": 0,
        "explication": "Un sous-total s'insère à chaque changement de valeur."
      },
      {
        "q": "Après la correction d'un montant dans la liste, le tableau croisé :",
        "choix": [
          "doit être actualisé",
          "se met à jour tout de suite",
          "est supprimé",
          "affiche une erreur"
        ],
        "bonne": 0,
        "explication": "Clic droit sur le tableau, puis Actualiser."
      },
      {
        "q": "Un TCD affiche « Nombre de Montant » au lieu d'une somme. La cause probable est :",
        "choix": [
          "un montant trop grand",
          "une liste triée",
          "un fichier trop lourd",
          "un texte ou un vide dans la colonne Montant"
        ],
        "bonne": 3,
        "explication": "Excel choisit la somme seulement si toute la colonne est numérique."
      },
      {
        "q": "Pour montrer l'évolution d'un chiffre sur 36 mois, on choisit :",
        "choix": [
          "des secteurs",
          "un nuage de points",
          "une courbe",
          "un tableau de critères"
        ],
        "bonne": 2,
        "explication": "La courbe fait ressortir la tendance dans le temps."
      },
      {
        "q": "Les ventes totales sont de 34 000 DH, dont 13 700 pour le Souss. La part du Souss est de :",
        "choix": [
          "13,7 %",
          "40,3 %",
          "67,5 %",
          "24,8 %"
        ],
        "bonne": 1,
        "explication": "13 700 ÷ 34 000 = 0,403."
      },
      {
        "q": "Pour répartir les régions en lignes et les produits en colonnes, le montant se place dans la zone :",
        "choix": [
          "Filtres",
          "Valeurs",
          "Lignes",
          "Colonnes"
        ],
        "bonne": 1,
        "explication": "La zone Valeurs contient ce que l'on calcule."
      },
      {
        "q": "Dans PENTE, le premier argument contient :",
        "choix": [
          "les valeurs de y",
          "les valeurs de x",
          "le rang à prévoir",
          "le coefficient de détermination"
        ],
        "bonne": 0,
        "explication": "Les y viennent avant les x."
      },
      {
        "q": "Une droite de tendance est y = 10,7 x + 109,9. La prévision au rang 6 est :",
        "choix": [
          "120,6",
          "64,2",
          "163,4",
          "174,1"
        ],
        "bonne": 3,
        "explication": "10,7 × 6 + 109,9 = 174,1."
      },
      {
        "q": "Trier la seule colonne Montant d'une liste risque de :",
        "choix": [
          "effacer les titres",
          "changer les montants en texte",
          "séparer les montants de leurs lignes",
          "créer des doublons"
        ],
        "bonne": 2,
        "explication": "On clique une cellule de la liste pour que toutes les colonnes suivent."
      },
      {
        "q": "Deux séries d'unités très différentes se lisent mieux avec :",
        "choix": [
          "un graphique en secteurs",
          "une seule couleur",
          "un axe secondaire",
          "un axe qui commence à 100"
        ],
        "bonne": 2,
        "explication": "Chaque série garde alors sa propre échelle."
      }
    ]
  },
  "8": {
    "titre": "Merise : du MCD au modèle relationnel",
    "titreGoogle": "Merise : MCD, cardinalités et passage au MLD (cours S3)",
    "description": "Merise : dictionnaire des données, entités, associations, cardinalités, formes normales, passage du MCD au MLD. Cours S3 et exercices corrigés.",
    "resume": "## L'essentiel — Merise, du MCD au modèle relationnel\n\n- **Merise** sépare données et traitements ; niveaux conceptuel (MCD), logique (MLD), physique (MPD).\n- **Dictionnaire** : ni synonymes, ni homonymes, ni données calculées, ni constantes.\n- **Entité** : objet de gestion ; **identifiant** : une valeur, un seul exemplaire ; **association** : un verbe.\n- Propriété qui dépend de deux entités : **portée par l'association**.\n- **Cardinalités** (min, max) : combien de fois **un** exemplaire participe ; écrites du côté de l'entité interrogée.\n- **DF** $A \\rightarrow B$ : à une valeur de A correspond une seule valeur de B.\n- **1FN** : une valeur par case ; **2FN** : dépend de toute la clé ; **3FN** : ne dépend que de la clé.\n- Règle 1 : entité → table ; identifiant → clé primaire.\n- Règle 2 : lien 1-n → la clé du côté n migre vers la table du côté 1.\n- Règle 3 : lien n-n → une table à clé composée, avec les propriétés portées.\n- Nombre de tables = entités + associations n-n.",
    "exercices": "### Exercice 2 — Trouver les cardinalités\n\nDonnez les cardinalités des deux côtés, puis dites si le lien est 1-n ou n-n.\n\n1. Un étudiant est inscrit dans une seule filière ; une filière compte au moins un étudiant.\n2. Un acteur joue dans plusieurs films, ou n'a encore joué dans aucun ; un film a au moins un acteur.\n3. Une facture concerne un seul client ; un client peut n'avoir aucune facture.\n4. Un pays a une seule capitale ; une ville est la capitale d'un pays au plus.\n5. Un avocat défend plusieurs dossiers ; un dossier peut être suivi par plusieurs avocats, au moins un ; un avocat stagiaire peut n'en avoir aucun.\n\n<details><summary>Voir le corrigé</summary>\n\n| Lien | Première entité | Seconde entité | Type |\n|---|---|---|---|\n| Inscrire | ETUDIANT 1,1 | FILIERE 1,n | 1-n |\n| Jouer | ACTEUR 0,n | FILM 1,n | n-n |\n| Concerner | FACTURE 1,1 | CLIENT 0,n | 1-n |\n| Avoir pour capitale | PAYS 1,1 | VILLE 0,1 | 1-1 |\n| Défendre | AVOCAT 0,n | DOSSIER 1,n | n-n |\n\nLe type se lit sur les deux **maximums**. Pour la capitale, les deux maximums valent 1 : la clé de VILLE migre dans PAYS, du côté 1,1.\n\n</details>\n\n### Exercice 3 — Un bon de commande à normaliser\n\nUne quincaillerie en gros de Berrechid utilise une seule table : COMMANDE (NumCom, DateCom, NumClient, NomClient, RefArticle, Désignation, PrixUnitaire, QtéCommandée). Une commande concerne un client et plusieurs articles.\n\n1. Écrivez les dépendances fonctionnelles.\n2. Quelle est la clé de cette table ?\n3. Est-elle en 2FN ? Donnez deux champs fautifs.\n4. Décomposez-la en tables en 3FN.\n5. Le prix d'un article change en mars. Quel problème pour les commandes de janvier, et quelle solution ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** NumCom → DateCom, NumClient ; NumClient → NomClient ; RefArticle → Désignation, PrixUnitaire ; (NumCom, RefArticle) → QtéCommandée.\n\n**2)** Le couple **(NumCom, RefArticle)** : il détermine tous les autres champs.\n\n**3)** Non. DateCom dépend de NumCom seul et Désignation de RefArticle seul : chacun ne dépend que d'une **partie** de la clé.\n\n**4)** CLIENT (**NumClient**, NomClient) ; COMMANDE (**NumCom**, DateCom, #NumClient) ; ARTICLE (**RefArticle**, Désignation, PrixUnitaire) ; CONTENIR (**#NumCom, #RefArticle**, QtéCommandée). Laisser NomClient dans COMMANDE violerait la 3FN, car il dépend de NumClient.\n\n**5)** Le prix de janvier serait remplacé par celui de mars et les anciennes commandes changeraient de montant. On ajoute dans CONTENIR un **PrixFacturé**, qui garde le prix du jour de la commande. Ce n'est pas une redondance : il dépend de la commande et de l'article.\n\n</details>\n\n### Exercice 4 — Du MCD au MLD\n\nUne chaîne de salles de fitness donne ce MCD :\n- SALLE (NumSalle, Adresse) ; COACH (NumCoach, NomCoach) ; COURS (CodeCours, Intitulé) ; ADHERENT (NumAdh, NomAdh)\n- TRAVAILLER : COACH 1,1 — SALLE 1,n\n- ANIMER (NbHeures) : COACH 0,n — COURS 1,n\n- SUIVRE (DateDébut) : ADHERENT 0,n — COURS 0,n\n- PARRAINER : un adhérent est parrainé par 0 ou 1 adhérent ; il peut en parrainer plusieurs (0,n)\n\n1. Combien de tables obtient-on ? Justifiez.\n2. Écrivez le MLD complet.\n3. Un coach change de salle. Combien de lignes faut-il modifier ?\n4. Que signifie NbHeures, d'après sa place dans le modèle ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** 4 entités + 2 associations n-n (ANIMER et SUIVRE) = **6 tables**. TRAVAILLER et PARRAINER ont un maximum de 1 : elles deviennent des clés étrangères.\n\n**2)** SALLE (**NumSalle**, Adresse) ; COACH (**NumCoach**, NomCoach, #NumSalle) ; COURS (**CodeCours**, Intitulé) ; ADHERENT (**NumAdh**, NomAdh, #NumParrain) ; ANIMER (**#NumCoach, #CodeCours**, NbHeures) ; SUIVRE (**#NumAdh, #CodeCours**, DateDébut). NumParrain renvoie à NumAdh de la même table et peut rester vide.\n\n**3)** **Une seule** : la valeur de #NumSalle dans la ligne du coach.\n\n**4)** Le nombre d'heures assurées par **un coach donné pour un cours donné** : ni le total du coach, ni celui du cours.\n\n</details>\n\n### Exercice 5 — Trouver les erreurs\n\nUn étudiant modélise un cabinet dentaire de Safi : entités CABINET (Nom, Adresse), PATIENT (**NomPatient**, Age, Téléphone), RENDEZVOUS (**NumRdv**, Date, Heure, #NomPatient), SOIN (**CodeSoin**, Libellé, Tarif, NbSéances). Association PRENDRE : PATIENT 1,1 — RENDEZVOUS 0,n. Association COMPRENDRE : RENDEZVOUS 0,n — SOIN 0,n. Le nombre de séances varie d'un rendez-vous à l'autre.\n\nTrouvez six erreurs et corrigez-les.\n\n<details><summary>Voir le corrigé</summary>\n\n1. **CABINET** est inutile : il n'a qu'un exemplaire.\n2. **NomPatient** n'identifie pas un patient, à cause des homonymes : créer NumPatient.\n3. **Age** change avec le temps : retenir DateNaissance.\n4. **#NomPatient** dans RENDEZVOUS : une clé étrangère n'a pas sa place dans un MCD.\n5. Cardinalités de PRENDRE **inversées** : un patient prend 0,n rendez-vous et un rendez-vous concerne 1,1 patient.\n6. **NbSéances** dépend du rendez-vous et du soin : la propriété est portée par COMPRENDRE.\n\n</details>\n\n### Exercice 6 — Sujet d'examen : une école de musique\n\nUne école de musique de Rabat vous confie son fichier. Chaque **élève** (numéro, nom, date de naissance) apprend un ou plusieurs **instruments** (code, libellé) ; pour chacun, on note son **niveau**. Un instrument du catalogue peut n'avoir aucun élève. Chaque **professeur** (numéro, nom, téléphone) enseigne un seul instrument ; un instrument est enseigné par un ou plusieurs professeurs. Les élèves participent à des **concerts** (numéro, date, lieu) ; un concert réunit au moins un élève ; un débutant peut n'avoir participé à aucun. Chaque concert est organisé par un seul professeur ; un professeur peut n'en organiser aucun.\n\n1. Donnez les entités et leurs identifiants.\n2. Donnez les associations, leurs cardinalités et les propriétés portées.\n3. Écrivez le MLD. Combien de tables ?\n4. L'école veut enregistrer le morceau joué par chaque élève à chaque concert (un seul morceau par élève et par concert). Où placer cette information ?\n5. Vérifiez que la table PROFESSEUR est en 3FN.\n6. Quelles tables faut-il relier pour connaître les professeurs qui enseignent l'instrument de l'élève n° 12 ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** ELEVE (**NumEleve**), INSTRUMENT (**CodeInst**), PROFESSEUR (**NumProf**), CONCERT (**NumConcert**).\n\n**2)** Les associations :\n\n| Association | Côté 1 | Côté 2 | Propriété |\n|---|---|---|---|\n| APPRENDRE | ELEVE 1,n | INSTRUMENT 0,n | Niveau |\n| ENSEIGNER | PROFESSEUR 1,1 | INSTRUMENT 1,n | |\n| PARTICIPER | ELEVE 0,n | CONCERT 1,n | |\n| ORGANISER | PROFESSEUR 0,n | CONCERT 1,1 | |\n\n**3)** 4 entités + 2 associations n-n = **6 tables** : ELEVE (**NumEleve**, NomEleve, DateNaiss) ; INSTRUMENT (**CodeInst**, Libellé) ; PROFESSEUR (**NumProf**, NomProf, Tel, #CodeInst) ; CONCERT (**NumConcert**, DateConcert, Lieu, #NumProf) ; APPRENDRE (**#NumEleve, #CodeInst**, Niveau) ; PARTICIPER (**#NumEleve, #NumConcert**).\n\n**4)** Le morceau dépend de l'élève et du concert : propriété portée par **PARTICIPER**, donc un champ de plus dans cette table.\n\n**5)** NumProf → NomProf, Tel, CodeInst : tous dépendent de la clé, qui est simple (2FN), et aucun ne dépend d'un autre champ non clé. Y ajouter le libellé de l'instrument casserait la 3FN.\n\n**6)** **APPRENDRE** (NumEleve = 12) puis **PROFESSEUR**, reliées par CodeInst. ELEVE n'est nécessaire que pour afficher le nom de l'élève.\n\n</details>",
    "qcm": [
      {
        "q": "Dans Merise, le MCD répond à la question :",
        "choix": [
          "quelles données faut-il retenir ?",
          "avec quel logiciel les stocker ?",
          "qui saisit les données ?",
          "combien coûte le système ?"
        ],
        "bonne": 0,
        "explication": "Le niveau conceptuel ne dépend d'aucun logiciel."
      },
      {
        "q": "Quelle information faut-il retirer du dictionnaire des données ?",
        "choix": [
          "le numéro du client",
          "la date de la facture",
          "la quantité vendue",
          "le total d'une facture"
        ],
        "bonne": 3,
        "explication": "Un total se calcule à partir des quantités et des prix."
      },
      {
        "q": "Un identifiant est une propriété dont chaque valeur désigne :",
        "choix": [
          "plusieurs exemplaires de l'entité",
          "une association",
          "un seul exemplaire de l'entité",
          "une table entière"
        ],
        "bonne": 2,
        "explication": "C'est ce qui permet d'en faire une clé primaire."
      },
      {
        "q": "Une commande concerne un seul client. Du côté COMMANDE, la cardinalité est :",
        "choix": [
          "1,n",
          "1,1",
          "0,n",
          "n,n"
        ],
        "bonne": 1,
        "explication": "On demande combien de clients pour une commande : un et un seul."
      },
      {
        "q": "Un minimum de 0 signifie que la participation est :",
        "choix": [
          "obligatoire",
          "facultative",
          "interdite",
          "unique"
        ],
        "bonne": 1,
        "explication": "Un nouvel article peut n'avoir encore été commandé par personne."
      },
      {
        "q": "La quantité commandée d'un article dans une commande est portée par :",
        "choix": [
          "l'association entre commande et article",
          "l'entité article",
          "l'entité commande",
          "l'entité client"
        ],
        "bonne": 0,
        "explication": "Elle dépend à la fois de la commande et de l'article."
      },
      {
        "q": "Une association n-n devient dans le MLD :",
        "choix": [
          "une clé étrangère dans la première table",
          "une clé étrangère dans la seconde table",
          "un champ calculé",
          "une table à clé composée"
        ],
        "bonne": 3,
        "explication": "La table reçoit aussi les propriétés portées."
      },
      {
        "q": "Dans un lien 1-n, la clé étrangère se place dans la table :",
        "choix": [
          "dont la cardinalité est 0,n",
          "créée pour l'association",
          "dont la cardinalité est 1,1",
          "la plus petite"
        ],
        "bonne": 2,
        "explication": "De ce côté, une seule valeur suffit."
      },
      {
        "q": "Un MCD a 5 entités, 2 associations n-n et 3 associations 1-n. Le MLD compte :",
        "choix": [
          "5 tables",
          "8 tables",
          "7 tables",
          "10 tables"
        ],
        "bonne": 2,
        "explication": "Entités plus associations n-n : 5 + 2."
      },
      {
        "q": "Une table où une case contient trois numéros de téléphone n'est pas en :",
        "choix": [
          "2FN seulement",
          "1FN",
          "3FN seulement",
          "aucune forme n'est concernée"
        ],
        "bonne": 1,
        "explication": "La première forme normale impose une seule valeur par case."
      },
      {
        "q": "Un champ qui dépend d'une partie seulement de la clé composée viole la :",
        "choix": [
          "2FN",
          "1FN",
          "règle de l'identifiant",
          "cardinalité minimale"
        ],
        "bonne": 0,
        "explication": "On le sort dans une table dont la clé est cette partie."
      },
      {
        "q": "Dans PRODUIT (Code, Libellé, NumRayon, NomRayon), la 3FN est violée par :",
        "choix": [
          "Libellé",
          "Code",
          "NumRayon",
          "NomRayon"
        ],
        "bonne": 3,
        "explication": "NomRayon dépend de NumRayon, qui n'est pas la clé."
      },
      {
        "q": "« Un employé dirige d'autres employés » se modélise par une association :",
        "choix": [
          "ternaire",
          "calculée",
          "sans cardinalité",
          "réflexive"
        ],
        "bonne": 3,
        "explication": "Elle relie l'entité EMPLOYE à elle-même."
      }
    ]
  },
  "9": {
    "titre": "Access : tables, relations et requêtes",
    "description": "Access : tables, clés primaire et étrangère, relations, intégrité référentielle, requêtes, champ calculé, états. Cours S3 et exercices corrigés.",
    "resume": "## L'essentiel — Tables, relations et requêtes Access\n\n- **Base de données** : données organisées et reliées ; **SGBD** : logiciel qui les gère.\n- Une table par sujet pour éviter la **redondance**.\n- Table = stocker ; requête = interroger ; formulaire = saisir ; état = imprimer.\n- **Clé primaire** : unique et jamais vide ; **clé étrangère** : renvoie à la clé primaire d'une autre table.\n- Relation plusieurs à plusieurs : une **table intermédiaire** à clé composée et deux relations un à plusieurs.\n- **Intégrité référentielle** : pas de clé étrangère sans correspondance.\n- Critères : même ligne = ET ; lignes différentes = OU ; textes entre guillemets, dates entre dièses.\n- `Comme \"A*\"`, `Entre … Et …`, `Dans (…)`, `Est Null`.\n- Champ calculé : `Reste: [Tarif]-[Payé]` ; on ne stocke pas un résultat calculable.\n- Totaux : Regroupement, Somme, Compte, Moyenne ; « Où » filtre avant le regroupement.\n- `[Quelle ville ?]` : requête paramétrée ; requête action : tester en sélection et sauvegarder.",
    "exercices": "### Exercice 2 — Choisir les types et les propriétés\n\nPour la table PRODUITS d'une herboristerie de Taroudant, donnez le type Access de chaque champ et une propriété utile : code (exemple `HB-045`), désignation, prix de vente, quantité en stock, date de péremption, bio ou non.\n\nPuis répondez : a) quel champ prendre comme clé primaire ? b) faut-il ajouter un champ « valeur du stock » ?\n\n<details><summary>Voir le corrigé</summary>\n\n| Champ | Type | Propriété |\n|---|---|---|\n| Code | Texte court | Taille 6 ; clé primaire |\n| Désignation | Texte court | Null interdit : Oui |\n| Prix de vente | Monétaire | Valide si `>0` |\n| Quantité | Numérique (entier long) | Valide si `>=0` ; valeur par défaut 0 |\n| Date de péremption | Date/Heure | Format : date abrégé |\n| Bio | Oui/Non | Valeur par défaut Non |\n\n**a)** Le **code** : unique et toujours connu. La désignation peut se répéter pour deux formats.\n\n**b)** Non. Elle se calcule dans une requête : `Valeur: [Prix]*[Quantité]`. Stockée, elle deviendrait fausse à la première vente.\n\n</details>\n\n### Exercice 3 — De la feuille unique aux tables\n\nUn loueur de vélos d'Essaouira utilise une seule feuille : N° location, date, nom du client, téléphone, n° du vélo, modèle, tarif par jour, nombre de jours. Un client loue souvent ; un vélo est loué plusieurs fois.\n\n1. Donnez deux problèmes causés par cette feuille.\n2. Proposez trois tables avec leurs champs et leurs clés.\n3. Précisez les relations.\n4. Pourquoi la clé de LOCATIONS n'est-elle pas le couple (client, vélo) ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Le téléphone du client et le modèle du vélo se répètent à chaque location : temps perdu et risque de **valeurs contradictoires**. Un vélo neuf, jamais loué, ne peut être enregistré nulle part.\n\n**2)** CLIENTS (**NumClient**, Nom, Téléphone) ; VELOS (**NumVelo**, Modèle, TarifJour) ; LOCATIONS (**NumLoc**, DateLoc, NbJours, NumClient, NumVelo).\n\n**3)** Un client a plusieurs locations : CLIENTS **1 — plusieurs** LOCATIONS. Un vélo a plusieurs locations : VELOS **1 — plusieurs** LOCATIONS. NumClient et NumVelo sont des clés étrangères.\n\n**4)** Le même client peut louer le même vélo deux fois, à deux dates : le couple ne serait pas unique. Un numéro propre règle la question.\n\n</details>\n\n### Exercice 4 — Écrire des critères\n\nLa table EMPLOYES d'une conserverie d'Agadir contient Nom, Service, DateEmbauche, Salaire, Téléphone. Écrivez les critères et dites s'ils sont sur une ou deux lignes.\n\n1. Les employés du service « Emballage » qui gagnent au moins 4 000 DH.\n2. Les employés du service « Emballage » ou du service « Qualité ».\n3. Les embauches de l'année 2025.\n4. Les noms qui se terminent par « i ».\n5. Les employés sans numéro de téléphone.\n6. Les employés du service « Qualité » gagnant plus de 6 000 DH, ou tous ceux embauchés avant 2015.\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Service : `\"Emballage\"` et Salaire : `>=4000`, sur la **même ligne**.\n\n**2)** Service : `\"Emballage\"` sur une ligne et `\"Qualité\"` sur la ligne « Ou » ; ou bien <code>Dans (&quot;Emballage&quot;;<wbr>&quot;Qualité&quot;)</code> sur une seule ligne.\n\n**3)** DateEmbauche : <code>Entre #01/01/2025# Et #31/12/2025#</code>.\n\n**4)** Nom : `Comme \"*i\"`.\n\n**5)** Téléphone : `Est Null`.\n\n**6)** Première ligne : Service `\"Qualité\"` et Salaire `>6000`. Deuxième ligne : DateEmbauche `<#01/01/2015#`.\n\n</details>\n\n### Exercice 5 — Regrouper et mettre à jour\n\nLa table VENTES d'un marchand de tapis de Khénifra contient :\n\n| NumVente | Tapis | Pays | Montant (DH) |\n|:--:|---|---|---:|\n| 1 | Zayane | Maroc | 3 000 |\n| 2 | Zayane | France | 5 200 |\n| 3 | Beni Ouarain | France | 7 500 |\n| 4 | Beni Ouarain | Espagne | 6 100 |\n| 5 | Zayane | France | 4 800 |\n| 6 | Boucherouite | Maroc | 900 |\n\n1. Donnez le résultat d'une requête regroupée par pays, avec Compte et Somme.\n2. On ajoute « Où » sous Tapis avec le critère `\"Zayane\"`. Donnez le nouveau résultat.\n3. On veut seulement les pays dont le total dépasse 5 000 DH, tous tapis confondus. Où placer le critère ?\n4. Écrivez l'expression d'une mise à jour qui baisse de 10 % les montants de la vente 6. Quelle précaution prendre ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Espagne : 1 vente, **6 100** ; France : 3 ventes, **17 500** ; Maroc : 2 ventes, **3 900**. Total : 27 500 DH.\n\n**2)** Seules les ventes 1, 2 et 5 restent : France, 2 ventes, **10 000** ; Maroc, 1 vente, **3 000**.\n\n**3)** Sous Montant, dont l'opération est Somme : `>5000`. Le critère agit **après** le regroupement et garde l'Espagne et la France.\n\n**4)** Mise à jour de Montant : `[Montant]*0,9`, avec le critère `6` sous NumVente. Le montant devient 810 DH. Sans ce critère, **toutes** les ventes baissent : on teste d'abord en sélection et on sauvegarde la base.\n\n</details>\n\n### Exercice 6 — Sujet d'examen : une bibliothèque\n\nLa bibliothèque d'une faculté gère ses prêts avec trois tables :\n\nLIVRES (CodeLivre, Titre, Auteur, Prix) ; ETUDIANTS (CNE, Nom, Filière) ; PRETS (NumPret, CNE, CodeLivre, DatePret, DateRetour)\n\n1. Soulignez les clés primaires et citez les clés étrangères.\n2. Donnez le type de relation entre ETUDIANTS et PRETS, puis entre ETUDIANTS et LIVRES.\n3. Décrivez la grille de la requête : nom de l'étudiant et titre des livres **non rendus**, triés par date de prêt.\n4. Écrivez le champ calculé du nombre de jours de prêt pour les livres rendus.\n5. Décrivez la requête qui donne le nombre de prêts par filière en janvier 2027.\n6. Écrivez en SQL la liste des titres dont le prix dépasse 200 DH, par ordre alphabétique.\n7. Pourquoi Access refuse-t-il la suppression d'un étudiant qui a emprunté un livre ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1)** Clés primaires : CodeLivre, CNE, NumPret. Clés étrangères, dans PRETS : CNE et CodeLivre.\n\n**2)** ETUDIANTS et PRETS : **un à plusieurs**. ETUDIANTS et LIVRES : **plusieurs à plusieurs**, réalisée par la table PRETS.\n\n**3)** Les trois tables reliées. Champs : Nom, Titre, DatePret (tri croissant), DateRetour (non affiché, critère `Est Null`).\n\n**4)** <code>NbJours: [DateRetour]-[DatePret]</code>, avec le critère `Est Pas Null` sous DateRetour.\n\n**5)** Tables ETUDIANTS et PRETS, bouton Totaux. Filière : Regroupement. NumPret : Compte. DatePret : **Où**, critère <code>Entre #01/01/2027# Et #31/01/2027#</code>.\n\n**6)**\n\n```sql\nSELECT Titre\nFROM LIVRES\nWHERE Prix > 200\nORDER BY Titre;\n```\n\n**7)** L'**intégrité référentielle** interdit de laisser dans PRETS un CNE sans étudiant correspondant. Il faut d'abord traiter ses prêts.\n\n</details>",
    "qcm": [
      {
        "q": "Un SGBD est :",
        "choix": [
          "une table de données",
          "un logiciel qui crée et gère une base de données",
          "un disque de sauvegarde",
          "un langage de mise en page"
        ],
        "bonne": 1,
        "explication": "Access, MySQL et Oracle sont des SGBD."
      },
      {
        "q": "Une clé primaire doit être :",
        "choix": [
          "unique et non vide",
          "numérique et positive",
          "composée de deux champs",
          "répétée dans la table"
        ],
        "bonne": 0,
        "explication": "Elle peut être un texte, et un seul champ suffit souvent."
      },
      {
        "q": "Une relation plusieurs à plusieurs se réalise avec :",
        "choix": [
          "une requête paramétrée",
          "deux clés primaires dans la même table",
          "un état",
          "une table intermédiaire"
        ],
        "bonne": 3,
        "explication": "On obtient deux relations un à plusieurs."
      },
      {
        "q": "L'objet Access conçu pour imprimer un document avec des totaux est :",
        "choix": [
          "la table",
          "la macro",
          "l'état",
          "la relation"
        ],
        "bonne": 2,
        "explication": "Le formulaire sert plutôt à saisir et consulter."
      },
      {
        "q": "Le numéro de téléphone se définit en :",
        "choix": [
          "Numérique",
          "Monétaire",
          "Texte court",
          "NuméroAuto"
        ],
        "bonne": 2,
        "explication": "Un nombre perdrait le zéro de tête, et on ne calcule pas dessus."
      },
      {
        "q": "Dans la grille d'une requête, deux critères sur la même ligne signifient :",
        "choix": [
          "OU",
          "ET",
          "SAUF",
          "PUIS"
        ],
        "bonne": 1,
        "explication": "La ligne « Ou » relie les autres cas."
      },
      {
        "q": "Une date dans un critère Access s'écrit entre :",
        "choix": [
          "dièses",
          "guillemets",
          "crochets",
          "parenthèses"
        ],
        "bonne": 0,
        "explication": "Exemple : supérieur à #01/01/2027#."
      },
      {
        "q": "Le critère Comme \"B*\" sélectionne les valeurs qui :",
        "choix": [
          "se terminent par B",
          "contiennent exactement B",
          "ne contiennent pas B",
          "commencent par B"
        ],
        "bonne": 3,
        "explication": "L'astérisque remplace une suite quelconque de caractères."
      },
      {
        "q": "L'intégrité référentielle empêche :",
        "choix": [
          "de trier une table",
          "d'imprimer un état",
          "de créer une requête",
          "d'inscrire une clé étrangère sans correspondance"
        ],
        "bonne": 3,
        "explication": "Une inscription doit renvoyer à un stagiaire existant."
      },
      {
        "q": "L'écriture Reste: [Tarif]-[Payé] crée :",
        "choix": [
          "une clé étrangère",
          "une nouvelle table",
          "un champ calculé",
          "un paramètre"
        ],
        "bonne": 2,
        "explication": "Le nom vient avant les deux-points, les champs sont entre crochets."
      },
      {
        "q": "Une requête contient deux tables non reliées de 5 et 4 lignes, sans critère. Elle affiche :",
        "choix": [
          "9 lignes",
          "20 lignes",
          "5 lignes",
          "4 lignes"
        ],
        "bonne": 1,
        "explication": "Chaque ligne de l'une est combinée à chaque ligne de l'autre."
      },
      {
        "q": "Le critère [Quelle ville ?] crée une requête :",
        "choix": [
          "paramétrée",
          "de suppression",
          "de mise à jour",
          "vide"
        ],
        "bonne": 0,
        "explication": "Access demande la valeur à chaque ouverture."
      },
      {
        "q": "Dans une requête de regroupement, l'opération « Où » sert à :",
        "choix": [
          "filtrer les lignes avant le regroupement",
          "compter les lignes",
          "trier le résultat",
          "afficher la moyenne"
        ],
        "bonne": 0,
        "explication": "Un critère sous Somme ou Compte agit après le regroupement."
      },
      {
        "q": "En SQL, la clause qui choisit les lignes est :",
        "choix": [
          "SELECT",
          "FROM",
          "ORDER BY",
          "WHERE"
        ],
        "bonne": 3,
        "explication": "SELECT choisit les colonnes et ORDER BY le tri."
      }
    ]
  }
};

export default chapitres;
