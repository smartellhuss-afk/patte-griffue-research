# Source S17 — Extraction

- **URL** : https://www.jamf.com/blog/filevault-disk-encryption-on-mac/
- **Origine primaire** : Jamf (éditeur de solutions de gestion d'appareils Apple / MDM). Contenu produit par Jamf elle-même, signé par l'auteur **Jesus Vigo** sur le blog officiel Jamf. Il ne s'agit pas d'une reprise : Jamf est l'auteur originel. La technologie décrite (FileVault) est cependant développée par **Apple** (source primaire technique sous-jacente).
- **Date de consultation** : 2026-06-19
- **Date de publication** : 26 février 2025
- **Fiabilité héritée** : B
- **Statut** : OK
- **Facette** : Chiffrement, sauvegardes et confidentialité des données

---

## Faits extraits

| ID | Énoncé | Citation d'appui |
|---|---|---|
| S17-01 | FileVault est la technologie de chiffrement d'Apple qui fournit le chiffrement des données sur Mac. | « FileVault 2 (FV2) is Apple's encryption technology … provides data encryption on Mac » |
| S17-02 | FileVault 2 a été introduit en 2007 avec OS X Lion (10.7). | « introduced in 2007 with OS X Lion (10.7) » |
| S17-03 | FileVault utilise le chiffrement XTS-AES-128 avec une clé de 256 bits (Advanced Encryption Standard, AES-XTS). | « XTS-AES-128 cipher with a 256-bit key » ; « Advanced Encryption Standard (AES-XTS) for encryption » |
| S17-04 | Pour activer FileVault manuellement : s'authentifier en admin, ouvrir Réglages Système, panneau Confidentialité et sécurité, onglet FileVault, cliquer sur « Activer ». | « 1. Authenticate with admin credentials 2. Launch System Settings 3. Click Privacy & Security preference pane 4. Select FileVault tab 5. Click Turn On » |
| S17-05 | Activer ou désactiver FileVault exige que le Mac soit allumé et branché sur le chargeur secteur. | « Both enabling and disabling FV2 require your Mac to be both awake and plugged into the AC charger. » |
| S17-06 | FileVault chiffre l'intégralité du volume, pas seulement le dossier de départ de l'utilisateur (amélioration majeure par rapport au FileVault d'origine). | « The entire volume is encrypted — not just the user's home folder. » |
| S17-07 | FileVault empêche l'accès non autorisé aux informations du disque de démarrage en sécurisant la totalité du disque dur/SSD. | « prevent unauthorized access to the information on your startup disk … safeguarding the entire HDD/SSD » |
| S17-08 | Le chiffrement du volume de démarrage sécurise aussi l'espace vide inutilisé du disque, ce qui empêche un attaquant d'y implanter un malware. | « Deploying volume, or startup disk encryption means securing the empty, unused space on the system drive as well » |
| S17-09 | La clé de récupération sert de « porte dérobée » pour déchiffrer les données si les identifiants sont oubliés ou compromis. | « serves as a 'backdoor' to decrypt data if credentials are forgotten or compromised » |
| S17-10 | La clé de récupération peut être stockée dans iCloud, où elle est protégée et sécurisée car même Apple ne peut pas la lire. | « store a copy of their unique recovery key » in iCloud, « protected and secured — as not even Apple can read the key » |
| S17-11 | Il est essentiel de stocker la clé de récupération de manière sécurisée, vu son importance critique (risque de perte de données). | « Essential to store the recovery key securely due to its critical importance » |
| S17-12 | Sur un appareil avec FileVault activé, chaque compte utilisateur doit aussi être activé pour FileVault ; un utilisateur sans secure token ne peut pas se connecter tant qu'un utilisateur FV-activé ne s'est pas authentifié au préalable. | « FV2-enabled devices require each user account that will utilize that device to be FV-enabled, as well » ; « effectively unable to log on to the Mac until a user that is FV-enabled authenticates first » |
| S17-13 | FileVault respecte le principe de confidentialité et se conforme aux recommandations du NIST (SP 800-179, révision 1). | « adheres to the security triad's confidentiality principle » ; « National Institute of Standards and Technology (NIST) … SP 800-179, Revision 1 » |
| S17-14 | Les appareils modernes minimisent l'impact du chiffrement sur les performances grâce à des processeurs puissants et au matériel dédié (Secure Enclave) ; les anciennes méthodes ralentissaient l'appareil et réduisaient l'autonomie. | « Modern devices minimize performance impacts with powerful processors and specialized hardware, i.e., Secure Enclave » ; « legacy encryption methods were known to slow devices and reduce battery life » |
| S17-15 | En entreprise, un MDM (Mobile Device Management) permet d'automatiser et d'imposer l'activation de FileVault et de gérer les clés de récupération uniques à chaque appareil. | « automate the enablement of FV2 » ; « management of individual recovery keys unique to each device » ; « enable and enforce volume encryption to keep data safe » |

---

## Note sur le biais perçu

Jamf est un éditeur commercial de solutions MDM pour l'écosystème Apple. Le contenu, tout en étant techniquement informatif sur FileVault (fonctionnalité Apple native), oriente vers la valeur du déploiement par MDM en entreprise (sections « Enterprise Deployment », automatisation, gestion des clés). Biais commercial modéré et attendu : le sujet FileVault est neutre, mais l'angle entreprise/MDM sert le positionnement produit de Jamf. Pour un usage particulier (MacBook personnel), seuls les faits S17-01 à S17-14 sont directement actionnables ; S17-15 est orienté entreprise.

## Signes de reprise / syndication

Aucun signe de reprise ou de syndication. Article original sur le blog officiel Jamf, signé d'un auteur identifié (Jesus Vigo). La source technique sous-jacente reste Apple (concepteur de FileVault, du Secure Enclave et du chiffrement AES-XTS), mais la rédaction et l'analyse sont propres à Jamf.
