// Tactical HUD, menus glue, minimap/compass renderers.
import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pad = (n, len) => String(Math.max(0, Math.floor(n))).padStart(len, '0');
const RAD2DEG = 180 / Math.PI;

const WEAPON_DISPLAY = {
  rifle: { name: 'VK-7 隼', en: 'VK-7 FALCON // 5.56 AP', mode: '全自动', short: 'VK-7' },
  pistol: { name: 'M9 蝰蛇', en: 'M9 VIPER // 9MM HV', mode: '半自动', short: 'M9' },
};

const CARDINALS = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };

export function createHUD({ world, camera }) {
  const refs = {
    hud: $('hud'),
    loading: $('screen-loading'),
    title: $('screen-title'),
    pause: $('screen-pause'),
    controls: $('screen-controls'),
    settings: $('screen-settings'),
    result: $('screen-result'),
    lockHint: $('lock-hint'),
    flash: $('flash-layer'),
    damageVignette: $('damage-vignette'),
    lowHealth: $('low-health'),
    cinemaBars: $('cinema-bars'),
    objectiveList: $('objective-list'),
    minimap: $('minimap'),
    compass: $('compass'),
    alert: $('alert-banner'),
    alertText: $('alert-text'),
    score: $('score-value'),
    comboMult: $('combo-mult'),
    comboFill: $('combo-fill'),
    killfeed: $('killfeed'),
    bossBar: $('boss-bar'),
    bossName: document.querySelector('.boss-name'),
    bossHpText: $('boss-hp-text'),
    bossFill: $('boss-hp-fill'),
    healthValue: $('health-value'),
    healthFill: $('health-fill'),
    healthBar: document.querySelector('.health-bar'),
    healthStatus: $('health-status'),
    dashAbility: $('ability-dash'),
    dashFill: $('dash-fill'),
    grenadePips: $('grenade-pips'),
    weaponName: $('weapon-name'),
    weaponNameEn: $('weapon-name-en'),
    weaponMode: $('weapon-mode'),
    ammoMag: $('ammo-mag'),
    ammoReserve: $('ammo-reserve'),
    ammoFill: $('ammo-fill'),
    reloadHint: $('reload-hint'),
    weaponSlots: [...document.querySelectorAll('#weapon-slots .slot')],
    crosshair: $('crosshair'),
    hitmarker: $('hitmarker'),
    interact: $('interact-prompt'),
    interactTitle: $('interact-title'),
    interactFill: $('interact-fill'),
    interactSub: $('interact-sub'),
    radio: $('radio-subtitle'),
    radioText: $('radio-text'),
    radioSpeaker: document.querySelector('#radio-subtitle .radio-speaker'),
    toast: $('toast'),
    toastKicker: $('toast-kicker'),
    toastTitle: $('toast-title'),
    toastSub: $('toast-sub'),
    weaponBanner: $('weapon-banner'),
    markers: $('world-markers'),
    floatLayer: $('float-layer'),
    damageDirs: $('damage-dirs'),
    pauseObjective: $('pause-objective'),
    pauseKills: $('pause-kills'),
    pauseTime: $('pause-time'),
    loadingFill: $('loading-fill'),
    loadingPct: $('loading-pct'),
    loadingText: $('loading-text'),
    resultKicker: $('result-kicker'),
    resultTitle: $('result-title'),
    resultSub: $('result-sub'),
    resultRank: $('result-rank'),
    resultQuote: $('result-quote'),
    resultStats: $('result-stats'),
    scoreValueCache: null,
  };

  let visible = false;
  let timers = {};
  let markerList = [];
  let markerEls = [];
  let floats = [];
  let radioQueue = [];
  let radioActive = false;
  let radioTimer = 0;
  let currentCombo = 1;
  let cachedHealth = -1, cachedDash = -1, cachedGrenades = -1;
  let cachedAmmoId = null;

  /* ------------------------------------------------------------ */
  // Static world map (top-down)
  /* ------------------------------------------------------------ */
  const MAP_R = 90, MAP_SCALE = 4, MAP_SIZE = MAP_R * 2 * MAP_SCALE;
  const mapCanvas = document.createElement('canvas');
  mapCanvas.width = mapCanvas.height = MAP_SIZE;
  (function buildStaticMap() {
    const c = mapCanvas.getContext('2d');
    const C = MAP_SIZE / 2;
    c.clearRect(0, 0, MAP_SIZE, MAP_SIZE);
    // base
    c.fillStyle = '#081017';
    c.beginPath(); c.arc(C, C, MAP_R * MAP_SCALE, 0, Math.PI * 2); c.fill();
    const cx = (x) => C + x * MAP_SCALE;
    const cz = (z) => C + z * MAP_SCALE;
    // faint terrain rings
    c.strokeStyle = 'rgba(140,175,195,0.08)';
    c.lineWidth = 1;
    for (let r = 15; r <= 90; r += 15) {
      c.beginPath(); c.arc(C, C, r * MAP_SCALE, 0, Math.PI * 2); c.stroke();
    }
    for (let a = 0; a < 360; a += 45) {
      const rad = a * Math.PI / 180;
      c.beginPath();
      c.moveTo(C, C);
      c.lineTo(C + Math.cos(rad) * 90 * MAP_SCALE, C + Math.sin(rad) * 90 * MAP_SCALE);
      c.stroke();
    }
    // dirt roads / lanes
    c.lineCap = 'round';
    const roads = [
      [[0, 52], [0, 25], [-23, 22], [-36, 5], [-44, -12]],
      [[0, 25], [25, 20], [41, 10], [52, -4]],
      [[0, 25], [0, 4], [0, -16], [0, -40]],
      [[-36, 5], [-52, 4], [-58, 8]],
    ];
    for (const pass of [0, 1]) {
      for (const pts of roads) {
        c.strokeStyle = pass === 0 ? 'rgba(74,88,98,0.42)' : 'rgba(20,28,35,0.85)';
        c.lineWidth = pass === 0 ? 11 : 6;
        c.setLineDash(pass === 0 ? [] : [10, 9]);
        c.beginPath();
        c.moveTo(cx(pts[0][0]), cz(pts[0][1]));
        for (let i = 1; i < pts.length - 1; i++) {
          const xc = (pts[i][0] + pts[i + 1][0]) / 2, zc = (pts[i][1] + pts[i + 1][1]) / 2;
          c.quadraticCurveTo(cx(pts[i][0]), cz(pts[i][1]), cx(xc), cz(zc));
        }
        const last = pts[pts.length - 1];
        c.lineTo(cx(last[0]), cz(last[1]));
        c.stroke();
      }
    }
    c.setLineDash([]);
    // zone tints & rings
    const zones = [
      { ...world.zoneA, color: '#5fe0e6' },
      { ...world.zoneB, color: '#ffb054' },
      { ...world.zoneC, color: '#ff5148' },
    ];
    for (const z of zones) {
      const g = c.createRadialGradient(cx(z.center.x), cz(z.center.z), 0, cx(z.center.x), cz(z.center.z), z.radius * MAP_SCALE);
      g.addColorStop(0, z.color + '26');
      g.addColorStop(0.7, z.color + '10');
      g.addColorStop(1, z.color + '00');
      c.fillStyle = g;
      c.beginPath(); c.arc(cx(z.center.x), cz(z.center.z), z.radius * MAP_SCALE, 0, Math.PI * 2); c.fill();
      c.strokeStyle = z.color + '99';
      c.lineWidth = 2;
      c.beginPath(); c.arc(cx(z.center.x), cz(z.center.z), z.radius * MAP_SCALE, 0, Math.PI * 2); c.stroke();
      c.fillStyle = z.color;
      c.font = '700 34px Orbitron, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(z.code, cx(z.marker.x), cz(z.marker.z) - 2);
    }
    // colliders as layout
    for (const col of world.colliders) {
      if (col.maxY !== undefined && col.maxY < 0.35) continue;
      if (col.type === 'box') {
        const w = (col.maxX - col.minX) * MAP_SCALE, d = (col.maxZ - col.minZ) * MAP_SCALE;
        const x = cx(col.minX), y = cz(col.minZ);
        let colr = '#33424e';
        const zx = (col.minX + col.maxX) / 2, zz = (col.minZ + col.maxZ) / 2;
        if (Math.hypot(zx - world.zoneA.center.x, zz - world.zoneA.center.z) < 36) colr = '#3a4c59';
        else if (Math.hypot(zx - world.zoneB.center.x, zz - world.zoneB.center.z) < 38) colr = '#4a4238';
        else if (Math.hypot(zx - world.zoneC.center.x, zz - world.zoneC.center.z) < 38) colr = '#4a3b3a';
        c.fillStyle = colr;
        c.fillRect(x, y, w, d);
        c.strokeStyle = 'rgba(165,195,212,0.28)';
        c.lineWidth = 1;
        c.strokeRect(x + 0.5, y + 0.5, Math.max(0, w - 1), Math.max(0, d - 1));
      } else if (col.type === 'cyl') {
        const rr = Math.max(1.2, col.r * MAP_SCALE);
        c.fillStyle = '#3b4954';
        c.strokeStyle = 'rgba(165,195,212,0.26)';
        c.lineWidth = 1;
        c.beginPath(); c.arc(cx(col.x), cz(col.z), rr, 0, Math.PI * 2); c.fill(); c.stroke();
      }
    }
    // extraction & spawn
    const e = world.extraction;
    c.strokeStyle = 'rgba(255,154,74,0.75)';
    c.lineWidth = 2;
    c.setLineDash([7, 6]);
    c.beginPath(); c.arc(cx(e.center.x), cz(e.center.z), e.radius * MAP_SCALE, 0, Math.PI * 2); c.stroke();
    c.setLineDash([]);
    c.fillStyle = 'rgba(255,154,74,0.85)';
    c.font = '600 20px "Share Tech Mono", monospace';
    c.textAlign = 'center';
    c.fillText('LZ', cx(e.center.x), cz(e.center.z) + 7);
    c.fillStyle = 'rgba(200,220,235,0.5)';
    c.font = '600 18px "Share Tech Mono", monospace';
    c.fillText('START', cx(world.spawn.position.x), cz(world.spawn.position.z) + 5);
    // N label at rim (north = -z, up)
    c.fillStyle = 'rgba(111,228,232,0.75)';
    c.font = '600 22px Orbitron, sans-serif';
    c.fillText('N', C, C - MAP_R * MAP_SCALE + 18);
  })();

  function buildMarkers(list) {
    refs.markers.innerHTML = '';
    markerList = list.map((m) => ({
      ...m,
      position: m.position.clone ? m.position.clone() : new THREE.Vector3(m.position.x, m.position.y, m.position.z),
      el: null, distEl: null, lastDist: -1,
    }));
    for (const m of markerList) {
      const el = document.createElement('div');
      el.className = `world-marker ${m.cls || ''} ${m.state === 'locked' ? 'locked' : ''}`;
      el.innerHTML = `<div class="wm-hex"><span>${m.code}</span></div><div class="wm-label">${m.label}</div><div class="wm-dist">--</div>`;
      el.style.display = m.visible === false ? 'none' : '';
      refs.markers.appendChild(el);
      m.el = el;
      m.distEl = el.querySelector('.wm-dist');
    }
  }

  function updateMarkers(info) {
    const { camera, playerPos, yaw } = info;
    const W = window.innerWidth, H = window.innerHeight;
    for (const m of markerList) {
      if (!m.el) continue;
      if (m.visible === false) { m.el.style.display = 'none'; continue; }
      m.el.style.display = '';
      const v = m.position.clone().project(camera);
      let inFront = v.z < 1;
      let x = (v.x * 0.5 + 0.5) * W;
      let y = (-v.y * 0.5 + 0.5) * H;
      if (!inFront) { x = W - x; y = H - y; }
      // clamp to margins
      const mx = m.margin || 70;
      let cx = clamp(x, mx, W - mx), cy = clamp(y, 90, H - 150);
      const off = !inFront || Math.abs(cx - x) > 1 || Math.abs(cy - y) > 1;
      // keep edge markers clear of the minimap and objective panel
      if (off && cx < 390 && cy > 245 && cy < 640) cx = 390;
      if (off && cx < 270 && cy <= 245) cx = 270;
      m.el.classList.toggle('edge', off);
      // if behind camera, pin to lower edge direction
      if (!inFront) {
        const dx = m.position.x - playerPos.x, dz = m.position.z - playerPos.z;
        const fwd = -Math.sin(yaw) * dx - Math.cos(yaw) * dz;
        const right = Math.cos(yaw) * dx - Math.sin(yaw) * dz;
        const ang = Math.atan2(right, fwd);
        const px = W / 2 + Math.sin(ang) * (W * 0.4);
        const py = H * 0.62 + Math.cos(ang) * (H * 0.34);
        let sx = clamp(px, mx, W - mx), sy = clamp(py, 90, H - 150);
        if (sx < 390 && sy > 245 && sy < 640) sx = 390;
        if (sx < 270 && sy <= 245) sx = 270;
        m.el.style.left = `${sx}px`;
        m.el.style.top = `${sy}px`;
      } else {
        m.el.style.left = `${cx}px`;
        m.el.style.top = `${cy}px`;
      }
      const d = Math.round(m.position.distanceTo(playerPos));
      if (d !== m.lastDist) {
        m.lastDist = d;
        m.distEl.textContent = `${d} M`;
      }
    }
  }

  /* ------------------------------------------------------------ */
  // Minimap drawing
  /* ------------------------------------------------------------ */
  const mm = refs.minimap.getContext('2d');
  const MM_SIZE = 360, MM_C = 180, MM_RADIUS = 166;
  const VIEW_RADIUS = 70;
  const MM_SCALE = (MM_RADIUS - 6) / VIEW_RADIUS;

  function rot2(dx, dz, yaw) {
    const s = Math.sin(yaw), c = Math.cos(yaw);
    return [dx * c - dz * s, dz * c + dx * s];
  }

  function drawMinimap(dt, info) {
    const { playerPos, yaw, enemies, extractionActive } = info;
    const ctx = mm;
    const time = info.time || 0;
    ctx.clearRect(0, 0, MM_SIZE, MM_SIZE);
    ctx.save();
    // clipping circle
    ctx.beginPath(); ctx.arc(MM_C, MM_C, MM_RADIUS, 0, Math.PI * 2); ctx.clip();
    const bg = ctx.createRadialGradient(MM_C, MM_C, 10, MM_C, MM_C, MM_RADIUS);
    bg.addColorStop(0, 'rgba(10,20,28,0.92)');
    bg.addColorStop(1, 'rgba(4,8,12,0.94)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, MM_SIZE, MM_SIZE);
    // map image
    ctx.save();
    ctx.translate(MM_C, MM_C);
    ctx.rotate(yaw);
    ctx.translate(-playerPos.x * MM_SCALE, -playerPos.z * MM_SCALE);
    ctx.drawImage(mapCanvas, -MAP_R * MM_SCALE, -MAP_R * MM_SCALE, MAP_R * 2 * MM_SCALE, MAP_R * 2 * MM_SCALE);
    ctx.restore();

    // view cone
    ctx.save();
    const cone = ctx.createRadialGradient(MM_C, MM_C, 4, MM_C, MM_C, 86);
    cone.addColorStop(0, 'rgba(255,190,120,0.22)');
    cone.addColorStop(1, 'rgba(255,154,74,0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(MM_C, MM_C);
    ctx.arc(MM_C, MM_C, 92, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    const toMap = (wx, wz) => {
      const [rx, rz] = rot2(wx - playerPos.x, wz - playerPos.z, yaw);
      return [MM_C + rx * MM_SCALE, MM_C + rz * MM_SCALE];
    };

    // terminals
    if (world.terminals) {
      for (const t of world.terminals) {
        const [x, y] = toMap(t.position.x, t.position.z);
        if (Math.hypot(x - MM_C, y - MM_C) > MM_RADIUS - 4) continue;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = t.completed ? '#74e6a8' : t.active ? '#ffb054' : '#ff5147';
        ctx.fillRect(-4, -4, 8, 8);
        ctx.strokeStyle = 'rgba(5,9,13,0.9)';
        ctx.lineWidth = 2;
        ctx.strokeRect(-4, -4, 8, 8);
        ctx.restore();
      }
    }
    // extraction
    if (extractionActive) {
      const [x, y] = toMap(world.extraction.center.x, world.extraction.center.z);
      const pulse = 0.6 + Math.sin(time * 3) * 0.3;
      ctx.strokeStyle = `rgba(255,154,74,${0.55 + pulse * 0.35})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(x, y, 9 + pulse * 4, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ff9a4a';
      ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
    }
    // objective markers A/B/C small letters
    for (const z of [world.zoneA, world.zoneB, world.zoneC]) {
      const [x, y] = toMap(z.marker.x, z.marker.z);
      if (Math.hypot(x - MM_C, y - MM_C) > MM_RADIUS - 14) continue;
      ctx.font = '700 16px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const col = (z.code === 'A' && z.terminalA?.completed) || (z.code === 'B' && z.terminalB?.completed) || (z.code === 'C' && z.terminalC?.completed)
        ? '#74e6a8' : z.code === 'A' ? '#5fe0e6' : z.code === 'B' ? '#ffb054' : '#ff5148';
      ctx.fillStyle = col;
      ctx.fillText(z.code, x, y);
    }
    // enemies
    if (enemies) {
      for (const e of enemies) {
        if (!e.alive) continue;
        const dx = e.pos.x - playerPos.x, dz = e.pos.z - playerPos.z;
        if (dx * dx + dz * dz > (VIEW_RADIUS + 6) * (VIEW_RADIUS + 6)) continue;
        const [x, y] = toMap(e.pos.x, e.pos.z);
        const isBoss = e.isBoss;
        const pulse = e.alerted ? 0.65 + Math.sin(time * 6 + e.lookWobble) * 0.35 : 0.55;
        ctx.save();
        ctx.translate(x, y);
        if (e.alerted) {
          ctx.fillStyle = `rgba(255,80,64,${0.18 + pulse * 0.15})`;
          ctx.beginPath(); ctx.arc(0, 0, isBoss ? 15 : 9, 0, Math.PI * 2); ctx.fill();
        }
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = isBoss ? '#ff7a2e' : e.alerted ? '#ff5a4a' : '#c06058';
        const s = isBoss ? 8 : 4.5;
        ctx.fillRect(-s / 2, -s / 2, s, s);
        ctx.strokeStyle = 'rgba(4,8,12,0.85)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-s / 2, -s / 2, s, s);
        ctx.restore();
      }
    }
    // player arrow
    ctx.save();
    ctx.translate(MM_C, MM_C);
    ctx.fillStyle = 'rgba(255,154,74,0.18)';
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe0bf';
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.lineTo(8, 9);
    ctx.lineTo(0, 4);
    ctx.lineTo(-8, 9);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.6)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // radial sweep
    const sweepA = (time * 0.8) % (Math.PI * 2);
    const sweep = ctx.createConicGradient ? ctx.createConicGradient(sweepA, MM_C, MM_C) : null;
    if (sweep) {
      sweep.addColorStop(0, 'rgba(111,228,232,0)');
      sweep.addColorStop(0.86, 'rgba(111,228,232,0)');
      sweep.addColorStop(0.97, 'rgba(111,228,232,0.2)');
      sweep.addColorStop(1, 'rgba(111,228,232,0)');
      ctx.fillStyle = sweep;
      ctx.fillRect(0, 0, MM_SIZE, MM_SIZE);
    }
    ctx.restore();
    // rim
    ctx.strokeStyle = 'rgba(190,215,230,0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(MM_C, MM_C, MM_RADIUS, 0, Math.PI * 2); ctx.stroke();
    // outer ticks
    ctx.strokeStyle = 'rgba(200,222,236,0.32)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(MM_C + Math.cos(a) * (MM_RADIUS - 4), MM_C + Math.sin(a) * (MM_RADIUS - 4));
      ctx.lineTo(MM_C + Math.cos(a) * (MM_RADIUS - 12), MM_C + Math.sin(a) * (MM_RADIUS - 12));
      ctx.stroke();
    }
  }

  /* ------------------------------------------------------------ */
  // Compass
  /* ------------------------------------------------------------ */
  const comp = refs.compass.getContext('2d');
  const COMP_W = 1000, COMP_H = 88, COMP_SPAN = 110;

  function drawCompass(info) {
    const { yaw, playerPos } = info;
    const ctx = comp;
    ctx.clearRect(0, 0, COMP_W, COMP_H);
    const bearing = ((-yaw * RAD2DEG) % 360 + 360) % 360;
    const pxPerDeg = COMP_W / COMP_SPAN;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    for (let deg = 0; deg < 360; deg += 5) {
      let diff = ((deg - bearing + 540) % 360) - 180;
      if (Math.abs(diff) > COMP_SPAN / 2 + 2) continue;
      const x = COMP_W / 2 + diff * pxPerDeg;
      const major = deg % 15 === 0;
      const cardinal = deg % 45 === 0;
      const edgeFade = 1 - Math.pow(Math.abs(diff) / (COMP_SPAN / 2), 2.4);
      ctx.strokeStyle = `rgba(225,237,245,${(cardinal ? 0.85 : major ? 0.55 : 0.28) * edgeFade})`;
      ctx.lineWidth = cardinal ? 2.2 : major ? 1.6 : 1;
      const h = cardinal ? 18 : major ? 10 : 6;
      ctx.beginPath();
      ctx.moveTo(x, COMP_H - 12);
      ctx.lineTo(x, COMP_H - 12 - h);
      ctx.stroke();
      if (cardinal) {
        const label = CARDINALS[deg] || '';
        const isMain = deg % 90 === 0;
        ctx.font = isMain ? '700 26px Orbitron, sans-serif' : '600 16px Rajdhani, sans-serif';
        ctx.fillStyle = isMain ? `rgba(244,248,251,${edgeFade})` : `rgba(200,216,228,${0.7 * edgeFade})`;
        ctx.fillText(label, x, 34);
        if (isMain) {
          ctx.font = '500 13px "Microsoft YaHei", sans-serif';
          ctx.fillStyle = `rgba(170,192,206,${0.65 * edgeFade})`;
          ctx.fillText(['北', '东', '南', '西'][deg / 90], x, 52);
        }
      } else if (major && deg % 30 === 0) {
        ctx.font = '500 14px "Share Tech Mono", monospace';
        ctx.fillStyle = `rgba(180,200,214,${0.55 * edgeFade})`;
        ctx.fillText(String(deg), x, 30);
      }
    }
    // objective markers on compass
    for (const m of markerList) {
      if (m.visible === false || m.noCompass) continue;
      const dx = m.position.x - playerPos.x, dz = m.position.z - playerPos.z;
      const mb = ((Math.atan2(dx, -dz) * RAD2DEG) % 360 + 360) % 360;
      let diff = ((mb - bearing + 540) % 360) - 180;
      if (Math.abs(diff) > COMP_SPAN / 2 - 1) continue;
      const x = COMP_W / 2 + diff * pxPerDeg;
      ctx.fillStyle = m.cls === 'red' ? '#ff5148' : m.cls === 'cyan' ? '#6fe4e8' : '#ffb054';
      ctx.save();
      ctx.translate(x, 66);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-5, -5, 10, 10);
      ctx.restore();
      ctx.font = '700 13px Orbitron, sans-serif';
      ctx.fillText(m.code, x, 82);
    }
    // center line
    ctx.fillStyle = 'rgba(255,154,74,0.7)';
    ctx.fillRect(COMP_W / 2 - 1, COMP_H - 12, 2, 12);
  }

  /* ------------------------------------------------------------ */
  // HUD setters
  /* ------------------------------------------------------------ */
  function show() {
    visible = true;
    refs.hud.classList.remove('hidden');
  }
  function hide() {
    visible = false;
    refs.hud.classList.add('hidden');
  }

  function setLoading(pct, text) {
    refs.loadingFill.style.width = `${pct}%`;
    refs.loadingPct.textContent = `${Math.round(pct)}%`;
    if (text) refs.loadingText.textContent = text;
  }

  function setObjectives(list) {
    refs.objectiveList.innerHTML = '';
    for (const o of list) {
      const div = document.createElement('div');
      div.className = `objective-item ${o.state}`;
      div.innerHTML = `
        <div class="obj-tag">${o.code}</div>
        <div class="obj-body">
          <div class="obj-title">${o.title}</div>
          <div class="obj-sub">${o.sub || ''}</div>
        </div>
        <div class="obj-state">${o.state === 'done' ? '完成' : o.state === 'active' ? '进行中' : o.state === 'locked' ? '未解锁' : '待命'}</div>`;
      refs.objectiveList.appendChild(div);
    }
  }

  function setAmmo(hs) {
    const d = hs.def;
    const disp = WEAPON_DISPLAY[hs.id] || { name: d.name, en: d.nameEn, mode: d.modeLabel, short: d.name };
    refs.weaponName.textContent = disp.name;
    refs.weaponNameEn.textContent = disp.en;
    refs.weaponMode.textContent = disp.mode;
    refs.ammoMag.textContent = pad(hs.mag, 2);
    refs.ammoReserve.textContent = pad(hs.reserve, 3);
    refs.ammoMag.classList.toggle('low', hs.mag > 0 && hs.mag <= Math.ceil(d.magSize * 0.2));
    refs.ammoMag.classList.toggle('empty', hs.mag === 0);
    const frac = clamp(hs.mag / d.magSize, 0, 1);
    refs.ammoFill.style.width = `${frac * 100}%`;
    refs.weaponSlots.forEach((el) => {
      const idx = Number(el.dataset.slot);
      el.classList.toggle('active', (hs.id === 'rifle' && idx === 0) || (hs.id === 'pistol' && idx === 1));
    });
    refs.reloadHint.textContent = hs.reloading ? `换弹中 ${Math.round(hs.reloadProgress * 100)}%` : hs.switching ? '切换中…' : hs.mag === 0 && hs.reserve === 0 ? '弹药耗尽' : 'R 换弹';
    refs.reloadHint.classList.toggle('reloading', hs.reloading);
  }

  function setVitals(v) {
    if (v.health !== cachedHealth) {
      cachedHealth = v.health;
      refs.healthValue.textContent = Math.max(0, Math.ceil(v.health));
      const frac = clamp(v.health / v.maxHealth, 0, 1);
      refs.healthFill.style.width = `${frac * 100}%`;
      refs.healthBar.classList.toggle('low', frac <= 0.5 && frac > 0.25);
      refs.healthBar.classList.toggle('critical', frac <= 0.25);
      refs.healthStatus.textContent = frac > 0.7 ? '状态良好' : frac > 0.45 ? '轻度损伤' : frac > 0.25 ? '重伤' : '生命危急';
    }
    if (v.dash !== cachedDash) {
      cachedDash = v.dash;
      refs.dashFill.style.width = `${clamp(v.dash, 0, 1) * 100}%`;
      refs.dashAbility.classList.toggle('cooling', v.dash < 0.999);
    }
    if (v.grenades !== cachedGrenades) {
      cachedGrenades = v.grenades;
      const max = v.maxGrenades || 3;
      refs.grenadePips.innerHTML = '';
      for (let i = 0; i < max; i++) {
        const pip = document.createElement('i');
        if (i < v.grenades) pip.className = 'full';
        refs.grenadePips.appendChild(pip);
      }
    }
  }

  function setCrosshair(spreadRad, { ads = 0, reloading = false, hidden = false } = {}) {
    const deg = spreadRad * RAD2DEG;
    const gap = clamp(6 + deg * 7.4, 7, 42);
    refs.crosshair.style.setProperty('--gap', `${gap.toFixed(1)}px`);
    refs.crosshair.classList.toggle('ads', ads > 0.22 || hidden);
    refs.crosshair.classList.toggle('reloading', reloading);
  }

  function hitmarker(kind = 'normal') {
    const el = refs.hitmarker;
    el.classList.remove('show', 'head', 'kill', 'shield', 'boss');
    if (kind === 'head') el.classList.add('head');
    else if (kind === 'kill') el.classList.add('kill');
    else if (kind === 'headkill') el.classList.add('kill', 'head');
    else if (kind === 'core') el.classList.add('boss');
    // force animation restart
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(timers.hit);
    timers.hit = setTimeout(() => el.classList.remove('show'), 280);
  }

  function damageFlash(strength = 0.6) {
    refs.damageVignette.style.opacity = String(clamp(strength, 0, 1));
    clearTimeout(timers.dmg);
    timers.dmg = setTimeout(() => { refs.damageVignette.style.opacity = '0'; }, 140);
  }

  function flash(color = '#ffffff', opacity = 0.35, ms = 260) {
    const el = refs.flash;
    el.style.background = color;
    el.style.transition = 'none';
    el.style.opacity = String(opacity);
    void el.offsetWidth;
    el.style.transition = `opacity ${ms}ms ease-out`;
    el.style.opacity = '0';
  }

  function setLowHealth(active) {
    refs.lowHealth.classList.toggle('active', active);
  }

  function setCinema(active) {
    refs.cinemaBars.classList.toggle('active', active);
  }

  function setScore(score, combo = 1, comboFrac = 0) {
    const s = pad(score, 6);
    if (s !== refs.scoreValueCache) {
      refs.scoreValueCache = s;
      refs.score.textContent = s;
    }
    currentCombo = combo;
    refs.comboMult.textContent = `×${combo.toFixed(1)}`;
    refs.comboFill.style.width = `${clamp(comboFrac, 0, 1) * 100}%`;
  }

  function addKill(icon, text, kind = '') {
    const item = document.createElement('div');
    item.className = `kill-item ${kind}`;
    item.innerHTML = `<span class="ki-ico">${icon}</span><span>${text}</span>`;
    refs.killfeed.appendChild(item);
    while (refs.killfeed.children.length > 5) refs.killfeed.firstElementChild.remove();
    setTimeout(() => { item.classList.add('fading'); setTimeout(() => item.remove(), 380); }, 4200);
  }

  function floatText(worldPos, text, cls = '') {
    const el = document.createElement('div');
    el.className = `float-num ${cls}`;
    el.textContent = text;
    refs.floatLayer.appendChild(el);
    floats.push({ el, pos: worldPos.clone(), life: 0, maxLife: 0.85 });
    if (floats.length > 28) {
      const old = floats.shift();
      old.el.remove();
    }
  }

  function addDamageDir(relAngleRad) {
    const el = document.createElement('div');
    el.className = 'damage-dir';
    el.style.transform = `rotate(${relAngleRad}rad)`;
    refs.damageDirs.appendChild(el);
    setTimeout(() => el.remove(), 1350);
  }

  function toast(kicker, title, sub, duration = 3000) {
    clearTimeout(timers.toast);
    refs.toast.classList.remove('hidden', 'toast-out');
    refs.toastKicker.textContent = kicker;
    refs.toastTitle.textContent = title;
    refs.toastSub.textContent = sub || '';
    void refs.toast.offsetWidth;
    timers.toast = setTimeout(() => {
      refs.toast.classList.add('toast-out');
      timers.toast = setTimeout(() => refs.toast.classList.add('hidden'), 400);
    }, duration);
  }

  function banner(text, duration = 1700) {
    clearTimeout(timers.banner);
    refs.weaponBanner.textContent = text;
    refs.weaponBanner.classList.remove('hidden');
    timers.banner = setTimeout(() => refs.weaponBanner.classList.add('hidden'), duration);
  }

  function setAlert(show, text, duration = 0) {
    clearTimeout(timers.alert);
    if (show) {
      if (text) refs.alertText.textContent = text;
      refs.alert.classList.remove('hidden');
      if (duration > 0) timers.alert = setTimeout(() => refs.alert.classList.add('hidden'), duration);
    } else {
      refs.alert.classList.add('hidden');
    }
  }

  function interaction({ show = false, title = '', progress = 0, sub = '', complete = false, promptKey = 'E' } = {}) {
    refs.interact.classList.toggle('hidden', !show);
    if (!show) return;
    if (title) refs.interactTitle.textContent = title;
    refs.interactFill.style.width = `${clamp(progress, 0, 1) * 100}%`;
    refs.interactSub.textContent = sub || '保持站位 · HOLD TO INTERACT';
    refs.interact.classList.toggle('complete', complete);
    const keyEl = refs.interact.querySelector('.interact-key');
    if (keyEl) keyEl.textContent = promptKey;
  }

  function radio(text, duration = 3600, speaker = '指挥部 // COMMAND') {
    radioQueue.push({ text, duration, speaker });
    if (!radioActive) nextRadio();
  }

  function nextRadio() {
    if (!radioQueue.length) {
      radioActive = false;
      return;
    }
    radioActive = true;
    const item = radioQueue.shift();
    refs.radioSpeaker.textContent = item.speaker;
    refs.radioText.textContent = item.text;
    refs.radio.classList.remove('hidden');
    radioTimer = setTimeout(() => {
      refs.radio.classList.add('hidden');
      radioTimer = setTimeout(nextRadio, 280);
    }, item.duration);
  }

  function setBoss(visible, ratio = 1, name = null) {
    refs.bossBar.classList.toggle('hidden', !visible);
    if (!visible) return;
    if (name) refs.bossName.textContent = name;
    const r = clamp(ratio, 0, 1);
    refs.bossFill.style.width = `${r * 100}%`;
    refs.bossHpText.textContent = `${Math.ceil(r * 100)}%`;
  }

  function setPauseStats(objective, kills, time) {
    refs.pauseObjective.textContent = objective || '—';
    refs.pauseKills.textContent = String(kills);
    refs.pauseTime.textContent = time;
  }

  function showResult(data) {
    refs.result.classList.remove('hidden');
    refs.result.classList.toggle('fail', !data.success);
    refs.resultKicker.textContent = data.kicker || (data.success ? 'OPERATION COMPLETE // 行动结束' : 'OPERATION FAILED // 行动失败');
    refs.resultTitle.textContent = data.title || (data.success ? '任务成功' : '任务失败');
    refs.resultSub.textContent = data.sub || '';
    refs.resultRank.textContent = data.rank || '—';
    refs.resultQuote.textContent = data.quote || '';
    refs.resultStats.innerHTML = '';
    for (const s of data.stats || []) {
      const div = document.createElement('div');
      div.className = 'stat';
      div.innerHTML = `<span>${s.label}</span><b class="${s.cls || ''}">${s.value}</b>`;
      refs.resultStats.appendChild(div);
    }
  }

  function updateFloatTexts(camera) {
    const W = window.innerWidth, H = window.innerHeight;
    for (let i = floats.length - 1; i >= 0; i--) {
      const f = floats[i];
      const v = f.pos.clone().project(camera);
      if (v.z > 1) {
        f.el.style.opacity = '0';
        continue;
      }
      f.el.style.left = `${(v.x * 0.5 + 0.5) * W}px`;
      f.el.style.top = `${(-v.y * 0.5 + 0.5) * H}px`;
    }
  }

  /* ------------------------------------------------------------ */
  // Per-frame update
  /* ------------------------------------------------------------ */
  function update(dt, info) {
    // floats
    for (let i = floats.length - 1; i >= 0; i--) {
      const f = floats[i];
      f.life += dt;
      if (f.life > f.maxLife) {
        f.el.remove();
        floats.splice(i, 1);
      }
    }
    if (info && info.camera) {
      updateFloatTexts(info.camera);
      if (visible) {
        const playerPos = info.playerPos;
        const yaw = info.yaw || 0;
        updateMarkers({ camera: info.camera, playerPos, yaw });
        drawMinimap(dt, info);
        drawCompass({ yaw, playerPos });
      }
    }
  }

  // initial states
  refs.grenadePips.innerHTML = '<i class="full"></i><i class="full"></i><i class="full"></i>';

  return {
    refs, screens: {
      loading: refs.loading, title: refs.title, pause: refs.pause, controls: refs.controls,
      settings: refs.settings, result: refs.result, lockHint: refs.lockHint,
    },
    show, hide,
    setLoading, setObjectives, setAmmo, setVitals, setCrosshair, hitmarker, damageFlash, flash,
    setLowHealth, setCinema, setScore, addKill, floatText, addDamageDir, toast, banner, setAlert,
    interaction, radio, setBoss, setPauseStats, showResult, update, setMarkers: buildMarkers,
    get markerList() { return markerList; },
    setLockHint(show) { refs.lockHint.classList.toggle('hidden', !show); },
    setFlashAlpha(a) { refs.flash.style.opacity = String(a); },
    clearRadio() {
      radioQueue = [];
      clearTimeout(radioTimer);
      radioActive = false;
      refs.radio.classList.add('hidden');
    },
    resetCombatUI() {
      refs.killfeed.innerHTML = '';
      refs.floatLayer.innerHTML = '';
      refs.damageDirs.innerHTML = '';
      floats = [];
      refs.hitmarker.classList.remove('show', 'head', 'kill', 'shield', 'boss');
      refs.damageVignette.style.opacity = '0';
      refs.lowHealth.classList.remove('active');
      refs.alert.classList.add('hidden');
      refs.interact.classList.add('hidden');
      refs.bossBar.classList.add('hidden');
      clearTimeout(timers.toast);
      refs.toast.classList.add('hidden');
      refs.weaponBanner.classList.add('hidden');
    },
  };
}
