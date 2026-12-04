/* 404 : la page est restée en cave (une place vide dans la rangée de fûts). Une seule version (langue par défaut). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['en'], partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut">
  ${c.media({ nom: 'grok/fut-vide', alt: c.s('introuvable.alt'), cadrage: '60% 55%', priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="conteneur introuvable-texte">
    <p class="surtitre" data-anime="gsap" data-tete>404</p>
    <h1 data-anime="gsap" data-tete data-iris-centre data-effet="fut-vide">${c.t('introuvable.titre')}</h1>
    <p data-anime="gsap" data-tete>${c.t('introuvable.texte')}</p>
    <p data-anime="gsap" data-tete>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} <span class="introuvable-info" data-info-cle>${c.t('commun.visites')}</span></p>
  </div>
</section>
`;
