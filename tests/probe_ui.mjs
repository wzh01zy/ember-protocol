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
// title -> controls
await page.click('#btn-controls');
await page.waitForTimeout(200);
console.log('controls open:', await page.evaluate(() => !document.querySelector('#screen-controls').classList.contains('hidden')));
await page.screenshot({ path: path.join(OUT, 'ui_controls.png') });
await page.click('#screen-controls [data-close]');
await page.waitForTimeout(150);
// title -> settings
await page.click('#btn-settings');
await page.waitForTimeout(200);
console.log('settings open:', await page.evaluate(() => !document.querySelector('#screen-settings').classList.contains('hidden')));
await page.locator('#set-sens').evaluate((el) => { el.value = '1.4'; el.dispatchEvent(new Event('input', { bubbles: true })); });
await page.locator('#set-fov').evaluate((el) => { el.value = '84'; el.dispatchEvent(new Event('input', { bubbles: true })); });
await page.locator('#set-motionblur').evaluate((el) => { el.checked = false; el.dispatchEvent(new Event('change', { bubbles: true })); });
await page.waitForTimeout(150);
await page.screenshot({ path: path.join(OUT, 'ui_settings.png') });
console.log('settings values:', await page.evaluate(() => ({ sens: document.querySelector('#set-sens-out').textContent, fov: document.querySelector('#set-fov-out').textContent, saved: JSON.parse(localStorage.getItem('ember-settings') || '{}') })));
await page.click('#screen-settings [data-close]');
await page.waitForTimeout(150);
// start and pause via Escape from lockwait if applicable, else play
await page.click('#btn-start');
await page.waitForTimeout(700);
let state = await page.evaluate(() => window.__EMBER__.state);
if (state === 'lockwait') {
  await page.keyboard.press('Escape');
  await page.waitForTimeout(350);
  console.log('escape from lockwait state:', await page.evaluate(() => window.__EMBER__.state), 'pause visible:', await page.evaluate(() => !document.querySelector('#screen-pause').classList.contains('hidden')));
  await page.screenshot({ path: path.join(OUT, 'ui_pause.png') });
} else {
  console.log('state after start:', state);
}
console.log('ERRORS', errors.length, errors.slice(0, 5));
await browser.close();
