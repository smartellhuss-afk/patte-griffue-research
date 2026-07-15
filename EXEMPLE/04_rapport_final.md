# Sécuriser son MacBook — pratiques de pro 2026

## 📊 Tableau de bord du run
- Sources exploitées : 20/20 · origines indépendantes : 20
- Affirmations : 141 Confirmé · 155 Corroboré (externe) · 35 Orphelin · 5 Contredit
- Taux d'orphelins : 10 %
- Couverture par facette : Durcissement système macOS et protection matérielle: ✓✓ · Chiffrement, sauvegardes et confidentialité des données: ✓✓ · Hygiène des comptes, identité et authentification: ✓✓ · Défense réseau et anti-malware avancée: ✓✓ · Sécurité physique, perte/vol et usage en mobilité: ✓✓
- Relance ciblée : oui

---

## ⭐ Résumé exécutif

Chaque puce porte son niveau de confiance. Ne montent ici que des faits **Confirmés** (≥2 origines indépendantes) ou **Corroborés (externe)** solides.

- **Activez FileVault — c'est la mesure n°1.** FileVault chiffre l'intégralité du volume au repos (et pas seulement le dossier perso) en AES-XTS ; sans lui, un disque retiré et branché ailleurs, ou monté en target disk mode, reste lisible. [S05-01] [S20-01] [S17-01] (Apple O1 + Jamf O7 + Intego O10 ; externes : Parachute, Kolide, Macworld, Forensic Focus) — **Confiance Élevée.**
- **Activez FileVault tôt.** Les données ajoutées puis supprimées AVANT activation restent non chiffrées et récupérables par analyse forensique. [S05-16] [S01-05] (Apple O1 ; externes : Passware, ElcomSoft, iBoysoft, Forensic Focus) — **Confiance Élevée.**
- **Conservez précieusement votre clé de récupération FileVault (24 caractères).** Sa perte, conjuguée à l'oubli du mot de passe, rend les données irrécupérables ; elle peut être stockée dans iCloud ou hors ligne. [S05-07] [S01-06] [S17-11] (Apple O1 + Jamf O7 + Intego O10 ; externes : iBoysoft, Scalefusion, Trio) — **Confiance Élevée.** À ne pas confondre avec la clé de récupération de COMPTE Apple (28 caractères).
- **Choisissez un mot de passe long plutôt que complexe.** La force croît exponentiellement avec la longueur ; privilégiez les passphrases longues mémorisables, un gestionnaire et une blocklist ; n'imposez ni règles de composition ni rotation périodique forcée. [S19-07] [S01-08] [S04-06 partiel] [S20-04] (NIST O9/O9bis + Apple O1 + ERNW O2 + CIS O11 ; externe : NIST SP 800-63B verbatim) — **Confiance Élevée.**
- **Activez la double authentification (2FA) sur le compte Apple.** Elle protège le compte même si le mot de passe est connu d'un tiers ; c'est aussi un prérequis pour l'Advanced Data Protection, les clés de sécurité et Activation Lock. [S09-01] [S19-10] (Apple O1 + NIST O9 ; externes : Macworld, Intego, CISA, Microsoft) — **Confiance Élevée.**
- **Adoptez les passkeys.** Fondées sur WebAuthn/FIDO2 et la cryptographie à clé publique, elles sont hautement résistantes à l'hameçonnage ; la clé privée reste sur l'appareil et n'est jamais transmise au serveur. [S08-02] [S08-04] [S19-13] (Apple O1 + NIST O9 ; externes : FIDO Alliance, Microsoft, Google, Meta) — **Confiance Élevée.**
- **Pour une protection renforcée, ajoutez des clés de sécurité matérielles FIDO2.** Elles servent de second facteur anti-phishing ; Apple impose au minimum deux clés, jusqu'à six au total (ex. YubiKey 5C NFC, FEITIAN ePass K9). Attention : perdre tous les appareils de confiance ET toutes les clés bloque le compte définitivement. [S07-05] [S07-06] [S07-13] [S04-14] (Apple O1 + ERNW O2 + NIST O9 ; externes : Intego, Computerworld, Macworld, AppleInsider, Yubico) — **Confiance Élevée.**
- **Gardez macOS à jour et ne désactivez pas les protections natives.** Les MAJ corrigent les failles et le système bloque les attaques de downgrade ; conservez Gatekeeper (n'autoriser que le logiciel signé/notarisé), XProtect (antivirus intégré, signatures YARA mises à jour automatiquement) et SIP activés. [S01-26] [S01-28] [S01-29] [S01-32] [S04-29] [S11-12] [S11-13] (Apple O1 + ERNW O2 + Sophos O4) — **Confiance Élevée.**
- **La menace n°1 sur Mac en 2026 = les infostealers par ingénierie sociale.** Familles actives (AMOS, DigitStealer, MacSync) diffusées par ClickFix, faux installeurs, malvertising et résultats de recherche IA empoisonnés ; le piège central est d'inciter à coller une commande dans le Terminal. Ne collez JAMAIS une commande Terminal venue d'un site web. [S10-01] [S10-02] [S10-03] [S11-06] (Microsoft O3 + Sophos O4 ; externes : Jamf, Netskope, Datadog, The Hacker News, CrowdStrike) — **Confiance Élevée.**
- **Ces malwares visent vos identifiants navigateur, le Keychain, les cookies/jetons de session et les wallets crypto** ; le vol d'identifiants mène à des prises de contrôle de comptes et le vol de wallet à une perte financière immédiate. [S10-05] [S11-01] [S11-04] [S10-15] (Microsoft O3 + Sophos O4 ; externes : Hackread, Datadog, Cointelegraph) — **Confiance Élevée.**
- **N'accordez pas les droits admin au quotidien.** Supprimez l'admin local par défaut et élevez les privilèges à la demande ; limitez sudo. [S11-14] [S04-11] [S04-12] (Sophos O4 + ERNW O2 ; externes : CIS Benchmarks, principe du moindre privilège NIST) — **Confiance Élevée.**
- **Activez le pare-feu macOS et le Stealth Mode.** Il bloque les connexions entrantes non sollicitées et ignore les scans de ports. [S01-36] [S04-15] (Apple O1 + ERNW O2 + CIS O11) — **Confiance Élevée.**
- **Activez Find My / Localiser pour la localisation et l'effacement à distance.** Find My active aussi Activation Lock, qui exige le mot de passe du compte avant de désactiver Find My, effacer ou réactiver le Mac — et dissuade la revente. [S20-05] [S14-01] [S14-05] [S01-39] (Apple O1 + Intego O10 ; externes : iDownloadBlog, HowToGeek, makeuseof) — **Confiance Élevée.**
- **Exigez le mot de passe au réveil et verrouillez la session inactive.** Configurable via Réglages Système > Écran verrouillé ; couplable au verrouillage automatique de l'économiseur. [S15-01] [S04-08] (Apple O1 + ERNW O2 ; externes : AppleInsider, MacMost) — **Confiance Élevée.** Limite honnête : verrouiller l'écran n'empêche pas un tiers d'éteindre/redémarrer le Mac et de se connecter [S15-04] — **Confiance Probable.**
- **Sauvegardez selon la règle 3-2-1 (3 copies, 2 supports, 1 hors site)** et chiffrez la sauvegarde Time Machine, surtout sur un portable ; Time Machine seul ne suffit pas. [S18-03] [S18-05] [S18-02] (OWC O8 + ERNW O2 ; externes : Backblaze, Veeam, Acronis, Datto, Apple Support) — **Confiance Élevée.** Rappel : le RAID n'est pas une sauvegarde. [S18-11] — **Confiance Élevée.**
- **Activez l'Advanced Data Protection (ADP) pour le chiffrement de bout en bout d'iCloud.** Elle étend l'E2EE à la majorité des catégories iCloud (sauvegarde, Photos, Notes…) ; requiert macOS 13.1+, la 2FA et une méthode de récupération. Contrepartie : l'accès web iCloud.com est désactivé et personne, pas même Apple, ne peut récupérer les données à votre place. [S06-02] [S06-05] [S06-11] [S06-10] (Apple O1 ; externes : Tom's Guide, Intego, iBoysoft, WUSTL) — **Confiance Élevée** sur les prérequis techniques, **Probable** sur la garantie « pas même Apple ».
- **Chiffrez vos requêtes DNS (DoH/DoT), nativement supportées depuis macOS Big Sur.** Un résolveur comme Quad9 (9.9.9.9) bloque les domaines malveillants et applique DNSSEC. À savoir : VPN et iCloud Private Relay contournent la config DNS, et les commandes CLI (dig, nslookup) ne passent pas par le DNS chiffré. [S13-02] [S13-01] [S13-10] [S13-09] (Quad9 O6 ; externes : Apple WWDC20, forums Apple Developer, NextDNS, blog macOS indépendant) — **Confiance Élevée.**
- **Sur Apple silicon, conservez le démarrage en « Full Security ».** Le boot sécurisé démarre dans la Boot ROM (racine de confiance matérielle), n'autorise que l'OS de confiance Apple, et le Signed System Volume (SSV) vérifie l'intégrité système ; descendre en Reduced Security n'est nécessaire que pour des kexts. [S02-01] [S02-05] [S02-06] [S01-18] [S04-01] [S04-02] (Apple O1 + ERNW O2 ; externes : Eclectic Light Co., Olivia A. Gallucci) — **Confiance Élevée.**
- **Outils tiers gratuits et open-source pour aller plus loin (Objective-See) :** LuLu (pare-feu sortant), KnockKnock (audit de persistance), BlockBlock (surveillance de persistance en continu), OverSight (alerte micro/webcam), RansomWhere? (anti-ransomware). [S12-02] [S12-03] [S12-04] [S12-06] [S12-05] (Objective-See O5 ; externes : GitHub officiel, Homebrew, MakeUseOf, BleepingComputer, SecurityWeek) — **Confiance Élevée.**
- **Le Mode Isolement (Lockdown Mode) est une protection extrême — réservée aux cibles à haut risque,** pas à l'utilisateur moyen ; disponible depuis macOS 13, au prix de fonctionnalités et de performances réduites. [S16-01] [S03-01] [S01-34] [S04-41] (Apple O1 + ERNW O2 ; externes : Bitdefender, MacRumors, 9to5Mac, notebookcheck) — **Confiance Élevée.**
- **Durcissement réseau/comptes recoupé par ≥2 origines indépendantes :** désactiver le compte invité (et l'accès invité aux partages), désactiver les services de partage réseau inutiles, désactiver le récepteur AirPlay quand il n'est pas utilisé. [S04-10] [S04-19] [S04-22] (ERNW O2 + CIS O11) — **Confiance Élevée.**
- **Protection matérielle native moderne sur les Mac récents :** la Secure Enclave isole clés et biométrie ; le micro est déconnecté matériellement à la fermeture du capot (aucun logiciel ne peut le réactiver) ; sur le MacBook Neo (A18 Pro, mars 2026) la caméra ne peut pas s'activer sans allumer visiblement le voyant. [S01-12] [S01-37] [S01-38] (Apple O1 + ERNW O2 ; externes : security.apple.com, Daring Fireball, AppleInsider, TidBITS) — **Confiance Élevée** (Secure Enclave, MacBook Neo), **Probable** (déconnexion micro, Apple seul).

---

## Réponse détaillée par facette

### Facette 1 — Durcissement système macOS et protection matérielle (✓✓)

**Boot sécurisé et intégrité système**
- Le Boot ROM est la racine matérielle immuable de la chaîne de confiance ; la puce exécute son code en premier. [S02-01] (Apple O1 ; externe : Full Metal Mac) — Confirmé, Élevée.
- Trois niveaux de politique de démarrage existent (Full / Reduced / Permissive) via Startup Security Utility ; le mode Full Security se comporte comme iOS et n'autorise que le logiciel le plus récent connu. [S01-16] [S02-05] [S04-01] [S04-02] (Apple O1 + ERNW O2 ; externe : Eclectic Light Co.) — Confirmé, Élevée. Reduced Security n'est requis que pour démarrer des kexts. [S02-06] — Confirmé, Élevée.
- Le boot sécurisé protège contre le rollback d'OS et le downgrade de politique (anti-rejeu via le Secure Storage Component). [S01-17] [S02-04] (Apple O1 ; externe : Olivia A. Gallucci) — Corroboré (externe), Probable.
- Le Signed System Volume (SSV), depuis macOS 11, vérifie l'intégrité système à l'exécution et rejette toute donnée non signée par Apple ; impossible à désactiver si FileVault est actif. [S01-18] [S01-19] [S02-08] [S04-04] (Apple O1 + ERNW O2 ; externe : support.apple.com verbatim) — Confirmé, Élevée.
- SIP (System Integrity Protection) limite l'écriture des fichiers système, activé par défaut depuis OS X 10.11 ; à laisser activé. [S01-21] [S04-03] (Apple O1 + ERNW O2) — Confirmé, Élevée.

**Protections anti-malware natives**
- Défense en 3 couches : empêcher (App Store/Gatekeeper/Notarisation), bloquer (Gatekeeper/Notarisation/XProtect), remédier (XProtect). [S01-27] (Apple O1 + ERNW O2 + Sophos O4) — Confirmé, Élevée.
- Notarisation requise par défaut depuis macOS 10.15 ; Gatekeeper vérifie développeur identifié + notarisation + intégrité à la première ouverture. [S01-26] [S01-28] [S04-30] [S04-33] [S11-12] (Apple O1 + ERNW O2 + Sophos O4) — Confirmé, Élevée.
- XProtect = antivirus intégré à signatures YARA, mises à jour automatiquement et indépendamment des MAJ système ; blocage + corbeille en cas de détection. [S01-29] [S01-30] [S04-31] [S11-13] (Apple O1 + ERNW O2 + Sophos O4) — Confirmé, Élevée. (Écart MINEUR de formulation : ERNW dit « temps réel », Apple « au lancement/modif/MAJ » — non substantiel.)
- Garder macOS à jour ; le système empêche les downgrade attacks. [S01-32] [S01-33] [S04-29] (Apple O1 + ERNW O2 + Sophos O4) — Confirmé, Élevée.
- Préférer les apps sandboxées et installer depuis l'App Store / sources vérifiées. [S04-32] [S04-33] (Apple O1 + ERNW O2) — Confirmé, Probable/Élevée.
- Limiter les kexts au profit des extensions système (kexts dépréciés depuis macOS 10.15/Big Sur). [S04-45] (Apple O1 + ERNW O2 ; externe : Apple Developer) — Confirmé, Élevée.

**Protection matérielle**
- La Secure Enclave est un sous-système isolé du processeur principal qui protège clés et biométrie Touch ID même si le noyau est compromis ; présente sur Mac Apple silicon et T2. [S01-11] [S01-12] (Apple O1 + ERNW O2 ; externe : security.apple.com) — Confirmé, Élevée.
- Moteur AES matériel : chiffrement en ligne sans exposer les clés au CPU/OS. [S01-13] [S17-14] (Apple O1 + Jamf O7 ; externe : eclecticlight.co) — Confirmé/Corroboré, Probable/Élevée.
- Memory Integrity Enforcement (MIE) sur A19/M5+, toujours actif. [S01-23] (Apple O1 ; externes : CyberScoop, Computerworld, 8kSec, Tom's Hardware) — Corroboré (externe), Élevée. (Réserve : exploit M5 contournant MIE publié 05/2026 — relativise le superlatif « inégalé ».)
- Déconnexion matérielle du micro à la fermeture du capot, qu'aucun logiciel ne peut réactiver. [S01-37] (Apple O1 ; externe : support.apple.com verbatim) — Corroboré (externe), Probable.
- MacBook Neo / A18 Pro (mars 2026) : caméra impossible à activer sans allumer visiblement le voyant à l'écran (« Secure Exclave »). [S01-38] (Apple O1 ; externes : Daring Fireball, AppleInsider, TidBITS) — Corroboré (externe), Élevée.

**Durcissement avancé (réduction de surface)**
- Recoupé par ≥2 origines : désactiver compte invité + accès invité aux partages [S04-10], désactiver services de partage réseau inutiles [S04-19], désactiver le récepteur AirPlay [S04-22] (ERNW O2 + CIS O11) — Corroboré (externe), Élevée.
- Origine unique ERNW (réglages macOS réels, durcissement plausible mais non recoupé) : désactiver Power Nap/Network Wake [S04-16], Handoff/Universal Control [S04-17], partage de mots de passe par proximité [S04-21], restreindre USB/accessoires [S04-42], verrouiller le trousseau de connexion [S04-13], NTP [S04-34], afficher les extensions de fichiers [S04-36], umask strict [S04-38], surveiller setuid/setgid [S04-39] (ERNW O2 seul) — Orphelin, Probable.
- Corroboré en externe (hors corpus) : désactiver AirDrop [S04-18] (NIST macos_security) ; durcir SSH (ciphers forts) [S04-23] ; désactiver .DS_Store sur partages réseau [S04-37] ; clés SSH dans la Secure Enclave [S04-43] (natif macOS 26) ; secure token / volume ownership [S04-44] ; images disque chiffrées AES-256 [S04-46] (ERNW O2 + externes) — Corroboré (externe), Élevée/Probable.
- Fait contextuel : macOS 26 Tahoe est le dernier macOS majeur supportant les Mac Intel. [S04-48] (ERNW O2 ; externes : Apple, MacRumors) — Confirmé, Élevée.

### Facette 2 — Chiffrement, sauvegardes et confidentialité des données (✓✓)

**FileVault**
- Chiffre toutes les données au repos (volumes internes + amovibles) en AES-XTS ; chiffre l'intégralité du volume, pas seulement le dossier perso. [S05-01] [S05-02] [S17-01] [S17-06] [S20-01] (Apple O1 + Jamf O7 + Intego O10 ; externe : Parachute) — Confirmé, Élevée.
- Sans identifiants/clé, un volume APFS interne reste chiffré même stockage retiré et branché ailleurs ; sans FileVault, accès possible via target disk mode. [S01-02] [S05-06] [S20-02] (Apple O1 + Intego O10 ; externes : Kolide, Macworld, Forensic Focus) — Confirmé, Élevée.
- Gestion des clés 100 % dans la Secure Enclave, jamais exposées au CPU (Apple silicon/T2). [S01-03] [S05-05] [S17-14] (Apple O1 + Jamf O7) — Confirmé, Probable.
- Sans FileVault sur Apple silicon/T2, le volume est chiffré mais la clé n'est protégée que par l'UID matériel. [S01-04] [S05-13] (Apple O1 ; externes : Eclectic Light Co., Kolide) — Corroboré (externe), Probable.
- Clé de récupération = 24 caractères aléatoires, accessible dans Réglages > Confidentialité > FileVault, stockable iCloud ou physiquement. [S05-07] [S05-08] [S01-06] (Apple O1 + Jamf O7 ; externes : iBoysoft, Scalefusion) — Confirmé, Élevée.
- En entreprise, le MDM peut mettre la clé sous séquestre (escrow). [S05-11] [S17-15] (Apple O1 + Jamf O7 ; externes : Addigy, Hexnode) — Confirmé, Probable/Élevée.
- Sur matériel moderne (Secure Enclave + moteur AES dédié), l'impact performance est quasi nul. [S17-14] (Apple O1 + Jamf O7 ; externes : eclecticlight.co, Kolide) — Confirmé, Élevée.
- Activer/désactiver FileVault exige le Mac allumé et branché secteur. [S17-05] (Jamf O7 ; externes : Apple, Macworld, OWC) — Confirmé, Probable.

**Advanced Data Protection (ADP) iCloud**
- Option facultative étendant l'E2EE à la majorité des catégories iCloud. [S06-01] [S06-02] (Apple O1 ; externes : Tom's Guide, Intego, iBoysoft) — Corroboré (externe), Élevée.
- Prérequis : 2FA, code/mot de passe d'appareil, au moins une méthode de récupération, macOS 13.1+. [S06-05] [S06-06] [S06-07] [S06-11] (Apple O1 ; externes : WUSTL, MacSolutions) — Confirmé/Corroboré, Élevée.
- ADP activé → accès web iCloud.com désactivé ; clé de récupération de COMPTE = 28 caractères ; personne, pas même Apple, ne peut accéder aux données E2EE. [S06-10] [S06-08] [S06-03] [S06-09] (Apple O1 ; externes : Apple 102630, 109345, WUSTL) — Corroboré (externe), Élevée (technique) / Probable (garantie cryptographique non auditable).

**Sauvegardes**
- Règle 3-2-1 : 3 copies, 2 supports, 1 hors site ; aucune panne unique n'atteint les 3 copies. [S18-03] [S18-04] [S18-10] (OWC O8 ; externes : Backblaze, Datto, Acronis, Veeam, Seagate) — Corroboré (externe), Élevée.
- Time Machine seul ne suffit pas. [S18-02] (OWC O8 ; externes : Backblaze, consensus industrie) — Corroboré (externe), Probable.
- Chiffrer la sauvegarde Time Machine (surtout sur portable). [S18-05] [S04-35] (OWC O8 + ERNW O2 ; externe : Apple « Encrypt Backup ») — Confirmé, Élevée.
- Disque TM ≥ 2× la capacité interne (règle attribuée à Apple) ; macOS alterne automatiquement entre plusieurs disques. [S18-07] [S18-08] (OWC O8 ; externe : Apple Support verbatim) — Corroboré (externe), Élevée.
- Le RAID n'est pas une sauvegarde ; RAID 0 = aucune redondance ; RAID 1 ne protège ni de la suppression, ni de la corruption, ni du vol/incendie. [S18-11] [S18-12] [S18-13] (OWC O8 ; externes : DiskInternals, 2BrightSparks, Macrium) — Corroboré (externe), Élevée.
- Sauvegarde cloud : Backblaze (continue, 30 jours d'historique de versions) ; alternative Backblaze B2 + Arq. [S18-15] [S18-16] (OWC O8 ; externes : docs Backblaze, Arq) — Corroboré (externe), Élevée.

**Confidentialité (origine unique ERNW, réglages réels mais non recoupés)**
- Restreindre les services de localisation [S04-25], désactiver le partage diagnostics/usage avec Apple [S04-26], contrôles stricts caméra/micro/contacts/agenda/photos (TCC) [S04-27], restreindre Siri/Apple Intelligence [S04-28] (ERNW O2 seul) — Orphelin, Probable.
- Effacement cryptographique : suppression de la media key par la Secure Enclave → volume inaccessible. [S01-07] [S05-15] (Apple O1 ; externes : Wikipedia crypto-shredding, swif.ai) — Corroboré (externe), Probable.
- Erase All Content and Settings disponible sur Mac ; combiné à Find My → effacement à distance. [S01-39] (Apple O1 + Intego O10 ; externes : Addigy, OWC) — Confirmé, Élevée.

### Facette 3 — Hygiène des comptes, identité et authentification (✓✓)

**Mots de passe (NIST SP 800-63B)**
- La force d'un mot de passe croît exponentiellement avec sa longueur. [S19-07] [S01-08] [S04-06 partiel] (NIST O9 + Apple O1 + ERNW O2) — Confirmé, Élevée.
- Supporter au moins 64 caractères ; encourager les passphrases longues mémorisables. [S19-02] [S19-08] (NIST O9 ; externes : texte NIST, xkcd 936) — Corroboré (externe), Élevée.
- Ne PAS imposer de règles de complexité obligatoires ; ne PAS forcer le changement périodique (seulement sur preuve de compromission). [S19-03] [S19-04] [S19-15] (NIST O9/O9bis ; externe : NIST verbatim « SHOULD NOT impose composition rules ») — Confirmé/Corroboré, Élevée. (Voir Désaccords : ERNW recommande l'inverse.)
- Vérifier les nouveaux mots de passe contre une blocklist (mots violés, dictionnaire, séquences, contexte) ; pas d'indices ni de questions de sécurité (KBA). [S19-05] [S19-06] (NIST O9 ; externe : texte NIST) — Corroboré (externe), Élevée.
- Utiliser un gestionnaire de mots de passe (génération longue/aléatoire/unique). [S19-09] (NIST O9 ; externe : NIST autorise les password managers) — Corroboré (externe), Élevée.
- Ne jamais exposer la valeur réelle du mot de passe ; stockage salé + haché ; transmission via HTTPS/TLS. [S19-16] [S19-17] (NIST O9 ; externe : texte NIST) — Corroboré (externe), Élevée.
- Le Mac entrelace le mot de passe avec l'UID matériel, force le brute-force sur l'appareil (~80 ms/essai) avec délais croissants. [S01-09] [S01-10] (Apple O1 ; externe : support.apple.com verbatim) — Corroboré (externe), Probable.

**2FA / MFA**
- La 2FA est une couche supplémentaire garantissant que seul l'utilisateur accède au compte même si le mot de passe est connu. [S09-01] [S19-10] (Apple O1 + NIST O9 ; externes : NIST, CISA, Microsoft) — Confirmé/Corroboré, Élevée.
- Connexion sur nouvel appareil : mot de passe du compte + code à 6 chiffres affiché sur appareil de confiance ou envoyé au numéro de confiance. [S09-03] [S09-04] (Apple O1 ; externes : Macworld, Intego) — Corroboré (externe), Élevée.
- Activation sur Mac : Réglages Système > [nom] > Sign-In & Security. [S09-05] (Apple O1 ; externes : Apple mac-help, Macworld) — Corroboré (externe), Élevée.
- NIST encourage fortement la MFA, surtout pour comptes à privilèges/accès distant ; SMS/voix classés « RESTRICTED » (vulnérables). [S19-11] [S19-12] (NIST O9 ; externe : NIST AAL2/AAL3) — Corroboré/Confirmé, Élevée.

**Passkeys et clés de sécurité**
- Les passkeys remplacent les mots de passe (passwordless), reposent sur WebAuthn + clé publique ; clé privée jamais transmise ni connue du serveur ; hautement anti-phishing. [S08-01] [S08-02] [S08-03] [S08-04] [S19-13] [S19-14] (Apple O1 + NIST O9 ; externes : FIDO Alliance, Microsoft, Google, Meta) — Confirmé, Élevée.
- Authentification autorisée par Touch ID / Face ID ; synchronisation via le Trousseau iCloud (E2EE) ; fonctionnent aussi entre appareils Apple et non-Apple par proximité. [S08-05] [S08-06] [S08-13] (Apple O1 + NIST O9 ; externes : FIDO, Corbado) — Confirmé/Corroboré, Élevée (Probable sur l'E2EE iCloud auto-déclaratif).
- Clés FIDO matérielles = 2e facteur à la place d'un appareil de confiance ; au minimum 2 clés, jusqu'à 6 ; prérequis 2FA + iOS 16.3/iPadOS 16.3/macOS Ventura 13.2+ ; exemples YubiKey 5C NFC, YubiKey 5Ci, FEITIAN ePass K9 NFC. [S07-01] [S07-05] [S07-06] [S07-07] [S07-08] [S07-12] [S04-14] (Apple O1 + ERNW O2 + NIST O9 ; externes : Intego, Computerworld, Macworld, Yubico) — Confirmé/Corroboré, Élevée.
- Risque majeur : perte de TOUS les appareils de confiance ET de toutes les clés → blocage DÉFINITIF du compte ; non supporté pour comptes enfants ni Managed Apple Accounts. [S07-13] [S07-14] (Apple O1 ; externes : Intego, Computerworld, TechRepublic) — Corroboré (externe), Élevée.
- Récupération iCloud Keychain : escrow protégé contre la force brute, max 10 tentatives puis destruction de l'enregistrement ; prévoir un contact de récupération. [S08-10] [S08-11] [S08-12] (Apple O1 ; externes : Six Colors, Authsignal) — Corroboré (externe), Probable (boîte noire HSM non auditée).

### Facette 4 — Défense réseau et anti-malware avancée (✓✓)

**Paysage de menaces 2026 (infostealers)**
- 3 familles macOS actives : DigitStealer (faux DynamicLake), MacSync (copier-coller Terminal), AMOS (faux installeurs IA). [S10-01] (Microsoft O3 + Sophos O4 ; externes : Jamf, Malwarebytes, Help Net Security) — Confirmé, Élevée.
- Vecteurs : ClickFix, DMG malveillants, malvertising / Google Ads, résultats de recherche IA empoisonnés (ChatGPT/Grok). [S10-02] [S11-08] [S11-09] (Microsoft O3 + Sophos O4 ; externes : The Hacker News, Datadog, Netskope, Huntress) — Confirmé, Élevée.
- Piège central : inciter l'utilisateur à coller une commande dans le Terminal. [S10-03] [S11-06] (Microsoft O3 + Sophos O4 ; externes : CyberSecurityNews, gbhackers) — Confirmé, Élevée.
- Exécution fileless via utilitaires natifs/AppleScript, pipelines en mémoire (`curl | base64 -d | gunzip`, osascript/JXA). [S10-04] [S11-07] (Microsoft O3 + Sophos O4 ; externes : Netskope, Jamf, SOC Prime) — Confirmé, Élevée.
- Cibles : identifiants navigateur, Keychain, cookies/jetons de session, wallets crypto (faux Ledger/Trezor), secrets dev (SSH, AWS, K8s). [S10-05] [S11-01] [S11-03] [S11-04] (Microsoft O3 + Sophos O4 ; externes : Datadog, 9to5Mac, Cointelegraph) — Confirmé, Élevée.
- Persistance via LaunchDaemon avec binaire d'aide caché dans le home ; sollicitation répétée du mot de passe macOS. [S11-18] [S11-10] (Sophos O4 ; externes : Trend Micro, Intego, Malwarebytes) — Confirmé, Élevée.
- Campagnes fondées sur l'ingénierie sociale (pas de 0-day) → éducation utilisateur critique. [S11-19] [S10-06] (Microsoft O3 + Sophos O4 ; externes : TechRadar) — Confirmé, Élevée.
- Impact : vol d'identifiants → prises de contrôle de comptes ; vol de wallet → perte financière immédiate. [S10-15] [S11-04] (Microsoft O3 + Sophos O4 ; externes : Hackread, Datadog) — Confirmé, Élevée.
- Suivi AMOS depuis ≥ avril 2023 ; variantes SHAMOS (août 2025), déc. 2025, févr. 2026. [S11-24] (Sophos O4 ; externes : Cyble, CrowdStrike, Huntress, Trend Micro) — Confirmé, Élevée.
- Chiffre de prévalence Sophos (~40 % des MAJ de protection macOS 2025, ~moitié des signalements stealers) : télémétrie propriétaire, à attribuer explicitement à Sophos, non reproductible indépendamment. [S11-20] (Sophos O4 seul ; externes : reprises MSN/TechRadar) — Corroboré (externe), Probable.

**Bonnes pratiques de défense**
- Bloquer/alerter le copier-coller dans le Terminal ; surveiller les flux curl/base64/gunzip/osascript/JXA. [S11-11] [S10-08] (Sophos O4 + Microsoft O3) — Confirmé, Élevée.
- Supprimer les droits admin local par défaut, élévation à la demande ; limiter sudo. [S11-14] [S04-11] [S04-12] (Sophos O4 + ERNW O2 ; externes : CIS, NIST) — Confirmé, Élevée.
- Décourager les DMG non signés / utilitaires « terminal-fix » non officiels. [S10-07] (Microsoft O3 + Sophos O4) — Confirmé, Élevée.
- Surveiller /Library/LaunchDaemons/ ; bloquer les binaires non signés depuis des chemins cachés du home. [S11-16] [S11-15] (Sophos O4 + Objective-See O5 ; externe : Trend Micro) — Confirmé/Corroboré, Élevée/Probable.
- Inspecter l'egress (POST sortants vers domaines récents/suspects) et la création transitoire de ZIP sous /tmp. [S10-11] [S10-12] [S11-22] (Microsoft O3 + Sophos O4 ; externes : Trend Micro, SOC Prime) — Confirmé, Élevée.
- Sécurité navigateur : utiliser un navigateur avec filtre de réputation/anti-phishing (principe générique transposable à Safari/Chrome/Firefox ; Microsoft cite Edge/SmartScreen). [S10-14] (Microsoft O3 seul ; externe : Microsoft Learn) — Corroboré (externe), Probable (orienté produit).

**Pare-feu et DNS**
- Activer le pare-feu macOS, bloquer les connexions entrantes, activer le Stealth Mode (ignore scans de ports). [S01-36] [S04-15] (Apple O1 + ERNW O2 + CIS O11) — Confirmé, Élevée.
- macOS Big Sur+ supporte nativement DoH et DoT ; Quad9 (9.9.9.9) bloque les menaces + applique DNSSEC. [S13-02] [S13-01] (Quad9 O6 ; externes : Apple WWDC20, Wikipedia, quad9.net) — Corroboré (externe), Élevée.
- DoH pour Wi-Fi non fiables (rarement bloqué, port 443) ; DoT pour réseaux contrôlés/entreprise (port 853). [S13-03] [S13-04] (Quad9 O6 ; externes : Simple DNS Plus) — Corroboré (externe), Probable.
- Profils DoH+DoT téléchargeables avec sommes SHA256 ; installation via profil de configuration ; vérification sur on.quad9.net. [S13-06] [S13-07] [S13-08] (Quad9 O6 ; externes : docs.quad9.net, Cloudflare setup) — Corroboré (externe), Élevée/Probable.
- App Store, dig et nslookup ne passent PAS par le DNS chiffré ; VPN et iCloud Private Relay le contournent. [S13-09] [S13-10] (Quad9 O6 ; externes : blog macOS indépendant, forums Apple Developer) — Corroboré (externe), Élevée.

**Outils tiers Objective-See (gratuits, open-source)**
- LuLu = pare-feu réseau (connexions sortantes). [S12-02] — Corroboré (externe), Élevée.
- KnockKnock = audit des éléments de persistance installés ; BlockBlock = surveillance/alerte continue de la persistance. [S12-03] [S12-04] (Objective-See O5 ; externes : GitHub, eclecticlight.co, MakeUseOf) — Corroboré (externe), Élevée.
- RansomWhere? (anti-ransomware générique), OverSight (alerte micro/webcam), ReiKey (détection keyloggers/event taps), TaskExplorer, Netiquette, KextViewr, DHS, What's Your Sign, DoNotDisturb. [S12-05] [S12-06] [S12-07] [S12-09] [S12-10] [S12-11] [S12-12] [S12-13] [S12-08] (Objective-See O5 ; externes : GitHub officiel, Homebrew, SecurityWeek, BleepingComputer) — Corroboré (externe), Élevée (DoNotDisturb : Probable, mécanisme plus étroit que « evil maid » — surveille l'ouverture du capot). Réserve : plusieurs outils anciens/peu maintenus (ReiKey, KextViewr, DHS, TaskExplorer).

### Facette 5 — Sécurité physique, perte/vol et usage en mobilité (✓✓)

**Verrouillage de session**
- Exiger le mot de passe au réveil via Réglages Système > Écran verrouillé ; coupler à l'économiseur d'écran + verrouillage auto des sessions inactives ; désactiver la connexion automatique. [S15-01] [S04-07] [S04-08] (Apple O1 + ERNW O2 ; externes : AppleInsider, MacMost) — Confirmé, Élevée.
- Menu déroulant « Require password after screen saver begins or display is turned off » avec délais d'« Immediately » à « 8 hrs » + « Never ». [S15-02] [S15-03] (Apple O1 ; externes : AppleInsider, MacMost, iDownloadBlog) — Corroboré (externe), Élevée.
- Limite honnête : verrouiller l'écran n'empêche pas un tiers d'éteindre/redémarrer le Mac et de se connecter — d'où l'intérêt d'un auto-logout. [S15-04] (Apple O1 ; externes : iBoysoft, Macworld, OSXDaily) — Corroboré (externe), Probable.
- Déverrouillage par Apple Watch et coins actifs (hot corners) pour verrouiller rapidement. [S15-07] [S15-08] (Apple O1 ; externes : XDA, AppleInsider, MacMost) — Confirmé, Élevée.

**Find My / Activation Lock**
- Find My permet localisation ET effacement à distance, et active Activation Lock (qui exige le mot de passe du compte ou le code avant de désactiver Find My, effacer ou réactiver le Mac, et dissuade la revente). [S20-05] [S20-06] [S14-01] [S14-05] (Apple O1 + Intego O10 ; externes : Apple Support, HowToGeek, makeuseof) — Confirmé, Élevée.
- Activation Lock persiste même après effacement à distance ; prérequis Apple silicon : macOS Catalina 10.15+ en Full Security ; T2 : Secure Boot + interdiction de boot externe ; 2FA requise. [S14-04] [S14-09] [S14-10] [S14-11] (Apple O1 + Intego O10 ; externes : idownloadblog, makeuseof) — Confirmé/Corroboré, Élevée/Probable.
- Désactivation à distance via iCloud.com/find > sélectionner le Mac > Remove ; recours possible à une « Activation Lock support request » avec preuve d'achat. [S14-08] [S14-13] (Apple O1 ; externes : HowToGeek, iBoysoft, SimplyMac) — Corroboré (externe), Élevée.
- Le mot de passe du compte ou le code est requis avant de désactiver Find My, effacer ou réactiver. [S14-03] (Apple O1 ; externes : idownloadblog, makeuseof, JumpCloud) — Corroboré (externe), Élevée.

**Vol / firmware / mobilité**
- Mot de passe firmware = Mac Intel uniquement ; sur Apple silicon, FileVault fournit la protection équivalente. [S20-08] [S04-40] (Intego O10 + ERNW O2 ; externe : Apple Support, Intel-only) — Confirmé, Élevée.
- Le mot de passe firmware doit être consigné hors du Mac (jamais escrowé en iCloud Keychain). [S20-09] (Intego O10 ; externes : macReports, Apple) — Corroboré (externe), Probable.
- Si le Mac volé est localisé dans un lieu privé : signaler à la police plutôt qu'intervenir. [S20-10] (Intego O10 ; externes : Apple Support, HowToGeek, AppleInsider) — Corroboré (externe), Élevée.
- Stolen Device Protection n'existe pas (encore) sur Mac, seulement sur iPhone (toujours vrai en juin 2026 ; iOS 26.4 l'a généralisé sur iPhone). [S20-11] (Intego O10 ; externes : MacRumors, Apple Support 120340) — Corroboré (externe), Probable (justifications = analyse Intego, pas une déclaration Apple).
- Mode Isolement (Lockdown Mode) : protection extrême optionnelle pour cibles à haut risque (spyware mercenaire), macOS 13+, au prix de fonctionnalités/performances. Sur Mac : Réglages Système > Confidentialité et sécurité > Mode Isolement > Activer et redémarrer. [S16-01] [S16-04] [S03-01] [S03-04] [S04-41] (Apple O1 + ERNW O2 ; externes : Bitdefender, MacRumors, 9to5Mac) — Confirmé/Corroboré, Élevée. Détails comportementaux : blocage de la plupart des pièces jointes Messages, FaceTime entrants limités (sauf contact appelé < 30 j), web complexe ralenti (JIT désactivé), pas d'inscription MDM, exclusion possible de sites de confiance Safari. [S03-05] [S03-06] [S03-07] [S03-10] [S03-11] (Apple O1 ; externes : MacRumors, iDownloadBlog) — Corroboré (externe), Élevée/Probable.

---

## ⚠️ Désaccords entre sources

**1. Règles de complexité des mots de passe — TRANCHÉ contre ERNW.**
- ERNW (O2, S04-06) recommande d'imposer des règles de complexité (mélange de types de caractères).
- NIST (O9/O9bis, S19-03), texte primaire verbatim : « Verifiers SHOULD NOT impose other composition rules » ; les règles de composition sont dépréciées en SP 800-63B Rev. 4 (août 2025) car elles produisent des motifs prévisibles (P@ssw0rd1).
- **Verdict (R01, C1) : CONTREDIT au détriment d'ERNW.** Privilégier longueur + passphrases + blocklist + gestionnaire ; ne PAS imposer de composition. La posture ERNW reste défendable pour un parc d'entreprise sous conformité héritée, mais c'est la posture datée. L'objectif « mot de passe fort » est partagé ; seul le MOYEN diffère.

**2. Désactiver Touch ID / biométrie — conflit de POSTURE non tranché au sens binaire.**
- ERNW (O2, S04-09) recommande de désactiver Touch ID et le déverrouillage Apple Watch pour réduire la surface d'attaque (modèle haut-risque).
- Apple (O1, S09-08 / S08-05) et NIST (O9) encouragent la biométrie comme facteur d'une MFA (commodité + sécurité). NIST primaire (FAQ) : la biométrie « may be used only as part of multi-factor authentication » — autorisée, jamais « à désactiver ». Touch ID sur Mac (capteur intégré à la Secure Enclave) correspond exactement au cas conforme.
- **Verdict (R01, C2) : IMPRÉCIS / conflit contextuel.** Garder Touch ID activé pour l'usage standard ; le désactiver UNIQUEMENT en profil de menace élevé (journaliste, dissident, voyage à risque) où le déverrouillage forcé/coercition est un risque réel. ERNW est minoritaire et marque cette mesure « OPTIONAL » dans son propre guide.

**3. Date d'introduction de FileVault 2 — erreur factuelle tranchée.**
- Jamf (O7, S17-02) date FileVault 2 / OS X Lion 10.7 de 2007.
- **Verdict (R01, C3) : CONTREDIT.** Date correcte = 2011 (OS X Lion 10.7) ; le FileVault original (dossier perso seul) datait de 2003 (Panther). « 2007 » est faux (presse technique convergente : TechTarget, Macworld, AppleInsider). Le reste de S17 sur FileVault (AES-XTS, volume entier) reste valide.

**4. XProtect « temps réel » vs « événementiel » — écart MINEUR de formulation, non substantiel.**
- ERNW (S04-31) décrit XProtect comme « temps réel » ; Apple (S01-29/30) précise « au lancement / app modifiée / MAJ de signatures ». Pas de désaccord sur le fond (XProtect existe et agit).

**Affirmations contredites/imprécises à ne pas reprendre telles quelles :**
- S17-08 (Jamf) : « chiffrer l'espace vide empêche d'implanter un malware » — causalité techniquement abusive (le chiffrement de volume ≠ protection anti-malware/runtime). Imprécis.
- S17-13 (Jamf) : conformité « NIST SP 800-179 r1 » — référence obsolète (brouillon abandonné en 2022, macOS 10.12) ; le guide actuel est SP 800-219 (mSCP). Imprécis.
- S14-12 (Apple, erreur d'extraction) : réactivation = « (e-mail OU téléphone) ET mot de passe », pas les trois cumulés. Imprécis.
- S15-05 (Apple) : « un admin ne peut pas déverrouiller l'écran d'un autre admin » — vrai pour l'authentification d'un panneau de Réglages, mais ambigu pour l'économiseur d'écran (par défaut un admin peut en déverrouiller un autre, selon Jamf/OWC). Imprécis.

---

## 🕳️ Limites & zones d'ombre

**Forte dépendance à Apple comme origine unique (auto-déclaratif).** Apple (O1) est l'origine de 11 des 20 sources. Toute concordance « inter-pages Apple » est de la syndication interne = 1 seule confirmation. Les détails techniques profonds reposant sur la seule parole d'Apple — non audités par un tiers — sont à présenter comme « selon Apple » : architecture interne FileVault/KEK, MIE/KIP/PAC, chiffres 80 ms et table de délais [S01-09] [S01-10], itinéraires d'escrow et garanties E2EE « pas même Apple » [S06-03] [S06-09] [S08-07] [S08-11], déconnexion matérielle du micro [S01-37]. Confiance Probable, non Élevée.

**Orphelins importants (35, ≈10 %).** Le gros est la liste de durcissement ERNW à origine unique, non recoupée par une 2e origine du corpus ni (pour 12 items) par CIS : verrouillage du trousseau [S04-13], Power Nap/Network Wake [S04-16], Handoff/Universal Control [S04-17], limitation iCloud [S04-20], partage de mots de passe par proximité [S04-21], hostname [S04-24], localisation [S04-25], diagnostics [S04-26], TCC caméra/micro [S04-27], Siri/Apple Intelligence [S04-28], NTP [S04-34], extensions de fichiers [S04-36]. Ce sont des réglages macOS réels et des pratiques de durcissement plausibles, mais à présenter comme recommandations ERNW non confirmées. Côté Apple, S05-14 (Data Protection Class C) reste orphelin plausible ; S07-10/11/16 (détails procéduraux clés de sécurité, dont le seuil « 90 jours ») sont des politiques internes Apple non recoupées.

**Facettes structurellement mono-origine dans le corpus (rachetées par l'externe).** Advanced Data Protection (Apple seul, S06), DNS chiffré/Quad9 (Quad9 seul, S13), outils Objective-See (Objective-See seul, S12), sauvegardes 3-2-1 (OWC seul, S18), NIST passwords (NIST/Netwrix seul, S19), Activation Lock (Apple seul pour les détails, S14). Aucune n'a de 2e origine INTERNE ; toutes sont corroborées en externe, mais le statut « Confirmé » strict y est par construction inatteignable.

**Réserves de fraîcheur.**
- L'escrow iCloud des clés FileVault a évolué : depuis macOS Tahoe (2025), la clé de récupération FileVault est stockée dans iCloud Keychain E2EE (Six Colors, 05/2026) — ne contredit pas S20-09 (qui vise le firmware password) mais date l'environnement de S17-10/S20-09.
- DNSSEC est désormais activé sur TOUS les endpoints Quad9 (depuis le 15/06/2026) : l'étiquette « No DNSSEC » de 9.9.9.10/12 dans la doc macOS est obsolète [S13-05].
- S20 (Intego) date de juillet 2024 (M1/M2/M3 cités alors que M4/M5 existent) ; ses conclusions tiennent en juin 2026.
- Le superlatif MIE « inégalé » [S01-23] est relativisé par un exploit M5 publié en 05/2026.

**Biais à garder en tête.** Constructeur (Apple : ton promotionnel, omission des limites/CVE) ; éditeur EDR (Sophos : chiffre télémétrique propriétaire S11-20, recommandations orientées produit) ; éditeur produit (Microsoft : Defender/Edge/SmartScreen ; Jamf : angle MDM ; OWC : matériel/RAID ; Netwrix : IAM ; Objective-See : auto-promotion sans évaluation d'efficacité). Aucun de ces biais n'a produit d'erreur factuelle hormis la date FileVault de Jamf (S17-02).

**Inaccessibles / non vérifiables.** Les propriétés « boîte noire » côté serveur Apple (clés inconnues d'Apple, destruction d'escrow après 10 tentatives) ne sont auditables par aucun tiers — à citer comme déclarations du constructeur.

---

## 📚 Bibliographie

| ID | Source | Origine | URL | Fiabilité | Date |
|---|---|---|---|---|---|
| S01 | Apple Platform Security (March 2026) | O1 — Apple Inc. | help.apple.com | A | 2026-03 |
| S02 | Boot process for a Mac with Apple silicon | O1 — Apple Inc. | https://support.apple.com/guide/security/boot-process-secac71d5623/web | A | 2021-02-18 (rév. périodique) |
| S03 | About Lockdown Mode (Apple Support) | O1 — Apple Inc. | https://support.apple.com/en-us/105120 | A | — |
| S04 | Hardening Guide macOS 26 Tahoe 1.0 | O2 — ERNW GmbH | github.com/ernw/hardening | A | 2026-02 |
| S05 | Volume encryption with FileVault in macOS | O1 — Apple Inc. | https://support.apple.com/guide/security/volume-encryption-with-filevault-sec4c6dc1b6e/web | A | 2026-01-28 |
| S06 | How to turn on Advanced Data Protection for iCloud | O1 — Apple Inc. | https://support.apple.com/en-us/108756 | A | 2026-04-17 |
| S07 | About Security Keys for Apple Account | O1 — Apple Inc. | https://support.apple.com/en-us/102637 | A | — |
| S08 | About the security of passkeys | O1 — Apple Inc. | https://support.apple.com/en-us/102195 | A | — |
| S09 | Two-factor authentication for Apple Account | O1 — Apple Inc. | https://support.apple.com/en-us/102660 | A | — |
| S10 | Infostealers without borders: macOS, Python stealers, platform abuse | O3 — Microsoft Threat Intelligence | https://www.microsoft.com/en-us/security/blog/2026/02/02/infostealers-without-borders-macos-python-stealers-and-platform-abuse/ | A | 2026-02-02 |
| S11 | Why AMOS matters: the macOS malware stealing data at scale | O4 — Sophos X-Ops | https://www.sophos.com/en-us/blog/why-amos-matters-the-macos-malware-stealing-data-at-scale | A | — |
| S12 | Objective-See Tools (LuLu, KnockKnock, BlockBlock…) | O5 — Objective-See Foundation | https://objective-see.org/tools.html | A | — |
| S13 | Big Sur and later (Encrypted) — Quad9 documentation | O6 — Quad9 Foundation | https://docs.quad9.net/Setup_Guides/MacOS/Big_Sur_and_later_(Encrypted)/ | A | © 2023-2024 |
| S14 | Activation Lock for Mac (Apple Support) | O1 — Apple Inc. | https://support.apple.com/en-us/102541 | A | — |
| S15 | Require a password after waking your Mac | O1 — Apple Inc. | https://support.apple.com/guide/mac-help/require-a-password-after-waking-your-mac-mchlp2270/mac | A | — |
| S16 | Lockdown Mode security for Apple devices | O1 — Apple Inc. | https://support.apple.com/en-lamr/guide/security/sec2437264f0/web | A | — |
| S17 | What is FileVault disk encryption (Jamf / Jesus Vigo) | O7 — Jamf | https://www.jamf.com/blog/filevault-disk-encryption-on-mac/ | B | — |
| S18 | Time Machine is just the start: 3-2-1 Mac backup plan (OWC) | O8 — OWC | https://eshop.macsales.com/blog/98395-time-machine-is-just-the-start-how-to-build-a-bulletproof-3-2-1-mac-backup-plan/ | B | 2026-04-15 |
| S19 | NIST Password Guidelines (SP 800-63B) — Netwrix / Joe Dibley | O9 — NIST via Netwrix | https://netwrix.com/en/resources/blog/nist-password-guidelines/ | B | 2026-02-23 |
| S20 | Do this now to protect your Mac (Stolen Device Protection) — Intego | O10 — Intego | https://www.intego.com/mac-security-blog/do-this-now-to-protect-your-mac-in-case-it-gets-stolen-device-protection/ | B | 2024-07-24 |
| R01 / O11 | CIS Apple macOS Benchmark (+ NIST SP 800-63B-4 primaire) | O11 — CIS / O9bis — NIST | https://www.cisecurity.org/benchmark/apple_os ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf | A | 2026-06-19 (rattrapage r2) |
