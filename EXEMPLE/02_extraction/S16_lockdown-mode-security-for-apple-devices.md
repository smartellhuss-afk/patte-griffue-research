# Extraction S16 — Lockdown Mode security for Apple devices

- **URL** : https://support.apple.com/en-lamr/guide/security/sec2437264f0/web
- **ORIGINE primaire** : Apple Inc. (constructeur). Page issue de l'« Apple Platform Security Guide » publié et maintenu par Apple. Contenu produit directement par le fabricant des appareils ; pas de syndication ni de reprise tierce.
- **Date de consultation** : 2026-06-19
- **Fiabilité héritée** : A
- **Statut** : OK
- **Facette** : Sécurité physique, perte/vol et usage en mobilité

> Remarque de cadrage : la page traite spécifiquement du **Lockdown Mode** (Mode Isolement), une fonction de durcissement extrême contre les menaces numériques sophistiquées. Elle n'est que partiellement rattachée à la facette « sécurité physique / perte-vol » au sens strict ; elle relève surtout de la réduction de surface d'attaque logicielle pour utilisateurs ciblés. Les faits extraits restent pertinents pour « protéger sa machine et ses données » en mobilité (utilisateur à risque, déplacements). Les rubriques voisines (Activation Lock, FileVault, Find My, Secure Boot, System Integrity Protection) n'apparaissent que comme liens de navigation, sans contenu substantiel sur cette page : non extraites.

## Faits extraits

| ID | Énoncé | Citation d'appui |
|----|--------|------------------|
| S16-01 | Le Lockdown Mode (Mode Isolement) est une protection optionnelle extrême destinée au très petit nombre de personnes susceptibles d'être personnellement ciblées par les menaces numériques les plus sophistiquées, comme le spyware mercenaire ciblé. | « Designed for the very few individuals who, because of who they are or what they do, might be personally targeted by some of the most sophisticated digital threats such as targeted mercenary spyware. » |
| S16-02 | Le Lockdown Mode est disponible sur macOS 13 ou versions ultérieures (ainsi qu'iOS 16, iPadOS 16, watchOS 10 ou ultérieurs) — donc utilisable sur un MacBook récent. | « Lockdown Mode is available in iOS 16, iPadOS 16, macOS 13, watchOS 10, or later. » |
| S16-03 | Des protections supplémentaires sont apportées par le Lockdown Mode à partir de macOS 14 (et iOS 17, iPadOS 17, mises à jour de watchOS 10.1 ou ultérieures) : tenir le système à jour augmente le niveau de protection. | « Additional protections are available in iOS 17, iPadOS 17, macOS 14, and updates to watchOS 10.1, or later. » |
| S16-04 | Le Lockdown Mode procède à des compromis : il augmente la sécurité au détriment de la fonctionnalité, des performances, ou des deux. | « Lockdown Mode makes tradeoffs for increased security at the expense of functionality, performance, or both. » |
| S16-05 | Quand le Lockdown Mode est activé, l'appareil ne fonctionne pas comme d'habitude : certaines apps, sites web et fonctions sont strictement limités pour réduire la surface d'attaque exploitable, et certaines expériences peuvent être totalement indisponibles. | « When Lockdown Mode is turned on, a device doesn't function the way it typically does. To reduce the attack surface that potentially could be exploited, certain apps, websites, and features are strictly limited for security, and some experiences might not be available at all. » |
| S16-06 | Les compromis du Lockdown Mode affectent un ensemble précis de domaines système : services en arrière-plan, connectivité, gestion d'appareil (MDM), FaceTime, Game Center, Mail, Messages, Photos, Safari, Réglages système et WebKit. | « These tradeoffs impact: Background services, Connectivity, Device management, FaceTime, GameCenter, Mail, Messages, Photos, Safari, System Settings, WebKit » |

## Note sur le biais perçu

Source primaire constructeur (Apple). Biais commercial/promotionnel attendu : Apple présente ses propres mécanismes de sécurité, sans comparaison avec des solutions tierces ni mention de limites ou vulnérabilités résiduelles. Le contenu est néanmoins technique, factuel et fait autorité sur le fonctionnement des produits Apple eux-mêmes (fiabilité A justifiée pour décrire les fonctions natives macOS). Le ton « designed for the very few individuals » peut sous-estimer la pertinence de la fonction pour un utilisateur lambda — à pondérer dans la synthèse.

## Signes de reprise / syndication

Aucun signe de syndication ou de reprise tierce. Contenu canonique publié par Apple sur son propre domaine support.apple.com (variante régionale en-lamr = Latin America/anglais). La page renvoie vers l'article grand public « About Lockdown Mode » (support.apple.com/105120) pour la liste détaillée des protections, mais ce contenu détaillé n'est pas présent sur cette page (faits non extraits ici, hors périmètre de l'URL S16).
