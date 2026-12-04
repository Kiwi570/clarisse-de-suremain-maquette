/* Où trouver : la carte des arcs vers les huit pays, les treize adresses filtrables, devenir distributeur. */
import { html } from '../../outils/gabarit.mjs';
import { carte } from '../gabarits/dessins.mjs';

export const page = { cle: 'ou-trouver', fichier: 'ou-trouver', imagePartage: 'pressoir-1280.webp' };

export default (c) => {
  const P = c.donnees.pays;
  const pays = P.continents.flatMap((ct) => ct.pays.map((p) => ({ ...p, continent: ct.nom })));
  const L = (k) => c.t(`ou.liste.${k}`);
  return html`
<section class="ot ecran" id="debut">
  <div class="conteneur ot-grille">
    <div class="ot-texte">
      <p class="surtitre" data-anime="gsap" data-tete>${c.t('ou.tete.surtitre')}</p>
      <h1 class="ot-titre" data-anime="gsap" data-tete>${c.t('ou.tete.titre')}</h1>
      <p class="ot-intro masque-ecran-bas" data-anime="gsap" data-tete>${c.t('ou.tete.texte')}</p>
      <p class="ot-actions" data-anime="gsap" data-tete><a class="bouton" href="#liste" data-action-principale data-survol="magnetique">${c.t('ou.tete.action')}</a><span class="ot-info" data-info-cle>${c.t('ou.tete.info')}</span></p>
    </div>
    <figure class="ot-carte" data-iris-centre data-effet="arcs" data-visuel>
      ${carte(P, P.domaine, { theme: 'sombre', arcs: true })}
      <figcaption class="visuellement-cache">${c.t('ou.tete.carte')}</figcaption>
    </figure>
  </div>
</section>

<section class="liste clair" id="liste">
  <div class="conteneur">
    <div class="liste-tete">
      <h2 data-anime="lignes">${L('titre')}</h2>
      <figure class="liste-carte" data-visuel data-effet="carte-choix" aria-hidden="true">${carte(P, P.domaine, { theme: 'clair' })}</figure>
    </div>
    <div class="filtres filtres--pays" role="group" aria-label="${c.s('ou.tete.action')}">
      <button type="button" class="filtre" data-pays="tous" aria-pressed="true">${L('tous')}</button>
      ${pays.map((p) => html`<button type="button" class="filtre" data-pays="${p.id}" aria-pressed="false">${p.nom} <span class="filtre-n">${p.adresses.length}</span></button>`)}
    </div>
    <ul class="adresses" data-anime="cascade">
      ${pays.flatMap((p) => p.adresses.map((a) => html`<li class="adresse" data-pays="${p.id}">
        <p class="adresse-pays">${p.nom} · ${p.continent}</p>
        <h3 class="adresse-nom">${a.nom}</h3>
        ${a.url ? html`<a class="lien-fleche adresse-lien" href="${a.url}" target="_blank" rel="noopener">${L('lien')}<span class="visuellement-cache"> (${a.nom}, ${L('ouvre')})</span></a>` : html`<p class="adresse-sans">${L('sansLien')}</p>`}
      </li>`))}
    </ul>
  </div>
</section>

<section class="distrib chene" id="distributeurs">
  <div class="conteneur distrib-grille">
    <div class="tampon" data-effet="tampon" aria-hidden="true"><span>${c.t('ou.distrib.tampon')}</span><img src="/assets/images/embleme-clair.webp" alt="" width="90" height="83" loading="lazy"></div>
    <div>
      <p class="surtitre">${c.t('ou.distrib.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('ou.distrib.titre')}</h2>
      <p data-anime>${c.t('ou.distrib.texte')}</p>
      <p data-anime>${c.lien('visites', { ancre: 'formulaire', params: 'sujet=distribution', classe: 'bouton', texte: c.t('ou.distrib.action') })}</p>
    </div>
  </div>
</section>
`;
};
