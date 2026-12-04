# Domaine Clarisse de Suremain · maquette

Maquette du site du Domaine Clarisse de Suremain (Sampigny-lès-Maranges, Côte de Beaune), en anglais (par défaut) et en français.
Direction « À la pipette » : la cave, brun de cave et chêne, l'or de la corde du logo, Gloock et Schibsted Grotesk.

- En ligne : https://clarisse-de-suremain-maquette.vercel.app (non indexée : `noindex`)
- Pages : accueil, Les vins, Le domaine, Où trouver, Visites et contact, 404.
- Le moment de l'accueil : la pipette tire les six cuvées une à une, au défilement (`data-moment`, section `#pipette`).

## Structure

Site statique généré : les textes sont dans `donnees/textes/en.json` et `fr.json`, les vins dans `donnees/vins.json`,
les cavistes et importateurs dans `donnees/pays.json`. Les pages se génèrent avec `node outils/generer.mjs`
(ne jamais modifier les `.html` à la main). Effets propres au domaine : `assets/js/site.js`. Style : `assets/css/site.css`.
Images : `plan-images.json` et le pipeline de la bibliothèque (variantes WebP dans `assets/images/`).

## À fournir par le domaine (à compléter)

| Élément | Où | Remarque |
|---|---|---|
| Mentions légales | pied de page | éditeur, directeur de publication, SIRET, n° d'accise ou d'entrepositaire agréé si besoin |
| Hébergeur | mentions légales | Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 3 décembre 2026) |
| Politique de confidentialité | pied de page, formulaire de Visites et contact | usage des données du formulaire (RGPD) |
| Numéro de téléphone | pied de page, barre du téléphone, menu | le site actuel n'affiche que « +33 » : retiré de la maquette, l'e-mail le remplace |
| Code de l'organisme certificateur bio (FR-BIO-xx) et mention « Agriculture UE » | à côté du logo bio UE (accueil, Le domaine, pied de page) | obligatoire avec le logo biologique européen |
| Prix ou tarifs professionnels | Les vins | aucun prix sur le site actuel : « Prix sur demande » partout |
| Élevage de chaque vin (fût, cuve, durée) | Les vins, le moment de l'accueil | le dessin montre des fûts : à confirmer ou à ajuster |
| Appellation de l'Arpète et des Noces | Les vins | le site actuel ne la donne pas : « Bourgogne » affiché, à confirmer |
| Photos des bouteilles : Pernand-Vergelesses, Arpète, Monthelie 1er Cru Les Clous, Les Noces | Les vins | silhouettes dessinées en attendant |
| Coordonnées ou sites de Faubourg Wines (États-Unis), DIVA (Japon), Just Wine and Food (Taïwan) | Où trouver | « Pas de site indiqué » en attendant |
| Nom de la personne avec Clarisse dans la cuverie | Le domaine | photo sans légende nominative |
| Horaires ou périodes de visite | Visites et contact | aucun horaire affiché : visites sur rendez-vous uniquement |

Retiré du site actuel : la photo de banque d'images de « About Clarisse », la carte BIVB de la Côte de Beaune (document), la carte Google Maps.
À corriger sur le site actuel : « Pernand-Vergelesse » s'écrit Pernand-Vergelesses ; « Exceptionnal » ; le téléphone tronqué.

## Règles du secteur (loi Évin)

Message sanitaire fixe et visible sur toutes les pages (« L'abus d'alcool est dangereux pour la santé, à consommer avec modération. »),
interdiction de vente aux mineurs rappelée dans le pied de page. Contenus limités à l'origine, au terroir, aux cépages, au mode d'élaboration
et au savoir-faire. À faire valider par le domaine avant la mise en ligne définitive.

## Crédits des illustrations générées

Images créées avec Grok, marquées « Illustration générée » sur le site (à garder sur le site final) : coteaux des Maranges, rangs d'automne,
entrée de cave, sol argilo-calcaire, chai de la 404 (`recu/grok/`). Les photos du domaine viennent du site actuel.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé
  (le brancher sur un vrai envoi), les mentions « à compléter » du pied de page (remplacées par les vraies pages).
- Garder : la mention « Illustration générée » sur les images créées par IA, le message sanitaire et la mention sur les mineurs.
