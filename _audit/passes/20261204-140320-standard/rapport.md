# Rapport d’audit

Projet : `clarisse-de-suremain-maquette` · 04/12/2026 15:13:14 · 10 min · 11 page(s) · audit standard

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261204-140320-standard` · version ?v=3
- Échecs : **3**
- À regarder : **13**
- Non lancé : **8**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (121), balayage (10), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (11)

## Échecs

### débordement horizontal (2)

- **débordement horizontal** — `/` — page large de 1376 px pour un écran de 1366 px _(1366×768 sansJs)_
- **débordement horizontal** — `/fr` — page large de 1376 px pour un écran de 1366 px _(1366×768 sansJs)_

### texte coupé (1)

- **texte coupé** — `/fr` — div.pipette-collant > div.pipette-scene:nth-of-type(2) > figure.media.pipette-fond > figcaption.mention-ia « Illustration générée » — coupé par section#pipette > div.pipette-collant > div.pipette-scene:nth-of-type(2) > figure.media.pipette-fond « Illustration générée » _(320×568 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `fr/visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 3 de donnees/site.json

### section sans visuel (10)

- **section sans visuel** — `/` — section#pipette « THE RANGE · VINTAGES 2023 TO 2025 Six wines, drawn » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal)_
- **section sans visuel** — `/domaine` — section#passeurs « THOSE WHO PASSED IT ON Four names behind the wines » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/fr` — section#pipette « LA GAMME · MILLÉSIMES 2023 À 2025 Six vins, tirés  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal)_
- **section sans visuel** — `/fr/domaine` — section#passeurs « CEUX QUI ONT TRANSMIS Quatre noms derrière les vin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/fr/vins` — section#pro « IMPORTATEURS ET DISTRIBUTEURS Travailler avec le d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/fr/visites` — section#formulaire « Votre demande 1 / 3 · Votre demande Votre demande  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/fr/visites` — section#formulaire « Votre demande Votre demande Objet Une visite et un » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/vins` — section#pro « IMPORTERS AND DISTRIBUTORS Working with the domain » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/visites` — section#formulaire « Your request 1 / 3 · Your request Your request Sub » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/visites` — section#formulaire « Your request Your request Subject A visit and tast » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

## Non lancé

- **parcours:liens** : page.evaluate: Target page, context or browser has been closed
- **parcours:hauteur** : browser.newContext: Target page, context or browser has been closed
- **ecran** : browser.newContext: Target page, context or browser has been closed
- **fluidite** : browser.newContext: Target page, context or browser has been closed
- **mouvement** : browser.newContext: Target page, context or browser has been closed
- **vitesse** : browser.newContext: Target page, context or browser has been closed
- **captures** : browser.newContext: Target page, context or browser has been closed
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
- Ouverture / (1366×768) : 2625 ms depuis le premier octet
- Ouverture /domaine (1366×768) : 2452 ms depuis le premier octet
- film de l'ouverture /domaine 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /ou-trouver (1366×768) : 2503 ms depuis le premier octet
- Ouverture /vins (1366×768) : 2451 ms depuis le premier octet
- Ouverture / (390×844) : 2636 ms depuis le premier octet
- Ouverture /domaine (390×844) : 2437 ms depuis le premier octet
- film de l'ouverture /domaine 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /ou-trouver (390×844) : 2475 ms depuis le premier octet
- film de l'ouverture /ou-trouver 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /vins (390×844) : 2439 ms depuis le premier octet
- Bords de l’écran : 400 images d’intro, 10 de voile et 110 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours,ecran,fluidite,mouvement,vitesse,captures
```
