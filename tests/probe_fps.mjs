import { chromium } from 'playwright-core';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const variants = [
  { name: 'd3d11', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--window-size=1280,720'] },
  { name: 'swiftshader', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--mute-audio', '--window-size=1280,720'] },
];
for (const v of variants) {
  let browser;
  try {
    browser = await chromium.launch({ executablePath: CHROME, headless: true, args: v.args });
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => window.__EMBER__ && window.__EMBER__.state === 'title', null, { timeout: 90000 });
    const info = await page.evaluate(() => {
      const gl = document.getElementById('game-canvas').getContext('webgl2') || document.getElementById('game-canvas').getContext('webgl');
      const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
      return { renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'n/a' };
    });
    const fps = await page.evaluate(() => new Promise((res) => {
      let n = 0; const t0 = performance.now();
      function tick() { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(tick); else res(n / ((performance.now() - t0) / 1000)); }
      requestAnimationFrame(tick);
    }));
    console.log(v.name, JSON.stringify({ info, titleFps: +fps.toFixed(1), errors }));
    await page.evaluate(() => { window.__EMBER_DEBUG_GOD__ = true; window.__EMBER__.debugPlay(); });
    await new Promise((r) => setTimeout(r, 1000));
    const fps2 = await page.evaluate(() => new Promise((res) => {
      let n = 0; const t0 = performance.now();
      function tick() { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(tick); else res(n / ((performance.now() - t0) / 1000)); }
      requestAnimationFrame(tick);
    }));
    console.log(v.name, 'playFps', +fps2.toFixed(1));
  } catch (e) {
    console.log(v.name, 'FAILED', e.message.split('\n')[0]);
  } finally {
    if (browser) await browser.close();
  }
}
