# Vérification S15 — Require a password after waking your Mac

- **Source** : S15 — https://support.apple.com/guide/mac-help/require-a-password-after-waking-your-mac-mchlp2270/mac
- **Origine** : O1 — Apple Inc. (constructeur/éditeur macOS). Fiabilité héritée : A.
- **Thème registre rattaché** : T21 — Verrouillage écran / mot de passe au réveil.
- **Date de vérification** : 2026-06-19
- **Méthode** : confrontation au registre commun `02b_registre.md` (comptage des ORIGINES éditoriales indépendantes, pas des URL), puis recherche web ciblée pour corroboration externe des affirmations à origine unique.

## Rappel méthodologique critique
S15 fait partie des **11 URL rattachées à une seule origine O1 (Apple)**. Aucune autre page Apple ne « confirme » S15 au sens d'un recoupement : ce serait de la **syndication interne Apple**. Dans le corpus, la SEULE concordance indépendante possible sur ce thème vient d'O2 (ERNW, S04) qui traite du verrouillage de session de façon générale — et non du détail procédural exact de cette page. La majorité des affirmations de S15 sont donc, dans le corpus, des **affirmations Apple à origine unique** nécessitant une corroboration externe.

---

## Tableau de vérification

| Affirmation | Statut | Origines concordantes (corpus) | Sources externes | Sources en conflit | Confiance | Commentaire |
|---|---|---|---|---|---|---|
| **S15-01** — Configurer l'exigence de mot de passe au réveil via Réglages Système > Écran verrouillé (Lock Screen) dans la barre latérale. | Confirmé | O1 (Apple, S15) ; O2 (ERNW, S04-07/S04-08 — verrouillage/économiseur auto, posture concordante sur le principe) | AppleInsider (understanding macOS lock screen options) ; MacMost (Mac Lock Screen Settings) ; iDownloadBlog | — | Élevée | Concordance corpus O1+O2 sur le principe du verrouillage de session ; le chemin exact « System Settings > Lock Screen » est corroboré par plusieurs tiers. Procédure standard, non contestée. |
| **S15-02** — Réglage via le menu déroulant « Require password after screen saver begins or display is turned off », pour choisir le délai. | Corroboré (externe) | O1 (Apple, S15) seul dans le corpus | AppleInsider ; iDownloadBlog ; MacMost — citent le libellé exact du menu et la procédure | — | Élevée | Origine unique corpus (Apple), mais libellé verbatim reproduit à l'identique par plusieurs sources tierces indépendantes. Fait procédural stable. |
| **S15-03** — Le délai avant que le mot de passe soit requis est sélectionnable dans un menu déroulant. | Corroboré (externe) | O1 (Apple, S15) seul | AppleInsider ; MacMost ; iDownloadBlog — options de « Immediately » à « 8 hrs », plus « Never » | — | Élevée | Les valeurs exactes (non confirmées dans l'extraction par refus de fetch verbatim) sont confirmées par les tiers : plage Immédiatement → 8 h + Never. Comble la « limite d'extraction » signalée dans S15. |
| **S15-04** — Verrouiller l'écran n'empêche PAS d'autres personnes d'éteindre/redémarrer le Mac et de se connecter (limite importante). | Corroboré (externe) | O1 (Apple, S15) seul dans le corpus (registre : orphelin notable mais important) | iBoysoft & Macworld (recommandent « log out after inactivity » comme parade) ; OSXDaily (masquer les boutons Veille/Redémarrer/Éteindre du login) ; Tim Nash (comportement restart/logout écran verrouillé) | — | Probable | Affirmation honnête de limite (rare pour une source constructeur). Aucune origine corpus ne la contredit ; les tiers la confirment indirectement en proposant des contournements (auto-logout, masquage des boutons). Confiance « Probable » car les tiers décrivent surtout des parades, pas une réplication textuelle du fait. |
| **S15-05** — Un administrateur peut déverrouiller son propre écran et celui d'un utilisateur standard, mais PAS celui d'un autre administrateur. | Imprécis | O1 (Apple, S15) seul — libellé Apple vérifié verbatim : « unlock the screen for yourself or a standard user, but not for another administrator » | Jamf Community ; OWC/macsales (eshop.macsales) ; Apple Community : décrivent un comportement par défaut DIFFÉRENT de l'économiseur d'écran (« owner or any administrator can unlock the screensaver », via Option-Return ; restreignable par modif de l'authorization database) | Conflit partiel : sources MDM/communauté (Jamf, OWC) sur le déverrouillage d'économiseur d'écran par tout admin | Incertaine | L'extraction reflète FIDÈLEMENT la page Apple (formulation confirmée). MAIS la portée réelle est ambiguë : la règle « pas un autre administrateur » vaut pour l'authentification du panneau Réglages ; pour l'écran de veille/économiseur, plusieurs sources tierces décrivent qu'un admin PEUT en déverrouiller un autre par défaut (règle authdb `use-login-window-ui`). Affirmation à manier avec prudence : vraie telle qu'écrite par Apple, mais incomplète/potentiellement trompeuse hors contexte. |
| **S15-06** — Conseillé d'enregistrer son travail avant de quitter le Mac si l'on utilise des apps sans enregistrement automatique. | Corroboré (externe) | O1 (Apple, S15) seul — confirmé verbatim sur la page (« be sure to save your work before you leave your Mac ») | iDownloadBlog (contexte verrouillage/réveil) ; conséquence directe et logique de S15-04, corroborée par les sources d'auto-logout (iBoysoft, Macworld) | — | Probable | Conseil de bon sens, corollaire de S15-04. Pas de réplication tierce mot-à-mot dédiée, mais cohérent et non contesté. |
| **S15-07** — Renvoi vers : déverrouiller le Mac avec une Apple Watch. | Confirmé | O1 (Apple, S15) — lien interne « Unlock your Mac and approve requests with Apple Watch » vérifié sur la page | XDA Developers ; AllThings.how ; iGeeksBlog ; SimplyMac ; MacDailyNews — décrivent abondamment Auto-Unlock Apple Watch (Mac mi-2013+, macOS 10.13+, iCloud + 2FA + code Watch) | — | Élevée | Fonctionnalité réelle, largement documentée par des tiers indépendants. Le lien existe bien sur la page Apple. |
| **S15-08** — Renvoi vers les « coins actifs » (hot corners) pour actions rapides (ex. déclencher économiseur/verrouillage). | Confirmé | O1 (Apple, S15) — lien interne « Use hot corners on Mac » vérifié sur la page | AppleInsider ; MacMost (réglages écran verrouillé) — documentent les hot corners, dont l'action « Lock Screen » / « Start Screen Saver » | — | Élevée | Fonctionnalité native ancienne et stable, abondamment documentée. Lien présent sur la page Apple. |

---

## Notes de vérification complémentaires

1. **Libellés Apple confirmés verbatim (WebFetch direct, 2026-06-19)** sur la page mchlp2270 :
   - Menu : « Require password after screen saver begins or display is turned off » (→ S15-02 ✔).
   - Admin : « You can use your administrator name and password to unlock the screen for yourself or a standard user, but not for another administrator. » (→ S15-05, formulation exacte ✔).
   - Limite + sauvegarde : « Locking the screen doesn't prevent other users from turning off the Mac, restarting it, and logging in. If you think this could happen, and you use apps that don't automatically save your changes, be sure to save your work before you leave your Mac. » (→ S15-04 + S15-06 ✔).
   - Liens : « Unlock your Mac … with Apple Watch » (S15-07) et « Use hot corners on Mac » (S15-08) ✔.

2. **Comblement de la « limite d'extraction » de S15** : l'extraction n'avait pas pu confirmer les valeurs du menu déroulant. La vérification externe les confirme : de « Immediately » à « 8 hrs », plus « Never » (AppleInsider, MacMost, iDownloadBlog). Confiance Élevée sur l'existence de ces options ; les paliers intermédiaires exacts (5 s / 1 min / 5 min / 1 h…) restent partiellement variables selon versions macOS et non listés exhaustivement par Apple.

3. **Point de vigilance S15-05 (seul vrai bémol de cette source)** : l'affirmation est exacte au mot près par rapport à Apple, mais sa portée pratique diffère selon qu'on parle de l'authentification d'un panneau de Réglages (où « pas un autre administrateur » s'applique) ou du déverrouillage de l'économiseur d'écran (où, par défaut, tout administrateur peut déverrouiller selon Jamf/OWC, comportement modifiable via l'authorization database). À ne pas généraliser. Classée « Imprécis / conflit partiel ».

---

## Synthèse de fiabilité globale de la source S15

**Fiabilité globale : ÉLEVÉE.** S15 est une page de documentation officielle Apple (origine A héritée), purement procédurale et factuelle, sans sur-promesse. Tous les libellés cités dans l'extraction ont été confirmés **verbatim** sur la page elle-même, et les éléments de procédure (chemin Réglages, menu déroulant, options de délai, liens Apple Watch / hot corners) sont **corroborés par de multiples sources tierces indépendantes** (AppleInsider, MacMost, iDownloadBlog, XDA, etc.).

**Bilan des 8 affirmations :**
- Confirmé : 3 (S15-01, S15-07, S15-08)
- Corroboré (externe) : 4 (S15-02, S15-03, S15-04, S15-06)
- Imprécis / conflit partiel : 1 (S15-05)
- Contredit : 0 / Orphelin pur : 0

**Forces** : source primaire légitime ; reconnaissance honnête d'une limite de sécurité (S15-04 — le verrouillage n'empêche pas l'extinction/redémarrage), ce qui réduit le biais de sur-promesse constructeur ; concordance corpus avec O2 (ERNW) sur le principe du verrouillage de session ; corroboration externe large sur tous les points procéduraux.

**Limites** :
- **Origine unique dans le corpus** (O1 Apple) pour le détail procédural : la robustesse repose sur la corroboration externe, pas sur un recoupement multi-origines du corpus. Conformément à l'avertissement méthodologique du registre, ce n'est PAS de la concordance interne Apple qui valide ces faits.
- **S15-05** est l'unique affirmation à manier avec prudence : exacte telle qu'écrite par Apple, mais d'une portée qui peut induire en erreur hors contexte (cas économiseur d'écran / authorization database), avec un conflit partiel relevé côté sources MDM (Jamf, OWC).
- Biais constructeur attendu (mise en avant d'Apple Watch / Lock Screen natif), mais sans incidence sur la véracité factuelle des points vérifiés.

**Conclusion** : source fiable et exploitable telle quelle pour la facette « sécurité physique / verrouillage de session », sous réserve de nuancer S15-05 et de rappeler que la couverture du corpus repose sur Apple seul (corroboration externe = pilier de la confiance ici).
