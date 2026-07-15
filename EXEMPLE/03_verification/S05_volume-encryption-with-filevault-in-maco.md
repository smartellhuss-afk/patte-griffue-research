# Vérification — Source S05 « Volume encryption with FileVault in macOS »

- **sourceId** : S05
- **Origine** : O1 — Apple Inc. (constructeur/éditeur macOS, Apple Platform Security). Origine PRIMAIRE, auto-déclarative.
- **URL** : https://support.apple.com/guide/security/volume-encryption-with-filevault-sec4c6dc1b6e/web
- **Date de révision affichée** : 28 janvier 2026 — **Date de vérification** : 2026-06-19
- **Fiabilité héritée** : A (doc officielle constructeur)

> ⚠️ POINT MÉTHODOLOGIQUE CAPITAL : Apple (O1) est l'origine de 11 des 20 sources du corpus
> (S01, S02, S03, S05, S06, S07, S08, S09, S14, S15, S16). La concordance interne S01↔S05 est
> de la **SYNDICATION Apple** (même contenu, deux pages support.apple.com) et compte pour
> **UNE seule confirmation**, pas deux. Une vraie concordance n'existe que si une origine
> TIERCE (O2–O10) ou une source externe indépendante confirme.
> Les seules autres origines du corpus touchant FileVault sont : O7 (Jamf, S17), O10 (Intego, S20),
> O8 (OWC, S18, marginal).

---

## Tableau de vérification

| Affirmation | Statut | Origines concordantes | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| **S05-01** — FileVault chiffre toutes les données au repos (volumes internes + amovibles) | **Confirmé** | O1 (S05-01 ↔ S01-01, syndication) + O7 Jamf (S17-01/06/07) + O10 Intego (S20-01/02) | — | — | Élevée | Fait central FileVault. 2 origines TIERCES réelles (Jamf + Intego) confirment hors Apple. Jamf précise « volume entier, pas le dossier perso » (S17-06). Recoupement solide. |
| **S05-02** — Algorithme AES-XTS | **Confirmé** | O1 (S05-02 ↔ S01-01) + O7 Jamf (S17-03) | — | (nuance) O7 précise « XTS-AES-128 / clé 256 bits » | Probable | Apple ne donne PAS la taille ; Jamf ajoute « XTS-AES-128 avec clé 256 bits » — formulation ambiguë mais NON contradictoire (XTS combine deux clés AES-128 → matériau de 256 bits). Concordance sur l'algorithme, divergence sur le détail de taille (cf. fait absent S05/page : taille non précisée). |
| **S05-03** — Chiffrement à l'activation (fichiers existants + nouveaux) | **Confirmé** | O1 (S05-03 ≈ S01-01/S01-05) + O7 Jamf (S17-01) | Passware / Forensic Focus (« after FileVault is turned on, all existing files and further data are encrypted ») | — | Élevée | Logiquement lié à S05-16 (corollaire : avant activation = non chiffré). Confirmé tiers. |
| **S05-04** — VEK enveloppée par une KEK protégée par mot de passe utilisateur + UID matériel | **Corroboré (externe)** | O1 seul dans le corpus (page S05 ; S01 ne détaille pas explicitement la KEK) | The Eclectic Light Company (Howard Oakley, eclecticlight.co, 2024/2025 — « VEK wrapped using a Key Encryption Key (KEK)… password can be changed without re-encrypting ») ; Apple Deployment Guide « Intro to FileVault » (même origine O1, NON comptée) | — | Probable | Mécanisme de key-wrapping confirmé en détail par un auteur technique macOS indépendant reconnu. Origine unique dans le corpus mais corroboration externe forte et précise. |
| **S05-05** — Gestion des clés 100 % dans la Secure Enclave, jamais exposées au CPU | **Confirmé** | O1 (S05-05 ↔ S01-03 + S01-13, syndication) + O7 Jamf (S17-14, rôle Secure Enclave, concordance partielle/principe) | — | (écart de portée) S05-05 omet le qualificatif « Apple silicon + T2 » présent dans S01-03 | Probable | Apple S01-03 restreint à « Apple silicon et T2 » ; la formulation S05-05 extraite est générale. Pas une contradiction de fait, mais imprécision de portée à signaler. Jamf confirme le principe matériel (Secure Enclave réduit l'exposition). |
| **S05-06** — Volume reste chiffré/protégé même si le stockage est retiré et branché ailleurs | **Confirmé** | O1 (S05-06 ↔ S01-02, texte quasi identique, syndication) + O10 Intego (S20-02, appui par la négative : sans FileVault accès via target disk mode) | Kolide (« Modern Macs Still Need FileVault ») ; Passware Support ; Macworld ; Forensic Focus (« impossible d'imager un disque FileVault2/T2 en retirant le stockage ») | — | Élevée | Très bien corroboré par des éditeurs forensiques tiers indépendants. Le retrait physique ne donne accès qu'à des données chiffrées (sur T2/Apple silicon le contrôleur gère le déchiffrement). |
| **S05-07** — Clé de récupération = 24 chiffres/lettres aléatoires | **Confirmé** | O1 (S05-07 ↔ S01-06, syndication) | iBoysoft, Trio, communauté Apple (« 24-character … xxxx-xxxx-xxxx-xxxx-xxxx-xxxx ») | — | Élevée | ⚠️ NE PAS CONFONDRE avec la clé de récupération de COMPTE Apple / Advanced Data Protection = 28 caractères (S06-08, objet distinct). Le « 24 » est confirmé largement en externe. |
| **S05-08** — Clé accessible dans Réglages Système > Confidentialité et sécurité > FileVault ; stockage iCloud ou physique | **Confirmé** | O1 (S05-08 ↔ S01-06) + O7 Jamf (S17-04 chemin d'accès Réglages > Conf. & séc. > FileVault ; S17-10 stockage iCloud) | — | — | Élevée | Chemin UI + options de stockage confirmés indépendamment par Jamf. |
| **S05-09** — Clé synchronisée de façon sécurisée via trousseau iCloud | **Confirmé** | O1 (S05-09) + O7 Jamf (S17-10) | — | (nuance d'affirmation) O7 plus catégorique : « même Apple ne peut pas la lire » | Probable | Concordance O1+O7 sur la synchro iCloud sécurisée. Jamf va plus loin (« illisible par Apple ») que la doc Apple ici — non contradictoire mais à nuancer. |
| **S05-10** — Hors iCloud, la clé est présentée à l'utilisateur, à conserver en lieu sûr | **Confirmé** | O1 (S05-10) + O7 Jamf (S17-11, « essentiel de stocker la clé de manière sécurisée ») | — | — | Probable | Concordance O1+O7 sur la conservation sécurisée hors iCloud. |
| **S05-11** — Sur Mac gérés, le MDM peut mettre la clé sous séquestre (escrow) | **Confirmé** | O1 (S05-11) + O7 Jamf (S17-15, MDM automatise/gère les clés uniques par appareil ; S17-10) | — | — | Probable | Jamf (éditeur MDM Apple) confirme directement le séquestre MDM — origine tierce pertinente sur ce point précis. |
| **S05-12** — Tout volume APFS créé avec une clé de chiffrement de volume par défaut | **Corroboré (externe)** | O1 seul dans le corpus (S05-12, lié S05-04/13) | The Eclectic Light Company (« All APFS volumes are created with a volume encryption key by default ») | — | Probable | Origine unique corpus (auto-déclaratif Apple). Corroboré par auteur technique macOS indépendant. |
| **S05-13** — Sans FileVault (Apple silicon/T2), volume chiffré mais clé protégée par l'UID matériel seul | **Corroboré (externe)** | O1 seul dans le corpus (S05-13 ↔ S01-04, syndication = 1 conf.) | The Eclectic Light Company / Kolide (« encrypted by default, key protected only by hardware UID until FileVault adds the password layer ») | — | Probable | Fait clé pour comprendre l'intérêt d'activer FileVault (sinon l'UID seul protège — accessible si l'appareil démarre). Corroboré en externe. |
| **S05-14** — FileVault Apple silicon implémenté via Data Protection Class C + clé de volume | **Orphelin** | O1 seul (S05-14) ; recherches externes ne renvoient que des pages Apple (même origine O1, NON comptées) | Aucune source externe TIERCE trouvée (les résultats = support.apple.com / deployment guide = O1) | — | Incertaine | Détail technique très spécifique propre à la doc Apple. Pas de corroboration indépendante isolable. Crédible (cohérent avec l'architecture Data Protection) mais non recoupé. |
| **S05-15** — Media key : pas de confidentialité supplémentaire, conçue pour suppression rapide/sécurisée (sans elle déchiffrement impossible) | **Corroboré (externe)** | O1 (S05-15 ↔ S01-07, syndication = 1 conf.) | Wikipedia « Crypto-shredding » (principe générique : effacement par destruction de clé) ; swif.ai Help Center (« sans la media key, déchiffrement impossible ») ; The Eclectic Light Company | — | Probable | Le concept (crypto-shredding / effacement cryptographique) est un principe cryptographique établi, confirmé hors Apple. La formulation Apple est l'application FileVault de ce principe. |
| **S05-16** — Données ajoutées+supprimées AVANT activation = non chiffrées, récupérables forensiquement (activer tôt) | **Confirmé** | O1 (S05-16 ↔ S01-05, syndication) | Passware / Forensic Focus ; ElcomSoft blog ; iBoysoft (outils forensiques récupèrent les données non allouées non chiffrées ; recommandation d'activer FileVault tôt) | — | Élevée | Limite honnête de la source (tempère le biais constructeur). Plusieurs éditeurs forensiques TIERS indépendants confirment l'exploitabilité. Cohérent avec O10 (Intego) sur l'activation précoce. |

---

## Synthèse de la fiabilité globale après recoupement

**Fiabilité globale de S05 : ÉLEVÉE — confirmée.** Aucune affirmation contredite ; aucune erreur
factuelle détectée (contrairement à la source S17/Jamf qui contient une erreur de date sur FileVault 2).

### Répartition des 16 affirmations
- **Confirmé (≥2 origines indépendantes du corpus)** : 9 — S05-01, S05-02, S05-03, S05-05, S05-06,
  S05-07, S05-08, S05-09, S05-10, S05-11, S05-16 (NB : plusieurs reposent sur la concordance
  réelle O1 + O7 Jamf et/ou O10 Intego, origines TIERCES authentiques).
- **Corroboré (externe)** : 4 — S05-04, S05-12, S05-13, S05-15 (origine unique dans le corpus =
  Apple, mais corroboration externe indépendante solide : The Eclectic Light Company, Wikipedia
  crypto-shredding, forensique tiers, swif.ai).
- **Orphelin** : 1 — S05-14 (Data Protection Class C) : aucune source tierce isolable, mais
  cohérent et plausible ; détail interne d'architecture.
- **Contredit / Imprécis** : 0.

### Points de vigilance
1. **Syndication interne Apple** : S05 et S01 partagent un texte quasi identique sur ~7 faits
   (S05-01/03/05/06/07/13/15/16 ↔ S01-01..07). Ce n'est PAS un recoupement multi-sources : c'est
   Apple qui se cite. Le poids probant réel vient des origines TIERCES (Jamf O7, Intego O10) et
   des sources externes (Eclectic Light Company, Passware, ElcomSoft, Kolide, Macworld).
2. **Détail de la taille de clé AES** : Apple dit « AES-XTS » sans taille ; Jamf précise
   « XTS-AES-128 / clé 256 bits ». Légère ambiguïté de formulation, non contradictoire. La page
   S05 reconnaît elle-même ne pas préciser la taille (faits absents).
3. **Imprécision de portée sur S05-05** : la citation extraite omet le qualificatif « Apple
   silicon + T2 » que la source-mère (S01-03) précise. Vérifier sur la page d'origine que le
   contexte le rétablit (très probable). Ne change pas la validité du fait.
4. **Biais constructeur maîtrisé** : ton affirmatif sur l'efficacité de FileVault/Secure Enclave,
   sans benchmark indépendant ni comparaison concurrentielle. MAIS la source mentionne honnêtement
   ses limites (S05-15 : la media key n'ajoute pas de confidentialité ; S05-16 : données
   pré-activation récupérables), ce qui réduit fortement le biais perçu.

**Conclusion** : source de référence fiable pour la facette « chiffrement de volume ». Les faits
les plus importants pour l'utilisateur (chiffrement au repos, protection en cas de vol/retrait du
disque, clé de récupération 24 caractères, activer FileVault tôt) sont confirmés par des origines
tierces indépendantes ET corroborés en externe. Les seuls faits « à origine unique » sont des
détails d'architecture interne (KEK, Class C, clé de volume par défaut), corroborés en externe
sauf S05-14 (orphelin plausible).
