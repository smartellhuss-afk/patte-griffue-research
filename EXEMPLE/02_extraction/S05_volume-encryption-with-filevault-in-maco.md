# Source S05 — Volume encryption with FileVault in macOS

- **sourceId** : S05
- **URL** : https://support.apple.com/guide/security/volume-encryption-with-filevault-sec4c6dc1b6e/web
- **Titre de la page** : « Volume encryption with FileVault in macOS - Apple Support »
- **ORIGINE primaire** : Apple Inc. — éditeur du système d'exploitation macOS et auteur de la documentation officielle (Apple Platform Security Guide). C'est le constructeur lui-même qui produit et publie ce contenu, pas un republieur tiers. Origine primaire confirmée.
- **Date de consultation** : 2026-06-19
- **Date de révision affichée** : 28 janvier 2026
- **Fiabilité héritée** : A (documentation officielle constructeur, source de référence)
- **Statut** : OK (accessible, lisible, non payant)
- **Facette** : Chiffrement, sauvegardes et confidentialité des données

---

## Faits extraits

### S05-01 — FileVault chiffre toutes les données au repos
**Énoncé** : FileVault est une capacité de chiffrement intégrée à macOS qui sécurise l'ensemble des données au repos, sur les volumes des supports de stockage internes et amovibles.
**Citation** : « built-in encryption capability, to secure all data at rest » ; opère sur « full volumes on internal and removable storage devices ».

### S05-02 — Algorithme de chiffrement AES-XTS
**Énoncé** : FileVault utilise l'algorithme de chiffrement de données AES-XTS.
**Citation** : « the AES-XTS data encryption algorithm ».

### S05-03 — Chiffrement à l'activation, fichiers existants et nouveaux
**Énoncé** : Une fois FileVault activé par l'utilisateur, les données sont chiffrées — fichiers existants comme nouveaux fichiers écrits.
**Citation** : Data undergoes encryption « after a user turns on FileVault on a Mac », affecting both existing and newly written files.

### S05-04 — Protection de la clé par mot de passe utilisateur + UID matériel (Apple silicon / T2)
**Énoncé** : Sur Mac à puce Apple silicon ou T2, la clé de chiffrement du volume est enveloppée par une clé de chiffrement de clé (KEK), elle-même protégée par la combinaison du mot de passe de l'utilisateur et de l'UID matériel.
**Citation** : « is wrapped with a key encryption key (KEK). The KEK is protected by a combination of the user's password and hardware UID. »

### S05-05 — Toutes les manipulations de clés dans la Secure Enclave, jamais exposées au CPU
**Énoncé** : Toute la gestion des clés FileVault se déroule dans la Secure Enclave ; les clés de chiffrement ne sont jamais exposées directement au processeur (CPU).
**Citation** : « All FileVault key handling occurs in the Secure Enclave; encryption keys are never directly exposed to the CPU. »

### S05-06 — Volume protégé même si le stockage est retiré physiquement
**Énoncé** : Sans identifiants de connexion valides ni clé de récupération cryptographique, les volumes APFS internes restent chiffrés et protégés contre tout accès non autorisé, même si le support de stockage est physiquement retiré et connecté à un autre ordinateur.
**Citation** : « Without valid login credentials or a cryptographic recovery key, the internal APFS volumes remain encrypted and are protected from unauthorized access even if the physical storage device is removed and connected to another computer. »

### S05-07 — Clé de récupération de 24 caractères aléatoires
**Énoncé** : Lorsque FileVault est activé, une clé de récupération est générée ; il s'agit d'une suite de 24 chiffres et lettres aléatoires.
**Citation** : « a recovery key is generated. The recovery key is a sequence of 24 random numbers and letters. »

### S05-08 — Emplacement de la clé de récupération dans les Réglages Système
**Énoncé** : L'utilisateur peut accéder à la clé de récupération dans Réglages Système > Confidentialité et sécurité > FileVault, et la stocker via le trousseau iCloud ou physiquement.
**Citation** : Users can access it in « System Settings under Privacy & Security > FileVault » and store it via iCloud Keychain or physically.

### S05-09 — Synchronisation sécurisée de la clé via le trousseau iCloud
**Énoncé** : En utilisant le trousseau iCloud, la clé de récupération est synchronisée de manière sécurisée avec les autres mots de passe de l'utilisateur.
**Citation** : « When using iCloud Keychain, the recovery key is securely synchronized along with other user passwords. »

### S05-10 — Clé de récupération à conserver en lieu sûr hors iCloud
**Énoncé** : Si l'utilisateur n'utilise pas iCloud, la clé de récupération FileVault lui est présentée et doit être conservée en lieu sûr.
**Citation** : « When not using iCloud, the user is presented with the FileVault recovery key which should be stored in a safe location. »

### S05-11 — Séquestre de la clé par la gestion d'appareils (Mac gérés)
**Énoncé** : Sur les Mac gérés, le service de gestion d'appareils (MDM) de l'organisation peut, en option, mettre la clé sous séquestre (escrow).
**Citation** : « On managed Mac computers, the organization's device management service can optionally escrow the key. »

### S05-12 — Tout volume APFS créé avec une clé de chiffrement par défaut
**Énoncé** : Tous les volumes APFS sont créés avec une clé de chiffrement de volume par défaut.
**Citation** : « All APFS volumes are created with a volume encryption key by default. »

### S05-13 — Volume déjà chiffré même si FileVault non activé au premier démarrage (Apple silicon / T2)
**Énoncé** : Si FileVault n'est pas activé pendant l'Assistant réglages initial sur un Mac Apple silicon ou T2, le volume est tout de même chiffré, mais la clé de chiffrement du volume n'est protégée que par l'UID matériel dans la Secure Enclave (donc pas par le mot de passe utilisateur tant que FileVault n'est pas activé).
**Citation** : « If FileVault isn't turned on in a Mac with Apple silicon or a Mac with the T2 chip during the initial Setup Assistant process, the volume is still encrypted but the volume encryption key is protected only by the hardware UID in the Secure Enclave. »

### S05-14 — Implémentation via Data Protection Classe C (Apple silicon)
**Énoncé** : Sur Mac Apple silicon, FileVault est implémenté à l'aide de la classe de protection des données « Class C » avec une clé de volume.
**Citation** : « FileVault on a Mac with Apple silicon is implemented using Data Protection Class C with a volume key. »

### S05-15 — Media key : suppression rapide et sécurisée des données
**Énoncé** : La media key n'apporte pas de confidentialité supplémentaire ; elle est conçue pour permettre une suppression rapide et sécurisée des données, car sans elle le déchiffrement est impossible (effacement instantané/cryptographique).
**Citation** : « The media key doesn't provide additional confidentiality of data; instead, it's designed to enable swift and secure deletion of data because without it decryption is impossible. »

### S05-16 — Limite : données effacées avant activation potentiellement récupérables
**Énoncé** : Les données ajoutées puis supprimées AVANT l'activation de FileVault ne sont pas chiffrées et peuvent être récupérables avec des outils forensiques de récupération de données — d'où l'intérêt d'activer FileVault le plus tôt possible.
**Citation** : « Data that was added and then deleted before turning on FileVault isn't encrypted and may be recoverable with forensic data recovery tools. »

---

## Note sur le biais perçu
Source constructeur (Apple) décrivant ses propres mécanismes de sécurité : ton naturellement promotionnel/affirmatif sur l'efficacité de FileVault et de la Secure Enclave. Aucun benchmark indépendant ni comparaison concurrentielle. Néanmoins, contenu technique précis et vérifiable, à valeur de documentation de référence. La limite forensique (S05-16) est mentionnée honnêtement, ce qui tempère le biais.

## Signes de reprise / syndication
Aucun. Contenu original publié directement par Apple sur son domaine officiel `support.apple.com` (Apple Platform Security). Pas de citation d'agence de presse ni d'auteur tiers. Origine primaire = Apple Inc.

## Faits absents / non disponibles
- Taille de clé AES (128/256 bits) : non précisée sur cette page.
- Impact sur les performances : non abordé sur cette page.
