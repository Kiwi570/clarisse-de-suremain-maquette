/* Visites et contact : l'entrée de cave, le formulaire simulé (prérempli par ?sujet= et ?vin=), l'adresse et le repère. */
import { html } from '../../outils/gabarit.mjs';
import { cote, VILLAGES } from '../gabarits/dessins.mjs';

export const page = { cle: 'visites', fichier: 'visites', imagePartage: 'grok/cave-porte-960.webp' };

export default (c) => {
  const F = (k) => c.t(`visites.form.${k}`);
  const vins = c.donnees.vins.vins;
  return html`
<section class="vi ecran" id="debut">
  <div class="vi-texte">
    <p class="surtitre" data-anime="gsap" data-tete>${c.t('visites.tete.surtitre')}</p>
    <h1 class="vi-titre" data-anime="gsap" data-tete>${c.t('visites.tete.titre')}</h1>
    <p class="vi-intro masque-ecran-bas" data-anime="gsap" data-tete>${c.t('visites.tete.texte')}</p>
    <p class="vi-actions" data-anime="gsap" data-tete><a class="bouton" href="#formulaire" data-action-principale data-survol="magnetique">${c.t('visites.tete.action')}</a></p>
    <p class="vi-infos" data-anime="gsap" data-tete data-info-cle><a class="vi-mail" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a><span>${c.t('visites.tete.info')}</span></p>
  </div>
  <div class="vi-visuel" data-iris-centre>
    ${c.media({ nom: 'grok/cave-porte', alt: c.s('visites.tete.alt'), cadrage: '50% 60%', cadrageMobile: '50% 70%', priorite: true, classe: 'vi-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="zoom" data-fx-force="8"' })}
  </div>
</section>

<section class="contact clair" id="formulaire">
  <div class="conteneur contact-grille">
    <div class="formulaire-cadre" data-anime>
      <h2>${F('titre')}</h2>
      <div class="etapes-tete" aria-hidden="true"><p class="etapes-compte"><span data-etape-numero>1</span> / 3 · <span data-etape-nom>${F('etape1')}</span></p><div class="etapes-barre"><span></span></div></div>
      <form data-formulaire class="formulaire" action="#" method="post" data-etapes data-modele="${c.s('visites.form.compte')}">
        <fieldset class="etape" data-etape="1" data-nom="${c.s('visites.form.etape1')}">
          <legend class="etape-legende">${F('etape1')}</legend>
          <div class="champ champ--large"><label for="f-sujet">${F('sujet')}</label>
            <select id="f-sujet" name="sujet" required>
              <option value="visite">${F('sVisite')}</option><option value="dispo">${F('sDispo')}</option><option value="distribution">${F('sDistrib')}</option><option value="autre">${F('sAutre')}</option>
            </select></div>
          <div class="champ champ--large"><label for="f-vin">${F('vin')}</label>
            <select id="f-vin" name="vin"><option value="">${F('vinAucun')}</option>${vins.map((v) => html`<option value="${v.id}">${v.nom} ${v.millesime}</option>`)}</select></div>
          <div class="champ champ--large"><label for="f-dates">${F('dates')}</label><input id="f-dates" name="dates"></div>
        </fieldset>
        <fieldset class="etape" data-etape="2" data-nom="${c.s('visites.form.etape2')}">
          <legend class="etape-legende">${F('etape2')}</legend>
          <div class="champ"><label for="f-nom">${F('nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
          <div class="champ"><label for="f-email">${F('email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="f-pays">${F('pays')}</label><input id="f-pays" name="pays" autocomplete="country-name"></div>
          <div class="champ"><label for="f-societe">${F('societe')}</label><input id="f-societe" name="societe" autocomplete="organization"></div>
        </fieldset>
        <fieldset class="etape" data-etape="3" data-nom="${c.s('visites.form.etape3')}">
          <legend class="etape-legende">${F('etape3')}</legend>
          <div class="champ champ--large"><label for="f-message">${F('message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
          <div class="recap champ--large" data-recap hidden><p class="recap-titre">${F('recap')}</p><p data-recap-texte></p></div>
          <p class="champ--large formulaire-rgpd">${F('rgpd')} <span class="formulaire-confidentialite">${F('confidentialite')}</span></p>
          <p class="champ--large formulaire-envoi"><button type="submit" class="bouton" data-effet="sceau">${F('envoyer')}</button></p>
        </fieldset>
        <p class="champ--large etapes-nav"><button type="button" class="bouton bouton--contour etapes-prec" data-prec hidden>${F('precedent')}</button><button type="button" class="bouton etapes-suiv" data-suiv>${F('suivant')}</button></p>
        <p class="champ--large formulaire-message" data-message-envoi hidden tabindex="-1" data-texte="${c.s('visites.form.simule')}"></p>
        <p class="champ--large formulaire-simule">${F('simule')}</p>
      </form>
    </div>
    <aside class="adresse-carte">
      <h2 class="adresse-titre">${c.t('visites.adresse.titre')}</h2>
      <p>${c.tb('commun.adresseTexte')}</p>
      <p><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a><br><a href="${c.site.contact.instagram}" target="_blank" rel="noopener">${c.t('visites.adresse.instagram')}</a></p>
      <p class="adresse-acces">${c.t('visites.adresse.acces')}</p>
      <figure class="cote cote--petite">
        <figcaption class="visuellement-cache">${c.t('visites.adresse.carte')}</figcaption>
        <div class="cote-corps">
          ${cote('data-fx="trace" data-effet="point-sampigny" data-visuel')}
          <ol class="cote-villages">${VILLAGES.map((v) => html`<li class="${v.vin ? 'cote-vin' : ''}${v.domaine ? ' cote-domaine' : ''}" style="top:${v.y}%"><span class="cote-point"></span>${v.domaine ? 'Sampigny-lès-Maranges' : v.nom}</li>`)}</ol>
        </div>
      </figure>
    </aside>
  </div>
</section>
`;
};
