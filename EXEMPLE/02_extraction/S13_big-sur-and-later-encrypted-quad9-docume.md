# Source S13 — Quad9 : DNS chiffré sur macOS Big Sur et ultérieur

- **URL** : https://quad9dns.github.io/documentation/Setup_Guides/MacOS/Big_Sur_and_later_(Encrypted)/
  - Redirection 301 → https://docs.quad9.net/Setup_Guides/MacOS/Big_Sur_and_later_(Encrypted)/
- **ORIGINE primaire** : Quad9 (Quad9.net / Quad9 Foundation) — fondation suisse à but non lucratif éditrice du service DNS public Quad9. Documentation officielle produite par l'éditeur du service lui-même (© 2023-2024). Pas de syndication tierce : la page est l'auteur primaire du contenu technique.
- **Date de consultation** : 2026-06-19
- **Fiabilité héritée** : A
- **Statut** : OK
- **Facette** : Défense réseau et anti-malware avancée

## Faits extraits

| ID | Énoncé | Citation / donnée d'appui |
|----|--------|---------------------------|
| S13-01 | Le service Quad9 (IP primaire 9.9.9.9) bloque les menaces et applique DNSSEC, protégeant l'appareil en filtrant le trafic potentiellement malveillant. | « DNSSEC, Threat-Blocking » via l'adresse primaire 9.9.9.9 ; « protecting devices by filtering potentially malicious traffic » |
| S13-02 | macOS Big Sur et versions ultérieures supportent nativement deux protocoles de DNS chiffré : DNS over HTTPS (DoH) et DNS over TLS (DoT). | « Two encryption protocols are natively supported on macOS Big Sur and later » |
| S13-03 | DoH est recommandé pour les appareils se connectant fréquemment à des Wi-Fi invités ou réseaux non fiables, car il est moins souvent bloqué par les pare-feux. | « Recommended for devices frequently connecting to guest Wi-Fi or untrusted networks, as it's less commonly blocked by firewalls » |
| S13-04 | DoT est recommandé pour les réseaux Wi-Fi contrôlés par l'utilisateur ou les environnements d'entreprise où DoT est autorisé. | « Recommended for Wi-Fi networks under user control or corporate environments where DoT is permitted » |
| S13-05 | Quatre niveaux de service Quad9 existent, dont une variante avec blocage de menaces activé (9.9.9.9) et une sans blocage (9.9.9.10). | « 9.9.9.9 (threat-blocking enabled) ; 9.9.9.10 (no threat-blocking) ; 9.9.9.11 (threat-blocking with ECS) ; 9.9.9.12 (no threat-blocking with ECS) » |
| S13-06 | Chaque niveau fournit des profils téléchargeables DoH et DoT accompagnés de sommes de contrôle SHA256 pour vérification d'intégrité. | « Each tier offers both DoH and DoT profile downloads with SHA256 checksums provided for verification » |
| S13-07 | L'installation se fait en téléchargeant un profil de configuration via Safari, puis en l'installant dans Réglages Système (System Settings > Profile Downloaded > Install), avec saisie du code Mac si demandé. | « Download a profile via Safari... Navigate to System Settings > Profile Downloaded... Select the Quad9 profile and click Install... Enter your Mac passcode if prompted » |
| S13-08 | L'activation effective du DNS chiffré peut être vérifiée en visitant on.quad9.net après installation. | « Confirm installation by visiting on.quad9.net » |
| S13-09 | Certains composants système ne passent pas par le DNS chiffré : l'App Store ainsi que les commandes dig et nslookup, ceci par conception. | « The App Store, as well as the dig and nslookup commands...do not use encrypted DNS. This is by design. » |
| S13-10 | Les VPN et iCloud Private Relay contournent (bypass) cette configuration DNS chiffrée. | « VPNs and iCloud Private Relay bypass this DNS configuration » |
| S13-11 | Les profils ont une date d'expiration (19 janvier 2027) après laquelle ils se désactivent automatiquement. | « Profiles expire January 19th, 2027 and will automatically disable thereafter » |

## Note sur le biais perçu

Source = éditeur du service (auto-promotion possible : Quad9 documente son propre produit, donc met en avant ses bénéfices de sécurité/confidentialité). Toutefois le contenu est purement technique et factuel (procédure d'installation, adresses IP, protocoles), à faible charge marketing. Quad9 est une fondation à but non lucratif basée en Suisse, réputée pour sa politique de non-conservation des logs et son filtrage anti-malware fondé sur du threat intelligence partagé. Fiabilité A cohérente pour les faits de configuration et de protocole.

## Signes de reprise / syndication

Aucun. La page est la documentation officielle primaire de Quad9. La seule particularité notable est une redirection 301 de l'ancien domaine GitHub Pages (`quad9dns.github.io`) vers le domaine actuel (`docs.quad9.net`) — il s'agit du même éditeur, pas d'une republication tierce.
