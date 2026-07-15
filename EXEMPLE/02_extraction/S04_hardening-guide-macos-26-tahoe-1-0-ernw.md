# Extraction S04 — Hardening Guide macOS 26 Tahoe 1.0 (ERNW)

- **sourceId** : S04
- **URL** : https://github.com/ernw/hardening/blob/master/operating_system/osx/26/Hardening_Guide-macOS_26_Tahoe_1.0.md
- **ORIGINE primaire** : ERNW (ERNW Enterprise Network Research GmbH), cabinet allemand de conseil et recherche en sécurité informatique (ernw.de). Le guide est publié dans leur dépôt GitHub public « ernw/hardening ». L'origine est le producteur lui-même (auteur du guide de durcissement), pas un simple réhébergeur. Indices d'attribution : fichiers de configuration préfixés « ERNW_ » (ex. `ERNW_password_policy.plist`) référencés tout au long du document.
  - NB : un premier passage automatisé (WebFetch) a interprété à tort « ERNW » comme « Ernst & Young » — c'est FAUX. ERNW est une société allemande de cybersécurité distincte.
- **Date de consultation** : 2026-06-19
- **Date de publication / version** : Version 1.0 (figure dans le nom de fichier). Date de publication non explicitement indiquée dans le corps du document consulté.
- **Fiabilité héritée** : A
- **Statut** : OK
- **Facette** : Durcissement système macOS et protection matérielle

---

## Faits extraits

| id | énoncé | citation |
|---|---|---|
| S04-01 | Activer le démarrage sécurisé (Secure Boot) en mode « Full Security » : à l'allumage, le Mac vérifie l'intégrité du système d'exploitation avant d'autoriser le démarrage (Mac Intel avec puce T2). | « Full security is the default Secure Boot setting in macOS. During startup...the Mac will verify the integrity of the operating system before allowing it to boot » |
| S04-02 | Sur Mac Apple Silicon, configurer la LocalPolicy en mode « Full Security » : le système ne démarre que des logiciels connus et à jour, comme iOS/iPadOS. | « Full Security: The system behaves like iOS and iPadOS and allows only booting software known to be the latest available » |
| S04-03 | Laisser activée la protection de l'intégrité du système (SIP, état par défaut) : elle restreint des emplacements critiques du système de fichiers en lecture seule pour empêcher l'exécution de code malveillant. | « System Integrity Protection restricts components to read-only in specific critical file system locations to help prevent malicious code » |
| S04-04 | Maintenir le volume système en lecture seule sur les systèmes Apple Silicon. | « Ensure system volume remains read-only on Apple Silicon systems » (recommandation « System Volume Protection ») |
| S04-05 | Activer le chiffrement intégral du disque FileVault, pour chiffrer toutes les données utilisateur au repos. | « FileVault Encryption — Enable Full-Disk Encryption — All user data encrypted at rest » |
| S04-06 | Imposer une politique de mots de passe forts avec règles de complexité. | « Implement mandatory password security requirements — Strong passwords required; configure complexity policies » |
| S04-07 | Désactiver la connexion automatique et masquer la liste des utilisateurs sur l'écran de connexion. | « Disable automatic login and user list visibility at login screen — Prevents unauthorized access exposure » |
| S04-08 | Configurer l'économiseur d'écran avec verrouillage automatique pour protéger les sessions inactives. | « 'Screensaver and Unlocking' settings mandatory for idle session protection » |
| S04-09 | Désactiver Touch ID et le déverrouillage par Apple Watch pour réduire la surface d'attaque (durcissement renforcé). | « Touch ID & Apple Watch Unlock — Disable these convenience features for enhanced security — Reduces attack surface » |
| S04-10 | Désactiver complètement le compte invité et l'accès invité aux partages de fichiers. | « Disable the Guest Account » et « Disable Guest Account Access to File Shares » |
| S04-11 | Restreindre les permissions du fichier sudoers pour prévenir l'élévation de privilèges. | « Restrict sudoers file permissions to prevent privilege escalation » |
| S04-12 | Exiger le mot de passe administrateur pour les modifications système sensibles. | « Require administrator password for sensitive system changes » |
| S04-13 | Verrouiller automatiquement le trousseau de connexion (login keychain) — optionnel mais recommandé. | « Automatically lock login keychain (optional but recommended) » |
| S04-14 | Activer et utiliser des clés de sécurité matérielles FIDO2 / passkeys lorsque c'est possible. | « FIDO2/Passkeys — Enable and use hardware security keys where possible » |
| S04-15 | Activer le pare-feu intégré de macOS et le configurer pour bloquer les connexions entrantes ; configuration Packet Filter possible (option avancée). | « Enable built-in firewall; configure to block inbound connections — Advanced Option: Packet Filter configuration (optional) » |
| S04-16 | Désactiver Power Nap et le réveil réseau (Network Wake) pour éviter toute activité réseau non voulue pendant la veille. | « Power Nap & Network Wake — Disable both features to prevent unintended network activity during sleep » |
| S04-17 | Désactiver Handoff et Universal Control pour empêcher les fuites de données entre appareils. | « Handoff...allows seamless continuation of activities across devices » (recommandation : « Disable both features to prevent cross-device data leakage ») |
| S04-18 | Désactiver complètement AirDrop pour empêcher les transferts de fichiers non autorisés. | « AirDrop — Disable completely to prevent unauthorized file transfers » |
| S04-19 | Désactiver tous les services de partage réseau inutiles (partage de fichiers, d'imprimante, etc.). | « Disable all unnecessary sharing services (file sharing, printer sharing, etc.) » |
| S04-20 | Désactiver ou limiter strictement les fonctions de synchronisation iCloud. | « iCloud Services — Disable or strictly limit iCloud synchronization features » |
| S04-21 | Désactiver le partage automatique de mots de passe par proximité avec les appareils voisins. | « Proximity-Based Password Sharing — Disable automatic password sharing with nearby devices » |
| S04-22 | Désactiver le récepteur AirPlay pour empêcher les attaques de streaming média distant. | « AirPlay Receiver — Disable to prevent remote media streaming attacks » |
| S04-23 | Durcir SSH : restreindre les algorithmes et chiffrements (ciphers) du client SSH à des standards forts. | « SSH Hardening — Restrict SSH client ciphers and algorithms to strong standards » |
| S04-24 | Changer le nom d'hôte par défaut pour limiter la divulgation d'informations. | « Hostname Configuration — Change from default hostname to prevent information disclosure » |
| S04-25 | Désactiver ou restreindre par application les services de localisation. | « Location Services — Disable or restrict per-application » |
| S04-26 | Désactiver le partage des données de diagnostic et d'usage système avec Apple. | « Disable System Diagnostic and Usage Data Reporting » |
| S04-27 | Mettre en place des contrôles de confidentialité stricts pour les accès caméra, micro, contacts, calendrier et photos. | « Implement strict privacy controls for camera, microphone, contacts, calendar, photos » |
| S04-28 | Désactiver ou restreindre les fonctions de traitement de données de Siri / Apple Intelligence. | « Apple Intelligence & Siri — Disable or restrict Siri data processing features » |
| S04-29 | Activer les mises à jour de sécurité automatiques et les installer rapidement ; maintenir macOS à jour (obligatoire). | « Enable automatic security updates; install promptly when available — Mandatory: Keep macOS current » |
| S04-30 | Conserver l'application par défaut de Gatekeeper : n'autoriser que l'exécution d'applications signées (vérification de signature de code). | « Maintain default Gatekeeper enforcement for code signing verification — Only allow signed applications to execute » |
| S04-31 | Garder XProtect activé pour la détection de malware en temps réel. | « XProtect & Malware Remediation — Keep XProtect enabled for real-time malware detection » |
| S04-32 | Privilégier les applications sandboxées, qui limitent les dégâts en cas de compromission. | « Use sandboxed applications when available — Benefit: Limits damage from compromised applications » |
| S04-33 | N'installer des applications que depuis l'App Store ou des sources vérifiées (sources sélectionnées). | « Software Management and Third-Party Sources » - « prefer curated sources » |
| S04-34 | Activer la synchronisation horaire réseau (NTP) pour une heure système exacte. | « Enable NTP for accurate system time » |
| S04-35 | Utiliser des sauvegardes Time Machine chiffrées sur disque externe ; désactiver les invites de sauvegarde automatiques pour éviter l'exposition des données. | « Use encrypted Time Machine backups to external drives — Feature: Disable automatic backup prompts to prevent data exposure » |
| S04-36 | Afficher toutes les extensions de fichiers dans le Finder pour repérer les fichiers suspects. | « Show all file extensions in Finder to identify suspicious files » |
| S04-37 | Désactiver la création de fichiers de métadonnées (.DS_Store) sur les partages réseau. | « Disable creation of .DS_Store and metadata files on network shares » |
| S04-38 | Définir un umask strict (077 ou plus restrictif) pour la création de nouveaux fichiers. | « Set strict umask (077 or stricter) for new file creation » |
| S04-39 | Surveiller et restreindre les binaires setuid/setgid. | « Monitor and restrict setuid/setgid binaries » |
| S04-40 | Définir un mot de passe de firmware sur les Mac Intel pour empêcher toute modification non autorisée du démarrage. | « Set firmware password to prevent unauthorized boot modifications » |
| S04-41 | Activer le mode Isolement (Lockdown Mode) — optionnel — pour une sécurité maximale en environnement à haut risque, au prix de certaines fonctionnalités. | « Enable (optional) for maximum security in high-threat environments — Trade-off: May limit some functionality » |
| S04-42 | Restreindre l'accès des périphériques USB et accessoires externes non autorisés. | « External Accessory Control — Restrict unauthorized USB and external device access » |
| S04-43 | Utiliser la Secure Enclave (sécurité matérielle) pour le stockage des clés SSH. | « Generate and Manage SSH Keys in Secure Enclave » |
| S04-44 | Maintenir le secure token pour le contrôle d'accès aux volumes (Volume Ownership). | « Maintain secure token for volume access control » |
| S04-45 | Désactiver ou restreindre les extensions noyau (kexts) non requises ; préférer les extensions système modernes aux kexts dépréciés. | « Disable or restrict kernel extensions not required — Modern Approach: Prefer system extensions over deprecated kernel extensions (kexts) » |
| S04-46 | Stocker les fichiers sensibles dans des images disque chiffrées (chiffrement AES-256, via Utilitaire de disque ou Terminal). | « Store sensitive files in encrypted disk images — Methods: Create via Disk Utility or Terminal with AES-256 encryption » |
| S04-47 | Pour la gestion des clés SSH : utiliser des clés spécifiques à chaque hôte et une config dédiée. | « Use of Host-Specific Keys and Config » |
| S04-48 | macOS 26 Tahoe est la dernière version majeure de macOS prenant en charge le matériel Mac à base de processeur Intel ; les guides de durcissement Intel ne seront plus mis à jour au-delà. | « This version of the hardening guide covers macOS 26 Tahoe, which is the **last** major operating system release supporting Intel-based Mac hardware » ; « Security checks and configuration guides for Intel-Macs will not be updated beyond this version of macOS » |
| S04-49 | Méthodologie du guide : les réglages marqués MANDATORY doivent être appliqués ; les OPTIONAL peuvent impliquer des compromis de fonctionnalité ; beaucoup de modifications nécessitent des privilèges administrateur/superutilisateur. | « settings marked **MANDATORY** must be implemented, while **OPTIONAL** settings may have functionality trade-offs... Many configuration changes require administrative or superuser privileges » |

---

## Note sur le biais perçu

Guide technique de durcissement produit par un cabinet spécialisé en cybersécurité (ERNW). Posture intentionnellement « maximaliste » / orientée défense : il privilégie la sécurité au détriment de la commodité (désactivation de Touch ID, Apple Watch, AirDrop, Handoff, iCloud, Siri, etc.), ce qui dépasse les besoins de la plupart des utilisateurs grand public et vise plutôt des contextes professionnels/sensibles. Biais commercial limité : dépôt GitHub ouvert, non promotionnel, sans vente de produit directe ; ERNW peut néanmoins en tirer une visibilité de marque. Aucune donnée chiffrée de menace n'est avancée, donc pas de sensationnalisme. Fiabilité héritée A cohérente avec le caractère technique, traçable (fichiers .plist, commandes) et le ton sobre.

## Signes de reprise / syndication

Aucun signe de syndication : il s'agit d'un contenu primaire original produit par ERNW et hébergé sur leur propre dépôt GitHub (ernw/hardening). Les recommandations s'appuient sur la documentation de sécurité d'Apple (notions Secure Boot, SIP, FileVault, Gatekeeper, XProtect, Secure Enclave, LocalPolicy) qu'elles reformulent et opérationnalisent, mais le guide lui-même n'est pas une republication d'un tiers. Le guide s'inscrit dans une série ERNW (autres OS/versions dans le même dépôt).
