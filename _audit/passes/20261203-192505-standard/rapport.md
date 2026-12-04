# Rapport d’audit

Projet : `clarisse-de-suremain-maquette` · 03/12/2026 20:43:43 · 19 min · 11 page(s) · audit standard

## Résumé

- Statut : **15 échec(s)**
- Passe : `20261203-192505-standard` · version ?v=1
- Échecs : **15**
- À regarder : **87**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (121), balayage (10), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (16), liens vers la page en cours (10), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (15), souris immobile (2), vitesse (10), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-191847-rapide | rapide | toutes | toutes | 12 | 13 | 1 | échecs |
| **20261203-192505-standard** (celle-ci) | standard | toutes | toutes | 15 | 87 | 1 | échecs |

## Échecs

### textes qui se chevauchent (6)

- **textes qui se chevauchent** — `/domaine` — div.conteneur.dt-grille > div.dt-texte > p.dt-chiffre:nth-of-type(2) > span.dt-nombre:nth-of-type(1) « 2.5 » — avec section#debut > div.conteneur.dt-grille > div.dt-texte > h1.dt-titre « Two and a half hectares » _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/domaine` — div.conteneur.dt-grille > div.dt-texte > p.dt-chiffre:nth-of-type(2) > span.dt-unite:nth-of-type(2) « ha » — avec section#debut > div.conteneur.dt-grille > div.dt-texte > h1.dt-titre « Two and a half hectares » _(390×844 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +3)_
- **textes qui se chevauchent** — `/domaine` — section#debut > div.conteneur.dt-grille > div.dt-texte > p.surtitre:nth-of-type(1) « THE DOMAINE » — avec div.conteneur.dt-grille > div.dt-texte > p.dt-chiffre:nth-of-type(2) > span.dt-nombre:nth-of-type(1) « 2.5 » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/fr/domaine` — div.conteneur.dt-grille > div.dt-texte > p.dt-chiffre:nth-of-type(2) > span.dt-nombre:nth-of-type(1) « 2,5 » — avec section#debut > div.conteneur.dt-grille > div.dt-texte > h1.dt-titre « Deux hectares et demi » _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/fr/domaine` — div.conteneur.dt-grille > div.dt-texte > p.dt-chiffre:nth-of-type(2) > span.dt-unite:nth-of-type(2) « ha » — avec section#debut > div.conteneur.dt-grille > div.dt-texte > h1.dt-titre « Deux hectares et demi » _(390×844 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +3)_
- **textes qui se chevauchent** — `/fr/domaine` — section#debut > div.conteneur.dt-grille > div.dt-texte > p.surtitre:nth-of-type(1) « LE DOMAINE » — avec div.conteneur.dt-grille > div.dt-texte > p.dt-chiffre:nth-of-type(2) > span.dt-nombre:nth-of-type(1) « 2,5 » _(1920×1080 normal)_

### photo faible affichée en grand (4)

- **photo faible affichée en grand** — `/domaine` — div.conteneur.bio-d-grille > figure.media.bio-d-media > picture > img « A sample of red wine drawn with a pipette » — pipette (4/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/fr/domaine` — div.conteneur.bio-d-grille > figure.media.bio-d-media > picture > img « Un échantillon de vin rouge tiré à la pipette » — pipette (4/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/fr/vins` — div.fiche-visuel:nth-of-type(1) > figure.media.fiche-media > picture > img « Monthelie « Les Sous Cours » 2024 » — monthelie-sous-cours (3/5, faible, 48 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/vins` — div.fiche-visuel:nth-of-type(1) > figure.media.fiche-media > picture > img « Monthelie « Les Sous Cours » 2024 » — monthelie-sous-cours (3/5, faible, 48 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/fr/domaine` — div.conteneur.dt-grille > div.dt-texte > p.dt-actions:nth-of-type(4) > a.bouton « Demander une visite » _(320×568 normal, 320×568 sansJs)_

### débordement horizontal (4)

- **débordement horizontal** — `/fr/ou-trouver` — page large de 361 px — largeurs : 320, 360 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/fr/visites` — page large de 336 px — largeurs : 320 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/ou-trouver` — page large de 361 px — largeurs : 320, 360 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/visites` — page large de 336 px — largeurs : 320 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `fr/visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (73)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#maranges > figure.media.maranges-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaine` — section#debut > figure.media.dt-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaine` — section#terroir > div.conteneur.terroir-grille > figure.media.terroir-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr` — section#maranges > figure.media.maranges-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/domaine` — section#debut > figure.media.dt-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/domaine` — section#terroir > div.conteneur.terroir-grille > figure.media.terroir-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(1) > p.adresse-pays « DANEMARK · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(2) > p.adresse-pays « FRANCE · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(3) > p.adresse-pays « FRANCE · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(4) > p.adresse-pays « FRANCE · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(5) > p.adresse-pays « FRANCE · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(6) > p.adresse-pays « FRANCE · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(7) > p.adresse-pays « AUSTRALIE · OCÉANIE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(8) > p.adresse-pays:nth-of-type(1) « ÉTATS-UNIS · AMÉRIQUE DU NORD » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(9) > p.adresse-pays « BRÉSIL · AMÉRIQUE DU SUD » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(10) > p.adresse-pays « CHINE · ASIE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(11) > p.adresse-pays:nth-of-type(1) « JAPON · ASIE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses.fx-fini > li.adresse:nth-of-type(12) > p.adresse-pays:nth-of-type(1) « TAÏWAN · ASIE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses > li.adresse:nth-of-type(1) > p.adresse-pays « DANEMARK · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses > li.adresse:nth-of-type(2) > p.adresse-pays « FRANCE · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses > li.adresse:nth-of-type(3) > p.adresse-pays « FRANCE · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses > li.adresse:nth-of-type(4) > p.adresse-pays « FRANCE · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses > li.adresse:nth-of-type(5) > p.adresse-pays « FRANCE · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/ou-trouver` — div.conteneur > ul.adresses > li.adresse:nth-of-type(6) > p.adresse-pays « FRANCE · EUROPE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- … et 48 autres (rapport.json)

### premier écran : information clé hors de l’écran (4)

- **premier écran : information clé hors de l’écran** — `/domaine` — div.conteneur.dt-grille > div.dt-texte > p.dt-actions:nth-of-type(4) > span.dt-info « First parcels in 2019 » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/fr/domaine` — div.conteneur.dt-grille > div.dt-texte > p.dt-actions:nth-of-type(4) > span.dt-info « Premières parcelles en 2019 » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/fr/vins` — section#debut > div.vt-texte > ul.vt-infos « Prix sur demande Millésimes 2023 à 2025 » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/fr/visites` — section#debut > div.vi-texte:nth-of-type(1) > p.vi-infos:nth-of-type(4) « domaine@clarissedesuremain.fr Pas de visite sans r » _(320×568 normal, 320×568 sansJs)_

### section sans visuel (8)

- **section sans visuel** — `/domaine` — section#passeurs « THOSE WHO PASSED IT ON Four names behind the wines » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/fr/domaine` — section#passeurs « CEUX QUI ONT TRANSMIS Quatre noms derrière les vin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/fr/ou-trouver` — section#liste « Cavistes et importateurs Tous les pays Danemark 1  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/fr/vins` — section#pro « IMPORTATEURS ET DISTRIBUTEURS Travailler avec le d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/fr/visites` — section#formulaire « Votre demande Objet Une visite et une dégustation  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/ou-trouver` — section#liste « Stockists and importers All countries Denmark 1 Fr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/vins` — section#pro « IMPORTERS AND DISTRIBUTORS Working with the domain » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/visites` — section#formulaire « Your request Subject A visit and tasting Availabil » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 9 étape(s) notée(s), 43 min de travail pour 95 min de budget, 10 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /domaine, /ou-trouver, /vins.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2589 ms depuis le premier octet
- Ouverture /domaine (1366×768) : 2457 ms depuis le premier octet
- Ouverture /ou-trouver (1366×768) : 2469 ms depuis le premier octet
- Ouverture /vins (1366×768) : 2441 ms depuis le premier octet
- film de l'ouverture /vins 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2573 ms depuis le premier octet
- Ouverture /domaine (390×844) : 2422 ms depuis le premier octet
- Ouverture /ou-trouver (390×844) : 2449 ms depuis le premier octet
- Ouverture /vins (390×844) : 2431 ms depuis le premier octet
- bords de l’écran /vins 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 449 images d’intro, 9 de voile et 112 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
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
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 437, tâche la plus longue 0 ms
- Fluidité /domaine 1366×768 (molette) : 0 % d'images lentes sur 226, tâche la plus longue 0 ms
- Fluidité /ou-trouver 1366×768 (molette) : 0 % d'images lentes sur 135, tâche la plus longue 0 ms
- Fluidité /vins 1366×768 (molette) : 0 % d'images lentes sur 216, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1430, tâche la plus longue 0 ms
- Fluidité /domaine 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /ou-trouver 390×844 (doigt) : 0 % d'images lentes sur 1353, tâche la plus longue 0 ms
- Fluidité /vins 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /domaine 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /ou-trouver 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /vins 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /domaine 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /ou-trouver 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /vins 390×844 : 3 section(s) sur 3 bougent au défilement
- Vitesse / : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /domaine : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /fr : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /fr/domaine : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /fr/ou-trouver : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /fr/vins : 0.27 s de calcul au chargement (téléphone ralenti).
- Vitesse /fr/visites : 0.27 s de calcul au chargement (téléphone ralenti).
- Vitesse /ou-trouver : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /vins : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /visites : 0.26 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/domaine,/fr/domaine,/fr/vins,/vins,/fr/ou-trouver,/fr/visites,/ou-trouver,/visites --seulement=fichiers,mesures
```
