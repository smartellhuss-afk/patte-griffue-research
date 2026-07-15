# Vérification — Source S14 : Activation Lock for Mac (Apple Support)

- **URL** : https://support.apple.com/en-us/102541
- **Origine** : O1 — Apple Inc. (constructeur / éditeur de macOS). Document de support officiel, origine primaire.
- **Fiabilité héritée** : A
- **Thème de recoupement principal** : T20 (Activation Lock / Find My / effacement à distance)
- **Date de vérification** : 2026-06-19

> ⚠️ POINT MÉTHODOLOGIQUE CAPITAL : S14 appartient à **O1 (Apple)**, qui est l'origine de 11 des 20
> sources du corpus. Toute « concordance » avec une autre source Apple (S01, S15, etc.) est de la
> **SYNDICATION INTERNE** et compte pour **UNE seule** confirmation. La seule origine du corpus
> réellement indépendante d'Apple sur ce thème est **O10 (Intego, S20)**.

---

## Tableau de vérification

| Affirmation | Statut | Origines concordantes (corpus) | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| **S14-01** — Activation Lock est conçu pour empêcher d'autres personnes d'utiliser un Mac perdu ou volé. | Confirmé | O1 (Apple, S14) + O10 (Intego, S20-06) | idownloadblog, howtogeek | — | Élevée | 2 origines indépendantes (Apple + Intego). Intego (S20-06) : Find My active Activation Lock et dissuade la revente. Concordance réelle. |
| **S14-02** — Activation Lock aide à garder le Mac sécurisé même perdu/volé et améliore les chances de le récupérer. | Confirmé | O1 (Apple, S14) + O10 (Intego, S20-05/06) | howtogeek | — | Élevée | Intego (S20-05) : Find My retrouve/efface à distance. Concept récupération/dissuasion concordant sur 2 origines. |
| **S14-03** — Le mot de passe du compte Apple ou le code de l'appareil est requis avant de désactiver Find My, effacer ou réactiver le Mac. | Corroboré (externe) | O1 (Apple, S14) — corpus = orphelin Apple | idownloadblog, makeuseof, JumpCloud | — | Élevée | Détail procédural Apple seul dans le corpus. Confirmé textuellement par sources tierces indépendantes décrivant le même comportement. |
| **S14-04** — Même après effacement à distance, Activation Lock continue de dissuader la réactivation sans autorisation. | Confirmé | O1 (Apple, S14) + O10 (Intego, S20-06) | howtogeek (process de removal confirme le verrou persistant) | — | Probable | Le principe « le verrou survit à l'effacement / dissuade la revente » est appuyé par Intego (S20-06). Formulation « deter » = ton marketing mais factuellement exact. |
| **S14-05** — Activation Lock s'active automatiquement avec Find My et reste actif tant que Find My l'est. | Confirmé | O1 (Apple, S14 + syndication S01-39) + O10 (Intego, S20-06/07) | idownloadblog, makeuseof | — | Élevée | Intego (S20-06/07) confirme le lien Find My → Activation Lock et le chemin d'activation. 2 origines indépendantes. |
| **S14-06** — Chemin d'activation de Find My Mac (Réglages Système > nom > iCloud > See All > Find My Mac > on). | Corroboré (externe) | O1 (Apple, S14) ; O10 (Intego, S20-07) appuie l'existence d'un chemin d'activation | idownloadblog, makeuseof | — | Probable | Le chemin EXACT pas à pas est propre à Apple ; Intego confirme qu'on active Find My via les réglages mais ne détaille pas la même séquence d'écrans. Sources tierces décrivent un chemin équivalent. |
| **S14-07** — Pour désactiver Activation Lock, désactiver Find My Mac via le même chemin (bouton sur off). | Corroboré (externe) | O1 (Apple, S14) — corpus = orphelin Apple | howtogeek, makeuseof, iBoysoft | — | Élevée | Méthode standard décrite à l'identique par sources tierces. |
| **S14-08** — Désactivation à distance : iCloud.com/find > connexion > sélectionner le Mac > Remove. | Corroboré (externe) | O1 (Apple, S14) — corpus = orphelin Apple | howtogeek, iBoysoft, SimplyMac | — | Élevée | Procédure largement documentée par des tiers. Note : libellé du bouton « Remove » / « Remove from Account » selon versions iCloud. |
| **S14-09** — Prérequis Apple silicon : macOS Catalina 10.15+ avec sécurité « Full Security ». | Corroboré (externe) | O1 (Apple, S14) — corpus = orphelin Apple sur le détail | idownloadblog, makeuseof | — | Élevée | Détail technique repris verbatim par idownloadblog (« macOS Catalina 10.15 or later, security policy set to Full Security — default »). |
| **S14-10** — Prérequis T2 : macOS Catalina 10.15+, Secure Boot + interdiction de démarrage externe/amovible. | Corroboré (externe) | O1 (Apple, S14) — corpus = orphelin Apple | idownloadblog | — | Élevée | idownloadblog confirme la condition T2 (Secure Boot + « Disallow booting from external or removable media », réglages par défaut). |
| **S14-11** — 2FA pour le compte Apple requise pour Activation Lock (deux types de Mac). | Confirmé | O1 (Apple, S14 ; syndication massive 2FA = S09/S06/S07/S08) — corpus interne 1 origine, MAIS valeur 2FA recoupée hors corpus | idownloadblog, makeuseof | — | Élevée | Le prérequis 2FA est repris par les tiers. Note : dans le corpus la 2FA est une syndication Apple à 5 URL (T24) = 1 confirmation interne ; l'exigence pour Activation Lock est corroborée à l'externe. |
| **S14-12** — Pour réactiver un Mac verrouillé : e-mail, numéro de téléphone ET mot de passe du compte Apple. | Imprécis | O1 (Apple, S14) — corpus = orphelin Apple | support.apple.com (multi-locales), recherche web | Formulation : sources externes disent « e-mail **OU** téléphone **ET** mot de passe » | Probable | Fait réel mais **imprécision d'extraction** : la conjonction correcte est « (e-mail OU téléphone) ET mot de passe », pas les trois cumulés. À corriger en synthèse. |
| **S14-13** — Avec preuve d'achat, on peut ouvrir une « Activation Lock support request ». | Corroboré (externe) | O1 (Apple, S14) — corpus = orphelin Apple | howtogeek, SimplyMac, support.apple.com/108934 | — | Élevée | Mécanisme documenté par des tiers ; la preuve d'achat doit inclure le numéro de série et l'appareil ne doit pas être managé/en Lost Mode (précision externe). |

---

## Synthèse de la fiabilité de la source après recoupement

**S14 est une source primaire fiable (note A confirmée).** Il s'agit d'une page officielle Apple sur le
domaine support.apple.com, sans byline (caractéristique de la base de connaissances Apple), au contenu
factuel et procédural vérifiable. Après recoupement :

1. **Aucune contradiction substantielle détectée.** Tous les énoncés se vérifient soit dans le corpus
   (via O10/Intego), soit auprès de sources tierces externes. Le seul écart est une **imprécision de
   formulation** sur S14-12 (« e-mail, téléphone ET mot de passe » au lieu de « e-mail OU téléphone ET
   mot de passe ») — erreur d'extraction, non une erreur d'Apple.

2. **Niveau de recoupement interne au corpus :** seulement 4 énoncés (S14-01, -02, -04, -05) atteignent
   une concordance à 2 origines réellement indépendantes (Apple + Intego/O10), sur le **principe** Find My
   → Activation Lock → dissuasion vol/revente. Les 9 énoncés restants sont des **détails techniques et
   procéduraux propres à Apple** (orphelins dans le corpus, puisque tout le reste du thème T20 vient
   aussi d'O1). C'est attendu : seul le constructeur documente ses propres chemins de réglages et
   prérequis matériels.

3. **La corroboration externe est solide et convergente.** Plusieurs sources tierces indépendantes
   (idownloadblog, howtogeek, makeuseof, JumpCloud, iBoysoft, SimplyMac) reprennent à l'identique les
   prérequis (Catalina 10.15+, Full Security / Secure Boot, 2FA), les procédures de désactivation
   (Réglages Système, iCloud.com/find > Remove) et le recours à l'Activation Lock support request avec
   preuve d'achat. Aucune ne contredit S14.

4. **Biais résiduel** (déjà noté à l'extraction) : ton favorable au produit (« deter », « improve your
   chances of recovering it »), absence de mention des limites ou contournements. Cela n'affecte pas
   l'exactitude factuelle des énoncés, mais l'absence de contre-mesures/limites doit être gardée à
   l'esprit en synthèse (auto-déclaratif constructeur).

**Verdict global :** source HAUTEMENT FIABLE pour les faits techniques et procéduraux d'Activation Lock,
avec corroboration externe robuste. Une seule imprécision mineure d'extraction à corriger (S14-12).
Réserve méthodologique standard : 9/13 des énoncés reposent in fine sur la seule parole d'Apple au sein
du corpus (origine unique O1), mais sont confirmés hors corpus.

### Bilan des statuts (13 énoncés)
- **Confirmé** (≥2 origines corpus, dont O10/A) : 5 → S14-01, S14-02, S14-04, S14-05, S14-11
- **Corroboré (externe)** (1 origine corpus + ≥1 source externe) : 7 → S14-03, S14-06, S14-07, S14-08, S14-09, S14-10, S14-13
- **Imprécis** : 1 → S14-12 (formulation de conjonction erronée à l'extraction)
- **Orphelin** (aucune corroboration) : 0
- **Contredit** : 0
