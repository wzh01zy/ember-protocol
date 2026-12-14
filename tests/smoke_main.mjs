import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('tests/shots');
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: [
    '--use-angle=d3d11', '--enable-gpu', '--enable-webgl', '--ignore-gpu-blocklist',
    '--enable-gpu-rasterization', '--disable-frame-rate-limit',
    '--autoplay-policy=no-user-gesture-required', '--mute-audio',
  ],
});
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const errors = [], warnings = [];
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text());
  else if (m.type() === 'warning') warnings.push(m.text());
});
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + (e.stack || e.message)));

const t0 = Date.now();
await page.goto(process.env.TEST_URL || 'http://127.0.0.1:5173/', { waitUntil: 'load', timeout: 60000 });
try {
  await page.waitForFunction(() => window.__EMBER__ && window.__EMBER__.state === 'title', null, { timeout: 120000 });
} catch (e) {
  console.log('BOOT TIMEOUT. errors:', errors.slice(0, 20));
  await page.screenshot({ path: path.join(OUT, 'boot_fail.png') });
  await browser.close();
  process.exit(1);
}
console.log('title reached in ms:', Date.now() - t0);
await page.waitForTimeout(1800);
await page.screenshot({ path: path.join(OUT, 'title.png') });
const titleInfo = await page.evaluate(() => ({
  state: window.__EMBER__.state,
  hud: !!document.querySelector('#hud'),
  loadingHidden: document.querySelector('#screen-loading').classList.contains('hidden'),
  titleVisible: !document.querySelector('#screen-title').classList.contains('hidden'),
}));
console.log('title info', JSON.stringify(titleInfo));

await page.click('#btn-start');
await page.waitForTimeout(1400);
let st = await page.evaluate(() => window.__EMBER__.state);
console.log('state after click:', st);
if (st === 'lockwait') {
  await page.evaluate(() => window.__EMBER__.debugPlay());
  await page.waitForTimeout(400);
}
st = await page.evaluate(() => window.__EMBER__.state);
console.log('state after debugPlay:', st);
await page.waitForTimeout(1500);
await page.screenshot({ path: path.join(OUT, 'play_spawn.png') });

// Move forward + fire on spawn
await page.keyboard.down('KeyW');
await page.evaluate(() => window.__EMBER__.debugInput({ fireHeld: true }));
await page.waitForTimeout(1300);
await page.screenshot({ path: path.join(OUT, 'play_fire.png') });
await page.evaluate(() => window.__EMBER__.debugInput({ fireHeld: false }));
await page.keyboard.up('KeyW');
await page.waitForTimeout(400);

// ADS screenshot
await page.evaluate(() => window.__EMBER__.debugInput({ adsHeld: true }));
await page.waitForTimeout(700);
await page.screenshot({ path: path.join(OUT, 'play_ads.png') });
await page.evaluate(() => window.__EMBER__.debugInput({ adsHeld: false }));

// Teleport to zone A terminal for a vista screenshot
await page.evaluate(() => window.__EMBER__.debugTeleport(-51.5, -8, 0.0, -0.08));
await page.waitForTimeout(900);
await page.screenshot({ path: path.join(OUT, 'vista_zoneA.png') });

// Summary diagnostics
const info = await page.evaluate(() => {
  const E = window.__EMBER__;
  let weapon = null;
  try { weapon = E.weapons.hudState(); } catch (e) { weapon = String(e); }
  let player = null;
  try { player = { x: E.player.pos.x, y: E.player.pos.y, z: E.player.pos.z, health: E.player.health }; } catch (e) { player = String(e); }
  return {
    state: E.state,
    weapon, player,
    fps: E.getFps ? E.getFps() : undefined,
  };
});
console.log('info:', JSON.stringify(info));
console.log('errors:', errors.length ? errors.slice(0, 4) : 'none');
console.log('warnings:', warnings.length ? warnings.slice(0, 4) : 'none');
await browser.close();
