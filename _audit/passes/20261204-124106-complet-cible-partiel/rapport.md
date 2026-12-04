# Rapport d’audit

Projet : `clarisse-de-suremain-maquette` · 04/12/2026 13:47:04 · 6 min · 6 page(s) · audit complet ciblé sur /,/fr,/fr/vins,/vins,/fr/ou-trouver,/ou-trouver (étapes : fichiers, mesures)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261204-124106-complet-cible-partiel` · version ?v=2
- Échecs : **2**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (234), balayage (6)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-120206-complet | complet | toutes | toutes | 18 | 13 | 1 | échecs |
| **20261204-124106-complet-cible-partiel** (celle-ci) | complet | /,/fr,/fr/vins,/vins,/fr/ou-trouver,/ou-trouver | fichiers, mesures | 2 | 6 | 0 | échecs |

## Échecs

### débordement horizontal (2)

- **débordement horizontal** — `/fr/vins` — page large de 325 px — largeurs : 320 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/vins` — page large de 325 px — largeurs : 320 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `fr/visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > ul.hero-infos « Visits by appointment only Certified organic (EU) » _(844×390 sansJs)_
- **premier écran : information clé hors de l’écran** — `/fr` — section#debut > div.hero-texte:nth-of-type(1) > ul.hero-infos « Visites sur rendez-vous uniquement Certifié bio (U » _(844×390 sansJs)_

### section sans visuel (2)

- **section sans visuel** — `/fr/vins` — section#pro « IMPORTATEURS ET DISTRIBUTEURS Travailler avec le d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 1024×768 normal, 768×1024 normal, +33)_
- **section sans visuel** — `/vins` — section#pro « IMPORTERS AND DISTRIBUTORS Working with the domain » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 1024×768 normal, 768×1024 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 3 étape(s) notée(s), 10 min de travail, 0 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/fr/vins,/vins --seulement=fichiers,mesures
```
