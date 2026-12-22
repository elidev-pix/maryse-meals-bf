# ADR-001 : SPA React + TypeScript en couches
Statut : accepté (2026-12-22)

## Contexte
Site statique HTML/CSS/JS, carte dupliquée dans le HTML, commandes par WhatsApp sans détail.

## Options
| Option | Pour | Contre |
|---|---|---|
| SPA Vite, sans serveur | hébergement gratuit, simple | carte modifiée par commit, SEO limité |
| Next.js | SEO, routes serveur | complexité inutile à ce stade |
| SPA + API et base | administration des plats | coût et maintenance |

## Décision
SPA Vite. Dépendances à sens unique : `features` → `services` → `domain` ; données dans `data/menu.json`.
Le domaine est pur et testé.

## Conséquences
Modifier un prix = modifier le JSON. Un back-office demandera une API derrière la même interface.
