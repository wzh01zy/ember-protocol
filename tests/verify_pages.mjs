import { chromium } from 'playwright-core';

const URL = process.env.PAGES_URL || 'https://wzh01zy.github.io/ember-protocol/';
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: [
    '--use-angle=d3d11', '--enable-gpu', '--enable-webgl', '--ignore-gpu-blocklist',
    '--autoplay-policy=no-user-gesture-required', '--mute-audio',
  ],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(URL, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => window.__EMBER__ && window.__EMBER__.state === 'title', null, { timeout: 120000 });
console.log('PAGES title reached:', await page.title());
await page.click('#btn-start');
await page.waitForTimeout(1000);
if (await page.evaluate(() => window.__EMBER__.state === 'lockwait')) {
  await page.evaluate(() => window.__EMBER__.debugPlay());
  await page.waitForTimeout(500);
}
console.log('PAGES state:', await page.evaluate(() => window.__EMBER__.state));
console.log('PAGES weapon:', await page.evaluate(() => window.__EMBER__.weapons.hudState().id));
console.log('PAGES errors:', errors.length, errors.slice(0, 5));
await browser.close();
