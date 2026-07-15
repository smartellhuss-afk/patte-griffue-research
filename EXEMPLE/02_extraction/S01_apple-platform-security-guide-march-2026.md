# S01 — Apple Platform Security (March 2026)

- **sourceId** : S01
- **URL** : https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf
- **ORIGINE primaire** : Apple Inc. (constructeur / éditeur du système d'exploitation). Document officiel produit par Apple. Métadonnées PDF confirment : `/Author = Apple Inc.`, `/Title = Apple Platform Security`, `/CreationDate = 2026-03-11`, `/Creator = Adobe InDesign 20.5 (Macintosh)`. Aucune syndication tierce — c'est la documentation primaire de sécurité d'Apple. **Pas de tiers intermédiaire.**
- **Date de consultation** : 2026-06-19
- **Fiabilité héritée** : A (documentation officielle constructeur)
- **Statut** : OK (PDF accessible, 262 pages, texte extrait avec succès)
- **Facette** : Durcissement système macOS et protection matérielle
- **Date de publication du document** : Mars 2026 (page de titre « Apple Platform Security — March 2026 » ; historique de révision : « March 2026 — Topics added: Camera feed protection »)

---

## Note sur le biais perçu

Document promotionnel-technique du constructeur : Apple décrit exclusivement ses propres mécanismes de sécurité, sous un angle favorable (« the most secure », « unparalleled »). Aucune comparaison critique avec des solutions tierces ni mention de limites/CVE connues. Le contenu factuel-technique (architecture, algorithmes, classes Data Protection) reste de très haute fiabilité car il s'agit de la source primaire qui décrit ses propres produits. À pondérer pour tout ce qui relève du jugement de valeur (« meilleur », « le plus avancé »). Biais d'omission attendu : les pratiques recommandées hors-écosystème Apple (gestionnaires de mots de passe tiers, antivirus tiers) ne sont pas couvertes. Aucun signe de reprise/syndication : c'est le document source original hébergé sur help.apple.com.

---

## Faits extraits

### Chiffrement & données au repos

**S01-01** — macOS intègre FileVault, un chiffrement de volume intégré qui sécurise toutes les données au repos via l'algorithme AES-XTS sur les volumes internes et externes.
> « Mac computers offer FileVault, a built-in encryption capability, to secure all data at rest. FileVault uses the AES-XTS data encryption algorithm to protect full volumes on internal and removable storage devices. » (p.104)

**S01-02** — Une fois FileVault activé, sans identifiants de connexion valides ou clé de récupération, les volumes APFS internes restent chiffrés et protégés même si le périphérique de stockage est physiquement retiré et connecté à un autre ordinateur.
> « Without valid login credentials or a cryptographic recovery key, the internal APFS volumes remain encrypted and are protected from unauthorized access even if the physical storage device is removed and connected to another computer. » (p.104)

**S01-03** — Sur Mac avec Apple silicon et puce T2, toute la gestion des clés FileVault s'effectue dans la Secure Enclave ; les clés de chiffrement ne sont jamais directement exposées au CPU.
> « On a Mac with Apple silicon and those with the T2 chip, all FileVault key handling occurs in the Secure Enclave; encryption keys are never directly exposed to the CPU. » (p.105)

**S01-04** — Même si FileVault n'est PAS activé sur un Mac Apple silicon ou T2, le volume est tout de même chiffré, mais la clé de chiffrement du volume n'est protégée que par l'UID matériel dans la Secure Enclave (donc pas par le mot de passe utilisateur).
> « If FileVault isn't turned on in a Mac with Apple silicon or a Mac with the T2 chip during the initial Setup Assistant process, the volume is still encrypted but the volume encryption key is protected only by the hardware UID in the Secure Enclave. » (p.105)

**S01-05** — Les données ajoutées puis supprimées AVANT l'activation de FileVault ne sont pas chiffrées et peuvent être récupérables avec des outils forensiques de récupération de données.
> « Data that was added and then deleted before turning on FileVault isn't encrypted and may be recoverable with forensic data recovery tools. » (p.104)

**S01-06** — Quand FileVault est activé, une clé de récupération est générée : une séquence de 24 chiffres et lettres aléatoires, consultable dans Réglages Système > Confidentialité et sécurité > FileVault.
> « When FileVault is turned on, a recovery key is generated. The recovery key is a sequence of 24 random numbers and letters. It can be viewed in System Settings under Privacy & Security > FileVault, and is stored in the keychain so that it can be retrieved using the Passwords app. » (p.106)

**S01-07** — La hiérarchie de clés FileVault permet l'effacement rapide et sécurisé du contenu par suppression de la « media key » par la Secure Enclave (par ex. via commandes de gestion à distance), rendant le volume cryptographiquement inaccessible.
> « On a Mac with Apple silicon and a Mac with the T2 chip, the media key is guaranteed to be erased by the Secure Enclave supported technology—for example by remote device management commands. Erasing the media key in this manner renders the volume cryptographically inaccessible. » (p.106)

### Mots de passe & protection contre la force brute

**S01-08** — Plus un mot de passe est long, plus il est fort ; Apple impose un nombre limité de tentatives sur Mac pour décourager les attaques par force brute.
> « The longer a passcode or password is, the stronger it is—and the easier it is to discourage brute-force attacks. To further discourage attacks, Apple enforces time delays (iOS, iPadOS, and visionOS) and a limited number of password attempts (Mac). » (p.88)

**S01-09** — Le mot de passe est entrelacé (« entangled ») avec l'UID du périphérique, ce qui force les tentatives de force brute à s'exécuter sur le périphérique attaqué lui-même ; une itération est calibrée à environ 80 millisecondes.
> « The passcode or password is entangled with the device's UID, so brute-force attempts need to be performed on the device under attack. A large iteration count is used to make each attempt slower. The iteration count is calibrated so that one attempt takes approximately 80 milliseconds. » (p.88)

**S01-10** — Des délais croissants s'appliquent après saisie d'un mot de passe FileVault invalide : aucun délai (3 tentatives), 1 min (4), 5 min (5), 15 min (6), 1 h (7), 3 h (8), puis 8 h (9 et 10+).
> « FileVault Login Window and Lock Screen: None / 1 minute / 5 minutes / 15 minutes / 1 hour / 3 hours / 8 hours / 8 hours » (p.89, tableau « Escalating time delays »)

### Secure Enclave & sécurité matérielle

**S01-11** — La Secure Enclave est un sous-système sécurisé dédié, isolé du processeur principal, conçu pour garder les données utilisateur sensibles en sécurité même si le noyau du processeur applicatif est compromis.
> « The Secure Enclave is isolated from the main processor to provide an extra layer of security and is designed to keep sensitive user data secure even when the Application Processor kernel becomes compromised. » (p.10)

**S01-12** — La Secure Enclave est présente sur tous les Mac récents avec Apple silicon et ceux équipés de la puce Apple T2 Security Chip ; elle fournit la base pour la génération/stockage sécurisés des clés de chiffrement et protège les données biométriques de Touch ID.
> « The Secure Enclave is a component on Apple system on a chip (SoC) that's included on all recent iPad, iPhone, Apple TV, Apple Vision Pro, Apple Watch, HomePod devices, and on a Mac with Apple silicon and those with the Apple T2 Security Chip. […] it protects and evaluates the biometric data for Optic ID, Face ID, and Touch ID. » (p.7)

**S01-13** — Le moteur AES matériel effectue le chiffrement/déchiffrement en ligne rapide sans exposer les clés au CPU ou au système d'exploitation, ce qui garantit que Data Protection et FileVault protègent les fichiers sans exposer de clés de chiffrement à longue durée de vie.
> « A special channel from the Secure Enclave provides necessary keying material to the AES Engine without exposing this information to the Application Processor (or CPU) or overall operating system. This helps ensure that the Apple Data Protection and FileVault technologies protect user files without exposing long-lived encryption keys. » (p.7)

### Secure boot & intégrité du démarrage (Mac Apple silicon)

**S01-14** — Le secure boot protège les niveaux les plus bas du logiciel contre la falsification, n'autorisant le chargement au démarrage que du logiciel système de confiance d'Apple ; il commence dans le code immuable du Boot ROM (« hardware root of trust »).
> « Apple has designed secure boot to protect the lowest levels of software against tampering, allowing only trusted operating system software from Apple to load at startup. Secure boot begins in immutable code called the Boot ROM […] known as the hardware root of trust. » (p.7)

**S01-15** — Sur Mac Apple silicon, le secure boot vérifie non seulement le code du système d'exploitation mais aussi les politiques de sécurité et même les kexts configurés par les utilisateurs autorisés.
> « macOS secure boot on a Mac with Apple silicon verifies not only the operating system code itself, but also the security policies and even kexts (supported, though not recommended) configured by authorized users. » (p.31/32)

**S01-16** — Le Mac Apple silicon offre trois niveaux de politique de sécurité de démarrage configurables via Startup Security Utility : Full Security (recommandé, n'autorise que la dernière version connue), Reduced Security (autorise d'anciennes versions avec vulnérabilités non corrigées, requis pour les kexts) et Permissive Security (pour kernels personnalisés).
> « Full Security: The system behaves like iOS and iPadOS, and allows only booting software which was known to be the latest that was available at install time. • Reduced Security: […] This allows the system to run older versions of macOS. Because older versions of macOS inevitably have unpatched vulnerabilities, this security mode is described as reduced. […] • Permissive Security: […] supports users that are building, signing, and booting their own custom XNU kernels. » (p.33)

**S01-17** — Le secure boot du Mac Apple silicon protège non seulement contre le rollback des versions de l'OS mais aussi contre les downgrades de politique de sécurité (mécanisme anti-rejeu via la Secure Storage Component).
> « The result is that secure boot on a Mac with Apple silicon helps protect not only against rollback of operating system versions but also against security policy downgrades. » (p.32)

### Volume système signé (SSV) & intégrité système

**S01-18** — macOS 11 ou ultérieur ajoute le volume système signé (SSV), un mécanisme noyau qui vérifie l'intégrité du contenu système à l'exécution et rejette toute donnée — code ou non-code — sans signature cryptographique valide d'Apple.
> « macOS 11 or later adds strong cryptographic protections to system content with a signed system volume (SSV). SSV features a kernel mechanism that verifies the integrity of the system content at runtime and rejects any data—code and noncode—without a valid cryptographic signature from Apple. » (p.53)

**S01-19** — Le système n'autorise PAS de désactiver le SSV si FileVault est activé : la protection au repos doit être activée ou désactivée de façon cohérente pour les deux volumes.
> « Therefore the system won't permit the user to turn off the SSV if FileVault is turned on. Protection while at rest must be turned on or off for both volumes in a consistent manner. » (p.54)

**S01-20** — Si la vérification du sceau (« seal ») SSV échoue au démarrage, le processus s'arrête et l'utilisateur est invité à réinstaller macOS ; cette procédure est répétée à chaque démarrage.
> « In either case, if the verification fails, the startup process halts and the user is prompted to reinstall macOS. This procedure is repeated at every boot unless the user has elected to enter a lower security mode and has separately chosen to make the signed system volume unavailable. » (p.54)

**S01-21** — System Integrity Protection (SIP) limite l'accès en écriture aux fichiers système critiques via les permissions noyau ; SIP est activé par défaut depuis OS X 10.11 et s'applique à tout processus, qu'il soit sandboxé ou avec privilèges administrateur.
> « macOS utilizes kernel permissions to limit writability of critical system files with a feature called System Integrity Protection (SIP). […] SIP is a computer-specific setting that's on by default when a user upgrades to OS X 10.11 or later. […] macOS applies this security policy to every process running on the system, regardless of whether that process is running sandboxed or with administrative privileges. » (p.69)

**S01-22** — Sur Mac Intel, désactiver SIP retire la protection pour toutes les partitions du périphérique de stockage physique.
> « On an Intel-based Mac, turning off SIP removes protection for all partitions on the physical storage device. » (p.69)

### Protection mémoire & runtime (matériel)

**S01-23** — Memory Integrity Enforcement (MIE) est une défense de sécurité mémoire complète disponible sur les processeurs A19 et M5 ou ultérieurs, toujours active, protégeant des surfaces d'attaque clés dont le noyau.
> « Memory Integrity Enforcement (MIE), is a comprehensive memory safety defense for Apple platforms available on A19 and M5 processors or later. […] MIE is built in to Apple silicon and offers unparalleled, always-on memory safety protection for key attack surfaces including the kernel. » (p.61)

**S01-24** — Kernel Integrity Protection (KIP) empêche les modifications du code du noyau et des pilotes en mémoire ; le matériel utilisé pour activer KIP est verrouillé après le démarrage pour empêcher toute reconfiguration.
> « After the operating system kernel completes initialization, Kernel Integrity Protection (KIP) is enabled to help prevent modifications of kernel and driver code. […] To prevent reconfiguration, the hardware used to enable KIP is locked after the boot process is complete. » (p.59)

**S01-25** — Les Pointer Authentication Codes (PAC) protègent contre l'exploitation des bugs de corruption mémoire, augmentant la difficulté d'attaques comme le return-oriented programming (ROP).
> « Pointer Authentication Codes (PACs) are used to protect against exploitation of memory corruption bugs. […] This verification increases the difficulty of many attacks, such as a return-oriented programming (ROP) attack. » (p.60)

### Protection anti-malware (Gatekeeper, Notarization, XProtect)

**S01-26** — Par défaut depuis macOS 10.15, toutes les apps Mac doivent être notarisées par Apple pour se lancer, garantissant qu'elles sont exemptes de malwares connus, même sans passer par l'App Store.
> « First, by default in macOS 10.15 or later, all Mac apps need to be notarized by Apple to launch. This requirement helps ensure that these apps are free of known malware, without requiring that the apps be provided through the App Store. » (p.113)

**S01-27** — Les défenses anti-malware de macOS sont structurées en trois couches : (1) empêcher le lancement (App Store / Gatekeeper + Notarization), (2) bloquer l'exécution (Gatekeeper, Notarization, XProtect), (3) remédier au malware ayant été exécuté (XProtect).
> « Malware defenses are structured in three layers: 1. Prevent launch or execution of malware: App Store, or Gatekeeper combined with Notarization 2. Block malware from running on customer systems: Gatekeeper, Notarization, and XProtect 3. Remediate malware that has executed: XProtect » (p.120)

**S01-28** — Gatekeeper vérifie que tout logiciel téléchargé hors App Store provient d'un développeur identifié, est notarisé par Apple comme exempt de contenu malveillant connu, et n'a pas été altéré ; par défaut tout logiciel est vérifié à la première ouverture quelle que soit son origine.
> « Gatekeeper verifies that the software is from an identified developer, is notarized by Apple to be free of known malicious content, and hasn't been altered. […] by default, all software in macOS is checked for known malicious content the first time it's opened, regardless of how it arrived on the Mac. » (p.120)

**S01-29** — XProtect est la technologie antivirus intégrée de macOS, utilisant des signatures YARA mises à jour régulièrement et automatiquement (par défaut macOS vérifie ces mises à jour quotidiennement), indépendamment des mises à jour système.
> « macOS includes built-in antivirus technology called XProtect for the signature-based detection and removal of malware. The system uses YARA signatures […] which Apple updates regularly. […] By default, macOS checks for these updates daily. » (p.121-122)

**S01-30** — XProtect vérifie la présence de contenu malveillant connu lorsque : une app est lancée pour la première fois, une app a été modifiée, ou les signatures XProtect sont mises à jour ; en cas de détection il bloque le malware et le déplace dans la corbeille.
> « In macOS 10.15 or later, XProtect checks for known malicious content whenever: • An app is first launched • An app has been changed (in the file system) • XProtect signatures are updated. When XProtect detects known malware, it blocks it and moves it to the Trash. » (p.121)

**S01-31** — Apple peut émettre un ticket de révocation pour des apps malveillantes même déjà notarisées ; macOS vérifie régulièrement ces tickets en arrière-plan, plus fréquemment que les mises à jour de signatures XProtect.
> « Apple can also issue a revocation ticket for apps known to be malicious—even if they've been previously notarized. macOS regularly checks for new revocation tickets […] checks for revocation tickets happen in the background much more frequently than even the background updates that push new XProtect signatures. » (p.121)

### Mises à jour logicielles

**S01-32** — Les versions les plus récentes des OS Apple sont les plus sécurisées ; le système de mise à jour est conçu pour empêcher les attaques de downgrade vers une version plus ancienne vulnérable.
> « The most recent versions of Apple operating systems are the most secure. […] The update system is designed to prevent downgrade attacks, so that devices can't be rolled back to an older version of the operating system (which an attacker knows how to compromise) as a method of stealing user data. » (p.30)

**S01-33** — Les mises à jour sont livrées sans fil pour une adoption rapide des derniers correctifs de sécurité ; les utilisateurs Mac trouvent les mises à jour disponibles dans Réglages Système (macOS 13 ou ultérieur).
> « Mac users find available updates in System Settings (macOS 13 or later) […]. Updates are delivered wirelessly, for rapid adoption of the latest security fixes. » (p.55)

### Lockdown Mode

**S01-34** — Lockdown Mode est une protection optionnelle extrême, disponible sur macOS 13 ou ultérieur, conçue pour le très petit nombre d'individus susceptibles d'être ciblés par les menaces numériques les plus sophistiquées (spyware mercenaire ciblé) ; la plupart des gens ne sont jamais visés par de telles attaques.
> « Lockdown Mode is an optional, extreme protection that's designed for the very few individuals who, because of who they are or what they do, might be personally targeted by some of the most sophisticated digital threats such as targeted mercenary spyware. Most people are never targeted by attacks of this nature. […] Lockdown Mode is available in iOS 16, iPadOS 16, macOS 13, watchOS 10, or later. » (p.67)

**S01-35** — Lockdown Mode fait des compromis sur la fonctionnalité/performance pour réduire la surface d'attaque ; il impacte les services d'arrière-plan, la connectivité, FaceTime, Mail, Messages, Photos, Safari, Réglages Système, WebKit, etc.
> « Lockdown Mode makes tradeoffs for increased security at the expense of functionality, performance, or both. These tradeoffs impact: • Background services • Connectivity • Device management • FaceTime • GameCenter • Mail • Messages • Photos • Safari • System Settings • WebKit » (p.67-68)

### Pare-feu macOS

**S01-36** — macOS inclut un pare-feu intégré (configurable via Réglages Système > Confidentialité et sécurité sur macOS 13+) pouvant bloquer toutes les connexions entrantes, et empêcher le Mac de répondre aux sondages ICMP et aux scans de ports.
> « macOS includes a built-in firewall to protect the Mac from network access and denial-of-service attacks. […] • Block all incoming connections, regardless of app. […] • Prevent the Mac from responding to ICMP (Internet Control Message Protocol) probing and portscan requests. » (p.212)

### Protection matérielle micro / caméra

**S01-37** — Tous les MacBook Apple silicon et MacBook Intel à puce T2 disposent d'une déconnexion matérielle qui coupe le microphone dès que le capot est fermé, empêchant tout logiciel — même avec privilèges root ou noyau — d'activer le micro capot fermé.
> « All Apple silicon-based Mac laptops and Intel-based Mac laptops with the Apple T2 Security Chip feature a hardware disconnect that turns off the microphone whenever the lid is closed. […] The disconnect is designed to prevent any software—even with root or kernel privileges in macOS, and even the software on the T2 chip or other firmware—from engaging the microphone when the lid is closed. » (p.28)

**S01-38** — Le MacBook Neo combine logiciel système et éléments silicium dédiés dans l'A18 Pro pour empêcher tout logiciel non fiable — même root/noyau — d'activer la caméra sans allumer visiblement le voyant lumineux de caméra à l'écran. (Nouveauté ajoutée dans la révision de mars 2026.)
> « MacBook Neo combines system software and dedicated silicon elements within A18 Pro to provide additional security for the camera feed. The architecture is designed to prevent any untrusted software—even with root or kernel privileges in macOS—from engaging the camera without also visibly lighting the on-screen camera indicator light. » (p.29)

### Activation Lock / effacement à distance

**S01-39** — Erase All Content and Settings (effacer contenu et réglages) est disponible sur Mac et permet d'effacer l'intégralité du périphérique ; combiné avec Find My, il permet l'effacement à distance.
> « When a user erases the entire device—using Erase All Content and Settings, using Find My, [or remote wipe] » (p.… section Data Protection / glossaire) — « Erase All Content and Settings » listée comme option disponible pour iPad, iPhone, Mac, Apple Watch, Apple Vision Pro. (p.146 et révision history)

---

## Signes de reprise / syndication

Aucun. Document source primaire hébergé directement sur le domaine officiel `help.apple.com`. Métadonnées internes du PDF (auteur Apple Inc., InDesign Macintosh) cohérentes avec une production interne Apple. Le contenu n'est pas une republication d'un tiers.
