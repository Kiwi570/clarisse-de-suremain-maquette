/* Outil de travail : part du premier écran qui change en 2 s après l'intro. */
import { createRequire } from 'node:module';
import { demarrerServeur } from './serveur.mjs';
const req = createRequire(import.meta.url);
const { chromium } = req('playwright'); const sharp = req('sharp');
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: w < 760, hasTouch: w < 760 });
  await p.goto(srv.adresse + '/'); await p.waitForTimeout(4500);
  const a = await sharp(await p.screenshot()).raw().toBuffer(); await p.waitForTimeout(2000);
  const c = await sharp(await p.screenshot()).raw().toBuffer();
  let n = 0; for (let i = 0; i < a.length; i += 3) if (Math.abs(a[i] - c[i]) + Math.abs(a[i + 1] - c[i + 1]) + Math.abs(a[i + 2] - c[i + 2]) > 24) n++;
  console.log(w, (100 * n / (a.length / 3)).toFixed(1) + ' %'); await p.close();
}
await b.close(); await srv.fermer(); process.exit(0);
