# Rapport d’audit

Projet : `clarisse-de-suremain-maquette` · 03/12/2026 20:55:08 · 10 min · 11 page(s) · audit complet (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261203-194449-complet-partiel` · version ?v=1
- Échecs : **8**
- À regarder : **21**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (429), balayage (10)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-191847-rapide | rapide | toutes | toutes | 12 | 13 | 1 | échecs |
| 20261203-192505-standard | standard | toutes | toutes | 15 | 87 | 1 | échecs |
| **20261203-194449-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran | 8 | 21 | 0 | échecs |

## Échecs

### texte coupé (4)

- **texte coupé** — `/` — section#pipette > div.pipette-collant > div.pipette-fiches:nth-of-type(3) > p.pipette-note « The range changes with each vintage, and quantitie » — coupé par section#pipette > div.pipette-collant « THE RANGE · VINTAGES 2023 TO 2025 Six wines, drawn » _(1000×560 normal, 1000×560 sansWebgl)_
- **texte coupé** — `/` — div.pipette-collant > div.pipette-fiches:nth-of-type(3) > p.pipette-note > a.lien-fleche « See the six wines » — coupé par section#pipette > div.pipette-collant « THE RANGE · VINTAGES 2023 TO 2025 Six wines, drawn » _(1000×560 normal, 1000×560 sansWebgl)_
- **texte coupé** — `/fr` — section#pipette > div.pipette-collant > div.pipette-fiches:nth-of-type(3) > p.pipette-note « La gamme change à chaque millésime et les quantité » — coupé par section#pipette > div.pipette-collant « LA GAMME · MILLÉSIMES 2023 À 2025 Six vins, tirés  » _(1000×560 normal, 1000×560 sansWebgl)_
- **texte coupé** — `/fr` — div.pipette-collant > div.pipette-fiches:nth-of-type(3) > p.pipette-note > a.lien-fleche « Voir les six vins » — coupé par section#pipette > div.pipette-collant « LA GAMME · MILLÉSIMES 2023 À 2025 Six vins, tirés  » _(1000×560 normal, 1000×560 sansWebgl)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > ul.hero-infos « Visits by appointment only Certified organic (EU) » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/fr` — section#debut > div.hero-texte:nth-of-type(1) > ul.hero-infos « Visites sur rendez-vous uniquement Certifié bio (U » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/domaine` — div.conteneur.dt-grille > div.dt-texte > p.dt-chiffre:nth-of-type(2) > span.dt-nombre:nth-of-type(1) « 2.5 » — avec section#debut > div.conteneur.dt-grille > div.dt-texte > h1.dt-titre « Two and a half hectares » _(375×667 normal, 390×844 normal, 768×1024 normal, 1024×768 normal, 1280×720 normal, 1000×560 normal, +27)_
- **textes qui se chevauchent** — `/fr/domaine` — div.conteneur.dt-grille > div.dt-texte > p.dt-chiffre:nth-of-type(2) > span.dt-nombre:nth-of-type(1) « 2,5 » — avec section#debut > div.conteneur.dt-grille > div.dt-texte > h1.dt-titre « Deux hectares et demi » _(375×667 normal, 390×844 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, +27)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `fr/visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `visites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (9)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#maranges > figure.media.maranges-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaine` — section#debut > figure.media.dt-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaine` — section#terroir > div.conteneur.terroir-grille > figure.media.terroir-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr` — section#maranges > figure.media.maranges-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/domaine` — section#debut > figure.media.dt-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/domaine` — section#terroir > div.conteneur.terroir-grille > figure.media.terroir-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/fr/visites` — section#debut > div.vi-visuel:nth-of-type(2) > figure.media.vi-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/visites` — section#debut > div.vi-visuel:nth-of-type(2) > figure.media.vi-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > ul.hero-infos « Visits by appointment only Certified organic (EU) » _(844×390 sansJs)_
- **premier écran : information clé hors de l’écran** — `/fr` — section#debut > div.hero-texte:nth-of-type(1) > ul.hero-infos « Visites sur rendez-vous uniquement Certifié bio (U » _(844×390 sansJs)_

### section sans visuel (8)

- **section sans visuel** — `/domaine` — section#passeurs « THOSE WHO PASSED IT ON Four names behind the wines » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/fr/domaine` — section#passeurs « CEUX QUI ONT TRANSMIS Quatre noms derrière les vin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/fr/ou-trouver` — section#liste « Cavistes et importateurs Tous les pays Danemark 1  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/fr/vins` — section#pro « IMPORTATEURS ET DISTRIBUTEURS Travailler avec le d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 1024×768 normal, 768×1024 normal, +33)_
- **section sans visuel** — `/fr/visites` — section#formulaire « Votre demande Objet Une visite et une dégustation  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/ou-trouver` — section#liste « Stockists and importers All countries Denmark 1 Fr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/vins` — section#pro « IMPORTERS AND DISTRIBUTORS Working with the domain » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/visites` — section#formulaire « Your request Subject A visit and tasting Availabil » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 9 étape(s) notée(s), 43 min de travail pour 95 min de budget, 10 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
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

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/domaine,/fr,/fr/domaine --seulement=fichiers,mesures
```
