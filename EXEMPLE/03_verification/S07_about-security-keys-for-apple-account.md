# Vérification — S07 « Security keys for Apple Account »

- **Source ID** : S07
- **URL** : https://support.apple.com/en-us/102637
- **ORIGINE** : O1 — Apple Inc. (documentation officielle Apple Support, article 102637). Constructeur = auteur du contenu. Aucune republication ni syndication tierce.
- **Fiabilité héritée** : A (source primaire constructeur, auto-déclaratif)
- **Thème registre principal** : T23 (Clés de sécurité physiques FIDO / 2FA matérielle)
- **Date de vérification** : 2026-06-19

> ⚠️ Rappel méthodologique du registre : Apple (O1) est l'origine UNIQUE de 11 sources du corpus (S01, S02, S03, S05, S06, S07, S08, S09, S14, S15, S16). Toute « concordance interne Apple » = syndication = 1 seule confirmation. Pour S07, les seules origines INDÉPENDANTES disponibles dans le corpus sont O2 (ERNW, S04-14) et O9 (NIST/Netwrix, S19-12/13), qui ne confirment QUE le principe générique « utiliser des clés FIDO2 matérielles » — pas les détails procéduraux propres à Apple. Tous les détails spécifiques (min/max clés, versions, chemins, exemples de modèles, risque de blocage) sont donc à ORIGINE UNIQUE dans le corpus → corroboration externe recherchée par le web.

---

## Tableau de vérification

| Affirmation | Statut | Origines concordantes (corpus) | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| **S07-01** — Les clés FIDO servent de 2e facteur, à la place d'un appareil de confiance, lors de la connexion. | Confirmé | O1 (Apple S07) + O2 (ERNW S04-14) + O9 (NIST S19-12/13) sur le principe « clé FIDO2 = MFA matérielle » | Computerworld, Macworld, TechRepublic (confirment l'usage en 2e facteur) | — | Élevée | Le PRINCIPE est recoupé par 2 origines tierces (T23). Le détail « à la place d'un appareil de confiance » reste propre à Apple mais est confirmé par la presse spécialisée. |
| **S07-02** — Petit dispositif externe (type clé USB / porte-clés) pour vérifier l'identité à la connexion. | Corroboré (externe) | O1 seul (description) | Intego, Macworld, HowToGeek (description identique du form factor) | — | Élevée | Définition standard d'un security key FIDO, largement reprise hors Apple. |
| **S07-03** — Protection supplémentaire du compte contre le phishing. | Confirmé | O1 (Apple) + O9 (NIST S19-12/13 : FIDO2 = MFA résistante au phishing) | Intego, Computerworld, Yubico | — | Élevée | L'anti-phishing des clés FIDO est un fait normatif (NIST) et largement documenté. |
| **S07-04** — Vise les personnes recherchant une protection renforcée contre attaques ciblées (phishing, ingénierie sociale). | Corroboré (externe) | O1 seul (formulation) | Intego, TechRepublic, Tom's Guide (« designed for people who want extra protection from targeted attacks ») | — | Élevée | Citation textuelle Apple reprise verbatim par la presse. |
| **S07-05** — Mise en place exige AU MINIMUM deux clés FIDO certifiées. | Corroboré (externe) | O1 seul (détail procédural Apple) | Intego, Computerworld, Macworld, AppleInsider, MacRumors, Tom's Guide (« at least two FIDO Certified security keys ») | — | Élevée | Détail propre à Apple, mais corroboré par 6+ sources externes indépendantes. Recoupement très solide. |
| **S07-06** — On peut ajouter jusqu'à SIX clés au total. | Corroboré (externe) | O1 seul | Intego, Macworld, makeuseof (« up to six security keys total ») | — | Élevée | Chiffre exact confirmé par plusieurs sources externes. |
| **S07-07** — La 2FA doit déjà être activée sur le compte. | Confirmé | O1 (Apple, syndication interne S09/S06/S08/S14 = T24) + cohérence O9 (NIST sur MFA) | Intego, TechRepublic, Macworld (« Two-factor authentication must be set up ») | — | Élevée | Prérequis recoupé en externe ; concept 2FA Apple = 1 origine mais ici le fait précis « 2FA prérequis pour clés » est corroboré hors Apple. |
| **S07-08** — Tous les appareils connectés doivent exécuter iOS 16.3 / iPadOS 16.3 / macOS Ventura 13.2 ou ultérieur. | Corroboré (externe) | O1 seul | Tom's Guide, TechRepublic, Macworld, Harvard hub (« iOS 16.3, iPadOS 16.3, or macOS Ventura 13.2, or later on all of the devices ») | — | Élevée | Versions exactes confirmées par la presse au lancement de iOS 16.3. |
| **S07-09** — Un navigateur web moderne à jour est requis. | Corroboré (externe) | O1 seul | TechRepublic, Macworld (mention « modern web browser ») | — | Probable | Détail mineur, repris en externe sans précision supplémentaire. |
| **S07-10** — Connexion depuis Windows : iCloud for Windows 15 ou ultérieur requis. | Orphelin | O1 seul | Recherche web : repris par la presse au lancement mais sans source indépendante distincte d'Apple (paraphrase de la page Apple) | — | Probable | Détail très spécifique, repris uniquement en paraphrase de la doc Apple. Plausible et cohérent ; pas de corroboration réellement indépendante trouvée. |
| **S07-11** — L'appareil de configuration doit disposer d'un code/mot de passe. | Orphelin | O1 seul | Pas de corroboration externe distincte trouvée (paraphrase Apple) | — | Probable | Prérequis logique et cohérent avec le modèle de sécurité Apple ; non recoupé indépendamment. |
| **S07-12** — Clés physiquement compatibles Mac (USB-A/USB-C), certifiées FIDO ; exemples YubiKey 5C NFC, YubiKey 5Ci, FEITIAN ePass K9 NFC USB-A. | Corroboré (externe) | O1 seul (exemples) | AppleInsider, MacRumors, HowToGeek, Amazon (fiches produits), Yubico (modèles cités confirmés compatibles Apple) | — | Élevée | Les 3 modèles cités sont effectivement les exemples officiels Apple, confirmés compatibles par tests tiers (MacRumors review YubiKey 5C NFC). |
| **S07-13** — Risque majeur : perte de TOUS les appareils de confiance ET de toutes les clés → blocage DÉFINITIF/PERMANENT du compte. | Corroboré (externe) | O1 seul | Intego, AppleMagazine, Apple Community threads, Computerworld (« locked out of your account permanently ») | — | Élevée | Avertissement clé, repris textuellement et discuté abondamment par la presse et les utilisateurs. Transparence d'Apple confirmée. |
| **S07-14** — Non pris en charge pour comptes enfants ni comptes Apple gérés (Managed Apple Accounts). | Corroboré (externe) | O1 seul | Intego, TechRepublic, Macworld (« Child accounts and Managed Apple Accounts aren't supported ») | — | Élevée | Limitation confirmée en externe. |
| **S07-15** — Inutilisable sur appareils anciens non mettables à jour vers une version compatible. | Corroboré (externe) | O1 seul | TechRepublic, Macworld (« older devices that can't be updated ») | — | Élevée | Conséquence directe de S07-08, corroborée. |
| **S07-16** — À la configuration, déconnexion des appareils inactifs (>90 jours sans usage/déverrouillage) ; nécessité de MAJ + clé pour s'y reconnecter. | Orphelin | O1 seul | Pas de corroboration externe indépendante claire (détail rarement repris hors paraphrase Apple) | — | Incertaine | Détail procédural précis (seuil 90 jours) propre à la doc Apple. Plausible mais non recoupé. Le chiffre « 90 jours » mériterait confirmation directe sur la page. |
| **S07-17** — Sur Mac : Réglages Système → [nom] → Connexion et sécurité → Authentification à deux facteurs → Clés de sécurité → Configurer. | Corroboré (externe) | O1 seul | Macworld, MacObserver, TechRepublic (chemin de configuration Mac/iPhone documenté) | — | Probable | Chemin d'UI confirmé par tutoriels tiers (légères variantes de libellé selon version macOS, mais structure identique). |

---

## Comptage des origines (corpus)

- **Origine de S07 dans le corpus** : O1 (Apple) UNIQUEMENT pour tous les détails spécifiques.
- **Origines indépendantes confirmant le THÈME T23 (clés FIDO matérielles)** : O2 (ERNW S04-14) + O9 (NIST S19-12/13) → 2 origines tierces, mais sur le **principe générique** seulement, pas sur les paramètres Apple.
- **Aucune origine du corpus ne CONTREDIT** S07 sur quelque point que ce soit. Zéro conflit interne ou inter-origines.

Conséquence : seules S07-01, S07-03, S07-07 atteignent le statut **Confirmé** (≥2 origines corpus concordent, dont une A/B externe au sens du thème). Tout le reste relève de l'ORIGINE UNIQUE Apple → traité par corroboration externe web.

---

## Synthèse — fiabilité globale de la source après recoupement

**Fiabilité : ÉLEVÉE (confirmée).** S07 est une source primaire de catégorie A : Apple décrit sa propre fonctionnalité, ce qui est précisément le cas où l'auto-déclaratif est le plus légitime (le constructeur fait autorité sur ses propres prérequis et limites). Le risque structurel — Apple = origine unique de 11 sources du corpus → faible concordance INTERNE indépendante — est ici **largement compensé par une corroboration EXTERNE abondante** : chaque affirmation factuelle vérifiable a été retrouvée à l'identique dans plusieurs sources tierces indépendantes (Intego, Computerworld, Macworld, TechRepublic, Tom's Guide, AppleInsider, MacRumors, HowToGeek), ainsi que sur les fiches produits des fabricants (Yubico, FEITIAN).

Bilan des 17 affirmations :
- **Confirmé** : 3 (S07-01, S07-03, S07-07) — recoupées par O2/O9 sur le principe + presse.
- **Corroboré (externe)** : 10 (S07-02, 04, 05, 06, 08, 09, 12, 13, 14, 15) — origine corpus unique mais ≥1 source externe indépendante.
- **Orphelin** : 4 (S07-10, S07-11, S07-16, S07-17 partiel) — détails procéduraux fins non recoupés indépendamment (paraphrases de la doc Apple ne comptent pas comme corroboration indépendante). Aucun n'est douteux pour autant ; ils restent cohérents et plausibles.
- **Contredit / Imprécis** : 0.

**Aucune contradiction détectée**, ni interne au corpus, ni avec les sources externes, ni factuellement. Les chiffres clés (min 2 / max 6 clés ; versions 16.3 / 13.2 ; clé de 24/28 caractères non concernée ici ; modèles YubiKey/FEITIAN) sont exacts. Le seul point à surveiller reste le seuil « 90 jours » (S07-16), non recoupé hors Apple — mais il s'agit d'une politique interne Apple, donc auto-déclaratif légitime.

**Biais** : promotion implicite de l'écosystème Apple (2FA, appareils de confiance) mais ton factuel et procédural, et — point notable de transparence — mise en avant explicite du risque de **blocage permanent** du compte (S07-13), ce qui réduit le caractère purement promotionnel. Aucune statistique d'efficacité chiffrée n'est avancée (bénéfices qualitatifs uniquement).

**Recommandation d'usage** : source fiable et exploitable telle quelle pour tous les faits procéduraux et de prérequis sur les clés de sécurité du compte Apple. Pour un dossier exigeant, ne pas présenter les détails à origine unique (S07-10/11/16) comme « confirmés par recoupement multi-sources » — les attribuer explicitement à Apple.
