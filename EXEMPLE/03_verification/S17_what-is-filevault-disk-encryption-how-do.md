# Vérification — Source S17 (Jamf / Jesus Vigo)

- **Source** : https://www.jamf.com/blog/filevault-disk-encryption-on-mac/
- **Origine** : O7 — Jamf (éditeur MDM Apple). Contenu original signé Jesus Vigo. Source technique sous-jacente = Apple (O1). **Semi-dépendance** : sur les faits FileVault, Jamf s'appuie sur la doc Apple → une concordance Apple↔Jamf est « affaiblie » (pas totalement indépendante).
- **Fiabilité héritée** : B
- **Date de vérification** : 2026-06-19
- **Méthode** : confrontation au registre commun `02b_registre.md` (comptage des ORIGINES, pas des URL) + recherches web ciblées sur les faits orphelins / douteux.

> Rappel méthodo : dans ce corpus, Apple (O1) = 11 URL mais **1 seule origine**. Une concordance « interne Apple » ne compte que pour 1. Jamf (O7) étant semi-dépendant d'Apple sur FileVault, je note systématiquement le degré réel d'indépendance.

---

## Tableau de vérification

| Affirmation | Statut | Origines concordantes (corpus) | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| **S17-01** — FileVault = technologie de chiffrement d'Apple fournissant le chiffrement des données sur Mac. | Confirmé | O1 (Apple : S01-01, S05-01/02/03), O7 (Jamf), O10 (Intego : S20-01) | Apple Support (Volume encryption with FileVault) | — | Élevée | Fait de base massivement concordant (T01). 3 origines, dont une tierce réelle (Intego). |
| **S17-02** — FileVault 2 introduit en **2007** avec OS X Lion (10.7). | **Contredit** | O7 seul (orphelin) | Apple/Macworld/TechTarget : Lion 10.7 = **2011** (RTM 1 juil. 2011) | Date 2007 contredite par toutes les sources | Contestée | **ERREUR FACTUELLE de Jamf.** OS X Lion 10.7 et FileVault 2 datent de **2011**, pas 2007. La techno *FileVault* d'origine (v1) date de 2003 (Panther). Le « 2007 » est faux quel que soit l'angle. À NE PAS reprendre. |
| **S17-03** — Chiffrement **XTS-AES-128 avec clé de 256 bits** (AES-XTS). | Confirmé | O1 (Apple : « AES-XTS », sans taille — S01-01, S05-02), O7 (précise la taille) | Apple Support (« XTS-AES-128 mode of AES with a 256-bit key »), eshop.macsales (OWC), Parachute | — | Élevée | La formulation « XTS-AES-128 / clé 256 bits » paraît contradictoire mais c'est **le wording officiel d'Apple** : mode XTS-AES travaillant sur blocs de 128 bits avec une clé de 256 bits. Jamf reproduit fidèlement Apple. Levée du doute du registre. |
| **S17-04** — Activation manuelle : auth admin → Réglages Système → Confidentialité et sécurité → onglet FileVault → « Activer ». | Confirmé | O1 (Apple, source de l'UI), O7 | Apple Support (Protect data with FileVault), nombreux KB IT (Seattle U., UWM, BU) | — | Élevée | Procédure UI standard et stable. Corroborée par Apple + multiples bases de connaissances indépendantes. |
| **S17-05** — Activer/désactiver FileVault exige Mac allumé ET branché secteur (AC). | Confirmé | O7 (corpus) | Apple (chiffrement en arrière-plan « while awake and plugged into AC power »), Macworld, eshop.macsales (OWC) | — | Probable | Substance confirmée par Apple et sources tierces. (Attention : certains résultats web reprennent le texte de Jamf lui-même ; mais Apple et OWC le confirment indépendamment.) |
| **S17-06** — FileVault chiffre l'intégralité du volume, pas seulement le dossier perso (vs FileVault d'origine). | Confirmé | O1 (Apple : S05-01..03), O7, O10 (Intego : S20-02) | Apple Support, Macworld (FV1 = home folder uniquement) | — | Élevée | Différence FV1 (dossier perso) → FV2 (volume entier) bien documentée. 3 origines (T01). |
| **S17-07** — FileVault empêche l'accès non autorisé aux infos du disque de démarrage en sécurisant tout le HDD/SSD. | Confirmé | O1 (Apple), O7, O10 (Intego : S20-01/02) | Apple Support, Backblaze | — | Élevée | Finalité « data-at-rest » concordante. Intego l'appuie par la négative (sans FileVault → lecture via disque externe / target disk mode). |
| **S17-08** — Chiffrer le volume sécurise aussi **l'espace vide inutilisé**, ce qui **empêche un attaquant d'y implanter un malware**. | **Imprécis** | O7 seul (orphelin) | Aucune corroboration de la causalité « empêche implantation de malware ». Consensus inverse : FDE protège la confidentialité au repos mais **ne bloque pas le malware** (Kaspersky FDE, principe général) | Consensus sécurité (FDE ≠ anti-malware) en tension avec la formulation de Jamf | Contestée | Le chiffrement de l'espace libre est réel (tout le volume est chiffré), mais le lien causal « → empêche d'implanter un malware » est **techniquement abusif** : FDE n'offre aucune protection runtime/intégrité. Affirmation orpheline et trompeuse dans sa justification. À reformuler ou écarter. |
| **S17-09** — La clé de récupération sert de « porte dérobée » pour déchiffrer si identifiants oubliés/compromis. | Confirmé | O1 (Apple : S01-06, S05-07..11 — clé de récup comme moyen de secours), O7 | Apple Support (recovery key reset password) | — | Probable | Concept concordant (T05-B). Le terme « backdoor » est une métaphore de Jamf ; la fonction (moyen de récupération alternatif) est exacte. |
| **S17-10** — Clé de récup stockable dans iCloud, protégée car **même Apple ne peut pas la lire**. | Confirmé | O1 (Apple : S05-08/09, stockage iCloud), O7 | Apple/sources : « even Apple doesn't have access to the unencrypted recovery key » (Macworld/Apple) | Nuance vs Apple S05-09 (Apple plus prudent : « synchronisée de façon sécurisée ») | Probable | Le « pas même Apple » est **corroboré par Apple elle-même** (clé chiffrée, Apple ne détient pas la version déchiffrée). Jamf est plus affirmatif que la doc Apple mais pas contredit. ⚠️ Évolution 2026 : l'escrow iCloud des clés FileVault a changé (sixcolors 05/2026) — vérifier l'actualité si usage critique. |
| **S17-11** — Essentiel de stocker la clé de récup de manière sécurisée (importance critique, risque de perte de données). | Confirmé | O1 (Apple : S01-06), O7, O10 (Intego : S20-09, par analogie firmware) | Apple Support, Intego | — | Élevée | Conseil de bon sens universellement répété. Perte clé + mot de passe = données irrécupérables (confirmé par Apple). |
| **S17-12** — Chaque compte doit être FV-activé ; sans secure token, impossible de se connecter tant qu'un utilisateur FV-activé ne s'est pas authentifié d'abord. | Corroboré (externe) | O7 seul dans le corpus (O1/Apple décrit secure token en T35/S04-44 mais pas exactement ce point) | Apple Support (Managing FileVault / secure token), Delinea, Hexnode, Der Flounder | — | Probable | Mécanique secure token / Volume Ownership confirmée par Apple et plusieurs sources IT spécialisées. Comptes sans secure token cachés du login window. Substance exacte. |
| **S17-13** — FileVault respecte le principe de confidentialité (triade CIA) et se conforme au **NIST SP 800-179, Révision 1**. | **Imprécis** | O7 seul (orphelin) | NIST CSRC : SP 800-179 Rev. 1 existe **seulement en DRAFT** (macOS 10.12, jamais finalisé, travaux **abandonnés le 24/06/2022**, redirigé vers SP 800-219 / mSCP) | — | Incertaine | Le volet « confidentialité (triade) » est trivialement vrai. Mais citer SP 800-179 r1 comme un standard de conformité est **trompeur** : ce n'est qu'un brouillon abandonné couvrant macOS 10.12. Référence obsolète/imprécise. Le guide NIST actuel est SP 800-219 (mSCP). |
| **S17-14** — Appareils modernes minimisent l'impact perf grâce à processeurs puissants + matériel dédié (**Secure Enclave**) ; anciennes méthodes ralentissaient et réduisaient l'autonomie. | Confirmé | O1 (Apple : Secure Enclave / moteur AES matériel — S01-13, S05-05), O7 | Apple (deployment/security guides), eclecticlight.co (overhead ~négligeable), Kolide | — | Élevée | Accélération matérielle AES + Secure Enclave = surcoût quasi nul sur Apple silicon/T2. Concordance O1+O7 (T03) + corroboration technique externe. |
| **S17-15** — En entreprise, un MDM automatise/impose FileVault et gère les clés de récup uniques par appareil. | Confirmé | O1 (Apple : S05-10/11 séquestre MDM), O7 | Apple (Managing FileVault), Addigy, Hexnode | — | Élevée | Fait MDM standard (T05-B). ⚠️ Angle commercial Jamf (positionnement produit) mais le fait technique est exact et corroboré par Apple + autres MDM. |

---

## Synthèse de fiabilité de la source S17 (après recoupement)

**Fiabilité globale : MOYENNE-BONNE, à confirmer item par item (héritée B confirmée, avec réserves).**

Jamf/Vigo produit un panorama FileVault globalement exact et fidèle à la doc Apple sous-jacente. Sur 15 affirmations :

- **10 Confirmées** (S17-01, -03, -04, -06, -07, -11, -14, -15 ; + -05, -09, -10 en confiance « Probable ») — solidement appuyées par Apple (origine technique) et/ou des tiers (Intego, OWC, eclecticlight, KB IT).
- **1 Corroborée (externe)** : S17-12 (secure token) — orpheline dans le corpus mais validée par Apple + sources IT spécialisées.
- **1 Contredite** : **S17-02** — erreur factuelle nette (FileVault 2 / Lion 10.7 = **2011**, pas 2007). Défaut de relecture éditoriale.
- **2 Imprécises / contestables** :
  - **S17-08** — la justification « chiffrer l'espace vide empêche d'implanter un malware » est techniquement abusive (FDE ≠ protection anti-malware/runtime).
  - **S17-13** — référence normative trompeuse : NIST SP 800-179 r1 n'est qu'un **brouillon abandonné** (macOS 10.12), pas un standard en vigueur (remplacé par SP 800-219 / mSCP).

**Points forts** : levée du doute du registre sur S17-03 (« XTS-AES-128 / 256 bits » = wording officiel Apple, pas une erreur) ; bon alignement avec Apple sur les faits cœur ; S17-10 (« pas même Apple ») effectivement corroboré par Apple.

**Faiblesses** : une erreur de date factuelle (S17-02), deux affirmations « décoratives » mal étayées (S17-08 causalité malware, S17-13 norme obsolète) — typiques d'un contenu marketing technique où certaines assertions visent l'effet de crédibilité plus que la rigueur. **Biais commercial** confirmé sur l'angle entreprise/MDM (S17-15), mais sans déformer les faits.

**Indépendance réelle** : Jamf étant **semi-dépendant d'Apple** sur FileVault, les « Confirmé » reposant sur O1+O7 ne constituent pas une concordance pleinement indépendante. La seule concordance tierce robuste vient d'**Intego (O10)** sur les faits cœur (chiffrement de tout le disque, protection au repos). Pour les chiffres techniques précis (256 bits, secure token, perf), la **corroboration externe** apportée par cette vérification renforce la confiance au-delà du seul couple Apple+Jamf.

**Recommandation d'usage (MacBook personnel)** : S17-01, -03, -04, -05, -06, -07, -09, -10, -11, -14 sont actionnables avec confiance. **Écarter S17-02 (date fausse)**, **nuancer S17-08** (FDE ne bloque pas le malware), **ignorer la référence NIST de S17-13** (obsolète). S17-12/-15 = pertinence entreprise/MDM.
