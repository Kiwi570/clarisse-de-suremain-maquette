# Rapport d’audit

Projet : `clarisse-de-suremain-maquette` · 04/12/2026 15:35:19 · 19 min · 11 page(s) · audit standard

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261204-141601-standard` · version ?v=3
- Échecs : **0**
- À regarder : **11**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (121), balayage (10), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (16), liens vers la page en cours (10), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (15), souris immobile (4), vitesse (10), captures (1)

## Passes de cette version (?v=3)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-140320-standard | standard | toutes | toutes | 3 | 13 | 8 | échecs |
| **20261204-141601-standard** (celle-ci) | standard | toutes | toutes | 0 | 11 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `fr/visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 3 de donnees/site.json

### section sans visuel (8)

- **section sans visuel** — `/domaine` — section#passeurs « THOSE WHO PASSED IT ON Four names behind the wines » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/fr/domaine` — section#passeurs « CEUX QUI ONT TRANSMIS Quatre noms derrière les vin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/fr/vins` — section#pro « IMPORTATEURS ET DISTRIBUTEURS Travailler avec le d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/fr/visites` — section#formulaire « Votre demande 1 / 3 · Votre demande Votre demande  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/fr/visites` — section#formulaire « Votre demande Votre demande Objet Une visite et un » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/vins` — section#pro « IMPORTERS AND DISTRIBUTORS Working with the domain » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/visites` — section#formulaire « Your request 1 / 3 · Your request Your request Sub » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/visites` — section#formulaire « Your request Your request Subject A visit and tast » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=3
- Audit standard : étapes lourdes sur /, /domaine, /ou-trouver, /vins.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2657 ms depuis le premier octet
- film de l'ouverture / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /domaine (1366×768) : 2460 ms depuis le premier octet
- Ouverture /ou-trouver (1366×768) : 2491 ms depuis le premier octet
- Ouverture /vins (1366×768) : 2437 ms depuis le premier octet
- Ouverture / (390×844) : 2624 ms depuis le premier octet
- Ouverture /domaine (390×844) : 2452 ms depuis le premier octet
- Ouverture /ou-trouver (390×844) : 2465 ms depuis le premier octet
- film de l'ouverture /ou-trouver 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /vins (390×844) : 2415 ms depuis le premier octet
- film de l'ouverture /vins 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /vins 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 404 images d’intro, 9 de voile et 112 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /domaine : aucune section épinglée ou plein écran.
- Tient dans l'écran /fr : aucune section épinglée ou plein écran.
- Tient dans l'écran /fr/domaine : aucune section épinglée ou plein écran.
- Tient dans l'écran /fr/ou-trouver : aucune section épinglée ou plein écran.
- Tient dans l'écran /fr/vins : aucune section épinglée ou plein écran.
- Tient dans l'écran /fr/visites : aucune section épinglée ou plein écran.
- Tient dans l'écran /ou-trouver : aucune section épinglée ou plein écran.
- Tient dans l'écran /vins : aucune section épinglée ou plein écran.
- Tient dans l'écran /visites : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 445, tâche la plus longue 0 ms
- Fluidité /domaine 1366×768 (molette) : 0 % d'images lentes sur 224, tâche la plus longue 0 ms
- Fluidité /ou-trouver 1366×768 (molette) : 0 % d'images lentes sur 179, tâche la plus longue 0 ms
- Fluidité /vins 1366×768 (molette) : 0 % d'images lentes sur 229, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1449, tâche la plus longue 0 ms
- Fluidité /domaine 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /ou-trouver 390×844 (doigt) : 0 % d'images lentes sur 1361, tâche la plus longue 0 ms
- Fluidité /vins 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /domaine 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /ou-trouver 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /vins 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /domaine 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /ou-trouver 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /vins 390×844 : 3 section(s) sur 3 bougent au défilement
- Vitesse / : 0.61 s de calcul au chargement (téléphone ralenti).
- Vitesse /domaine : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /fr : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /fr/domaine : 0.26 s de calcul au chargement (téléphone ralenti).
- Vitesse /fr/ou-trouver : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /fr/vins : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /fr/visites : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /ou-trouver : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /vins : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /visites : 0.33 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
