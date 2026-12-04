/* Outil de travail : parcours des interactions ajoutées en v2. */
import { createRequire } from 'node:module';
import { demarrerServeur } from './serveur.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const err = []; p.on('pageerror', (e) => err.push(String(e))); p.on('console', (m) => m.type() === 'error' && err.push(m.text()));
const att = (t) => p.waitForTimeout(t);
// Accueil : index de la pipette
await p.goto(srv.adresse + '/'); await att(3500);
await p.click('.pi-bouton[data-aller="4"]', { force: true }).catch(() => {});
await p.evaluate(() => document.querySelector('#pipette').scrollIntoView()); await att(800);
await p.click('.pi-bouton[data-aller="4"]'); await att(2200);
console.log('pipette fiche courante :', await p.$eval('.pf.est-courant .pf-nom', (e) => e.textContent.trim()));
await p.screenshot({ path: '_suivi/captures/e-pip.jpg', type: 'jpeg', quality: 60 });
// Vins : bouteille de l'étagère
await p.goto(srv.adresse + '/vins'); await att(3500);
await p.click('.etagere-place[data-vin="les-noces-2023"]'); await att(1500);
console.log('vins : fiche vue', await p.$eval('.fiche--vue h2', (e) => e.textContent.trim()).catch(() => 'aucune'));
await p.screenshot({ path: '_suivi/captures/e-vins.jpg', type: 'jpeg', quality: 60 });
// Où trouver : filtre et petite carte
await p.goto(srv.adresse + '/ou-trouver'); await att(3500);
await p.evaluate(() => document.querySelector('#liste').scrollIntoView()); await att(800);
await p.click('.filtres--pays .filtre[data-pays="japon"]'); await att(900);
console.log('carte : actifs', await p.$$eval('.liste-carte .actif', (l) => l.map((e) => e.tagName + ':' + e.dataset.pays)), 'cartes visibles', await p.$$eval('.adresse:not([hidden])', (l) => l.length));
await p.screenshot({ path: '_suivi/captures/e-ou.jpg', type: 'jpeg', quality: 60 });
// Visites : étapes
await p.goto(srv.adresse + '/visites?sujet=dispo&vin=arpete-2025'); await att(3500);
await p.evaluate(() => document.querySelector('#formulaire').scrollIntoView()); await att(600);
await p.click('[data-suiv]'); await att(400);
console.log('étape après 1 :', await p.$eval('[data-etape-numero]', (e) => e.textContent));
await p.click('[data-suiv]'); await att(400);
console.log('erreurs étape 2 :', await p.$$eval('.champ-erreur', (l) => l.map((e) => e.textContent).filter(Boolean)));
await p.fill('#f-nom', 'Test'); await p.fill('#f-email', 'test@exemple.fr'); await p.click('[data-suiv]'); await att(400);
console.log('étape :', await p.$eval('[data-etape-numero]', (e) => e.textContent), 'récap :', await p.$eval('[data-recap-texte]', (e) => e.textContent));
await p.fill('#f-message', 'Bonjour'); await p.click('button[type=submit]'); await att(500);
console.log('message :', await p.$eval('[data-message-envoi]', (e) => e.hidden ? 'caché' : e.textContent));
await p.screenshot({ path: '_suivi/captures/e-form.jpg', type: 'jpeg', quality: 60 });
console.log(err.length ? 'ERREURS ' + err.join(' | ') : 'sans erreur');
await b.close(); await srv.fermer(); process.exit(0);
