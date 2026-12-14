import { chromium } from 'playwright-core';
import path from 'node:path';
const OUT = path.resolve('tests/shots');
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true,
  args: ['--use-angle=d3d11', '--enable-gpu', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio'],
});
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'load' });
await page.waitForFunction(() => window.__EMBER__ && window.__EMBER__.state === 'title', null, { timeout: 60000 });
await page.click('#btn-start');
await page.waitForTimeout(900);
if (await page.evaluate(() => window.__EMBER__.state) === 'lockwait') await page.evaluate(() => window.__EMBER__.debugPlay());
await page.waitForTimeout(500);
await page.evaluate(() => window.__EMBER__.debugInput({ adsHeld: true }));
await page.waitForTimeout(700);
await page.screenshot({ path: path.join(OUT, 'ads_probe_normal.png') });
console.log('rifle', await page.evaluate(() => {
  const w = window.__EMBER__.weapons;
  const m = w.models.rifle;
  return { ads: w.adsBlend, retVisible: m.reticle.visible, retOpacity: m.retMat.opacity, flashVisible: m.flash.group.visible, rootVisible: w.root.visible };
}));
await page.evaluate(() => { window.__EMBER__.weapons.models.rifle.reticle.visible = false; });
await page.waitForTimeout(120);
await page.screenshot({ path: path.join(OUT, 'ads_probe_noreticle.png') });
await page.evaluate(() => { window.__EMBER__.weapons.models.rifle.reticle.visible = false; window.__EMBER__.weapons.root.visible = false; });
await page.waitForTimeout(120);
await page.screenshot({ path: path.join(OUT, 'ads_probe_noweapon.png') });
await page.evaluate(() => {
  const E = window.__EMBER__;
  E.weapons.root.visible = true;
  E.weapons.models.rifle.reticle.visible = true;
  E.weapons.models.rifle.flash.group.visible = false;
  E.debugTeleport(-51.5, -8, 0, -0.08);
});
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(OUT, 'ads_zoneA.png') });
await browser.close();
