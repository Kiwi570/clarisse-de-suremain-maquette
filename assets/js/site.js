/* Effets propres au Domaine Clarisse de Suremain. Le socle gère l'ouverture, les transitions, l'en-tête, le menu,
   les boucles, les mesures et la bibliothèque d'effets (posés par attributs dans les pages).
   Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, versObjet, quand, aller } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const telephone = () => window.matchMedia('(max-width: 760px)').matches;

/* Poussière dorée dans la lumière de la cuve : quelques grains qui flottent, sur le premier écran. */
function poussiere() {
  const canvas = $('.poussiere');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  const grains = Array.from({ length: telephone() ? 40 : 70 }, () => ({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 2.2, v: 0.02 + Math.random() * 0.035, p: Math.random() * 6.28 }));
  const taille = () => { dpr = Math.min(window.devicePixelRatio || 1, 1.5); w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); };
  taille();
  new ResizeObserver(taille).observe(canvas);
  const photo = $('.hero-media img');
  if (photo) photo.style.transformOrigin = '62% 40%';
  boucle(canvas, (dt, t) => {
    /* La photo respire lentement, comme une lumière qui bouge dans la cuverie. */
    if (photo) photo.style.transform = `scale(${(1.06 + 0.05 * Math.sin(t * 0.45)).toFixed(4)})`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    /* Lumière chaude de la cave qui respire et glisse lentement sur la photo. */
    const lx = w * (0.38 + 0.22 * Math.sin(t * 0.35)), ly = h * (0.42 + 0.12 * Math.cos(t * 0.27)), lr = Math.max(w, h) * 0.55;
    const lum = ctx.createRadialGradient(lx, ly, 0, lx, ly, lr);
    lum.addColorStop(0, `rgba(255, 196, 120, ${(0.16 + 0.08 * Math.sin(t * 0.9)).toFixed(3)})`);
    lum.addColorStop(1, 'rgba(255, 196, 120, 0)');
    ctx.fillStyle = lum; ctx.fillRect(0, 0, w, h);
    for (const g of grains) {
      g.y -= g.v * dt; g.x += Math.sin(t * 0.4 + g.p) * 0.004 * dt;
      if (g.y < -0.02) { g.y = 1.02; g.x = Math.random(); }
      const a = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.3 + g.p * 3));
      ctx.fillStyle = `rgba(240, 210, 140, ${(a + 0.2).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(g.x * w, g.y * h, g.r, 0, 6.283); ctx.fill();
    }
  });
}

/* Le moment : la pipette tire les six cuvées une à une, au défilement. Une étape = une unité de la timeline :
   la rangée glisse jusqu'au fût suivant, la pipette plonge, se remplit, passe au-dessus du verre, verse ; puis un arrêt. */
function scenePipette() {
  const section = $('.pipette');
  if (!section || !gsap || !ST() || document.documentElement.classList.contains('secours')) return;
  const svg = $('.ps', section);
  const vins = $$('.pf', section).map((f) => f.style.getPropertyValue('--teinte').trim());
  const index = $$('.pipette-index li', section);
  const fiches = $$('.pf', section);
  const pip = $('.ps-pipette', svg), vin = $('.ps-vin', svg), verreVin = $('.ps-verre-vin', svg), filet = $('.ps-filet', svg), rangee = $('.ps-rangee', svg);
  const goutte = $('.ps-goutte', svg), surface = $('.ps-surface', svg);
  const REPOS = { x: 300, y: 400 }, BAS = { x: 300, y: 478 }, VERRE = { x: 505, y: 498 };
  const L = 300, NIVEAU = 46;
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, paused: true });
  const place = (p) => ({ attr: { transform: `translate(${p.x} ${p.y}) scale(.86)` } });
  gsap.set(pip, place(REPOS));
  vins.forEach((teinte, i) => {
    const b = i + 0.04;
    if (i > 0) {
      tl.to(surface, { opacity: 0, duration: 0.04 }, b)
        .to(verreVin, { attr: { y: 64, height: 0 }, duration: 0.1, ease: 'power1.in' }, b)
        .to(rangee, { x: -270 * i, duration: 0.16 }, b)
        .to(pip, { ...place(REPOS), duration: 0.16 }, b);
    }
    tl.set(svg, { '--vin-teinte': teinte }, b + 0.12)
      .to(pip, { ...place(BAS), duration: 0.12, ease: 'power2.in' }, b + 0.16)
      .fromTo(vin, { attr: { y: 0, height: 0 } }, { attr: { y: -L, height: L }, duration: 0.12, ease: 'none', immediateRender: false }, b + 0.28)
      .to(pip, { ...place(VERRE), duration: 0.14 }, b + 0.4)
      .fromTo(filet, { attr: { y2: 502 } }, { attr: { y2: 520 + 1.25 * (64 - NIVEAU / 2) }, duration: 0.03, ease: 'none', immediateRender: false }, b + 0.54)
      .to(vin, { attr: { y: 0, height: 0 }, duration: 0.12, ease: 'none' }, b + 0.55)
      .fromTo(verreVin, { attr: { y: 64, height: 0 } }, { attr: { y: 64 - NIVEAU, height: NIVEAU }, duration: 0.12, ease: 'power1.out', immediateRender: false }, b + 0.56)
      .to(filet, { attr: { y1: 520 + 1.25 * (64 - NIVEAU), y2: 520 + 1.25 * (64 - NIVEAU) }, duration: 0.03, ease: 'none' }, b + 0.66)
      .set(filet, { attr: { y1: 502, y2: 502 } }, b + 0.7)
      .fromTo(surface, { opacity: 0, scaleX: 0.6 }, { opacity: 1, scaleX: 1, duration: 0.05, immediateRender: false, transformOrigin: '50% 50%' }, b + 0.66)
      .fromTo(goutte, { attr: { cy: 500 }, opacity: 1 }, { attr: { cy: 520 + 1.25 * (64 - NIVEAU) }, opacity: 0, duration: 0.06, ease: 'power2.in', immediateRender: false }, b + 0.71)
      .to(surface, { scaleX: 0.9, duration: 0.025, repeat: 3, yoyo: true, ease: 'sine.inOut' }, b + 0.76);
  });
  gsap.set(goutte, { opacity: 0 });
  gsap.set(surface, { opacity: 0 });
  tl.to({}, { duration: 0.3 }, vins.length);
  let courant = 0;
  const montrer = (i) => {
    if (i === courant) return;
    courant = i;
    index.forEach((li, k) => li.classList.toggle('est-courant', k === i));
    fiches.forEach((f, k) => f.classList.toggle('est-courant', k === i));
  };
  const futs = $$('.ps-fut', svg);
  let futCourant = -1;
  const futVise = (u) => { const k = Math.max(0, Math.min(vins.length - 1, Math.round(u - 0.1))); if (k !== futCourant) { futCourant = k; futs.forEach((f, j) => f.classList.toggle('est-courant', j === k)); } };
  futVise(0);
  const st = ST().create({
    trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true,
    onUpdate(self) {
      const u = self.progress * tl.duration();
      tl.progress(self.progress);
      futVise(u);
      montrer(Math.max(0, Math.min(vins.length - 1, Math.floor(u - 0.45))));
    },
    onRefresh(self) { tl.progress(self.progress); },
  });
  /* L'index se touche : la scène file jusqu'au vin choisi, versé dans le verre. */
  $$('.pi-bouton', section).forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.aller;
    const p = Math.min(1, (i + 0.86) / tl.duration());
    aller(st.start + p * (st.end - st.start));
  }));
}

/* Clarisse : les touches du clavier s'affinent en rangs, les feuilles poussent. */
function clavierVigne() {
  const cadre = $('[data-effet="clavier-vigne"]');
  if (!cadre || !gsap || !ST()) return;
  const blanches = $$('.cl-blanche', cadre), noires = $$('.cl-noire', cadre), feuilles = $$('.cl-feuille', cadre);
  const tl = gsap.timeline({ scrollTrigger: { trigger: cadre, start: 'top 85%', end: 'top 35%', scrub: 0.6 } });
  tl.fromTo(noires, { scaleY: 1 }, { scaleY: 0, duration: 0.35, stagger: 0.02, ease: 'power2.in' }, 0)
    .fromTo(blanches, { scaleX: 1, fill: '#F3EDE4' }, { scaleX: 0.1, fill: '#7E6A3C', duration: 0.5, stagger: 0.02 }, 0.2)
    .fromTo(feuilles, { scale: 0 }, { scale: 1, duration: 0.3, stagger: { each: 0.008, from: 'random' }, ease: 'back.out(2)' }, 0.55);
}

/* Bio : les intrants chimiques rayés d'un trait de stylo, une fois. */
function rature() {
  const el = $('[data-effet="rature"]');
  if (!el || !gsap || !ST()) return;
  const traits = $$('.rature-trait path', el);
  traits.forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = `${l}`; p.style.strokeDashoffset = `${l}`; });
  const section = el.closest('section');
  let fait = false;
  ST().create({
    trigger: section, start: 'top 55%',
    onEnter() {
      if (fait) return; fait = true;
      gsap.to(traits, { strokeDashoffset: 0, duration: 0.55, stagger: 0.18, ease: 'power2.inOut', delay: 0.4 });
      gsap.fromTo(el, { color: '#4F4238' }, { color: '#5E5046', duration: 0.3, delay: 0.8 });
    },
  });
}
function ratureFinale() { $$('.rature-trait path').forEach((p) => { p.style.strokeDashoffset = '0'; }); }

/* Huit pays : les épingles se posent l'une après l'autre, puis les noms. */
function epingles() {
  $$('[data-effet="epingles"], [data-effet="arcs"], [data-effet="carte-choix"]').forEach((fig) => {
    if (!gsap || !ST()) return;
    const pins = $$('.carte-epingle', fig), noms = fig.dataset.effet === 'carte-choix' ? [] : $$('.carte-nom', fig), arcs = $$('.carte-arc', fig);
    arcs.forEach((p) => { const l = p.getTotalLength(); p.style.setProperty('--l', l); });
    const tl = gsap.timeline({ paused: true });
    if (arcs.length) tl.fromTo(arcs, { strokeDasharray: (i, p) => `0 ${p.getTotalLength()}` }, { strokeDasharray: (i, p) => `${p.getTotalLength()} 0`, duration: 0.9, stagger: 0.08, ease: 'power2.out', onComplete: () => arcs.forEach((p) => { p.style.strokeDasharray = '3 5'; }) }, 0);
    tl.fromTo(pins, { scale: 0 }, { scale: 1, duration: 0.5, stagger: 0.09, ease: 'back.out(3)', transformOrigin: '50% 50%' }, arcs.length ? 0.4 : 0)
      .fromTo(noms, { y: 8 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.09 }, arcs.length ? 0.6 : 0.2);
    gsap.set(noms, { opacity: 0 });
    let fait = false;
    ST().create({ trigger: fig, start: 'top 80%', onEnter() { if (!fait) { fait = true; tl.play(); } } });
    fig._fin = () => tl.progress(1);
  });
}

/* ——— Pages intérieures ——— */
/* Filtres (vins par couleur, adresses par pays) : gardés dans l'adresse, cartes qui entrent en douceur. */
function filtres(boutonSel, carteSel, cleUrl, attr, attrCarte = attr) {
  const boutons = $$(boutonSel);
  if (!boutons.length) return;
  const cartes = $$(carteSel);
  const compte = $('.catalogue-compte');
  const appliquer = (v, anime) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[attr] === v)));
    let n = 0;
    cartes.forEach((c) => {
      const ok = v === 'tous' || c.dataset[attrCarte] === v;
      c.hidden = !ok;
      if (ok) { n++; if (anime) { c.classList.remove('fiche--entre'); void c.offsetWidth; c.classList.add('fiche--entre'); } }
    });
    if (compte) compte.textContent = compte.dataset.modele.replace('{n}', n);
    /* La petite carte de la liste suit le pays choisi. */
    $$('.liste-carte [data-pays]').forEach((el) => {
      el.classList.toggle('actif', el.dataset.pays === v);
      el.classList.toggle('eteint', v !== 'tous' && el.dataset.pays !== v && el.classList.contains('carte-epingle'));
    });
  };
  const depart = new URLSearchParams(location.search).get(cleUrl);
  if (depart && boutons.some((b) => b.dataset[attr] === depart)) appliquer(depart, false);
  boutons.forEach((b) => b.addEventListener('click', () => {
    const v = b.dataset[attr];
    appliquer(v, true);
    const u = new URL(location.href);
    if (v === 'tous') u.searchParams.delete(cleUrl); else u.searchParams.set(cleUrl, v);
    history.replaceState(history.state, '', u);
  }));
}

/* Les vins : toucher une bouteille de l'étagère mène à sa fiche, qui s'éclaire. */
function etagereVersFiche() {
  $$('.etagere-place').forEach((b) => b.addEventListener('click', () => {
    const tous = $('.catalogue .filtre[data-filtre="tous"]');
    if (tous && tous.getAttribute('aria-pressed') !== 'true') tous.click();
    const fiche = $(`.fiche[data-vin="${b.dataset.vin}"]`);
    if (!fiche) return;
    aller(fiche);
    fiche.classList.remove('fiche--vue'); void fiche.offsetWidth; fiche.classList.add('fiche--vue');
  }));
}

/* Les vins : les six bouteilles se posent sur l'étagère, l'une après l'autre. */
function etagere(depuis = 0) {
  const places = $$('.etagere-place');
  if (!places.length || !gsap) return;
  gsap.fromTo(places, { y: -46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: 'bounce.out', delay: depuis });
}

/* Le domaine : le 2,5 compte, les rangs se tracent sous le chiffre. */
function rangs(depuis = 0) {
  const n = $('.dt-nombre');
  if (!n || !gsap) return;
  const fin = parseFloat(n.textContent.replace(',', '.')), virgule = n.textContent.includes(',');
  const o = { v: 0 };
  gsap.to(o, { v: fin, duration: 1.4, delay: depuis, ease: 'power2.out', onUpdate: () => { const t = o.v.toFixed(1); n.textContent = virgule ? t.replace('.', ',') : t; } });
  const traits = $$('.dt-rangs path');
  gsap.fromTo(traits, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 1.1, stagger: 0.07, delay: depuis + 0.2, ease: 'power2.out' });
}

/* Ceux qui ont transmis : la corde se déroule d'un nom à l'autre, les nœuds se posent. */
function filPasseurs() {
  const sec = $('.passeurs');
  if (!sec || !gsap || !ST()) return;
  const traits = $$('.passeurs-fil path', sec), noeuds = $$('.passeur-noeud', sec), liste = $('.passeurs-liste', sec);
  traits.forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
  const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 70%', end: 'center 55%', scrub: 0.6 } });
  tl.to(traits, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0)
    .fromTo(noeuds, { scale: 0 }, { scale: 1, duration: 0.2, stagger: 0.25, ease: 'back.out(3)' }, 0.05)
    .fromTo(liste, { '--fil': 0 }, { '--fil': 1, duration: 1, ease: 'none' }, 0);
}

/* Les Maranges dans le verre : les taches de robe s'étalent. */
function robe() {
  const ul = $('[data-effet="robe"]');
  if (!ul || !gsap || !ST()) return;
  const taches = $$('.robe-tache', ul);
  gsap.fromTo(taches, { '--robe': 0.15 }, { '--robe': 1, duration: 0.9, stagger: 0.18, ease: 'elastic.out(1, .6)', scrollTrigger: { trigger: ul, start: 'top 85%' } });
}

/* Distributeurs : le tampon se pose, d'un coup sec. */
function tampon() {
  const t = $('[data-effet="tampon"]');
  if (!t || !gsap || !ST()) return;
  gsap.fromTo(t, { scale: 1.6, rotate: -22, opacity: 0 }, { scale: 1, rotate: -8, opacity: 1, duration: 0.45, ease: 'power4.in', scrollTrigger: { trigger: t, start: 'top 80%' } });
}

/* Formulaire en trois étapes : une étape à la fois, vérifiée avant la suivante, récapitulatif à la dernière.
   Sans JavaScript, les trois blocs restent à la suite (le socle simule l'envoi dans les deux cas). */
function formulaireEtapes() {
  const f = $('form[data-etapes]');
  if (!f) return;
  const etapes = $$('.etape', f), prec = $('[data-prec]', f), suiv = $('[data-suiv]', f);
  const numero = $('[data-etape-numero]'), nom = $('[data-etape-nom]'), barre = $('.etapes-barre');
  const recap = $('[data-recap]', f), recapTexte = $('[data-recap-texte]', f);
  const fr = document.documentElement.lang === 'fr';
  const msgRequis = fr ? 'Ce champ est à remplir.' : 'Please fill in this field.';
  const msgEmail = fr ? 'Adresse e-mail à vérifier.' : 'Please check this e-mail address.';
  let k = 0;
  const erreur = (c, m) => {
    const id = 'erreur-' + c.id;
    let p = document.getElementById(id);
    if (!m) { if (p) p.textContent = ''; c.removeAttribute('aria-invalid'); return; }
    if (!p) { p = document.createElement('p'); p.id = id; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); c.closest('.champ').appendChild(p); c.setAttribute('aria-describedby', id); }
    p.textContent = m; c.setAttribute('aria-invalid', 'true');
  };
  const valide = (i) => {
    let premier = null;
    $$('input, select, textarea', etapes[i]).forEach((c) => {
      const v = (c.value || '').trim();
      const m = c.required && !v ? msgRequis : (v && c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? msgEmail : '');
      erreur(c, m); if (m && !premier) premier = c;
    });
    if (premier) premier.focus();
    return !premier;
  };
  const texteChoix = (s) => s && s.value ? s.options[s.selectedIndex].text : '';
  const montrer = (i, focus) => {
    k = i;
    etapes.forEach((e, j) => { e.classList.toggle('etape-cachee', j !== i); e.classList.toggle('etape-entre', j === i); });
    prec.hidden = i === 0; suiv.hidden = i === etapes.length - 1;
    if (numero) numero.textContent = String(i + 1);
    if (nom) nom.textContent = etapes[i].dataset.nom;
    if (barre) barre.style.setProperty('--avance', ((i + 1) / etapes.length).toFixed(3));
    if (i === etapes.length - 1 && recap) {
      const parts = [texteChoix(f.sujet), texteChoix(f.vin), f.dates.value, [f.nom.value, f.email.value].filter(Boolean).join(', '), f.pays.value, f.societe.value].filter((x) => x && x.trim());
      recapTexte.textContent = parts.join(' · '); recap.hidden = !parts.length;
    }
    if (focus) { const c = $('input, select, textarea', etapes[i]); if (c) c.focus({ preventScroll: true }); }
  };
  suiv.addEventListener('click', () => { if (valide(k)) montrer(Math.min(etapes.length - 1, k + 1), true); });
  prec.addEventListener('click', () => montrer(Math.max(0, k - 1), true));
  /* Envoi depuis une étape cachée (touche Entrée) : revenir à la première étape incomplète. */
  f.addEventListener('submit', (e) => { for (let i = 0; i < etapes.length; i++) if (!valide(i)) { e.preventDefault(); e.stopImmediatePropagation(); montrer(i, false); valide(i); return; } }, true);
  montrer(0, false);
}

/* Formulaire : le bouton se scelle à l'envoi (le socle simule l'envoi). */
function sceau() {
  const b = $('[data-effet="sceau"]');
  if (!b) return;
  b.closest('form').addEventListener('submit', () => { setTimeout(() => { if (b.disabled) b.classList.add('scelle'); }, 0); });
}

demarrer({
  preparer() {
    filtres('.catalogue .filtre', '.fiche', 'couleur', 'filtre', 'couleur');
    filtres('.filtres--pays .filtre', '.adresse', 'pays', 'pays');
    filPasseurs();
    etagereVersFiche();
    robe();
    tampon();
    formulaireEtapes();
    sceau();
    poussiere();
    scenePipette();
    clavierVigne();
    rature();
    epingles();
  },
  /* Intro : le chêne du logo pousse de bas en haut, la signature s'écrit, puis le chêne glisse jusqu'à la photo
     de la cuve et le panneau s'ouvre sur elle (versObjet, fin à 2,3 s). */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-embleme', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power2.out' }, 0.05)
      .fromTo('.ouverture-signature', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45 }, 0.45)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.55)
      .to('.ouverture-signature, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 0.92);
    versObjet(tl, { a: 1.0 });
    if ($('.hero-ligne')) {
      tl.set('.hero-titre', { opacity: 1 }, 1.45)
        .fromTo('.hero-ligne', { yPercent: 135, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.12 }, 1.45)
        .fromTo('.hero-sur, .hero-intro, .hero-actions, .hero-infos', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, 1.6);
    } else {
      tl.call(() => arriveePage(), null, 1.45);
    }
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero-titre, .hero-sur, .hero-intro, .hero-actions, .hero-infos, [data-tete]', { opacity: 1, y: 0 });
    gsap.set('.hero-ligne', { yPercent: 0, y: 0 });
    ratureFinale();
    $$('.etagere-place').forEach((p) => gsap.set(p, { y: 0, opacity: 1 }));
    gsap.set('.dt-rangs path', { scaleX: 1 });
    $$('[data-effet="epingles"], [data-effet="arcs"], [data-effet="carte-choix"]').forEach((f) => f._fin && f._fin());
  },
  arrivee() {
    if (!gsap) return;
    if ($('.hero-ligne')) {
      gsap.set('.hero-titre', { opacity: 1 });
      gsap.fromTo('.hero-ligne', { yPercent: 135, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.15 });
      gsap.fromTo('.hero-sur, .hero-intro, .hero-actions, .hero-infos', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.3 });
    } else arriveePage();
  },
});

/* Ouverture des pages intérieures : leurs éléments [data-tete] montent l'un après l'autre. */
function arriveePage() {
  const els = $$('[data-tete]');
  if (!els.length || !gsap) return;
  gsap.fromTo(els, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' });
  etagere(0.25);
  rangs(0.2);
}
