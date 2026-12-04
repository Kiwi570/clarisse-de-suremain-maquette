/* Accueil : ouverture (moût versé), le moment « À la pipette » (les six cuvées), Clarisse, les Maranges,
   bio et biodynamie, huit pays, visites sur rendez-vous. */
import { html } from '../../outils/gabarit.mjs';
import { scenePipette, cote, clavier, carte, VILLAGES } from '../gabarits/dessins.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-cuve-1320.webp' };

const deux = (n) => String(n).padStart(2, '0');

export default (c) => {
  const vins = c.donnees.vins.vins;
  const P = c.donnees.pays;
  const T = (k) => c.t(`accueil.pipette.${k}`);
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-sur" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="hero-masque"><span class="hero-ligne">Clarisse</span></span><span class="hero-masque"><span class="hero-ligne hero-ligne--2">de Suremain</span></span></h1>
    <p class="hero-intro" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions" data-anime="gsap">
      <a class="bouton" href="#pipette" data-action-principale data-survol="magnetique">${c.t('accueil.hero.action')}</a>
      ${c.lien('ou-trouver', { classe: 'lien-fleche', texte: c.t('accueil.hero.action2') })}
    </p>
    <ul class="hero-infos" data-anime="gsap" data-info-cle><li>${c.t('accueil.hero.info')}</li><li>${c.t('accueil.hero.info2')}</li></ul>
  </div>
  <div class="hero-visuel" data-iris-centre>
    ${c.media({ nom: 'ouverture-cuve', alt: c.s('accueil.hero.alt'), cadrage: '46% 40%', cadrageMobile: '30% 40%', priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 100vw, 52vw' })}
    <canvas class="poussiere" data-effet="poussiere-doree" aria-hidden="true" data-audit-ignorer></canvas>
  </div>
</section>

<section class="pipette" id="pipette" data-moment data-scene data-entete-cache aria-labelledby="pipette-titre" style="--etapes:${vins.length}">
  <div class="pipette-collant" data-collant>
    <div class="pipette-tete">
      <p class="surtitre">${T('surtitre')}</p>
      <h2 id="pipette-titre" class="pipette-titre">${T('titre')}</h2>
      <ol class="pipette-index">${vins.map((v, i) => html`<li style="--teinte:${v.teinte}" data-i="${i}" class="${i === 0 ? 'est-courant' : ''}"><button type="button" class="pi-bouton" data-aller="${i}" aria-label="${c.s('accueil.pipette.allerA', { vin: v.nom + ' ' + v.millesime })}"><span class="pi-num">${deux(i + 1)}</span><span class="pi-nom">${v.nom}</span><span class="pi-an">${v.millesime}</span></button></li>`)}</ol>
    </div>
    <div class="pipette-scene" data-effet="pipette">
      ${c.media({ nom: 'grok/cave-fond', alt: '', cadrage: '50% 55%', classe: 'pipette-fond', sizes: '(max-width: 760px) 100vw, 45vw' })}
      ${scenePipette(vins)}
      <p class="visuellement-cache">${T('decor')}</p>
    </div>
    <div class="pipette-fiches">
      ${vins.map((v, i) => html`<article class="pf${i === 0 ? ' est-courant' : ''}" data-i="${i}" style="--teinte:${v.teinte}">
        <p class="pf-haut"><span class="pf-num">${deux(i + 1)} / ${deux(vins.length)}</span><span class="pf-couleur"><span class="pastille"></span>${T(v.couleur)}</span></p>
        <h3 class="pf-nom">${v.nom} <span class="pf-an">${v.millesime}</span></h3>
        <dl class="pf-infos">
          <div><dt>${T('cepage')}</dt><dd>${v.cepage}</dd></div>
          <div><dt>${T('origine')}</dt><dd>${v.lieu}</dd></div>
        </dl>
        <p class="pf-mot">${v.mot}</p>
        <p class="pf-actions">${c.lien('visites', { ancre: 'formulaire', params: `sujet=dispo&vin=${v.id}`, classe: 'bouton bouton--petit', texte: T('demander') })}</p>
      </article>`)}
      <article class="pf pf-final" data-i="${vins.length}" style="--teinte:#C9A55C">
        <p class="pf-haut"><span class="pf-num">${T('finalSur')}</span><span class="pf-couleur"><span class="pastille pastille--duo"></span>${T('blancs')} · ${T('rouges')}</span></p>
        <h3 class="pf-nom">${T('finalTitre')}</h3>
        <p class="pf-mot pf-mot--final">${T('finalTexte')}</p>
        <p class="pf-actions">${c.lien('visites', { ancre: 'formulaire', params: 'sujet=dispo', classe: 'bouton bouton--petit', texte: T('finalAction') })} ${c.lien('vins', { classe: 'lien-fleche', texte: T('tous') })}</p>
      </article>
      <p class="pipette-note">${T('note')}</p>
    </div>
  </div>
</section>

<section class="clarisse" id="clarisse">
  <div class="conteneur clarisse-grille">
    ${c.media({ nom: 'pigeage', alt: c.s('accueil.clarisse.alt'), cadrage: '52% 40%', classe: 'clarisse-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <div class="clarisse-texte">
      <p class="surtitre">${c.t('accueil.clarisse.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.clarisse.titre')}</h2>
      <p data-anime>${c.t('accueil.clarisse.p1')}</p>
      <p data-anime>${c.t('accueil.clarisse.p2')}</p>
      <p data-anime>${c.t('accueil.clarisse.p3')}</p>
      <figure class="clavier-cadre" data-effet="clavier-vigne">
        ${clavier()}
        <figcaption class="clavier-legende"><span class="clavier-annee">${c.t('accueil.clarisse.annee')}</span> ${c.t('accueil.clarisse.anneeTexte')}<span class="visuellement-cache"> · ${c.t('accueil.clarisse.clavier')}</span></figcaption>
      </figure>
      <p>${c.lien('domaine', { classe: 'lien-fleche', texte: c.t('accueil.clarisse.action') })}</p>
    </div>
  </div>
</section>

<section class="maranges" id="maranges">
  ${c.media({ nom: 'grok/maranges-coteaux', alt: c.s('accueil.maranges.alt'), cadrage: '60% 55%', cadrageMobile: '55% 70%', classe: 'maranges-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="conteneur maranges-grille">
    <div class="maranges-texte">
      <p class="surtitre">${c.t('accueil.maranges.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.maranges.titre')}</h2>
      <p data-anime>${c.t('accueil.maranges.p1')}</p>
      <p data-anime>${c.t('accueil.maranges.p2')}</p>
    </div>
    <figure class="cote">
      <figcaption class="cote-titre">${c.t('accueil.maranges.cote')}</figcaption>
      <div class="cote-corps">
        ${cote('data-fx="trace" data-effet="la-cote"')}
        <ol class="cote-villages" data-anime="cascade">${VILLAGES.map((v) => html`<li class="${v.vin ? 'cote-vin' : ''}${v.domaine ? ' cote-domaine' : ''}" style="top:${v.y}%"${v.vin ? ' data-repere' : ''}><span class="cote-point"></span>${v.nom}${v.domaine ? html`<span class="cote-ici">${c.t('accueil.maranges.domaine')}</span>` : ''}</li>`)}</ol>
      </div>
    </figure>
  </div>
</section>

<section class="bio clair" id="bio">
  <div class="conteneur bio-grille">
    <div class="bio-texte">
      <p class="surtitre">${c.t('accueil.bio.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.bio.titre')}</h2>
      <p class="bio-bouteille" data-anime>${c.t('accueil.bio.bouteille')}</p>
      <p class="bio-rature" data-effet="rature" data-visuel><span class="rature-mot">${c.t('accueil.bio.rature')}</span><svg class="rature-trait" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M4 26 C60 14 110 30 160 18 S250 12 296 22 M10 30 C80 22 170 28 290 14"/></svg></p>
    </div>
    <ul class="bio-points" data-anime="cascade">
      <li><h3>${c.t('accueil.bio.l1t')}</h3><p>${c.t('accueil.bio.l1')}</p></li>
      <li><h3>${c.t('accueil.bio.l2t')}</h3><p>${c.t('accueil.bio.l2')}</p></li>
      <li class="bio-certif"><img src="/assets/images/bio-ue-640.webp" alt="${c.s('commun.bio')}" width="96" height="64" loading="lazy"><div><h3>${c.t('accueil.bio.l3t')}</h3><p>${c.t('accueil.bio.l3')} <a href="${c.site.contact.bio}" target="_blank" rel="noopener">${c.t('accueil.bio.lien')}</a></p></div></li>
    </ul>
  </div>
</section>

<section class="pays" id="pays">
  <div class="conteneur pays-grille">
    <div class="pays-texte">
      <p class="surtitre">${c.t('accueil.pays.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.pays.titre')}</h2>
      <p data-anime>${c.t('accueil.pays.texte')}</p>
      <ul class="pays-liste" data-anime="cascade">${P.continents.flatMap((ct) => ct.pays).map((p) => html`<li>${p.nom}</li>`)}</ul>
      <p class="pays-actions" data-anime>${c.lien('ou-trouver', { classe: 'bouton', texte: c.t('accueil.pays.action') })} ${c.lien('ou-trouver', { ancre: 'distributeurs', classe: 'lien-fleche', texte: c.t('accueil.pays.action2') })}</p>
    </div>
    <figure class="pays-carte" data-effet="epingles" data-visuel>
      ${carte(P, P.domaine, { theme: 'sombre' })}
      <figcaption class="visuellement-cache">${c.t('accueil.pays.carte')}</figcaption>
    </figure>
  </div>
</section>

<section class="appel" id="visite">
  ${c.media({ nom: 'pressoir', alt: c.s('accueil.appel.alt'), cadrage: '62% 45%', cadrageMobile: '58% 45%', classe: 'appel-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
  <div class="conteneur appel-grille">
    <div class="appel-carte">
      <p class="surtitre">${c.t('accueil.appel.surtitre')}</p>
      <h2 class="appel-titre" data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
      <svg class="corde" viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-fx="trace" data-effet="souligne-corde"><path d="M2 14 C40 4 70 22 110 12 S190 4 230 14 S290 20 318 10"/><path class="corde-2" d="M2 10 C40 20 70 4 110 14 S190 22 230 10 S290 6 318 14"/></svg>
      <p data-anime>${c.t('accueil.appel.texte')}</p>
      <p class="appel-actions" data-anime>${c.lien('visites', { ancre: 'formulaire', params: 'sujet=visite', classe: 'bouton', texte: c.t('accueil.appel.action') })}<a class="appel-mail" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    </div>
  </div>
</section>
`;
};
