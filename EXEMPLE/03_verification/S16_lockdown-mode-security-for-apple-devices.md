# Vérification S16 — Lockdown Mode security for Apple devices

- **Source** : S16 — https://support.apple.com/en-lamr/guide/security/sec2437264f0/web
- **Origine** : O1 — Apple Inc. (constructeur/éditeur macOS). Contenu primaire, produit directement par le fabricant, sans syndication tierce.
- **Fiabilité héritée** : A
- **Thème registre rattaché** : T17 — Lockdown Mode / Mode Isolement
- **Date de vérification** : 2026-06-19

> **Contexte de recoupement (capital).** Selon le registre commun (02b), S16 fait partie d'une
> **syndication interne Apple massive** : **S01 + S03 + S16 = 3 URL Apple** décrivant le MÊME Lockdown Mode
> → cela compte pour **UNE seule confirmation O1 (Apple)**, pas trois. La seule origine réellement
> indépendante dans le corpus sur ce thème est **O2 (ERNW, S04-41)**, qui confirme le *principe* du
> Lockdown Mode (option de durcissement extrême pour profils à haut risque, au prix de fonctionnalités),
> mais **sans reprendre les détails de version ni la liste précise des domaines impactés**.
> Conséquence : les énoncés « principe/cible/compromis » sont **Confirmés (O1+O2)** ; les énoncés
> portant des **détails factuels précis** (numéros de version, liste exhaustive de domaines) restent
> **mono-origine corpus (Apple seul)** et ont donc été soumis à corroboration externe.

## Tableau de vérification

| Affirmation | Statut | Origines concordantes | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| **S16-01** — Le Lockdown Mode est une protection optionnelle extrême destinée au très petit nombre de personnes susceptibles d'être personnellement ciblées par les menaces numériques les plus sophistiquées (spyware mercenaire ciblé). | **Confirmé** | O1 (Apple : S16-01 ↔ S01-34 ↔ S03-01/02, syndication interne = 1 conf.) + **O2 (ERNW, S04-41)** = **2 origines corpus** | Bitdefender (« extreme, optional protection… should be used only if you believe you may be targeted by a highly sophisticated cyberattack… state-sponsored mercenary spyware ») ; TechCrunch (2022) ; notebookcheck | — | Élevée | Cœur du thème T17. Concordance corpus réelle (Apple décrit, ERNW recommande comme option haut-risque) + multiples confirmations externes. Le cadrage « very few individuals » est exactement repris par les tiers. |
| **S16-02** — Disponible sur macOS 13 (et iOS 16, iPadOS 16, watchOS 10) ou ultérieurs → utilisable sur MacBook récent. | **Confirmé** (détail version corroboré en externe) | O1 (Apple : S16-02 ↔ S01-34 ↔ S03-03 = 1 conf. Apple). O2 confirme le principe mais **pas** les versions. | Bitdefender (« iOS 16, iPadOS 16.1, macOS 13, or later ») ; Intego Mac Security Blog ; Jamf ; Apple Personal Safety Guide | Nuance mineure : certains tiers situent l'origine iPad à « iPadOS 16.1 » (et non 16.0). Non contradictoire au sens strict (≥ 16). | Élevée | Le numéro de version macOS 13 (Ventura) est un fait Apple, mais largement repris et stable dans l'écosystème. watchOS 10 = ajout du support Apple Watch, confirmé externe. |
| **S16-03** — Protections supplémentaires à partir de macOS 14 (et iOS 17, iPadOS 17, MAJ watchOS 10.1 ou ultérieures) ; rester à jour augmente le niveau de protection. | **Corroboré (externe)** | O1 (Apple) **uniquement** dans le corpus (mono-origine ; O2 ne mentionne pas ce point). | Jamf blog (« iOS 17, iPadOS 17 and macOS Sonoma security… Lockdown Mode ») ; Intego (« New Security and Privacy Features in macOS Sonoma, iOS 17, iPadOS 17 ») ; MakeUseOf ; Moonlock ; Macworld | — | Probable | Citation Apple reproduite mot pour mot et confirmée par tiers indépendants (Jamf, Intego). Détail de version précis = auto-déclaratif Apple à l'origine, mais corroboré hors écosystème Apple. |
| **S16-04** — Le Lockdown Mode procède à des compromis : sécurité accrue au détriment de la fonctionnalité, des performances, ou des deux. | **Confirmé** | O1 (Apple : S16-04 ↔ S01-35) + **O2 (ERNW, S04-41 : « au prix de fonctionnalités »)** = **2 origines corpus** | Andrea Fortuna (analyse forensic) ; notebookcheck (« brutal costs ») ; 9to5Mac ; Hacker News ; Bitdefender | — | Élevée | Compromis fonctionnalité/perf largement documenté en externe (jusqu'à ~95 % de perte de perf web sans JIT selon benchmarks tiers). Concordance corpus O1+O2. |
| **S16-05** — Une fois activé, l'appareil ne fonctionne pas comme d'habitude : certaines apps, sites et fonctions sont strictement limités pour réduire la surface d'attaque ; certaines expériences peuvent être totalement indisponibles. | **Confirmé** | O1 (Apple : S16-05 ↔ S01-35/S03-05..11) + **O2 (ERNW, S04-41, principe de réduction de surface)** = **2 origines corpus** | 9to5Mac (restrictions web) ; Andrea Fortuna ; Bitdefender ; MacRumors | — | Élevée | Notion de « réduction de surface d'attaque » + limitations d'apps/fonctions confirmée par multiples tiers. Concordance corpus + externe solide. |
| **S16-06** — Domaines système impactés : Background services, Connectivity, Device management (MDM), FaceTime, Game Center, Mail, Messages, Photos, Safari, System Settings, WebKit. | **Corroboré (externe)** | O1 (Apple) **uniquement** pour la **liste exhaustive** (S16-06 ↔ S01-35 = liste quasi identique, syndication interne). O2 confirme la perte de fonctions mais **pas la liste précise**. | Recherche web : liste exacte reproduite (« Background services, Connectivity, Device management, FaceTime, GameCenter, Mail, Messages, Photos, Safari, System Settings, WebKit ») ; Andrea Fortuna ; 9to5Mac (Safari/WebKit) ; Bitdefender (FaceTime/Messages/web) | — | Probable | La liste détaillée des 11 domaines est un contenu Apple (mono-origine corpus). Corroborée en externe, mais la plupart des reprises externes citant la liste *complète* dérivent de la page Apple elle-même. Les domaines majeurs (FaceTime, Mail, Messages, Safari, WebKit) sont confirmés indépendamment. |

## Synthèse — fiabilité globale de la source après recoupement

**Source S16 = page canonique Apple (Platform Security Guide, variante régionale en-lamr), origine O1.**
Contenu primaire, factuel et faisant autorité sur le fonctionnement d'une fonction native macOS. Aucun signe
de syndication tierce ; en revanche, **forte syndication INTERNE Apple** (S01/S03/S16 décrivent le même
Lockdown Mode → 1 seule confirmation O1). C'est le piège méthodologique central du dossier rappelé par le registre.

**Bilan des 6 affirmations :**
- **4 Confirmées** (S16-01, S16-02, S16-04, S16-05) : reposent sur le *principe* du Lockdown Mode, où l'origine
  tierce indépendante **O2 (ERNW, S04-41)** concorde réellement avec Apple, et où la corroboration externe
  (Bitdefender, 9to5Mac, Intego, Jamf, notebookcheck, Andrea Fortuna) est abondante.
- **2 Corroborées (externe)** (S16-03, S16-06) : détails factuels précis (numéros de version macOS 14+ et
  liste exhaustive des 11 domaines) qui sont **mono-origine corpus (Apple seul)** — ERNW ne descend pas à ce
  niveau de détail. La recherche web fournit une corroboration externe indépendante (Jamf, Intego, MakeUseOf,
  Moonlock pour les versions ; presse spécialisée pour les domaines), mais une part des reprises externes de la
  *liste complète* dérive de la page Apple elle-même.

**Aucune contradiction** détectée, interne ou externe. Seules nuances mineures : l'origine iPad parfois citée
« iPadOS 16.1 » (vs « iPadOS 16 ») et la formulation des protections additionnelles ; non contradictoires.

**Verdict :** source **hautement fiable pour décrire la fonction native qu'elle documente** (A justifié).
Limite à pondérer : il s'agit d'un discours **auto-déclaratif du constructeur**, sans mention de limites ou de
vulnérabilités résiduelles, et le cadrage « very few individuals » tend à sous-estimer la pertinence pour un
utilisateur lambda. Pour l'usage du dossier (protéger sa machine en mobilité), les faits restent valides et
recoupés ; aucun ne doit être présenté comme une concordance « multi-pages Apple » — c'est une seule voix (Apple),
confirmée de l'extérieur par ERNW (principe) et par la presse/éditeurs tiers (détails).

**Confiance globale de la source : Élevée** (sur le périmètre descriptif des fonctions Apple), avec la réserve
d'auto-déclaration constructeur sur les détails non vérifiables indépendamment au-delà de la reprise de la doc Apple.
