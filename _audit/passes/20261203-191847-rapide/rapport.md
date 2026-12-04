# Rapport d’audit

Projet : `clarisse-de-suremain-maquette` · 03/12/2026 20:23:39 · 5 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **12 échec(s)**
- Passe : `20261203-191847-rapide` · version ?v=1
- Échecs : **12**
- À regarder : **13**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (13), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (15), souris immobile (1), vitesse (1), captures (1)

## Échecs

### texte coupé (2)

- **texte coupé** — `/` — section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre > span.hero-ligne:nth-of-type(1) « Clarisse » — coupé par section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre « Clarisse de Suremain » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/` — section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre > span.hero-ligne.hero-ligne--2:nth-of-type(2) « de Suremain » — coupé par section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre « Clarisse de Suremain » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### texte sous 12 px (1)

- **texte sous 12 px** — `/` — div.pipette-fiches:nth-of-type(3) > article.pf.est-courant:nth-of-type(1) > h3.pf-nom > span.pf-an « 2024 » — 10.8 px _(844×390 normal)_

### textes qui se chevauchent (7)

- **textes qui se chevauchent** — `/` — figure.pays-carte > div.carte.carte--sombre > ul.carte-noms > li.carte-nom.carte-nom--france:nth-of-type(2) « France » — avec figure.pays-carte > div.carte.carte--sombre > ul.carte-noms > li.carte-nom.carte-nom--etats-unis:nth-of-type(4) « United States » _(844×390 normal)_
- **textes qui se chevauchent** — `/` — div.pipette-tete:nth-of-type(1) > ol.pipette-index > li.est-courant:nth-of-type(1) > span.pi-nom:nth-of-type(2) « Pernand-Vergelesses » — avec div.pipette-tete:nth-of-type(1) > ol.pipette-index > li.est-courant:nth-of-type(1) > span.pi-an:nth-of-type(3) « 2024 » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.pipette-tete:nth-of-type(1) > ol.pipette-index > li:nth-of-type(2) > span.pi-nom:nth-of-type(2) « Maranges blanc » — avec div.pipette-tete:nth-of-type(1) > ol.pipette-index > li:nth-of-type(2) > span.pi-an:nth-of-type(3) « 2023 » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.pipette-tete:nth-of-type(1) > ol.pipette-index > li:nth-of-type(3) > span.pi-nom:nth-of-type(2) « Arpète » — avec div.pipette-tete:nth-of-type(1) > ol.pipette-index > li:nth-of-type(3) > span.pi-an:nth-of-type(3) « 2025 » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.pipette-tete:nth-of-type(1) > ol.pipette-index > li:nth-of-type(4) > span.pi-nom:nth-of-type(2) « Monthelie 1er Cru « Les Clous » » — avec div.pipette-tete:nth-of-type(1) > ol.pipette-index > li:nth-of-type(4) > span.pi-an:nth-of-type(3) « 2024 » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.pipette-tete:nth-of-type(1) > ol.pipette-index > li:nth-of-type(5) > span.pi-nom:nth-of-type(2) « Monthelie « Les Sous Cours » » — avec div.pipette-tete:nth-of-type(1) > ol.pipette-index > li:nth-of-type(5) > span.pi-an:nth-of-type(3) « 2024 » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.pipette-tete:nth-of-type(1) > ol.pipette-index > li:nth-of-type(6) > span.pi-nom:nth-of-type(2) « Les Noces » — avec div.pipette-tete:nth-of-type(1) > ol.pipette-index > li:nth-of-type(6) > span.pi-an:nth-of-type(3) « 2023 » _(320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > ul.hero-infos « Visits by appointment only Certified organic (EU) » _(390×844 sansJs)_

### contraste sur image (1)

- **contraste sur image** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.surtitre.hero-sur:nth-of-type(1) « DOMAINE IN BURGUNDY · SAMPIGNY-LÈS-MARANGES » — 3.52:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `fr/visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — _audit/journal.json absent (modèle : journal.exemple.json) : heure de chaque étape, attentes, modules, audit

### texte de contenu sous 13 px (ordinateur) (8)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.surtitre.hero-sur:nth-of-type(1) « DOMAINE IN BURGUNDY · SAMPIGNY-LÈS-MARANGES » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#pipette > div.pipette-collant > div.pipette-tete:nth-of-type(1) > p.surtitre « THE RANGE · VINTAGES 2023 TO 2025 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#maranges > figure.media.maranges-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#maranges > div.conteneur.maranges-grille > figure.cote > figcaption.cote-titre « THE CÔTE DE BEAUNE, NORTH TO SOUTH » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#bio > div.conteneur.bio-grille > div.bio-texte > p.surtitre:nth-of-type(1) « IN THE VINES AND IN THE CELLAR » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#pays > div.conteneur.pays-grille > div.pays-texte > p.surtitre:nth-of-type(1) « WHERE TO FIND THE WINES » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — figure.pays-carte > div.carte.carte--sombre > ul.carte-noms > li.carte-nom.carte-nom--etats-unis:nth-of-type(4) « United States » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#visite > div.conteneur.appel-grille > div.appel-carte > p.surtitre:nth-of-type(1) « SAMPIGNY-LÈS-MARANGES » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > ul.hero-infos « Visits by appointment only Certified organic (EU) » _(320×568 sansJs)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — figure.cote — la-cote : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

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
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2595 ms depuis le premier octet
- Ouverture / (390×844) : 2597 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 95 images d’intro, 2 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 430, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1432, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.56 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/ --seulement=fichiers,mesures
```
