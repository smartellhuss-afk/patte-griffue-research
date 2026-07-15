# Registre de faits — Sécurité MacBook 2026

> Pivot du recoupement. Regroupe par THÈME (Txx) les affirmations portant sur le même fait.
> Pour chaque fait : origines INDÉPENDANTES (concordance réelle), REPRISES d'une même origine
> (syndication = une seule confirmation), CONTRADICTIONS, et ORPHELINS.
>
> ⚠️ Date de construction : 2026-06-19.

---

## AVERTISSEMENT MÉTHODOLOGIQUE — Cartographie des ORIGINES (pas des URL)

Le corpus compte **20 sources (S01–S20) / autant d'URL**, mais seulement **8 ORIGINES éditoriales distinctes**.
Le piège central de ce dossier : **Apple Inc. est l'origine unique de 11 des 20 sources.**

| Origine | Sources rattachées | Nb URL | Statut |
|---|---|---|---|
| **O1 — Apple Inc.** (constructeur/éditeur macOS) | S01, S02, S03, S05, S06, S07, S08, S09, S14, S15, S16 | **11** | **= 1 seule origine** |
| **O2 — ERNW GmbH** (cabinet conseil cybersécurité DE) | S04 | 1 | indépendante |
| **O3 — Microsoft Threat Intelligence** | S10 | 1 | indépendante |
| **O4 — Sophos X-Ops** | S11 | 1 | indépendante |
| **O5 — Objective-See** (Patrick Wardle / outils) | S12 | 1 | indépendante |
| **O6 — Quad9 Foundation** (DNS public CH) | S13 | 1 | indépendante |
| **O7 — Jamf** (éditeur MDM Apple) | S17 | 1 | semi-dépendant d'Apple (source technique = Apple) |
| **O8 — OWC** (constructeur/vendeur matériel) | S18 | 1 | indépendante (finalité commerciale) |
| **O9 — NIST via Netwrix** | S19 | 1 | normative (origine = NIST) |
| **O10 — Intego** (éditeur sécurité macOS) | S20 | 1 | indépendante |

**Règle appliquée dans tout ce registre :** quand plusieurs S provenant d'O1 (Apple) disent la même
chose, cela compte pour **UNE confirmation**, pas plusieurs. C'est de la **SYNDICATION INTERNE Apple**
(auto-republication entre pages support.apple.com / help.apple.com / Platform Security Guide), pas une
concordance multi-sources.

**Conséquence sur la fiabilité :** la quasi-totalité des faits « techniques macOS » de ce dossier
reposent sur **une déclaration du constructeur lui-même** (auto-déclaratif). La VRAIE concordance
indépendante n'existe que là où une origine tierce (O2–O10) confirme ou contredit Apple.

---

# THÈMES

## T01 — FileVault : chiffrement de volume, algorithme, données au repos

**Fait central :** FileVault chiffre tout le volume au repos via AES-XTS.

- **Origines indépendantes (concordance réelle) : 4** → O1 (Apple), O7 (Jamf), O8 (OWC), O10 (Intego)
  - O1 (Apple) : S01-01, S05-01, S05-02, S05-03 — chiffrement intégré, AES-XTS, toutes données au repos, volumes internes + amovibles.
  - O7 (Jamf, S17) : S17-01, S17-03, S17-06, S17-07 — confirme FileVault = chiffrement Apple, **précise XTS-AES-128 / clé 256 bits**, volume entier (pas seulement dossier perso).
  - O8 (OWC, S18) : S18-05 — recommande le chiffrement de la sauvegarde (corrélé mais porte sur Time Machine, cf T18).
  - O10 (Intego, S20) : S20-01, S20-02 — FileVault = fonctionnalité n°1, chiffre tout le disque ; sans lui un voleur lit tout via disque externe / target disk mode.
- **Reprises internes O1 (syndication Apple) :** S01-01 ↔ S05-01/02/03 (même contenu sur 2 pages Apple) = **1 seule confirmation Apple**.
- **Nuance / quasi-contradiction technique sur l'algorithme :**
  - Apple dit « AES-XTS » sans préciser la taille (S01-01, S05-02).
  - Jamf précise « XTS-AES-128 avec clé de 256 bits » (S17-03). **Formulation ambiguë** (AES-128 vs clé 256 bits) — à vérifier, mais non contradictoire au sens strict.
- **Orphelins (1 seule origine) :**
  - O7 : S17-02 (FileVault 2 introduit « 2007 / OS X Lion 10.7 ») — ⚠️ **FAIT DOUTEUX** : OS X Lion 10.7 = 2011, pas 2007. Erreur probable de Jamf. À FLAGGER.
  - O7 : S17-08 (chiffre aussi l'espace vide), S17-13 (conformité NIST SP 800-179 r1), S17-14 (impact perf minimisé par Secure Enclave).
  - O10 : S20-02 (accès via target disk mode sans FileVault).

---

## T02 — FileVault : volumes restent chiffrés si stockage retiré / connecté ailleurs

- **Origines indépendantes : 1** → O1 (Apple) uniquement.
- **Reprise interne O1 (syndication) :** S01-02 ↔ S05-06 — **texte quasi identique** sur deux pages Apple = **1 seule confirmation**.
- **Orphelin de fait :** aucune origine tierce ne confirme explicitement ce point précis (mais O10/S20-02 l'appuie indirectement par la négative : sans FileVault, accès possible).

---

## T03 — FileVault : gestion des clés dans la Secure Enclave, jamais exposées au CPU

- **Origines indépendantes : 2** → O1 (Apple), O7 (Jamf, partiel).
  - O1 : S01-03, S05-05 (gestion clés 100 % dans Secure Enclave, jamais exposées au CPU) ; S01-13 (moteur AES matériel en ligne, pas de clés longue durée au CPU).
  - O7 (Jamf) : S17-14 — confirme le **rôle de la Secure Enclave** comme matériel dédié réduisant l'impact (concordance partielle sur le principe matériel).
- **Reprise interne O1 :** S01-03 ↔ S05-05 = **1 confirmation Apple**.

---

## T04 — FileVault : sans FileVault le volume Apple silicon/T2 est quand même chiffré (clé protégée par UID seul)

- **Origines indépendantes : 1** → O1 (Apple) uniquement.
- **Reprise interne O1 (syndication forte) :** S01-04 ↔ S05-13 — **même fait, deux pages Apple** = 1 confirmation.
- Lié : S05-12 (tout volume APFS créé avec une clé par défaut), S05-14 (Class C + clé de volume sur Apple silicon) — orphelins Apple.
- **Statut :** ORPHELIN d'origine (auto-déclaratif Apple, non recoupé).

---

## T05 — FileVault : clé de récupération

**Sous-fait A — Longueur de la clé de récupération FileVault.**
- **Origines : 1** → O1 (Apple).
- Reprise interne O1 : S01-06 ↔ S05-07 — « **24** chiffres et lettres aléatoires » (concordant entre les 2 pages Apple) = 1 confirmation.
- ⚠️ **NE PAS CONFONDRE** avec la clé de récupération de **compte Apple / Advanced Data Protection** = **28 caractères** (S06-08, autre fait, cf T22). Deux objets différents, deux longueurs.

**Sous-fait B — Emplacement / stockage de la clé.**
- O1 : S01-06, S05-08 (Réglages > Confidentialité et sécurité > FileVault ; trousseau iCloud ou physique), S05-09/10/11 (iCloud, hors iCloud, séquestre MDM).
- O7 (Jamf) : S17-09 (clé = « porte dérobée » de déchiffrement), S17-10 (stockable iCloud, illisible par Apple), S17-11, S17-15 (MDM gère clés uniques).
- **Origines indépendantes sur le stockage iCloud : 2** (O1 + O7) → concordance réelle.
- **Conflit potentiel à noter :** S17-10 (Jamf) « même Apple ne peut pas la lire » vs Apple S05-09 (« synchronisée de façon sécurisée ») — pas contradictoire mais Jamf est plus affirmatif que la doc Apple ici.

---

## T06 — FileVault : effacement cryptographique via suppression de la media key

- **Origines indépendantes : 1** → O1 (Apple).
- Reprise interne O1 : S01-07 ↔ S05-15 (media key supprimée par Secure Enclave → volume inaccessible) = 1 confirmation.
- Lié effacement à distance : S01-39 (Erase All Content and Settings + Find My).
- **Statut :** ORPHELIN d'origine (Apple seul).

---

## T07 — FileVault : données supprimées AVANT activation = récupérables (activer tôt)

- **Origines indépendantes : 1** → O1 (Apple).
- Reprise interne O1 : S01-05 ↔ S05-16 — **fait identique** = 1 confirmation.
- **Statut :** ORPHELIN d'origine (Apple seul), mais cohérent avec O10 (Intego) sur l'importance d'activer FileVault tôt.

---

## T08 — Mots de passe : longueur, force, résistance à la force brute

**Sous-fait A — « plus long = plus fort ».**
- **Origines indépendantes : 3** → O1 (Apple), O2 (ERNW), O9 (NIST/Netwrix), + O10 (Intego, indirect).
  - O1 : S01-08 (plus long = plus fort ; tentatives limitées).
  - O9 (NIST) : S19-07 (force augmente exponentiellement avec la longueur), S19-01 (min 8), S19-02 (support ≥64).
  - O2 (ERNW) : S04-06 (politique de mots de passe forts).
  - O10 (Intego) : S20-04 (mot de passe session = clé du chiffrement, impossible à deviner).
- **Concordance réelle forte (3-4 origines).**

**Sous-fait B — Complexité obligatoire (majuscules/chiffres/spéciaux).**
- **⚠️ CONTRADICTION INTER-ORIGINES :**
  - O2 (ERNW) S04-06 : « règles de complexité » recommandées.
  - O9 (NIST/Netwrix) S19-03 : NIST **déconseille explicitement** les règles de complexité obligatoires.
  - → **Conflit normatif réel** entre ERNW (pro-complexité) et NIST (anti-complexité). À arbitrer dans la synthèse.

**Sous-fait C — Changement périodique forcé.**
- O9 (NIST) S19-04, S19-15 : **NE PAS** forcer le changement périodique (seulement si compromission).
- **Orphelin** (une seule origine, NIST) mais fait normatif fort.

**Sous-fait D — Blocklist / phrases de passe / gestionnaires.**
- O9 (NIST) : S19-05 (blocklist mots courants), S19-08 (passphrases), S19-09 (gestionnaires de mots de passe), S19-06 (pas d'indices/questions).
- **Orphelins NIST** (1 origine).

---

## T09 — Itération de dérivation / force brute liée à l'UID matériel + délais croissants

- **Origines indépendantes : 1** → O1 (Apple).
- O1 : S01-09 (mot de passe entrelacé avec UID, ~80 ms/itération), S01-10 (délais croissants : 0 / 1 min / 5 / 15 / 1 h / 3 h / 8 h).
- **Statut :** ORPHELIN d'origine, très technique, auto-déclaratif Apple. **Chiffres précis (80 ms, table de délais) NON recoupés.**

---

## T10 — Secure Enclave (sous-système isolé, Touch ID, clés)

- **Origines indépendantes : 2** → O1 (Apple), O2 (ERNW, usage).
  - O1 : S01-11 (sous-système isolé, résiste à compromission du noyau), S01-12 (présente sur Mac Apple silicon + T2, protège clés + biométrie Touch ID).
  - O2 (ERNW) : S04-43 (utiliser la Secure Enclave pour stocker les clés SSH) — confirme l'existence/usage comme bonne pratique tierce.
- **Concordance partielle réelle** (Apple décrit, ERNW recommande l'usage).

---

## T11 — Secure Boot / chaîne de démarrage / Boot ROM / LocalPolicy / niveaux de sécurité

**Sous-fait A — Boot ROM = racine de confiance immuable.**
- **Origines : 1** → O1 (Apple).
- Reprise interne O1 (syndication) : S01-14 ↔ S02-01 — **fait identique** = 1 confirmation.

**Sous-fait B — LLB / LocalPolicy / firmwares appairés.**
- O1 seul : S02-02, S02-03, S02-04 (LLB, LocalPolicy signée par SEP, anti-rejeu Secure Storage Component). Orphelins Apple détaillés.

**Sous-fait C — Anti-rollback / anti-downgrade de politique (Secure Storage Component).**
- O1 : S01-17 ↔ S02-04 (anti-rejeu) = 1 confirmation Apple (reprise interne).

**Sous-fait D — Trois niveaux de politique (Full / Reduced / Permissive).**
- **Origines indépendantes : 2** → O1 (Apple), O2 (ERNW).
  - O1 : S01-16, S02-05, S02-06, S02-07 (Full Security par défaut ; Reduced requis pour kexts ; Permissive pour noyaux XNU custom).
  - O2 (ERNW) : S04-01, S04-02 (recommande Full Security sur Intel/T2 et Apple silicon).
  - **Reprise interne O1 :** S01-16 ↔ S02-05/06/07 = 1 confirmation Apple.
  - **Concordance réelle O1+O2** sur « activer Full Security ».
- Lié vérification kexts : S01-15 (secure boot vérifie kexts autorisés).

---

## T12 — Signed System Volume (SSV) / volume système en lecture seule

- **Origines indépendantes : 2** → O1 (Apple), O2 (ERNW).
  - O1 : S01-18 (SSV depuis macOS 11, vérifie intégrité système à l'exécution), S01-19 (interdiction de désactiver SSV si FileVault actif), S01-20 (échec sceau → réinstall), S02-08 (iBoot vérifie le hash racine SSV).
  - O2 (ERNW) : S04-04 (maintenir volume système en lecture seule sur Apple Silicon).
  - **Reprise interne O1 :** S01-18 ↔ S02-08 (deux angles du même SSV) = 1 confirmation Apple.
  - **Concordance réelle O1+O2.**

---

## T13 — SIP (System Integrity Protection)

- **Origines indépendantes : 2** → O1 (Apple), O2 (ERNW).
  - O1 : S01-21 (SIP par défaut depuis OS X 10.11, s'applique à tout processus), S01-22 (désactiver SIP sur Intel retire la protection de toutes les partitions).
  - O2 (ERNW) : S04-03 (laisser SIP activé, état par défaut, emplacements critiques en lecture seule).
  - **Concordance réelle O1+O2.**

---

## T14 — Protections mémoire noyau (MIE, KIP, PAC)

- **Origines indépendantes : 1** → O1 (Apple).
- O1 seul : S01-23 (MIE sur A19/M5+, toujours actif), S01-24 (KIP verrouille le code noyau après boot), S01-25 (PAC contre ROP).
- **Statut :** ORPHELINS Apple, très techniques, non recoupés.

---

## T15 — Anti-malware : Gatekeeper, Notarization, XProtect (3 couches)

**Sous-fait A — Notarisation obligatoire / Gatekeeper / 3 couches.**
- **Origines indépendantes : 3** → O1 (Apple), O2 (ERNW), O4 (Sophos).
  - O1 : S01-26 (notarisation requise depuis macOS 10.15), S01-27 (3 couches : empêcher/bloquer/remédier), S01-28 (Gatekeeper vérifie dev identifié + notarisation + intégrité).
  - O2 (ERNW) : S04-30 (garder Gatekeeper par défaut, n'autoriser que signé), S04-33 (installer depuis App Store / sources vérifiées).
  - O4 (Sophos) : S11-12 (imposer Gatekeeper + notarisation, interdire « Anywhere »).
  - **Concordance réelle forte (3 origines).**

**Sous-fait B — XProtect (antivirus intégré, signatures YARA, MAJ quotidiennes).**
- **Origines indépendantes : 3** → O1 (Apple), O2 (ERNW), O4 (Sophos).
  - O1 : S01-29 (signatures YARA, MAJ quotidiennes auto), S01-30 (vérif au 1er lancement/modif/MAJ, déplace vers corbeille), S01-31 (tickets de révocation, vérif fréquente).
  - O2 (ERNW) : S04-31 (garder XProtect activé, détection temps réel).
  - O4 (Sophos) : S11-13 (garder XProtect + MAJ sécurité à jour).
  - **Concordance réelle forte (3 origines).**
- ⚠️ Nuance : O1 dit XProtect agit « au lancement / modif / MAJ signatures » (à la demande), O2 dit « temps réel » — léger écart de formulation, à noter.

**Sous-fait C — Apps sandboxées.**
- O1 : S01-21 (mentionne sandbox dans SIP), O2 (ERNW) S04-32 (privilégier apps sandboxées). Concordance O1+O2 partielle.

---

## T16 — Mises à jour OS / anti-downgrade vers version vulnérable

- **Origines indépendantes : 3** → O1 (Apple), O2 (ERNW), O4 (Sophos).
  - O1 : S01-32 (dernières versions = plus sûres ; système empêche downgrade), S01-33 (MAJ sans fil, Réglages Système macOS 13+).
  - O2 (ERNW) : S04-29 (MAJ sécurité auto, maintenir macOS à jour — « obligatoire »).
  - O4 (Sophos) : S11-13 (garder MAJ sécurité à jour).
  - **Concordance réelle forte (3 origines).**

---

## T17 — Lockdown Mode / Mode Isolement

**Fait central :** protection extrême optionnelle pour cibles de spyware mercenaire (macOS 13+).

- **Origines indépendantes : 2** → O1 (Apple), O2 (ERNW).
  - O1 (Apple) : énorme syndication interne — **S01-34/35 ↔ S03-01..11 ↔ S16-01..06** (3 pages Apple décrivent le même Lockdown Mode). = **1 SEULE confirmation Apple** malgré 3 URL.
    - Définition/cible : S01-34, S03-01, S03-02, S16-01.
    - Disponibilité macOS 13+ : S01-34, S03-03, S16-02.
    - Compromis fonctionnalité/perf : S01-35, S16-04, S16-05.
    - Domaines impactés (FaceTime, Mail, Messages, Photos, Safari, WebKit…) : S01-35 ↔ S16-06 (quasi-liste identique).
    - Activation Mac : S03-04. Détails comportements (pièces jointes, web, FaceTime 30 j, MDM, exclusions Safari) : S03-05..11.
    - Protections additionnelles macOS 14+ : S16-03.
  - O2 (ERNW) : S04-41 (activer Lockdown Mode — optionnel — haut risque, au prix de fonctionnalités) → **confirmation tierce indépendante** du principe.
- **SYNDICATION MAJEURE À SIGNALER :** S01, S03 et S16 = 3 URL Apple sur le MÊME sujet. Compter **1**.
- **Concordance réelle = O1 + O2** (2 origines).

---

## T18 — Pare-feu intégré macOS

- **Origines indépendantes : 2** → O1 (Apple), O2 (ERNW).
  - O1 : S01-36 (pare-feu intégré, bloque entrantes, ignore ICMP/scans de ports, Réglages Système macOS 13+).
  - O2 (ERNW) : S04-15 (activer pare-feu, bloquer entrantes, option Packet Filter avancée).
  - **Concordance réelle O1+O2.**
- Outil tiers complémentaire : O5 (Objective-See) S12-02 (LuLu = pare-feu réseau open-source) — porte sur un AUTRE produit (sortant), cf T26.

---

## T19 — Déconnexion matérielle micro/caméra (capot, voyant)

- **Origines indépendantes : 1** → O1 (Apple).
- O1 seul : S01-37 (coupure matérielle du micro à la fermeture du capot), S01-38 (**MacBook Neo / A18 Pro** : caméra impossible sans voyant — nouveauté mars 2026).
- **Statut :** ORPHELINS Apple. S01-38 = **fait récent non recoupé** (produit « MacBook Neo » — vérifier l'existence).
- Complément tiers (logiciel, pas matériel) : O5 (Objective-See) S12-06 (OverSight surveille micro/webcam) — angle différent.

---

## T20 — Activation Lock / Find My / effacement à distance / Erase All Content

- **Origines indépendantes : 2** → O1 (Apple), O10 (Intego).
  - O1 : S14-01..13 (Activation Lock empêche réutilisation, lié à Find My, requiert 2FA, conditions Apple silicon/T2 Full Security, désactivation, support), S01-39 (Erase All Content + Find My).
  - O10 (Intego) : S20-05 (Find My retrouve/efface à distance), S20-06 (Find My active Activation Lock, dissuade revente), S20-07 (chemin d'activation).
  - **Concordance réelle O1+O2** sur Find My → Activation Lock → dissuasion vol.
- **Reprise interne O1 :** S14-05 ↔ S01-39 partiellement (Find My/effacement) = même origine.

---

## T21 — Verrouillage écran / mot de passe au réveil

- **Origines indépendantes : 2** → O1 (Apple), O2 (ERNW), + O10 indirect.
  - O1 : S15-01..08 (exiger mdp au réveil, délai configurable, **limite : verrouiller n'empêche pas l'extinction/redémarrage** S15-04, Apple Watch, hot corners).
  - O2 (ERNW) : S04-08 (économiseur d'écran + verrouillage auto), S04-07 (désactiver connexion auto, masquer liste users).
  - **Concordance réelle O1+O2** sur le verrouillage de session.
- Orphelin notable : S15-04 (Apple) — limite honnête du verrouillage (extinction possible). Non recoupé mais important.

---

## T22 — Advanced Data Protection (chiffrement de bout en bout iCloud)

- **Origines indépendantes : 1** → O1 (Apple).
- O1 seul (S06) : S06-01..12 — ADP = plus haut niveau cloud, E2EE (sauvegarde/Photos/Notes), Apple ne peut pas accéder (S06-03), prérequis (2FA, code appareil, méthode de récup), désactivation iCloud.com web (S06-10), macOS 13.1+ (S06-11), versions min autres appareils (S06-12).
- **Clé de récupération de COMPTE = 28 caractères (S06-08)** — ⚠️ distinct de la clé FileVault 24 (T05).
- **Statut :** ORPHELIN d'origine (Apple seul, auto-déclaratif). Le « pas même Apple » (S06-03) n'est pas recoupé par un tiers.

---

## T23 — Clés de sécurité physiques FIDO / 2FA matérielle

- **Origines indépendantes : 3** → O1 (Apple), O2 (ERNW), O9 (NIST/Netwrix).
  - O1 (Apple, S07) : S07-01..17 — clés FIDO comme 2e facteur, anti-phishing, **min 2 / max 6 clés**, prérequis 2FA + iOS 16.3/macOS 13.2+, exemples YubiKey/FEITIAN, risque de blocage si perte totale (S07-13).
  - O2 (ERNW) : S04-14 (activer clés FIDO2 / passkeys quand possible).
  - O9 (NIST) : S19-12 (clés matérielles FIDO2 recommandées comme MFA), S19-13 (passwordless via FIDO2/WebAuthn).
  - **Concordance réelle forte (3 origines)** sur « utiliser clés FIDO2 matérielles ».

---

## T24 — 2FA compte Apple (généralités)

- **Origines indépendantes : 2** → O1 (Apple), O9 (NIST, sur MFA en général).
  - O1 (Apple) : énorme syndication interne — 2FA décrite/exigée dans **S09 (dédiée), S06-05, S07-07, S08-08, S14-11**. = **1 confirmation Apple** (le concept 2FA Apple).
    - S09-01..08 : définition, code 6 chiffres, appareils/numéros de confiance, activation Mac, exceptions de re-demande, recommandations (code d'accès, Face/Touch ID).
  - O9 (NIST) : S19-10 (MFA = défense la plus efficace contre compromission d'identifiants), S19-11 (MFA encouragée surtout comptes à privilèges).
  - **Concordance réelle O1+O9** sur la VALEUR de la 2FA/MFA.
- **SYNDICATION À SIGNALER :** la 2FA est répétée sur 5 sources Apple → 1 origine.

---

## T25 — Passkeys (clés d'accès, WebAuthn, trousseau iCloud)

- **Origines indépendantes : 2** → O1 (Apple), O9 (NIST/Netwrix).
  - O1 (Apple, S08) : S08-01..13 — passkeys = remplacement mdp, anti-phishing, WebAuthn + crypto à clé publique, pas de secret partagé, biométrie, **sync via Trousseau iCloud E2EE** (S08-06/07), exige 2FA, escrow + **10 tentatives max puis destruction** (S08-11), contact de récupération, fonctionne hors appareils Apple à proximité.
  - O9 (NIST) : S19-13 (passkeys natives via FIDO2/WebAuthn), S19-14 (passkeys = identifiants crypto FIDO2, clé privée sur appareil, clé publique chez le service).
  - **Concordance réelle O1+O9** sur la nature des passkeys (WebAuthn/FIDO2, clé privée locale).
- ⚠️ Léger écart de formulation : NIST classe passkeys sous FIDO2 ; Apple insiste WebAuthn — compatible (WebAuthn = API de FIDO2). Non contradictoire.

---

## T26 — Infostealers macOS (AMOS, DigitStealer, MacSync) — vecteurs & cibles

**Sous-fait A — Vecteur ClickFix / copier-coller Terminal / faux installeurs DMG / malvertising.**
- **Origines indépendantes : 2** → O3 (Microsoft), O4 (Sophos).
  - O3 (Microsoft, S10) : S10-01 (3 familles : DigitStealer, MacSync, AMOS), S10-02 (ClickFix, DMG malveillants, Google Ads), S10-03 (copier-coller Terminal = piège central), S10-04 (fileless, AppleScript, curl|base64|gunzip).
  - O4 (Sophos, S11) : S11-06 (ClickFix → commande Terminal), S11-07 (base64 dans bash depuis sites attaquant), S11-08 (faux installeurs, « crackés »), S11-09 (résultats de recherche IA empoisonnés).
  - **CONCORDANCE INDÉPENDANTE FORTE (2 origines tierces réellement distinctes)** — c'est le recoupement le plus solide hors Apple du dossier.

**Sous-fait B — Cibles : Keychain, identifiants navigateur, cookies, wallets crypto, secrets dev.**
- **Origines indépendantes : 2** → O3 (Microsoft), O4 (Sophos).
  - O3 : S10-05 (identifiants navigateur, mdp, wallets crypto, clés SSH, configs K8s, AWS, Keychain, cookies, tokens).
  - O4 : S11-01 (Keychain, identifiants navigateur, cookies, autofill), S11-02 (Firefox), S11-03 (Chrome/Chromium + jetons session), S11-04 (wallets, faux Ledger/Trezor), S11-05 (Apple Notes, IndexedDB).
  - **Concordance indépendante forte (2 origines).**

**Sous-fait C — Persistance via LaunchDaemon.**
- **Origine : 1** → O4 (Sophos) S11-18 (LaunchDaemon, binaire caché), S11-16 (surveiller /Library/LaunchDaemons/). + O5 (Objective-See) S12-03/04 (KnockKnock/BlockBlock détectent la persistance — outils, angle défense).
- Concordance partielle O4 (mécanisme) + O5 (détection).

**Sous-fait D — Sollicitation répétée du mot de passe macOS.**
- **Orphelin** → O4 (Sophos) S11-10 uniquement.

**Sous-fait E — Ampleur de la menace AMOS.**
- **Orphelin** → O4 (Sophos) S11-20 (~40 % des MAJ de protection macOS 2025, ~moitié des signalements), S11-24 (suivi depuis avril 2023, variantes SHAMOS). Chiffres NON recoupés (1 origine).

---

## T27 — Défense anti-infostealer : bonnes pratiques (détection/durcissement)

**Sous-fait A — Surveiller Terminal (curl/base64/gunzip/osascript/JXA), exécution fileless, exfiltration.**
- **Origines indépendantes : 2** → O3 (Microsoft), O4 (Sophos).
  - O3 : S10-08, S10-09, S10-11 (egress POST domaines récents), S10-12 (ZIP transitoires /tmp).
  - O4 : S11-11 (bloquer/alerter copier-coller Terminal), S11-22 (curl POST archives vers IP externes), S11-23 (dscl + /tmp + stockage mdp caché).
  - **Concordance indépendante (2 origines)** sur la surveillance Terminal/exfiltration.

**Sous-fait B — Réduire droits admin local / élévation à la demande.**
- **Origines indépendantes : 2** → O4 (Sophos) S11-14, O2 (ERNW) S04-11 (sudoers), S04-12 (mdp admin pour modifs sensibles).
  - Concordance partielle O2+O4 sur la limitation des privilèges.

**Sous-fait C — Détection accès anormaux Keychain / stores navigateur.**
- **Orphelin** → O3 (Microsoft) S10-10.

**Sous-fait D — Protection endpoint (EDR blocage, protection cloud/réseau/web, tamper protection) ; navigateur réputation.**
- **Orphelin** → O3 (Microsoft) S10-13, S10-14 (Edge SmartScreen — note : promotion produit Microsoft).

**Sous-fait E — Éducation utilisateur = clé.**
- **Origines indépendantes : 2** → O3 (S10-06, S10-07), O4 (S11-19). Concordance.

**Sous-fait F — Bloquer binaires non signés depuis chemins cachés du home ; restreindre apps crypto.**
- **Orphelins** → O4 (Sophos) S11-15, S11-17.

---

## T28 — Outils de sécurité tiers Objective-See

- **Origines indépendantes : 1** → O5 (Objective-See) uniquement.
- O5 seul (S12) : S12-01 (tous gratuits + open-source GitHub), S12-02 (LuLu pare-feu sortant), S12-03 (KnockKnock persistance), S12-04 (BlockBlock), S12-05 (RansomWhere?), S12-06 (OverSight micro/webcam), S12-07 (ReiKey keyloggers), S12-08 (DoNotDisturb evil maid), S12-09 (TaskExplorer), S12-10 (Netiquette), S12-11 (KextViewr), S12-12 (DHS dylib hijack), S12-13 (What's Your Sign).
- **Statut :** catalogue ORPHELIN (source primaire = l'éditeur lui-même). Pas de recoupement, mais source primaire légitime pour décrire ses propres outils.

---

## T29 — DNS chiffré / Quad9 (DoH / DoT, blocage menaces)

- **Origines indépendantes : 1** → O6 (Quad9) uniquement.
- O6 seul (S13) : S13-01 (9.9.9.9 bloque menaces + DNSSEC), S13-02 (macOS Big Sur+ supporte DoH + DoT nativement), S13-03 (DoH pour Wi-Fi non fiables), S13-04 (DoT pour réseaux contrôlés), S13-05 (4 niveaux, 9.9.9.9 vs 9.9.9.10), S13-06 (SHA256), S13-07 (install profil via Safari), S13-08 (vérif on.quad9.net), S13-09 (App Store/dig/nslookup contournent), S13-10 (VPN/iCloud Private Relay contournent), S13-11 (expiration profils 19 jan 2027).
- **Statut :** ORPHELIN d'origine (Quad9 décrit son propre service). Le support natif DoH/DoT macOS (S13-02) est un fait Apple non recoupé ici par Apple directement.

---

## T30 — Sauvegardes / Time Machine / stratégie 3-2-1 / RAID

- **Origines indépendantes : 2** → O8 (OWC), O1 (Apple, partiel).
  - O8 (OWC, S18) : S18-01 (rétention horaire/quotidienne/hebdo), S18-02 (TM seul insuffisant), S18-03/04/17 (3-2-1), S18-05 (chiffrer la sauvegarde TM), S18-06 (set-and-forget + restauration granulaire), S18-07 (disque ≥ 2× capacité, **attribué à Apple**), S18-08 (multi-disques alternés), S18-09 (clone amorçable), S18-10 (copie séparée physiquement), S18-11..14 (RAID ≠ sauvegarde), S18-15/16 (Backblaze, Arq).
  - O1 (Apple) : S18-07 cite Apple pour le ratio 2× (concordance indirecte via citation).
  - O2 (ERNW) : S04-35 (Time Machine chiffré sur disque externe) — **confirmation tierce** du chiffrement TM.
  - **Concordance réelle :** chiffrement de la sauvegarde TM = O8 + O2 (2 origines). Reste = orphelins OWC.
- ⚠️ Finalité commerciale d'OWC (vente matériel) — biais possible vers le multi-disque.

---

## T31 — Mot de passe firmware (Mac Intel uniquement)

- **Origines indépendantes : 2** → O2 (ERNW), O10 (Intego).
  - O2 (ERNW) : S04-40 (mdp firmware sur Mac Intel contre modif du démarrage).
  - O10 (Intego) : S20-08 (mdp firmware **n'existe que sur Mac Intel** ; Apple Silicon n'en a pas, FileVault suffit), S20-09 (à consigner hors Mac, pas dans trousseau iCloud).
  - **Concordance réelle O2+O10** : firmware password = Intel-only.
- Cohérent avec O1 (Apple) S04-40 indirect. Recoupement solide.

---

## T32 — Erase All Content and Settings (réinitialisation)

- **Origines indépendantes : 1** → O1 (Apple).
- O1 seul : S01-39 (Erase All Content + effacement à distance via Find My).
- **Statut :** ORPHELIN Apple. (Lié T06/T20.)

---

## T33 — Durcissement réseau & services (AirDrop, Handoff, partages, SSH, AirPlay, etc.)

- **Origines indépendantes : 1** → O2 (ERNW) uniquement.
- O2 seul (S04) : S04-16 (Power Nap/Network Wake off), S04-17 (Handoff/Universal Control off), S04-18 (AirDrop off), S04-19 (partages réseau off), S04-20 (iCloud sync limitée), S04-21 (partage mdp proximité off), S04-22 (AirPlay receiver off), S04-23 (durcir SSH ciphers), S04-24 (changer hostname), S04-37 (.DS_Store off sur partages), S04-47 (clés SSH par hôte).
- **Statut :** longue liste ORPHELINE (ERNW seul). Source A indépendante mais non recoupée fait par fait.

---

## T34 — Confidentialité / vie privée (localisation, diagnostics, Siri/Apple Intelligence, permissions)

- **Origines indépendantes : 1** → O2 (ERNW) uniquement.
- O2 seul : S04-25 (localisation restreinte), S04-26 (diagnostics Apple off), S04-27 (contrôles caméra/micro/contacts/agenda/photos), S04-28 (Siri/Apple Intelligence restreints).
- **Statut :** ORPHELIN ERNW.

---

## T35 — Durcissement système avancé (umask, setuid, kexts, sudoers, comptes invité, NTP, extensions Finder)

- **Origines indépendantes : 1-2** → O2 (ERNW) principal.
- O2 seul : S04-10 (compte invité off), S04-09 (Touch ID/Apple Watch unlock off — durcissement renforcé), S04-13 (verrouillage trousseau login), S04-34 (NTP), S04-36 (afficher extensions), S04-38 (umask 077), S04-39 (setuid/setgid), S04-42 (restreindre USB), S04-44 (secure token / Volume Ownership), S04-45 (limiter kexts, préférer extensions système), S04-46 (images disque chiffrées AES-256), S04-48 (Tahoe = dernier macOS Intel), S04-49 (méthodologie MANDATORY/OPTIONAL).
- **Statut :** ORPHELINS ERNW.
- ⚠️ **CONFLIT POTENTIEL avec O1 (Apple) :** S04-09 (ERNW recommande de **désactiver Touch ID**) vs Apple/NIST qui encouragent la biométrie (S09-08, S08-05). → Conflit de posture : ERNW privilégie réduction de surface d'attaque (haut risque), Apple privilégie commodité+sécurité. À arbitrer selon le modèle de menace.

---

## T36 — Kexts (extensions noyau) : statut, niveau de sécurité requis

- **Origines indépendantes : 2** → O1 (Apple), O2 (ERNW).
  - O1 : S01-15 (secure boot vérifie kexts), S01-16/S02-06 (Reduced Security requis pour kexts).
  - O2 (ERNW) : S04-45 (limiter kexts, préférer extensions système modernes).
  - O5 (Objective-See) : S12-11 (KextViewr liste les kexts chargés — outil).
  - **Concordance réelle O1+O2** : kexts = à limiter / nécessitent Reduced Security.

---

# SYNTHÈSE DU RECOUPEMENT

## Faits à CONCORDANCE INDÉPENDANTE forte (≥3 origines distinctes)
- **T15** Gatekeeper/Notarization/XProtect : O1 + O2 + O4.
- **T16** Mises à jour / anti-downgrade : O1 + O2 + O4.
- **T23** Clés FIDO2 matérielles : O1 + O2 + O9.
- **T08-A** « mot de passe plus long = plus fort » : O1 + O2 + O9 (+O10).

## Faits à concordance indépendante solide (2 origines tierces NON-Apple)
- **T26 / T27** Infostealers macOS (vecteurs ClickFix, cibles Keychain/wallets, surveillance Terminal) : **O3 (Microsoft) + O4 (Sophos)** — le recoupement le plus robuste hors écosystème Apple.
- **T31** Mot de passe firmware = Intel-only : O2 + O10.

## CONFLITS / CONTRADICTIONS détectés
1. **Complexité des mots de passe (T08-B)** : ERNW (S04-06, pro-complexité) **vs** NIST (S19-03, anti-complexité obligatoire). Conflit normatif réel.
2. **Biométrie Touch ID (T35)** : ERNW recommande de la **désactiver** (S04-09, posture haut risque) **vs** Apple/NIST qui l'**encouragent** (S09-08, S08-05). Conflit de posture selon modèle de menace.
3. **Mineur — XProtect « temps réel » (T15-B)** : ERNW dit temps réel (S04-31) vs Apple « au lancement/modif/MAJ » (S01-30). Écart de formulation.
4. **Mineur — clé illisible par Apple (T05)** : Jamf très affirmatif (S17-10) vs Apple plus prudent (S05-09).

## FAITS DOUTEUX / À VÉRIFIER (orphelins suspects)
- **S17-02** (Jamf) : « FileVault 2 introduit en 2007 / OS X Lion 10.7 » → **incohérence de date** (Lion = 2011). Erreur probable.
- **S17-03** (Jamf) : « XTS-AES-128 avec clé de 256 bits » → formulation ambiguë vs Apple « AES-XTS » sans taille.
- **S01-38** (Apple) : « MacBook Neo / A18 Pro / voyant caméra » — nouveauté mars 2026, produit non recoupé.
- **S11-20** (Sophos) : « ~40 % des MAJ protection macOS 2025 » — chiffre orphelin.
- **S01-09 / S01-10** (Apple) : « ~80 ms/itération » + table de délais — chiffres techniques orphelins.

## SYNDICATION DÉTECTÉE (= 1 origine malgré N URL) — POINT CAPITAL
**Apple Inc. (O1) = 11 URL / 1 seule origine.** Toute concordance « interne Apple » est de la
syndication, PAS un recoupement. Cas les plus marqués :
- **Lockdown Mode (T17)** : S01 + S03 + S16 = **3 URL Apple** → 1 confirmation.
- **2FA (T24)** : présente dans S09 + S06 + S07 + S08 + S14 = **5 URL Apple** → 1 confirmation.
- **FileVault au repos (T01/T02/T05)** : S01 + S05 = 2 URL Apple → 1 confirmation (Jamf O7 confirme partiellement de l'extérieur).
- **Boot/SSV/SIP (T11/T12/T13)** : S01 + S02 = 2 URL Apple → 1 confirmation (ERNW O2 confirme de l'extérieur).
- **Semi-dépendance : Jamf (O7/S17)** s'appuie explicitement sur Apple comme source technique → confirmation « affaiblie » sur les faits FileVault.

## ORPHELINS structurels (1 origine, non recoupables ailleurs dans le corpus)
- Outils Objective-See (T28) — O5 seul (source primaire légitime).
- DNS chiffré Quad9 (T29) — O6 seul.
- Advanced Data Protection iCloud (T22) — O1 seul.
- Protections mémoire MIE/KIP/PAC (T14) — O1 seul.
- Larges pans du durcissement ERNW (T33, T34, T35) — O2 seul.
