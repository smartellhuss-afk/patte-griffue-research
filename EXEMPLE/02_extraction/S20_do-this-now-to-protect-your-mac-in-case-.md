# Extraction S20 — Protéger son Mac en cas de vol (Stolen Device Protection)

- **Source ID** : S20
- **URL** : https://www.intego.com/mac-security-blog/do-this-now-to-protect-your-mac-in-case-it-gets-stolen-device-protection/
- **ORIGINE primaire** : Intego — The Mac Security Blog. Article original signé **Kirk McElhearn et Joshua Long** (journalistes/analystes sécurité d'Intego, éditeur de logiciels de sécurité macOS). Pas de syndication détectée : contenu rédactionnel propre à Intego.
- **Date de publication** : 24 juillet 2024
- **Date de consultation** : 2026-06-19
- **Fiabilité héritée** : B
- **Statut** : OK
- **Facette** : Sécurité physique, perte/vol et usage en mobilité

---

## Faits extraits

### S20-01 — FileVault est la fonction la plus importante à activer
**Énoncé** : Le chiffrement FileVault est présenté comme la fonctionnalité la plus importante à activer pour protéger les données d'un Mac.
**Citation** : « The most important feature to enable » — FileVault « encrypts everything on your Mac's drive, and your password is the key that unlocks the encryption ».

### S20-02 — Sans FileVault, les données restent accessibles physiquement
**Énoncé** : Sans FileVault, un voleur peut accéder à tous les fichiers en démarrant le Mac depuis un disque externe ou via le mode disque cible (target disk mode).
**Citation** : Without it, thieves could « start it up from an external disk » or use « target disk mode » to access all files.

### S20-03 — Où activer FileVault
**Énoncé** : FileVault s'active dans Réglages Système > Confidentialité et sécurité > FileVault.
**Citation** : « Enable FileVault via System Settings > Privacy & Security > FileVault. »

### S20-04 — Le mot de passe de session est la clé du chiffrement
**Énoncé** : Le mot de passe de connexion est critique car il déverrouille le chiffrement FileVault ; il doit être impossible à deviner.
**Citation** : « your password is the key that unlocks the encryption » ; recommandation de choisir des mots de passe « impossible to guess ».

### S20-05 — Find My permet la localisation et l'effacement à distance
**Énoncé** : Find My (Localiser) permet de retrouver un Mac perdu ou volé et de l'effacer à distance pour supprimer toutes les données.
**Citation** : Find My « not only helps you locate it if it's lost or stolen but also allows you to remotely erase it, deleting all your data ».

### S20-06 — Find My active le verrouillage d'activation (Activation Lock)
**Énoncé** : Find My active le verrouillage d'activation, qui exige le mot de passe Apple ID ou Mac avant de pouvoir désactiver Find My, effacer ou réactiver/réutiliser le Mac, ce qui dissuade la revente.
**Citation** : Activation Lock requires « your Apple ID password or Mac password...before anyone can turn off Find My, erase your Mac, or reactivate and use your Mac ».

### S20-07 — Où activer Find My Mac
**Énoncé** : Find My Mac s'active dans Réglages Système > [Votre nom] > Afficher plus d'apps > Localiser mon Mac ; la localisation se suit sur le web ou via d'autres appareils Apple.
**Citation** : « Enable via System Settings > [Your Name] > Show More Apps > Find My Mac. Monitor location at Find My on the web or through other Apple devices. »

### S20-08 — Mot de passe firmware réservé aux Mac Intel
**Énoncé** : Les anciens Mac Intel supportent un mot de passe firmware empêchant le démarrage depuis tout disque autre que le disque de démarrage désigné ; les Mac Apple Silicon (M1/M2/M3) n'ont pas cette fonction, FileVault suffisant.
**Citation** : Firmware passwords prevent startup « from any disk other than the designated startup disk » ; « Newer Macs with Apple silicon chips (M1, M2, or M3) don't have a firmware password feature; FileVault is sufficient. »

### S20-09 — Le mot de passe firmware n'est pas sauvegardé dans iCloud Keychain
**Énoncé** : Le mot de passe firmware doit être consigné en lieu sûr (ailleurs que sur le Mac) car il n'est pas enregistré automatiquement dans le trousseau iCloud.
**Citation** : « make sure to record it somewhere safe (other than your Mac, of course). It won't be automatically saved in Apple's iCloud Keychain. »

### S20-10 — En cas de vol localisé : contacter la police
**Énoncé** : Si le Mac apparaît localisé dans un lieu privé (domicile), il est conseillé de signaler à la police plutôt que d'intervenir soi-même.
**Citation** : « If your Mac appears to be inside someone's house or any other private location, it's best to report it to the police and see whether they will help you try to recover it. »

### S20-11 — Stolen Device Protection n'existe pas (encore) sur Mac
**Énoncé** : Apple n'a pas porté Stolen Device Protection sur Mac car les iPhone sont plus portables/ubiquitaires, les mots de passe Mac sont généralement plus longs et complexes que les codes iPhone (rendant le « shoulder surfing » moins viable), et les Mac sont souvent utilisés dans des lieux plus privés et stationnaires.
**Citation** : Macs are « often used in more private, stationary locations » ; les mots de passe Mac plus complexes rendent le « shoulder surfing » moins exploitable.

---

## Note sur le biais perçu

Intego est un **éditeur commercial de logiciels de sécurité pour macOS** ; le blog sert aussi de vitrine marketing (biais d'intérêt potentiel à promouvoir une posture « sécurité d'abord »). Toutefois, cet article spécifique recommande **uniquement des fonctions natives macOS gratuites** (FileVault, Find My, Activation Lock, mot de passe firmware, mot de passe fort) et ne pousse aucun produit Intego, ce qui limite le biais commercial sur ce contenu précis. Les conseils sont alignés sur la documentation Apple officielle.

## Signes de reprise / syndication

Aucun signe de syndication : article rédactionnel original signé de deux auteurs maison (Kirk McElhearn, Joshua Long), publié sur le blog propriétaire d'Intego. Liens internes vers d'autres articles Intego (ex. « 4 Tips for Creating Secure Passwords »), cohérents avec une production interne.

## Réserve de fraîcheur (datation)

Article daté du **24 juillet 2024** : il indique que Stolen Device Protection n'existe pas sur Mac et liste les puces M1/M2/M3. À recouper avec des sources plus récentes (2025-2026) pour vérifier si Apple a depuis introduit Stolen Device Protection sur macOS ou si de nouvelles puces (M4+) modifient les recommandations sur le mot de passe firmware.
