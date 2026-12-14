// First-person weapons: VK-7 assault rifle & M9 heavy pistol.
// Handles viewmodel animation, recoil, ADS, ammo, reloads and shooting cadence.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const expDamp = (cur, target, lambda, dt) => lerp(cur, target, 1 - Math.exp(-lambda * dt));

function uvScale(geo, su, sv) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  return geo;
}

function rbox(w, h, d, r = 0.01, seg = 2, us = 1, vs = 1) {
  const g = new RoundedBoxGeometry(w, h, d, seg, r);
  if (us !== 1 || vs !== 1) uvScale(g, us, vs);
  return g;
}

function cylZ(rTop, rBot, len, seg = 12, us = 1, vs = 1) {
  const g = new THREE.CylinderGeometry(rTop, rBot, len, seg);
  g.rotateX(Math.PI / 2);
  if (us !== 1 || vs !== 1) uvScale(g, us, vs);
  return g;
}

function makeFlashTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.translate(128, 128);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 120);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(255,236,180,0.95)');
  g.addColorStop(0.42, 'rgba(255,160,70,0.55)');
  g.addColorStop(1, 'rgba(255,90,20,0)');
  ctx.fillStyle = g;
  ctx.fillRect(-128, -128, 256, 256);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) {
    ctx.save();
    ctx.rotate((i / 7) * Math.PI * 2 + 0.2);
    const len = i % 2 ? 112 : 86;
    const sg = ctx.createLinearGradient(0, 0, len, 0);
    sg.addColorStop(0, 'rgba(255,240,200,0.95)');
    sg.addColorStop(0.5, 'rgba(255,170,80,0.45)');
    sg.addColorStop(1, 'rgba(255,100,20,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.lineTo(len, 0);
    ctx.lineTo(0, 13);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const WEAPON_DEFS = {
  rifle: {
    id: 'rifle', slot: 1, name: 'VK-7', nameEn: 'VK-7 突击步枪', mode: 'AUTO', modeLabel: '全自动',
    magSize: 30, reserveStart: 150, reserveMax: 270,
    rpm: 720, damage: 24, headMult: 2.0, range: 320,
    falloffStart: 38, falloffEnd: 120, falloffMin: 0.58,
    hipSpread: 1.15 * DEG, adsSpread: 0.22 * DEG, bloomPerShot: 0.2 * DEG, bloomMax: 2.2 * DEG,
    movePenalty: 0.45 * DEG, reloadTime: 2.05,
    recoilV: 0.29 * DEG, recoilH: 0.14 * DEG,
    kickZ: 0.032, kickPitch: 0.017, kickYaw: 0.009, kickRoll: 0.012,
    tracerColor: [2.8, 1.65, 0.65], shake: 0.05,
    shellVel: 2.4,
    hipPos: new THREE.Vector3(0.255, -0.245, -0.5), adsPos: new THREE.Vector3(0.0, -0.175, -0.442),
    hipRot: new THREE.Euler(0.0, 0.055, -0.018), zoom: 0.72,
    muzzle: new THREE.Vector3(0, 0.048, -0.95), sightY: 0.174,
  },
  pistol: {
    id: 'pistol', slot: 2, name: 'M9', nameEn: 'M9 重手枪', mode: 'SEMI', modeLabel: '半自动',
    magSize: 8, reserveStart: 40, reserveMax: 72,
    rpm: 340, damage: 58, headMult: 2.2, range: 240,
    falloffStart: 25, falloffEnd: 85, falloffMin: 0.55,
    hipSpread: 0.85 * DEG, adsSpread: 0.12 * DEG, bloomPerShot: 0.55 * DEG, bloomMax: 2.8 * DEG,
    movePenalty: 0.35 * DEG, reloadTime: 1.5,
    recoilV: 1.15 * DEG, recoilH: 0.35 * DEG,
    kickZ: 0.055, kickPitch: 0.06, kickYaw: 0.02, kickRoll: 0.03,
    tracerColor: [2.9, 1.7, 0.7], shake: 0.11,
    shellVel: 2.0,
    hipPos: new THREE.Vector3(0.215, -0.225, -0.46), adsPos: new THREE.Vector3(0.0, -0.122, -0.4),
    hipRot: new THREE.Euler(0.0, 0.04, -0.015), zoom: 0.8,
    muzzle: new THREE.Vector3(0, 0.075, -0.235), sightY: 0.122,
  },
};

export function createWeapons({ camera, world, effects, audio }) {
  const tex = world.textures;
  const root = new THREE.Group();
  root.name = 'viewmodel-root';
  camera.add(root);

  /* ---------------- Shared materials ---------------- */
  const gunMetal = new THREE.MeshStandardMaterial({
    map: tex.brushed.map, normalMap: tex.brushed.normalMap, normalScale: new THREE.Vector2(0.7, 0.7),
    color: 0x59636d, metalness: 0.9, roughness: 0.4, envMapIntensity: 1.15,
  });
  const gunSteel = new THREE.MeshStandardMaterial({
    map: tex.brushed.map, normalMap: tex.brushed.normalMap, normalScale: new THREE.Vector2(0.6, 0.6),
    color: 0x2c343c, metalness: 0.95, roughness: 0.36, envMapIntensity: 1.2,
  });
  const polymer = new THREE.MeshStandardMaterial({ color: 0x1a1e23, roughness: 0.78, metalness: 0.14 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x121518, roughness: 0.96, metalness: 0.0 });
  const accent = new THREE.MeshStandardMaterial({ color: 0xcf6a2d, roughness: 0.44, metalness: 0.35, emissive: 0x76340e, emissiveIntensity: 0.4 });
  const glowCyan = new THREE.MeshStandardMaterial({ color: 0x061012, emissive: 0x4fe0e6, emissiveIntensity: 2.2, roughness: 0.4 });
  const glowAmber = new THREE.MeshStandardMaterial({ color: 0x100b05, emissive: 0xffa04a, emissiveIntensity: 2.6, roughness: 0.4 });
  const glove = new THREE.MeshStandardMaterial({ color: 0x1c2025, roughness: 0.88, metalness: 0.06 });
  const gloveArmor = new THREE.MeshStandardMaterial({ color: 0x2b323a, roughness: 0.5, metalness: 0.55, envMapIntensity: 0.8 });
  const sleeve = new THREE.MeshStandardMaterial({ color: 0x222a33, roughness: 0.92, metalness: 0.04 });
  const reticleColor = new THREE.Color(0.95, 0.34, 0.2);

  const flashTex = makeFlashTexture();

  const addPart = (group, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    group.add(m);
    return m;
  };

  function limb(group, a, b, rTop, rBot, mat, bandMat) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const geo = new THREE.CylinderGeometry(rTop, rBot, len, 12);
    const m = new THREE.Mesh(geo, mat);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    group.add(m);
    if (bandMat) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(rTop * 1.04, rTop * 1.09, 0.045, 12), bandMat);
      band.position.copy(a).addScaledVector(dir, 0.86);
      band.quaternion.copy(m.quaternion);
      group.add(band);
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(rTop * 1.14, rTop * 1.1, 0.06, 12), gloveArmor);
      cuff.position.copy(a).addScaledVector(dir, 0.2);
      cuff.quaternion.copy(m.quaternion);
      group.add(cuff);
    }
    return m;
  }

  function makeMuzzleFlash(muzzle, size) {
    const g = new THREE.Group();
    g.position.copy(muzzle);
    const mat = new THREE.SpriteMaterial({
      map: flashTex, color: 0xffc07a, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, toneMapped: true, fog: false,
    });
    mat.color.multiplyScalar(2.2);
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(size, size, 1);
    sprite.renderOrder = 20;
    g.add(sprite);
    const mat2 = mat.clone();
    mat2.color.setRGB(1.6, 1.5, 2.2);
    const sprite2 = new THREE.Sprite(mat2);
    sprite2.scale.set(size * 0.45, size * 0.45, 1);
    sprite2.renderOrder = 21;
    g.add(sprite2);
    g.visible = false;
    return { group: g, sprite, sprite2, mat, mat2, size };
  }

  /* ---------------- VK-7 Rifle ---------------- */
  function buildRifle() {
    const g = new THREE.Group();
    // receivers
    addPart(g, rbox(0.096, 0.105, 0.34, 0.013, 3, 2, 2), gunMetal, 0, 0.04, -0.08);
    addPart(g, rbox(0.084, 0.066, 0.24, 0.011, 2, 2, 2), gunSteel, 0, -0.026, -0.055);
    addPart(g, new THREE.BoxGeometry(0.02, 0.035, 0.22), gunMetal, -0.050, 0.055, -0.1);
    addPart(g, new THREE.BoxGeometry(0.004, 0.012, 0.06), grayAccentLine(), -0.061, 0.04, -0.14);
    // top rail
    addPart(g, new THREE.BoxGeometry(0.05, 0.014, 0.54), gunSteel, 0, 0.103, -0.16);
    for (let i = 0; i < 11; i++) {
      addPart(g, new THREE.BoxGeometry(0.054, 0.009, 0.018), gunSteel, 0, 0.113, -0.37 + i * 0.042);
    }
    // handguard
    addPart(g, rbox(0.082, 0.088, 0.34, 0.015, 2, 2, 2), gunMetal, 0, 0.036, -0.44);
    for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) {
      addPart(g, new THREE.BoxGeometry(0.004, 0.032, 0.055), gunSteel, sx * 0.042, 0.044, -0.33 - i * 0.075);
    }
    addPart(g, new THREE.BoxGeometry(0.066, 0.01, 0.2), polymer, 0, -0.014, -0.435);
    addPart(g, new THREE.BoxGeometry(0.086, 0.011, 0.045), accent, 0, 0.032, -0.565);
    // barrel & muzzle device
    addPart(g, cylZ(0.013, 0.013, 0.36, 14, 2, 2), gunSteel, 0, 0.048, -0.76);
    addPart(g, cylZ(0.024, 0.024, 0.11, 14), gunMetal, 0, 0.048, -0.655);
    addPart(g, cylZ(0.03, 0.03, 0.09, 14), gunMetal, 0, 0.048, -0.885);
    for (const dz of [-0.855, -0.885, -0.915]) {
      addPart(g, new THREE.TorusGeometry(0.031, 0.005, 6, 16), gunSteel, 0, 0.048, dz);
    }
    // stock
    addPart(g, cylZ(0.019, 0.019, 0.18, 12), gunSteel, 0, 0.035, 0.16);
    addPart(g, rbox(0.058, 0.105, 0.15, 0.016, 2, 1.5, 1.5), polymer, 0, 0.015, 0.25);
    addPart(g, new THREE.BoxGeometry(0.064, 0.115, 0.022), rubber, 0, 0.008, 0.335);
    addPart(g, new THREE.BoxGeometry(0.062, 0.014, 0.1), accent, 0, 0.062, 0.26);
    // grip
    addPart(g, rbox(0.046, 0.15, 0.062, 0.013, 2), polymer, 0, -0.135, 0.07, -0.28);
    addPart(g, new THREE.BoxGeometry(0.05, 0.085, 0.012), rubber, 0, -0.125, 0.041, -0.28);
    for (let i = 0; i < 4; i++) addPart(g, new THREE.BoxGeometry(0.047, 0.006, 0.014), rubber, 0, -0.085 - i * 0.03, 0.104 + i * 0.009, -0.28);
    // trigger guard & trigger
    addPart(g, new THREE.BoxGeometry(0.012, 0.007, 0.08), gunSteel, 0, -0.105, 0.01);
    addPart(g, new THREE.BoxGeometry(0.008, 0.045, 0.008), gunSteel, 0, -0.083, 0.043);
    addPart(g, rbox(0.01, 0.03, 0.012, 0.004, 2), gunSteel, 0, -0.08, 0.004, 0.25);
    // magazine (animated group)
    const mag = new THREE.Group();
    mag.position.set(0, -0.072, -0.06);
    g.add(mag);
    addPart(mag, rbox(0.056, 0.185, 0.092, 0.011, 2, 1.5, 1.5), polymer, 0, -0.085, 0.005, 0.12);
    addPart(mag, new THREE.BoxGeometry(0.06, 0.014, 0.1), accent, 0, -0.178, 0.017, 0.12);
    addPart(mag, new THREE.BoxGeometry(0.058, 0.028, 0.094), gunSteel, 0, -0.028, 0, 0.12);
    for (let i = 0; i < 3; i++) addPart(mag, new THREE.BoxGeometry(0.058, 0.006, 0.07), gunSteel, 0, -0.085 - i * 0.03, 0.02 + i * 0.004, 0.12);
    // ejection port & bolt
    addPart(g, new THREE.BoxGeometry(0.006, 0.032, 0.075), gunSteel, 0.0505, 0.07, -0.05);
    const bolt = addPart(g, new THREE.BoxGeometry(0.008, 0.022, 0.062), gunSteel, 0.053, 0.072, -0.052);
    addPart(g, new THREE.BoxGeometry(0.04, 0.014, 0.022), gunSteel, -0.012, 0.094, 0.06);
    // holographic sight
    addPart(g, rbox(0.064, 0.024, 0.12, 0.006, 2), gunSteel, 0, 0.123, -0.045);
    addPart(g, new THREE.BoxGeometry(0.009, 0.082, 0.052), gunSteel, -0.032, 0.175, -0.05);
    addPart(g, new THREE.BoxGeometry(0.009, 0.082, 0.052), gunSteel, 0.032, 0.175, -0.05);
    addPart(g, new THREE.BoxGeometry(0.073, 0.009, 0.052), gunSteel, 0, 0.22, -0.05);
    addPart(g, new THREE.BoxGeometry(0.06, 0.007, 0.03), gunSteel, 0, 0.134, -0.086);
    addPart(g, new THREE.BoxGeometry(0.008, 0.028, 0.014), gunSteel, -0.032, 0.14, -0.023);
    addPart(g, new THREE.BoxGeometry(0.008, 0.028, 0.014), gunSteel, 0.032, 0.14, -0.023);
    const retMat = new THREE.MeshBasicMaterial({
      map: tex.reticleHolo, transparent: true, opacity: 0.95, blending: THREE.NormalBlending,
      depthTest: false, depthWrite: false, side: THREE.DoubleSide, toneMapped: true, fog: false,
    });
    retMat.color.copy(reticleColor);
    const reticle = new THREE.Mesh(new THREE.PlaneGeometry(0.034, 0.034), retMat);
    reticle.position.set(0, 0.175, -0.058);
    reticle.renderOrder = 18;
    g.add(reticle);
    // lens glass hint
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.056, 0.072), new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.12, 0.35, 0.38), transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, fog: false,
    }));
    glass.position.set(0, 0.176, -0.066);
    glass.renderOrder = 17;
    g.add(glass);
    // side status display (dynamic canvas)
    const sc = document.createElement('canvas');
    sc.width = 160; sc.height = 52;
    const sctx = sc.getContext('2d');
    const sTex = new THREE.CanvasTexture(sc);
    sTex.colorSpace = THREE.SRGBColorSpace;
    sTex.anisotropy = 4;
    const displayMat = new THREE.MeshBasicMaterial({ map: sTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: true });
    displayMat.color.setRGB(1.35, 1.35, 1.35);
    const display = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.029), displayMat);
    display.position.set(-0.0495, 0.062, -0.02);
    display.rotation.y = -Math.PI / 2;
    display.renderOrder = 3;
    g.add(display);
    // weapon light & accent strips
    addPart(g, cylZ(0.017, 0.017, 0.1, 12), gunSteel, -0.052, 0.014, -0.46);
    addPart(g, new THREE.CircleGeometry(0.013, 12), glowCyan, -0.052, 0.014, -0.512, 0, Math.PI, 0);
    addPart(g, new THREE.BoxGeometry(0.004, 0.012, 0.15), accent, -0.042, 0.073, -0.34);
    addPart(g, new THREE.BoxGeometry(0.004, 0.012, 0.15), accent, 0.042, 0.073, -0.34);
    addPart(g, new THREE.BoxGeometry(0.03, 0.006, 0.02), glowCyan, 0.0, 0.135, -0.14);
    // front backup sight
    addPart(g, new THREE.BoxGeometry(0.01, 0.02, 0.02), gunSteel, 0, 0.112, -0.4);

    // ---- Hands ----
    // right hand on grip
    addPart(g, rbox(0.066, 0.095, 0.078, 0.024, 2), glove, 0.004, -0.125, 0.077, -0.1);
    addPart(g, rbox(0.05, 0.045, 0.05, 0.018, 2), gloveArmor, 0.028, -0.11, 0.085, -0.1, 0, 0.25);
    addPart(g, rbox(0.028, 0.03, 0.076, 0.011, 2), glove, -0.03, -0.103, 0.04, 0.1, 0, 0.08);
    addPart(g, rbox(0.028, 0.03, 0.076, 0.011, 2), glove, -0.032, -0.133, 0.037, 0.1, -0.03, 0.04);
    addPart(g, rbox(0.028, 0.03, 0.07, 0.011, 2), glove, -0.031, -0.163, 0.033, 0.1, -0.06, 0.0);
    for (const yy of [-0.103, -0.133, -0.163]) {
      addPart(g, rbox(0.012, 0.022, 0.05, 0.006, 2), gloveArmor, -0.046, yy - 0.004, 0.037);
    }
    addPart(g, rbox(0.026, 0.042, 0.03, 0.011, 2), glove, 0.04, -0.09, 0.062, 0.15, 0.2, 0.35);
    limb(g, new THREE.Vector3(0.14, -0.37, 0.29), new THREE.Vector3(0.015, -0.155, 0.12), 0.036, 0.05, sleeve, accent);
    // left hand under handguard
    addPart(g, rbox(0.072, 0.05, 0.11, 0.016, 2), glove, -0.002, -0.034, -0.43);
    addPart(g, rbox(0.02, 0.062, 0.112, 0.009, 2), glove, -0.044, -0.003, -0.43, 0, 0, 0.25);
    addPart(g, rbox(0.02, 0.046, 0.07, 0.009, 2), glove, 0.044, -0.006, -0.405, 0, 0, -0.25);
    addPart(g, rbox(0.06, 0.018, 0.065, 0.008, 2), gloveArmor, 0.0, -0.06, -0.43);
    for (let i = 0; i < 3; i++) {
      addPart(g, rbox(0.012, 0.03, 0.05, 0.006, 2), gloveArmor, -0.054, 0.025, -0.47 + i * 0.04, 0, 0, 0.25);
    }
    limb(g, new THREE.Vector3(-0.17, -0.36, 0.2), new THREE.Vector3(-0.025, -0.072, -0.37), 0.036, 0.05, sleeve, accent);
    const flash = makeMuzzleFlash(new THREE.Vector3(0, 0.048, -0.94), 0.36);
    g.add(flash.group);
    return { group: g, mag, magBase: mag.position.clone(), bolt, boltBaseZ: bolt.position.z, muzzle: new THREE.Vector3(0, 0.048, -0.94), flash, sc, sctx, sTex, reticle, retMat };
  }

  function grayAccentLine() {
    return gunSteel;
  }

  /* ---------------- M9 Pistol ---------------- */
  function buildPistol() {
    const g = new THREE.Group();
    // slide
    addPart(g, rbox(0.04, 0.052, 0.2, 0.009, 2, 2, 2), gunMetal, 0, 0.07, -0.06);
    for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) {
      addPart(g, new THREE.BoxGeometry(0.002, 0.038, 0.008), gunSteel, sx * 0.0205, 0.072, 0.015 + i * 0.015);
    }
    addPart(g, new THREE.BoxGeometry(0.042, 0.012, 0.05), accent, 0, 0.099, -0.145);
    addPart(g, new THREE.BoxGeometry(0.01, 0.012, 0.2), gunSteel, 0, 0.045, -0.06);
    // barrel & recoil spring housing
    addPart(g, cylZ(0.01, 0.01, 0.06, 12), gunSteel, 0, 0.075, -0.195);
    addPart(g, new THREE.BoxGeometry(0.026, 0.016, 0.055), gunSteel, 0, 0.05, -0.2);
    // frame
    addPart(g, rbox(0.036, 0.036, 0.16, 0.008, 2), polymer, 0, 0.032, -0.045);
    // underbarrel light
    addPart(g, new THREE.BoxGeometry(0.026, 0.018, 0.06), gunSteel, 0, 0.013, -0.165);
    addPart(g, cylZ(0.014, 0.014, 0.055, 12), gunSteel, 0, 0.012, -0.2);
    addPart(g, new THREE.CircleGeometry(0.011, 12), glowAmber, 0, 0.012, -0.229, 0, Math.PI, 0);
    // trigger guard
    addPart(g, new THREE.BoxGeometry(0.01, 0.007, 0.07), gunSteel, 0, -0.03, 0.018);
    addPart(g, new THREE.BoxGeometry(0.007, 0.048, 0.007), gunSteel, 0, -0.006, 0.05);
    addPart(g, rbox(0.01, 0.03, 0.012, 0.004, 2), gunSteel, 0, -0.008, 0.014, 0.22);
    // grip
    addPart(g, rbox(0.038, 0.135, 0.056, 0.014, 2), polymer, 0, -0.065, 0.055, -0.2);
    addPart(g, rbox(0.04, 0.1, 0.012, 0.006, 2), rubber, 0, -0.07, 0.086, -0.2);
    addPart(g, rbox(0.04, 0.1, 0.012, 0.006, 2), rubber, 0, -0.07, 0.024, -0.2);
    addPart(g, new THREE.BoxGeometry(0.004, 0.024, 0.03), accent, -0.021, -0.07, 0.055, -0.2);
    for (let i = 0; i < 4; i++) addPart(g, new THREE.BoxGeometry(0.041, 0.005, 0.013), rubber, 0, -0.03 - i * 0.03, 0.086 + i * 0.006, -0.2);
    // hammer & rear controls
    addPart(g, rbox(0.012, 0.032, 0.022, 0.004, 2), gunSteel, 0, 0.078, 0.065, 0.35);
    addPart(g, new THREE.BoxGeometry(0.03, 0.008, 0.018), gunSteel, 0, 0.048, 0.035);
    // magazine base (animated)
    const mag = new THREE.Group();
    mag.position.set(0, -0.122, 0.08);
    g.add(mag);
    addPart(mag, new THREE.BoxGeometry(0.042, 0.022, 0.06), gunSteel, 0, 0, 0, -0.2);
    addPart(mag, new THREE.BoxGeometry(0.046, 0.009, 0.066), accent, 0, -0.015, 0.004, -0.2);
    // micro reflex sight
    addPart(g, rbox(0.04, 0.015, 0.075, 0.005, 2), gunSteel, 0, 0.103, -0.042);
    addPart(g, new THREE.BoxGeometry(0.006, 0.032, 0.032), gunSteel, -0.017, 0.124, -0.056);
    addPart(g, new THREE.BoxGeometry(0.006, 0.032, 0.032), gunSteel, 0.017, 0.124, -0.056);
    addPart(g, new THREE.BoxGeometry(0.04, 0.006, 0.032), gunSteel, 0, 0.142, -0.056);
    addPart(g, new THREE.BoxGeometry(0.036, 0.005, 0.02), gunSteel, 0, 0.108, 0.0);
    addPart(g, new THREE.BoxGeometry(0.006, 0.012, 0.01), glowCyan, 0.014, 0.099, 0.03);
    addPart(g, new THREE.BoxGeometry(0.006, 0.012, 0.01), glowCyan, 0.014, 0.099, 0.048);
    const retMat = new THREE.MeshBasicMaterial({
      map: tex.reticlePistol, transparent: true, opacity: 0.95, blending: THREE.NormalBlending,
      depthTest: false, depthWrite: false, side: THREE.DoubleSide, toneMapped: true, fog: false,
    });
    retMat.color.copy(reticleColor);
    const reticle = new THREE.Mesh(new THREE.PlaneGeometry(0.027, 0.027), retMat);
    reticle.position.set(0, 0.124, -0.062);
    reticle.renderOrder = 18;
    g.add(reticle);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.036, 0.042), new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.12, 0.35, 0.38), transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, fog: false,
    }));
    glass.position.set(0, 0.124, -0.068);
    glass.renderOrder = 17;
    g.add(glass);

    // ---- Hands ----
    // right hand around grip
    addPart(g, rbox(0.07, 0.09, 0.075, 0.024, 2), glove, 0.003, -0.072, 0.088, -0.18);
    addPart(g, rbox(0.052, 0.042, 0.05, 0.016, 2), gloveArmor, 0.028, -0.058, 0.092, -0.18, 0, 0.25);
    addPart(g, rbox(0.068, 0.027, 0.03, 0.011, 2), glove, -0.002, -0.045, 0.006, 0.05);
    addPart(g, rbox(0.068, 0.027, 0.03, 0.011, 2), glove, -0.002, -0.075, 0.004, 0.05);
    addPart(g, rbox(0.066, 0.027, 0.03, 0.011, 2), glove, -0.002, -0.105, 0.002, 0.05);
    for (const yy of [-0.045, -0.075, -0.105]) {
      addPart(g, rbox(0.022, 0.02, 0.03, 0.007, 2), gloveArmor, -0.036, yy - 0.004, 0.004);
    }
    addPart(g, rbox(0.025, 0.036, 0.026, 0.01, 2), glove, 0.038, -0.062, 0.06, 0.15, 0.2, 0.35);
    limb(g, new THREE.Vector3(0.14, -0.34, 0.24), new THREE.Vector3(0.018, -0.105, 0.115), 0.034, 0.046, sleeve, accent);
    // left hand wrapping from the left
    addPart(g, rbox(0.062, 0.082, 0.072, 0.022, 2), glove, -0.036, -0.072, 0.07, -0.2, 0.1, 0.15);
    addPart(g, rbox(0.028, 0.062, 0.028, 0.01, 2), glove, -0.022, -0.042, 0.0, 0.0, 0, 0.2);
    addPart(g, rbox(0.028, 0.06, 0.028, 0.01, 2), glove, -0.026, -0.076, -0.002, 0.0, 0, 0.2);
    addPart(g, rbox(0.04, 0.022, 0.06, 0.01, 2), gloveArmor, -0.052, -0.07, 0.072, -0.2, 0.1, 0.15);
    limb(g, new THREE.Vector3(-0.16, -0.34, 0.17), new THREE.Vector3(-0.04, -0.105, 0.075), 0.034, 0.046, sleeve, accent);

    const flash = makeMuzzleFlash(new THREE.Vector3(0, 0.075, -0.235), 0.22);
    g.add(flash.group);
    return { group: g, mag, magBase: mag.position.clone(), bolt: null, boltBaseZ: 0, muzzle: new THREE.Vector3(0, 0.075, -0.235), flash, reticle, retMat };
  }

  const rifle = buildRifle();
  const pistol = buildPistol();
  rifle.group.visible = true;
  pistol.group.visible = false;
  root.add(rifle.group);
  root.add(pistol.group);

  // viewmodel fill light
  const fill = new THREE.PointLight(0xa9c2ff, 1.15, 2.8, 2);
  fill.position.set(-0.32, 0.3, 0.1);
  camera.add(fill);

  /* ---------------- State ---------------- */
  const state = {
    current: 'rifle',
    mode: 'ready',
    ads: 0,
    reloadT: 0,
    switchT: 0,
    switchOut: 0.2,
    switchIn: 0.23,
    switchTo: null,
    switchSwapped: false,
    fireTimer: 0,
    bloom: 0,
    spread: 0,
    kickZ: 0,
    kickPitch: 0,
    kickYaw: 0,
    kickRoll: 0,
    boltBack: 0,
    bobPhase: 0,
    bobAmount: 0,
    swayX: 0,
    swayY: 0,
    sprint: 0,
    flashT: 0,
    adsLock: 0,
    emptyHandled: false,
    ammo: {
      rifle: { mag: WEAPON_DEFS.rifle.magSize, reserve: WEAPON_DEFS.rifle.reserveStart },
      pistol: { mag: WEAPON_DEFS.pistol.magSize, reserve: WEAPON_DEFS.pistol.reserveStart },
    },
  };

  function currentDef() { return WEAPON_DEFS[state.current]; }
  function currentModel() { return state.current === 'rifle' ? rifle : pistol; }
  function currentAmmo() { return state.ammo[state.current]; }

  /* ---------------- Dynamic ammo display ---------------- */
  function updateDisplay() {
    const a = state.ammo.rifle;
    const ctx = rifle.sctx;
    ctx.clearRect(0, 0, rifle.sc.width, rifle.sc.height);
    ctx.save();
    ctx.font = '900 30px Orbitron, sans-serif';
    ctx.textBaseline = 'alphabetic';
    ctx.shadowColor = '#5ff2f6';
    ctx.shadowBlur = 8;
    ctx.fillStyle = a.mag <= 5 ? '#ff8a4a' : '#9bfbff';
    ctx.fillText(String(a.mag).padStart(2, '0'), 6, 36);
    ctx.shadowBlur = 4;
    ctx.font = '500 17px "Share Tech Mono", monospace';
    ctx.fillStyle = '#6fe6ea';
    ctx.fillText('|' + String(a.reserve).padStart(3, '0'), 68, 35);
    ctx.font = '600 10px Rajdhani, sans-serif';
    ctx.fillStyle = '#ffb066';
    ctx.fillText('VK-7 // AUTO', 6, 49);
    ctx.restore();
    rifle.sTex.needsUpdate = true;
  }
  updateDisplay();

  function hudState() {
    const d = currentDef();
    const a = currentAmmo();
    return {
      id: state.current, def: d, mag: a.mag, reserve: a.reserve,
      mode: state.mode, reloading: state.mode === 'reloading', switching: state.mode === 'switching',
      ads: state.ads, aiming: state.ads > 0.55, spread: state.spread, bloom: state.bloom,
      reloadProgress: state.mode === 'reloading' ? state.reloadT / d.reloadTime : 0,
      ammoAll: state.ammo,
    };
  }

  function reset() {
    state.current = 'rifle';
    state.mode = 'ready';
    state.ads = 0;
    state.reloadT = 0;
    state.switchT = 0;
    state.switchTo = null;
    state.switchSwapped = false;
    state.fireTimer = 0;
    state.bloom = 0;
    state.spread = 0;
    state.kickZ = 0; state.kickPitch = 0; state.kickYaw = 0; state.kickRoll = 0;
    state.boltBack = 0;
    state.bobPhase = 0; state.bobAmount = 0;
    state.swayX = 0; state.swayY = 0;
    state.sprint = 0; state.flashT = 0; state.adsLock = 0; state.emptyHandled = false;
    state.ammo.rifle.mag = WEAPON_DEFS.rifle.magSize;
    state.ammo.rifle.reserve = WEAPON_DEFS.rifle.reserveStart;
    state.ammo.pistol.mag = WEAPON_DEFS.pistol.magSize;
    state.ammo.pistol.reserve = WEAPON_DEFS.pistol.reserveStart;
    rifle.group.visible = true;
    pistol.group.visible = false;
    rifle.flash.group.visible = false;
    pistol.flash.group.visible = false;
    rifle.mag.position.copy(rifle.magBase);
    pistol.mag.position.copy(pistol.magBase);
    updateDisplay();
    ctx.onAmmo?.(hudState());
  }

  /* ---------------- Shooting ---------------- */
  function startReload() {
    if (state.mode !== 'ready') return;
    const d = currentDef();
    const a = currentAmmo();
    if (a.mag >= d.magSize || a.reserve <= 0) return;
    state.mode = 'reloading';
    state.reloadT = 0;
    audio?.reload?.(state.current);
  }

  function cancelReload() {
    if (state.mode === 'reloading') state.mode = 'ready';
  }

  function startSwitch(to) {
    if (to === state.current || !WEAPON_DEFS[to]) return;
    if (state.mode === 'switching') return;
    state.mode = 'switching';
    state.switchT = 0;
    state.switchTo = to;
    state.switchSwapped = false;
    state.ads = Math.min(state.ads, 0.15);
    audio?.weaponSwitch?.();
  }

  function fireBullet() {
    const d = currentDef();
    const a = currentAmmo();
    camera.updateMatrixWorld(true);
    const m = currentModel();
    const origin = new THREE.Vector3();
    camera.getWorldPosition(origin);
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.getWorldQuaternion(new THREE.Quaternion()));
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    const spread = computeSpread();
    const r = spread * Math.sqrt(Math.random());
    const ang = Math.random() * Math.PI * 2;
    const dir = fwd.clone().addScaledVector(right, Math.cos(ang) * r).addScaledVector(up, Math.sin(ang) * r).normalize();
    const muzzle = m.muzzle.clone();
    m.group.localToWorld(muzzle);
    a.mag--;
    state.fireTimer = 60 / d.rpm;
    state.bloom = Math.min(d.bloomMax, state.bloom + d.bloomPerShot);
    state.boltBack = 1;
    state.flashT = 0.055;
    // visual flash
    const fl = m.flash;
    fl.group.visible = true;
    const fs = fl.size * (0.85 + Math.random() * 0.4);
    fl.sprite.scale.set(fs, fs, 1);
    fl.sprite.material.rotation = Math.random() * Math.PI * 2;
    fl.sprite2.scale.set(fs * 0.45, fs * 0.45, 1);
    effects?.flash?.(muzzle, 0xffb066, state.ads > 0.5 ? 36 : 55, 0.055, 11);
    // viewmodel kick
    const adsK = 1 - state.ads * 0.35;
    state.kickZ += d.kickZ * adsK;
    state.kickPitch += d.kickPitch * adsK;
    state.kickYaw += (Math.random() - 0.5) * 2 * d.kickYaw * adsK;
    state.kickRoll += (Math.random() - 0.5) * 2 * d.kickRoll * adsK;
    // camera recoil
    const adsRecoil = state.ads > 0.5 ? 0.72 : 1.0;
    ctx.onRecoil?.(
      d.recoilV * adsRecoil * (0.85 + Math.random() * 0.3),
      d.recoilH * adsRecoil * (Math.random() * 2 - 1) * (0.7 + Math.random() * 0.6)
    );
    ctx.onShake?.(d.shake * (state.ads > 0.5 ? 0.6 : 1));
    // bullet resolution callback into main
    ctx.fireBullet?.({
      weaponId: d.id, def: d, origin, direction: dir, muzzle, spread,
      damage: d.damage, headMult: d.headMult, range: d.range,
      falloffStart: d.falloffStart, falloffEnd: d.falloffEnd, falloffMin: d.falloffMin,
    });
    // shell casing
    const ejLocal = new THREE.Vector3(0.06, 0.075, -0.03);
    m.group.localToWorld(ejLocal);
    const camRight = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    const camBack = new THREE.Vector3(0, 0, 1).applyQuaternion(camera.quaternion);
    const vel = camRight.multiplyScalar(1.4 + Math.random() * 0.9)
      .addScaledVector(camUp, 1.1 + Math.random() * 0.8)
      .addScaledVector(camBack, 0.35 + Math.random() * 0.4)
      .multiplyScalar(d.shellVel / 2.4);
    effects?.shell?.(ejLocal, vel, { radius: d.id === 'rifle' ? 0.0105 : 0.009, length: d.id === 'rifle' ? 0.06 : 0.045 });
    // audio
    audio?.shoot?.(state.current, state.ads > 0.5);
    if (a.mag <= 0 && a.reserve > 0) {
      // auto reload after the last shot with a tiny beat
      setTimeout(() => {
        if (state.mode === 'ready' && state.ammo[state.current].mag === 0) startReload();
      }, 120);
    }
    updateDisplay();
    ctx.onAmmo?.(hudState());
  }

  const ctx = {
    fireBullet: null,
    onRecoil: null,
    onShake: null,
    onAmmo: null,
  };

  function computeSpread() {
    const d = currentDef();
    const a = currentAmmo();
    const ads = state.ads;
    let s = lerp(d.hipSpread, d.adsSpread, ads) + state.bloom * (1 - 0.55 * ads);
    s += (ctx.movePenalty ?? 0) * (1 - ads * 0.8);
    if (!ctx.grounded) s += 1.4 * DEG;
    if (a.mag === 0) s += 0.5 * DEG;
    return s;
  }

  function tryFire(input) {
    if (state.mode !== 'ready') return;
    const d = currentDef();
    const a = currentAmmo();
    if (state.fireTimer > 0) return;
    if (a.mag <= 0) {
      if (input.firePressed) {
        audio?.emptyMag?.();
      }
      if (a.reserve > 0 && state.fireTimer <= 0) {
        startReload();
      }
      return;
    }
    fireBullet();
  }

  /* ---------------- Per-frame update ---------------- */
  function update(dt, input) {
    ctx.movePenalty = (input.moveAmount || 0) * currentDef().movePenalty;
    ctx.grounded = input.grounded !== false;
    const d = currentDef();
    const a = currentAmmo();

    // timers
    state.fireTimer = Math.max(0, state.fireTimer - dt);
    state.flashT -= dt;
    if (state.flashT <= 0) currentModel().flash.group.visible = false;
    state.boltBack = Math.max(0, state.boltBack - dt * 18);

    // spread bloom recovery
    state.bloom *= Math.exp(-dt * (state.ads > 0.5 ? 6.5 : 4.5));
    state.bloom = Math.max(0, state.bloom - dt * 0.08 * DEG);

    // reload
    if (state.mode === 'reloading') {
      state.reloadT += dt;
      if (state.reloadT >= d.reloadTime) {
        const need = d.magSize - a.mag;
        const take = Math.min(need, a.reserve);
        a.mag += take;
        a.reserve -= take;
        state.mode = 'ready';
        state.reloadT = 0;
        updateDisplay();
        audio?.reloadEnd?.(state.current);
        ctx.onAmmo?.(hudState());
      }
    }

    // switching
    if (state.mode === 'switching') {
      state.switchT += dt;
      if (!state.switchSwapped && state.switchT >= state.switchOut) {
        state.switchSwapped = true;
        const oldM = currentModel();
        oldM.group.visible = false;
        state.current = state.switchTo;
        const newM = currentModel();
        newM.group.visible = true;
        state.switchTo = null;
        updateDisplay();
        audio?.equip?.(state.current);
        ctx.onAmmo?.(hudState());
      }
      if (state.switchT >= state.switchOut + state.switchIn) {
        state.mode = 'ready';
        state.switchT = 0;
        state.switchTo = null;
      }
    }

    // switching / reload input
    if (input.switchTo && input.switchTo !== state.current) {
      if (state.mode === 'reloading') cancelReload();
      if (state.mode === 'ready') startSwitch(input.switchTo);
    } else if (input.toggleWeapon && state.mode !== 'switching') {
      if (state.mode === 'reloading') cancelReload();
      if (state.mode === 'ready') startSwitch(state.current === 'rifle' ? 'pistol' : 'rifle');
    }
    if (input.reloadPressed && state.mode === 'ready') {
      startReload();
    }

    // firing
    const dNow = currentDef();
    const aNow = currentAmmo();
    if (state.mode === 'ready') {
      if (dNow.mode === 'AUTO') {
        if (input.fireHeld) tryFire(input);
      } else if (input.firePressed) {
        tryFire(input);
      }
    }

    // ADS blend
    const wantAds = input.adsHeld && state.mode === 'ready' && !input.sprinting;
    state.ads = expDamp(state.ads, wantAds ? 1 : 0, wantAds ? 11 : 13, dt);
    if (state.ads < 0.001) state.ads = 0;

    // spread for crosshair
    state.spread = computeSpread();

    // sprint blend
    const wantSprint = input.sprinting && (input.moveAmount || 0) > 0.4 && state.ads < 0.2 && state.mode === 'ready' ? 1 : 0;
    state.sprint = expDamp(state.sprint, wantSprint, 10, dt);

    // bob & sway
    const speed = input.moveAmount || 0;
    const bobScale = (input.grounded !== false ? 1 : 0.2) * (1 - state.ads * 0.82);
    if (speed > 0.05) {
      state.bobPhase += dt * (5.2 + 6.4 * speed) * (input.sprinting ? 0.82 : 1);
    }
    state.bobAmount = expDamp(state.bobAmount, speed, 8, dt);
    const lookDX = input.lookDX || 0;
    const lookDY = input.lookDY || 0;
    const swayScale = 1 - state.ads * 0.75;
    const targetSwayX = clamp(lookDX * 0.65, -0.035, 0.035) * swayScale;
    const targetSwayY = clamp(lookDY * 0.65, -0.03, 0.03) * swayScale;
    state.swayX = expDamp(state.swayX, targetSwayX, 9, dt);
    state.swayY = expDamp(state.swayY, targetSwayY, 9, dt);

    // kick decay
    const kd = Math.exp(-dt * 12.5);
    state.kickZ *= kd;
    state.kickPitch *= kd;
    state.kickYaw *= kd;
    state.kickRoll *= kd;

    // viewmodel transform
    const m = currentModel();
    const adsE = smooth(state.ads);
    const basePos = d.hipPos.clone().lerp(d.adsPos, adsE);
    const pos = basePos;
    const rot = new THREE.Euler(
      lerp(d.hipRot.x, 0, adsE),
      lerp(d.hipRot.y, 0, adsE),
      lerp(d.hipRot.z, 0, adsE),
    );

    // sway
    pos.x -= state.swayX * 0.5;
    pos.y += state.swayY * 0.35;
    rot.y += state.swayX * 1.1;
    rot.x += state.swayY * 1.3;

    // idle breathing
    const t = performance.now() * 0.001;
    const breathe = (1 - state.ads * 0.7);
    pos.y += Math.sin(t * 1.25) * 0.0015 * breathe;
    pos.x += Math.sin(t * 0.8 + 1.2) * 0.001 * breathe;
    rot.z += Math.sin(t * 0.9) * 0.002 * breathe;

    // movement bob
    const bobAmp = (0.0045 + 0.0075 * state.bobAmount) * bobScale;
    const bx = Math.sin(state.bobPhase);
    const by = Math.abs(Math.cos(state.bobPhase));
    pos.x += bx * bobAmp;
    pos.y -= by * bobAmp * 0.85;
    rot.z += bx * bobAmp * 0.65;
    rot.x += Math.cos(state.bobPhase * 2) * bobAmp * 0.25;
    if (input.grounded === false) {
      pos.y += 0.012;
      rot.x += 0.02;
    }

    // sprint pose
    if (state.sprint > 0.001) {
      const s = state.sprint;
      pos.y -= 0.055 * s;
      pos.x -= 0.02 * s;
      pos.z += 0.03 * s;
      rot.x -= 0.19 * s;
      rot.y += 0.34 * s;
      rot.z += 0.1 * s;
    }

    // reload pose & magazine
    let reloadK = 0;
    if (state.mode === 'reloading') {
      const u = clamp(state.reloadT / d.reloadTime, 0, 1);
      reloadK = Math.sin(Math.PI * u);
      pos.y -= 0.085 * reloadK;
      pos.z += 0.045 * reloadK;
      rot.x -= 0.32 * reloadK;
      rot.z += 0.3 * reloadK;
      rot.y += 0.12 * reloadK;
      let magDrop = 0;
      if (u < 0.18) magDrop = 0;
      else if (u < 0.46) magDrop = smooth((u - 0.18) / 0.28);
      else if (u < 0.7) magDrop = 1;
      else if (u < 0.9) magDrop = 1 - smooth((u - 0.7) / 0.2);
      m.mag.position.y = m.magBase.y - magDrop * (d.id === 'rifle' ? 0.17 : 0.07);
      m.mag.position.z = m.magBase.z - magDrop * 0.02;
      m.mag.rotation.x = -magDrop * 0.35;
      if (u < 0.06) {
        audio?.magOut?.(state.current);
      }
    } else {
      m.mag.position.copy(m.magBase);
      m.mag.rotation.x = 0;
    }

    // switching pose
    if (state.mode === 'switching') {
      let lower;
      if (state.switchT < state.switchOut) {
        lower = smooth(state.switchT / state.switchOut);
      } else {
        lower = 1 - smooth((state.switchT - state.switchOut) / state.switchIn);
      }
      pos.y -= 0.36 * lower;
      pos.z += 0.05 * lower;
      rot.x -= 0.6 * lower;
      rot.z += 0.22 * lower;
      rot.y += 0.1 * lower;
    }

    // recoil visual
    pos.z += state.kickZ;
    rot.x += state.kickPitch;
    rot.y += state.kickYaw;
    rot.z += state.kickRoll;

    m.group.position.copy(pos);
    m.group.rotation.copy(rot);

    // bolt / slide
    if (d.id === 'rifle' && m.bolt) {
      m.bolt.position.z = m.boltBaseZ + state.boltBack * 0.035;
    } else if (d.id === 'pistol') {
      // animate whole slide-ish via parts not tracked; small kick handled by weapon group
    }

    // holographic reticle is only visible through the optic when aiming
    m.reticle.visible = state.ads > 0.1;
    m.retMat.opacity = 0.35 + 0.65 * state.ads;
  }

  return {
    defs: WEAPON_DEFS,
    state,
    root,
    models: { rifle, pistol },
    update,
    hudState,
    get currentId() { return state.current; },
    get adsBlend() { return state.ads; },
    get zoomFactor() { return lerp(1, currentDef().zoom, state.ads); },
    get spread() { return state.spread; },
    setContext(c) { Object.assign(ctx, c); },
    addAmmo(rifleAdd = 30, pistolAdd = 8) {
      const a = state.ammo;
      a.rifle.reserve = Math.min(WEAPON_DEFS.rifle.reserveMax, a.rifle.reserve + rifleAdd);
      a.pistol.reserve = Math.min(WEAPON_DEFS.pistol.reserveMax, a.pistol.reserve + pistolAdd);
      updateDisplay();
      ctx.onAmmo?.(hudState());
    },
    startReload,
    cancelReload,
    updateDisplay,
    currentSpread: computeSpread,
    reset,
  };
}

export { WEAPON_DEFS };
