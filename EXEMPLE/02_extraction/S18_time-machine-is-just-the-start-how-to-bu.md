# Source S18 — Extraction

- **URL** : https://eshop.macsales.com/blog/98395-time-machine-is-just-the-start-how-to-build-a-bulletproof-3-2-1-mac-backup-plan/
- **Origine primaire** : OWC (Other World Computing) — contenu original produit par le constructeur/vendeur OWC, publié sur son blog Rocket Yard. Auteur : « OWC Wayne G ». Il s'agit de contenu propriétaire (pas de syndication d'agence de presse), à finalité éditoriale ET commerciale (vente de disques OWC).
- **Date de consultation** : 2026-06-19
- **Date de publication** : 15 avril 2026
- **Fiabilité héritée** : B
- **Statut** : OK
- **Facette** : Chiffrement, sauvegardes et confidentialité des données

## Faits extraits

### S18-01 — Time Machine conserve un historique multi-échelle de sauvegardes
Time Machine garde des sauvegardes horaires sur 24 h, quotidiennes sur un mois et hebdomadaires au-delà.
> « hourly backups for the past 24 hours, daily backups for the past month, and weekly backups for all previous months »

### S18-02 — Time Machine seul ne suffit pas
Une seule sauvegarde Time Machine n'offre pas de redondance physique et est donc insuffisante.
> « Time Machine alone isn't enough »

### S18-03 — Stratégie de sauvegarde 3-2-1
La règle 3-2-1 : 3 copies totales des données, 2 sur des types de support/disques différents, 1 hors site (ou dans le cloud).
> « **3** total copies of your data » / « **2** stored on different types of media or drives » / « **1** stored offsite (or in the cloud) »

### S18-04 — Justification du 3-2-1 : aucune panne unique ne détruit les 3 copies
La force du 3-2-1 est qu'aucune défaillance ne peut atteindre les trois copies simultanément.
> « No single failure can touch all three copies at once »

### S18-05 — Chiffrer la sauvegarde Time Machine (surtout pour les portables)
Lors de la configuration de Time Machine, activer « Encrypt Backup » est fortement recommandé, en particulier pour les ordinateurs portables.
> « Optionally enable **Encrypt Backup**—highly recommended, especially for laptops »

### S18-06 — Configuration de Time Machine via les Réglages Système
Time Machine se configure en connectant un disque externe puis via Réglages Système > Général > Time Machine > Ajouter un disque de sauvegarde ; les sauvegardes démarrent et se poursuivent automatiquement.
> « Time Machine combines the convenience of set-it-and-forget functionality with granular restore capabilities. »

### S18-07 — Dimensionnement du disque de sauvegarde
Apple recommande un disque Time Machine d'au moins le double de la capacité interne du Mac ; un ratio de 2 à 3x offre une marge plus confortable.
> « your Time Machine drive be at least twice the size of your Mac's internal storage » / « A 2–3x ratio gives you a more comfortable buffer »

### S18-08 — macOS gère plusieurs disques Time Machine en rotation
macOS prend en charge plusieurs disques Time Machine et alterne automatiquement entre eux.
> « macOS supports multiple Time Machine drives and will rotate between them automatically »

### S18-09 — Clone amorçable comme deuxième copie physique
Un clone amorçable est une copie complète et exacte du disque interne du Mac : fichiers, système d'exploitation complet, applications et réglages.
> « A bootable clone is a complete, exact copy of your Mac's internal drive: files, the full operating system, apps, and settings »

### S18-10 — Séparation physique de la deuxième copie
La deuxième sauvegarde doit être conservée physiquement séparée de la première, idéalement dans un lieu physique complètement différent.
> « keep this second drive physically separate from your first. Ideally this means in a completely different physical location »

### S18-11 — Le RAID n'est pas une vraie sauvegarde
Le RAID ne constitue pas une sauvegarde à part entière.
> « RAID is not a true backup »

### S18-12 — RAID 0 n'offre aucune redondance
Le RAID 0 (striping) n'offre aucune redondance car l'unité agit comme un seul disque.
> « offers no redundancy whatsoever because the unit acts as a single drive »

### S18-13 — RAID 1 ne protège pas contre suppression, corruption, vol ou incendie
Le RAID 1 (mirroring) apporte de la redondance mais ne protège pas contre la suppression accidentelle de fichiers, la corruption logicielle, le vol ou un incendie.
> « doesn't protect you from accidental file deletion, software corruption, theft, or something like a fire that takes out everything on your desk »

### S18-14 — Toute config RAID compte pour une seule copie dans le 3-2-1
Quelle que soit la configuration, un RAID compte comme une seule copie des données dans le plan 3-2-1 ; c'est une « armure » pour la sauvegarde, pas un remplacement de la stratégie.
> « still count as one copy of your data » / « Think of RAID as armor for your backup, not a replacement for the strategy itself »

### S18-15 — Backblaze recommandé comme sauvegarde cloud (3e copie)
Backblaze est présenté comme la référence pour les utilisateurs Mac individuels ; il sauvegarde en continu tout le Mac en arrière-plan et conserve 30 jours d'historique de versions de chaque fichier (protection contre rançongiciels et suppressions tardives).
> « **Backblaze** is the gold standard for individual Mac users » / « backs up your entire Mac continuously in the background » / « maintains 30 days of version history on every file »

### S18-16 — Alternative cloud : Backblaze B2 + Arq Backup
On peut synchroniser l'historique complet de Time Machine hors site via le stockage cloud Backblaze B2 associé à un outil tiers comme Arq Backup.
> « Backblaze B2 cloud storage paired with a third-party tool like **Arq Backup** »

### S18-17 — Le plan 3-2-1 complet protège contre tout désastre unique
Avec un plan 3-2-1 complet en place, aucun désastre unique ne peut entraîner une perte totale de données.
> « With the full 3-2-1 plan in place, no single disaster takes you down. Ever. »

## Note sur le biais perçu et signes de reprise/syndication
- **Biais commercial marqué** : contenu produit par OWC, un vendeur de disques et accessoires Mac. L'article promeut des produits de marque OWC (Mercury Elite Pro, StudioStack, Gemini, Express 1M2/4M2, Envoy Pro Elektron, Envoy Pro mini) et recommande des services tiers spécifiques (Backblaze, Arq). Les recommandations de dimensionnement et de stratégie servent aussi à orienter l'achat de matériel. À traiter comme source orientée « vendeur ».
- **Biais de cadrage** : focalisation sur la sauvegarde/redondance physique (cœur de métier d'OWC) plutôt que sur la sécurité au sens large (mots de passe, MDP, 2FA, antivirus, etc.).
- **Reprise/syndication** : aucun signe de syndication d'agence de presse. Contenu original OWC, signé en interne (« OWC Wayne G »). La règle « 3-2-1 » est un concept de l'industrie largement répandu (non propre à OWC), mais l'article ne cite pas de source externe pour ce concept.
