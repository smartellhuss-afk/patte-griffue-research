# Vérification S20 — Protéger son Mac en cas de vol (Stolen Device Protection)

- **Source ID** : S20
- **Origine** : O10 — Intego (The Mac Security Blog). Article original signé Kirk McElhearn & Joshua Long.
- **URL** : https://www.intego.com/mac-security-blog/do-this-now-to-protect-your-mac-in-case-it-gets-stolen-device-protection/
- **Date publication** : 24 juillet 2024 | **Vérification** : 2026-06-19
- **Fiabilité héritée** : B
- **Méthode** : confrontation au registre commun (02b) en COMPTANT LES ORIGINES INDÉPENDANTES (O1–O10), puis recherche web pour les origines uniques et les chiffres/citations douteux.

> Rappel méthodo : O10 (Intego) est une origine indépendante. O1 = Apple (11 URL = 1 origine, syndication interne). La concordance « réelle » exige au moins une AUTRE origine que O10.

---

## Tableau de vérification

| Affirmation | Statut | Origines concordantes (corpus) | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| **S20-01** — FileVault est LA fonction la plus importante à activer ; chiffre tout le disque, le mot de passe est la clé | Confirmé | O10 (S20-01) + O1 Apple (S01-01, S05-01/02/03) + O7 Jamf (S17-01/03/06/07) + O8 OWC (S18-05, corrélé) | Apple Support (mh11785), xda-developers, InventiveHQ | — | Élevée | Le FAIT « FileVault chiffre tout le disque au repos » est l'un des mieux recoupés du corpus (T01 : 4 origines). La hiérarchisation « la plus importante » est éditoriale (Intego) mais cohérente avec le consensus. |
| **S20-02** — Sans FileVault, accès aux fichiers via disque externe / target disk mode | Confirmé | O10 (S20-02) + O1 Apple (T02 : S01-02 ↔ S05-06, par la positive sur le chiffrement) | Kolide (« Modern Macs Still Need FileVault »), Macworld, Apple Community (Target Disk Mode security) | — | Élevée | Externe explicite : sans FileVault un disque non chiffré se monte en Target Disk Mode / Recovery sans mot de passe. Sur Mac T2/Apple silicon le volume est chiffré au repos mais reste exfiltrable tant que FileVault n'est pas activé (clé protégée par UID seul, T04). Concordance forte. |
| **S20-03** — Activer FileVault via Réglages Système > Confidentialité et sécurité > FileVault | Confirmé | O10 (S20-03) + O1 Apple (S05-08, même chemin) | Apple Support (mh11785), xda-developers, InventiveHQ, SeattleU KB | — | Élevée | Chemin UI exact pour macOS Ventura/Sonoma. Vérifié par Apple + multiples guides tiers. |
| **S20-04** — Le mot de passe de session est la clé du chiffrement ; choisir un mdp impossible à deviner | Confirmé | O10 (S20-04) + O1 Apple (S01-08) + O9 NIST/Netwrix (S19-07/01/02) + O2 ERNW (S04-06) | Apple Support FileVault, NIST SP 800-63B (longueur > complexité) | — | Élevée | T08-A : « mot de passe = clé / plus c'est fort mieux c'est » recoupé par 3-4 origines. Formulation Intego sobre et non controversée (ne tranche pas le débat complexité T08-B). |
| **S20-05** — Find My permet localisation ET effacement à distance | Confirmé | O10 (S20-05) + O1 Apple (S14-xx, S01-39 Erase All Content + Find My) | Apple Support (102481 « If your Mac is lost or stolen », 102541) | — | Élevée | T20 : concordance O1 + O10. Effacement à distance via Find My = fait Apple documenté et recoupé par l'origine tierce Intego. |
| **S20-06** — Find My active Activation Lock ; exige mdp Apple ID/Mac avant de désactiver Find My, effacer ou réactiver ; dissuade la revente | Confirmé | O10 (S20-06) + O1 Apple (S14-01..13) | Apple Support (102541 « Activation Lock for Mac ») — formulation quasi verbatim | — | Élevée | La citation Intego reprend presque mot pour mot la doc Apple : « your Apple Account password or device passcode is required before anyone can turn off Find My, erase your Mac, or reactivate ». Limite à noter : Activation Lock = Mac Apple silicon ou puce T2 uniquement (précision Apple, non explicitée par Intego). |
| **S20-07** — Activer Find My Mac via Réglages > [Votre nom] > Afficher plus d'apps > Localiser mon Mac ; suivi web ou via autres appareils Apple | Corroboré (externe) | O10 (S20-07) — seul sur le CHEMIN UI précis (O1 décrit Find My mais pas ce chemin exact dans le corpus) | Apple Support (102481), guides Find My Mac (icloud.com/find pour le suivi) | — | Probable | Le suivi via iCloud web / autres appareils est universellement documenté. Le libellé exact du chemin (« Show More Apps ») dépend de la version macOS ; plausible et cohérent. Origine unique dans le corpus pour le chemin, d'où « corroboré externe ». |
| **S20-08** — Mot de passe firmware réservé aux Mac Intel ; Apple Silicon (M1/M2/M3) n'a pas cette fonction, FileVault suffit | Confirmé | O10 (S20-08) + O2 ERNW (S04-40, firmware password sur Intel) | Apple Support (102384 « Set a firmware password » + guide sécurité sec28382c9ca : Intel-only ; « turn on FileVault » = équivalent sur Apple silicon) | — | Élevée | T31 : concordance réelle O2 + O10. Apple confirme directement : pas de firmware password sur Apple silicon, FileVault fournit la protection équivalente. Réserve de fraîcheur : recommandation valide aussi pour M4/M5 (même logique). |
| **S20-09** — Le mot de passe firmware doit être consigné hors du Mac ; n'est pas sauvegardé automatiquement dans iCloud Keychain | Corroboré (externe) | O10 (S20-09) — seul dans le corpus | macReports, Apple Support (clé de récupération à conserver soi-même) | Nuance temporelle (pas un conflit) : Six Colors / Apple — depuis macOS Tahoe (2025) la clé de récupération **FileVault** est stockée dans iCloud Keychain E2EE | Probable | L'affirmation porte sur le mot de passe FIRMWARE (objet Intel-only), distinct de la clé de récupération FileVault. Pour le firmware password, le conseil « consigner hors Mac » reste valide (jamais escrowé en iCloud Keychain). Le changement Tahoe 2025 concerne la clé FileVault, pas le firmware password — ne contredit donc pas S20-09 mais date partiellement l'esprit de l'article (juillet 2024). |
| **S20-10** — Si le Mac est localisé dans un lieu privé : signaler à la police plutôt qu'intervenir | Corroboré (externe) | O10 (S20-10) — seul dans le corpus (conseil comportemental, hors champ technique des autres sources) | Apple Support (102481), HowToGeek, AppleInsider, T&E Repair — tous : « ne pas confronter, contacter la police » | — | Élevée | Conseil de sécurité personnelle largement partagé. Origine unique dans le corpus mais corroboration externe forte et convergente. |
| **S20-11** — Stolen Device Protection n'existe pas (encore) sur Mac : iPhone plus portable/ubiquitaire, mdp Mac plus longs/complexes (shoulder surfing moins viable), Mac plus souvent en lieu privé/stationnaire | Corroboré (externe) | O10 (S20-11) — seul (raisonnement éditorial propre à Intego) | MacRumors (iOS 26.4, fév. 2026 : SDP activé par défaut mais TOUJOURS iPhone-only), Apple Support (120340 : SDP = iPhone uniquement). Pas de portage Mac à juin 2026 | — | Probable | Le FAIT « SDP absent du Mac » est confirmé externe et toujours vrai en juin 2026. Les JUSTIFICATIONS (shoulder surfing, lieux stationnaires) sont l'analyse propre d'Intego, plausibles mais non attribuables à Apple — d'où confiance « Probable » plutôt qu'Élevée. Référence M1/M2/M3 datée (M4/M5 sortis depuis) mais sans impact sur la conclusion. |

---

## Synthèse de fiabilité de la source (après recoupement)

**Fiabilité confirmée : B (maintenue), tendance haute.** Sur 11 affirmations :

- **7 Confirmé** (S20-01, -02, -03, -04, -05, -06, -08) : recoupées par au moins une AUTRE origine du corpus (le plus souvent O1 Apple, et pour S20-08 par O2 ERNW = vraie concordance tierce), et corroborées en externe.
- **4 Corroboré (externe)** (S20-07, -09, -10, -11) : origine unique dans le corpus, mais corroboration externe indépendante systématiquement trouvée.
- **0 Orphelin, 0 Contredit, 0 Imprécis.**

**Points forts :**
- Contenu strictement aligné sur la documentation Apple ; plusieurs citations (notamment Activation Lock, S20-06) sont quasi verbatim de support.apple.com — gage d'exactitude mais aussi indice que l'origine technique réelle reste Apple (O1). Intego apporte une **lecture indépendante et une hiérarchisation**, pas des faits techniques inédits.
- Aucune sur-promotion commerciale : l'article ne pousse aucun produit Intego, ne recommande que des fonctions natives gratuites. Le biais commercial perçu (éditeur de sécurité macOS) ne se matérialise pas sur ce contenu.
- Le conseil comportemental « police plutôt que confrontation » (S20-10) est le plus distinctif et il est solidement corroboré.

**Réserves :**
- **Datation (juillet 2024)** : deux points ont évolué. (1) macOS Tahoe (2025) stocke désormais la clé de récupération FileVault dans iCloud Keychain — n'invalide pas S20-09 (qui vise le firmware password) mais date l'environnement décrit. (2) iOS 26.4 (fév. 2026) a généralisé Stolen Device Protection sur iPhone mais TOUJOURS pas sur Mac : la conclusion de S20-11 tient en juin 2026.
- **M1/M2/M3** cité comme univers Apple silicon : M4/M5 existent depuis, mais la logique (pas de firmware password, FileVault suffit) reste valable.
- Les **justifications** de l'absence de SDP sur Mac (S20-11) relèvent de l'analyse d'Intego, non d'une déclaration Apple : à présenter comme hypothèse, pas comme fait.

**Conclusion :** source secondaire fiable, exacte et prudente, à valeur surtout pédagogique/vulgarisatrice. Elle constitue une bonne ORIGINE TIERCE indépendante venant appuyer les faits Apple (notamment FileVault, Find My/Activation Lock, firmware password Intel-only), sans introduire d'erreur factuelle détectée. Vérifier la fraîcheur sur les deux points datés ci-dessus avant réutilisation en 2026.
