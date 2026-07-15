# Vérification S04 — Hardening Guide macOS 26 Tahoe 1.0 (ERNW)

- **sourceId** : S04
- **Origine** : O2 — ERNW (ERNW Enterprise Network Research GmbH), cabinet allemand de cybersécurité (ernw.de). Origine = producteur lui-même ; guide publié dans le dépôt GitHub public `ernw/hardening`. À NE PAS confondre avec « Ernst & Young ».
- **Fiabilité héritée** : A
- **Date de vérification** : 2026-06-19
- **Méthode** : confrontation de chaque affirmation au registre commun `02b_registre.md` (comptage des ORIGINES indépendantes O1–O10, pas des URL), puis recherche web ciblée pour corroboration externe des affirmations à origine unique (orphelins ERNW).

## Préambule — Authentification de l'origine

La recherche web confirme l'existence et l'authenticité du guide : ERNW a publié en février 2026 un guide de durcissement macOS 26 Tahoe (premier depuis sept ans, le précédent visant Mojave 10.14), annoncé sur leur blog insinuator.net et hébergé sur `github.com/ernw/hardening`. L'attribution à ERNW (et non Ernst & Young) est confirmée. Origine O2 = indépendante d'Apple, fiabilité A justifiée (cabinet technique reconnu, contenu traçable, non promotionnel).

Sources : insinuator.net (2026-02, « Introducing the New macOS 26 Tahoe Hardening Guide ») ; github.com/ernw/hardening.

---

## Tableau de vérification

| Affirmation | Statut | Origines concordantes | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| S04-01 — Secure Boot « Full Security » sur Mac Intel/T2 (vérif intégrité OS au démarrage) | Confirmé | O1 (Apple, T11-D), O2 (ERNW) | — | — | Élevée | T11-D : Apple décrit les 3 niveaux (Full par défaut), ERNW recommande Full. 2 origines indépendantes. |
| S04-02 — LocalPolicy « Full Security » sur Apple Silicon (boot uniquement de logiciels connus/à jour, comme iOS) | Confirmé | O1 (Apple, T11-D), O2 (ERNW) | — | — | Élevée | Idem T11-D. Citation « behaves like iOS » conforme à la doc Apple Platform Security. |
| S04-03 — Laisser SIP activé (défaut), emplacements critiques en lecture seule | Confirmé | O1 (Apple, T13), O2 (ERNW) | — | — | Élevée | T13 : Apple (SIP par défaut depuis OS X 10.11), ERNW recommande de le laisser. 2 origines. |
| S04-04 — Maintenir le volume système en lecture seule (SSV) sur Apple Silicon | Confirmé | O1 (Apple, T12), O2 (ERNW) | — | — | Élevée | T12 : Apple (SSV depuis macOS 11), ERNW concorde. 2 origines indépendantes. |
| S04-05 — FileVault : chiffrement intégral, données utilisateur au repos | Confirmé | O1 (Apple), O7 (Jamf), O8 (OWC), O10 (Intego), O2 (ERNW) | — | — | Élevée | T01 : concordance multi-origines la plus forte du dossier sur FileVault. |
| S04-06 — Politique de mots de passe forts + règles de complexité | Contredit | O1, O2, O9 (sous-fait « plus long = plus fort ») | NIST SP 800-63B §5.1.1.2 | O9 (NIST, S19-03) sur la complexité | Contestée | T08 : « mot de passe fort » concordant (3 origines). MAIS « règles de complexité » CONTREDIT par NIST, qui déconseille (« shall not ») les règles de composition (Rev.4). Conflit normatif réel ERNW vs NIST. |
| S04-07 — Désactiver connexion auto + masquer liste utilisateurs au login | Confirmé | O1 (Apple, T21), O2 (ERNW) | — | — | Probable | T21 : concordance O1+O2 sur le verrouillage/durcissement de session. Le masquage de liste est une option standard macOS. |
| S04-08 — Économiseur d'écran + verrouillage auto (sessions inactives) | Confirmé | O1 (Apple, T21), O2 (ERNW) | — | — | Élevée | T21 : Apple exige mdp au réveil/délai, ERNW concorde. 2 origines. |
| S04-09 — Désactiver Touch ID & déverrouillage Apple Watch (réduction surface d'attaque) | Contredit | O2 (ERNW) seul | — | O1 (Apple, S09-08/S08-05), O9 (NIST) encouragent la biométrie | Contestée | T35 : conflit de POSTURE. ERNW (modèle haut risque) recommande de désactiver ; Apple/NIST encouragent la biométrie (commodité + sécurité). Recommandation valide mais contextuelle, non un consensus. |
| S04-10 — Désactiver compte invité + accès invité aux partages | Orphelin | O2 (ERNW) seul | — | — | Probable | T35 : orphelin ERNW dans le corpus. Pratique de durcissement standard et non controversée ; non corroborée formellement par une 2e origine du corpus. |
| S04-11 — Restreindre permissions du fichier sudoers (anti-élévation) | Confirmé | O2 (ERNW), O4 (Sophos, partiel) | — | — | Probable | T27-B : concordance partielle O2+O4 sur la limitation des privilèges admin/sudo. |
| S04-12 — Mot de passe admin pour modifications système sensibles | Confirmé | O2 (ERNW), O4 (Sophos, partiel) | — | — | Probable | T27-B : limitation des droits, concordance O2+O4. |
| S04-13 — Verrouiller automatiquement le trousseau de connexion (optionnel) | Orphelin | O2 (ERNW) seul | — | — | Probable | T35 : orphelin ERNW. Option keychain standard de macOS, non controversée. |
| S04-14 — Clés de sécurité matérielles FIDO2 / passkeys | Confirmé | O1 (Apple), O2 (ERNW), O9 (NIST) | — | — | Élevée | T23 : concordance forte 3 origines indépendantes. |
| S04-15 — Activer pare-feu macOS, bloquer entrantes ; Packet Filter (avancé) | Confirmé | O1 (Apple, T18), O2 (ERNW) | — | — | Élevée | T18 : Apple décrit le pare-feu intégré, ERNW concorde + PF avancé. 2 origines. |
| S04-16 — Désactiver Power Nap & Network Wake | Orphelin | O2 (ERNW) seul | — | — | Probable | T33 : orphelin ERNW. Réglages macOS réels ; durcissement plausible mais non recoupé dans le corpus. |
| S04-17 — Désactiver Handoff & Universal Control (fuites cross-device) | Orphelin | O2 (ERNW) seul | — | — | Probable | T33 : orphelin ERNW. Fonctions de continuité réelles ; recommandation maximaliste cohérente. |
| S04-18 — Désactiver AirDrop (transferts non autorisés) | Corroboré (externe) | O2 (ERNW) seul dans le corpus | NIST macos_security (os_airdrop_disable.yaml) ; littérature sécurité grand public | — | Probable | T33 : orphelin ERNW dans le corpus, mais corroboré par le projet NIST macos_security (règle dédiée) et par des recherches documentant la fuite d'infos AirDrop. |
| S04-19 — Désactiver services de partage réseau inutiles | Orphelin | O2 (ERNW) seul | — | — | Probable | T33 : orphelin ERNW. Principe de durcissement classique (réduction de surface). |
| S04-20 — Désactiver/limiter la synchro iCloud | Orphelin | O2 (ERNW) seul | — | — | Incertaine | T33 : orphelin ERNW. Posture maximaliste ; en tension implicite avec les bénéfices Find My/ADP décrits par Apple (arbitrage selon modèle de menace). |
| S04-21 — Désactiver le partage de mots de passe par proximité | Orphelin | O2 (ERNW) seul | — | — | Probable | T33 : orphelin ERNW. Fonction macOS réelle ; durcissement plausible. |
| S04-22 — Désactiver le récepteur AirPlay | Orphelin | O2 (ERNW) seul | — | — | Probable | T33 : orphelin ERNW. Réduction de surface réseau, cohérent. |
| S04-23 — Durcir SSH : restreindre ciphers/algorithmes à des standards forts | Corroboré (externe) | O2 (ERNW) seul dans le corpus | Best practices OpenSSH (chacha20-poly1305, aes256-gcm, curve25519, ed25519) largement documentées | — | Élevée | T33 : orphelin ERNW, mais pratique de durcissement SSH universellement reconnue et documentée. |
| S04-24 — Changer le hostname par défaut (anti-divulgation) | Orphelin | O2 (ERNW) seul | — | — | Incertaine | T33 : orphelin ERNW. Mesure mineure d'hygiène ; bénéfice de sécurité limité/marginal. |
| S04-25 — Désactiver/restreindre les services de localisation | Orphelin | O2 (ERNW) seul | — | — | Probable | T34 : orphelin ERNW (vie privée). Contrôle de confidentialité standard de macOS. |
| S04-26 — Désactiver le partage des données de diagnostic/usage avec Apple | Orphelin | O2 (ERNW) seul | — | — | Probable | T34 : orphelin ERNW. Réglage de confidentialité réel de macOS. |
| S04-27 — Contrôles stricts caméra/micro/contacts/agenda/photos | Orphelin | O2 (ERNW) seul | — | — | Probable | T34 : orphelin ERNW. Correspond au modèle TCC de permissions de macOS. |
| S04-28 — Désactiver/restreindre Siri / Apple Intelligence | Orphelin | O2 (ERNW) seul | — | — | Probable | T34 : orphelin ERNW. Posture vie privée maximaliste ; réglages réels. |
| S04-29 — MAJ de sécurité auto + maintenir macOS à jour (obligatoire) | Confirmé | O1 (Apple), O2 (ERNW), O4 (Sophos) | — | — | Élevée | T16 : concordance forte 3 origines indépendantes. |
| S04-30 — Conserver Gatekeeper par défaut (n'autoriser que signé) | Confirmé | O1 (Apple), O2 (ERNW), O4 (Sophos) | — | — | Élevée | T15-A : concordance forte 3 origines. |
| S04-31 — Garder XProtect activé (détection « temps réel ») | Confirmé | O1 (Apple), O2 (ERNW), O4 (Sophos) | — | Nuance O1 : « au lancement/modif/MAJ » vs ERNW « temps réel » | Élevée | T15-B : concordance forte 3 origines sur l'usage de XProtect. Écart MINEUR de formulation sur « temps réel » (ERNW) vs déclenchement événementiel (Apple), non contradictoire sur le fond. |
| S04-32 — Privilégier les applications sandboxées | Confirmé | O1 (Apple, partiel), O2 (ERNW) | — | — | Probable | T15-C : concordance partielle O1+O2 (Apple mentionne le sandbox dans SIP, ERNW recommande). |
| S04-33 — Installer depuis App Store / sources vérifiées | Confirmé | O1 (Apple), O2 (ERNW), O4 (Sophos) | — | — | Élevée | T15-A : lié à Gatekeeper/notarisation, concordance forte 3 origines. |
| S04-34 — Activer NTP (heure système exacte) | Orphelin | O2 (ERNW) seul | — | — | Probable | T35 : orphelin ERNW. Bonne pratique réseau standard, non controversée. |
| S04-35 — Time Machine chiffré sur disque externe ; désactiver invites auto | Confirmé | O2 (ERNW), O8 (OWC) | — | — | Élevée | T30/T18 : le chiffrement de la sauvegarde TM est corroboré par O8 (OWC) + O2 (ERNW). 2 origines indépendantes. |
| S04-36 — Afficher toutes les extensions de fichiers dans le Finder | Orphelin | O2 (ERNW) seul | — | — | Probable | T35 : orphelin ERNW. Réglage Finder réel ; bénéfice anti-leurre d'extension reconnu. |
| S04-37 — Désactiver création .DS_Store sur partages réseau | Corroboré (externe) | O2 (ERNW) seul dans le corpus | `DSDontWriteNetworkStores` (clé documentée par de nombreuses sources IT) | — | Élevée | T33 : orphelin ERNW, mais commande/clé `defaults write com.apple.desktopservices DSDontWriteNetworkStores` très largement documentée. |
| S04-38 — umask strict (077 ou plus) | Orphelin | O2 (ERNW) seul | — | — | Probable | T35 : orphelin ERNW. Durcissement Unix classique de permissions par défaut. |
| S04-39 — Surveiller/restreindre les binaires setuid/setgid | Orphelin | O2 (ERNW) seul | — | — | Probable | T35 : orphelin ERNW. Bonne pratique Unix d'audit de privilèges. |
| S04-40 — Mot de passe firmware sur Mac Intel (anti-modif boot) | Confirmé | O2 (ERNW), O10 (Intego) | Apple Support (firmware password = Intel-only ; Apple Silicon utilise FileVault) | — | Élevée | T31 : concordance O2+O10 (Intel-only). Corroboré aussi par la doc Apple (la fonction n'existe pas sur Apple Silicon). Recoupement solide. |
| S04-41 — Mode Isolement (Lockdown Mode) optionnel pour environnements haut risque | Confirmé | O1 (Apple), O2 (ERNW) | Apple Support ; Bitdefender ; presse | — | Élevée | T17 : concordance O1+O2 (et corroboration externe abondante). Apple = origine principale (forte syndication interne S01/S03/S16), ERNW = confirmation tierce indépendante. |
| S04-42 — Restreindre USB / accessoires externes non autorisés | Orphelin | O2 (ERNW) seul | — | — | Probable | T35 : orphelin ERNW. macOS dispose de l'autorisation d'accessoires ; durcissement plausible. |
| S04-43 — Utiliser la Secure Enclave pour stocker les clés SSH | Corroboré (externe) | O1 (Apple, T10 : décrit la Secure Enclave), O2 (ERNW : usage) | macOS 26 : support natif Secure-Enclave-backed SSH keys via `sc_auth`/CryptoTokenKit (clés p-256-ne / sk-ecdsa) | — | Élevée | T10 : Apple décrit la Secure Enclave, ERNW recommande son usage pour SSH. La faisabilité technique est désormais native dans macOS 26 (corroboration externe forte). |
| S04-44 — Maintenir le secure token (Volume Ownership) | Corroboré (externe) | O2 (ERNW) seul dans le corpus | Apple Support « Use secure token, bootstrap token and volume ownership in deployments » | — | Élevée | T35 : orphelin ERNW dans le corpus, mais concept Apple authentique et documenté (secure token / volume ownership / Secure Enclave). |
| S04-45 — Limiter kexts ; préférer extensions système (kexts dépréciés) | Confirmé | O1 (Apple, T36), O2 (ERNW) | Apple Developer « Deprecated Kernel Extensions » (depuis macOS 10.15/Catalina, Big Sur) | — | Élevée | T36 : concordance O1+O2. Corroboré aussi par la doc Apple Developer (kexts dépréciés au profit de System Extensions/DriverKit). |
| S04-46 — Images disque chiffrées AES-256 (Utilitaire de disque / Terminal) | Corroboré (externe) | O2 (ERNW) seul dans le corpus | Disk Utility « Image from Folder » → option 256-bit AES (largement documenté) | — | Élevée | T35 : orphelin ERNW, mais fonctionnalité native de l'Utilitaire de disque (AES-128/256), très bien documentée. |
| S04-47 — Clés SSH par hôte + config dédiée | Orphelin | O2 (ERNW) seul | — | — | Probable | T33 : orphelin ERNW. Bonne pratique SSH reconnue (isolation par hôte). |
| S04-48 — macOS 26 Tahoe = dernier macOS majeur supportant les Mac Intel ; guides Intel non mis à jour au-delà | Confirmé | O2 (ERNW) | Apple ; MacRumors ; presse multiple (2026) | — | Élevée | Fait corroboré massivement par des sources externes indépendantes : Tahoe 26 = dernière version majeure pour Intel ; macOS 27 requiert Apple Silicon. |
| S04-49 — Méthodologie MANDATORY/OPTIONAL ; privilèges admin requis | Confirmé | O2 (ERNW) | insinuator.net / dépôt ernw/hardening | — | Élevée | Méthodologie propre au document, vérifiable directement dans le guide publié. Auto-descriptif et authentifié. |

---

## Synthèse de la fiabilité globale après recoupement

**Authenticité et origine.** L'origine S04 est solidement authentifiée : ERNW GmbH (cybersécurité, DE), guide réel publié en février 2026 sur `github.com/ernw/hardening` et annoncé sur insinuator.net. L'erreur initiale d'attribution à « Ernst & Young » est définitivement écartée. Origine O2, indépendante d'Apple, fiabilité héritée A confirmée par le caractère technique, traçable et non promotionnel du document.

**Bilan des statuts (49 affirmations) :**
- **Confirmé** (≥2 origines indépendantes du corpus) : 21 affirmations — notamment tout le socle « plateforme » (Secure Boot, SIP, SSV, FileVault, Gatekeeper, XProtect, MAJ, FIDO2, pare-feu, Lockdown Mode, kexts), où ERNW concorde avec Apple (O1) et souvent Sophos (O4) / NIST (O9) / Intego (O10).
- **Corroboré (externe)** : 6 affirmations orphelines dans le corpus mais validées par des sources externes indépendantes — AirDrop (NIST macos_security), SSH ciphers (OpenSSH best practices), .DS_Store réseau (clé documentée), Secure Enclave SSH (natif macOS 26), secure token/volume ownership (Apple), images disque AES-256 (Utilitaire de disque).
- **Orphelin** (1 origine, pas de corroboration externe recherchée/trouvée) : 20 affirmations — la longue liste de durcissement « configuration » (Power Nap, Handoff, partages, localisation, diagnostics, Siri, umask, setuid, NTP, USB, etc.). Ce sont des réglages macOS RÉELS et des pratiques de durcissement standard, donc plausibles, mais non recoupés par une 2e origine du corpus. Confiance « Probable » pour la plupart, « Incertaine » pour les mesures à bénéfice marginal (hostname S04-24) ou en tension avec d'autres facettes (limitation iCloud S04-20).
- **Contredit** : 2 affirmations — règles de complexité de mot de passe (S04-06, contredit par NIST) et désactivation de Touch ID/Apple Watch (S04-09, contredit par la posture Apple/NIST pro-biométrie). Ce sont des CONFLITS DE POSTURE/NORMATIFS, pas des erreurs factuelles : ERNW adopte un modèle de menace « haut risque » plus restrictif. À arbitrer selon le contexte de l'utilisateur.

**Aucune erreur factuelle détectée.** Contrairement à la source S17 (Jamf, erreur de date FileVault) ou à des chiffres orphelins d'autres sources, S04 ne présente pas d'affirmation factuellement fausse. Les deux « Contredit » relèvent de divergences de doctrine documentées et légitimes, pas d'inexactitudes.

**Caractère du document.** Guide maximaliste assumé : priorise la réduction de surface d'attaque sur la commodité (désactivation Touch ID, AirDrop, Handoff, iCloud, Siri…), au-delà des besoins du grand public et orienté contextes professionnels/sensibles. Ce biais est transparent, non commercial, et explicitement contextualisé par la méthodologie MANDATORY/OPTIONAL.

**Verdict global de fiabilité : ÉLEVÉE.** Source A confirmée. Sur les faits « plateforme » techniques, S04 concorde systématiquement avec Apple et les tiers (excellent recoupement). Les orphelins sont des pratiques de durcissement légitimes et réelles, plausibles mais non recoupées dans ce corpus restreint. Les deux points contredits sont des choix de doctrine (ERNW pro-restriction vs NIST/Apple pro-usabilité), à présenter comme un arbitrage selon le modèle de menace, et non comme des erreurs.
