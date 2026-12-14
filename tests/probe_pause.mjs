import { chromium } from 'playwright-core';
import path from 'node:path';
const OUT = path.resolve('tests/shots');
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true,
  args: ['--use-angle=d3d11', '--enable-gpu', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'load' });
await page.waitForFunction(() => window.__EMBER__ && window.__EMBER__.state === 'title', null, { timeout: 60000 });
await page.click('#btn-start');
await page.waitForTimeout(900);
console.log('after start:', await page.evaluate(() => ({ state: window.__EMBER__.state, locked: !!document.pointerLockElement })));
if (await page.evaluate(() => window.__EMBER__.state) === 'lockwait') await page.evaluate(() => window.__EMBER__.debugPlay());
await page.waitForTimeout(400);
await page.evaluate(() => document.exitPointerLock && document.exitPointerLock());
await page.waitForTimeout(500);
console.log('after exitPointerLock:', await page.evaluate(() => ({ state: window.__EMBER__.state, pauseVisible: !document.querySelector('#screen-pause').classList.contains('hidden') })));
await page.screenshot({ path: path.join(OUT, 'ui_pause.png') });
const resume = await page.$('#btn-resume');
if (resume) {
  await resume.click();
  await page.waitForTimeout(1000);
  console.log('after resume:', await page.evaluate(() => ({ state: window.__EMBER__.state, locked: !!document.pointerLockElement, pauseVisible: !document.querySelector('#screen-pause').classList.contains('hidden'), lockHint: !document.querySelector('#lock-hint').classList.contains('hidden') })));
  await page.screenshot({ path: path.join(OUT, 'ui_resumed.png') });
}
console.log('ERRORS', errors.length, errors.slice(0, 4));
await browser.close();
