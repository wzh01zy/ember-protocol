/* =========================================================================
   EMBER PROTOCOL // 余烬协议 — main game orchestrator
   ========================================================================= */
import './styles.css';
import '@fontsource/rajdhani/400.css';
import '@fontsource/rajdhani/500.css';
import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';
import '@fontsource/orbitron/500.css';
import '@fontsource/orbitron/600.css';
import '@fontsource/orbitron/700.css';
import '@fontsource/orbitron/800.css';
import '@fontsource/orbitron/900.css';
import '@fontsource/share-tech-mono/400.css';

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { createWorld } from './world.js';
import { createEffects } from './effects.js';
import { createWeapons } from './weapons.js';
import { createEnemies, resolveCircle } from './enemies.js';
import { createHUD } from './hud.js';
import { createAudio } from './audio.js';

/* -------------------------------------------------------------------------
   Constants / helpers
   ------------------------------------------------------------------------- */
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt));
const rand = (a, b) => a + Math.random() * (b - a);
const moveToward = (cur, target, maxDelta) => {
  const d = target - cur;
  if (Math.abs(d) <= maxDelta) return target;
  return cur + Math.sign(d) * maxDelta;
};
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const formatTime = (s) => {
  const t = Math.max(0, Math.floor(s));
  const m = Math.floor(t / 60);
  const sec = t % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
};

const EYE = 1.7;
const GRAVITY = 19.5;
const JUMP_V = 6.4;
const DASH_CD = 4.0;
const COMBO_TIME = 4.6;
const EVAC_TIME = 6.0;
const MAX_GRENADES = 3;

const INITIAL_SPAWNS = [
  ['grunt', -63, -15.5], ['grunt', -58.5, -8.5], ['grunt', -54, -8], ['grunt', -65.5, -6], ['elite', -62, -11.5],
  ['grunt', 54.5, -4.5], ['grunt', 57.5, -10.5], ['grunt', 66.5, -10.2], ['grunt', 69, -2.8], ['elite', 63.8, -1.8],
  ['grunt', 0, -46.5], ['grunt', -6, -45], ['grunt', 6, -42], ['grunt', -12, -49], ['elite', 1.5, -48],
  ['grunt', -30, 8], ['grunt', 30, -22], ['grunt', 34, 26], ['grunt', -38, 24], ['grunt', -24, -34],
];

/* -------------------------------------------------------------------------
   Settings
   ------------------------------------------------------------------------- */
const DEFAULT_SETTINGS = {
  sens: 1.0, fov: 78, shake: true, master: 0.8, sfx: 0.9, music: 0.55,
  quality: 'high', motionBlur: true,
};
let settings = { ...DEFAULT_SETTINGS };
try {
  const raw = localStorage.getItem('ember-protocol-settings');
  if (raw) {
    const parsed = JSON.parse(raw);
    settings = { ...DEFAULT_SETTINGS, ...parsed };
    if (!['low', 'medium', 'high', 'ultra'].includes(settings.quality)) settings.quality = 'high';
    settings.shake = settings.shake !== false && settings.shake !== 0;
    if (settings.master > 1 || settings.sfx > 1 || settings.music > 1) {
      // migrate legacy 0..100 volume values
      if (settings.master > 1) settings.master /= 100;
      if (settings.sfx > 1) settings.sfx /= 100;
      if (settings.music > 1) settings.music /= 100;
    }
  }
} catch (_) { /* ignore */ }
function saveSettings() {
  try { localStorage.setItem('ember-protocol-settings', JSON.stringify(settings)); } catch (_) { /* ignore */ }
}

/* -------------------------------------------------------------------------
   DOM references
   ------------------------------------------------------------------------- */
const dom = {
  loadingFill: $('loading-fill'), loadingPct: $('loading-pct'), loadingText: $('loading-text'),
  btnStart: $('btn-start'), btnControls: $('btn-controls'), btnSettings: $('btn-settings'),
  btnResume: $('btn-resume'), btnPauseSettings: $('btn-pause-settings'), btnRestart: $('btn-restart'), btnQuit: $('btn-quit'),
  btnAgain: $('btn-again'), btnResultTitle: $('btn-result-title'), btnFullscreen: $('btn-fullscreen'),
  setSens: $('set-sens'), setSensOut: $('set-sens-out'),
  setFov: $('set-fov'), setFovOut: $('set-fov-out'),
  setShake: $('set-shake'),
  setMaster: $('set-master'), setMasterOut: $('set-master-out'),
  setSfx: $('set-sfx'), setSfxOut: $('set-sfx-out'),
  setMusic: $('set-music'), setMusicOut: $('set-music-out'),
  setMotionBlur: $('set-motionblur'),
  qualityButtons: [...document.querySelectorAll('[data-q]')],
  adsLock: $('ads-lock'),
  lockHint: $('lock-hint'),
};

/* -------------------------------------------------------------------------
   Global state
   ------------------------------------------------------------------------- */
let renderer, scene, camera, composer, bloomPass, gradePass, outputPass, renderPass;
let world, effects, weapons, enemies, hud, audio;
let audioInited = false;
let ready = false;
let state = 'boot';         // boot | title | lockwait | playing | paused | dead | result
let modal = null;           // 'controls' | 'settings' | null
let modalReturn = 'title';
let currentTime = 0;
let worldTime = 0;
let lastFrameStamp = 0;
let titleTime = 0;
let deadT = 0;
let damagePulse = 0;
let motionBlurCur = 0;
let timeScale = 1;
let hintTimer = 0;

let fireHeld = false, adsHeld = false;
let firePressed = false, reloadPressed = false;
let switchToReq = null, toggleWeaponReq = false;
let jumpReq = false, dashReq = false, grenadeReq = false, meleeReq = false;
let mouseDX = 0, mouseDY = 0;
let wheelCooldown = 0;
let reloadTrack = { id: null, stage: 0 };
let promptWasShown = false;
let hackSoundPlayed = false;
let bossBarShown = false;
let lastIntensity = -1;
let meleeCooldown = 0;
let grenadeCooldown = 0;
let shakeTrauma = 0;
const keys = new Set();

const player = {
  pos: new THREE.Vector3(), vel: new THREE.Vector3(),
  yaw: 0, pitch: 0, eyeCur: EYE, rollCur: 0,
  grounded: true, alive: true, health: 100, maxHealth: 100,
  crouching: false, sprinting: false, moving: 0, bobPhase: 0, bobAmp: 0, stepAccum: 0,
  landDip: 0, grenades: MAX_GRENADES, dashCd: 0, dashT: 0, dashInvuln: 0, invuln: 0,
  slideT: 0, slideCd: 0, dashDir: new THREE.Vector3(), slideDir: new THREE.Vector3(),
  lastHurt: -100, damageTaken: 0,
};

function newMission() {
  return {
    phase: 'recon', time: 0, kills: 0, headshots: 0, coreKills: 0, score: 0,
    comboCount: 0, comboTime: 0, shotsFired: 0, shotsHit: 0,
    zoneA: false, zoneB: false, zoneCVisited: false, bossSpawned: false, bossDead: false,
    assaultStarted: false, assaultPending: false, coreActive: false, coreDone: false,
    extractionActive: false, evacTimer: 0, won: false, visited: { A: false, B: false, C: false },
  };
}
let mission = newMission();
const pending = [];

function after(delay, fn) { pending.push({ t: delay, fn }); }
function clearPending() { pending.length = 0; }
function updatePending(dt) {
  for (let i = pending.length - 1; i >= 0; i--) {
    pending[i].t -= dt;
    if (pending[i].t <= 0) {
      const fn = pending[i].fn;
      pending.splice(i, 1);
      try { fn(); } catch (err) { console.error(err); }
    }
  }
}

/* -------------------------------------------------------------------------
   Post-processing grade shader
   ------------------------------------------------------------------------- */
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.42 },
    uGrain: { value: 0.028 },
    uChroma: { value: 0.16 },
    uMotion: { value: 0 },
    uHurt: { value: 0 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uTime, uVignette, uGrain, uChroma, uMotion, uHurt;
    varying vec2 vUv;
    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);
      vec2 ca = c * (0.0008 + uChroma * 0.0018);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - ca).b;
      if (uMotion > 0.001) {
        vec3 acc = col;
        float wsum = 1.0;
        for (int i = 1; i <= 5; i++) {
          float f = float(i) / 5.0;
          vec2 suv = uv - c * (uMotion * 0.045 * f);
          acc += texture2D(tDiffuse, suv).rgb;
          wsum += 1.0;
        }
        col = acc / wsum;
      }
      col.r += uHurt * 0.18 * smoothstep(0.03, 0.5, r2);
      col.b -= uHurt * 0.03 * smoothstep(0.05, 0.5, r2);
      float vig = smoothstep(0.92, 0.25, length(c * vec2(1.06, 1.0)));
      col *= mix(1.0, vig, uVignette);
      float g = hash12(uv * vec2(1920.0, 1080.0) + fract(uTime) * 57.0) - 0.5;
      col += g * uGrain * (0.3 + dot(col, vec3(0.3)));
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `,
};

/* -------------------------------------------------------------------------
   Renderer / composer
   ------------------------------------------------------------------------- */
function getPixelRatio(q) {
  const dpr = window.devicePixelRatio || 1;
  if (q === 'ultra') return Math.min(2, Math.max(1.5, dpr * 1.5));
  if (q === 'high') return Math.min(dpr, 1.5);
  if (q === 'medium') return Math.min(dpr, 1.0);
  return Math.min(dpr, 0.75);
}

function setupRenderer() {
  renderer = new THREE.WebGLRenderer({
    canvas: $('game-canvas'), antialias: true, powerPreference: 'high-performance',
    stencil: false, alpha: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setPixelRatio(getPixelRatio(settings.quality));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.info.autoReset = true;
}

function setupComposer() {
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  const samples = settings.quality === 'low' ? 0 : 4;
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples, depthBuffer: true });
  composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(getPixelRatio(settings.quality));
  composer.setSize(w, h);
  renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);
  bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.36, 0.6, 0.84);
  composer.addPass(bloomPass);
  gradePass = new ShaderPass(GradeShader);
  composer.addPass(gradePass);
  outputPass = new OutputPass();
  composer.addPass(outputPass);
  bloomPass.enabled = settings.quality !== 'low';
}

function applyQuality(q) {
  settings.quality = q;
  if (renderer) {
    const pr = getPixelRatio(q);
    renderer.setPixelRatio(pr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    if (composer) {
      composer.setPixelRatio(pr);
      composer.setSize(window.innerWidth, window.innerHeight);
    }
    if (bloomPass) bloomPass.enabled = q !== 'low';
    if (gradePass) gradePass.uniforms.uGrain.value = q === 'low' ? 0.014 : 0.03;
    renderer.toneMappingExposure = q === 'low' ? 1.1 : 1.08;
  }
  syncSettingsUI();
  saveSettings();
}

function onResize() {
  if (!renderer) return;
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  renderer.setSize(w, h, false);
  if (composer) composer.setSize(w, h);
  if (camera) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
}

/* -------------------------------------------------------------------------
   Entity helpers — pickups, barrels, grenades
   ------------------------------------------------------------------------- */
const pickups = [];
const barrels = [];
const grenades = [];
const shared = {};

function makeGlowSprite(tex, color, scale, opacity = 0.6) {
  const mat = new THREE.SpriteMaterial({
    map: tex, color, transparent: true, opacity, depthWrite: false,
    blending: THREE.AdditiveBlending, fog: false, toneMapped: true,
  });
  const sp = new THREE.Sprite(mat);
  sp.scale.setScalar(scale);
  return sp;
}

function initEntities() {
  const tex = world.textures;
  shared.ammoBoxMat = new THREE.MeshStandardMaterial({ color: 0x2a2c26, roughness: 0.55, metalness: 0.55 });
  shared.ammoBoxMat2 = new THREE.MeshStandardMaterial({ color: 0x34382f, roughness: 0.5, metalness: 0.4 });
  shared.ammoGlow = new THREE.MeshStandardMaterial({ color: 0x231105, emissive: 0xff9a42, emissiveIntensity: 2.8, roughness: 0.4 });
  shared.healthMat = new THREE.MeshStandardMaterial({ color: 0xdde3e5, roughness: 0.32, metalness: 0.25 });
  shared.healthBand = new THREE.MeshStandardMaterial({ color: 0x06150c, emissive: 0x62ff98, emissiveIntensity: 2.6, roughness: 0.4 });
  shared.grenadeMat = new THREE.MeshStandardMaterial({ color: 0x22282b, roughness: 0.4, metalness: 0.7, emissive: 0x211203, emissiveIntensity: 0.3 });
  shared.grenadeBand = new THREE.MeshStandardMaterial({ color: 0x1a0c02, emissive: 0xff8a3a, emissiveIntensity: 2.2, roughness: 0.4 });

  // ---- Pickups ----
  world.pickupSpawns.forEach((sp, i) => {
    const g = new THREE.Group();
    let sprite;
    if (sp.type === 'ammo') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.26, 0.34), shared.ammoBoxMat);
      box.position.y = 0.46; box.castShadow = true;
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.05, 0.38), shared.ammoBoxMat2);
      lid.position.y = 0.62; lid.castShadow = true;
      const stripA = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.045, 0.36), shared.ammoGlow);
      stripA.position.y = 0.5;
      const stripB = stripA.clone(); stripB.position.y = 0.42;
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.06), shared.ammoBoxMat2);
      handle.position.y = 0.67;
      g.add(box, lid, stripA, stripB, handle);
      sprite = makeGlowSprite(tex.glow, 0xff9a42, 1.35, 0.5);
    } else {
      const can = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.42, 12), shared.healthMat);
      can.position.y = 0.5; can.castShadow = true;
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.162, 0.09, 12), shared.healthBand);
      band.position.y = 0.5;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.08, 10), shared.ammoBoxMat2);
      cap.position.y = 0.75;
      g.add(can, band, cap);
      sprite = makeGlowSprite(tex.glow, 0x62ff98, 1.3, 0.5);
    }
    sprite.position.y = 0.55;
    g.add(sprite);
    g.position.copy(sp.position);
    scene.add(g);
    pickups.push({ group: g, base: sp.position.clone(), type: sp.type, active: true, respawn: 0, phase: i * 1.37, sprite });
  });

  // ---- Fuel barrels ----
  const bodyGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.9, 14);
  const lidGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.04, 14);
  const bandGeo = new THREE.CylinderGeometry(0.355, 0.355, 0.16, 14, 1, true);
  const ringGeo = new THREE.TorusGeometry(0.34, 0.025, 6, 18);
  shared.barrelBody = new THREE.MeshStandardMaterial({
    map: tex.corrugated.map, normalMap: tex.corrugated.normalMap,
    normalScale: new THREE.Vector2(1.1, 1.1),
    color: 0x8f2c1c, roughness: 0.56, metalness: 0.5, envMapIntensity: 1.0,
  });
  shared.barrelLid = new THREE.MeshStandardMaterial({
    map: tex.brushed.map, normalMap: tex.brushed.normalMap, color: 0x3b3e42, roughness: 0.42, metalness: 0.85,
  });
  shared.barrelBand = new THREE.MeshStandardMaterial({
    map: tex.hazard, color: 0xffffff, roughness: 0.52, metalness: 0.25,
    emissive: 0x6a4a0c, emissiveIntensity: 0.35,
  });
  world.barrelSpawns.forEach((sp, i) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(bodyGeo, shared.barrelBody);
    body.position.y = 0.46; body.castShadow = true; body.receiveShadow = true;
    const lid = new THREE.Mesh(lidGeo, shared.barrelLid);
    lid.position.y = 0.94; lid.castShadow = true;
    const band = new THREE.Mesh(bandGeo, shared.barrelBand);
    band.position.y = 0.62;
    const r1 = new THREE.Mesh(ringGeo, shared.barrelLid); r1.rotation.x = Math.PI / 2; r1.position.y = 0.12;
    const r2 = r1.clone(); r2.position.y = 0.84;
    g.add(body, lid, band, r1, r2);
    g.position.copy(sp);
    g.rotation.y = i * 1.7;
    scene.add(g);
    barrels.push({
      group: g, pos: sp.clone(), alive: true, hp: 42, fuse: -1, radius: 0.36,
      glowUntil: 0, labelGlow: null,
    });
  });

  // ---- Grenade prototype materials (groups created on demand) ----
  shared.grenadeGeo = new THREE.SphereGeometry(0.085, 12, 10);
  shared.grenadeRingGeo = new THREE.TorusGeometry(0.087, 0.015, 6, 16);
}

function resetPickups() {
  for (const p of pickups) {
    p.active = true; p.respawn = 0;
    p.group.visible = true;
    p.group.position.copy(p.base);
    if (p.sprite) p.sprite.material.opacity = 0.5;
  }
}

function resetBarrels() {
  for (const b of barrels) {
    b.alive = true; b.hp = 42; b.fuse = -1; b.group.visible = true;
    b.group.scale.setScalar(1);
  }
}

function clearGrenades() {
  for (const g of grenades) {
    scene.remove(g.mesh);
  }
  grenades.length = 0;
}

function updateEntities(dt, time) {
  // pickups
  for (const p of pickups) {
    if (!p.active) {
      p.respawn -= dt;
      if (p.respawn <= 0) {
        p.active = true; p.group.visible = true;
      }
      continue;
    }
    p.group.position.y = p.base.y + 0.08 + Math.sin(time * 1.8 + p.phase) * 0.055;
    p.group.rotation.y = time * 0.32 + p.phase;
    if (p.sprite) p.sprite.material.opacity = 0.38 + Math.sin(time * 2.6 + p.phase) * 0.14;
    if (!player.alive) continue;
    const dx = player.pos.x - p.base.x, dz = player.pos.z - p.base.z;
    if (dx * dx + dz * dz < 1.7 * 1.7) {
      if (p.type === 'health') {
        if (player.health >= player.maxHealth - 0.5) continue;
        const before = player.health;
        player.health = Math.min(player.maxHealth, player.health + 28);
        if (player.health - before > 1) {
          hud.floatText(new THREE.Vector3(p.base.x, 1.15, p.base.z), `+${Math.round(player.health - before)} 生命`, 'heal');
        }
      } else {
        if (p.type === 'ammo') {
          weapons.addAmmo(30, 8);
          if (player.grenades < MAX_GRENADES && Math.random() < 0.6) player.grenades++;
          hud.floatText(new THREE.Vector3(p.base.x, 1.15, p.base.z), '+ 弹药', 'heal');
        }
      }
      audio.uiClick();
      hud.setVitals({ health: player.health, maxHealth: player.maxHealth, dash: getDashFrac(), grenades: player.grenades, maxGrenades: MAX_GRENADES });
      p.active = false; p.group.visible = false; p.respawn = p.type === 'health' ? 38 : 30;
    }
  }

  // barrels
  for (const b of barrels) {
    if (!b.alive) continue;
    if (b.fuse >= 0) {
      b.fuse -= dt;
      const k = 2.6 + Math.sin(time * 48) * 0.7;
      b.group.scale.setScalar(1 + Math.max(0, Math.sin(time * 36)) * 0.018 * k * 0.3);
      if (Math.sin(time * 30) > 0.4) {
        b.group.position.x = b.pos.x + Math.sin(time * 80) * 0.008;
      } else b.group.position.x = b.pos.x;
      if (b.fuse <= 0) explodeBarrel(b);
    }
  }

  // grenades
  for (let i = grenades.length - 1; i >= 0; i--) {
    const g = grenades[i];
    g.fuse -= dt;
    g.vel.y -= GRAVITY * 0.82 * dt;
    // sub-step movement for collision robustness
    const steps = 2;
    let exploded = false;
    for (let s = 0; s < steps; s++) {
      const st = dt / steps;
      const nx = g.pos.x + g.vel.x * st;
      const nz = g.pos.z + g.vel.z * st;
      let ny = g.pos.y + g.vel.y * st;
      const rad = 0.085;
      // vertical cylinder colliders
      for (const c of world.colliders) {
        if (c.type === 'cyl') {
          const dx = nx - c.x, dz = nz - c.z;
          const rr = c.r + rad;
          if (dx * dx + dz * dz < rr * rr && ny < c.maxY && ny > c.minY - 0.4) {
            const d = Math.hypot(dx, dz) || 0.0001;
            g.pos.x = c.x + (dx / d) * (rr + 0.002);
            g.pos.z = c.z + (dz / d) * (rr + 0.002);
            const vn = (g.vel.x * dx + g.vel.z * dz) / d;
            if (vn < 0) {
              g.vel.x -= dx / d * vn * 1.55;
              g.vel.z -= dz / d * vn * 1.55;
              if (Math.abs(vn) > 0.8) audio.grenadeBounce(clamp(Math.hypot(g.pos.x - player.pos.x, g.pos.z - player.pos.z), 0, 40), 0);
            }
          }
        }
      }
      // box colliders (cheap AABB push-out on xz only)
      for (const c of world.colliders) {
        if (c.type !== 'box') continue;
        if (ny + rad < c.minY || ny - rad > c.maxY) continue;
        if (nx > c.minX - rad && nx < c.maxX + rad && nz > c.minZ - rad && nz < c.maxZ + rad) {
          // push out along smallest penetration axis
          const pl = nx - (c.minX - rad), pr = (c.maxX + rad) - nx;
          const pb = nz - (c.minZ - rad), pf = (c.maxZ + rad) - nz;
          const m = Math.min(pl, pr, pb, pf);
          if (m === pl) { g.pos.x = c.minX - rad; g.vel.x = -Math.abs(g.vel.x) * 0.42; }
          else if (m === pr) { g.pos.x = c.maxX + rad; g.vel.x = Math.abs(g.vel.x) * 0.42; }
          else if (m === pb) { g.pos.z = c.minZ - rad; g.vel.z = -Math.abs(g.vel.z) * 0.42; }
          else { g.pos.z = c.maxZ + rad; g.vel.z = Math.abs(g.vel.z) * 0.42; }
          audio.grenadeBounce(clamp(Math.hypot(g.pos.x - player.pos.x, g.pos.z - player.pos.z), 0, 40), 0);
        }
      }
      // ground
      if (ny - rad <= 0) {
        ny = rad;
        if (g.vel.y < -1.0) {
          const impact = -g.vel.y;
          audio.grenadeBounce(clamp(Math.hypot(g.pos.x - player.pos.x, g.pos.z - player.pos.z), 0, 40), 0);
          g.vel.y = impact * 0.36;
          g.vel.x *= 0.7; g.vel.z *= 0.7;
          if (g.vel.y < 1.1) g.vel.y = 0;
        } else g.vel.y = 0;
      }
      g.pos.y = ny;
      if (ny >= 0) {
        const nx2 = g.pos.x + g.vel.x * st, nz2 = g.pos.z + g.vel.z * st;
        // simple bounds clamp
        const rr = Math.hypot(nx2, nz2);
        if (rr > world.bounds.radius - 1) {
          g.pos.x = (nx2 / rr) * (world.bounds.radius - 1);
          g.pos.z = (nz2 / rr) * (world.bounds.radius - 1);
          g.vel.x *= -0.3; g.vel.z *= -0.3;
        } else {
          g.pos.x = nx2; g.pos.z = nz2;
        }
      }
      g.mesh.position.copy(g.pos);
      g.mesh.rotation.x += g.vel.z * st * 3.2;
      g.mesh.rotation.z -= g.vel.x * st * 3.2;
    }
    if (g.fuse <= 0) {
      exploded = true;
    }
    if (exploded) {
      scene.remove(g.mesh);
      grenades.splice(i, 1);
      explodeGrenade(g.pos);
    }
  }
}

function getDashFrac() {
  return 1 - clamp(player.dashCd / DASH_CD, 0, 1);
}

/* -------------------------------------------------------------------------
   Audio bridge
   ------------------------------------------------------------------------- */
function synthBlip(freq, dur, gain = 0.06) {
  if (!audio || !audioInited || !audio.ctx) return;
  try {
    const ctx = audio.ctx;
    if (ctx.state === 'suspended') return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'square';
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(freq * 0.62, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    const dest = audio.sfxBus || audio.master || ctx.destination;
    g.connect(dest);
    o.start(t);
    o.stop(t + dur + 0.03);
  } catch (_) { /* ignore */ }
}

function buildWeaponAudio() {
  return {
    shoot: (kind) => audio.shoot(kind),
    reload: () => audio.reload('out'),
    magOut: () => {},
    reloadEnd: () => {},
    equip: () => audio.equip(),
    weaponSwitch: () => audio.weaponSwitch(),
    emptyMag: () => audio.emptyMag(),
  };
}

function buildEnemyAudio() {
  return {
    enemyShoot: (type, distance, pan) => audio.enemyShoot(type === 'grunt' ? 'trooper' : type, distance ?? 0, pan ?? 0),
    enemyDeath: (type) => audio.enemyDeath(type === 'boss' ? 6 : 12, 0),
    enemyAlert: (type) => {
      if (type === 'boss') return;
      synthBlip(type === 'elite' ? 430 : 610, 0.16, type === 'elite' ? 0.08 : 0.05);
    },
    enemyBulletWhiz: (big) => { if (big && Math.random() < 0.5) synthBlip(240, 0.09, 0.035); },
    bossRoar: () => audio.bossRoar(),
    bossEnrage: () => { audio.bossRoar(); audio.alarm(); },
    bossAttack: () => audio.bossRoar(),
    explosion: (distance = 0, pan = 0, big = 1) => audio.explosion(distance, pan, big),
  };
}

function updateReloadAudio() {
  const hs = weapons.hudState();
  if (hs.mode === 'reloading') {
    if (reloadTrack.id !== hs.id) { reloadTrack.id = hs.id; reloadTrack.stage = 0; }
    if (reloadTrack.stage === 0 && hs.reloadProgress >= 0.45) { audio.reload('in'); reloadTrack.stage = 1; }
    if (reloadTrack.stage === 1 && hs.reloadProgress >= 0.86) { audio.reload('rack'); reloadTrack.stage = 2; }
  } else if (reloadTrack.id !== null) {
    reloadTrack.id = null; reloadTrack.stage = 0;
  }
}

function ensureAudio() {
  if (!audio) return;
  if (audioInited) {
    try { audio.resume(); } catch (_) { /* ignore */ }
    return;
  }
  audioInited = true;
  try { audio.init(); audio.resume(); } catch (err) { console.warn('audio init failed', err); }
  applyAudioSettings();
  try {
    audio.setMode(state === 'title' || state === 'boot' ? 'title' : state === 'paused' ? 'paused' : 'game');
  } catch (_) { /* ignore */ }
}

function applyAudioSettings() {
  if (!audio) return;
  try { audio.setVolumes({ master: settings.master, sfx: settings.sfx, music: settings.music }); } catch (_) { /* ignore */ }
}

/* -------------------------------------------------------------------------
   Player / camera
   ------------------------------------------------------------------------- */
function resetPlayer() {
  player.pos.set(world.spawn.position.x, 0, world.spawn.position.z);
  player.vel.set(0, 0, 0);
  player.yaw = world.spawn.yaw || 0;
  player.pitch = 0;
  player.eyeCur = EYE;
  player.rollCur = 0;
  player.grounded = true;
  player.alive = true;
  player.health = player.maxHealth;
  player.crouching = false; player.sprinting = false;
  player.moving = 0; player.bobPhase = 0; player.bobAmp = 0; player.stepAccum = 0; player.landDip = 0;
  player.grenades = MAX_GRENADES;
  player.dashCd = 0; player.dashT = 0; player.dashInvuln = 0; player.invuln = 0;
  player.slideT = 0; player.slideCd = 0;
  player.lastHurt = -100; player.damageTaken = 0;
  camera.rotation.order = 'YXZ';
  camera.position.set(player.pos.x, player.pos.y + EYE, player.pos.z);
  camera.rotation.set(0, player.yaw, 0);
  camera.fov = settings.fov;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);
  meleeCooldown = 0; grenadeCooldown = 0;
  reloadTrack.id = null; reloadTrack.stage = 0;
}

function updatePlayer(dt, time) {
  player.dashCd = Math.max(0, player.dashCd - dt);
  player.dashInvuln = Math.max(0, player.dashInvuln - dt);
  player.invuln = Math.max(0, player.invuln - dt);
  player.dashT = Math.max(0, player.dashT - dt);
  player.slideT = Math.max(0, player.slideT - dt);
  player.slideCd = Math.max(0, player.slideCd - dt);
  wheelCooldown = Math.max(0, wheelCooldown - dt);
  meleeCooldown = Math.max(0, meleeCooldown - dt);
  grenadeCooldown = Math.max(0, grenadeCooldown - dt);

  // apply accumulated mouse look
  const ads = weapons ? weapons.adsBlend : 0;
  const sens = settings.sens * 0.00205 * (1 - ads * 0.24);
  const lookYaw = -mouseDX * sens;
  const lookPitch = -mouseDY * sens;
  player.yaw += lookYaw;
  player.pitch = clamp(player.pitch + lookPitch, -1.45, 1.45);
  mouseDX = 0; mouseDY = 0;
  if (player.yaw > Math.PI * 2) player.yaw -= Math.PI * 2;
  if (player.yaw < -Math.PI * 2) player.yaw += Math.PI * 2;

  const f = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0);
  const r = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
  const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
  const fwdX = -sinY, fwdZ = -cosY, rightX = cosY, rightZ = -sinY;
  let wx = fwdX * f + rightX * r, wz = fwdZ * f + rightZ * r;
  const wlen = Math.hypot(wx, wz);
  const hasMove = wlen > 0.01;
  if (hasMove) { wx /= wlen; wz /= wlen; }

  const crouchHeld = keys.has('ControlLeft') || keys.has('ControlRight') || keys.has('KeyC');
  const sprintKey = keys.has('ShiftLeft') || keys.has('ShiftRight');

  // Jump
  if (jumpReq) {
    jumpReq = false;
    if (player.grounded) {
      player.slideT = 0;
      player.vel.y = JUMP_V;
      player.grounded = false;
      audio.jump();
    }
  }

  // Slide start
  const preSpeed = Math.hypot(player.vel.x, player.vel.z);
  if (crouchHeld && player.grounded && player.slideT <= 0 && player.slideCd <= 0 && (sprintKey || preSpeed > 7.0) && preSpeed > 6.0 && hasMove) {
    player.slideT = 0.62; player.slideCd = 1.05;
    player.slideDir.set(wx, 0, wz);
    const boost = Math.max(preSpeed, 10.4);
    player.vel.x = wx * boost; player.vel.z = wz * boost;
    audio.footstep(0.85, groundSurfaceAt(player.pos.x, player.pos.z));
    addShake(0.05);
  }
  const sliding = player.slideT > 0;

  const sprinting = sprintKey && hasMove && f > 0 && !crouchHeld && !sliding && player.grounded && ads < 0.15 && !fireHeld;
  player.sprinting = sprinting;

  let speed = 0;
  if (sliding) {
    const k = player.slideT / 0.62;
    speed = 4.2 + 7.0 * k;
    wx = player.slideDir.x; wz = player.slideDir.z;
  } else if (hasMove) {
    if (crouchHeld) speed = 2.8;
    else if (sprinting) speed = 8.5;
    else speed = 5.4;
    if (ads > 0.05) speed *= 1 - 0.36 * ads;
    if (!player.grounded) speed *= 0.86;
  }

  if (player.dashT <= 0) {
    const targetVX = (hasMove || sliding) ? wx * speed : 0;
    const targetVZ = (hasMove || sliding) ? wz * speed : 0;
    const accel = player.grounded ? (sliding ? 7 : (hasMove ? 46 : 36)) : 9;
    player.vel.x = moveToward(player.vel.x, targetVX, accel * dt);
    player.vel.z = moveToward(player.vel.z, targetVZ, accel * dt);
  }

  // Dash trigger
  if (dashReq) {
    dashReq = false;
    if (player.dashCd <= 0 && player.alive) {
      if (!hasMove) { wx = fwdX; wz = fwdZ; }
      player.dashDir.set(wx, 0, wz);
      player.dashT = 0.22;
      player.dashCd = DASH_CD;
      player.dashInvuln = 0.26;
      player.invuln = Math.max(player.invuln, 0.18);
      player.vel.x = wx * 24; player.vel.z = wz * 24;
      player.vel.y = Math.min(player.vel.y, 0);
      audio.dash();
      effects.dash(new THREE.Vector3(player.pos.x, 0.08, player.pos.z), player.dashDir);
      addShake(0.12);
      motionBlurCur = 1.8;
      hud.flash('#8fd9ff', 0.08, 160);
    }
  }

  if (player.dashT > 0) {
    const k = player.dashT / 0.22;
    const dspeed = 7 + 19 * k;
    player.vel.x = player.dashDir.x * dspeed;
    player.vel.z = player.dashDir.z * dspeed;
  }

  // Gravity & integration
  player.vel.y -= GRAVITY * dt;
  const nx = player.pos.x + player.vel.x * dt;
  const nz = player.pos.z + player.vel.z * dt;
  const [rx, rz] = resolveCircle(nx, nz, 0.38, world.colliders, world.bounds.radius - 1.6);
  if (Math.abs(rx - nx) > 1e-5) player.vel.x *= 0.2;
  if (Math.abs(rz - nz) > 1e-5) player.vel.z *= 0.2;
  player.pos.x = rx; player.pos.z = rz;

  if (!player.grounded) {
    player.pos.y += player.vel.y * dt;
    if (player.pos.y <= 0) {
      const impact = -player.vel.y;
      player.pos.y = 0; player.vel.y = 0; player.grounded = true;
      if (impact > 2.5) {
        player.landDip = Math.min(0.22, impact * 0.022);
        addShake(Math.min(0.2, impact * 0.018));
        audio.land(clamp(impact / 11, 0.2, 1));
      }
      player.slideCd = Math.max(player.slideCd, 0.08);
    }
  } else {
    player.pos.y = 0;
  }

  // Crouch / slide eye height
  const crouching = crouchHeld || sliding;
  player.crouching = crouching;
  const targetEye = sliding ? 0.82 : crouching ? 1.1 : EYE;
  player.eyeCur = damp(player.eyeCur, targetEye, 13, dt);

  // Head bob & footsteps
  const hspeed = Math.hypot(player.vel.x, player.vel.z);
  player.moving = clamp(hspeed / 8.5, 0, 1.2);
  const bobTarget = (player.grounded && hspeed > 0.6) ? clamp(hspeed / 5.4, 0, 1.35) : 0;
  player.bobAmp = damp(player.bobAmp, bobTarget, 8, dt);
  if (player.grounded && hspeed > 0.5) {
    player.bobPhase += dt * (5.6 + hspeed * 1.25);
    player.stepAccum += hspeed * dt;
    const stride = sprinting ? 2.7 : 2.05;
    if (player.stepAccum >= stride) {
      player.stepAccum = 0;
      audio.footstep(clamp(hspeed / 8.4, 0.25, 1), groundSurfaceAt(player.pos.x, player.pos.z));
    }
  }
  player.landDip = damp(player.landDip, 0, 9, dt);

  // Camera roll lean
  let rollTarget = 0;
  if (hasMove && !sliding && player.grounded) rollTarget = -r * 0.03 * clamp(hspeed / 5.4, 0, 1);
  if (sliding) rollTarget = 0.06;
  if (player.dashT > 0) rollTarget = 0.035;
  player.rollCur = damp(player.rollCur, rollTarget, 8, dt);

  // Health regen (out of combat, only back up to 30)
  if (player.alive && player.health < 30 && currentTime - player.lastHurt > 6.5) {
    player.health = Math.min(30, player.health + dt * 4.5);
  }

  // Consume ability inputs
  if (grenadeReq) {
    grenadeReq = false;
    throwGrenade();
    if (!player.alive) return;
  }
  if (meleeReq) {
    meleeReq = false;
    doMelee();
  }
}

function updateCameraPose(dt, time) {
  const ads = weapons ? weapons.adsBlend : 0;
  const bobScale = 1 - ads * 0.85;
  const bobY = Math.sin(player.bobPhase * 2) * 0.019 * player.bobAmp * bobScale;
  const bobX = Math.cos(player.bobPhase) * 0.022 * player.bobAmp * bobScale;
  const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
  const rightX = cosY, rightZ = -sinY;
  const sh = computeShake(time);
  camera.position.set(
    player.pos.x + rightX * bobX,
    player.pos.y + player.eyeCur + bobY - player.landDip,
    player.pos.z + rightZ * bobX
  );
  camera.rotation.order = 'YXZ';
  camera.rotation.set(player.pitch + sh.x, player.yaw + sh.y, player.rollCur + sh.z);

  let targetFov = settings.fov * (weapons ? weapons.zoomFactor : 1);
  if (player.sprinting) targetFov += 3.0 * (1 - ads * 0.7);
  if (player.dashT > 0) targetFov += 9 * (player.dashT / 0.22);
  camera.fov = damp(camera.fov, targetFov, 10, dt);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);
}

/* -------------------------------------------------------------------------
   Shake
   ------------------------------------------------------------------------- */
function addShake(x) {
  shakeTrauma = Math.min(1.0, shakeTrauma + x * (settings.shake ? 1 : 0));
}
function computeShake(time) {
  const s = shakeTrauma * shakeTrauma;
  if (s < 0.0002) return { x: 0, y: 0, z: 0 };
  return {
    x: (Math.sin(time * 63.0) + Math.sin(time * 41.3) * 0.6) * 0.011 * s,
    y: (Math.sin(time * 57.0 + 1.3) + Math.sin(time * 37.1) * 0.6) * 0.011 * s,
    z: (Math.sin(time * 49.0 + 2.1) + Math.sin(time * 33.7) * 0.5) * 0.014 * s,
  };
}

/* -------------------------------------------------------------------------
   Ray helpers
   ------------------------------------------------------------------------- */
const v1 = new THREE.Vector3();
const v2 = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

function raySphere(o, d, c, r) {
  const ox = o.x - c.x, oy = o.y - c.y, oz = o.z - c.z;
  const b = ox * d.x + oy * d.y + oz * d.z;
  const cc = ox * ox + oy * oy + oz * oz - r * r;
  const disc = b * b - cc;
  if (disc < 0) return -1;
  const sq = Math.sqrt(disc);
  let t = -b - sq;
  if (t > 0.01) return t;
  t = -b + sq;
  return t > 0.01 ? t : -1;
}

function rayVerticalCylinder(o, d, cx, cz, r, minY, maxY) {
  let best = -1;
  let normal = null;
  const ox = o.x - cx, oz = o.z - cz;
  const a = d.x * d.x + d.z * d.z;
  if (a > 1e-9) {
    const b = 2 * (ox * d.x + oz * d.z);
    const cc = ox * ox + oz * oz - r * r;
    const disc = b * b - 4 * a * cc;
    if (disc >= 0) {
      const sq = Math.sqrt(disc);
      let t = (-b - sq) / (2 * a);
      if (t < 0) t = (-b + sq) / (2 * a);
      if (t > 0.02) {
        const y = o.y + d.y * t;
        if (y >= minY && y <= maxY) {
          best = t;
          normal = new THREE.Vector3((o.x + d.x * t - cx) / r, 0, (o.z + d.z * t - cz) / r);
        }
      }
    }
  }
  if (Math.abs(d.y) > 1e-8) {
    for (const yy of [maxY, minY]) {
      const t = (yy - o.y) / d.y;
      if (t > 0.02 && (best < 0 || t < best)) {
        const hx = o.x + d.x * t, hz = o.z + d.z * t;
        if ((hx - cx) * (hx - cx) + (hz - cz) * (hz - cz) <= r * r) {
          best = t;
          normal = new THREE.Vector3(0, yy === maxY ? 1 : -1, 0);
        }
      }
    }
  }
  return best > 0 ? { t: best, normal } : null;
}

function inLandingZone(x, z) {
  return Math.abs(x) < 15 && z > 26 && z < 54;
}

function groundSurfaceAt(x, z) {
  if (inLandingZone(x, z)) return 'metal';
  // main plaza / roads / capture yards are hard-surface concrete
  if (Math.abs(x) < 5.2) return 'concrete';
  if (Math.hypot(x + 61, z + 25) < 21) return 'concrete';
  if (Math.hypot(x - 58, z + 12) < 24) return 'concrete';
  if (Math.hypot(x, z + 51) < 25) return 'concrete';
  if (Math.abs(z + 8) < 4.5 && Math.abs(x) < 78) return 'concrete';
  return 'sand';
}

function panForPoint(point) {
  const dx = point.x - camera.position.x, dz = point.z - camera.position.z;
  const len = Math.hypot(dx, dz) || 1;
  const rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
  return clamp(((dx * rx + dz * rz) / len) * 0.75, -0.8, 0.8);
}

function raycastWorld(origin, dir, maxDist) {
  let best = maxDist, bestNormal = null, bestCol = null;
  const o = [origin.x, origin.y, origin.z];
  const d = [dir.x, dir.y, dir.z];
  for (let i = 0; i < world.colliders.length; i++) {
    const c = world.colliders[i];
    if (c.type === 'box') {
      let tmin = 0, tmax = best, axis = -1, sign = 0;
      const mins = [c.minX, c.minY, c.minZ], maxs = [c.maxX, c.maxY, c.maxZ];
      let ok = true;
      for (let a = 0; a < 3; a++) {
        if (Math.abs(d[a]) < 1e-8) {
          if (o[a] < mins[a] || o[a] > maxs[a]) { ok = false; break; }
        } else {
          let t1 = (mins[a] - o[a]) / d[a], t2 = (maxs[a] - o[a]) / d[a], s = -1;
          if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
          if (t1 > tmin) { tmin = t1; axis = a; sign = s; }
          if (t2 < tmax) tmax = t2;
          if (tmin > tmax) { ok = false; break; }
        }
      }
      if (!ok || tmin <= 0.02 || tmin >= best || axis < 0) continue;
      best = tmin;
      bestNormal = new THREE.Vector3(axis === 0 ? sign : 0, axis === 1 ? sign : 0, axis === 2 ? sign : 0);
      bestCol = c;
    } else {
      const ax = d.x * d.x + d.z * d.z;
      if (ax > 1e-9) {
        const ox = origin.x - c.x, oz = origin.z - c.z;
        const b = 2 * (ox * d.x + oz * d.z);
        const cc = ox * ox + oz * oz - c.r * c.r;
        const disc = b * b - 4 * ax * cc;
        if (disc >= 0) {
          const sq = Math.sqrt(disc);
          let t = (-b - sq) / (2 * ax);
          if (t < 0.02) {
            t = (-b + sq) / (2 * ax);
            if (t < 0.02) t = Infinity;
          }
          if (t < best) {
            const y = origin.y + d.y * t;
            if (y >= c.minY && y <= c.maxY) {
              best = t;
              bestCol = c;
              bestNormal = new THREE.Vector3((origin.x + d.x * t - c.x) / c.r, 0, (origin.z + d.z * t - c.z) / c.r);
            }
          }
        }
      }
      if (Math.abs(d.y) > 1e-8) {
        for (const yy of [c.maxY, c.minY]) {
          const t = (yy - origin.y) / d.y;
          if (t > 0.02 && t < best) {
            const hx = origin.x + d.x * t, hz = origin.z + d.z * t;
            if ((hx - c.x) * (hx - c.x) + (hz - c.z) * (hz - c.z) <= c.r * c.r) {
              best = t;
              bestCol = c;
              bestNormal = new THREE.Vector3(0, yy === c.maxY ? 1 : -1, 0);
            }
          }
        }
      }
    }
  }
  if (!bestCol) return null;
  const point = new THREE.Vector3().copy(origin).addScaledVector(dir, best);
  let surface = 'concrete';
  if (bestCol.type === 'cyl') surface = 'metal';
  else if (bestNormal && bestNormal.y > 0.75 && inLandingZone(point.x, point.z)) surface = 'metal';
  if (inLandingZone(point.x, point.z) && point.y > 0.22) surface = 'metal';
  return { t: best, point, normal: bestNormal, collider: bestCol, surface };
}

/* -------------------------------------------------------------------------
   Shooting
   ------------------------------------------------------------------------- */
function handlePlayerShot(shot) {
  if (!player.alive || state !== 'playing') return;
  mission.shotsFired++;

  const origin = shot.origin, dir = shot.direction;
  let bestT = shot.range;
  let hitKind = 'none';     // enemy | barrel | world | ground | none
  let hitTarget = null, hitBarrel = null, hitWorld = null;
  let hitNormal = null, hitSurface = null;

  // 1. Enemy hit spheres
  const targets = enemies.getTargets();
  for (let i = 0; i < targets.length; i++) {
    const tg = targets[i];
    if (!tg.active || !tg.enemy.alive) continue;
    const t = raySphere(origin, dir, tg.center, tg.radius);
    if (t > 0.05 && t < bestT) {
      bestT = t; hitKind = 'enemy'; hitTarget = tg;
    }
  }

  // 2. Fuel barrels
  for (let i = 0; i < barrels.length; i++) {
    const b = barrels[i];
    if (!b.alive) continue;
    const r = rayVerticalCylinder(origin, dir, b.pos.x, b.pos.z, 0.38, 0, 1.02);
    if (r && r.t > 0.05 && r.t < bestT) {
      bestT = r.t; hitKind = 'barrel'; hitBarrel = b; hitNormal = r.normal;
    }
  }

  // 3. Static world colliders
  const wHit = raycastWorld(origin, dir, bestT);
  if (wHit && wHit.t < bestT) {
    bestT = wHit.t; hitKind = 'world'; hitWorld = wHit;
    hitNormal = wHit.normal; hitSurface = wHit.surface;
  }

  // 4. Ground plane
  if (dir.y < -1e-4) {
    const tg = -origin.y / dir.y;
    if (tg > 0.05 && tg < bestT) {
      bestT = tg; hitKind = 'ground';
      hitNormal = UP;
      hitSurface = groundSurfaceAt(origin.x + dir.x * tg, origin.z + dir.z * tg);
      hitTarget = null; hitBarrel = null; hitWorld = null;
    }
  }

  const endPoint = new THREE.Vector3().copy(origin).addScaledVector(dir, bestT);
  const falloff = bestT <= shot.falloffStart ? 1 : Math.max(shot.falloffMin, 1 - (1 - shot.falloffMin) * clamp((bestT - shot.falloffStart) / (shot.falloffEnd - shot.falloffStart), 0, 1));
  const tracerOpts = { speed: shot.weaponId === 'pistol' ? 200 : 330, segLen: shot.weaponId === 'pistol' ? 2.0 : 3.2, radius: shot.weaponId === 'pistol' ? 0.028 : 0.02 };
  effects.tracer(shot.muzzle, endPoint, shot.def.tracerColor, tracerOpts);

  if (hitKind === 'enemy') {
    const tg = hitTarget, e = tg.enemy, part = tg.part || 'body';
    const mult = part === 'head' ? shot.headMult : part === 'core' ? 2.3 : part === 'legs' ? 0.8 : 1;
    const dmg = shot.damage * mult * falloff;
    mission.shotsHit++;
    const normal = hitNormal || new THREE.Vector3().copy(dir).multiplyScalar(-1);
    const res = e.takeDamage(dmg, part);
    const col = part === 'core' ? [3.4, 1.85, 0.75] : part === 'head' ? [3.0, 1.55, 0.5] : [2.7, 1.4, 0.5];
    effects.enemyHit(endPoint, normal, { color: col, count: part === 'head' ? 10 : 7 });
    audio.hitmarker(part === 'head', res.killed);
    if (part === 'core') hud.hitmarker(res.killed ? 'kill' : 'core');
    else hud.hitmarker(res.killed ? (part === 'head' ? 'headkill' : 'kill') : (part === 'head' ? 'head' : 'normal'));
    if (part === 'head' || part === 'core') {
      hud.floatText(endPoint.clone().add(new THREE.Vector3(0, 0.22, 0)), `${Math.round(dmg)}`, part === 'core' ? 'big' : 'head');
    }
    // little knockback
    if (part !== 'core') {
      const kb = Math.min(0.22, dmg * 0.002);
      e.pos.x += dir.x * kb; e.pos.z += dir.z * kb;
    }
    return;
  }

  if (hitKind === 'barrel') {
    const normal = hitNormal || new THREE.Vector3().copy(dir).multiplyScalar(-1);
    effects.impact(endPoint, normal, 'metal');
    audio.impact('metal', bestT, panForPoint(endPoint));
    hitBarrel.hp -= (shot.weaponId === 'pistol' ? 16 : 9) * falloff;
    if (hitBarrel.hp <= 0) explodeBarrel(hitBarrel);
    return;
  }

  if (hitKind === 'world' || hitKind === 'ground') {
    const surf = hitSurface || 'concrete';
    effects.impact(endPoint, hitNormal, surf);
    audio.impact(surf, bestT, panForPoint(endPoint));
  }
}

/* -------------------------------------------------------------------------
   Damage / kills / score
   ------------------------------------------------------------------------- */
function hurtPlayer(amount, sourcePos = null) {
  if (state !== 'playing' || !player.alive) return;
  if (window.__EMBER_DEBUG_GOD__) return; // automated verification hook
  if (player.invuln > 0) return;
  let dmg = amount;
  if (player.dashT > 0) dmg *= 0.35;
  dmg = Math.max(0.5, dmg);
  player.health -= dmg;
  player.damageTaken += dmg;
  player.lastHurt = currentTime;
  damagePulse = Math.min(1, damagePulse + dmg / 24);
  hud.damageFlash(clamp(dmg / 22, 0.3, 1));
  if (sourcePos) {
    const dx = sourcePos.x - player.pos.x, dz = sourcePos.z - player.pos.z;
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    const rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
    const angle = Math.atan2(dx * rx + dz * rz, dx * fx + dz * fz);
    hud.addDamageDir(angle);
  }
  audio.playerHurt(clamp(dmg / 26, 0.22, 1));
  addShake(0.14 + dmg * 0.008);
  if (player.health <= 0) {
    player.health = 0;
    killPlayer();
  }
}

function killPlayer() {
  if (!player.alive) return;
  player.alive = false;
  player.health = 0;
  player.vel.set(0, 0, 0);
  player.sprinting = false; player.slideT = 0; player.dashT = 0;
  clearInput();
  clearPending();
  state = 'dead';
  deadT = 0;
  weapons.root.visible = false;
  hud.interaction({ show: false });
  promptWasShown = false;
  hud.setLowHealth(false);
  hud.setCrosshair(0.02, { ads: 0, hidden: true });
  hud.setBoss(false);
  bossBarShown = false;
  hud.setAlert(false);
  hud.setCinema(false);
  hud.flash('#5a0c08', 0.4, 600);
  audio.defeat();
  synthBlip(120, 0.5, 0.1);
}

function handleKill(enemy, info) {
  if (state !== 'playing' && state !== 'dead') return;
  const part = info.part;
  const headshot = !!info.headshot;
  const core = !!info.core;
  const isBoss = enemy.isBoss;
  mission.kills++;
  if (headshot) mission.headshots++;
  if (core) mission.coreKills++;
  mission.comboCount++;
  mission.comboTime = COMBO_TIME;
  const mult = 1 + Math.min(4, mission.comboCount * 0.25);
  let base = enemy.type === 'grunt' ? 100 : enemy.type === 'elite' ? 250 : 3000;
  if (headshot) base = Math.round(base * 1.25);
  if (core) base = Math.round(base * 1.15);
  if (isBoss) base += 2500;
  const gain = Math.round(base * mult);
  mission.score += gain;
  hud.setScore(mission.score, mult, 1);
  hud.addKill(isBoss ? '☠' : headshot ? '◎' : '✕', headshot ? '爆头击杀' : core ? '核心击毁' : isBoss ? '熔炉泰坦' : enemy.type === 'elite' ? '精英击杀' : '目标击毁', headshot ? 'head' : isBoss ? 'boss' : enemy.type === 'elite' ? 'shock' : '');
  hud.floatText(new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.def.height + 0.35, enemy.pos.z), `+${gain}`, isBoss ? 'big' : headshot ? 'head' : 'core');
  audio.killConfirm(headshot);
  if (isBoss) onBossDefeated();
}

function onBossDefeated() {
  if (mission.bossDead) return;
  mission.bossDead = true;
  if (mission.phase === 'assault') mission.phase = 'bossDead';
  hud.setBoss(false);
  bossBarShown = false;
  clearPending();
  hud.banner('TITAN DOWN // 熔炉泰坦已击毁', 2400);
  hud.toast('TARGET DESTROYED // 目标击毁', '熔炉泰坦 已击毁', '指挥核心正在重新上线，准备接入', 3600);
  hud.radio('指挥台：命中要害！泰坦倒了！干得漂亮，特工——去接入指挥核心。', 4200);
  audio.objectiveDone();
  mission.score += 2000;
  syncMissionUI();
  after(2.6, () => {
    if (mission.bossDead && !mission.coreDone) {
      mission.coreActive = true;
      world.terminalC.setActive(true);
      if (!world.terminalC.completed) world.terminalC.progress = 0;
      hud.toast('CORE ONLINE // 核心上线', '指挥核心已激活', '前往 C 区接入核心，启动撤离', 2800);
      syncMissionUI();
    }
  });
}

/* -------------------------------------------------------------------------
   Explosions
   ------------------------------------------------------------------------- */
function queueBarrelExplosion(barrel, delay) {
  if (!barrel.alive) return;
  barrel.alive = false;
  barrel.fuse = delay;
  if (delay <= 0) barrel.fuse = 0.06;
}

function explodeBarrel(barrel) {
  if (barrel.group.visible === false) return;
  barrel.alive = false;
  barrel.group.visible = false;
  barrel.fuse = -1;
  barrel.hp = 0;
  const pos = new THREE.Vector3(barrel.pos.x, 0.55, barrel.pos.z);
  effects.explosion(pos, { scale: 1.15 });
  const dist = Math.hypot(pos.x - player.pos.x, pos.z - player.pos.z);
  audio.barrelExplode(dist);
  if (dist < 40) addShake(clamp(0.55 * (1 - dist / 40), 0, 0.55));
  damageArea(pos, 6.4, 130, 12);
  triggerChain(pos, barrel);
}

function explodeGrenade(pos) {
  const p = new THREE.Vector3(pos.x, Math.max(0.25, pos.y), pos.z);
  effects.explosion(p, { scale: 1.2 });
  const dist = Math.hypot(p.x - player.pos.x, p.z - player.pos.z);
  audio.explosion(dist, 0, 1);
  addShake(clamp(0.62 * (1 - dist / 38), 0, 0.62));
  damageArea(p, 7.0, 140, 8.5);
  triggerChain(p, null);
}

function triggerChain(pos, sourceBarrel) {
  for (const b of barrels) {
    if (b === sourceBarrel || !b.alive || b.fuse >= 0) continue;
    const d = Math.hypot(b.pos.x - pos.x, b.pos.z - pos.z);
    if (d < 6.2) {
      queueBarrelExplosion(b, 0.14 + d * 0.035 + Math.random() * 0.06);
    }
  }
}

function damageArea(center, radius, enemyDamage, playerDamage) {
  // enemies
  for (const e of enemies.enemies) {
    if (!e.alive) continue;
    const d = Math.hypot(e.pos.x - center.x, e.pos.z - center.z);
    if (d < radius + (e.type === 'boss' ? 0.9 : 0.3)) {
      const fall = 1 - clamp((d - 0.6) / radius, 0, 0.78);
      const dmg = enemyDamage * fall * (e.isBoss ? 0.55 : 1);
      const res = e.takeDamage(dmg, 'body');
      if (res && res.killed) {
        // onKill callback is invoked by enemy; mark part as body
      }
    }
  }
  // player
  if (player.alive && state === 'playing') {
    const dp = Math.hypot(player.pos.x - center.x, player.pos.z - center.z);
    if (dp < radius) {
      const fall = 1 - clamp(dp / radius, 0, 1);
      const dmg = playerDamage * (0.35 + 0.65 * fall);
      if (dmg > 0.6) hurtPlayer(dmg, center);
    }
  }
}

/* -------------------------------------------------------------------------
   Grenade / melee / dash effects
   ------------------------------------------------------------------------- */
function throwGrenade() {
  if (grenadeCooldown > 0) return;
  if (player.grenades <= 0) {
    audio.emptyMag();
    hud.toast('NO GRENADES // 没有手雷', '破片手雷耗尽', '搜索补给箱或控制终端获取补给', 1800);
    return;
  }
  player.grenades--;
  grenadeCooldown = 0.75;
  audio.grenadePin();
  audio.throwGrenade();
  const g = new THREE.Group();
  const body = new THREE.Mesh(shared.grenadeGeo, shared.grenadeMat);
  body.castShadow = true;
  const ring = new THREE.Mesh(shared.grenadeRingGeo, shared.grenadeBand);
  ring.rotation.x = Math.PI / 2;
  g.add(body, ring);
  const sp = makeGlowSprite(world.textures.glow, 0xff7a35, 0.7, 0.55);
  g.add(sp);
  scene.add(g);
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  const start = new THREE.Vector3().copy(camera.position).addScaledVector(dir, 0.55);
  start.y -= 0.12;
  const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
  start.addScaledVector(right, 0.2);
  g.position.copy(start);
  const vel = new THREE.Vector3().copy(dir).multiplyScalar(17.5);
  vel.y += 3.6;
  vel.x += player.vel.x * 0.45; vel.z += player.vel.z * 0.45;
  grenades.push({ mesh: g, pos: start.clone(), vel, fuse: 2.15 });
  hud.setVitals({ health: player.health, maxHealth: player.maxHealth, dash: getDashFrac(), grenades: player.grenades, maxGrenades: MAX_GRENADES });
  // camera kick
  addShake(0.04);
}

function doMelee() {
  if (meleeCooldown > 0) return;
  meleeCooldown = 0.68;
  audio.melee();
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  const origin = camera.position;
  let best = null, bestScore = 1e9;
  for (const e of enemies.enemies) {
    if (!e.alive) continue;
    const dx = e.pos.x - origin.x, dz = e.pos.z - origin.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 3.5 + e.def.radius) continue;
    const dy = (e.pos.y + e.def.height * 0.55) - origin.y;
    const len = Math.hypot(dx, dy, dz) || 1;
    const dot = (dx / len) * dir.x + (dy / len) * dir.y + (dz / len) * dir.z;
    if (dot < 0.55) continue;
    const score = dist - dot * 2;
    if (score < bestScore) { bestScore = score; best = e; }
  }
  player.rollCur += (Math.random() < 0.5 ? -1 : 1) * 0.02;
  addShake(0.12);
  if (best) {
    const dmg = best.isBoss ? 55 : 120;
    const res = best.takeDamage(dmg, 'body');
    const p = new THREE.Vector3(best.pos.x, best.pos.y + best.def.height * 0.55, best.pos.z);
    effects.enemyHit(p, new THREE.Vector3().copy(dir).multiplyScalar(-1), { color: [3.2, 1.8, 0.7], count: 12 });
    audio.hitmarker(false, res.killed);
    hud.hitmarker(res.killed ? 'kill' : 'normal');
    hud.floatText(p.clone().add(new THREE.Vector3(0, 0.4, 0)), `${Math.round(dmg)}`, 'big');
    const kb = best.isBoss ? 0.08 : 0.55;
    best.pos.x += dir.x * kb; best.pos.z += dir.z * kb;
  }
}

/* -------------------------------------------------------------------------
   Terminals, objectives, mission flow
   ------------------------------------------------------------------------- */
function syncMissionUI() {
  if (!hud || !world) return;
  const objectives = [];
  objectives.push({
    code: 'A', title: '夺取通讯枢纽',
    sub: mission.zoneA ? '区域已控制 · SECURED' : '前往 A 区 · 按住 E 入侵通讯终端',
    state: mission.zoneA ? 'done' : 'active',
  });
  objectives.push({
    code: 'B', title: '夺取精炼厂',
    sub: mission.zoneB ? '区域已控制 · SECURED' : '前往 B 区 · 按住 E 接管精炼控制',
    state: mission.zoneB ? 'done' : 'active',
  });
  const cState = mission.bossDead ? 'done' : mission.assaultStarted ? 'active' : 'locked';
  objectives.push({
    code: 'C', title: '击毁熔炉泰坦',
    sub: mission.bossDead ? '目标已击毁 · 指挥核心上线'
      : mission.bossSpawned ? 'C 区 · 攻击头部与胸口核心'
      : mission.assaultStarted ? '前往 C 区 · 指挥中枢'
      : '夺取 A 区与 B 区后解锁',
    state: cState,
  });
  const lzState = mission.won ? 'done' : mission.extractionActive ? 'active' : mission.bossDead ? 'active' : 'locked';
  objectives.push({
    code: 'LZ', title: '接入核心并撤离',
    sub: mission.coreDone ? '前往 LZ 登陆区并坚守 6 秒'
      : mission.extractionActive ? '前往 LZ 登陆区并坚守 6 秒'
      : mission.bossDead ? (mission.coreActive ? '接入 C 区指挥核心，随后前往 LZ' : '指挥核心正在上线…')
      : '击毁熔炉泰坦后解锁',
    state: lzState,
  });
  hud.setObjectives(objectives);

  const markers = [];
  if (!mission.zoneA) markers.push({ position: world.zoneA.marker, code: 'A', label: '通讯枢纽', cls: 'cyan' });
  if (!mission.zoneB) markers.push({ position: world.zoneB.marker, code: 'B', label: '精炼厂', cls: 'cyan' });
  if (!mission.coreDone) {
    markers.push({
      position: world.zoneC.marker, code: 'C', label: '指挥中枢', cls: 'red',
      state: mission.assaultStarted ? '' : 'locked',
    });
  }
  if (mission.extractionActive) {
    markers.push({ position: world.extraction.center.clone().setY(4.8), code: 'LZ', label: '撤离区', cls: 'cyan' });
  }
  hud.setMarkers(markers);
}

function completeTerminal(term) {
  if (term.completed) return;
  term.setCompleted(true);
  term.progress = 1;
  audio.objectiveDone();
  hud.flash('#ffb168', 0.12, 300);
  // reward
  player.health = Math.min(player.maxHealth, player.health + 30);
  weapons.addAmmo(60, 16);
  player.grenades = Math.min(MAX_GRENADES, player.grenades + 1);

  if (term === world.terminalA) {
    if (mission.zoneA) return;
    mission.zoneA = true;
    hud.toast('OBJECTIVE SECURED // 目标已占领', 'A 区 · 通讯枢纽已接管', '弹药与生命补给已投放', 3000);
    hud.radio('指挥台：通讯阵列接入成功。铁幕的加密链路已经为我们敞开。', 3400);
  } else if (term === world.terminalB) {
    if (mission.zoneB) return;
    mission.zoneB = true;
    hud.toast('OBJECTIVE SECURED // 目标已占领', 'B 区 · 精炼厂已接管', '弹药与生命补给已投放', 3000);
    hud.radio('指挥台：精炼厂控制权到手，燃料供给已切断。干得好。', 3400);
  } else if (term === world.terminalC) {
    if (mission.coreDone) return;
    mission.coreDone = true;
    mission.phase = 'extraction';
    mission.extractionActive = true;
    mission.evacTimer = 0;
    world.setExtractionActive(true);
    audio.alarm();
    hud.toast('EXTRACTION ONLINE // 撤离信标已激活', '指挥核心已接入', '前往 LZ 登陆区并坚守 6 秒', 3600);
    hud.banner('EXTRACTION // 撤离信标已激活', 2200);
    hud.radio('指挥台：核心数据已下载，撤离信标上线。回登陆区，我们带你回家，特工。', 4400);
    spawnEvacWave();
    syncMissionUI();
    return;
  }

  // both A & B secured → trigger boss sequence
  if (mission.zoneA && mission.zoneB && !mission.assaultStarted) {
    mission.assaultStarted = true;
    mission.phase = 'assaultPending';
    after(1.5, () => { startAssault(); });
  }
  syncMissionUI();
}

function startAssault() {
  if (mission.bossSpawned || mission.phase === 'result' || state === 'title' || state === 'result') return;
  mission.assaultStarted = true;
  mission.bossSpawned = true;
  mission.phase = 'assault';
  // boss + escort (boss.alert() will trigger bossRoar on its own)
  enemies.spawn('boss', -2, -55.5, { alerted: true });
  enemies.spawn('grunt', 16, -37, { alerted: true });
  enemies.spawn('grunt', -16, -37, { alerted: true });
  enemies.spawn('grunt', 9, -44, { alerted: true });
  enemies.spawn('grunt', -9, -44, { alerted: true });
  enemies.spawn('elite', 12, -52, { alerted: true });
  enemies.alertArea(world.zoneC.center, 48, null);
  audio.alarm();
  audio.setIntensity(2);
  lastIntensity = 2;
  hud.setAlert(false);
  hud.toast('HIGH VALUE TARGET // 高危目标', '熔炉泰坦 已部署', '击毁重型指挥机甲，随后接入 C 区核心', 4200);
  hud.banner('TITAN CLASS HOSTILE // 泰坦级敌人出现', 2200);
  hud.radio('指挥台：雷达确认大型热源！熔炉泰坦正在启动。瞄准它的头部和胸口核心，不要让它贴近！', 4800);
  syncMissionUI();
}

function onBossShock(feet) {
  if (state !== 'playing') return;
  const d = Math.hypot(feet.x - player.pos.x, feet.z - player.pos.z);
  if (d < 9) {
    addShake(clamp(0.65 * (1 - d / 9), 0.1, 0.65));
    hud.damageFlash(clamp(0.6 * (1 - d / 9), 0.15, 0.6));
  }
}

function spawnEvacWave() {
  // small reaction force that converge on the LZ
  const spots = [
    ['grunt', 13, 28], ['grunt', -13, 28], ['grunt', 15, 44], ['grunt', -15, 42],
    ['elite', 0, 26], ['grunt', 4, 23],
  ];
  for (const [type, x, z] of spots) {
    enemies.spawn(type, x, z, { alerted: true });
  }
}

function updateInteractions(dt) {
  let prompt = null;
  // terminal interaction
  let near = null, nearest = Infinity;
  for (const t of world.terminals) {
    if (t.completed) continue;
    const dx = t.position.x - player.pos.x, dz = t.position.z - player.pos.z;
    const d = Math.hypot(dx, dz);
    if (d < t.radius && d < nearest) { nearest = d; near = t; }
  }
  if (near) {
    if (!near.active) {
      prompt = {
        show: true, title: `${near.title} // ${near.titleEn}`, progress: 0, complete: false, promptKey: '×',
        sub: near === world.terminalC ? '指挥核心离线 · 先击毁熔炉泰坦' : '终端离线',
      };
    } else {
      let prog = near.progress || 0;
      if (keys.has('KeyE') && player.alive) {
        if (prog <= 0.0001 && !hackSoundPlayed) {
          audio.objectiveProgress();
          hackSoundPlayed = true;
        }
        prog = Math.min(1, prog + dt / near.holdTime);
        near.progress = prog;
        if (prog >= 1) {
          completeTerminal(near);
          near = null;
          prompt = null;
          hackSoundPlayed = false;
          hud.interaction({ show: false, progress: 0, complete: false, title: '', sub: '', promptKey: 'E' });
          if (state !== 'playing') return;
          promptWasShown = true;
          after(0.05, () => { hud.interaction({ show: false }); });
          // bail out to avoid overwriting hidden prompt
        } else {
          prompt = {
            show: true, title: `${near.title} // ${near.titleEn}`, progress: prog, complete: false, promptKey: 'E',
            sub: '保持站位 · 正在接入终端…',
          };
        }
      } else {
        hackSoundPlayed = false;
        if (prog > 0) { prog = Math.max(0, prog - dt * 0.9); near.progress = prog; }
        prompt = {
          show: true, title: `${near.title} // ${near.titleEn}`, progress: prog, complete: false, promptKey: 'E',
          sub: '按住 E 接入终端',
        };
      }
    }
  }

  // extraction hold
  if (!prompt && mission.extractionActive && player.alive) {
    const dx = world.extraction.center.x - player.pos.x, dz = world.extraction.center.z - player.pos.z;
    const d = Math.hypot(dx, dz);
    if (d < world.extraction.radius) {
      mission.evacTimer = Math.min(EVAC_TIME, mission.evacTimer + dt);
      prompt = {
        show: true,
        title: '呼叫撤离飞行器 // CALL EXTRACTION',
        progress: mission.evacTimer / EVAC_TIME,
        complete: false,
        promptKey: 'LZ',
        sub: `坚守撤离区 · 剩余 ${Math.max(0, EVAC_TIME - mission.evacTimer).toFixed(1)}s`,
      };
      if (mission.evacTimer >= EVAC_TIME) {
        hud.interaction({ show: false });
        victory();
        return;
      }
    } else if (mission.evacTimer > 0) {
      mission.evacTimer = Math.max(0, mission.evacTimer - dt * 0.7);
    }
  }

  if (prompt) {
    hud.interaction(prompt);
    promptWasShown = true;
  } else if (promptWasShown) {
    hud.interaction({ show: false });
    promptWasShown = false;
  }
}

function updateZoneDiscovery() {
  for (const zone of [world.zoneA, world.zoneB, world.zoneC]) {
    if (mission.visited[zone.id]) continue;
    const d = Math.hypot(player.pos.x - zone.center.x, player.pos.z - zone.center.z);
    if (d < zone.radius) {
      mission.visited[zone.id] = true;
      if (zone.id === 'A') {
        hud.radio(`指挥台：你已进入 ${zone.name} 区域。找到终端，按住 E 入侵。远处红桶是燃料桶——可以引爆。`, 4200);
      } else if (zone.id === 'B') {
        hud.radio('指挥台：精炼厂区域。终端在厂房西侧，小心巡逻的精英守卫。', 3800);
      } else if (zone.id === 'C') {
        hud.radio('指挥台：指挥中枢。这里就是核心所在，准备迎接重火力。', 3600);
      }
    }
  }
}

function victory() {
  if (mission.won) return;
  mission.won = true;
  mission.phase = 'won';
  clearPending();
  hud.banner('MISSION COMPLETE // 任务完成', 2000);
  audio.objectiveDone();
  after(0.9, () => { showResult(true); });
}

function currentObjectiveText() {
  const list = [];
  if (!mission.zoneA) return 'A 区 · 夺取通讯枢纽';
  if (!mission.zoneB) return 'B 区 · 夺取精炼厂';
  if (!mission.bossSpawned) return 'C 区 · 前往指挥中枢';
  if (!mission.bossDead) return 'C 区 · 击毁熔炉泰坦';
  if (!mission.coreDone) return mission.coreActive ? 'C 区 · 接入指挥核心' : '等待指挥核心上线';
  if (mission.extractionActive) return 'LZ · 呼叫撤离飞行器';
  return '自由行动';
}

/* -------------------------------------------------------------------------
   Mission reset / screens / pause flow
   ------------------------------------------------------------------------- */
function restartMission() {
  clearPending();
  mission = newMission();
  resetPlayer();
  clearGrenades();
  weapons.reset();
  weapons.root.visible = true;
  enemies.clear();
  resetBarrels();
  resetPickups();
  // terminals
  for (const t of world.terminals) {
    t.completed = false; t.progress = 0;
  }
  world.terminalA.setMode('online'); world.terminalA.setActive(true);
  world.terminalB.setMode('online'); world.terminalB.setActive(true);
  world.terminalC.setMode('offline'); world.terminalC.setActive(false);
  world.setExtractionActive(false);
  for (const [type, x, z] of INITIAL_SPAWNS) enemies.spawn(type, x, z);
  hud.resetCombatUI();
  hud.setBoss(false);
  hud.setAlert(false);
  hud.setCinema(false);
  hud.clearRadio();
  hud.setLowHealth(false);
  hud.interaction({ show: false });
  hud.setLockHint(false);
  hud.setAmmo(weapons.hudState());
  hud.setVitals({ health: player.health, maxHealth: player.maxHealth, dash: getDashFrac(), grenades: player.grenades, maxGrenades: MAX_GRENADES });
  hud.setScore(0, 1, 0);
  hud.setCrosshair(0.02, { ads: 0, hidden: true });
  promptWasShown = false;
  hackSoundPlayed = false;
  bossBarShown = false;
  lastIntensity = -1;
  reloadTrack.id = null; reloadTrack.stage = 0;
  addShake(0);
  shakeTrauma = 0;
  damagePulse = 0;
  motionBlurCur = 0;
  deadT = 0;
  player.rollCur = 0;
  if (dom.adsLock) dom.adsLock.classList.add('hidden');
  syncMissionUI();
  camera.fov = settings.fov;
  camera.updateProjectionMatrix();
  audio.setIntensity(0);
  after(1.0, () => {
    if (state === 'playing') {
      hud.radio('指挥台：欢迎回来，特工。铁幕组织占领了 K-7 前哨站——先拿下 A 区通讯枢纽与 B 区精炼厂，打开通往指挥中枢的路。', 5600);
    }
  });
}

function hideAllScreens() {
  if (!hud) return;
  const s = hud.screens;
  for (const key of ['loading', 'title', 'pause', 'controls', 'settings', 'result']) {
    if (s[key]) s[key].classList.add('hidden');
  }
}

function showTitleScreen() {
  clearInput();
  clearPending();
  clearGrenades();
  state = 'title';
  modal = null;
  titleTime = 0;
  if (document.pointerLockElement) document.exitPointerLock();
  hideAllScreens();
  hud.hide();
  hud.setBoss(false);
  hud.interaction({ show: false });
  hud.setLowHealth(false);
  hud.clearRadio();
  hud.setAlert(false);
  hud.setCinema(false);
  hud.setLockHint(false);
  promptWasShown = false;
  if (dom.adsLock) dom.adsLock.classList.add('hidden');
  weapons.root.visible = false;
  if (hud.screens.title) hud.screens.title.classList.remove('hidden');
  audio.setMode('title');
  audio.setIntensity(0);
  camera.fov = 58;
  camera.updateProjectionMatrix();
  updateTitleCamera(0);
}

function startFromTitle() {
  if (state !== 'title') return;
  ensureAudio();
  audio.setMode('game');
  hideAllScreens();
  hud.show();
  restartMission();
  state = 'lockwait';
  hud.setLockHint(true);
  requestLock();
}

function enterPlaying() {
  if (!weapons) return;
  state = 'playing';
  modal = null;
  hideAllScreens();
  hud.screens.lockHint?.classList.add('hidden');
  hud.show();
  weapons.root.visible = true;
  clearInput();
  ensureAudio();
  audio.setMode('game');
  try { audio.resume(); } catch (_) { /* ignore */ }
  hud.setLockHint(false);
  syncMissionUI();
}

function pauseGame() {
  if (state !== 'playing') return;
  state = 'paused';
  clearInput();
  hud.setLockHint(false);
  if (hud.screens.pause) hud.screens.pause.classList.remove('hidden');
  hud.setPauseStats(currentObjectiveText(), mission.kills, formatTime(mission.time));
  audio.setMode('paused');
}

function resumeFromPause() {
  if (state !== 'paused' || modal) return;
  ensureAudio();
  hideAllScreens();
  state = 'lockwait';
  hud.setLockHint(true);
  requestLock();
}

function restartFromPause() {
  if (state !== 'paused') return;
  ensureAudio();
  hideAllScreens();
  hud.show();
  restartMission();
  state = 'lockwait';
  hud.setLockHint(true);
  requestLock();
}

function restartFromResult() {
  if (state !== 'result') return;
  ensureAudio();
  audio.setMode('game');
  hideAllScreens();
  hud.show();
  restartMission();
  state = 'lockwait';
  hud.setLockHint(true);
  requestLock();
}

function quitToTitle() {
  if (document.pointerLockElement) document.exitPointerLock();
  clearInput();
  hideAllScreens();
  weapons.root.visible = false;
  showTitleScreen();
}

function requestLock() {
  if (!renderer) return;
  try {
    const p = renderer.domElement.requestPointerLock();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (state === 'lockwait') hud.setLockHint(true);
      });
    }
  } catch (_) {
    if (state === 'lockwait') hud.setLockHint(true);
  }
}

function openModal(name, from) {
  if (!hud) return;
  modal = name;
  modalReturn = from;
  for (const key of ['title', 'pause', 'controls', 'settings']) {
    if (hud.screens[key]) hud.screens[key].classList.add('hidden');
  }
  hud.screens[name]?.classList.remove('hidden');
  if (name === 'settings') syncSettingsUI();
}

function closeModal() {
  if (!modal) return;
  if (hud?.screens[modal]) hud.screens[modal].classList.add('hidden');
  const back = modalReturn;
  modal = null;
  if (back === 'pause') {
    if (state === 'paused' && hud.screens.pause) hud.screens.pause.classList.remove('hidden');
  } else {
    if (state === 'title' && hud.screens.title) hud.screens.title.classList.remove('hidden');
  }
}

function showResult(success) {
  if (state === 'result') return;
  clearInput();
  clearPending();
  if (document.pointerLockElement) document.exitPointerLock();
  state = 'result';
  modal = null;
  hideAllScreens();
  hud.hide();
  hud.setBoss(false);
  hud.interaction({ show: false });
  hud.setLowHealth(false);
  hud.clearRadio();
  hud.setCinema(false);
  hud.setAlert(false);
  hud.setLockHint(false);
  if (dom.adsLock) dom.adsLock.classList.add('hidden');
  weapons.root.visible = false;
  promptWasShown = false;
  const acc = mission.shotsFired > 0 ? Math.round((mission.shotsHit / mission.shotsFired) * 100) : 0;
  const timeStr = formatTime(mission.time);
  if (success) {
    let rank = 'C';
    if (mission.score >= 10000 && acc >= 45) rank = 'S';
    else if (mission.score >= 7000) rank = 'A';
    else if (mission.score >= 4200) rank = 'B';
    const quotes = {
      S: '“教科书级的突入。K-7 前哨站重新回到人类手里——今晚，铁幕睡不着了。”',
      A: '“干净、利落、致命。指挥台向你致敬，特工。”',
      B: '“任务完成，伤亡在可接受范围内。下次把准星再压低一点。”',
      C: '“活着回来就是胜利。复盘一下，下次打得更漂亮。”',
    };
    hud.showResult({
      success: true, kicker: 'OPERATION COMPLETE // 行动结束', title: '任务成功',
      sub: 'K-7 前哨站已恢复控制 // OUTPOST SECURED', rank, quote: quotes[rank],
      stats: [
        { label: '行动用时', value: timeStr },
        { label: '击毁目标', value: mission.kills },
        { label: '爆头击杀', value: mission.headshots },
        { label: '命中率', value: `${acc}%` },
        { label: '总得分', value: mission.score.toLocaleString('en-US'), cls: 'accent' },
      ],
    });
    audio.setMode('title');
    audio.victory();
  } else {
    hud.showResult({
      success: false, kicker: 'OPERATION FAILED // 行动失败', title: '任务失败',
      sub: '特工生命体征消失 // SIGNAL LOST', rank: '—',
      quote: '“前哨站仍在铁幕手中。重整旗鼓，再次出击。”',
      stats: [
        { label: '存活时间', value: timeStr },
        { label: '击毁目标', value: mission.kills },
        { label: '爆头击杀', value: mission.headshots },
        { label: '命中率', value: `${acc}%` },
        { label: '总得分', value: mission.score.toLocaleString('en-US') },
      ],
    });
    audio.setMode('title');
  }
}

/* -------------------------------------------------------------------------
   Input
   ------------------------------------------------------------------------- */
function clearInput() {
  keys.clear();
  fireHeld = false; adsHeld = false;
  firePressed = false; reloadPressed = false;
  switchToReq = null; toggleWeaponReq = false;
  jumpReq = false; dashReq = false; grenadeReq = false; meleeReq = false;
  mouseDX = 0; mouseDY = 0;
}

function onKeyDown(e) {
  if (e.code === 'Escape') {
    if (modal) { closeModal(); e.preventDefault(); return; }
    if (state === 'paused') { resumeFromPause(); e.preventDefault(); return; }
    if (state === 'lockwait') {
      hud.setLockHint(false);
      state = 'paused';
      if (hud.screens.pause) hud.screens.pause.classList.remove('hidden');
      hud.setPauseStats(currentObjectiveText(), mission.kills, formatTime(mission.time));
      audio.setMode('paused');
      e.preventDefault(); return;
    }
    return;
  }
  if (state !== 'playing') return;
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  if (e.code === 'Space' || e.code === 'Tab' || e.code.startsWith('Arrow')) e.preventDefault();
  if (e.repeat) return;
  keys.add(e.code);
  switch (e.code) {
    case 'Space': jumpReq = true; break;
    case 'KeyR': reloadPressed = true; break;
    case 'Digit1': switchToReq = 'rifle'; break;
    case 'Digit2': switchToReq = 'pistol'; break;
    case 'KeyQ': dashReq = true; break;
    case 'KeyG': grenadeReq = true; break;
    case 'KeyV': meleeReq = true; break;
    default: break;
  }
}

function onKeyUp(e) {
  keys.delete(e.code);
}

function bindInput() {
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => { clearInput(); });

  document.addEventListener('mousemove', (e) => {
    if (document.pointerLockElement !== renderer.domElement) return;
    if (state !== 'playing' || !player.alive) return;
    mouseDX += clamp(e.movementX || 0, -320, 320);
    mouseDY += clamp(e.movementY || 0, -320, 320);
  });

  document.addEventListener('mousedown', (e) => {
    if (state !== 'playing' || document.pointerLockElement !== renderer.domElement) return;
    if (e.button === 0) { fireHeld = true; firePressed = true; }
    else if (e.button === 2) adsHeld = true;
  });
  document.addEventListener('mouseup', (e) => {
    if (e.button === 0) fireHeld = false;
    else if (e.button === 2) adsHeld = false;
  });
  document.addEventListener('contextmenu', (e) => { e.preventDefault(); });

  document.addEventListener('wheel', (e) => {
    if (state !== 'playing' || document.pointerLockElement !== renderer.domElement) return;
    e.preventDefault();
    if (wheelCooldown > 0) return;
    wheelCooldown = 0.22;
    if (weapons && weapons.hudState().mode !== 'switching') {
      const next = weapons.currentId === 'rifle' ? 'pistol' : 'rifle';
      switchToReq = next;
    }
  }, { passive: false });

  // pointer lock lifecycle
  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === renderer.domElement;
    if (locked) {
      if (state === 'lockwait' || state === 'paused') enterPlaying();
    } else if (state === 'playing') {
      pauseGame();
    }
  });
  document.addEventListener('pointerlockerror', () => {
    if (state === 'lockwait') hud.setLockHint(true);
  });

  // first gesture inits audio (browsers need a gesture)
  document.addEventListener('pointerdown', () => {
    ensureAudio();
    if (state === 'lockwait' && !modal) requestLock();
  }, true);

  // audible menu clicks
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('button') : null;
    if (btn && audioInited && audio) audio.uiClick();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'playing') {
      if (document.pointerLockElement) document.exitPointerLock();
      else pauseGame();
    }
  });

  window.addEventListener('resize', onResize);
  document.addEventListener('fullscreenchange', syncFullscreenButton);
}

/* -------------------------------------------------------------------------
   Settings UI binding
   ------------------------------------------------------------------------- */
function syncFullscreenButton() {
  if (!dom.btnFullscreen) return;
  const isFull = !!document.fullscreenElement;
  dom.btnFullscreen.innerHTML = isFull
    ? '退出全屏 <span>EXIT FULLSCREEN</span>'
    : '切换全屏 <span>FULLSCREEN</span>';
}

function syncSettingsUI() {
  if (!dom.setSens) return;
  dom.setSens.value = settings.sens;
  dom.setSensOut.textContent = Number(settings.sens).toFixed(2);
  dom.setFov.value = settings.fov;
  dom.setFovOut.textContent = String(Math.round(settings.fov));
  if (dom.setShake) dom.setShake.checked = settings.shake !== false;
  dom.setMaster.value = Math.round(settings.master * 100);
  dom.setMasterOut.textContent = `${Math.round(settings.master * 100)}%`;
  dom.setSfx.value = Math.round(settings.sfx * 100);
  dom.setSfxOut.textContent = `${Math.round(settings.sfx * 100)}%`;
  dom.setMusic.value = Math.round(settings.music * 100);
  dom.setMusicOut.textContent = `${Math.round(settings.music * 100)}%`;
  if (dom.setMotionBlur) dom.setMotionBlur.checked = !!settings.motionBlur;
  if (dom.qualityButtons) {
    for (const b of dom.qualityButtons) b.classList.toggle('active', b.dataset.q === settings.quality);
  }
}

function bindSettings() {
  if (!dom.setSens) return;
  const on = (el, ev, fn) => { if (el) el.addEventListener(ev, fn); };
  on(dom.setSens, 'input', () => { settings.sens = parseFloat(dom.setSens.value); dom.setSensOut.textContent = settings.sens.toFixed(2); saveSettings(); });
  on(dom.setFov, 'input', () => { settings.fov = parseFloat(dom.setFov.value); dom.setFovOut.textContent = String(Math.round(settings.fov)); saveSettings(); });
  on(dom.setShake, 'change', () => { settings.shake = !!dom.setShake.checked; saveSettings(); });
  on(dom.setMaster, 'input', () => {
    settings.master = parseFloat(dom.setMaster.value) / 100;
    dom.setMasterOut.textContent = `${Math.round(settings.master * 100)}%`;
    applyAudioSettings(); saveSettings();
  });
  on(dom.setSfx, 'input', () => {
    settings.sfx = parseFloat(dom.setSfx.value) / 100;
    dom.setSfxOut.textContent = `${Math.round(settings.sfx * 100)}%`;
    applyAudioSettings(); saveSettings();
  });
  on(dom.setMusic, 'input', () => {
    settings.music = parseFloat(dom.setMusic.value) / 100;
    dom.setMusicOut.textContent = `${Math.round(settings.music * 100)}%`;
    applyAudioSettings(); saveSettings();
  });
  on(dom.setMotionBlur, 'change', () => { settings.motionBlur = dom.setMotionBlur.checked; saveSettings(); });
  if (dom.qualityButtons) {
    for (const b of dom.qualityButtons) {
      b.addEventListener('click', () => {
        applyQuality(b.dataset.q);
        audio.uiClick();
      });
    }
  }
  on(dom.btnFullscreen, 'click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });
}

/* -------------------------------------------------------------------------
   Buttons / UI binding
   ------------------------------------------------------------------------- */
function onLockHintClick() {
  if (state === 'lockwait') requestLock();
}

function bindUI() {
  const on = (el, ev, fn) => { if (el) el.addEventListener(ev, fn); };
  on(dom.btnStart, 'click', startFromTitle);
  on(dom.btnControls, 'click', () => { ensureAudio(); openModal('controls', 'title'); });
  on(dom.btnSettings, 'click', () => { ensureAudio(); openModal('settings', 'title'); });
  on(dom.btnResume, 'click', resumeFromPause);
  on(dom.btnPauseSettings, 'click', () => openModal('settings', 'pause'));
  on(dom.btnRestart, 'click', restartFromPause);
  on(dom.btnQuit, 'click', quitToTitle);
  on(dom.btnAgain, 'click', restartFromResult);
  on(dom.btnResultTitle, 'click', quitToTitle);
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.close === 'settings') saveSettings();
      closeModal();
    });
  });
  on(dom.lockHint, 'click', onLockHintClick);
  on($('game-canvas'), 'click', () => {
    if (state === 'lockwait') requestLock();
    else if (state === 'playing' && document.pointerLockElement !== renderer.domElement) {
      // resume capture if browser dropped it without a pause (rare)
      if (!modal) requestLock();
    }
  });
  syncFullscreenButton();
}

/* -------------------------------------------------------------------------
   Loading
   ------------------------------------------------------------------------- */
function setLoading(pct, text) {
  const p = clamp(pct, 0, 100);
  if (dom.loadingFill) dom.loadingFill.style.width = `${p}%`;
  if (dom.loadingPct) dom.loadingPct.textContent = `${String(Math.round(p)).padStart(3, '0')}%`;
  if (dom.loadingText && text) dom.loadingText.textContent = text;
}

async function loadFonts() {
  if (!document.fonts) return;
  try {
    await Promise.all([
      document.fonts.load('700 48px Rajdhani'), document.fonts.load('800 48px Rajdhani'),
      document.fonts.load('700 48px Orbitron'), document.fonts.load('900 48px Orbitron'),
      document.fonts.load('400 24px "Share Tech Mono"'),
    ]);
    await document.fonts.ready;
  } catch (_) { /* continue with fallbacks */ }
}

/* -------------------------------------------------------------------------
   Title camera
   ------------------------------------------------------------------------- */
function updateTitleCamera(dt) {
  titleTime += dt;
  const t = titleTime;
  const a = Math.sin(t * 0.055) * 0.55 - 0.18;
  const r = 34 + Math.sin(t * 0.09) * 3.5;
  camera.position.set(Math.sin(a) * r, 9.2 + Math.sin(t * 0.14) * 1.1, 16 + Math.cos(a) * r * 0.88);
  camera.lookAt(0, 5.8, -18 + Math.sin(t * 0.07) * 4);
  camera.rotation.z += Math.sin(t * 0.17) * 0.012;
  if (Math.abs(camera.fov - 58) > 0.01) {
    camera.fov = 58;
    camera.updateProjectionMatrix();
  }
  camera.updateMatrixWorld(true);
}

/* -------------------------------------------------------------------------
   HUD per-frame update
   ------------------------------------------------------------------------- */
function updateCombatHUD(dt, time) {
  if (mission.comboTime > 0) {
    mission.comboTime = Math.max(0, mission.comboTime - dt);
    if (mission.comboTime === 0) mission.comboCount = 0;
  }
  const mult = 1 + Math.min(4, mission.comboCount * 0.25);
  const hs = weapons.hudState();
  hud.setAmmo(hs);
  hud.setVitals({
    health: Math.max(0, player.health), maxHealth: player.maxHealth,
    dash: getDashFrac(), grenades: player.grenades, maxGrenades: MAX_GRENADES,
  });
  hud.setCrosshair(weapons.currentSpread, {
    ads: weapons.adsBlend, reloading: hs.mode === 'reloading',
    hidden: weapons.adsBlend > 0.55 || hs.mode === 'switching',
  });
  if (dom.adsLock) dom.adsLock.classList.toggle('hidden', weapons.adsBlend < 0.55);
  hud.setLowHealth(player.alive && player.health < 35);
  hud.setScore(mission.score, mult, mission.comboTime / COMBO_TIME);
  hud.update(dt, {
    camera, playerPos: player.pos, yaw: player.yaw, enemies: enemies.enemies,
    extractionActive: mission.extractionActive, time,
  });
  updateBossBar();
}

function updateBossBar() {
  const b = enemies.boss;
  if (b && b.alive) {
    hud.setBoss(true, clamp(b.hp / b.def.hp, 0, 1), '熔炉泰坦 // TITAN');
    bossBarShown = true;
  } else if (bossBarShown) {
    hud.setBoss(false);
    bossBarShown = false;
  }
}

function updateAudioIntensity() {
  let level = 0;
  if (enemies.boss && enemies.boss.alive) level = 2;
  else if (mission.extractionActive) level = 1;
  else {
    for (const e of enemies.enemies) {
      if (!e.alive || !e.alerted) continue;
      const d = Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z);
      if (d < 52) { level = 1; break; }
    }
  }
  if (level !== lastIntensity) {
    lastIntensity = level;
    try { audio.setIntensity(level); } catch (_) { /* ignore */ }
  }
}

/* -------------------------------------------------------------------------
   Main simulation ticks
   ------------------------------------------------------------------------- */
const inputState = {
  fireHeld: false, firePressed: false, reloadPressed: false, switchTo: null, toggleWeapon: false,
  adsHeld: false, sprinting: false, moveAmount: 0, grounded: true, lookDX: 0, lookDY: 0,
};

function tickPlaying(dt, now) {
  mission.time += dt;
  updatePending(dt);

  const prevYaw = player.yaw;
  updatePlayer(dt, worldTime);
  if (state !== 'playing') return;

  // camera pose before weapons update
  updateCameraPose(dt, now);
  // look delta that was applied this frame (radians, for weapon sway)
  let dyaw = player.yaw - prevYaw;
  if (dyaw > Math.PI) dyaw -= Math.PI * 2;
  if (dyaw < -Math.PI) dyaw += Math.PI * 2;

  const hsBefore = weapons.hudState();
  inputState.fireHeld = fireHeld;
  inputState.firePressed = firePressed;
  inputState.reloadPressed = reloadPressed;
  inputState.switchTo = switchToReq;
  inputState.toggleWeapon = toggleWeaponReq;
  inputState.adsHeld = adsHeld && player.alive && !player.sprinting;
  inputState.sprinting = player.sprinting;
  inputState.moveAmount = clamp(Math.hypot(player.vel.x, player.vel.z) / 5.4, 0, 1.6);
  inputState.grounded = player.grounded;
  inputState.lookDX = dyaw;
  inputState.lookDY = 0;
  weapons.update(dt, inputState);
  firePressed = false; reloadPressed = false; switchToReq = null; toggleWeaponReq = false;

  updateReloadAudio();
  if (hsBefore.mode !== 'reloading' && weapons.hudState().mode === 'reloading') {
    // audio.reload('out') is triggered by weapons through the adapter
  }

  // enemy simulation
  updateBossBar();
  enemies.update(dt, worldTime);
  if (state !== 'playing') {
    // player died inside enemy update
    effects.update(dt, worldTime);
    world.update(dt, worldTime);
    return;
  }

  updateEntities(dt, worldTime);
  if (state !== 'playing') {
    effects.update(dt, worldTime);
    world.update(dt, worldTime);
    return;
  }

  updateInteractions(dt);
  if (state !== 'playing') {
    effects.update(dt, worldTime);
    world.update(dt, worldTime);
    return;
  }

  updateZoneDiscovery();
  // HUD
  updateCombatHUD(dt, worldTime);
  updateAudioIntensity();
  // weapon low-ammo hint (lightweight)
  if (weapons.hudState().mag === 0) {
    hintTimer -= dt;
  } else hintTimer = 0;

  effects.update(dt, worldTime);
  world.update(dt, worldTime);
}

function tickDead(dt, now) {
  deadT += dt;
  mission.time += dt * 0.25;
  player.eyeCur = damp(player.eyeCur, 0.3, 5, dt);
  player.rollCur = damp(player.rollCur, 0.55, 3.5, dt);
  if (player.pos.y > 0) { player.pos.y = Math.max(0, player.pos.y - dt * 3); }
  camera.position.set(player.pos.x, player.pos.y + player.eyeCur, player.pos.z);
  camera.rotation.order = 'YXZ';
  camera.rotation.set(lerp(player.pitch, 0.15, clamp(deadT / 1.0, 0, 1)), player.yaw, player.rollCur);
  camera.updateMatrixWorld(true);
  enemies.update(dt, worldTime);
  updateEntities(dt, worldTime);
  effects.update(dt, worldTime);
  world.update(dt, worldTime);
  hud.update(dt, {
    camera, playerPos: player.pos, yaw: player.yaw, enemies: enemies.enemies,
    extractionActive: mission.extractionActive, time: worldTime,
  });
  updateBossBar();
  if (deadT > 1.85) showResult(false);
}

/* -------------------------------------------------------------------------
   Render
   ------------------------------------------------------------------------- */
function updatePost(dt) {
  damagePulse = Math.max(0, damagePulse - dt * 2.0);
  shakeTrauma = Math.max(0, shakeTrauma - dt * 1.8);
  const targetMotion = settings.motionBlur && state === 'playing'
    ? (player.dashT > 0 ? 1.0 : (player.sprinting ? 0.25 : 0.0)) : 0;
  motionBlurCur = damp(motionBlurCur, targetMotion, 7, dt);
  if (gradePass) {
    const u = gradePass.uniforms;
    u.uTime.value = currentTime;
    u.uVignette.value = state === 'playing' ? 0.4 + (player.health < 35 ? 0.14 : 0) : 0.42;
    u.uChroma.value = 0.16 + damagePulse * 1.25;
    u.uMotion.value = motionBlurCur;
    u.uHurt.value = damagePulse;
    u.uGrain.value = settings.quality === 'low' ? 0.014 : 0.03;
  }
}

function render() {
  if (!composer) return;
  composer.render();
}

function animate(nowMs) {
  if (!ready) return;
  const now = nowMs * 0.001;
  let dt = lastFrameStamp ? now - lastFrameStamp : 0.016;
  dt = clamp(dt, 0.0005, 0.05);
  lastFrameStamp = now;
  currentTime += dt;
  if (state === 'playing' || state === 'title') worldTime += dt;
  if (audio) {
    try { audio.update(dt); } catch (_) { /* ignore */ }
  }

  switch (state) {
    case 'title':
      updateTitleCamera(dt);
      world.update(dt, worldTime);
      effects.update(dt, worldTime);
      break;
    case 'playing':
      tickPlaying(dt, now);
      break;
    case 'dead':
      tickDead(dt, now);
      break;
    case 'result':
      world.update(dt * 0.3, worldTime);
      effects.update(dt, worldTime);
      break;
    case 'paused':
    case 'lockwait':
    default:
      // frozen simulation; keep rendering the current frame
      break;
  }

  updatePost(dt);
  // keep weapons in sync with camera with respect to render transforms
  if (weapons && state === 'playing') {
    camera.updateMatrixWorld();
  }
  render();
}

/* -------------------------------------------------------------------------
   Boot
   ------------------------------------------------------------------------- */
async function boot() {
  try {
    setLoading(4, '校准渲染管线 // CALIBRATING RENDERER');
    await loadFonts();
    await nextFrame();

    setupRenderer();
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(settings.fov, window.innerWidth / window.innerHeight, 0.05, 620);
    camera.rotation.order = 'YXZ';
    scene.add(camera);

    setLoading(16, '合成程序化材质 // SYNTHESIZING TEXTURES');
    await nextFrame();
    world = createWorld(scene, renderer);
    // HUD expects top-level zone references for map + markers
    world.zoneA = world.zones.A;
    world.zoneB = world.zones.B;
    world.zoneC = world.zones.C;
    world.zoneA.code = 'A'; world.zoneB.code = 'B'; world.zoneC.code = 'C';
    world.zoneA.terminalA = world.zones.A.terminal;
    world.zoneB.terminalB = world.zones.B.terminal;
    world.zoneC.terminalC = world.zones.C.terminal;

    setLoading(56, '搭建前哨站地形 // BUILDING OUTPOST');
    await nextFrame();
    effects = createEffects(scene, world, camera, renderer);
    audio = createAudio();
    applyAudioSettings();
    hud = createHUD({ world, camera });

    setLoading(72, '部署战术 HUD // LOADING HUD');
    await nextFrame();
    setupComposer();
    bindSettings();
    syncSettingsUI();

    setLoading(80, '装配武器系统 // ASSEMBLING WEAPONS');
    await nextFrame();
    weapons = createWeapons({ camera, world, effects, audio: buildWeaponAudio() });
    weapons.setContext({
      fireBullet: handlePlayerShot,
      onRecoil: (v, h) => {
        player.pitch = clamp(player.pitch + v, -1.45, 1.45);
        player.yaw += h;
      },
      onShake: (x) => addShake(x),
      onAmmo: (hs) => { if (hud) hud.setAmmo(hs); },
    });
    weapons.root.visible = false;

    setLoading(88, '同步敌方单位 // DEPLOYING HOSTILES');
    await nextFrame();
    enemies = createEnemies({
      scene, world, effects, audio: buildEnemyAudio(),
      ctx: {
        getPlayerCenter: () => new THREE.Vector3(player.pos.x, player.pos.y + (player.crouching ? 0.95 : 1.35), player.pos.z),
        isPlayerAlive: () => player.alive && state === 'playing',
        hurtPlayer: (damage, enemy, end) => {
          if (end) hurtPlayer(damage, end);
          else hurtPlayer(damage, enemy ? new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.5, enemy.pos.z) : null);
        },
        onKill: (enemy, info) => handleKill(enemy, info),
        enemyShotNoise: (muzzle) => enemies.alertNear(muzzle, 15, 28),
        onBossShock: (feet) => onBossShock(feet),
        onShake: (x) => addShake(x),
      },
    });
    initEntities();
    bindUI();
    bindInput();
    applyQuality(settings.quality);

    // initial clean state (title)
    resetPlayer();
    for (const t of world.terminals) { t.completed = false; t.progress = 0; }
    world.terminalC.setMode('offline'); world.terminalC.setActive(false);
    world.setExtractionActive(false);

    setLoading(96, '校正音频与画面 // FINALIZING');
    await nextFrame();
    setupTitleScreen();

    setLoading(100, '部署完成 // DEPLOYMENT COMPLETE');
    await sleep(380);
    if (dom.loadingFill) dom.loadingFill.parentElement?.classList.add('done');
    hideAllScreens();
    hud.showLoadingSafe?.(false);
    ready = true;
    lastFrameStamp = 0;
    state = 'title';
    hud.hide();
    if (hud.screens.title) hud.screens.title.classList.remove('hidden');
    audio.setMode('title');
    camera.fov = 58; camera.updateProjectionMatrix();
    renderer.setAnimationLoop(animate);

    // debug / test hooks (also used by automated verification)
    window.__EMBER__ = {
      get state() { return state; },
      get mission() { return mission; },
      get player() { return player; },
      get weapons() { return weapons; },
      get enemies() { return enemies; },
      get world() { return world; },
      get hud() { return hud; },
      get audio() { return audio; },
      debugPlay() {
        if (state === 'title') {
          hideAllScreens();
          hud.show();
          restartMission();
        }
        state = 'playing';
        hud.setLockHint(false);
        clearInput();
        if (hud.screens.title) hud.screens.title.classList.add('hidden');
        if (hud.screens.result) hud.screens.result.classList.add('hidden');
        if (hud.screens.pause) hud.screens.pause.classList.add('hidden');
        audioInited = true;
        audio.setMode('game');
      },
      debugBoss() {
        if (mission.zoneA && mission.zoneB) { mission.assaultStarted = true; startAssault(); }
      },
      debugExtraction() {
        mission.bossDead = true; mission.assaultStarted = true; mission.bossSpawned = true; mission.coreActive = true;
        world.terminalC.setActive(true);
        mission.zoneA = true; mission.zoneB = true;
      },
      debugQuit() { quitToTitle(); },
      debugInput(o = {}) {
        if ('fireHeld' in o) fireHeld = !!o.fireHeld;
        if (o.firePressed) { firePressed = true; fireHeld = true; }
        if ('adsHeld' in o) adsHeld = !!o.adsHeld;
        if (o.reloadPressed) reloadPressed = true;
        if (o.switchTo) switchToReq = o.switchTo;
        if (o.jump) jumpReq = true;
        if (o.dash) dashReq = true;
        if (o.grenade) grenadeReq = true;
        if (o.melee) meleeReq = true;
        if (typeof o.lookDX === 'number') mouseDX += o.lookDX;
        if (typeof o.lookDY === 'number') mouseDY += o.lookDY;
      },
      debugTeleport(x, z, yaw = player.yaw, pitch = player.pitch) {
        player.pos.set(x, 0, z); player.vel.set(0, 0, 0);
        player.yaw = yaw; player.pitch = pitch;
      },
      debugHurt(n) { hurtPlayer(n, null); },
      debugStartBoss() {
        mission.zoneA = true; mission.zoneB = true; mission.assaultStarted = true;
        syncMissionUI(); startAssault();
      },
    };
  } catch (err) {
    console.error('[EMBER] boot failed', err);
    setLoading(0, `初始化失败: ${err.message}`);
    const loading = $('screen-loading');
    if (loading) {
      const meta = loading.querySelector('.loading-meta');
      if (meta) meta.textContent = 'BOOT FAILURE // ' + (err.stack || err.message);
    }
  }
}

function setupTitleScreen() {
  hideAllScreens();
  hud.hide();
  state = 'title';
  modal = null;
  titleTime = 0;
  weapons.root.visible = false;
  camera.fov = 58;
  camera.updateProjectionMatrix();
  updateTitleCamera(0);
  if (hud.screens.title) hud.screens.title.classList.remove('hidden');
}

boot();
