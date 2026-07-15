# 📁 EXEMPLE — un run `standard` complet (« Sécuriser un MacBook »)

Ce dossier est un **vrai run terminé** de la méthode, en profil **`standard`** (5 facettes · 4 URL/facette ·
cap 20), sur le sujet « Sécuriser un MacBook — bonnes pratiques 2026 ». Il sert de **référence de format** :
tous les fichiers qu'un run produit s'y trouvent, tels quels.

> ℹ️ **Sujet neutre, à but pédagogique.** Recherche menée pour illustrer la méthode. Les faits étaient
> exacts au moment du run mais peuvent avoir évolué — ne cite pas ce dossier comme source d'actualité.

## Ce que ce run a produit (tableau de bord)

- **Sources exploitées** : 20/20 · **origines indépendantes** : 20
- **Affirmations** : 141 Confirmé · 155 Corroboré (externe) · 35 Orphelin · 5 Contredit · 6 Imprécis _(342 au total)_
- **Taux d'orphelins** : 10 %
- **Couverture** : les 5 facettes couvertes (✓✓)
- **Relance ciblée** : oui (1 vague, sur les contradictions majeures)

## Arborescence

```
EXEMPLE/
├── 00_plan.md                  ← cadrage + CONTRAT + manifeste (Snn ↔ origine ↔ statut)
├── 01_decouverte/              ← 1 fichier par facette (URL candidates notées A/B/C) — 5 facettes
├── 02_extraction/              ← 1 fichier par source : faits + CITATION + origine (S01…S20)
├── 02b_registre.md             ← PIVOT : cartographie des origines + thèmes (concordances / conflits)
├── 03_verification/            ← 1 fichier par source : verdict + JUSTIFICATION (+ R01 = relance)
├── 04_rapport_final.md         ← livrable (📊 tableau de bord en tête)
├── _state.json                 ← ledger (toutes phases terminées)
└── guide-securite-macbook.html ← bonus : un rendu HTML lisible, dérivé du rapport
```

## Ce que cet exemple illustre

| À regarder | Où | Pourquoi c'est important |
|---|---|---|
| **Comptage par origines** | `04_rapport_final.md` (tableau de bord) | 20 sources → 20 origines ici ; plusieurs URL d'un même émetteur ne compteraient que pour **une**. |
| **Cartographie des origines** | `02b_registre.md` | Le pivot du recoupement : qui affirme quoi, qui se recopie (syndication). |
| **Citation obligatoire** | tout `02_extraction/*` | Chaque fait porte une citation verbatim ; sans elle, il n'est pas retenu. |
| **Justification obligatoire** | tout `03_verification/*` | Chaque verdict s'explique (colonne *Justification*). |
| **Statuts** | `03_verification/*` | Exemples de **Confirmé**, **Corroboré (externe)**, **Orphelin**, **Contredit**. |
| **Relance ciblée** | `03_verification/R01_*-r2.md` | Une vague de rattrapage briefée par les insights, pour trancher les contradictions. |
| **Reprise (ledger)** | `_state.json` | L'état machine du run : toutes les phases marquées terminées. |
| **Immutabilité** | `02_extraction` vs `03_verification` | La Vague 3 crée de NOUVEAUX fichiers, elle ne touche jamais la Vague 2. |

## Comment ce run a été lancé

Une configuration proche de [`../config.example.json`](../config.example.json) :

```json
{ "slug": "macbook-securite-2026", "profil": "standard", "interaction": "review-plan", "approved": false }
```

→ arrêt sur le contrat (`00_plan.md`) → relance avec `approved: true` → fan-out → rapport final.
