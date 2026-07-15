# S08 — About the security of passkeys (Apple Support)

- **URL** : https://support.apple.com/en-us/102195
- **Origine primaire** : Apple Inc. (documentation officielle constructeur / éditeur du système d'exploitation macOS, iOS, iPadOS). Le contenu est produit et publié directement par Apple — pas de republication tierce.
- **Date de consultation** : 2026-06-19
- **Date de publication / mise à jour de la page** : 16 septembre 2024
- **Fiabilité héritée** : A
- **Statut** : OK (page accessible, gratuite, lisible)
- **Facette** : Hygiène des comptes, identité et authentification

---

## Faits extraits

### S08-01 — Les passkeys remplacent les mots de passe (sign-in sans mot de passe)
Les clés d'accès (passkeys) sont conçues comme un remplacement des mots de passe, offrant une connexion sans mot de passe plus pratique et plus sûre.
> « Passkeys are a replacement for passwords that are designed to provide websites and apps a passwordless sign-in experience that is both more convenient and more secure. »

### S08-02 — Les passkeys résistent au phishing et sont toujours robustes
Les clés d'accès sont résistantes à l'hameçonnage et toujours fortes par construction.
> « are resistant to phishing, are always strong » / « highly phishing-resistant »

### S08-03 — Reposent sur le standard WebAuthn et la cryptographie à clé publique
Les passkeys s'appuient sur le standard Web Authentication (WebAuthn) qui utilise la cryptographie à clé publique ; le système d'exploitation crée une paire de clés cryptographiques unique associée au compte.
> « the operating system creates a unique cryptographic key pair to associate with an account »

### S08-04 — La clé privée n'est jamais transmise ni connue du serveur
Aucun secret partagé n'est transmis lors de l'authentification ; le serveur n'apprend jamais la clé privée. (Élimine la fuite par compromission de base de données côté service.)
> « The server never learns what the private key is » ; « No shared secret is transmitted »

### S08-05 — Authentification autorisée par Touch ID ou Face ID
Sur les appareils Apple disposant de Touch ID ou Face ID, la biométrie peut être utilisée pour autoriser l'usage de la clé d'accès.
> « On Apple devices with Touch ID or Face ID available, they can be used to authorize use of the passkey »

### S08-06 — Synchronisation des passkeys via iCloud Keychain (Trousseau iCloud)
Les clés d'accès se synchronisent entre les appareils de l'utilisateur via le Trousseau iCloud.
> « Passkeys sync across a user's devices using iCloud Keychain. »

### S08-07 — iCloud Keychain est chiffré de bout en bout, clés inconnues d'Apple
Le Trousseau iCloud est chiffré de bout en bout avec des clés cryptographiques fortes qu'Apple ne connaît pas.
> « iCloud Keychain is end-to-end encrypted with strong cryptographic keys not known to Apple »

### S08-08 — La double authentification (2FA) est requise pour tout compte Apple utilisant iCloud Keychain
Tout compte Apple utilisant le Trousseau iCloud exige l'authentification à deux facteurs.
> « any Apple Account using iCloud Keychain requires two-factor authentication »

### S08-09 — Première connexion : mot de passe + code de vérification à six chiffres
La première connexion nécessite deux informations : le mot de passe du compte Apple et un code de vérification à six chiffres.
> « Two pieces of information are required — the Apple Account password and a six-digit verification code. »

### S08-10 — Récupération des passkeys via l'escrow du Trousseau iCloud, protégé contre la force brute
Les clés d'accès peuvent être récupérées via l'escrow (séquestre) du Trousseau iCloud, lui-même protégé contre les attaques par force brute.
> « Passkeys can be recovered through iCloud keychain escrow, which is also protected against brute-force attacks »

### S08-11 — Limite de 10 tentatives d'authentification, puis destruction de l'enregistrement d'escrow
Pour la récupération, l'utilisateur doit saisir le code de l'appareil ; iOS, iPadOS et macOS n'autorisent que 10 tentatives, et après le dixième échec l'enregistrement d'escrow est détruit.
> « iOS, iPadOS, and macOS allow only 10 attempts to authenticate » ; « After the tenth failed attempt, the escrow record is destroyed »

### S08-12 — Mettre en place un contact de récupération de compte
Il est recommandé de configurer un contact de récupération de compte pour toujours conserver l'accès au compte.
> « set up an account recovery contact to make sure that they always have access »

### S08-13 — Les passkeys fonctionnent sur les appareils Apple et non-Apple à proximité physique
Les clés d'accès fonctionnent sur tous les appareils Apple de l'utilisateur, et même sur des appareils non-Apple à proximité physique (connexion inter-appareils).
> « work across all of your Apple devices, and even non-Apple devices within physical proximity »

---

## Note sur le biais perçu

Source = constructeur (Apple) décrivant ses propres mécanismes de sécurité. Biais favorable attendu :
le document met en avant les forces des passkeys et du Trousseau iCloud (« more secure »,
« highly phishing-resistant », chiffrement de bout en bout) sans discuter de limites, de
modèles de menace résiduels, ni de comparatifs externes. Néanmoins, sur les faits techniques
(WebAuthn, cryptographie à clé publique, 2FA obligatoire, limite des 10 tentatives), la
documentation Apple fait autorité (fiabilité A) — c'est la source primaire de référence pour
ces mécanismes. À pondérer si la question porte sur les inconvénients/risques résiduels.

## Signes de reprise / syndication

Aucun. Contenu de support officiel Apple, hébergé sur support.apple.com, produit en interne
par Apple. Pas d'agence de presse, pas d'auteur tiers, pas de republication d'un contenu
externe détectée. Page de la base de connaissances Apple (article HT/numéro 102195).

## Portée vis-à-vis de la question

Pertinence indirecte mais solide : la page traite spécifiquement des passkeys et du Trousseau
iCloud, qui s'appliquent au MacBook (macOS explicitement cité). Elle alimente surtout le volet
« authentification / identité / hygiène de compte » (passkeys, 2FA, contact de récupération,
chiffrement de bout en bout) plutôt que la sécurisation matérielle du MacBook (FileVault,
verrouillage, pare-feu) qui n'est pas couverte ici.
