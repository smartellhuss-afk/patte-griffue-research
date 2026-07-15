# Vérification S06 — How to turn on Advanced Data Protection for iCloud

- **Source ID** : S06
- **URL** : https://support.apple.com/en-us/108756
- **Origine** : O1 — Apple Inc. (documentation officielle constructeur/éditeur, support.apple.com). Contenu de première main. Publié le 17 avril 2026.
- **Fiabilité héritée** : A
- **Thème registre rattaché** : T22 — Advanced Data Protection (chiffrement de bout en bout iCloud). Liens secondaires : T05 (clé de récupération FileVault, distinction de longueur) et T24 (2FA compte Apple).
- **Date de vérification** : 2026-06-19

## Constat de cadrage (méthodologie ORIGINES)

Dans le corpus, **T22 = ORIGINE UNIQUE O1 (Apple)**. S06 est la seule source du corpus à traiter l'Advanced Data Protection (ADP). Aucune autre origine du corpus (O2–O10) ne confirme NI ne contredit les faits propres à ADP. Conséquence : **aucune affirmation purement ADP de S06 ne peut atteindre "Confirmé" par le corpus seul** (la concordance interne Apple = syndication, pas recoupement). La voie disponible est donc « Corroboré (externe) » via recherche web, ou « Orphelin » à défaut.

Deux exceptions où le corpus apporte une concordance indépendante réelle :
- **S06-05 (prérequis 2FA)** rejoint T24 : O9 (NIST) appuie la valeur de la 2FA/MFA en général (concordance partielle de principe, pas du prérequis ADP exact).
- **S06-08 (clé de récupération de COMPTE = 28 caractères)** : à NE PAS confondre avec la clé FileVault = 24 caractères (T05). Le registre signale explicitement cette distinction (deux objets différents).

## Tableau de vérification

| Affirmation | Statut | Origines concordantes (corpus) | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| **S06-01** — ADP = option facultative offrant le plus haut niveau de sécurité des données cloud d'Apple. | Corroboré (externe) | O1 seul (corpus) | Apple iCloud data security overview (102651) ; WUSTL Office of Information Security ; MacSolutions Plus | — | Probable | Formulation marketing (« highest level ») mais factuelle quant au positionnement. Externes indépendants reprennent la définition. |
| **S06-02** — ADP activé → majorité des données iCloud (sauvegarde, Photos, Notes, etc.) protégée en E2EE. | Corroboré (externe) | O1 seul (corpus) | Apple 102651 (« data categories rises to 25 ») ; Tom's Guide ; Intego ; iBoysoft | — | Élevée | Externes confirment. Nuance : Apple chiffre le périmètre à « 25 catégories » ailleurs ; S06 dit « majorité » + exemples — cohérent, non contradictoire. |
| **S06-03** — Personne d'autre, pas même Apple, ne peut accéder aux données E2EE. | Corroboré (externe) | O1 seul (corpus) | Apple 102651 ; WUSTL ; Tom's Guide | — | Probable | Le registre note (T22) que « pas même Apple » n'est pas recoupé par un tiers DANS le corpus. Externes le reprennent, mais ils citent largement Apple — corroboration de la *déclaration*, pas audit cryptographique indépendant. D'où confiance Probable, pas Élevée. |
| **S06-04** — Chemin Mac : Pomme > Réglages Système > [Nom] > iCloud > Protection avancée des données > Activer. | Corroboré (externe) | O1 seul (corpus) | Apple guide iPhone/iPad ADP (chemin analogue) ; Intego (procédure pas-à-pas) | — | Probable | Détail procédural d'interface, par nature auto-déclaratif Apple. Intego documente la même navigation. Faible enjeu factuel. |
| **S06-05** — Prérequis : compte Apple avec 2FA activée. | Confirmé | O1 (ADP) + O9 (NIST, valeur MFA — T24) | Apple guide sécurité ADP (sec973254c5f) ; WUSTL | — | Élevée | Prérequis confirmé par externes. Concordance de principe O1+O9 sur l'importance de la 2FA (T24). Le prérequis exact ADP reste Apple, mais largement corroboré. |
| **S06-06** — Prérequis : code d'accès / mot de passe d'appareil configuré. | Corroboré (externe) | O1 seul (corpus) | Apple guide sécurité ADP (« passcode or password set on trusted devices ») ; WUSTL | — | Élevée | Externes confirment textuellement le prérequis. |
| **S06-07** — Prérequis : au moins une méthode de récupération (contact, clé, ou code d'appareil). | Corroboré (externe) | O1 seul (corpus) | Apple 102651 / 108756 ; WUSTL | — | Élevée | Externes confirment l'obligation d'au moins une méthode de récupération (contact ou clé). Léger écart de formulation : certaines sources listent « contact OU clé » sans le « code d'appareil » comme 3e voie — non contradictoire. |
| **S06-08** — Clé de récupération = code secret de 28 caractères, utilisé avec numéro de confiance + appareil Apple pour récupérer compte et données. | Corroboré (externe) | O1 seul (corpus) | Apple « Set up a recovery key for your Apple Account » (109345) : « secret 28-character code… along with a trusted phone number and an Apple device » | — | Élevée | Vérifié mot pour mot sur une AUTRE page Apple (109345). ⚠️ Distinct de la clé FileVault (24 caractères, T05) — distinction correctement posée dans le registre. |
| **S06-09** — Apple ne détient pas les clés de chiffrement pour aider à récupérer les données E2EE. | Corroboré (externe) | O1 seul (corpus) | Apple 102651 ; WUSTL ; MacSolutions Plus | — | Probable | Corollaire de S06-03. Externes reprennent la déclaration ; même réserve d'auto-déclaration. Présenté honnêtement comme un risque utilisateur (cohérent avec note de biais de l'extraction). |
| **S06-10** — ADP activé → accès iCloud.com (web) désactivé, données disponibles seulement sur appareils de confiance. | Corroboré (externe) | O1 seul (corpus) | Apple « Manage web access to your iCloud data » (102630) ; Intego | — | Élevée | Confirmé : web désactivé car les serveurs iCloud n'ont plus les clés de déchiffrement. Réactivable via approbation sur appareil de confiance (nuance non mentionnée dans S06 mais cohérente). |
| **S06-11** — Mac : macOS 13.1 ou ultérieure requis. | Corroboré (externe) | O1 seul (corpus) | Apple guide sécurité ADP (sec973254c5f) ; recoupement multi-tiers (MacSolutions, austinmacworks, iBoysoft) | — | Élevée | Version min confirmée par plusieurs externes. |
| **S06-12** — Versions min autres appareils : iOS 16.2, iPadOS 16.2, watchOS 9.2, tvOS 16.2, HomePod 16.0, iCloud pour Windows 14.1. | Corroboré (externe) | O1 seul (corpus) | Apple guide sécurité ADP ; recoupement multi-tiers (résumé identique : iOS/iPadOS/tvOS 16.2, watchOS 9.2, HomePod 16.0, iCloud Windows 14.1) | — | Élevée | Liste complète corroborée à l'identique par sources externes. Donnée factuelle stable. |

## Synthèse de fiabilité après recoupement

**Fiabilité globale de S06 : ÉLEVÉE pour les faits techniques de configuration, PROBABLE pour les affirmations de garantie cryptographique.**

1. **Nature de la source.** S06 est une page de support officielle Apple (origine O1, fiabilité héritée A). Contenu de première main, sans signe de syndication tierce. Pour des données de configuration (versions OS, prérequis, chemins d'activation), c'est la source faisant autorité par définition.

2. **Le piège du corpus (ORIGINE UNIQUE).** Dans le dossier, l'Advanced Data Protection (T22) repose entièrement sur Apple : **1 seule origine**. Aucune confirmation NI contradiction interne au corpus. La règle interdit donc le statut « Confirmé » par le corpus seul. C'est pourquoi 11 des 12 affirmations sont au mieux « Corroboré (externe) ».

3. **Apport de la vérification externe.** La recherche web a permis de **corroborer chaque affirmation factuelle** par des sources indépendantes du corpus :
   - Versions OS (S06-11, S06-12), prérequis (S06-05/06/07), désactivation web (S06-10), longueur 28 caractères de la clé (S06-08) sont **solidement corroborés**, parfois mot pour mot, y compris par des tiers non-Apple (WUSTL, Intego, Tom's Guide, MacSolutions, iBoysoft).
   - Les affirmations de garantie (S06-03 « pas même Apple », S06-09 « Apple n'a pas les clés ») sont corroborées au sens où des tiers reprennent la déclaration, mais **aucune source ne fournit d'audit cryptographique indépendant** : elles restent fondamentalement auto-déclaratives. D'où confiance **Probable** (et non Élevée) sur ces deux points précis.

4. **Aucune contradiction détectée.** Zéro conflit, ni interne au corpus, ni avec les sources externes. Tous les chiffres et citations testés (28 caractères, versions OS) se sont avérés exacts.

5. **Distinction critique validée.** La clé de récupération de COMPTE (28 caractères, S06-08) est bien distincte de la clé de récupération FileVault (24 caractères, T05/S01-06/S05-07). Le registre pose correctement cette distinction ; aucune confusion dans S06.

6. **Biais.** Biais commercial/promotionnel attendu d'une source constructeur (« highest level of cloud data security »), mais la page assume honnêtement le compromis (absence de récupération par Apple présentée comme un risque). Les faits techniques restent vérifiables et vérifiés.

**Conclusion :** S06 est une source fiable et exacte. Sa faiblesse structurelle n'est pas une question de qualité mais d'**isolement dans le corpus** (origine unique non recoupée en interne). La corroboration externe lève cette faiblesse pour les faits techniques ; seules les promesses de confidentialité absolue (« pas même Apple ») demeurent par nature non auditables par un tiers et doivent être présentées comme une déclaration du constructeur.
