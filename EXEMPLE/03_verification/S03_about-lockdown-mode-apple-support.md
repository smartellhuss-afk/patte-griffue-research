# Vérification S03 — About Lockdown Mode (Apple Support)

- **Source** : S03 — https://support.apple.com/en-us/105120
- **Origine primaire** : O1 — Apple Inc. (documentation officielle constructeur, support.apple.com)
- **Fiabilité héritée** : A
- **Date de vérification** : 2026-06-19
- **Méthode** : confrontation au registre commun `02b_registre.md` (comptage des ORIGINES indépendantes, pas des URL) + recherches web ciblées pour corroboration externe des affirmations à origine unique.

> ⚠️ POINT CAPITAL (rappel du registre) : Apple Inc. (O1) est l'origine de 11 des 20 sources du corpus.
> Le thème Lockdown Mode (T17) est porté par **S01 + S03 + S16 = 3 URL Apple = 1 SEULE origine** (syndication interne Apple).
> La seule confirmation **tierce indépendante** dans le corpus est **O2 (ERNW, S04-41)**, et elle ne porte que sur
> le PRINCIPE GÉNÉRAL (« activer le Lockdown Mode, optionnel, pour profils à haut risque, au prix de fonctionnalités »).
> Les détails comportementaux précis (pièces jointes, FaceTime 30 j, accessoires, MDM, exclusions Safari) ne sont
> PAS recoupés à l'intérieur du corpus → recherche de corroboration externe systématique.

---

## Tableau de vérification

| Affirmation | Statut | Origines concordantes (corpus) | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| **S03-01** — Lockdown Mode = protection extrême, optionnelle, pour les très rares individus susceptibles d'être personnellement ciblés par les menaces numériques les plus sophistiquées. | **Confirmé** | O1 (Apple : S01-34, S16-01) ; O2 (ERNW : S04-41) | MacRumors ; iDownloadBlog ; Setapp | — | Élevée | Définition/cadrage « cible à haut risque ». Concordance réelle O1 + O2 (2 origines), nombreuses reprises externes. Définition emblématique et stable. |
| **S03-02** — Lockdown Mode aide à protéger contre des cyberattaques extrêmement rares et hautement sophistiquées. | **Confirmé** | O1 (Apple : S01-34, S16-01) ; O2 (ERNW : S04-41, principe) | MacRumors ; iDownloadBlog | — | Élevée | Reformulation marketing de S03-01 ; même fond. Corroboré par O2 et tiers. |
| **S03-03** — Disponible sur macOS Ventura+ (ainsi qu'iOS 16+, iPadOS 16+, watchOS 10+). | **Confirmé** | O1 (Apple : S01-34, S16-02) | Setapp (« macOS Ventura or later ») ; recherche web (iOS 16+/iPadOS 16+/watchOS 10+/macOS Ventura+) | — | Élevée | Au sein du corpus = origine unique Apple (syndication S01/S16), mais corroboré par sources externes indépendantes. La précision watchOS 10 (et non watchOS 9) est cohérente : Lockdown Mode est arrivé sur Apple Watch avec watchOS 10. |
| **S03-04** — Activation sur Mac : Réglages Système (menu Pomme) > Confidentialité et sécurité > Mode Isolement > Activer > mot de passe > « Activer et redémarrer ». | **Corroboré (externe)** | O1 (Apple : S03-04 seul ; pas de S01/S16 équivalent au pas-à-pas) | iDownloadBlog ; MacRumors ; Setapp (chemin Réglages Système identique) | — | Élevée | Procédure pas-à-pas propre à S03 dans le corpus (origine unique Apple). Plusieurs tutoriels tiers indépendants décrivent exactement le même chemin et l'étape « redémarrer ». |
| **S03-05** — La plupart des types de pièces jointes des messages sont bloqués, sauf certaines images, vidéos et fichiers audio. | **Corroboré (externe)** | O1 (Apple : S03-05 seul ; pas dans S01/S16) | MacRumors (« most message attachment types other than images are blocked ») ; recherche web | — | Élevée | Origine unique Apple dans le corpus. MacRumors corrobore (formulation « other than images » légèrement plus restrictive que « images, vidéos, audio » d'Apple — différence mineure de paraphrase, non contradictoire). |
| **S03-06** — Certaines technologies web complexes sont bloquées, ce qui peut ralentir/casser le rendu de certains sites. | **Confirmé** | O1 (Apple : S01-35 « WebKit/Safari » ↔ S03-06) | MacRumors (JIT JavaScript désactivé) ; iDownloadBlog ; recherche web | — | Élevée | Recoupé en interne (S01-35 cite WebKit/Safari) et confirmé en externe avec le détail technique du JIT JavaScript désactivé. |
| **S03-07** — FaceTime entrants bloqués sauf appel à ce contact dans les **30 derniers jours** ; SharePlay et Live Photos indisponibles. | **Corroboré (externe)** | O1 (Apple : S03-07 seul) | iDownloadBlog (SharePlay + FaceTime Live Photos bloqués ; FaceTime entrants d'« inconnus » bloqués) ; MacRumors ; recherche web | — (paraphrase) | Probable | Le COMPORTEMENT (FaceTime entrants d'inconnus bloqués, SharePlay/Live Photos off) est corroboré par plusieurs tiers. En revanche, le **chiffre exact « 30 jours »** reste une précision Apple : les tiers paraphrasent « personnes non préalablement appelées » sans citer les 30 jours. Détail chiffré = origine Apple uniquement, mais cohérent et non contredit. |
| **S03-08** — Invitations entrantes pour services Apple bloquées sauf si on a préalablement invité la personne. | **Corroboré (externe)** | O1 (Apple : S03-08 seul) | MacRumors (« incoming invitations for other Apple services from people you have not previously invited are also blocked ») | — | Élevée | Corroboration externe quasi mot pour mot (MacRumors). |
| **S03-09** — Pour connecter un Mac portable Apple silicon à un accessoire, le Mac doit être déverrouillé + approbation explicite. | **Corroboré (externe)** | O1 (Apple : S03-09 seul) | Recherche web (« your Mac needs to be unlocked and you need to provide explicit approval ») ; MacRumors (connexions filaires bloquées quand l'appareil est verrouillé) | — | Élevée | Origine unique Apple dans le corpus, mais corroboré en externe. MacRumors généralise au-delà du seul Apple silicon (« when a device is locked, wired connections are blocked ») — cohérent. |
| **S03-10** — Profils de configuration non installables ; pas d'inscription MDM / supervision en Mode Isolement. | **Corroboré (externe)** | O1 (Apple : S03-10 seul) | MacRumors (« configuration profiles cannot be installed, the device cannot enroll into MDM while Lockdown Mode is turned on ») ; recherche web (profils MDM préexistants conservés) | — | Élevée | Corroboration externe forte et littérale. Nuance externe utile : un profil MDM **antérieur** au Lockdown Mode reste en place (Apple ne le contredit pas). |
| **S03-11** — Exclusion de sites de confiance dans Safari en décochant « Enable Lockdown Mode » dans les réglages du site. | **Corroboré (externe)** | O1 (Apple : S03-11 seul) | iDownloadBlog (« Uncheck Enable Lockdown Mode » dans les réglages Safari du site sur Mac) ; MacRumors (exclure un site de confiance réactive le JIT) | — | Élevée | Mécanisme « Enable Lockdown Mode » par site corroboré par tutoriel tiers indépendant (case à décocher, exactement décrite). |

---

## Synthèse — fiabilité globale de la source après recoupement

**Nature de la source.** S03 est une page de documentation **officielle Apple** (support.apple.com), donc **source primaire faisant autorité** sur le fonctionnement d'une fonctionnalité Apple. Fiabilité héritée A justifiée pour ce type de contenu descriptif et factuel : Apple est la référence sur sa propre fonction. Aucun signe de syndication tierce ni d'auteur externe — contenu original Apple.

**Position dans le recoupement.** Le point méthodologique majeur, confirmé par le registre : **S03 ne constitue PAS une origine indépendante** des autres pages Apple (S01, S16). Toute concordance « interne Apple » est de la **syndication** et ne compte que pour **une** confirmation. À l'intérieur du corpus, la seule confirmation réellement tierce est **O2 (ERNW, S04-41)**, mais elle se limite au **principe général** (activer le Lockdown Mode pour profils à haut risque). Aucune des affirmations comportementales détaillées (S03-04 à S03-11) n'est recoupée par une autre origine du corpus.

**Résultat après recherche externe.** La recherche web ciblée a permis de **corroborer en externe la quasi-totalité** des affirmations à origine unique :
- **2 affirmations Confirmé** par concordance corpus (O1+O2) : S03-01, S03-02 (+ S03-06 recoupée en interne via S01-35 et confirmée en externe).
- **8 affirmations Corroboré (externe)** : S03-04, S03-05, S03-07, S03-08, S03-09, S03-10, S03-11 (et S03-03 corroboré externe sur les versions). Sources externes indépendantes et concordantes : **MacRumors**, **iDownloadBlog**, **Setapp** — tutoriels et articles techniques décrivant les mêmes comportements, souvent en termes quasi identiques.
- **0 affirmation Orpheline**, **0 affirmation Contredite**.

**Réserves / points de vigilance.**
1. **Précision chiffrée « 30 jours » (S03-07)** : seul Apple cite ce seuil exact ; les tiers paraphrasent « personnes non préalablement appelées » sans le chiffre. La précision numérique reste donc **auto-déclarative Apple** (non recoupée mot pour mot), bien que le comportement soit confirmé → confiance **Probable** sur le chiffre, **Élevée** sur le comportement.
2. **Biais commercial inhérent** au constructeur (présentation favorable de ses protections), sans incidence sur la véracité technique de cette page descriptive.
3. **Pertinence grand public** : la page précise elle-même que cette fonction **ne vise PAS l'utilisateur moyen** mais des cibles à haut risque (spyware mercenaire). Élément de cadrage essentiel pour un article « bonnes pratiques grand public » : à présenter comme mesure de niche, pas comme recommandation par défaut.

**Verdict global.** Source **hautement fiable** pour décrire le Lockdown Mode (autorité primaire Apple), **largement corroborée en externe** affirmation par affirmation. La principale faiblesse n'est pas la véracité mais **l'absence de réelle indépendance** dans le corpus (syndication Apple) : toute conclusion ne doit pas confondre « répété sur 3 pages Apple » avec « recoupé par 3 sources ». Avec la corroboration externe apportée ici, le contenu de S03 peut être considéré comme **fiable et vérifié**, sous réserve du seul chiffre « 30 jours » qui demeure une précision Apple non recoupée littéralement.

**Fiabilité globale : ÉLEVÉE** (origine primaire faisant autorité + corroboration externe étendue ; unique réserve mineure sur un détail chiffré).
