# Vérification S19 — NIST Password Guidelines (SP 800-63B) [Netwrix / Joe Dibley]

- **Source ID** : S19
- **URL** : https://netwrix.com/en/resources/blog/nist-password-guidelines/
- **Origine** : O9 — NIST via Netwrix (origine normative = NIST SP 800-63B ; mise en forme/commentaire = Netwrix, auteur Joe Dibley, 23 fév. 2026). Fiabilité héritée : B.
- **Date de vérification** : 2026-06-19
- **Méthode** : confrontation de chaque affirmation au registre commun `02b_registre.md` (comptage des ORIGINES indépendantes, pas des URL), puis recherche web ciblée pour corroboration externe des faits à origine unique et arbitrage des conflits.

> Rappel de cartographie : dans ce corpus, S19 est la SEULE source rattachée à l'origine O9 (NIST/Netwrix). Toute « confirmation interne » d'un autre S relevant d'Apple (O1) compte pour 1 origine. Les faits purement normatifs NIST (rotation, blocklist, hints, complexité, vérification) sont des ORPHELINS de corpus → ils requièrent une corroboration EXTERNE, que la recherche web fournit massivement (texte officiel NIST + multiples synthèses indépendantes).

---

## Tableau de vérification

| Affirmation | Statut | Origines concordantes (corpus) | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| **S19-01** — NIST recommande une longueur min. de 8 caractères. | Imprécis | O9 seule (corpus) | NIST SP 800-63B-4 (texte officiel) ; Enzoic ; Security Boulevard ; itsasap | NIST Rev. 4 lui-même (nuance) | Probable | Texte officiel Rev. 4 : **15 caractères min. pour mot de passe SEUL (single-factor)**, **8 min. seulement si le mdp est dans un flux MFA**. L'énoncé « min 8 » est vrai uniquement dans le cas MFA. Présenté comme minimum général, il est IMPRÉCIS / sous-spécifié par rapport à Rev. 4. À corriger en aval. |
| **S19-02** — Les systèmes devraient supporter des mdp d'au moins 64 caractères. | Corroboré (externe) | O9 seule | NIST SP 800-63B (verifiers SHALL permit ≥64) ; Enzoic ; PassGeni ; nFront | — | Élevée | Conforme au texte normatif (support jusqu'à au moins 64 caractères, jeu complet ASCII/Unicode/espaces). |
| **S19-03** — NIST déconseille explicitement les règles de complexité obligatoires. | Confirmé | O9 (S19-03) | NIST SP 800-63B (« SHOULD NOT impose composition rules ») ; Enzoic ; JumpCloud ; Centraleyes | **O2 — ERNW (S04-06)** recommande des règles de complexité | Élevée | Fait normatif NIST solidement corroboré en externe. **CONFLIT INTER-ORIGINES (T08-B)** : ERNW (posture durcissement) recommande la complexité ; NIST la déconseille. Conflit de POSTURE réel, pas une erreur factuelle de S19. La position S19 = position officielle NIST. |
| **S19-04** — NIST recommande de NE PAS forcer le changement périodique. | Corroboré (externe) | O9 (S19-04, S19-15) | NIST SP 800-63B (verifiers SHOULD NOT require periodic change) ; Enzoic ; itsasap ; specopssoft | — | Élevée | Orphelin de corpus mais fait normatif phare, abondamment corroboré. Changement seulement sur preuve de compromission. |
| **S19-05** — Vérifier les nouveaux mdp contre des listes (blocklist mots courants/dictionnaire). | Corroboré (externe) | O9 (S19-05) | NIST SP 800-63B (blocklist : compromis, dictionnaire, séquences, contexte) ; Enzoic ; itsasap | — | Élevée | Conforme au texte normatif. La blocklist couvre mdp violés, mots du dictionnaire, motifs répétitifs/séquentiels, termes contextuels. |
| **S19-06** — NIST déconseille indices de mdp et questions de sécurité (KBA). | Corroboré (externe) | O9 (S19-06) | NIST SP 800-63B (« SHALL NOT permit hints » / pas de KBA) ; itsasap ; Enzoic | — | Élevée | Conforme. NIST interdit les indices et proscrit les questions à base de connaissances. |
| **S19-07** — La force du mdp augmente exponentiellement avec la longueur (chaque caractère multiplie les combinaisons). | Confirmé | **O9 (S19-07) + O1 Apple (S01-08) + O2 ERNW (S04-06)** (T08-A) ; O10 indirect | Principe cryptographique standard (entropie ∝ longueur × log2(jeu)) | — | Élevée | Concordance INDÉPENDANTE forte (3 origines de corpus : Apple, ERNW, NIST). Fait mathématique de base. |
| **S19-08** — Les guides modernes encouragent passphrases longues mémorisables (« correct-horse-battery-staple »). | Corroboré (externe) | O9 (S19-08) | NIST SP 800-63B (encourage passphrases longues) ; xkcd 936 (origine de l'exemple) ; Toolsbase | — | Élevée | Orphelin de corpus mais aligné NIST. L'exemple « correct-horse-battery-staple » vient du comic xkcd #936, devenu référence canonique. |
| **S19-09** — Les gestionnaires de mdp génèrent des mdp longs/aléatoires/uniques, résolvant la tension sécurité/usabilité. | Corroboré (externe) | O9 (S19-09) | NIST SP 800-63B (verifiers SHALL autoriser les password managers / coller) ; bellatorcyber ; consensus sécurité | — | Élevée | NIST recommande explicitement de permettre l'usage des gestionnaires (autoriser le collage). Fait largement consensuel. Note : léger biais commercial implicite Netwrix (éditeur IAM), mais énoncé exact. |
| **S19-10** — MFA = l'une des défenses les plus efficaces ; sans 2e facteur, l'attaquant ne peut accéder même avec le mdp. | Confirmé | **O9 (S19-10) + O1 Apple (S09, 2FA)** (T24) | NIST SP 800-63B ; CISA ; Microsoft (MFA bloque >99% des attaques de compte) | — | Élevée | Concordance O1+O9. Valeur de la MFA solidement établie en interne (Apple) et en externe (CISA/MS). |
| **S19-11** — NIST encourage fortement la MFA, surtout comptes à privilèges/accès distant/systèmes à haut risque. | Corroboré (externe) | O9 (S19-11) | NIST SP 800-63B (AAL2/AAL3 exigent MFA) ; NIST SP 800-53 IA-2 | — | Élevée | Conforme à la logique AAL (Authenticator Assurance Levels) de NIST. Orphelin de corpus, corroboré en externe. |
| **S19-12** — Options MFA : clés FIDO2, apps TOTP, push, SMS/voix (noté vulnérable), biométrie, codes de récup. | Confirmé | **O9 (S19-12) + O1 Apple (S07 clés FIDO) + O2 ERNW (S04-14)** (T23) | NIST SP 800-63B (restriction OOB SMS/voix — « RESTRICTED ») | — | Élevée | Concordance forte (3 origines) sur clés FIDO2. La mention « SMS/voix vulnérable » est conforme : NIST classe l'OOB par SMS/voix comme « RESTRICTED ». |
| **S19-13** — Passwordless remplace les identifiants par possession/inhérence via FIDO2, WebAuthn, passkeys natives. | Confirmé | **O9 (S19-13) + O1 Apple (S08 passkeys)** (T25) ; O2 ERNW (S04-14) | FIDO Alliance ; W3C WebAuthn ; NIST SP 800-63B | — | Élevée | Concordance O1+O9 (+O2). WebAuthn = API de FIDO2 (compatibles, non contradictoires). |
| **S19-14** — Passkeys = identifiants crypto FIDO2 : clé privée sur l'appareil, clé publique chez le service. | Confirmé | **O9 (S19-14) + O1 Apple (S08-06/07)** (T25) | FIDO Alliance (modèle clé asymétrique) ; W3C WebAuthn | — | Élevée | Description exacte du modèle à clé publique des passkeys. Concordance O1+O9. Léger écart de cadrage (NIST sous FIDO2 / Apple insiste WebAuthn) — compatible. |
| **S19-15** — Changement de mdp seulement pour raison de sécurité/op. (compromission, demande user, fuite confirmée, changement de rôle). | Corroboré (externe) | O9 (S19-15, lié S19-04) | NIST SP 800-63B (change on evidence of compromise/user request) | — | Élevée | Cohérent avec S19-04. Orphelin de corpus, corroboré en externe. La liste « changement de rôle » relève de la mise en pratique (commentaire Netwrix) mais ne contredit pas NIST. |
| **S19-16** — Le processus de vérification ne doit jamais exposer la valeur réelle du mot de passe. | Corroboré (externe) | O9 (S19-16) | NIST SP 800-63B (stockage salé+haché, jamais en clair ; canal protégé) | — | Élevée | Conforme : NIST exige stockage résistant aux attaques hors-ligne (sel + KDF unidirectionnel), jamais en clair. |
| **S19-17** — Utiliser le chiffrement HTTPS/TLS pour les points d'authentification (transmission). | Corroboré (externe) | O9 (S19-17) | NIST SP 800-63B (« authenticated protected channel », chiffrement approuvé contre eavesdropping/MitM) | — | Élevée | Conforme : NIST exige un « authenticated protected channel » avec chiffrement approuvé. HTTPS/TLS est la mise en œuvre standard (formulation Netwrix, exacte sur le fond). |

---

## Synthèse de la fiabilité globale après recoupement

**Verdict général : source FIABLE (niveau B confirmé), avec une imprécision unique à signaler.**

1. **Conformité normative élevée.** S19 est une vulgarisation FIDÈLE du document normatif NIST SP 800-63B. 16 des 17 affirmations sont confirmées ou corroborées en externe avec une confiance Élevée. La source ne déforme pas la doctrine NIST ; elle la reformule correctement. Le texte officiel NIST et de multiples synthèses indépendantes (Enzoic, JumpCloud, Centraleyes, Security Boulevard, itsasap, specopssoft) concordent.

2. **Une seule imprécision matérielle — S19-01 (longueur minimale).** L'énoncé « minimum 8 caractères » correspond au cadrage de l'article Netwrix mais est SOUS-SPÉCIFIÉ au regard de **NIST SP 800-63B Rev. 4**, qui impose **15 caractères minimum pour un mot de passe utilisé SEUL (single-factor)** et ne descend à **8 que lorsque le mot de passe est intégré à un flux MFA**. C'est le point à corriger en aval : ne pas présenter « 8 » comme le plancher général. Statut : **Imprécis / Probable**. (Note : le titre de l'article mentionne « Rev. 4 », ce qui rend l'imprécision d'autant plus notable.)

3. **Concordance indépendante réelle sur 5 faits (croisement avec le corpus).** Plusieurs affirmations NIST sont co-confirmées par d'AUTRES origines du corpus (donc non orphelines) :
   - S19-07 (longueur = force) : O9 + O1 (Apple) + O2 (ERNW) — T08-A.
   - S19-10 / S19-11 (valeur MFA) : O9 + O1 — T24.
   - S19-12 (clés FIDO2) : O9 + O1 + O2 — T23.
   - S19-13 / S19-14 (passwordless / passkeys) : O9 + O1 — T25.
   Ce sont les recoupements les plus solides de la source.

4. **Un conflit de posture, non une erreur (S19-03).** Le désaccord avec ERNW (O2, S04-06) sur la complexité obligatoire est un conflit NORMATIF/de posture (NIST anti-complexité vs ERNW pro-complexité durcie), pas un défaut de fiabilité de S19. La position de S19 reflète fidèlement la doctrine NIST actuelle, qui est l'état de l'art majoritaire.

5. **Biais commercial implicite, sans atteinte factuelle.** Netwrix est éditeur de solutions IAM/audit ; le contenu valorise gestionnaires de mdp et MFA. Ce biais n'altère pas l'exactitude des faits (tous traçables au NIST). Ton technique, pas de sensationnalisme.

6. **Pertinence MacBook : indirecte mais valide.** La source ne traite pas de macOS, mais ses recommandations (mdp longs, gestionnaire, MFA, passkeys, pas de rotation forcée) s'appliquent directement à l'hygiène des comptes sur un MacBook et convergent avec les faits Apple/NIST du dossier (T23/T24/T25).

**Recommandation d'usage** : citer S19 comme relais fiable des recommandations NIST SP 800-63B, en TRAÇANT idéalement chaque chiffre au document NIST original, et en CORRIGEANT S19-01 (préciser 15 caractères single-factor / 8 si MFA selon Rev. 4).
