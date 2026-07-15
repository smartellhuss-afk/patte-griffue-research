# Extraction S02 — Boot process for a Mac with Apple silicon

- **sourceId** : S02
- **URL** : https://support.apple.com/guide/security/boot-process-secac71d5623/web
- **ORIGINE primaire** : Apple Inc. — contenu issu de l'« Apple Platform Security Guide » (guide officiel de sécurité des plateformes Apple), publié et maintenu par le constructeur lui-même. Ce n'est pas une republication tierce : Apple est à la fois l'auteur, l'éditeur et le constructeur du matériel décrit.
- **Date de consultation** : 2026-06-19
- **Date de publication / mise à jour de la page** : indiquée par la ressource comme « February 18, 2021 » (date d'origine du chapitre dans le guide ; le guide est révisé périodiquement)
- **Fiabilité héritée** : A
- **Statut** : OK
- **Facette** : Durcissement système macOS et protection matérielle

---

## Faits extraits

### S02-01 — Le Boot ROM est la racine matérielle de la chaîne de confiance
**Énoncé** : Le démarrage d'un Mac Apple silicon commence par l'exécution de code depuis le Boot ROM, qui constitue la première étape (immuable) de la chaîne de confiance (« chain of trust ») — fondement matériel non modifiable garantissant l'intégrité du démarrage.
**Citation** : « The chip executes code from the Boot ROM in the first step in the chain of trust. »

### S02-02 — Le Low-Level Bootloader (LLB) vérifie les signatures des firmwares
**Énoncé** : Au lancement, le Low-Level Bootloader (LLB) vérifie les signatures et charge les firmwares appairés au système pour les cœurs intra-SoC (contrôleurs de stockage, d'affichage, de gestion système et Thunderbolt) — chaque maillon vérifié avant exécution.
**Citation** : « When the Low-Level Bootloader (LLB) is launched, it verifies the signatures and loads system-paired firmware for intra-SoC cores such as the storage, display, system management, and Thunderbolt controllers. »

### S02-03 — La politique de sécurité locale (LocalPolicy) est signée par le Secure Enclave
**Énoncé** : Le LLB charge le fichier LocalPolicy, qui est un fichier signé par le Secure Enclave Processor ; cette politique locale définit les paramètres de sécurité de démarrage propres à la machine.
**Citation** : « LLB is also responsible for loading the LocalPolicy, which is a file signed by the Secure Enclave Processor. »

### S02-04 — Protection anti-rejeu (anti-replay) contre la rétrogradation de politique
**Énoncé** : Pour empêcher le rejeu d'une ancienne LocalPolicy, le LLB consulte une valeur anti-rejeu stockée dans le Secure Storage Component rattaché au Secure Enclave — ce qui empêche un attaquant de réappliquer une configuration de sécurité périmée (downgrade de politique ou d'OS).
**Citation** : « To help prevent replay of any previous LocalPolicy, LLB must look up an anti-replay value from the Secure Enclave-attached Secure Storage Component. »

### S02-05 — Mode « Full Security » : seul le logiciel le plus récent connu peut démarrer
**Énoncé** : En mode de sécurité maximale (Full Security), le système se comporte comme iOS/iPadOS et n'autorise le démarrage que du logiciel connu comme étant le plus récent disponible au moment de l'installation — niveau de protection recommandé par défaut.
**Citation** : « The system behaves like iOS and iPadOS, and allows only booting software which was known to be the latest that was available at install time. »

### S02-06 — Le démarrage des kexts (extensions noyau tierces) exige d'abaisser à « Reduced Security »
**Énoncé** : Le niveau « Reduced Security » est requis pour pouvoir démarrer des kexts (extensions de noyau) ; autrement dit, charger des kexts tiers implique de réduire le niveau de sécurité de démarrage par rapport à Full Security.
**Citation** : « This is also the policy level required to support booting kexts. »

### S02-07 — Mode « Permissive Security » pour noyaux personnalisés signés par le Secure Enclave
**Énoncé** : En mode « Permissive Security », le système se comporte comme en Reduced Security (vérification de signature globale pour iBoot et au-delà) mais indique en plus à iBoot d'accepter certains objets de démarrage signés par le Secure Enclave avec la même clé que celle utilisée pour signer la LocalPolicy — niveau destiné notamment aux noyaux XNU personnalisés.
**Citation** : « The system behaves like Reduced Security in that it uses global signature verification for iBoot and beyond, but it also tells iBoot that it should accept some boot objects being signed by the Secure Enclave with the same key used to sign the LocalPolicy. »

### S02-08 — iBoot vérifie le hash racine du volume système signé (SSV)
**Énoncé** : iBoot est responsable de la vérification du hash racine du volume système signé (Signed System Volume, SSV), afin de garantir que le système de fichiers que le noyau va monter est intégralement vérifié en intégrité — protection contre toute altération du volume système.
**Citation** : « iBoot is also responsible for verifying the root hash for the signed system volume (SSV), to check that the file system the kernel will mount is fully integrity verified. »

---

## Note sur le biais perçu

Source primaire émanant du constructeur (Apple) : décrit ses propres mécanismes de sécurité avec une connotation valorisante (architecture présentée comme robuste de bout en bout). Biais commercial/promotionnel inhérent à toute documentation constructeur — Apple a intérêt à mettre en avant la solidité de sa chaîne de confiance. La précision technique reste néanmoins très élevée (documentation de référence officielle), ce qui justifie la fiabilité A pour les faits techniques factuels. À nuancer : la page décrit des **mécanismes intégrés** plutôt que des **bonnes pratiques utilisateur** ; la pertinence pour la question « comment sécuriser son MacBook » est indirecte (comprendre les niveaux de sécurité de démarrage permet d'agir : conserver Full Security, éviter les kexts/Reduced Security sauf nécessité).

## Signes de reprise / syndication

Aucun signe de syndication ou de reprise tierce. Contenu original Apple, hébergé sur le domaine officiel support.apple.com, faisant partie du chapitre « Boot process » de l'Apple Platform Security Guide. Pas d'agence de presse ni d'auteur externe ; l'origine primaire et le republiant sont une seule et même entité (Apple Inc.).
