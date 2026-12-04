/* Le domaine : 2,5 ha sur les rangs d'automne, l'histoire, ceux qui ont transmis, les Maranges dans le verre, la bio. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'domaine', fichier: 'domaine', imagePartage: 'grok/rangs-automne-1280.webp' };

const RANGS = Array.from({ length: 7 }, (_, i) => { const y = 34 + i * 13, a = 10 + i * 2; return `<path data-fx-trait d="M0 ${y + a} C90 ${y - a} 220 ${y - a * 0.6} 360 ${y + a * 0.4}"/>`; }).join('');

export default (c) => html`
<section class="dt ecran" id="debut">
  ${c.media({ nom: 'grok/rangs-automne', alt: c.s('domaine.tete.alt'), cadrage: '62% 55%', cadrageMobile: '58% 62%', priorite: true, classe: 'dt-media', sizes: '100vw' })}
  <div class="conteneur dt-grille">
    <div class="dt-texte">
      <p class="surtitre" data-anime="gsap" data-tete>${c.t('domaine.tete.surtitre')}</p>
      <p class="dt-chiffre" data-anime="gsap" data-tete data-iris-centre aria-hidden="true"><span class="dt-nombre" data-effet="rangs">${c.t('domaine.tete.chiffre')}</span><span class="dt-unite">${c.t('domaine.tete.unite')}</span>
        <svg class="dt-rangs" viewBox="0 0 360 124" aria-hidden="true" focusable="false">${brut(RANGS)}</svg></p>
      <h1 class="dt-titre" data-anime="gsap" data-tete>${c.t('domaine.tete.titre')}</h1>
      <p class="dt-intro masque-ecran-bas" data-anime="gsap" data-tete>${c.t('domaine.tete.texte')}</p>
      <p class="dt-actions" data-anime="gsap" data-tete>${c.lien('visites', { ancre: 'formulaire', params: 'sujet=visite', classe: 'bouton', texte: c.t('domaine.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="dt-info" data-info-cle>${c.t('domaine.tete.info')}</span></p>
    </div>
  </div>
</section>

<section class="histoire" id="histoire">
  <div class="conteneur histoire-grille">
    <div class="histoire-texte">
      <p class="surtitre">${c.t('domaine.histoire.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('domaine.histoire.titre')}</h2>
      <p data-anime>${c.t('domaine.histoire.p1')}</p>
      <p data-anime>${c.t('domaine.histoire.p2')}</p>
      <p data-anime>${c.t('domaine.histoire.p3')}</p>
    </div>
    ${c.media({ nom: 'cuverie', alt: c.s('domaine.histoire.alt'), cadrage: '50% 45%', classe: 'histoire-media', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="passeurs chene" id="passeurs">
  <div class="conteneur">
    <p class="surtitre">${c.t('domaine.passeurs.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('domaine.passeurs.titre')}</h2>
    <div class="passeurs-corps">
      <svg data-visuel class="passeurs-fil" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-effet="fil-passeurs"><path d="M0 30 C120 6 220 54 300 30 S480 6 600 30 S780 54 900 30 S1080 6 1200 30"/><path class="corde-2" d="M0 30 C120 54 220 6 300 30 S480 54 600 30 S780 6 900 30 S1080 54 1200 30"/></svg>
      <ol class="passeurs-liste">
        ${[1, 2, 3, 4].map((k) => html`<li class="passeur" style="--i:${k - 1}"><span class="passeur-noeud" aria-hidden="true"></span><h3>${c.t(`domaine.passeurs.n${k}`)}</h3><p>${c.t(`domaine.passeurs.r${k}`)}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="terroir clair" id="terroir">
  <div class="conteneur terroir-grille">
    ${c.media({ nom: 'grok/sol-calcaire', alt: c.s('domaine.terroir.alt'), cadrage: '50% 50%', classe: 'terroir-media', sizes: '(max-width: 760px) 100vw, 48vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <div class="terroir-texte">
      <p class="surtitre">${c.t('domaine.terroir.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('domaine.terroir.titre')}</h2>
      <p data-anime>${c.t('domaine.terroir.texte')}</p>
      <ul class="robe" data-effet="robe">
        <li style="--teinte:#B23A4E"><span class="robe-tache" aria-hidden="true"></span>${c.t('domaine.terroir.m1')}</li>
        <li style="--teinte:#4A2A3A"><span class="robe-tache" aria-hidden="true"></span>${c.t('domaine.terroir.m2')}</li>
        <li style="--teinte:#8E2E2A"><span class="robe-tache" aria-hidden="true"></span>${c.t('domaine.terroir.m3')}</li>
      </ul>
    </div>
  </div>
</section>

<section class="bio-d" id="bio">
  <div class="conteneur bio-d-grille">
    <div class="bio-d-texte">
      <p class="surtitre">${c.t('domaine.bio.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('domaine.bio.titre')}</h2>
      <p data-anime>${c.t('domaine.bio.texte')}</p>
      <p class="bio-d-lien" data-anime><img src="/assets/images/bio-ue-640.webp" alt="${c.s('commun.bio')}" width="96" height="64" loading="lazy"><a href="${c.site.contact.bio}" target="_blank" rel="noopener">${c.t('domaine.bio.lien')}</a></p>
    </div>
    ${c.media({ nom: 'pipette', alt: c.s('domaine.bio.alt'), cadrage: '60% 60%', classe: 'bio-d-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>
`;
