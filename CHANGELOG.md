# Journal des versions — 🐾 La Patte Griffue

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/) · versionnage sémantique.

## [4.0.0] — 2026-07-15 — Première version publique

Première publication open source (licence MIT). La méthode est le fruit de trois
itérations internes (voir « Lignée interne » ci-dessous) ; cette version 4.0 la
rend **autonome, documentée et reproductible** pour tout le monde.

### Ajouté
- **Skill Claude Code `patte-griffue`** *(version expérimentale)* — la méthode en « chemin
  facile » : orchestration en langage naturel, installable en copie manuelle ou via
  marketplace (dossier `.claude-plugin/`).
- README d'accueil **refondu** : bloc d'orientation, prérequis explicites (moteur agentique
  + budget) et mise en avant du run d'exemple avec **tableau de bord visuel**.
- Diagramme du pipeline (3 vagues).
- **Exemple complet browsable** : un vrai run « Sécuriser un MacBook » (`EXEMPLE/`).
- Licence **MIT**.
- Configuration externe par gabarit `config.example.json` (à copier en `config.json`).

### Modifié / durci
- Garde-fous d'exploration : contenu **public uniquement**, jamais d'URL forgée,
  aucun contournement d'auth/paywall/captcha.
- Extraction limitée au **bloc principal** ; **citation** et **justification** obligatoires.
- Comptage par **origines indépendantes** (IDs `Oxx`) — anti-syndication.

### Sécurité
- Dépersonnalisation complète (aucun chemin ni identité personnels).
- `.gitignore` : les sorties de runs et la config « live » ne sont jamais publiées.

---

## Lignée interne (R&D, avant publication)

- **v3.0 — « Durcissement »** — garde-fous d'exploration, formats stricts
  (citation/justification), IDs d'origine + correctif du comptage, configuration
  externe, `review-plan` sûr par défaut.
- **v2.0 — « Arbor Upgrade »** — indépendance des origines, profils de budget,
  tableau de bord + barre de promotion, contrat + porte de confirmation, mémoire
  inter-runs, ledger/reprise. *Inspiration : projet **Arbor** (Renmin University of
  China / Microsoft Research).*
- **v1.1** — recoupement + statut « Corroboré (externe) », relance ciblée,
  cadrage « aucun thème sacrifié ».
- **v1.0** — orchestration multi-agents en 3 vagues (découverte → extraction →
  vérification) + synthèse sourcée.
