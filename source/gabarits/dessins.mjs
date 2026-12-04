/* Dessins au trait doré, dans l'esprit du chêne du logo : la cave de la pipette, la Côte, le clavier, la bouteille, la carte.
   Tous décoratifs (aria-hidden) : l'information est toujours écrite en HTML à côté. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Fût vu de côté, centré en x = 0, bonde en haut (y ≈ 446). */
const fut = (x, i) => `<g class="ps-fut" transform="translate(${x} 0)" data-i="${i}">
  <path class="ps-fut-corps" d="M-125 462 Q0 438 125 462 Q133 545 125 628 Q0 652 -125 628 Q-133 545 -125 462 Z"/>
  <path class="ps-fut-douelle" d="M-128 492 Q0 472 128 492 M-130 522 Q0 506 130 522 M-130 568 Q0 584 130 568 M-128 600 Q0 620 128 600"/>
  <path class="ps-fut-cercle" d="M-96 455 Q-103 545 -96 636 M-80 452 Q-86 545 -80 639 M96 455 Q103 545 96 636 M80 452 Q86 545 80 639"/>
  <rect class="ps-fut-bonde" x="-13" y="440" width="26" height="9" rx="3"/>
</g>`;

/* La scène de la pipette : six fûts sur un chantier, la pipette, et devant, la planche de dégustation aux six verres.
   viewBox 560 × 700. Sans JavaScript, les six verres sont pleins (la gamme d'un coup d'œil) ; le script les vide
   au départ et les remplit un à un au défilement. */
export const VERRES_X = (n) => Array.from({ length: n }, (_, i) => 320 + (i - (n - 1) / 2) * 78);
export function scenePipette(vins) {
  const futs = vins.map((v, i) => fut(320 + i * 270, i)).join('');
  const xs = VERRES_X(vins.length);
  const verres = vins.map((v, i) => `<g class="ps-verre" data-i="${i}" style="--teinte:${v.teinte}" transform="translate(${xs[i]} 576) scale(.78)"><g class="ps-verre-in">
    <ellipse class="ps-ombre" cx="0" cy="145" rx="30" ry="4"/>
    <g clip-path="url(#ps-coupe)"><rect class="ps-verre-vin" x="-40" y="18" width="80" height="46"/><ellipse class="ps-surface" cx="0" cy="18" rx="30" ry="3.2"/></g>
    <path class="ps-eclat" d="M-24 8 C-26 22 -23 36 -14 46"/>
    <path class="ps-verre-trait" d="M-33 0 C-35 22 -30 52 -6 64 L-2.5 66 L-2.5 132 C-2.5 138 -26 139 -27 144 L27 144 C26 139 2.5 138 2.5 132 L2.5 66 L6 64 C30 52 35 22 33 0"/>
  </g></g>`).join('');
  return html`<svg class="ps" viewBox="40 20 560 700" preserveAspectRatio="xMidYMid meet" focusable="false">${brut(`
  <defs>
    <clipPath id="ps-interieur"><path d="M-3.5 -4 L-3.5 -118 C-3.5 -126 -19 -138 -19 -170 L-19 -290 C-19 -316 -6 -326 -5 -336 L-5 -424 L5 -424 L5 -336 C6 -326 19 -316 19 -290 L19 -170 C19 -138 3.5 -126 3.5 -118 L3.5 -4 Z"/></clipPath>
    <clipPath id="ps-coupe"><path d="M-33 0 C-35 22 -30 52 -6 64 L6 64 C30 52 35 22 33 0 Z"/></clipPath>
    <linearGradient id="ps-fondu" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".2" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="ps-masque" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="720"><rect x="40" y="0" width="560" height="720" fill="url(#ps-fondu)"/></mask>
  </defs>
  <g class="ps-cave" mask="url(#ps-masque)"><g transform="translate(0 -60)"><g class="ps-rangee">${futs}</g>
  <path class="ps-chantier" d="M0 641 H640 M0 656 H640"/></g></g>
  <g class="ps-planche-g"><rect class="ps-planche" x="72" y="688" width="496" height="11" rx="3"/><path class="ps-planche-fil" d="M78 688 H562"/></g>
  <g class="ps-verres">${verres}</g>
  <g class="ps-pipette" transform="translate(300 340) scale(.72)">
    <g clip-path="url(#ps-interieur)"><rect class="ps-vin" x="-30" y="0" width="60" height="0"/></g>
    <path class="ps-verre-tube" d="M-5 -2 L-5 -118 C-5 -127 -21 -138 -21 -170 L-21 -290 C-21 -318 -8 -328 -7 -337 L-7 -426 C-7 -431 -11 -432 -11 -436 L11 -436 C11 -432 7 -431 7 -426 L7 -337 C8 -328 21 -318 21 -290 L21 -170 C21 -138 5 -127 5 -118 L5 -2 C5 1 -5 1 -5 -2 Z"/>
    <path class="ps-reflet" d="M-13 -175 L-13 -282"/>
  </g>
  <line class="ps-filet" x1="320" y1="562" x2="320" y2="562"/>
  <circle class="ps-goutte" cx="320" cy="562" r="3"/>`)}</svg>`;
}

/* La Côte de Beaune du nord au sud : un trait sinueux, des repères (les villages des vins en or). */
export const VILLAGES = [
  { nom: 'Pernand-Vergelesses', y: 6, vin: true },
  { nom: 'Beaune', y: 22 },
  { nom: 'Pommard', y: 34, vin: true },
  { nom: 'Volnay', y: 44, vin: true },
  { nom: 'Monthelie', y: 54, vin: true },
  { nom: 'Santenay', y: 80 },
  { nom: 'Maranges', y: 94, vin: true, domaine: true },
];
export function cote(attrs = '') {
  return html`<svg class="cote-trait" viewBox="0 0 60 400" preserveAspectRatio="none" aria-hidden="true" focusable="false" ${brut(attrs)}>${brut(`
    <path data-fx-trait d="M30 4 C14 40 46 70 30 110 C16 150 44 180 30 220 C18 260 44 300 30 340 C22 362 34 380 30 396" />`)}</svg>`;
}

/* Clavier vu d'en haut : 14 touches blanches, les noires entre elles ; chaque touche devient un rang de vigne. */
export function clavier() {
  const blanches = Array.from({ length: 14 }, (_, i) => `<rect class="cl-blanche" x="${i * 43 + 1}" y="0" width="41" height="150" rx="3" style="--i:${i}"/>`).join('');
  const noires = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12].map((k, j) => `<rect class="cl-noire" x="${k * 43 + 30}" y="0" width="26" height="92" rx="2" style="--i:${j}"/>`).join('');
  const feuilles = Array.from({ length: 14 }, (_, i) => [28, 64, 100, 132].map((y) => `<circle class="cl-feuille" cx="${i * 43 + 22}" cy="${y}" r="5" style="--i:${i}"/>`).join('')).join('');
  return html`<svg class="clavier" viewBox="0 0 604 152" aria-hidden="true" focusable="false">${brut(blanches + noires + feuilles)}</svg>`;
}

/* Silhouette de bouteille bourguignonne (dessin, pas une étiquette). */
export function bouteille(teinte, i = 0) {
  return html`<svg class="bouteille" viewBox="0 0 80 300" aria-hidden="true" focusable="false" style="--teinte:${teinte};--i:${i}">${brut(`
    <path class="b-verre" d="M33 6 H47 V12 H46 V70 C46 96 70 112 70 150 V286 C70 292 66 295 60 295 H20 C14 295 10 292 10 286 V150 C10 112 34 96 34 70 V12 H33 Z"/>
    <path class="b-vin" d="M12 170 H68 V286 C68 291 65 293 60 293 H20 C15 293 12 291 12 286 Z"/>
    <rect class="b-etiquette" x="18" y="190" width="44" height="58" rx="2"/>
    <path class="b-trait" d="M26 206 H54 M30 230 H50"/>`)}</svg>`;
}

/* Carte du monde : fond en image (monde-*.svg, même viewBox 1000 × 520), traits et épingles par-dessus. */
export function carte(pays, domaine, { theme = 'sombre', arcs = false } = {}) {
  const liste = pays.continents.flatMap((c) => c.pays);
  const arc = (p) => {
    const mx = (domaine.x + p.x) / 2, my = Math.min(domaine.y, p.y) - Math.max(30, Math.abs(p.x - domaine.x) * 0.28);
    return `<path class="carte-arc" data-fx-trait d="M${domaine.x} ${domaine.y} Q${mx.toFixed(1)} ${my.toFixed(1)} ${p.x} ${p.y}"/>`;
  };
  return html`<div class="carte carte--${theme}">
  <img class="carte-fond" src="/assets/images/monde-${theme}.svg" alt="" width="1000" height="520" loading="lazy">
  <svg class="carte-dessus" viewBox="0 0 1000 520" aria-hidden="true" focusable="false">${brut(
    (arcs ? liste.map(arc).join('') : '')
    + liste.map((p, i) => `<g class="carte-epingle" data-pays="${p.id}" style="--i:${i}" transform="translate(${p.x} ${p.y})"><circle class="carte-halo" r="14"/><circle class="carte-point" r="5.5"/></g>`).join('')
    + `<g class="carte-domaine" transform="translate(${domaine.x} ${domaine.y})"><circle class="carte-onde" r="10"/><circle r="4" class="carte-centre"/></g>`)}</svg>
  <ul class="carte-noms">${liste.map((p, i) => html`<li style="left:${(p.x / 10).toFixed(2)}%;top:${(p.y / 5.2).toFixed(2)}%;--i:${i}" class="carte-nom carte-nom--${p.id}" data-pays="${p.id}">${p.nom}</li>`)}</ul>
</div>`;
}
