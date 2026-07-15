# Extraction S19 — NIST Password Guidelines (SP 800-63B)

- **Source ID** : S19
- **URL** : https://netwrix.com/en/resources/blog/nist-password-guidelines/
- **ORIGINE primaire** : Contenu rédactionnel produit par **Netwrix** (auteur : Joe Dibley, Security Researcher chez Netwrix, publié le 23 février 2026). Il s'agit de l'INTERPRÉTATION par Netwrix des recommandations du **NIST (National Institute of Standards and Technology)** — publication officielle **NIST SP 800-63B (Digital Identity Guidelines)**. L'origine NORMATIVE des recommandations est donc le NIST (agence gouvernementale américaine) ; le commentaire et la mise en forme sont propres à Netwrix. Aucune syndication d'agence de presse détectée.
- **Date de consultation** : 2026-06-19
- **Fiabilité héritée** : B
- **Statut** : OK
- **Facette** : Hygiène des comptes, identité et authentification

## Pertinence pour la question (sécuriser un MacBook en 2026)
La source ne traite PAS spécifiquement de macOS / MacBook. Elle porte sur les bonnes pratiques de mots de passe, d'authentification et de MFA selon le NIST. Ces pratiques sont transversales et s'appliquent directement à la protection des comptes et données sur un MacBook (mots de passe longs, gestionnaire de mots de passe, MFA, passkeys). Les faits ci-dessous sont extraits à ce titre.

## Faits extraits

| ID | Énoncé | Citation d'appui |
|----|--------|------------------|
| S19-01 | Le NIST recommande une longueur minimale de mot de passe de 8 caractères. | "the minimum password length is 8 characters" |
| S19-02 | Les systèmes devraient supporter des mots de passe d'au moins 64 caractères. | "systems should support passwords up to at least 64 characters" |
| S19-03 | Le NIST déconseille explicitement d'exiger des règles de complexité obligatoires (majuscules, minuscules, chiffres, caractères spéciaux). | "NIST explicitly discourages requiring uppercase, lowercase, numbers, and special characters" |
| S19-04 | Le NIST recommande de NE PAS forcer le changement périodique des mots de passe. | "organizations should not force periodic password changes" |
| S19-05 | Les nouveaux mots de passe doivent être vérifiés contre des listes de mots de passe courants et de mots du dictionnaire (blocklist). | "New passwords must be checked against lists of commonly used passwords, dictionary words" |
| S19-06 | Le NIST déconseille les indices de mot de passe et les questions de sécurité basées sur la connaissance. | "NIST advises against the use of password hints and knowledge-based security questions" |
| S19-07 | La force d'un mot de passe augmente exponentiellement avec sa longueur ; chaque caractère supplémentaire multiplie le nombre de combinaisons possibles. | "Password strength increases exponentially with length. When you add just one more character to a password, you multiply the number of possible combinations." |
| S19-08 | Les guides modernes encouragent des phrases de passe (passphrases) longues et mémorisables, comme « correct-horse-battery-staple ». | "Modern guidance encourages longer, memorable passphrases like 'correct-horse-battery-staple.'" |
| S19-09 | Les gestionnaires de mots de passe génèrent des mots de passe longs, aléatoires et uniques pour chaque compte, résolvant la tension entre sécurité et facilité d'usage. | "Password managers solve the tension between security and usability. They generate long, random, and unique passwords for every account" |
| S19-10 | La MFA est l'une des défenses les plus efficaces contre la compromission d'identifiants ; même avec le mot de passe (phishing/fuite), l'attaquant ne peut accéder au compte sans le second facteur. | "MFA is one of the most effective defenses against credential compromise. Even if an attacker obtains a password through phishing or breaches, they cannot access the account without the second factor." |
| S19-11 | Le NIST encourage fortement la MFA, en particulier pour les comptes à privilèges, l'accès distant et les systèmes à haut risque. | "NIST strongly encourages MFA, particularly for privileged accounts, remote access, and high-risk systems." |
| S19-12 | Les options de MFA recommandées incluent les clés de sécurité matérielles (FIDO2), les applications d'authentification (TOTP), les notifications push, le SMS/voix (noté comme vulnérable), la biométrie et les codes de récupération. | "Hardware security keys (FIDO2 protocols)... Authenticator apps (time-based one-time passwords)... Push notifications... SMS/voice (noted as having vulnerabilities)... Biometrics... Recovery codes" |
| S19-13 | L'authentification sans mot de passe (passwordless) remplace les identifiants basés sur la connaissance par des facteurs de possession ou d'inhérence, via FIDO2, WebAuthn et les passkeys natives. | "Passwordless authentication replaces knowledge-based credentials with possession-based or inherence-based factors. Technologies such as FIDO2, WebAuthn, and platform-native passkeys enable users to authenticate through biometrics" |
| S19-14 | Les passkeys sont des identifiants cryptographiques basés sur FIDO2 : la clé privée reste stockée sur les appareils de l'utilisateur, la clé publique étant enregistrée auprès du service. | "Passkeys are FIDO2-based cryptographic credentials...the private key remains securely stored on their devices and the public key registers with the service." |
| S19-15 | Les changements de mot de passe ne devraient survenir que pour une raison de sécurité ou opérationnelle : preuve de compromission, demande de l'utilisateur, fuite de données confirmée, changement de rôle important. | "when there is a security or operational reason: evidence of compromise, user-initiated requests, confirmed data breaches, significant role changes" |
| S19-16 | Le processus de vérification du mot de passe ne doit jamais exposer la valeur réelle du mot de passe. | "Password verification must never expose the actual password value at any point during the authentication process." |
| S19-17 | Il faut utiliser le chiffrement HTTPS/TLS pour les points d'authentification (transmission des identifiants). | "Use HTTPS/TLS encryption for authentication endpoints." |

## Note sur le biais perçu
Netwrix est un éditeur de solutions de sécurité / gouvernance des identités (logiciels IAM, audit Active Directory). Le contenu a donc un biais commercial implicite favorable aux pratiques d'authentification renforcée et aux outils de gestion (gestionnaires de mots de passe, MFA). Toutefois, les faits cités sont des reformulations fidèles des recommandations publiques du NIST SP 800-63B, vérifiables à la source normative. Pas de sensationnalisme ; ton technique et factuel.

## Signes de reprise / syndication
- Le contenu n'est pas une reprise d'agence de presse mais une vulgarisation/interprétation par Netwrix d'un document NORMATIF public (NIST SP 800-63B). 
- L'origine factuelle ultime des recommandations (longueurs, complexité, rotation, MFA) est le NIST. Toute citation de ces faits devrait idéalement être tracée au document NIST original.
- Aucun marqueur de syndication tierce (pas de mention « originally published by », pas de byline d'agence).
