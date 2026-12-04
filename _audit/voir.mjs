/* Outil de travail : captures rapides d'une page à plusieurs positions de défilement (pas un contrôle de l'audit). */
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { demarrerServeur } from './serveur.mjs';
const [,, chemin = '/', taille = '1440x900', positions = '0', sortie = '_suivi/captures/vue'] = process.argv;
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(process.cwd());

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 760, hasTouch: w < 760 });
const p = await ctx.newPage();
const erreurs = [];
p.on('pageerror', (e) => erreurs.push(String(e)));
p.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
await p.goto(srv.adresse + chemin, { waitUntil: 'load' });
await p.waitForTimeout(3200);
const H = await p.evaluate(() => document.documentElement.scrollHeight);
let i = 0;
for (const pos of positions.split(',')) {
  const y = pos.endsWith('%') ? Math.round(parseFloat(pos) / 100 * (H - h)) : pos.startsWith('#') ? await p.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, pos) : +pos;
  await p.evaluate((y) => window.scrollTo(0, y), y);
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${sortie}-${w}-${i++}.jpg`, type: 'jpeg', quality: 62 });
}
console.log('hauteur', H, 'écrans', (H / h).toFixed(1), erreurs.length ? 'ERREURS ' + erreurs.join(' | ') : 'sans erreur');
await b.close(); await srv.fermer(); process.exit(0);
