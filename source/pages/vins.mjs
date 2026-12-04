/* Les vins : l'étagère des six bouteilles en ouverture, puis les six fiches filtrables (blancs, rouges). */
import { html } from '../../outils/gabarit.mjs';
import { bouteille } from '../gabarits/dessins.mjs';

export const page = { cle: 'vins', fichier: 'vins', imagePartage: 'maranges-blanc-960.webp' };

export default (c) => {
  const vins = c.donnees.vins.vins;
  const F = (k) => c.t(`vins.fiche.${k}`);
  return html`
<section class="vt ecran" id="debut">
  <div class="vt-texte">
    <p class="surtitre" data-anime="gsap" data-tete>${c.t('vins.tete.surtitre')}</p>
    <h1 class="vt-titre" data-anime="gsap" data-tete>${c.t('vins.tete.titre')}</h1>
    <p class="vt-intro masque-ecran-bas" data-anime="gsap" data-tete>${c.t('vins.tete.texte')}</p>
    <p class="vt-actions" data-anime="gsap" data-tete>${c.lien('visites', { ancre: 'formulaire', params: 'sujet=dispo', classe: 'bouton', texte: c.t('vins.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <ul class="vt-infos" data-anime="gsap" data-tete data-info-cle><li>${c.t('vins.tete.info')}</li><li>${c.t('vins.tete.info2')}</li></ul>
  </div>
  <figure class="etagere" data-iris-centre data-effet="etagere" data-visuel>
    <div class="etagere-rang">${vins.map((v, i) => html`<button type="button" class="etagere-place" style="--i:${i}" data-vin="${v.id}" aria-label="${c.s('vins.tete.voir', { vin: v.nom + ' ' + v.millesime })}">${bouteille(v.teinte, i)}<span class="etagere-an">${v.millesime}</span><span class="etagere-nom" aria-hidden="true">${v.nom}</span></button>`)}</div>
    <div class="etagere-planche" aria-hidden="true"></div>
    <figcaption class="visuellement-cache">${c.t('vins.tete.etagere')}</figcaption>
  </figure>
</section>

<section class="catalogue clair" id="catalogue">
  <div class="conteneur">
    <div class="catalogue-tete">
      <div class="filtres" role="group" aria-label="${c.s('vins.filtres.legende')}">
        <button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('vins.filtres.tous')}</button>
        <button type="button" class="filtre" data-filtre="blanc" aria-pressed="false">${c.t('vins.filtres.blancs')}</button>
        <button type="button" class="filtre" data-filtre="rouge" aria-pressed="false">${c.t('vins.filtres.rouges')}</button>
      </div>
      <p class="catalogue-compte" aria-live="polite" data-modele="${c.s('vins.filtres.compte')}">${c.s('vins.filtres.compte', { n: vins.length })}</p>
    </div>
    <ul class="fiches" data-anime="cascade">
      ${vins.map((v, i) => html`<li class="fiche fiche--${v.couleur}" data-couleur="${v.couleur}" data-vin="${v.id}" style="--teinte:${v.teinte}">
        <div class="fiche-visuel${v.photo ? '' : ' fiche-visuel--dessin'}">
          ${v.photo ? c.media({ nom: v.photo, alt: v.nom + ' ' + v.millesime, cadrage: '50% 55%', sizes: '(max-width: 760px) 100vw, 30vw', classe: 'fiche-media' }) : html`${bouteille(v.teinte, i)}<span class="fiche-sans-photo">${F('photo')}</span>`}
        </div>
        <div class="fiche-corps">
          <p class="fiche-haut"><span class="pastille"></span>${F(v.couleur)} · ${v.millesime}</p>
          <h2 class="fiche-nom">${v.nom}</h2>
          <dl class="fiche-infos">
            <div><dt>${F('cepage')}</dt><dd>${v.cepage}</dd></div>
            <div><dt>${F('origine')}</dt><dd>${v.lieu}</dd></div>
          </dl>
          <p class="fiche-mot">${v.mot}</p>
          <p class="fiche-prix" data-prix>${F('prix')}</p>
          <p class="fiche-actions">${c.lien('visites', { ancre: 'formulaire', params: `sujet=dispo&vin=${v.id}`, classe: 'bouton bouton--petit', texte: F('demander') })}${c.lien('ou-trouver', { ancre: 'liste', classe: 'lien-fleche', texte: F('trouver') })}</p>
        </div>
      </li>`)}
    </ul>
  </div>
</section>

<section class="pro chene" id="pro">
  <div class="conteneur pro-grille">
    <div>
      <p class="surtitre">${c.t('vins.pro.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('vins.pro.titre')}</h2>
    </div>
    <div>
      <p data-anime>${c.t('vins.pro.texte')}</p>
      <p data-anime>${c.lien('visites', { ancre: 'formulaire', params: 'sujet=distribution', classe: 'bouton', texte: c.t('vins.pro.action') })}</p>
    </div>
    <svg data-visuel class="pro-corde" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-fx="trace" data-effet="corde-pro"><path d="M0 20 C100 6 200 34 300 20 S500 6 600 20 S800 34 900 20 S1100 6 1200 20"/><path class="corde-2" d="M0 20 C100 34 200 6 300 20 S500 34 600 20 S800 6 900 20 S1100 34 1200 20"/></svg>
  </div>
</section>
`;
};
