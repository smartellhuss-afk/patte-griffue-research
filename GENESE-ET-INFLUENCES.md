# 🧬 Genèse & influences — les idées derrière la méthode

Ce document explique **d'où viennent les idées** de la méthode et **comment elles s'incarnent** dans
les trois documents (`01_blueprint.md`, `02_prompt_orchestrateur.md`, `03_workflow.js`). L'inspiration
majeure est le projet de recherche **[Arbor](https://github.com/RUC-NLPIR/Arbor)** (Renmin University
of China / Microsoft Research), dont **six idées** ont été adaptées à la recherche documentaire.

## Genèse en trois temps

1. **Par mes propres moyens.** La méthode est d'abord née d'une intuition, travaillée à la main : puisque les IA sont désormais **agentiques**, on peut **décomposer un sujet**, en **approfondir plusieurs facettes** en parallèle et en tirer une **vision globale** — tout en **constituant une base d'informations fiable**, issue d'internet, sur laquelle appuyer des **décisions stratégiques**. (L'orchestration en trois vagues, décrite plus bas, est le *moyen* trouvé pour concrétiser cette intuition.)
2. **Avec l'IA, face à Arbor.** Elle a ensuite été approfondie avec l'IA et **confrontée au projet open source [Arbor](https://github.com/RUC-NLPIR/Arbor)** (Renmin University of China / Microsoft Research) : six de ses idées ont été adaptées à la recherche documentaire (détaillées ci-dessous).
3. **Avec l'aide décisive de Guillaume L. (Guig2).** Enfin, l'ensemble a été hissé à un **niveau professionnel** grâce à son aide **déterminante** : une méthode réellement utilisable pour décortiquer un sujet et mener une recherche large sur internet en exploitant la puissance de l'IA.

> **Périmètre.** Idées intégrées : **① ② ③ ④ ⑥ ⑦**. L'idée **⑤** d'Arbor (« profils de domaine ») a
> été volontairement **écartée** (choix de simplicité). Fil conducteur : rester **simple** et
> **portable sur n'importe quel moteur d'inférence** (toute la logique vit dans le prompt + des schémas JSON).

---

## ① Indépendance des origines (anti-syndication)

**Idée Arbor** : la discipline « held-out » — ne pas se valider sur des données dépendantes.
**Adaptation recherche** : trois médias qui reprennent une même dépêche = **une** origine, pas trois.

- **Quoi** : introduction de l'**origine primaire** d'un contenu ; le recoupement compte les
  **origines distinctes**. Statuts cohérents entre eux :
  - *Confirmé* = ≥ 2 **origines indépendantes** du corpus (dont ≥ 1 A/B) ;
  - *Corroboré (externe)* = 1 origine du corpus + ≥ 1 source externe **indépendante** ;
  - *Orphelin* = 1 origine, aucune corroboration externe.
- **Où** :
  - `03_workflow.js` : champ `origin` ajouté à `EXTRACTION_SCHEMA` (requis) ; champ `origins`
    ajouté aux verdicts ; prompts extracteur / archiviste / vérificateur revus.
  - `01_blueprint.md` : §2 (principe 4), §8 (garde-fous), §9 (statuts), §7 (gabarits registre &
    vérification avec colonnes origine/syndication), §12 (glossaire).
  - `02_prompt_orchestrateur.md` : consignes extracteur / archiviste / vérificateur.

## ② Profils de budget

**Idée Arbor** : budgets étagés (smoke → pilot → full).

- **Quoi** : table `PROFILS` + champ unique `profil`. Override individuel possible
  (priorité **args > clé explicite de CONFIG > profil**).

  | Profil | Facettes | URL/facette | Cap dur |
  |---|---|---|---|
  | `smoke` | 3 | 2 | 6 |
  | **`standard`** (défaut) | 5 | 4 | 20 |
  | `deep` | 6 | 5 | 28 |

- **Où** : `03_workflow.js` (bloc `PROFILS` + résolution `P`) ; `01_blueprint.md` §10 ;
  `02_prompt_orchestrateur.md` (bloc PARAMÈTRES).

## ③ Tableau de bord du run + barre de promotion

**Idée Arbor** : toujours une métrique + un dashboard.

- **Quoi** : encart `## 📊 Tableau de bord du run` en **tête** du rapport (sources & origines
  indépendantes, comptes par statut dont **Corroboré (externe)**, taux d'orphelins, couverture
  par facette, relance oui/non). **Barre de promotion** : seules les affirmations *Confirmé* ou
  *Corroboré (externe)* solides montent au résumé exécutif.
- **Où** : `03_workflow.js` (`computeMetrics()` + `metricsText` injecté au Rédacteur) ;
  `01_blueprint.md` §7 (gabarit rapport) & §8 (garde-fou « barre de promotion ») ;
  `02_prompt_orchestrateur.md` (structure du rapport).

## ④ Contrat de recherche + porte de confirmation

**Idée Arbor** : Intake → Research Contract confirmé avant de dépenser.

- **Quoi** : la Phase 0 écrit un **Contrat** dans `00_plan.md` (reformulation, table
  « thème explicite → facette couvrante » qui rend auditable la règle « aucun thème sacrifié »,
  budget estimé, critères de réussite, hors-périmètre). Champ `interaction` :
  - `auto` : enchaîne tout ;
  - `review-plan` : **s'arrête après le contrat** ; on relance avec `approved: true` pour le fan-out.
- **Où** : `03_workflow.js` (champs `interaction`/`approved`, retour anticipé `awaiting_approval`) ;
  `01_blueprint.md` §5 (Phase 0 + §5bis Modes d'interaction) ; `02_prompt_orchestrateur.md`
  (Phase 0 + porte de confirmation).

## ⑥ Relance enrichie + carnet inter-runs

**Idée Arbor** : backpropagation d'insights + mémoire cumulative.

- **Quoi** :
  - *Relance enrichie* : la vague de rattrapage est briefée par des **insights** distillés
    (contradictions précises, facettes faibles + raison, orphelins clés), pas seulement le nom
    de la cible. **Déclencheur inchangé** (facette faible / contradiction / > 50 % d'orphelins).
  - *Carnet inter-runs* : `sources_connues.md` (au niveau de `baseDir`, **partagé entre runs**)
    est **lu** en Phase 0 (informe les cartographes) et **complété en append** après la synthèse
    (paywalls, syndications, fiabilité). Jamais écrasé.
- **Où** : `03_workflow.js` (`readCarnet()`, `appendCarnet()`, bloc insights de la relance) ;
  `01_blueprint.md` §5 (Phase 0 / Synthèse) & §6 (emplacement) & §12 ; `02_prompt_orchestrateur.md`
  (bloc ÉTAT & MÉMOIRE + consignes relance).

## ⑦ Ledger d'état + reprise automatique

**Idée Arbor** : checkpoint / resume.

- **Quoi** : `${RUN}/_state.json` écrit par un sous-agent **après chaque vague** (le script n'a pas
  d'accès disque). **Ledger ALLÉGÉ** : seulement `phasesDone + facettes + retenues + metrics +
  besoinRelance` — **pas** les gros tableaux (extractions/verdicts). Au démarrage, le ledger est
  **chargé** ; toute phase terminée est **sautée**, et les données lourdes sont **réhydratées depuis
  les `.md`** (1 sous-agent par fichier). Un run interrompu *avant* un checkpoint mais dont les
  fichiers existent est **récupéré** sans recalcul. **Granularité = phase** (idempotent).
- **Coût** : 1 lecture + ~4-6 écritures (légères) par run complet ; réhydratation = 1 agent/fichier à la reprise.
- **⚠️ Correctif appris** : une 1re implémentation sérialisait **tout** l'état (extractions + verdicts,
  ~200 Ko) et demandait à un sous-agent de le réécrire verbatim → **blocage** au checkpoint
  « Vérification ». D'où le passage au **ledger allégé + réhydratation depuis le disque**.
- **Où** : `03_workflow.js` (`loadState()`, `saveState()` allégé, `rehydrateExtractions()`,
  `rehydrateVerifs()`, gardes `state.phasesDone.*` + récupération si `resumed` + retour `already_done`) ;
  `01_blueprint.md` §5ter (Reprise & état) & §6 & §12 ; `02_prompt_orchestrateur.md` (bloc ÉTAT & MÉMOIRE).

---

## Comment vérifier un run

1. **Run `smoke` + `review-plan`** sur une question courte → arrêt sur le contrat ; relancer avec
   `approved: true` → vérifier `00_plan.md` (table thème→facette), `_state.json`, `02b_registre.md`
   (regroupé par origine), `04_rapport_final.md` (tableau de bord, dont « Corroboré (externe) »),
   création/append de `sources_connues.md`.
2. **Reprise** : interrompre après l'extraction, relancer → Découverte + Extraction sautées.
3. **Indépendance** : sujet à forte syndication → une info reprise par plusieurs sites d'une
   **même** origine n'est **pas** « Confirmé ».

---

## Remerciements

Un merci tout particulier à **Guillaume L.** (**Guig2**) — son aide a été **déterminante** dans la montée en qualité de la méthode. 🙏 Merci aussi à **Renaud Dekode** (youtubeur tech & IA), dont le contenu a nourri la réflexion à l'origine du projet, et au projet **[Arbor](https://github.com/RUC-NLPIR/Arbor)** pour l'inspiration.
