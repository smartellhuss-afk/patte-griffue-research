# R01 — Vérification : Contradictions majeures à trancher (RATTRAPAGE r2)

> Agent de rattrapage (relance unique). Objectif : TRANCHER les contradictions repérées
> au run précédent et CORROBORER les orphelins ERNW (O2 / S04) à l'aide de sources
> SUPPLÉMENTAIRES d'ORIGINE INDÉPENDANTE.
>
> Date : 2026-06-19. Registre confronté : `02b_registre.md`.

---

## 1. Sources supplémentaires mobilisées (nouvelles origines)

| ID | Origine | Nature | Indépendance | Pourquoi elle compte |
|---|---|---|---|---|
| **O11 — CIS (Center for Internet Security)** | CIS Apple macOS Benchmark (niveau L1/L2) | Référentiel de durcissement consensuel, multi-éditeurs | **Indépendante** d'Apple ET d'ERNW. Autorité de durcissement la plus citée du secteur. | Corrobore en bloc les orphelins de durcissement ERNW (T33–T35) avec une 2e origine réelle. |
| **O9bis — NIST (source primaire directe)** | NIST SP 800-63B-4 + NIST 800-63 FAQ officielle (pages.nist.gov) | Norme fédérale d'authentification | **Source primaire** : remplace le relais Netwrix (O9) par le texte NIST lui-même. | Tranche les conflits « complexité » et « biométrie » avec la formulation NIST verbatim. |
| **(tertiaire) TechTarget / Macworld / AppleInsider** | Presse technique spécialisée | Corroboration historique | Indépendantes d'Apple et de Jamf | Datent l'introduction de FileVault 2 (tranche S17-02). |

> sourceId retenu pour le retour structuré : **O11-CIS-macOS-Benchmark** (apport indépendant principal).
> O9bis (NIST primaire) est co-mobilisée pour les deux conflits d'authentification.

URLs principales :
- CIS macOS Benchmark — https://www.cisecurity.org/benchmark/apple_os ; relais conformité : https://paretosecurity.com/blog/cis-device-compliance-checklist-mac/
- NIST 800-63 FAQ — https://pages.nist.gov/800-63-FAQ/ ; SP 800-63B-4 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf
- FileVault 2 = Lion 2011 — https://www.techtarget.com/searchsecurity/feature/Apple-FileVault-2-Full-disk-encryption-software-overview ; https://www.macworld.com/article/214762/complete-guide-to-filevault-2-in-lion.html

---

## 2. CONTRADICTIONS — verdicts

### C1 — S04-06 vs S19-03 : règles de complexité des mots de passe (T08-B)

- **Affirmations en conflit :**
  - S04-06 (O2/ERNW) : « imposer une politique de mots de passe forts **avec règles de complexité** » (configure complexity policies).
  - S19-03 (O9/NIST via Netwrix) : NIST **déconseille** les règles de complexité obligatoires.
- **Apport O9bis (NIST primaire, verbatim) :** « Verifiers **SHOULD NOT impose other composition rules** (e.g., requiring mixtures of different character types or prohibiting consecutively repeated characters) for memorized secrets. » + SP 800-63B Rev.4 (août 2025) : les règles de composition sont **deprecated** (« shall not » au-delà de longueur + blocklist). Rationale confirmée : les règles forcées produisent des patterns prévisibles (P@ssw0rd1).
- **VERDICT : CONTREDIT — au détriment de S04-06.** La source primaire NIST confirme mot pour mot l'affirmation de Netwrix (S19-03) ; le relais O9 était fidèle. La recommandation ERNW de « règles de complexité » est **contraire à la norme NIST 2025**.
- **Nuance d'arbitrage (à reporter en synthèse) :** le conflit est en partie sémantique. ERNW vise « mots de passe forts » (objectif partagé) ; le désaccord porte sur le MOYEN. Position à trancher : **privilégier longueur + passphrases + blocklist + gestionnaire (NIST), NE PAS imposer de composition obligatoire.** ERNW reste défendable pour un parc d'entreprise sous contrainte de conformité héritée, mais c'est la posture datée.
- Statut registre : **Contredit**. Origines : O2 (ERNW) vs O9/O9bis (NIST). Externe concordant : NIST primaire.

### C2 — S04-09 vs S09-08 / S08-05 : désactiver Touch ID / biométrie (T35)

- **Affirmations en conflit :**
  - S04-09 (O2/ERNW) : « désactiver Touch ID & déverrouillage Apple Watch » pour réduire la surface d'attaque (durcissement renforcé).
  - O1 (Apple, S09-08 / S08-05) + O9 (NIST) : **encouragent** la biométrie (commodité + sécurité).
- **Apport O9bis (NIST primaire, FAQ) :** « Biometrics **may be used only as part of multi-factor authentication** in conjunction with a specific physical authenticator (something you have). » La biométrie est **acceptable et permise** sous conditions (capteur intégré résistant au remplacement, canal protégé, FMR ≤ 1/1000, limitation des tentatives, effacement de l'échantillon). NIST ne dit JAMAIS « désactiver la biométrie » — il l'autorise comme facteur d'activation d'un authentifieur matériel.
  - Or Touch ID sur Mac correspond exactement au cas NIST visé : capteur intégré à la Secure Enclave activant un appareil = MFA conforme.
- **VERDICT : CONFLIT DE POSTURE, NON TRANCHÉ AU SENS BINAIRE — mais S04-09 est minoritaire et contextuel.** Ni Apple ni NIST ne soutiennent la désactivation ; les deux la considèrent comme une bonne pratique sous conditions. ERNW a raison sur UN point précis : la biométrie augmente la **surface d'attaque physique/coercition** (déverrouillage forcé) — pertinent uniquement en **modèle de menace élevé** (journaliste, dissident, voyage à risque).
- **Arbitrage de synthèse :** **garder Touch ID activé pour l'usage standard** (recommandation majoritaire Apple + NIST) ; **le désactiver uniquement en profil haut-risque** (recommandation ERNW, marquée OPTIONAL dans S04 elle-même). Ce n'est pas une contradiction factuelle mais un curseur selon le modèle de menace.
- Statut registre : **Imprécis** (conflit de posture/contexte, pas d'erreur factuelle). Origines : O2 vs O1+O9/O9bis.

### C3 — S17-02 : « FileVault 2 introduit en 2007 / OS X Lion 10.7 »

- **Affirmation :** S17-02 (O7/Jamf) date FileVault 2 / OS X Lion 10.7 de **2007**.
- **Apport tertiaire (TechTarget, Macworld, AppleInsider, convergents) :** OS X 10.7 « Lion » est sorti en **2011**, pas 2007. FileVault 2 (chiffrement de disque intégral, AES-XTS) y a été **introduit en 2011**. Le FileVault d'origine (chiffrement du seul dossier perso, sans FDE) datait de 2003 (Mac OS X 10.3 « Panther »). Aucune source ne place 2007 (qui correspondrait à 10.5 Leopard, sans rapport).
- **VERDICT : CONTREDIT — erreur factuelle de date confirmée.** « 2007 » est erroné. Date correcte : **2011** (Lion 10.7) pour FileVault 2 ; 2003 (Panther) pour le FileVault original. Le reste de S17 sur FileVault (XTS-AES, volume entier) reste valide.
- Statut registre : **Contredit**. Origine : O7 (Jamf). Externe concordant contre l'affirmation : presse technique multiple.

---

## 3. ORPHELINS ERNW (T33–T35) — corroboration par O11 (CIS) et NIST

CIS macOS Benchmark = référentiel de durcissement **indépendant d'Apple et d'ERNW**. Il fournit une **2e origine réelle** pour les orphelins ERNW qui n'avaient qu'une seule source (O2). Verdicts ci-dessous.

| Claim (origine O2/ERNW) | Contenu | Corroboration O11 (CIS) / autre | Verdict |
|---|---|---|---|
| **S04-06** | Politique de mots de passe forts | CIS a une section politique de mot de passe ; **mais** sur la complexité, cf C1 (NIST contredit la complexité obligatoire). | **Corroboré (externe)** sur « mdp forts » / **Contredit** sur « complexité » → traité en C1. |
| **S04-09** | Désactiver Touch ID/Apple Watch unlock | CIS : « Disable Automatic Login » mais NE recommande PAS de désactiver Touch ID (au contraire l'accepte). cf C2. | **Imprécis** (cf C2). |
| **S04-10** | Désactiver compte invité + accès invité aux partages | CIS : « Disable guest account login » + « Disable Allow guests to connect to shared folders ». **Match direct.** | **Corroboré (externe)** |
| **S04-13** | Verrouiller automatiquement le trousseau de connexion (login keychain) | Non couvert par les pages CIS consultées. Pas de 2e origine trouvée. | **Orphelin** |
| **S04-16** | Désactiver Power Nap / Network Wake | Non explicitement couvert par les pages CIS consultées (CIS traite plutôt veille/réveil indirectement). Pas de 2e origine probante. | **Orphelin** |
| **S04-17** | Désactiver Handoff / Universal Control | Non couvert par les pages CIS consultées. Pas de 2e origine. | **Orphelin** |
| **S04-19** | Désactiver les services de partage réseau inutiles (File/Printer Sharing…) | CIS : désactiver File Sharing, Internet Sharing, Media Sharing, Printer Sharing, Remote Login, Remote Management. **Match direct.** | **Corroboré (externe)** |
| **S04-20** | Désactiver / limiter strictement la synchro iCloud | Non couvert directement par CIS (CIS traite iCloud Drive de façon limitée selon profil ; pas de match net dans les pages consultées). | **Orphelin** |
| **S04-21** | Désactiver le partage de mdp par proximité | Non couvert par les pages CIS consultées. | **Orphelin** |
| **S04-22** | Désactiver le récepteur AirPlay | CIS : « Ensure AirPlay Receiver Is Disabled » (item 2.3.x du Benchmark) ; « Turn off the AirPlay receiver when not in use ». **Match direct.** | **Corroboré (externe)** |
| **S04-24** | Changer le hostname par défaut | Non couvert par les pages CIS consultées. | **Orphelin** |
| **S04-25** | Restreindre les services de localisation | Non couvert nettement dans les pages CIS consultées (CIS a des items localisation selon profil, non confirmés ici). | **Orphelin** |
| **S04-26** | Désactiver le partage diagnostics/usage avec Apple | Non confirmé dans les pages CIS consultées. | **Orphelin** |
| **S04-27** | Contrôles stricts caméra/micro/contacts/agenda/photos (TCC) | Non confirmé item par item dans les pages CIS consultées. | **Orphelin** |
| **S04-28** | Restreindre Siri / Apple Intelligence | Non confirmé dans les pages CIS consultées. | **Orphelin** |
| **S04-34** | Activer NTP (heure réseau exacte) | Non confirmé dans les pages CIS consultées (CIS a un item « Ensure time set is within appropriate limits » mais non vérifié ici). | **Orphelin** |
| **S04-36** | Afficher toutes les extensions de fichiers dans le Finder | Non confirmé dans les pages CIS consultées. | **Orphelin** |

> Sur la **posture firewall** (transverse) : CIS confirme « macOS Application Firewall MUST be enabled » + **Stealth Mode** (= ignorer scans de ports), ce qui corrobore T18 (S01-36 Apple + S04-15 ERNW) avec une 3e origine indépendante. Renforce indirectement le bloc durcissement réseau d'ERNW.

---

## 4. Bilan du rattrapage

- **3 contradictions traitées :**
  - C1 (complexité mdp) → **CONTREDIT** S04-06 par NIST primaire (longueur > complexité).
  - C2 (biométrie) → **conflit de posture / IMPRÉCIS** : garder Touch ID en standard, désactiver seulement en haut-risque. ERNW minoritaire.
  - C3 (date FileVault 2) → **CONTREDIT** S17-02 : 2011 (Lion), pas 2007. Erreur factuelle.
- **Orphelins ERNW corroborés par une 2e origine indépendante (CIS) : 4** → S04-10, S04-19, S04-22 (matchs directs) + S04-06 partiel sur « mdp forts ».
- **Orphelins restants (1 seule origine, non recoupés) : 12** → S04-13, S04-16, S04-17, S04-20, S04-21, S04-24, S04-25, S04-26, S04-27, S04-28, S04-34, S04-36. ERNW reste source unique mais légitime (cabinet cybersécurité, guide structuré MANDATORY/OPTIONAL).
- **Gain méthodologique :** l'introduction de CIS (O11) brise l'isolement des orphelins de durcissement ERNW sur les items « surface réseau / comptes » ; et le remplacement du relais Netwrix par le texte NIST primaire (O9bis) sécurise les deux arbitrages d'authentification.

---

## 5. Recommandations de synthèse (issues du tranchage)

1. **Mots de passe** : suivre NIST/CIS — longueur ≥ 12-16, passphrases, gestionnaire (app Passwords/Keychain), blocklist ; **ne pas imposer** de règles de composition ni de rotation périodique. (Tranche contre ERNW S04-06.)
2. **Biométrie** : **garder Touch ID activé** (usage standard, conforme Apple + NIST). Le désactiver **uniquement** en profil de menace élevé (recommandation ERNW OPTIONAL).
3. **Durcissement réseau/comptes confirmé par 2+ origines** : désactiver compte invité (S04-10), services de partage inutiles (S04-19), récepteur AirPlay (S04-22), activer pare-feu + Stealth Mode. Ces items passent d'« orphelin ERNW » à **recommandations solides**.
4. **Mention historique** : si la date d'introduction de FileVault est citée, écrire **2011 (OS X Lion 10.7)** et non 2007.
