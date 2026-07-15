# 🧭 Blueprint — Orchestration d'IA pour la recherche sur internet

> **Document de référence conceptuel (source de vérité).**
> Le *prompt orchestrateur* (`02_prompt_orchestrateur.md`) et le *workflow exécutable* (`03_workflow.js`) en dérivent.
> **En cas de divergence entre les trois documents, celui-ci fait foi.**

| | |
|---|---|
| **Version** | 4.0 — première version publique |
| **Date** | 2026-07-07 |
| **Conception** | White Cat |
| **Formalisation** | Claude |

> **Version publique (4.0).** Cette spécification de référence est rendue **autonome** pour sa
> publication. Elle capitalise les garde-fous accumulés au fil du projet : **périmètre d'exploration**
> (jamais d'URL devinée, contenu public uniquement, aucun contournement), **extraction limitée au bloc
> principal**, **formats stricts** (citation + justification obligatoires), **IDs d'origine `O1..On`** +
> **comptage d'origines correct**, **configuration externe `config.json`**, **`review-plan` sûr par
> défaut** (`approved:false`), **carnet structuré**, **exemple complet** et **protocole de tests**.
> Genèse & influences (projet Arbor) : [`GENESE-ET-INFLUENCES.md`](GENESE-ET-INFLUENCES.md) · historique : [`CHANGELOG.md`](CHANGELOG.md).

> **Portabilité (objectif de conception).** Toute la méthode est définie par des **prompts** et des
> **schémas JSON** : n'importe quel moteur capable (a) de lancer des sous-agents en parallèle,
> (b) de leur fournir 3 primitives — *chercher sur le web / récupérer une page / écrire un fichier*,
> (c) d'imposer une sortie JSON, peut l'exécuter. Le `03_workflow.js` n'est **qu'une** liaison
> (Claude Code) ; le `02_prompt_orchestrateur.md` est l'interface universelle.
>
> **Spécifique à Claude Code (à savoir).** Le `03_workflow.js` s'appuie sur des primitives **non
> standard** du runtime de workflow Claude Code — `agent`, `parallel`, `phase`, `log` — et sur les
> outils `WebSearch`, `WebFetch`, `Write`. Hors de cet environnement, utiliser le **prompt**
> (`02_…`), qui ne suppose que les 3 primitives portables ci-dessus. Voir l'en-tête « ENVIRONNEMENT
> REQUIS » du `.js`.

---

## 1. Objectif

Remplacer la recherche « one-shot » (l'IA cherche et répond directement) par une **orchestration multi-agents en cascade**, où un **agent principal (orchestrateur)** ne cherche pas lui-même mais **dirige** des sous-agents spécialisés.

Résultat attendu : une recherche **fiable, traçable et vérifiée** sur n'importe quel sujet, livrée sous forme d'un rapport `.md` détaillé adossé à un dossier complet de pièces justificatives.

**Les 4 bénéfices recherchés :**
1. **Couverture** — plusieurs angles explorés en parallèle, pas une requête unique.
2. **Fiabilité** — chaque information est rattachée à une source *et recoupée* entre plusieurs **origines indépendantes**.
3. **Traçabilité** — chaque étape laisse une trace `.md` auditable.
4. **Honnêteté** — les désaccords entre sources sont exposés, pas lissés.

**Au-delà d'une orchestration simple, la méthode apporte** : un **contrat** confirmable avant de
dépenser, un recoupement durci par l'**indépendance des origines**, un **tableau de bord** chiffré, une
**relance ciblée intelligente**, une **mémoire inter-runs**, et une **reprise automatique** sur incident.

---

## 2. Principes directeurs

1. **Séparation orchestrateur / exécutants.** L'orchestrateur planifie, répartit, agrège et décide. Il ne navigue jamais lui-même sur le web. Les sous-agents exécutent une tâche atomique et rendent un livrable normé.
2. **1 agent = 1 tâche atomique = 1 fichier.** Une facette, une URL, un fichier à vérifier. Jamais deux responsabilités dans le même agent.
3. **Immutabilité des sources.** Aucun agent ne modifie le fichier produit par un agent précédent. La Vague 3 **crée** de nouveaux fichiers, elle ne touche pas ceux de la Vague 2.
4. **Recoupement par origines indépendantes.** Une information n'est « validée » que si elle est confirmée par au moins une **autre origine primaire indépendante** (pas seulement une autre URL : trois médias qui reprennent la même dépêche = **une** origine). À défaut, on cherche une **corroboration externe** ; sinon l'information est signalée « orpheline ».
5. **Traçabilité totale.** Toute affirmation du rapport final remonte, de proche en proche, à une URL, une origine et une date de consultation.
6. **Garde-fous de coût.** Le fan-out est borné (quota par facette + cap dur global), piloté par un **profil de budget** nommé.
7. **Honnêteté épistémique.** En cas de doute, l'IA l'écrit. Une contradiction non résolue est un résultat valide, pas un échec.
8. **Contrat avant dépense.** Le périmètre (reformulation, facettes, thèmes couverts, budget) est figé dans un **contrat** ; en mode supervisé, il est confirmé avant le fan-out.
9. **Mémoire cumulative.** Les enseignements (sources connues, syndications, paywalls) persistent d'un run à l'autre dans un **carnet** partagé.
10. **Reprise sans perte.** L'état du run est consigné dans un **ledger** ; un relancement saute automatiquement les vagues déjà terminées.
11. **Périmètre d'exploration borné.** La recherche ne porte que sur du contenu **public et librement accessible**, abordé en posture « lecteur humain », pas « crawler ». On ne **devine** jamais d'URL, on n'**énumère**/ne *fuzze* aucun chemin, on n'accède pas à des pages non publiques (admin, espace interne), et on ne **contourne** ni authentification, ni paywall, ni captcha, ni limite de débit. Une source qui exige un login ou un paiement est marquée `INACCESSIBLE`. `robots.txt` est traité comme **indicatif** : on peut consulter une page publique connue, jamais s'en servir de carte de chemins cachés. **But : couvrir le sujet sans s'exposer à un risque juridique ni violer des CGU.**

---

## 3. Vue d'ensemble du pipeline

```
                          ┌─────────────────────────────┐
   Demande utilisateur ──▶│   AGENT PRINCIPAL            │◀── lit le CARNET (sources_connues.md)
                          │   (orchestrateur)           │◀── charge le LEDGER (_state.json) → auto-skip
                          └──────────────┬──────────────┘
                                         │ PHASE 0 — CADRAGE : reformule, décompose en 3 à 6 facettes,
                                         │ garantit qu'AUCUN thème explicite n'est sacrifié,
                                         │ écrit 00_plan.md + CONTRAT DE RECHERCHE
                                         ▼
                         ┌──── PORTE DE CONFIRMATION (mode review-plan) ────┐
                         │  Affiche le contrat → attend l'accord avant       │
                         │  de dépenser le budget de fan-out                 │
                         └──────────────────────┬───────────────────────────┘
                                                ▼
   ┌──────────────────────── PHASE 1 · VAGUE 1 — DÉCOUVERTE ────────────────────────┐
   │  1 agent « Cartographe » par facette  →  cherche, sélectionne les URL fiables    │
   │  (informé par le carnet)  ·  Sortie : 01_decouverte/<facette>.md                 │
   └──────────────────────────────────────┬──────────────────────────────────────────┘
                                           │ DÉDOUBLONNE + quota/facette + cap dur (profil)
                                           ▼
   ┌──────────────────────── PHASE 2 · VAGUE 2 — EXTRACTION ────────────────────────┐
   │  1 agent « Extracteur » par URL  →  faits atomiques cités + ORIGINE primaire     │
   │  Sortie : 02_extraction/Snn_<slug>.md                                            │
   └──────────────────────────────────────┬──────────────────────────────────────────┘
                                           │  ÉTAPE 2.5 — agrège les affirmations,
                                           │  REGROUPÉES PAR ORIGINE (marque la syndication)
                                           ▼
                              02b_registre.md  (Registre de faits commun)
                                           │
                                           ▼
   ┌──────────────────────── PHASE 3 · VAGUE 3 — VÉRIFICATION ──────────────────────┐
   │  1 agent « Vérificateur » par fichier  →  recoupe par ORIGINES INDÉPENDANTES ;    │
   │  pour une affirmation isolée, cherche une CORROBORATION EXTERNE indépendante      │
   │  →  NE MODIFIE PAS l'original ; CRÉE 03_verification/Snn_<slug>.md                 │
   └──────────────────────────────────────┬──────────────────────────────────────────┘
                                           │ l'orchestrateur calcule les MÉTRIQUES (③)
                                           ▼
                         ┌─────────── RELANCE CIBLÉE (max 1) ───────────┐
                         │  Si facette faible / contradiction / > 50 %   │
                         │  d'orphelins : UNE vague de rattrapage,        │
                         │  briefée par les INSIGHTS distillés (⑥)        │
                         └──────────────────────┬─────────────────────────┘
                                                ▼
   ┌──────────────────────────── SYNTHÈSE FINALE ───────────────────────────────────┐
   │  Lit TOUS les fichiers de Vague 3 + le registre                                   │
   │  →  04_rapport_final.md  (📊 Tableau de bord en tête + facettes + désaccords +     │
   │     confiance + biblio)  ·  puis met à jour le CARNET (apprentissages du run)      │
   └─────────────────────────────────────────────────────────────────────────────────┘

   (Le LEDGER _state.json est mis à jour après CHAQUE vague → reprise auto au relancement.)
```

---

## 4. Rôles des agents

| Rôle | Quand | Responsabilité | N'a pas le droit de… |
|---|---|---|---|
| **Orchestrateur** (agent principal) | Tout du long | Décompose, fige le contrat, répartit, dédoublonne, applique quotas/profil, construit le registre, calcule les métriques, décide de la relance, rédige la synthèse, gère carnet et ledger | Naviguer sur le web lui-même |
| **Cartographe** (Vague 1) | Phase 1 | Pour 1 facette : chercher, évaluer la fiabilité, sélectionner les URL (informé par le carnet) | Extraire le contenu détaillé (Vague 2) ; **deviner/forger une URL** ; sortir du **web public** |
| **Extracteur** (Vague 2) | Phase 2 | Pour 1 URL : lire **le bloc principal**, extraire les faits pertinents, **citer**, **identifier l'origine primaire** | Juger la véracité (Vague 3) ; chercher d'autres URL ; **contourner un paywall/login** ; lire **hors du bloc principal** |
| **Vérificateur** (Vague 3) | Phase 3 | Pour 1 fichier : recouper par **origines indépendantes**, chercher une corroboration externe, statuer | **Modifier le fichier d'origine** |
| **Agent de rattrapage** (relance) | Si lacunes | Combler les trous briefés par les insights (max 1 vague) | Dépasser une relance |
| **Rédacteur** (synthèse) | Fin | Agréger les vérifications en 1 rapport + tableau de bord | Introduire un fait absent des fichiers de Vague 3 |

> **Micro-agents d'infrastructure** (implémentation ouverte) : la **lecture/écriture du carnet**
> et la **lecture/écriture du ledger `_state.json`** peuvent être assurées par l'orchestrateur
> lui-même (version « prompt ») ou par de petits sous-agents dédiés (version « workflow », car le
> script orchestrateur n'a pas d'accès disque direct). L'**Archiviste** (registre) reste optionnel.

---

## 5. Les phases en détail (contrats entrée → sortie)

### Phase 0 — Cadrage & Contrat (orchestrateur)
- **Entrée** : la demande de l'utilisateur ; le **carnet** `sources_connues.md` s'il existe.
- **Action** :
  1. Reformuler la question de façon précise et délimitée.
  2. Décomposer le sujet en **3 à 6 facettes** orthogonales. **Garantie « aucun thème sacrifié »** :
     chaque thème explicitement cité dans la question doit être couvert par ≥ 1 facette ; s'il y a
     plus de thèmes que de facettes, **regrouper** plutôt qu'abandonner.
  3. Rédiger un **Contrat de recherche** : reformulation, **table « thème explicite → facette
     couvrante »**, profil de budget et budget estimé, critères de réussite (§11), hors-périmètre.
- **Sortie** : `00_plan.md` (voir §7) = question + facettes + **contrat** + **manifeste** vide.
- **Porte de confirmation** : voir §5bis (en mode supervisé, on s'arrête ici pour validation).

### Phase 1 — Découverte (Vague 1 · Cartographes, en parallèle)
- **Entrée** : 1 facette (+ notes pertinentes du carnet).
- **Action** : recherches web, **évaluer la fiabilité** (§9), retenir les URL pertinentes et fiables.
- **Sortie** : `01_decouverte/<facette-slug>.md` — par URL : titre, URL, type, **fiabilité A/B/C**,
  justification 1 ligne, date si connue.
- **Règle** : qualité > quantité. Une URL C n'est retenue que faute de mieux et marquée comme telle.
- **Garde-fou d'exploration** (principe 11, §8) : ne retenir que des URL **publiques issues d'une
  recherche** — **jamais** une URL devinée/forgée, jamais une page derrière login/paywall, jamais un
  chemin « interne » construit à la main.

### Inter-phase 1→2 — Consolidation (orchestrateur)
- Rassembler toutes les URL ; **dédoublonner** (même URL trouvée par 2 facettes ⇒ 1 seul extracteur).
- Appliquer le **quota par facette** et le **cap dur global** (valeurs = **profil de budget**, §10).
- Attribuer un **identifiant stable** `S01`, `S02`, … et mettre à jour le manifeste.

### Phase 2 — Extraction (Vague 2 · Extracteurs, en parallèle)
- **Entrée** : 1 URL (`Snn`).
- **Action** : récupérer le contenu, extraire **les faits pertinents atomiques** en **citant**
  (`Snn-01`, `Snn-02`…) **et identifier l'origine primaire** du contenu (qui l'a réellement produit :
  agence de presse, auteur de l'étude, constructeur, etc. — clé de l'indépendance ①).
- **Sortie** : `02_extraction/Snn_<slug>.md` (voir §7).
- **Bloc principal uniquement** : n'extraire que le **contenu éditorial central** de la page. **Ignorer**
  carrousels, encarts « à lire aussi / recommandés », publicités, commentaires, navigation et widgets
  latéraux — sources classiques de **faux positifs** sur les pages éditeur.
- **Citation obligatoire** : tout fait extrait porte une **citation/donnée d'appui verbatim** tirée du
  bloc principal. Un fait sans citation n'est **pas** retenu (anti-synthèse libre, §7 & §8).
- **Pas de contournement** : si l'accès exige login/paiement/captcha, statut `INACCESSIBLE` — ne jamais
  forcer l'accès (principe 11).
- **Gestion d'échec** : URL morte/payante/illisible ⇒ statut `INACCESSIBLE`, **rien d'inventé** ;
  l'orchestrateur peut la remplacer par une URL de secours de la même facette.

### Étape 2.5 — Registre de faits (orchestrateur ou Archiviste)
- **Entrée** : tous les fichiers `02_extraction/*.md`.
- **Action** : agréger **toutes les affirmations**, **regroupées par origine** et par **thème**
  (T01, T02…), afin de faire apparaître concordances, contradictions **et syndications** (plusieurs
  URL d'une même origine ⇒ signalées comme **non indépendantes**).
- **Sortie** : `02b_registre.md` (voir §7) — **document pivot** du recoupement.

### Phase 3 — Vérification (Vague 3 · Vérificateurs, en parallèle)
- **Entrée** : 1 fichier d'extraction `Snn_*.md` **+ le registre `02b_registre.md`**.
- **Action** : pour chaque affirmation, la **confronter au registre par origines indépendantes** :
  - Combien d'**origines distinctes** la confirment ? La contredisent ?
  - Pour toute affirmation à **origine unique** dans le corpus, faire une **recherche web ciblée**
    pour trouver une **corroboration externe indépendante** avant de la classer « Orphelin ».
  - Statuer : **Confirmé / Corroboré (externe) / Contredit / Orphelin / Imprécis** (§9) + niveau de confiance.
- **Sortie** : `03_verification/Snn_<slug>.md` — **nouveau** fichier (l'original reste intact).
- **Règle d'or** : ne **jamais** modifier le fichier de Vague 2.

### Inter-phase 3→synthèse — Métriques, Évaluation & RELANCE CIBLÉE (orchestrateur, max 1)
- Calculer les **métriques** (③) : nombre de Confirmé / Corroboré (externe) / Orphelin / Contredit,
  **taux d'orphelins**, couverture par facette, **nombre d'origines indépendantes** (= nombre d'`Oxx`
  distincts de la table de cartographie du registre, **pas** le nombre de `Snn`).
- **Déclencheur de relance** : facette sous-couverte **OU** contradiction majeure
  non tranchée **OU** **> 50 % d'orphelins résiduels**.
- **Si** déclenché **et** qu'aucune relance n'a eu lieu : lancer **une seule** vague de rattrapage,
  **briefée par les insights distillés** (⑥ : contradictions précises, facettes faibles + raison,
  orphelins clés à corroborer). Fichiers suffixés `-r2`.
- **Sinon** : passer à la synthèse.

### Synthèse finale (orchestrateur / Rédacteur)
- **Entrée** : tous les fichiers de Vague 3 (+ rattrapage) et le registre + les métriques.
- **Action** : produire `04_rapport_final.md`, en **n'utilisant que des informations présentes dans
  les fichiers de Vague 3**. En **tête**, un **📊 Tableau de bord du run** (③). Appliquer la
  **barre de promotion** : une affirmation ne monte au « Résumé exécutif » que si *Confirmé*
  (≥ 2 origines indépendantes dont ≥ 1 A/B) **ou** *Corroboré (externe)* solide, **et** a survécu
  à la recherche fraîche du vérificateur.
- **Après le rapport** : mettre à jour le **carnet** `sources_connues.md` (append) avec les
  apprentissages du run (paywalls, syndications, fiabilité observée), **au gabarit strict du §7**
  (sous-tables fixes — jamais de prose en vrac).
- **Sortie** : `04_rapport_final.md` (voir §7) + carnet enrichi.

### 5bis. Modes d'interaction (porte de confirmation, ④)

| Mode | Comportement |
|---|---|
| `auto` *(défaut workflow)* | Entièrement autonome : enchaîne Phase 0 → … → synthèse sans pause. |
| `review-plan` | S'arrête **après la Phase 0**, présente le **contrat** et **attend l'accord** (`approved`) avant de lancer le fan-out — c'est là que part le budget. |

> La porte la plus rentable est **après le plan, avant le fan-out**. En version « prompt »,
> l'orchestrateur affiche le contrat et attend ; en version « workflow », `review-plan` provoque un
> **retour anticipé** (avec le contrat), et l'utilisateur relance avec `approved: true`.

### 5ter. Reprise & état (ledger `_state.json`, ⑦)
- Après **chaque vague**, un état **allégé** est consigné dans `${RUN}/_state.json` :
  `{ version, question, profil, phasesDone, facettes, retenues, metrics, besoinRelance }`.
  ⚠️ **On n'y stocke PAS les gros tableaux** (extractions, verdicts) : demander à un sous-agent de
  réécrire ~200 Ko de JSON *verbatim* est lent et non fiable (cause d'un blocage observé le 19/06 au
  checkpoint « Vérification »). Ces données lourdes restent **en mémoire** pendant le run et sont
  **réhydratées depuis les fichiers `.md`** (1 sous-agent par fichier, charge faible) à la reprise.
- Au **démarrage**, l'orchestrateur **charge** ce ledger s'il existe : toute phase marquée terminée
  est **sautée**, et les données nécessaires sont **réhydratées du disque**. Si un run a été interrompu
  *avant* le checkpoint d'une vague mais que ses fichiers existent déjà, ils sont **récupérés** plutôt
  que recalculés. **Granularité = phase** ; les agents réécrivent leur propre fichier → idempotent.
- Le manifeste de `00_plan.md` reste la trace **lisible par l'humain** ; `_state.json` est la trace **machine**.

---

## 6. Arborescence & convention de nommage

```
MesCréationsIA/
├── sources_connues.md             ← CARNET inter-runs (partagé entre toutes les recherches)
└── Recherches/
    └── <sujet-slug>_<AAAA-MM-JJ>/
        ├── _state.json            ← LEDGER d'état (reprise auto ; non destiné à l'humain)
        ├── 00_plan.md             ← question + facettes + CONTRAT + manifeste de suivi
        ├── 01_decouverte/
        │   ├── <facette-1-slug>.md
        │   └── <facette-2-slug>.md
        ├── 02_extraction/
        │   ├── S01_<slug>.md
        │   └── …
        ├── 02b_registre.md        ← Registre de faits (pivot, regroupé par origine)
        ├── 03_verification/
        │   ├── S01_<slug>.md
        │   └── …
        └── 04_rapport_final.md    ← livrable (📊 tableau de bord en tête)
```

**Règles de nommage :**
- `<sujet-slug>` : 3-6 mots, minuscules, tirets, sans accents (ex. `voiture-electrique-autonomie-froid`).
- `Snn` : identifiant de source stable sur **2 chiffres** (`S01`…). Le **même `Snn`** désigne la même URL en Vague 2 et en Vague 3.
- Rattrapage : suffixe `-r2` (ex. `R01_<cible>-r2.md`).
- Le **manifeste** dans `00_plan.md` est la table de correspondance unique `Snn ↔ URL ↔ origine ↔ facette ↔ statut`.

---

## 7. Formats de fichiers (gabarits)

### `00_plan.md`
```markdown
# Plan de recherche — <Question reformulée>

- **Question initiale** : <texte exact de l'utilisateur>
- **Reformulation** : <question précise et délimitée>
- **Langue de sortie** : français
- **Date de lancement** : <AAAA-MM-JJ>
- **Profil de budget** : standard (5 facettes · 4 URL/facette · cap 20)

## 📋 Contrat de recherche
- **Thèmes explicites couverts** (aucun sacrifié) :
  | Thème de la question | Facette couvrante |
  |----------------------|-------------------|
  | <thème 1>            | F1                |
  | <thème 2>            | F2 / F3           |
- **Budget estimé** : ≈ <N> cartographes, puis ≤ <cap> extracteurs + autant de vérificateurs.
- **Critères de réussite** : voir §11 du blueprint.
- **Hors-périmètre** : <ce qui ne sera pas traité>

## Facettes
1. **<Facette 1>** — angle : <…> — requêtes : <…>
2. **<Facette 2>** — …

## Manifeste (mis à jour au fil des phases)
| ID  | URL | Origine | Facette(s) | Fiabilité | Statut extraction | Statut vérif. |
|-----|-----|---------|-----------|-----------|-------------------|---------------|
| S01 | …   | AFP     | F1        | A         | OK / INACCESSIBLE | Confirmé…     |
```

### `01_decouverte/<facette>.md`
```markdown
# Découverte — Facette : <nom>

| # | Titre | URL | Type | Fiabilité | Pourquoi | Date pub. |
|---|-------|-----|------|-----------|----------|-----------|
| 1 | …     | …   | gouv/presse/blog/forum/étude | A/B/C | <1 ligne> | … |

> Note du cartographe : <couverture, angles morts, sources écartées et pourquoi, alertes du carnet>
```

### `02_extraction/Snn_<slug>.md`
```markdown
# Extraction — S<nn> — <Titre de la page>

- **URL** : <url>
- **Origine primaire** : <agence / auteur / éditeur RÉEL du contenu — voir §9bis>
- **ID d'origine** : O<n>   (provisoire ; consolidé au Registre — même émetteur ⇒ même Oxx)
- **Consultée le** : <AAAA-MM-JJ>
- **Zone lue** : bloc principal (article/corps) — carrousels & encarts ignorés
- **Fiabilité (héritée)** : A/B/C
- **Statut** : OK | INACCESSIBLE
- **Facette(s)** : <…>

## Faits extraits  — format strict : chaque fait porte id + énoncé + CITATION (obligatoire)
- **S<nn>-01** — <affirmation factuelle, la plus atomique possible>
  - *Citation/donnée d'appui* (obligatoire) : « <verbatim tiré du bloc principal> »
- **S<nn>-02** — …

> ⚠️ Un fait **sans citation verbatim** n'est pas retenu (anti-synthèse libre).

> Note de l'extracteur : <biais perçu, ton, signe de reprise/syndication, ce qui n'a pas pu être vérifié sur place>
```

### `02b_registre.md`
```markdown
# Registre de faits — <Question>

> Pivot du recoupement. On compte les **ORIGINES distinctes**, pas les URL.
> ⚠️ Plusieurs sources d'une MÊME origine ne comptent que pour UNE confirmation (syndication).

## Cartographie des origines (table de référence — sert au COMPTAGE)
| ID origine | Émetteur réel | Sources rattachées (Snn) | Nb URL | Indépendance |
|-----------|---------------|--------------------------|--------|--------------|
| O1 | Apple Inc. | S01, S05, S07… | 11 | = 1 seule origine (syndication interne) |
| O2 | ERNW GmbH | S04 | 1 | indépendante |
| … | … | … | … | … |

> **Nombre d'origines indépendantes du run = nombre de lignes Oxx distinctes** (PAS le nombre de Snn).
> C'est cette table — et non le décompte d'URL — qui alimente le tableau de bord (§7 rapport).

## T01 — <Thème / sous-question>
- **Affirmation** : <énoncé synthétique>
  - Appuyée par : `S01-02` (O1: Apple), `S05-01` (O2: Le Monde) → **2 origines indépendantes**
  - Reprise (même origine, ne compte pas en plus) : `S07-01` (O1: Apple)
  - Contredite par : `S09-03` (O7: blog X)
  - Orpheline : —
- **Affirmation** : …

## T02 — …
```

### `03_verification/Snn_<slug>.md`
```markdown
# Vérification — S<nn> — <Titre>

> **Format strict.** Chaque ligne porte OBLIGATOIREMENT : statut, origines (IDs Oxx), citation,
> confiance ET justification. Une ligne sans **justification** n'est pas un verdict valable.

| Affirmation | Statut | Origines (Oxx) | Citation | Sources externes | Conflit | Confiance | Justification |
|---|---|---|---|---|---|---|---|
| S<nn>-01 | Confirmé | O1, O3 | « … » | — | — | Élevée | 2 origines indépendantes concordent (O1≠O3) |
| S<nn>-02 | Corroboré (externe) | O1 (corpus:1) | « … » | OMS | — | Probable | isolé dans le corpus, confirmé hors corpus par OMS |
| S<nn>-03 | Contredit | O1 vs O7 | « … » | — | S09 (chiffre ≠) | Contestée | écart de 30 % entre O1 et O7, non tranché |
| S<nn>-04 | Orphelin | O1 | « … » | — | — | Incertaine | 1 origine, aucune corroboration externe trouvée |

> Synthèse du vérificateur : <fiabilité globale de cette source après recoupement>
```

### `04_rapport_final.md`
```markdown
# <Titre de la recherche>

> Recherche menée le <date> · profil <standard> · <méthode : orchestration 3 vagues + recoupement par origines>

## 📊 Tableau de bord du run
- **Sources exploitées** : <N> (sur <M> trouvées) · **origines indépendantes** : <O>
- **Affirmations** : <a> Confirmé · <b> Corroboré (externe) · <c> Orphelin · <d> Contredit
- **Taux d'orphelins** : <x> %
- **Couverture par facette** : F1 ✓✓ · F2 ✓ · F3 ⚠️ (sous-couverte)
- **Relance ciblée** : oui/non (<motif>)

## ⭐ Résumé exécutif
<5-10 puces : UNIQUEMENT des affirmations ayant franchi la barre de promotion, avec niveau de confiance.>

## Réponse détaillée par facette
### <Facette 1>
<exposé sourcé · chaque affirmation porte [S01] (origine) et son niveau de confiance>
…

## ⚠️ Désaccords entre sources
<contradictions non tranchées, qui dit quoi, hypothèse d'explication>

## 🕳️ Limites & zones d'ombre
<facettes faiblement couvertes, orphelins importants, sources inaccessibles>

## 📚 Bibliographie
| ID | Source | Origine | URL | Fiabilité | Consultée le |
|----|--------|---------|-----|-----------|--------------|
| S01 | … | AFP | … | A | … |
```

### `sources_connues.md` (CARNET inter-runs — **schéma strict**)
> Mémoire partagée, **append-only**. Chaque run ajoute UNE section datée, au gabarit fixe ci-dessous
> (sous-tables fixes, jamais de prose libre en vrac) pour rester lisible et exploitable à long terme.
```markdown
# Carnet de sources connues
> Mémoire partagée inter-runs. Append-only : on n'efface jamais une section, on en ajoute.

## <AAAA-MM-JJ> — <Sujet du run>

### Origines & syndications
| ID origine | Émetteur | Domaines/URL associés | Indépendance | Note |
|-----------|----------|-----------------------|--------------|------|
| O1 | Apple Inc. | support.apple.com, help.apple.com | auto-déclaratif | 11 URL = 1 origine (syndication interne) |

### Sources A/B fiables (réutilisables)
| Source | Origine | Fiabilité | Bon pour |
|--------|---------|-----------|----------|
| … | … | A/B | … |

### Paywalls / inaccessibles rencontrés
| URL | Type d'accès | Note |
|-----|-------------|------|
| … | paywall / login / 404 | … |

### Pièges & erreurs factuelles confirmées (à ne pas re-propager)
- <énoncé faux> → <correction + comment tranché>

### Ne pas confondre
- <objet A> vs <objet B> — <distinction>
```

---

## 8. Garde-fous

| Garde-fou | Règle |
|---|---|
| **Profil de budget** | Quota/facette et cap dur fixés par le profil `smoke`/`standard`/`deep` (§10) |
| **Quota par facette** | 2 à 5 URL retenues par facette selon le profil |
| **Cap dur global** | ≤ cap du profil (6 / 20 / 28) ; au-delà, élagage par fiabilité décroissante |
| **Dédoublonnage** | Une URL = un seul extracteur, même si plusieurs facettes l'ont trouvée |
| **Indépendance des origines** | Plusieurs sources d'une même origine ne comptent que pour **une** confirmation |
| **Immutabilité** | La Vague 3 ne modifie jamais les fichiers de la Vague 2 |
| **Anti-hallucination** | Toute affirmation du rapport doit exister dans un fichier de Vague 3 ; pas de source = pas d'affirmation |
| **Barre de promotion** | « Résumé exécutif » réservé aux *Confirmé* / *Corroboré (externe)* ayant survécu à la vérif fraîche |
| **Échecs explicites** | URL inaccessible ⇒ statut `INACCESSIBLE`, jamais d'invention |
| **Relance bornée** | 1 seule vague de rattrapage maximum |
| **Recoupement minimal** | « Confirmé » exige ≥ 2 **origines indépendantes** concordantes, dont ≥ 1 A/B |
| **Aucun thème sacrifié** | Chaque thème explicite de la question est couvert par ≥ 1 facette |
| **Périmètre d'exploration** | Contenu **public** uniquement ; **jamais** d'URL devinée/forgée/énumérée ; pas de contournement d'auth/paywall/captcha ; `robots.txt` indicatif ; login/paiement ⇒ `INACCESSIBLE` (principe 11) |
| **Bloc principal** | L'extraction ne lit que le **contenu éditorial central** (pas carrousels/pubs/« recommandés »/commentaires) |
| **Format strict** | Chaque **affirmation** porte une **citation** verbatim ; chaque **verdict** porte statut + origines (Oxx) + **justification** obligatoires |

---

## 9. Échelles de fiabilité et de confiance

**Fiabilité de la *source*** (jugée en Vague 1, sur la nature de l'émetteur) :
- **A** — source primaire / institutionnelle / experte vérifiable (organisme officiel, étude évaluée par les pairs, documentation constructeur, donnée brute).
- **B** — source secondaire sérieuse (presse de référence, vulgarisation experte, encyclopédie collaborative bien sourcée).
- **C** — source à prendre avec prudence (blog, forum, contenu promotionnel, sans auteur identifiable). Retenue par défaut, signalée.

**Statut & confiance d'une *affirmation*** (jugé en Vague 3, après recoupement par origines) :
- **Confirmé / confiance Élevée** — ≥ 2 **origines indépendantes** du corpus concordent, dont ≥ 1 A/B.
- **Corroboré (externe) / confiance Probable** — une seule origine du corpus, **mais** confirmée par
  ≥ 1 source **externe indépendante** trouvée pendant la vérification *(évite de classer « orphelin »
  une affirmation en réalité solide mais isolée dans un petit corpus)*.
- **Probable** — corroborée mais sources faibles, ou concordance partielle.
- **Orphelin / confiance Incertaine** — une seule origine du corpus ; **aucune** corroboration externe indépendante trouvée.
- **Contredit / confiance Contestée** — origines en conflit direct ; à exposer tel quel.
- **Imprécis** — affirmation trop vague ou non vérifiable.

---

## 9bis. Identifier l'origine primaire (méthode)

L'**origine primaire** = qui a *réellement produit* l'information, indépendamment du site qui la
republie. C'est le pivot de l'indépendance (①) ; mal l'identifier fausse tout le recoupement. Règles :

**Indices à chercher (dans l'ordre) :**
1. **Crédit explicite / dateline** : « (AFP) », « Reuters — », « selon X / according to », « source : … ».
   Le crédit prime sur le nom du site.
2. **Signature & institution** : auteur(s) d'une étude + organisme (université, labo, agence) ; pour un
   billet, l'auteur identifiable et son affiliation.
3. **Producteur vs relais** : un média qui reprend une dépêche, un blog qui résume une étude, un
   agrégateur ⇒ l'origine est la **dépêche / l'étude / le constructeur**, pas le relais.
4. **Auto-déclaratif** : doc officielle d'un éditeur sur son propre produit (Apple sur macOS, un
   constructeur sur sa voiture) ⇒ origine = cet éditeur ; à signaler comme **non recoupé** tant qu'un
   tiers ne confirme pas.
5. **Signaux techniques** : lien **canonique** (`rel=canonical`), mention « originally published on… »,
   pied de page de syndication, identifiant d'agence.

**Attribution des IDs d'origine `O1..On` :**
- Au **Registre** (étape 2.5), normaliser : **même émetteur réel ⇒ même `Oxx`**, quel que soit le nombre
  d'URL. Apple via `support.apple.com` **et** `help.apple.com` = **un seul** `O1`.
- Tenir la **table de cartographie des origines** (gabarit §7 registre). Le **comptage d'origines
  indépendantes** du tableau de bord se fait sur cette table (lignes `Oxx`), **jamais** sur le nombre de `Snn`.
- Si l'émetteur réel est introuvable : `origine = indéterminée`, `Oxx` propre, **traité comme isolé**
  (au mieux « Corroboré (externe) », jamais « Confirmé » sur lui seul).
- **Semi-dépendance** : si une origine s'appuie ouvertement sur une autre comme source (ex. un éditeur
  tiers qui cite le constructeur), le signaler — sa « confirmation » sur ces faits est **affaiblie**.

---

## 10. Profils de budget (remplace les réglages manuels)

| Profil | Facettes | URL/facette | Cap dur | Usage |
|---|---|---|---|---|
| `smoke` | 3 | 2 | 6 | run de test rapide, validation de la chaîne |
| **`standard`** *(défaut)* | **5** | **4** | **20** | run complet équilibré (bon défaut) |
| `deep` | 6 | 5 | 28 | sujet large/sensible, couverture maximale |

**Configuration externe.** Les paramètres de run (`question`, `sujet`, `slug`, `date`, `baseDir`,
`profil`, `interaction`, `approved`) vivent dans un **`config.json`** à la racine du projet — **plus
besoin d'éditer le `.js` à chaque recherche**. Le script n'ayant **pas** d'accès disque, un sous-agent
lit `config.json` au démarrage. **Précédence : `args` > `config.json` > bloc `CONFIG` interne (repli/exemple)
> profil.** Le `review-plan` est **sûr par défaut** : `approved:false` ⇒ le fan-out ne part jamais sans
accord explicite.

**Override** : chaque paramètre reste ajustable individuellement (priorité ci-dessus). Autres réglages :
relances ciblées max = 1 (plage 0-1) ; langue de sortie = français (toute langue) ; seuil « Confirmé » =
2 origines (plage 2-3) ; mode d'interaction = `auto` (ou `review-plan`).

---

## 11. Critères de réussite d'un run

Un run est réussi si :
- [ ] Chaque thème explicite de la question est couvert par ≥ 1 facette (aucun sacrifié).
- [ ] Chaque facette a au moins 2 sources exploitées.
- [ ] Chaque affirmation du rapport final remonte à un `Snn` traçable (et à une origine).
- [ ] Les « Confirmé » reposent sur ≥ 2 **origines indépendantes** (pas de la même syndication).
- [ ] Les contradictions sont exposées, pas masquées.
- [ ] Les sources inaccessibles sont signalées, pas inventées.
- [ ] Le rapport distingue clairement le solide (Confirmé / Corroboré externe) de l'incertain (Orphelin / Contesté).
- [ ] Le tableau de bord reflète fidèlement les métriques du run.

---

## 12. Glossaire

- **Facette** : un angle/sous-question orthogonal du sujet.
- **Cartographe / Extracteur / Vérificateur** : sous-agents des Vagues 1/2/3.
- **Origine primaire** : l'émetteur réel d'une information (agence, auteur d'étude, constructeur…), indépendamment du nombre d'URL qui la relaient. **Méthode d'identification : §9bis.**
- **ID d'origine (`Oxx`)** : étiquette stable (`O1`, `O2`…) attribuée au Registre à chaque origine réelle. Même émetteur ⇒ même `Oxx` ; le **comptage d'origines indépendantes se fait sur les `Oxx`**, jamais sur les `Snn`.
- **Indépendance** : deux affirmations sont indépendantes si elles proviennent d'**origines primaires différentes**. Plusieurs URL d'une même origine = **syndication** (une seule confirmation).
- **Registre de faits** : fichier pivot agrégeant toutes les affirmations étiquetées par source et par origine.
- **Corroboré (externe)** : affirmation isolée dans le corpus mais confirmée par une source indépendante trouvée hors corpus.
- **Orphelin** : affirmation appuyée par une seule origine, sans corroboration externe.
- **Relance ciblée** : unique vague de rattrapage sur les lacunes après la Vague 3, briefée par les insights.
- **Contrat de recherche** : périmètre figé (reformulation, thèmes couverts, budget) en Phase 0, confirmable avant le fan-out.
- **Carnet (`sources_connues.md`)** : mémoire inter-runs des enseignements sur les sources (paywalls, syndications, fiabilité).
- **Ledger (`_state.json`)** : état machine du run, support de la reprise automatique par auto-skip de phases.
- **Manifeste** : table de correspondance `Snn ↔ URL ↔ origine ↔ facette ↔ statut` dans `00_plan.md`.
- **Profil de budget** : preset `smoke`/`standard`/`deep` fixant facettes, URL/facette et cap dur.
- **Barre de promotion** : critère minimal pour qu'une affirmation figure au résumé exécutif.
- **Périmètre d'exploration** : contenu public et librement accessible uniquement ; pas d'URL devinée, pas de contournement (principe 11, §8).
- **Bloc principal** : zone éditoriale centrale d'une page, seule lue à l'extraction (exclut carrousels, pubs, « recommandés », commentaires, navigation).
- **`config.json`** : fichier de configuration externe du run, lu par un sous-agent ; évite d'éditer le `.js`. Précédence `args > config.json > CONFIG interne > profil`.
