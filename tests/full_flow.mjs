// End-to-end mission flow verification. Uses condition-based waits so it also
// passes under slow software (SwiftShader) rendering where game time is clamped.
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const URL = process.env.TEST_URL || 'http://127.0.0.1:5173/';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const shotDir = 'tests/shots';
fs.mkdirSync(shotDir, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--window-size=1600,900'],
});
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
const errors = [];
page.on('pageerror', (e) => { errors.push('pageerror: ' + e.message); console.log('[pageerror]', e.message); });
page.on('console', (m) => { if (m.type() === 'error') { errors.push('console: ' + m.text()); console.log('[console.error]', m.text()); } });

const waitFor = (fn, timeout = 60000, label = '') => page.waitForFunction(fn, null, { timeout, polling: 100 }).catch((e) => {
  console.log('WAIT FAILED', label, '-', e.message.split('\n')[0]);
  return null;
});
const log = (label, obj) => console.log(label, JSON.stringify(obj));

await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
await waitFor(() => window.__EMBER__ && window.__EMBER__.state === 'title', 90000, 'title');
await sleep(500);
await page.evaluate(() => { window.__EMBER_DEBUG_GOD__ = true; window.__EMBER__.debugPlay(); });
await sleep(500);
log('started', await page.evaluate(() => ({ state: window.__EMBER__.state, hp: window.__EMBER__.player.health })));

// --- Shooting & damage check: isolated grunt, auto-aim at chest while firing ---
await page.evaluate(() => {
  const b = window.__EMBER__;
  const e = b.enemies.spawn('grunt', 3, 42, { alerted: true });
  window.__TEST_ENEMY__ = e;
  b.debugTeleport(0, 46, 0, 0);
  window.__AIM__ = setInterval(() => {
    const p = b.player, en = window.__TEST_ENEMY__;
    if (!en.alive) return;
    const ex = en.pos.x, ez = en.pos.z;
    const tx = ex - p.pos.x, tz = ez - p.pos.z;
    p.yaw = Math.atan2(-tx, -tz);
    const eye = p.pos.y + 1.68;
    p.pitch = Math.atan2((en.pos.y + 1.35) - eye, Math.hypot(tx, tz));
  }, 30);
  b.debugInput({ adsHeld: true, firePressed: true });
});
const killed = await waitFor(() => window.__TEST_ENEMY__ && !window.__TEST_ENEMY__.alive, 25000, 'enemy killed');
await page.evaluate(() => { clearInterval(window.__AIM__); window.__EMBER__.debugInput({ fireHeld: false, adsHeld: false }); });
await sleep(250);
log('shooting result', await page.evaluate(() => ({
  killed: !window.__TEST_ENEMY__.alive, hp: window.__TEST_ENEMY__.hp, kills: window.__EMBER__.mission.kills,
  mag: window.__EMBER__.weapons.hudState().mag, weapon: window.__EMBER__.weapons.hudState().id,
})));
console.log('kill wait:', killed ? 'ok' : 'TIMEOUT');

// --- Weapon switch & reload ---
await page.evaluate(() => window.__EMBER__.debugInput({ switchTo: 'pistol' }));
await waitFor(() => window.__EMBER__.weapons.hudState().id === 'pistol' && !window.__EMBER__.weapons.hudState().switching, 20000, 'pistol');
log('switched', await page.evaluate(() => ({ id: window.__EMBER__.weapons.hudState().id, mode: window.__EMBER__.weapons.state.mode })));
await page.evaluate(() => window.__EMBER__.debugInput({ switchTo: 'rifle' }));
await waitFor(() => window.__EMBER__.weapons.hudState().id === 'rifle' && !window.__EMBER__.weapons.hudState().switching, 20000, 'rifle');
await page.evaluate(() => window.__EMBER__.debugInput({ reloadPressed: true }));
await waitFor(() => window.__EMBER__.weapons.hudState().mode === 'reloading', 10000, 'reloading');
log('reloading', await page.evaluate(() => ({ mode: window.__EMBER__.weapons.hudState().mode, progress: +window.__EMBER__.weapons.hudState().reloadProgress.toFixed(2) })));
await page.screenshot({ path: `${shotDir}/flow_reload.png` });
const reloaded = await waitFor(() => window.__EMBER__.weapons.hudState().mode === 'ready' && window.__EMBER__.weapons.hudState().mag === 30, 30000, 'reloaded');
log('reloaded', await page.evaluate(() => ({ mode: window.__EMBER__.weapons.hudState().mode, mag: window.__EMBER__.weapons.hudState().mag })));
console.log('reload wait:', reloaded ? 'ok' : 'TIMEOUT');

// --- Terminal A ---
await page.evaluate(() => window.__EMBER__.debugTeleport(-51.5, -11.6, 0, -0.06));
await sleep(300);
await page.keyboard.down('e');
const aDone = await waitFor(() => window.__EMBER__.mission.zoneA === true, 30000, 'terminal A');
await page.keyboard.up('e');
log('terminalA', await page.evaluate(() => ({ zoneA: window.__EMBER__.mission.zoneA, completed: window.__EMBER__.world.terminalA.completed, score: window.__EMBER__.mission.score })));
console.log('terminalA wait:', aDone ? 'ok' : 'TIMEOUT');
await page.screenshot({ path: `${shotDir}/flow_terminalA_done.png` });

// --- Terminal B ---
await page.evaluate(() => window.__EMBER__.debugTeleport(50.5, -4.6, 0, -0.05));
await sleep(300);
await page.keyboard.down('e');
const bDone = await waitFor(() => window.__EMBER__.mission.zoneB === true, 30000, 'terminal B');
await page.keyboard.up('e');
log('terminalB', await page.evaluate(() => ({ zoneB: window.__EMBER__.mission.zoneB, completed: window.__EMBER__.world.terminalB.completed })));
console.log('terminalB wait:', bDone ? 'ok' : 'TIMEOUT');

// Boss sequence
const bossSpawned = await waitFor(() => window.__EMBER__.mission.bossSpawned === true, 30000, 'boss spawned');
await sleep(400);
log('assault', await page.evaluate(() => ({
  bossSpawned: window.__EMBER__.mission.bossSpawned, phase: window.__EMBER__.mission.phase,
  boss: window.__EMBER__.enemies.boss ? { hp: window.__EMBER__.enemies.boss.hp, alive: window.__EMBER__.enemies.boss.alive } : null,
})));
console.log('boss spawn wait:', bossSpawned ? 'ok' : 'TIMEOUT');
await page.evaluate(() => window.__EMBER__.debugTeleport(0, -37, 0, 0.03));
await sleep(600);
await page.screenshot({ path: `${shotDir}/flow_boss.png` });

// Boss kill (test hook) then wait for core to come online (2.6s game time)
await page.evaluate(() => {
  const boss = window.__EMBER__.enemies.boss;
  if (boss) boss.takeDamage(99999, 'core');
});
const coreUp = await waitFor(() => window.__EMBER__.mission.bossDead && window.__EMBER__.mission.coreActive, 30000, 'core online');
log('boss defeated', await page.evaluate(() => ({
  bossDead: window.__EMBER__.mission.bossDead, coreActive: window.__EMBER__.mission.coreActive,
  termCActive: window.__EMBER__.world.terminalC.active, termCMode: window.__EMBER__.world.terminalC.mode,
})));
console.log('core wait:', coreUp ? 'ok' : 'TIMEOUT');

// --- Terminal C ---
await page.evaluate(() => window.__EMBER__.debugTeleport(4.5, -49.2, 0, -0.06));
await sleep(300);
await page.keyboard.down('e');
const cDone = await waitFor(() => window.__EMBER__.mission.coreDone === true, 30000, 'terminal C');
await page.keyboard.up('e');
log('terminalC', await page.evaluate(() => ({
  coreDone: window.__EMBER__.mission.coreDone, extractionActive: window.__EMBER__.mission.extractionActive,
  evacTimer: window.__EMBER__.mission.evacTimer,
})));
console.log('terminalC wait:', cDone ? 'ok' : 'TIMEOUT');
await page.evaluate(() => window.__EMBER__.debugTeleport(0, 32, 0, -0.03));
await sleep(400);
await page.screenshot({ path: `${shotDir}/flow_extraction.png` });

// --- Hold extraction zone until victory ---
await page.evaluate(() => window.__EMBER__.debugTeleport(0, 37, 0, 0));
const won = await waitFor(() => window.__EMBER__.state === 'result', 60000, 'victory');
await sleep(400);
log('final', await page.evaluate(() => ({
  state: window.__EMBER__.state, won: window.__EMBER__.mission.won,
  resultVisible: !document.getElementById('screen-result').classList.contains('hidden'),
  resultClass: document.getElementById('screen-result').className,
  title: document.getElementById('result-title').textContent,
  kills: window.__EMBER__.mission.kills, score: window.__EMBER__.mission.score,
})));
console.log('victory wait:', won ? 'ok' : 'TIMEOUT');
await page.screenshot({ path: `${shotDir}/flow_result.png` });

console.log('ERRORS:', errors.length, errors.slice(0, 10));
await browser.close();
process.exit(errors.length ? 1 : 0);
