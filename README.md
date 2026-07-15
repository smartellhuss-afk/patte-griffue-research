<div align="center">

<img src="assets/logo-white-cat-wide.png" alt="White Cat Stratégie" width="440">

# 🐾 La Patte Griffue

**Une méthode pour qu'une IA mène une recherche web _fiable, sourcée et vérifiée_ — en orchestrant des sous-agents, au lieu de « chercher d'un coup ».**

[![Licence MIT](https://img.shields.io/badge/licence-MIT-brightgreen.svg)](LICENSE)
![Dépendances](https://img.shields.io/badge/dependances-0-blue.svg)
![Compatible Claude Code](https://img.shields.io/badge/compatible-Claude_Code-8A63D2.svg)
![Skill patte-griffue](https://img.shields.io/badge/skill-patte--griffue-6E56CF.svg)
![Langue FR](https://img.shields.io/badge/langue-FR-blue.svg)

_Conçu par **White Cat** · Loïc_

**[Comprendre la méthode](#lidée) · [Voir un vrai résultat](#voir-en-action) · [Lancer en 3 façons](#démarrage-rapide)**

</div>

---

> [!NOTE]
> **Deux façons d'aborder ce dépôt.**
> **Pour LIRE et juger la méthode** — rien à installer : suivez le diagramme, puis ouvrez le dossier **[`EXEMPLE/`](EXEMPLE/)**, un vrai run déroulé de bout en bout.
> **Pour l'EXÉCUTER** — il faut un **moteur agentique capable de lancer de vrais sous-agents** (typiquement Claude Code) et un **budget d'API réglable par profil** (`smoke` → `deep`). Un simple chat ne suffit pas — voir [Portabilité](#portabilité).

## Le problème

Quand on pose une question à une IA, elle répond « d'un coup » : une poignée de sources, aucun recoupement, des affirmations invérifiables — et parfois une hallucination glissée au milieu. Impossible de savoir **d'où vient** chaque phrase.

## L'idée

Un **agent orchestrateur** ne cherche jamais lui-même. Il décompose la question, fige un **contrat**, puis dirige **trois vagues** de sous-agents spécialisés :

1. **Découverte** — un cartographe par facette trouve les meilleures sources.
2. **Extraction** — un extracteur par source relève les faits, **citation à l'appui**.
3. **Vérification** — un vérificateur recoupe chaque fait par **origines indépendantes**.

Le résultat : un **rapport sourcé**, coiffé d'un **tableau de bord** chiffré, adossé à un dossier complet de pièces justificatives. Chaque phrase du rapport remonte à une source, une origine et une date.

## Le pipeline

```mermaid
flowchart TD
    Q[Question] --> O[Orchestrateur : cadrage + CONTRAT]
    O -. lit .-> C[(Carnet inter-runs)]
    O -. lit .-> L[(Ledger _state.json)]
    O --> G{Porte de confirmation}
    G -->|approuvé| V1
    subgraph V1[Vague 1 · Découverte]
      D[1 cartographe / facette] --> U[URL fiables A/B/C]
    end
    U --> V2
    subgraph V2[Vague 2 · Extraction]
      E[1 extracteur / URL] --> F[Faits cités + origine primaire]
    end
    F --> R[(Registre · regroupé par origine)]
    R --> V3
    subgraph V3[Vague 3 · Vérification]
      X[1 vérificateur / source] --> W[Recoupement par origines indépendantes]
    end
    W --> M{Lacunes ?}
    M -->|oui · max 1| RL[Relance ciblée] --> S
    M -->|non| S[Synthèse + 📊 Tableau de bord]
    S --> RP[[04_rapport_final.md]]
    S -. append .-> C
```

## Voir en action

Le dossier **[`EXEMPLE/`](EXEMPLE/)** contient un **vrai run complet** (profil `standard`) sur « Sécuriser un MacBook » — tous les fichiers réellement produits, du plan au rapport. Voici le tableau de bord obtenu :

<div align="center">
<img src="assets/exemple-tableau-de-bord.svg" alt="Tableau de bord du run : 20 sources sur 20 exploitées, 20 origines indépendantes, 5 facettes couvertes ; 336 affirmations classées (141 confirmé, 155 corroboré, 35 orphelin, 5 contredit), taux d'orphelins 10 %, relance ciblée effectuée." width="700">
</div>

➡️ [Le rapport final](EXEMPLE/04_rapport_final.md) · [le registre par origines](EXEMPLE/02b_registre.md) · [une fiche de vérification](EXEMPLE/03_verification/S01_apple-platform-security-guide-march-2026.md) · [bonus : un guide HTML lisible](EXEMPLE/guide-securite-macbook.html)

## Ce qui la distingue

- 🧬 **Indépendance des origines (anti-syndication)** — trois médias qui reprennent la même dépêche = **une** origine, pas trois. On compte les origines réelles, pas les URL.
- 🎚️ **Profils de budget** — `smoke` / `standard` / `deep` : la profondeur (et le coût) se règlent d'un mot.
- 📋 **Contrat + porte de confirmation** — le périmètre est validé **avant** de dépenser le budget.
- 📊 **Tableau de bord + barre de promotion** — seules les affirmations solides montent au résumé exécutif.
- 🧠 **Mémoire inter-runs** — un carnet capitalise paywalls, syndications et fiabilité d'un run à l'autre.
- ⏯️ **Reprise automatique** — un ledger d'état permet de reprendre un run interrompu sans tout refaire.
- 🛡️ **Garde-fous d'exploration** — contenu public uniquement, jamais d'URL forgée, aucun contournement d'auth/paywall/captcha.

## Démarrage rapide

Trois façons de l'utiliser, de la plus simple à la plus portable.

### 1 · En skill Claude Code — le plus simple 🆕

Le dépôt fournit un **skill** `patte-griffue` *(version expérimentale)*. Deux installations au choix :

- **Copie manuelle** — copie le dossier [`skills/patte-griffue/`](skills/patte-griffue/) dans ton `~/.claude/skills/`, puis lance `/patte-griffue`.
- **Plugin (marketplace)** :
  ```
  /plugin marketplace add smartellhuss-afk/patte-griffue-research
  /plugin install patte-griffue-research@white-cat
  ```

Ensuite, pose ta question en langage naturel — par ex. _« recherche approfondie sur X, profil deep »_. Le skill s'arrête d'abord sur le **contrat** (mode sûr par défaut) avant de dépenser le moindre budget.

### 2 · En prompt portable — marche partout

Ouvre [`02_prompt_orchestrateur.md`](02_prompt_orchestrateur.md), copie le bloc « ▼ PROMPT À COLLER ▼ » dans ton moteur agentique, choisis un profil, ajoute ta question. C'est l'**interface universelle** de la méthode.

### 3 · En workflow automatisé — Claude Code

Copie `config.example.json` en `config.json`, édite ta question, puis lance [`03_workflow.js`](03_workflow.js). Astuce sûre : garde `approved: false` au premier passage — le run s'arrête sur le contrat ; repasse à `true` pour lancer le fan-out.

## Les fichiers

| Fichier | Rôle |
|---|---|
| [`skills/patte-griffue/`](skills/patte-griffue/) | Le **skill** Claude Code — le chemin facile 🆕 |
| [`.claude-plugin/`](.claude-plugin/) | Manifestes **plugin + marketplace** |
| [`01_blueprint.md`](01_blueprint.md) | **Spécification de référence** (source de vérité) |
| [`02_prompt_orchestrateur.md`](02_prompt_orchestrateur.md) | **Prompt réutilisable** — l'interface portable |
| [`03_workflow.js`](03_workflow.js) | **Workflow exécutable** (liaison Claude Code) |
| [`config.example.json`](config.example.json) | Gabarit de configuration d'un run |
| [`GENESE-ET-INFLUENCES.md`](GENESE-ET-INFLUENCES.md) | D'où viennent les idées (dont le projet Arbor) |
| [`EXEMPLE/`](EXEMPLE/) | Un run complet, pour voir le résultat |

## Portabilité

Toute la logique vit dans le **prompt** + des **schémas JSON**. Le `03_workflow.js` n'est qu'**une** liaison (Claude Code, primitives non standard `agent/parallel/phase/log`) ; le prompt, lui, tourne sur tout moteur capable de **lancer de vrais sous-agents** dotés de 3 primitives (chercher / récupérer une page / écrire un fichier) et de rendre une sortie structurée.

> [!WARNING]
> **Un simple chat ne suffit pas.** Sans vrais sous-agents parallèles, l'IA « simule » la méthode dans une seule conversation et l'on perd l'**indépendance des origines** — précisément ce qui fonde l'anti-hallucination. Le terrain idéal reste **Claude Code**.

## Genèse en trois temps

Ce projet a mûri en trois temps :

1. **Par mes propres moyens** — l'intuition de départ : puisque les IA sont devenues **agentiques**, on peut _décomposer_ un sujet, en _approfondir plusieurs facettes_ en parallèle et en tirer une _vision globale_ — tout en constituant une **base d'informations fiable** (issue d'internet) sur laquelle appuyer des **décisions stratégiques**.
2. **Avec l'IA**, en confrontant la méthode au projet open source **[Arbor](https://github.com/RUC-NLPIR/Arbor)** (Renmin University of China / Microsoft Research) — six de ses idées ont été adaptées ici.
3. **Avec l'aide décisive de Guillaume L. (Guig2)**, pour hisser l'ensemble à un niveau **professionnel** : décortiquer un sujet et mener une recherche large sur internet en exploitant vraiment la puissance de l'IA.

## À propos

Méthode conçue par **White Cat** — Loïc, conseil & formations en IA.
Formalisation : Claude.

- 🌐 White Cat — [whitecatstrategie.fr](https://whitecatstrategie.fr)
- 💼 LinkedIn — [Loïc Huss](https://www.linkedin.com/in/lo%C3%AFc-huss-79a9a4213/)

## Remerciements

Un merci tout particulier à **Guillaume L.** (**Guig2**) — son aide a été **déterminante** pour hisser cette méthode à un niveau professionnel. 🙏

Merci aussi à **Renaud Dekode** (youtubeur tech & IA), dont le travail a nourri ma réflexion, et au projet **[Arbor](https://github.com/RUC-NLPIR/Arbor)** dont plusieurs idées ont inspiré cette méthode.

## Licence

[MIT](LICENSE) — libre d'utilisation, de modification et de redistribution, avec conservation de la mention de licence. © 2026 White Cat.
