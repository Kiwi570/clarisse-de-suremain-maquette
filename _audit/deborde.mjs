/* Outil de travail : éléments qui dépassent à droite à une largeur donnée. */
import { createRequire } from 'node:module';
import { demarrerServeur } from './serveur.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [,, chemin, w = '320'] = process.argv;
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: 700 } });
await p.goto(srv.adresse + chemin); await p.waitForTimeout(3500);
const r = await p.evaluate(() => { const W = document.documentElement.clientWidth; const out = []; for (const el of document.querySelectorAll('body *')) { const b = el.getBoundingClientRect(); if (b.right > W + 1 && b.width > 0) out.push(el.tagName + '.' + el.className + ' ' + Math.round(b.right)); } return [document.documentElement.scrollWidth, out.slice(0, 12)]; });
console.log(r); await b.close(); await srv.fermer(); process.exit(0);
