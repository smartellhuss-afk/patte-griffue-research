# Plan de recherche — Sécuriser son MacBook (bonnes pratiques pro 2026)

## Question initiale
> « Par quels moyens sécuriser son MacBook ? Quelles sont les bonnes pratiques et astuces de pro en 2026 pour protéger sa machine et ses données ? »

## Reformulation
Comment sécuriser efficacement un MacBook (matériel sous macOS) en 2026 : quels réglages
système, outils, comportements et bonnes pratiques de niveau professionnel permettent de
protéger à la fois **la machine** (accès physique, vol, intégrité du système) et **ses données**
(chiffrement, confidentialité, sauvegardes, défense contre les menaces réseau et logicielles) ?

## Langue de sortie
Français.

## Profil de budget
**Standard** : 5 facettes · 4 URL par facette · cap global de 20 URL.

---

## Contrat de recherche

### Table « Thème explicite de la question -> Facette couvrante » (aucun thème sacrifié)

| Thème explicite extrait de la question | Facette qui le couvre |
|---|---|
| « sécuriser son MacBook » (la machine, le système) | F1 — Durcissement système macOS et protection matérielle |
| « protéger sa machine » (intégrité, durcissement) | F1 — Durcissement système macOS et protection matérielle |
| « protéger ses données » | F2 — Chiffrement, sauvegardes et confidentialité des données |
| « bonnes pratiques 2026 » (hygiène, comptes, identité) | F3 — Hygiène des comptes, identité et authentification |
| « astuces de pro » / niveau avancé (réseau, anti-malware) | F4 — Défense réseau et anti-malware avancée |
| « protéger sa machine » (contexte mobilité / vol / perte) | F5 — Sécurité physique, perte/vol et usage en mobilité |

> Preuve : chacun des thèmes explicites de la question (sécuriser la machine, protéger les données,
> bonnes pratiques 2026, astuces de pro) est rattaché à au moins une facette. Aucun thème n'est abandonné.

### Budget estimé
- **Cartographie** : ~5 cartographes (1 par facette) chargés de collecter les URL candidates.
- **Extraction** : <= 20 extracteurs (cap global, 4 URL/facette max).
- **Vérification** : autant de vérificateurs que d'extractions retenues (1:1), pour contrôle adversarial des affirmations.

### Critères de réussite
1. Les 5 facettes sont couvertes par au moins 2 sources fiables et récentes (priorité 2025-2026).
2. Chaque thème explicite de la question reçoit des recommandations concrètes et actionnables.
3. Distinction claire entre fonctions natives macOS et outils/astuces tiers (« niveau pro »).
4. Sources priorisées : documentation Apple officielle, organismes de cybersécurité reconnus
   (ANSSI, NIST, CIS), chercheurs sécurité macOS réputés (Objective-See, etc.), presse tech sérieuse.
5. Spécificité 2026 : tenir compte de la version macOS courante et des menaces récentes (infostealers, etc.).
6. Recommandations réalistes pour un utilisateur individuel / pro indépendant (pas de flotte d'entreprise).

### Hors-périmètre
- Sécurité des iPhone/iPad et de l'écosystème iOS hors interaction directe avec le Mac.
- Administration de flottes MDM en entreprise (focus utilisateur individuel / pro indépendant).
- Mac sous puces Intel anciennes non supportées par macOS 2026.
- Développement d'applications sécurisées ; jailbreak / contournement.
- Comparatif/benchmark détaillé de produits antivirus payants (mention oui, benchmark non).
- Sécurité Windows ou Linux.

---

## Facettes

### F1 — Durcissement système macOS et protection matérielle
**Angle** : réglages natifs et fonctions de sécurité intégrées à macOS et à la puce Apple Silicon —
SIP (System Integrity Protection), Gatekeeper, XProtect, Secure Enclave, démarrage sécurisé,
Lockdown Mode, mises à jour automatiques, mot de passe firmware, pare-feu intégré, permissions
des applications (TCC).
**Requêtes** :
1. `macOS Sequoia 2026 security hardening guide SIP Gatekeeper Lockdown Mode`
2. `Apple Silicon Secure Enclave secure boot firmware password MacBook 2026`
3. `macOS built-in firewall XProtect TCC app permissions best practices`

### F2 — Chiffrement, sauvegardes et confidentialité des données
**Angle** : protection des données au repos et leur résilience — FileVault, chiffrement du disque,
Time Machine et stratégie 3-2-1, sauvegardes chiffrées hors site, Protection avancée des données
iCloud (chiffrement de bout en bout), gestion des données sensibles et effacement sécurisé.
**Requêtes** :
1. `FileVault encryption MacBook best practices 2026 recovery key`
2. `Time Machine encrypted backup 3-2-1 strategy Mac data protection`
3. `iCloud Advanced Data Protection end-to-end encryption Mac setup`

### F3 — Hygiène des comptes, identité et authentification
**Angle** : sécurité de l'identité et des accès — mots de passe forts et gestionnaire de mots de
passe (app Passwords / Keychain), passkeys, authentification à deux facteurs de l'Apple ID,
compte administrateur vs standard, Touch ID, clés de sécurité matérielles, protection anti-phishing.
**Requêtes** :
1. `Apple ID two-factor authentication security keys passkeys 2026`
2. `Mac password manager passkeys Keychain best practices`
3. `macOS standard vs admin account least privilege security`

### F4 — Défense réseau et anti-malware avancée
**Angle** : astuces de pro côté réseau et menaces logicielles — VPN, DNS chiffré, sécurité Wi-Fi
public, détection de malware macOS récent (stealers, adware), outils tiers (LuLu, Little Snitch,
KnockKnock, Malwarebytes), navigation sécurisée, blocage des trackers, mises à jour des apps tierces.
**Requêtes** :
1. `macOS malware 2026 infostealer Atomic detection protection tools`
2. `Little Snitch LuLu firewall Mac advanced network security`
3. `encrypted DNS VPN public WiFi security Mac best practices 2026`

### F5 — Sécurité physique, perte/vol et usage en mobilité
**Angle** : protection face au vol, à la perte et à l'accès physique — Localiser / Find My,
verrouillage d'activation, Protection des appareils volés, verrouillage d'écran et délais,
antivol physique (câble Kensington), mode voyage/mobilité, confidentialité en lieu public
(écran, ports USB).
**Requêtes** :
1. `Find My Mac activation lock stolen device protection 2026`
2. `MacBook theft protection physical security travel best practices`
3. `Mac screen lock USB port security public spaces privacy`

---

## MANIFESTE (vide — à remplir par les cartographes / extracteurs)

| ID | URL | Origine | Facette | Fiabilité | Statut extraction | Statut vérif |
|----|-----|---------|---------|-----------|-------------------|--------------|
|    |     |         |         |           |                   |              |
