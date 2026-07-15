# Découverte — Hygiène des comptes, identité et authentification

Facette : Sécurité de l'identité et des accès (mots de passe forts et gestionnaire de mots de passe / app Passwords / Keychain, passkeys, 2FA Apple ID, compte administrateur vs standard, Touch ID, clés de sécurité matérielles, protection contre le phishing).

Date de recherche : 2026-06-19

| # | Titre | URL | Type | Fiabilité | Pourquoi | Date |
|---|-------|-----|------|-----------|----------|------|
| 1 | Apple Platform Security Guide (March 2026) | https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf | Documentation officielle (PDF) | A | Source primaire de référence d'Apple : couvre en profondeur Touch ID, Secure Enclave, passkeys/WebAuthn, iCloud Keychain et le modèle de sécurité macOS. Le document de fond le plus autoritaire. | Mars 2026 |
| 2 | About Security Keys for Apple Account | https://support.apple.com/en-us/102637 | Support officiel Apple | A | Source primaire sur les clés de sécurité matérielles (FIDO) pour l'Apple ID : prérequis, mise en place, limites. Pertinent pour l'angle clés matérielles + 2FA. | 2026 (page maintenue) |
| 3 | About the security of passkeys | https://support.apple.com/en-us/102195 | Support officiel Apple | A | Source primaire expliquant le fonctionnement des passkeys (paires de clés, WebAuthn/FIDO2), leur résistance au phishing et la synchro via iCloud Keychain. | 2026 (page maintenue) |
| 4 | Two-factor authentication for Apple Account | https://support.apple.com/en-us/102660 | Support officiel Apple | A | Source primaire sur la 2FA de l'Apple ID : appareils de confiance, codes, numéro de confiance en repli. Cœur de l'angle authentification du compte Apple. | 2026 (page maintenue) |
| 5 | NIST password guidelines: SP 800-63B Rev. 4 explained (Netwrix) | https://netwrix.com/en/resources/blog/nist-password-guidelines/ | Analyse experte (éditeur sécurité) basée sur un standard institutionnel | B | Vulgarise le standard NIST SP 800-63B Rev. 4 : longueur > complexité, fin des changements périodiques forcés, dépréciation du SMS, MFA résistante au phishing. Cadre les bonnes pratiques mots de passe de façon indépendante d'Apple. | 2026 |
| 6 | Is it more secure to be a normal or admin user? (Eclectic Light Company) | https://eclecticlight.co/2023/01/24/is-it-more-secure-to-be-a-normal-or-admin-user/ | Analyse experte indépendante (spécialiste macOS) | B | Auteur reconnu sur la sécurité macOS : analyse nuancée compte standard vs administrateur, moindre privilège, ce que le SSV/volume scellé protège ou non. Contrepoint expert non commercial. | 2023 (toujours pertinent) |
