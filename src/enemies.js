// Hostile sentinels of the Iron Veil: grunt troopers, heavy elites and the TITAN boss.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const rand = (a, b) => a + Math.random() * (b - a);

/* ------------------------------------------------------------------ */
// Geometry cache
/* ------------------------------------------------------------------ */
const geoCache = new Map();
function gRBox(w, h, d, r = 0.03, seg = 2) {
  const k = `rb:${w}:${h}:${d}:${r}:${seg}`;
  let g = geoCache.get(k);
  if (!g) { g = new RoundedBoxGeometry(w, h, d, seg, r); geoCache.set(k, g); }
  return g;
}
function gBox(w, h, d) {
  const k = `b:${w}:${h}:${d}`;
  let g = geoCache.get(k);
  if (!g) { g = new THREE.BoxGeometry(w, h, d); geoCache.set(k, g); }
  return g;
}
function gCyl(rt, rb, h, seg = 10) {
  const k = `c:${rt}:${rb}:${h}:${seg}`;
  let g = geoCache.get(k);
  if (!g) { g = new THREE.CylinderGeometry(rt, rb, h, seg); geoCache.set(k, g); }
  return g;
}
function gCylZ(rt, rb, h, seg = 10) {
  const k = `cz:${rt}:${rb}:${h}:${seg}`;
  let g = geoCache.get(k);
  if (!g) { g = new THREE.CylinderGeometry(rt, rb, h, seg); g.rotateX(Math.PI / 2); geoCache.set(k, g); }
  return g;
}
function gSphere(r, w = 12, h = 9) {
  const k = `s:${r}:${w}:${h}`;
  let g = geoCache.get(k);
  if (!g) { g = new THREE.SphereGeometry(r, w, h); geoCache.set(k, g); }
  return g;
}

function part(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = shadow;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

function segment(parent, a, b, w, d, mat, shadow = true) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const m = new THREE.Mesh(gRBox(w, d, len, Math.min(w, d) * 0.35, 2), mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
  m.castShadow = shadow;
  parent.add(m);
  return m;
}

/* ------------------------------------------------------------------ */
// Enemy definitions
/* ------------------------------------------------------------------ */
export const ENEMY_TYPES = {
  grunt: {
    id: 'grunt', name: '守卫步兵', hp: 70, radius: 0.42, height: 2.0, eyeY: 1.88,
    idleSpeed: 0.85, chaseSpeed: 4.0, accel: 2.4, aggro: 36,
    attackMax: 34, prefMin: 5, prefMax: 22, burst: 3, shotDelay: 0.125, cdMin: 1.9, cdMax: 2.9,
    spread: 2.3 * DEG, damage: 6, hitRadius: 0.5, stagger: 0.16,
    armorColor: 0x525a63, bodyColor: 0x272c32, visorColor: 0xff4b30, glowColor: 0xff6a33,
    deathColor: [2.8, 1.05, 0.4], tracerColor: [2.7, 0.85, 0.34],
    hits: [
      { y: 1.88, r: 0.25, part: 'head', shadow: false },
      { y: 1.44, r: 0.35, part: 'body' },
      { y: 0.78, r: 0.33, part: 'legs' },
    ],
  },
  elite: {
    id: 'elite', name: '重装督军', hp: 210, radius: 0.56, height: 2.24, eyeY: 2.1,
    idleSpeed: 0.7, chaseSpeed: 2.9, accel: 1.9, aggro: 40,
    attackMax: 38, prefMin: 6, prefMax: 24, burst: 5, shotDelay: 0.1, cdMin: 2.0, cdMax: 2.7,
    spread: 2.0 * DEG, damage: 9, hitRadius: 0.55, stagger: 0.1,
    armorColor: 0x6e5c48, bodyColor: 0x2d3035, visorColor: 0xffc04a, glowColor: 0xffa53d,
    deathColor: [3.0, 1.4, 0.45], tracerColor: [2.9, 1.0, 0.35],
    hits: [
      { y: 2.1, r: 0.285, part: 'head', shadow: false },
      { y: 1.62, r: 0.42, part: 'body' },
      { y: 0.86, r: 0.38, part: 'legs' },
    ],
  },
  boss: {
    id: 'boss', name: '熔炉 TITAN', hp: 1250, radius: 1.02, height: 3.8, eyeY: 3.4,
    idleSpeed: 0, chaseSpeed: 1.85, accel: 1.2, aggro: 80,
    attackMax: 46, prefMin: 8, prefMax: 20, burst: 6, shotDelay: 0.115, cdMin: 1.9, cdMax: 2.4,
    spread: 2.7 * DEG, damage: 11, hitRadius: 1.3, stagger: 0.02,
    armorColor: 0x4a4641, bodyColor: 0x22262b, visorColor: 0xff3a25, glowColor: 0xff722f,
    deathColor: [3.2, 1.2, 0.35], tracerColor: [3.0, 0.6, 0.25],
    enrageAt: 0.42,
    hits: [
      { y: 3.42, r: 0.38, part: 'head', shadow: false },
      { y: 2.58, r: 0.86, part: 'body' },
      { y: 2.56, z: 0.6, r: 0.37, part: 'core' },
      { y: 1.25, r: 0.62, part: 'legs' },
    ],
  },
};

/* ------------------------------------------------------------------ */
// Collision helpers (circle vs world colliders) & ray blockers
/* ------------------------------------------------------------------ */
export function resolveCircle(x, z, radius, colliders, boundsRadius = 82) {
  let px = x, pz = z;
  for (let iter = 0; iter < 3; iter++) {
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (c.type === 'box') {
        if (c.maxY < 0.4) continue;
        const nx = clamp(px, c.minX, c.maxX);
        const nz = clamp(pz, c.minZ, c.maxZ);
        let dx = px - nx, dz = pz - nz;
        const d2 = dx * dx + dz * dz;
        if (d2 < radius * radius) {
          if (d2 > 1e-6) {
            const d = Math.sqrt(d2);
            px += (dx / d) * (radius - d + 0.001);
            pz += (dz / d) * (radius - d + 0.001);
          } else {
            // center inside the box: push out along the shallowest axis
            const dL = px - c.minX, dR = c.maxX - px, dB = pz - c.minZ, dF = c.maxZ - pz;
            const m = Math.min(dL, dR, dB, dF);
            if (m === dL) px = c.minX - radius - 0.001;
            else if (m === dR) px = c.maxX + radius + 0.001;
            else if (m === dB) pz = c.minZ - radius - 0.001;
            else pz = c.maxZ + radius + 0.001;
          }
        }
      } else if (c.type === 'cyl') {
        if (c.maxY < 0.4) continue;
        const dx = px - c.x, dz = pz - c.z;
        const rr = c.r + radius;
        const d2 = dx * dx + dz * dz;
        if (d2 < rr * rr) {
          const d = Math.sqrt(Math.max(d2, 1e-6));
          px = c.x + (dx / d) * (rr + 0.001);
          pz = c.z + (dz / d) * (rr + 0.001);
        }
      }
    }
  }
  const br = Math.hypot(px, pz);
  if (br > boundsRadius) {
    px = (px / br) * boundsRadius;
    pz = (pz / br) * boundsRadius;
  }
  return [px, pz];
}

export function blockedDistance(origin, dir, maxDist, colliders) {
  let best = maxDist;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (c.type === 'box') {
      let tmin = 0, tmax = maxDist;
      // x
      if (Math.abs(dir.x) < 1e-8) {
        if (origin.x < c.minX || origin.x > c.maxX) continue;
      } else {
        let t1 = (c.minX - origin.x) / dir.x, t2 = (c.maxX - origin.x) / dir.x;
        if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; }
        tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }
      // y
      if (Math.abs(dir.y) < 1e-8) {
        if (origin.y < c.minY || origin.y > c.maxY) continue;
      } else {
        let t1 = (c.minY - origin.y) / dir.y, t2 = (c.maxY - origin.y) / dir.y;
        if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; }
        tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }
      // z
      if (Math.abs(dir.z) < 1e-8) {
        if (origin.z < c.minZ || origin.z > c.maxZ) continue;
      } else {
        let t1 = (c.minZ - origin.z) / dir.z, t2 = (c.maxZ - origin.z) / dir.z;
        if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; }
        tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }
      if (tmin >= 0 && tmin < best) best = tmin;
    } else {
      const ox = origin.x - c.x, oz = origin.z - c.z;
      const a = dir.x * dir.x + dir.z * dir.z;
      if (a < 1e-9) continue;
      const b = 2 * (ox * dir.x + oz * dir.z);
      const cc = ox * ox + oz * oz - c.r * c.r;
      const disc = b * b - 4 * a * cc;
      if (disc < 0) continue;
      const sq = Math.sqrt(disc);
      let t = (-b - sq) / (2 * a);
      if (t < 0) t = (-b + sq) / (2 * a);
      if (t < 0 || t >= best) continue;
      const y = origin.y + dir.y * t;
      if (y < c.minY || y > c.maxY) continue;
      best = t;
    }
  }
  return best;
}

/* ------------------------------------------------------------------ */
// Models
/* ------------------------------------------------------------------ */
function trooperMats(type, textures) {
  const def = ENEMY_TYPES[type];
  const armor = new THREE.MeshStandardMaterial({
    map: textures.panel.map, normalMap: textures.panel.normalMap, normalScale: new THREE.Vector2(0.6, 0.6),
    color: def.armorColor, roughness: 0.42, metalness: 0.78, envMapIntensity: 0.85,
  });
  const body = new THREE.MeshStandardMaterial({
    map: textures.brushed.map, normalMap: textures.brushed.normalMap, normalScale: new THREE.Vector2(0.5, 0.5),
    color: def.bodyColor, roughness: 0.5, metalness: 0.82, envMapIntensity: 0.75,
  });
  const joint = new THREE.MeshStandardMaterial({ color: 0x15191e, roughness: 0.82, metalness: 0.28 });
  const glove = new THREE.MeshStandardMaterial({ color: 0x1e2329, roughness: 0.86, metalness: 0.12 });
  const glow = new THREE.MeshStandardMaterial({ color: 0x100a06, emissive: def.glowColor, emissiveIntensity: 2.6, roughness: 0.4 });
  const visor = new THREE.MeshBasicMaterial({ color: new THREE.Color(def.visorColor) });
  visor.color.multiplyScalar(2.6);
  visor.toneMapped = true;
  return {
    armor, body, joint, glove, glow, visor,
    baseGlow: 2.6,
  };
}

function buildTrooper(type, M) {
  const heavy = type === 'elite';
  const model = new THREE.Group();
  const torso = new THREE.Group();
  torso.position.y = 1.0;
  model.add(torso);

  // pelvis & waist
  part(model, gRBox(0.34, 0.22, 0.24, 0.055), M.body, 0, 0.97, 0);
  part(model, gRBox(heavy ? 0.4 : 0.34, 0.14, 0.28, 0.04), M.armor, 0, 0.9, 0.01);
  part(model, gRBox(0.26, 0.09, 0.2, 0.03), M.joint, 0, 1.07, 0);

  // legs
  const legs = [];
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(sx * 0.145, 0.94, 0);
    model.add(leg);
    part(leg, gRBox(0.17, 0.42, 0.2, 0.05), M.body, 0, -0.21, 0);
    part(leg, gSphere(0.085), M.joint, 0, -0.43, 0.025, 0, 0, 0, false);
    part(leg, gRBox(0.15, 0.4, 0.17, 0.045), M.body, 0, -0.64, 0.01);
    part(leg, gRBox(0.14, 0.16, 0.08, 0.03), M.armor, 0, -0.44, 0.09);
    part(leg, gRBox(heavy ? 0.2 : 0.17, 0.12, 0.3, 0.04), M.joint, 0, -0.88, 0.06);
    part(leg, gRBox(heavy ? 0.19 : 0.16, 0.08, 0.12, 0.025), M.armor, 0, -0.89, 0.19);
    // side thigh plate
    part(leg, gRBox(0.05, 0.26, 0.14, 0.02), M.armor, sx * 0.095, -0.2, 0.02);
    legs.push(leg);
  }

  // torso core
  part(torso, gRBox(0.27, 0.17, 0.21, 0.04), M.joint, 0, 0.06, 0);
  part(torso, gRBox(heavy ? 0.34 : 0.3, 0.2, 0.24, 0.045), M.body, 0, 0.18, 0);
  part(torso, gRBox(heavy ? 0.52 : 0.46, 0.4, 0.31, 0.06), M.body, 0, 0.44, 0.01);
  part(torso, gRBox(heavy ? 0.42 : 0.36, 0.25, 0.11, 0.04), M.armor, 0, 0.48, 0.17);
  part(torso, gRBox(0.2, 0.12, 0.065, 0.025), M.armor, 0, 0.24, 0.13);
  part(torso, gRBox(0.28, 0.08, 0.22, 0.03), M.joint, 0, 0.67, 0);
  if (heavy) {
    part(torso, gRBox(0.34, 0.1, 0.13, 0.03), M.armor, 0, 0.6, 0.185);
    part(torso, gBox(0.2, 0.026, 0.015), M.glow, 0, 0.63, 0.255, 0, 0, 0, false);
    part(torso, gBox(0.06, 0.06, 0.02), M.glow, 0.14, 0.36, 0.168, 0, 0, 0, false);
  }
  // chest lights
  part(torso, gBox(0.035, 0.035, 0.02), M.glow, 0.1, 0.56, 0.224, 0, 0, 0, false);
  part(torso, gBox(0.1, 0.014, 0.012), M.glow, -0.11, 0.36, 0.23, 0, 0, 0, false);
  // backpack
  part(torso, gRBox(heavy ? 0.38 : 0.3, heavy ? 0.4 : 0.34, heavy ? 0.2 : 0.16, 0.045), M.armor, 0, 0.45, -0.2);
  part(torso, gBox(0.026, 0.19, 0.02), M.glow, -0.1, 0.47, heavy ? -0.31 : -0.288, 0, 0, 0, false);
  part(torso, gBox(0.026, 0.19, 0.02), M.glow, 0.1, 0.47, heavy ? -0.31 : -0.288, 0, 0, 0, false);
  if (heavy) {
    for (const sx of [-1, 1]) {
      part(torso, gCyl(0.045, 0.055, 0.34, 8), M.joint, sx * 0.13, 0.72, -0.21);
      part(torso, gBox(0.05, 0.02, 0.05), M.glow, sx * 0.13, 0.9, -0.21, 0, 0, 0, false);
    }
  } else {
    part(torso, gCyl(0.04, 0.045, 0.22, 8), M.joint, 0.09, 0.69, -0.2);
  }

  // shoulders
  for (const sx of [-1, 1]) {
    part(torso, gSphere(heavy ? 0.1 : 0.085), M.joint, sx * 0.3, 0.59, 0, 0, 0, 0, false);
    part(torso, gRBox(heavy ? 0.26 : 0.21, heavy ? 0.2 : 0.17, heavy ? 0.3 : 0.25, 0.06), M.armor, sx * (heavy ? 0.385 : 0.355), heavy ? 0.66 : 0.635, 0);
    if (heavy) {
      part(torso, gRBox(0.27, 0.1, 0.32, 0.045), M.armor, sx * 0.405, 0.76, 0, 0, 0, -sx * 0.12);
      part(torso, gBox(0.015, 0.07, 0.2, 0), M.glow, sx * 0.53, 0.68, 0, 0, 0, 0, false);
    }
  }

  // head
  const head = new THREE.Group();
  head.position.set(0, 0.74, 0.02);
  torso.add(head);
  part(head, gCyl(0.055, 0.065, 0.09, 8), M.joint, 0, 0.01, -0.01, 0, 0, 0, false);
  part(head, gRBox(0.25, 0.24, 0.25, 0.07), M.armor, 0, 0.15, 0);
  part(head, gRBox(0.17, 0.13, 0.055, 0.025), M.body, 0, 0.11, 0.125);
  part(head, gBox(0.185, 0.04, 0.03), M.visor, 0, 0.162, 0.143, 0, 0, 0, false);
  part(head, gRBox(0.21, 0.035, 0.1, 0.015), M.armor, 0, 0.21, 0.1);
  part(head, gRBox(heavy ? 0.1 : 0.08, 0.04, 0.2, 0.02), M.body, 0, 0.28, -0.01);
  if (heavy) {
    part(head, gRBox(0.2, 0.05, 0.08, 0.02), M.armor, 0, 0.02, 0.1, 0.3, 0, 0);
    part(head, gBox(0.02, 0.16, 0.05), M.glow, 0.11, 0.28, -0.04, 0, 0, 0, false);
  } else {
    part(head, gBox(0.012, 0.16, 0.012), M.joint, -0.09, 0.36, -0.05, 0, 0, 0, false);
    part(head, gBox(0.028, 0.028, 0.028), M.glow, -0.09, 0.45, -0.05, 0, 0, 0, false);
  }
  for (const sx of [-1, 1]) {
    part(head, gCyl(0.045, 0.045, 0.04, 10), M.joint, sx * 0.135, 0.15, 0, 0, 0, Math.PI / 2, false);
  }

  // weapon
  const gunRoot = new THREE.Group();
  gunRoot.position.set(0.16, 0.42, 0.28);
  if (heavy) gunRoot.scale.setScalar(1.22);
  torso.add(gunRoot);
  part(gunRoot, gRBox(0.075, 0.125, 0.52, 0.025), M.body, 0, 0, 0.14);
  part(gunRoot, gRBox(0.065, 0.08, 0.24, 0.02), M.armor, 0, 0.015, 0.34);
  part(gunRoot, gCylZ(0.022, 0.022, 0.32, 8), M.joint, 0, 0.025, 0.53);
  part(gunRoot, gCylZ(0.036, 0.036, 0.09, 8), M.joint, 0, 0.025, 0.71);
  part(gunRoot, gRBox(0.058, 0.1, 0.2, 0.025), M.body, 0, -0.025, -0.11);
  part(gunRoot, gRBox(0.05, 0.17, 0.08, 0.02), M.joint, 0, -0.115, 0.1, 0.22, 0, 0);
  part(gunRoot, gRBox(0.036, 0.04, 0.14, 0.012), M.joint, 0, 0.085, 0.17);
  part(gunRoot, gBox(0.01, 0.022, 0.17), M.glow, -0.04, 0.045, 0.32, 0, 0, 0, false);
  part(gunRoot, gBox(0.01, 0.022, 0.1), M.glow, 0.04, 0.045, 0.15, 0, 0, 0, false);
  if (heavy) {
    part(gunRoot, gRBox(0.09, 0.1, 0.26, 0.02), M.armor, 0, 0.0, 0.36);
    part(gunRoot, gCylZ(0.012, 0.012, 0.3, 6), M.glow, 0.035, 0.075, 0.42, 0, 0, 0, false);
    part(gunRoot, gCylZ(0.012, 0.012, 0.3, 6), M.glow, -0.035, 0.075, 0.42, 0, 0, 0, false);
  }
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.025, 0.78);
  gunRoot.add(muzzle);

  // arms
  const handR = new THREE.Vector3(0.17, 0.34, 0.36);
  const handL = new THREE.Vector3(-0.04, 0.33, 0.43);
  const elbowR = new THREE.Vector3(0.4, 0.26, 0.15);
  const elbowL = new THREE.Vector3(-0.33, 0.24, 0.19);
  const armW = heavy ? 0.16 : 0.13;
  segment(torso, new THREE.Vector3(0.31, 0.57, -0.01), elbowR, armW, armW, M.body);
  segment(torso, elbowR, handR, armW * 0.88, armW * 0.88, M.joint);
  segment(torso, new THREE.Vector3(-0.31, 0.57, -0.01), elbowL, armW, armW, M.body);
  segment(torso, elbowL, handL, armW * 0.88, armW * 0.88, M.joint);
  part(torso, gSphere(armW * 0.55), M.armor, elbowR.x, elbowR.y, elbowR.z, 0, 0, 0, false);
  part(torso, gSphere(armW * 0.55), M.armor, elbowL.x, elbowL.y, elbowL.z, 0, 0, 0, false);
  part(torso, gRBox(heavy ? 0.14 : 0.11, 0.11, 0.14, 0.04), M.glove, handR.x, handR.y, handR.z);
  part(torso, gRBox(heavy ? 0.14 : 0.11, 0.11, 0.14, 0.04), M.glove, handL.x, handL.y, handL.z);
  // pauldron glow accent
  part(torso, gBox(0.018, 0.05, 0.12), M.glow, -0.465, 0.64, 0.0, 0, 0, 0, false);

  return { model, torso, legs, head, gunRoot, muzzles: [muzzle], baseMuzzleLocal: muzzle.position.clone() };
}

function buildBoss(M) {
  const model = new THREE.Group();
  const torso = new THREE.Group();
  torso.position.y = 2.0;
  model.add(torso);

  // pelvis / hips
  part(model, gRBox(1.02, 0.42, 0.64, 0.12), M.body, 0, 1.82, 0);
  part(model, gRBox(0.7, 0.26, 0.5, 0.08), M.joint, 0, 1.6, 0);
  part(model, gRBox(0.5, 0.32, 0.14, 0.05), M.armor, 0, 1.8, 0.34);

  // legs
  const legs = [];
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(sx * 0.56, 1.65, 0);
    model.add(leg);
    part(leg, gRBox(0.38, 0.74, 0.45, 0.09), M.body, 0, -0.36, 0);
    part(leg, gSphere(0.21), M.joint, 0, -0.76, 0.03);
    part(leg, gRBox(0.32, 0.68, 0.36, 0.08), M.body, 0, -1.1, 0.03);
    part(leg, gRBox(0.27, 0.3, 0.16, 0.05), M.armor, 0, -0.78, 0.19);
    part(leg, gRBox(0.42, 0.2, 0.72, 0.06), M.joint, 0, -1.52, 0.11);
    part(leg, gRBox(0.38, 0.14, 0.3, 0.04), M.armor, 0, -1.5, 0.38);
    // hydraulic piston
    part(leg, gCyl(0.045, 0.045, 0.5, 8), M.joint, sx * 0.2, -1.12, -0.16, 0.18, 0, 0);
    part(leg, gBox(0.06, 0.02, 0.06), M.glow, sx * 0.23, -0.96, 0.2, 0, 0, 0, false);
    legs.push(leg);
  }

  // waist
  part(torso, gRBox(0.66, 0.34, 0.52, 0.1), M.joint, 0, 0.05, 0);
  part(torso, gBox(0.5, 0.06, 0.5), M.glow, 0, 0.19, 0, 0, 0, 0, false);

  // chest hull
  part(torso, gRBox(1.55, 1.05, 0.95, 0.14), M.body, 0, 0.58, 0);
  part(torso, gRBox(0.58, 0.78, 0.2, 0.07), M.armor, -0.45, 0.62, 0.47);
  part(torso, gRBox(0.58, 0.78, 0.2, 0.07), M.armor, 0.45, 0.62, 0.47);
  part(torso, gRBox(1.2, 0.18, 0.22, 0.05), M.armor, 0, 1.02, 0.42);
  part(torso, gRBox(1.25, 0.16, 0.86, 0.05), M.armor, 0, 1.12, 0.02);
  // reactor core
  {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.085, 8, 24), M.joint);
    ring.position.set(0, 0.58, 0.55);
    torso.add(ring);
    const ringGlow = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.028, 6, 24), M.glow);
    ringGlow.position.set(0, 0.58, 0.6);
    torso.add(ringGlow);
    const core = new THREE.Mesh(gSphere(0.2, 16, 12), M.glow);
    core.position.set(0, 0.58, 0.59);
    core.scale.z = 0.6;
    torso.add(core);
    part(torso, gRBox(0.05, 0.9, 0.05, 0.01), M.joint, 0, 0.58, 0.62, 0, 0, 0, false);
  }
  // hazard accents
  for (let i = 0; i < 5; i++) {
    part(torso, gBox(0.11, 0.16, 0.02), i % 2 ? M.glow : M.body, -0.78 + i * 0.14, 0.98, 0.535, 0, 0, 0.5, false);
  }
  // backpack / stacks
  part(torso, gRBox(1.0, 0.72, 0.42, 0.09), M.armor, 0, 0.62, -0.6);
  for (const sx of [-1, 0, 1]) {
    part(torso, gCyl(0.1, 0.13, 0.55, 10), M.joint, sx * 0.3, 1.08, -0.66);
    part(torso, gBox(0.14, 0.03, 0.14), M.glow, sx * 0.3, 1.35, -0.66, 0, 0, 0, false);
  }
  part(torso, gBox(0.6, 0.05, 0.04), M.glow, 0, 0.76, -0.82, 0, 0, 0, false);

  // shoulders / arm cannons
  const muzzles = [];
  for (const sx of [-1, 1]) {
    part(torso, gRBox(0.58, 0.56, 0.68, 0.11), M.armor, sx * 1.02, 0.82, 0);
    part(torso, gSphere(0.23), M.joint, sx * 1.0, 0.6, 0.05, 0, 0, 0, false);
    // upper arm
    part(torso, gRBox(0.34, 0.5, 0.4, 0.08), M.body, sx * 1.08, 0.4, 0.2, -0.25, 0, 0);
    // cannon housing
    part(torso, gRBox(0.42, 0.42, 0.62, 0.09), M.body, sx * 1.08, 0.32, 0.52);
    part(torso, gRBox(0.46, 0.18, 0.4, 0.05), M.armor, sx * 1.08, 0.52, 0.5);
    part(torso, gCylZ(0.15, 0.16, 0.9, 12), M.joint, sx * 1.08, 0.32, 0.98);
    part(torso, gCylZ(0.19, 0.19, 0.16, 12), M.armor, sx * 1.08, 0.32, 1.1);
    part(torso, gCylZ(0.17, 0.17, 0.1, 12), M.armor, sx * 1.08, 0.32, 1.28);
    part(torso, gBox(0.1, 0.1, 0.12), M.glow, sx * 1.08, 0.32, 1.35, 0, 0, 0, false);
    for (let i = 0; i < 3; i++) part(torso, gCylZ(0.165, 0.165, 0.035, 12), M.glow, sx * 1.08, 0.32, 0.82 + i * 0.13, 0, 0, 0, false);
    const mz = new THREE.Object3D();
    mz.position.set(sx * 1.08, 0.32, 1.4);
    torso.add(mz);
    muzzles.push(mz);
    // antenna / spikes
    part(torso, gBox(0.06, 0.38, 0.06), M.joint, sx * 1.3, 1.35, -0.1, 0, 0, sx * 0.25, false);
    part(torso, gBox(0.1, 0.1, 0.1), M.glow, sx * 1.36, 1.54, -0.1, 0, 0, 0, false);
  }
  // shoulder hazard markings
  part(torso, gBox(0.03, 0.2, 0.4), M.glow, -1.33, 0.85, 0.1, 0, 0, 0, false);
  part(torso, gBox(0.03, 0.2, 0.4), M.glow, 1.33, 0.85, 0.1, 0, 0, 0, false);

  // head
  const head = new THREE.Group();
  head.position.set(0, 1.25, 0.12);
  torso.add(head);
  part(head, gCyl(0.16, 0.2, 0.14, 10), M.joint, 0, 0.02, -0.04, 0, 0, 0, false);
  part(head, gRBox(0.44, 0.36, 0.46, 0.09), M.armor, 0, 0.14, 0);
  part(head, gRBox(0.3, 0.18, 0.07, 0.03), M.body, 0, 0.1, 0.235);
  part(head, gBox(0.32, 0.055, 0.035), M.visor, 0, 0.165, 0.262, 0, 0, 0, false);
  part(head, gRBox(0.48, 0.065, 0.22, 0.03), M.armor, 0, 0.32, 0.06);
  part(head, gBox(0.06, 0.24, 0.06), M.joint, -0.2, 0.42, -0.06, 0, 0, 0.15, false);
  part(head, gBox(0.08, 0.08, 0.08), M.glow, -0.22, 0.56, -0.06, 0, 0, 0, false);
  for (const sx of [-1, 1]) part(head, gCyl(0.075, 0.075, 0.07, 10), M.joint, sx * 0.24, 0.14, 0, 0, 0, Math.PI / 2, false);

  return { model, torso, legs, head, gunRoot: torso, muzzles, baseMuzzleLocal: new THREE.Vector3(0, 0.32, 1.4) };
}

/* ------------------------------------------------------------------ */
// Enemy class
/* ------------------------------------------------------------------ */
class Enemy {
  constructor(mgr, type, x, z, opts = {}) {
    this.mgr = mgr;
    this.type = type;
    this.def = ENEMY_TYPES[type];
    this.isBoss = type === 'boss';
    const [fx, fz] = resolveCircle(x, z, this.def.radius + 0.1, mgr.colliders, 81);
    this.pos = new THREE.Vector3(fx, 0, fz);
    this.home = new THREE.Vector2(fx, fz);
    this.yaw = opts.yaw ?? Math.random() * Math.PI * 2;
    this.hp = this.def.hp;
    this.alive = true;
    this.alerted = !!opts.alerted;
    this.state = this.alerted ? 'combat' : 'idle';
    this.radius = this.def.radius;
    this.velocity = new THREE.Vector2();
    this.walkPhase = Math.random() * Math.PI * 2;
    this.moveAmount = 0;
    this.wanderTimer = rand(1, 4);
    this.wanderTarget = new THREE.Vector2(fx, fz);
    this.los = false;
    this.losTimer = Math.random() * 0.15;
    this.alertTimer = 0;
    this.cooldown = rand(0.4, 1.2);
    this.burstLeft = 0;
    this.burstTimer = 0;
    this.strafeDir = Math.random() < 0.5 ? -1 : 1;
    this.strafeTimer = rand(1.4, 2.8);
    this.gunRecoil = 0;
    this.stagger = 0;
    this.flash = 0;
    this.deathT = 0;
    this.remove = false;
    this.bossBooms = 0;
    this.shockCd = 4;
    this.enraged = false;
    this.muzzleIndex = 0;
    this.lookWobble = Math.random() * Math.PI * 2;
    this.wasBossRoared = false;

    // materials (armor/body cloned for individual hit flash)
    const tM = mgr.typeMats[type];
    this.mats = {
      armor: tM.armor.clone(), body: tM.body.clone(), joint: tM.joint, glove: tM.glove,
      glow: tM.glow, visor: tM.visor,
    };
    const built = type === 'boss' ? buildBoss(this.mats) : buildTrooper(type, this.mats);
    this.model = built.model;
    this.torso = built.torso;
    this.legs = built.legs;
    this.head = built.head;
    this.gunRoot = built.gunRoot;
    this.muzzles = built.muzzles;
    if (type === 'elite') this.model.scale.setScalar(1.12);
    this.model.position.copy(this.pos);
    this.model.rotation.y = this.yaw;
    this.sceneGroup = this.model;
    mgr.scene.add(this.model);
    if (type === 'boss') {
      this.model.traverse((o) => { if (o.isMesh && o.material !== this.mats.glow && o.material !== this.mats.visor) o.castShadow = true; });
    }

    // per-enemy raycast spheres (reused)
    this.targets = this.def.hits.map((h) => ({
      enemy: this, center: new THREE.Vector3(), radius: h.r, part: h.part, mult: 1, active: true,
    }));
  }

  get centerY() { return this.def.height * (this.type === 'elite' ? 1.12 : 1) * 0.55; }

  alert() {
    if (!this.alive) return;
    if (!this.alerted) {
      this.alerted = true;
      if (this.state === 'idle') this.state = 'combat';
      this.losTimer = 0;
      this.cooldown = rand(0.35, 0.9);
      if (this.isBoss && !this.wasBossRoared) {
        this.wasBossRoared = true;
        this.mgr.audio?.bossRoar?.();
      } else if (!this.isBoss) {
        this.mgr.audio?.enemyAlert?.(this.type);
      }
    }
  }

  appendTargets(out) {
    if (!this.alive) return;
    const fwdX = Math.sin(this.yaw), fwdZ = Math.cos(this.yaw);
    const scale = this.type === 'elite' ? 1.12 : 1;
    for (let i = 0; i < this.targets.length; i++) {
      const t = this.targets[i];
      const h = this.def.hits[i];
      t.active = true;
      t.center.set(
        this.pos.x + (h.z || 0) * fwdX * scale,
        this.pos.y + h.y * scale,
        this.pos.z + (h.z || 0) * fwdZ * scale
      );
      t.radius = h.r * scale;
      out.push(t);
    }
  }

  takeDamage(amount, part = 'body') {
    if (!this.alive) return { killed: false, damage: 0 };
    const dmg = Math.max(1, amount);
    this.hp -= dmg;
    this.flash = 1;
    this.stagger = Math.max(this.stagger, this.def.stagger);
    this.alert();
    this.mgr.alertNear(this.pos, this.isBoss ? 28 : 15, this);
    if (this.hp <= 0) {
      this.die(part);
      return { killed: true, damage: dmg };
    }
    if (this.isBoss && !this.enraged && this.hp / this.def.hp <= this.def.enrageAt) {
      this.enraged = true;
      this.mgr.audio?.bossEnrage?.();
      this.cooldown = Math.min(this.cooldown, 0.3);
    }
    return { killed: false, damage: dmg };
  }

  die(part) {
    this.alive = false;
    this.hp = 0;
    this.state = 'dead';
    this.deathT = 0;
    this.burstLeft = 0;
    const c = new THREE.Vector3(this.pos.x, this.pos.y + this.centerY, this.pos.z);
    this.mgr.effects?.enemyDeath?.(c, { color: this.def.deathColor, big: this.isBoss || this.type === 'elite' });
    this.mgr.audio?.enemyDeath?.(this.type);
    this.mgr.alertNear(this.pos, 20, this);
    this.mgr.ctx?.onKill?.(this, { part: part || 'body', headshot: part === 'head', core: part === 'core' });
  }

  /* ---------------- firing ---------------- */
  shootOnce(playerCenter) {
    if (!this.alive || !this.mgr.ctx?.isPlayerAlive?.()) return;
    const def = this.def;
    this.model.updateMatrixWorld(true);
    const muzzle = new THREE.Vector3();
    const mz = this.muzzles[this.muzzleIndex % this.muzzles.length];
    this.muzzleIndex++;
    mz.getWorldPosition(muzzle);
    const target = playerCenter;
    const aim = new THREE.Vector3().subVectors(target, muzzle).normalize();
    const right = new THREE.Vector3().crossVectors(aim, new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, aim).normalize();
    const spread = def.spread * (this.enraged ? 0.78 : 1);
    const r = spread * Math.sqrt(Math.random());
    const ang = Math.random() * Math.PI * 2;
    const dir = aim.clone().addScaledVector(right, Math.cos(ang) * r).addScaledVector(up, Math.sin(ang) * r).normalize();
    const colliders = this.mgr.colliders;
    const maxDist = 70;
    const blockT = blockedDistance(muzzle, dir, maxDist, colliders);
    // closest approach to player center
    const toP = new THREE.Vector3().subVectors(target, muzzle);
    const tProj = toP.dot(dir);
    const perp2 = Math.max(0, toP.lengthSq() - tProj * tProj);
    const hitRad = def.hitRadius;
    const hitPlayer = tProj > 0.5 && tProj < blockT && perp2 < hitRad * hitRad;
    let endT;
    if (hitPlayer) {
      endT = tProj;
    } else if (blockT < maxDist) {
      endT = blockT;
    } else {
      endT = maxDist;
    }
    const end = muzzle.clone().addScaledVector(dir, endT);
    this.mgr.effects?.tracer?.(muzzle, end, def.tracerColor);
    this.mgr.effects?.flash?.(muzzle, 0xff7a45, this.isBoss ? 70 : 24, 0.05, 11);
    this.mgr.ctx?.enemyShotNoise?.(muzzle);
    if (hitPlayer) {
      this.mgr.ctx?.hurtPlayer?.(def.damage, this, end);
    } else if (blockT < maxDist && !hitPlayer) {
      this.mgr.effects?.impact?.(end, dir.clone().negate(), 'concrete');
    }
    this.mgr.audio?.enemyShoot?.(this.type);
    this.gunRecoil = 1;
    this.mgr.audio?.enemyBulletWhiz?.(this.isBoss);
  }

  startBurst() {
    const def = this.def;
    this.burstLeft = def.burst + (this.enraged ? 2 : 0);
    this.burstTimer = 0.16;
    this.cooldown = rand(def.cdMin, def.cdMax) * (this.enraged ? 0.68 : 1);
  }

  /* ---------------- update ---------------- */
  update(dt, time, playerCenter, playerAlive) {
    // hit flash
    if (this.flash > 0.002) {
      this.flash *= Math.exp(-dt * 9);
      if (this.flash < 0.01) this.flash = 0;
    } else if (this.flash !== 0) this.flash = 0;
    const fx = this.flash;
    this.mats.armor.emissive.setRGB(fx * 1.1, fx * 0.5, fx * 0.18);
    this.mats.body.emissive.setRGB(fx * 0.7, fx * 0.3, fx * 0.1);
    this.mats.armor.emissiveIntensity = 1;
    this.mats.body.emissiveIntensity = 1;

    if (!this.alive) {
      this.updateDeath(dt, time);
      return;
    }

    const def = this.def;
    const px = playerCenter.x, py = playerCenter.y, pz = playerCenter.z;
    const dx = px - this.pos.x, dz = pz - this.pos.z;
    const dist = Math.hypot(dx, dz);
    this.stagger = Math.max(0, this.stagger - dt);

    // perception
    this.losTimer -= dt;
    if (this.losTimer <= 0) {
      this.losTimer = 0.14 + Math.random() * 0.06;
      const eye = new THREE.Vector3(this.pos.x, this.pos.y + def.eyeY * (this.type === 'elite' ? 1.12 : 1), this.pos.z);
      const dir = new THREE.Vector3(px - eye.x, py - eye.y, pz - eye.z);
      const d = dir.length();
      dir.normalize();
      const bt = blockedDistance(eye, dir, d, this.mgr.colliders);
      this.los = bt >= d - 0.4;
    }
    if (!this.alerted && playerAlive) {
      const s = this.type === 'elite' ? 1.12 : 1;
      const eyeY = this.pos.y + def.eyeY * s;
      if (dist < def.aggro && (dist < 11 || this.los)) {
        this.alert();
      }
    }

    let moveSpeed = 0;
    let moveDirX = 0, moveDirZ = 0;
    let desiredYaw = this.yaw;

    if (this.state === 'idle' || !this.alerted || !playerAlive) {
      // guard / patrol around home
      if (this.state === 'combat' && !playerAlive) this.state = 'idle';
      this.wanderTimer -= dt;
      if (this.wanderTimer <= 0) {
        const a = Math.random() * Math.PI * 2, r = rand(0.5, 5.5);
        this.wanderTarget.set(this.home.x + Math.cos(a) * r, this.home.y + Math.sin(a) * r);
        this.wanderTimer = rand(3, 7);
      }
      const wx = this.wanderTarget.x - this.pos.x, wz = this.wanderTarget.y - this.pos.z;
      const wd = Math.hypot(wx, wz);
      if (wd > 0.4 && this.type !== 'boss') {
        moveDirX = wx / wd; moveDirZ = wz / wd;
        moveSpeed = def.idleSpeed * 0.65;
      }
      desiredYaw = this.yaw + Math.sin(time * 0.4 + this.lookWobble) * dt * 0.5;
    } else {
      if (this.state !== 'combat') this.state = 'combat';
      // check leash for bosses? bosses always fight
      const aimDx = dx, aimDz = dz;
      const desiredFacing = Math.atan2(aimDx, aimDz);
      desiredYaw = desiredFacing;
      let moveToPlayer = false;
      if (!this.los || dist > def.prefMax) moveToPlayer = dist > def.prefMin * 0.8;
      let strafe = 0;
      if (this.los && dist <= def.prefMax && dist >= def.prefMin * 0.8) strafe = 1;
      if (dist < def.prefMin * 0.8) {
        moveDirX = -dx / (dist || 1); moveDirZ = -dz / (dist || 1);
        moveSpeed = def.chaseSpeed * 0.7;
      } else if (moveToPlayer) {
        moveDirX = dx / (dist || 1); moveDirZ = dz / (dist || 1);
        moveSpeed = def.chaseSpeed * (this.los ? 0.78 : 1);
      } else if (strafe && this.type !== 'boss') {
        this.strafeTimer -= dt;
        if (this.strafeTimer <= 0) {
          this.strafeDir *= -1;
          this.strafeTimer = rand(1.4, 3.2);
        }
        // keep some distance while strafing
        const inv = 1 / (dist || 1);
        const tangentX = -dz * inv * this.strafeDir, tangentZ = dx * inv * this.strafeDir;
        const radial = (dist - lerp(def.prefMin, def.prefMax, 0.45)) * 0.05;
        moveDirX = tangentX + (dx * inv) * clamp(radial, -0.5, 0.5);
        moveDirZ = tangentZ + (dz * inv) * clamp(radial, -0.5, 0.5);
        const l = Math.hypot(moveDirX, moveDirZ) || 1;
        moveDirX /= l; moveDirZ /= l;
        moveSpeed = def.chaseSpeed * 0.5;
      } else if (strafe && this.isBoss) {
        // slow lateral drift
        const inv = 1 / (dist || 1);
        this.strafeTimer -= dt;
        if (this.strafeTimer <= 0) { this.strafeDir *= -1; this.strafeTimer = rand(2.5, 4); }
        moveDirX = -dz * inv * this.strafeDir * 0.7;
        moveDirZ = dx * inv * this.strafeDir * 0.5;
        moveSpeed = def.chaseSpeed * 0.35;
      }
      if (this.stagger > 0) moveSpeed *= 0.35;

      // shooting
      if (this.los && dist < def.attackMax && playerAlive) {
        if (this.burstLeft <= 0) {
          this.cooldown -= dt;
          if (this.cooldown <= 0) {
            if (!this.isBoss) this.mgr.audio?.enemyAlert?.(this.type, true);
            else this.mgr.audio?.bossAttack?.();
            this.startBurst();
          }
        } else {
          this.burstTimer -= dt;
          if (this.burstTimer <= 0) {
            this.shootOnce(playerCenter);
            this.burstTimer = def.shotDelay;
            this.burstLeft--;
          }
        }
      } else {
        this.cooldown = Math.max(this.cooldown, 0.3);
      }

      // boss shockwave
      if (this.isBoss) {
        this.shockCd -= dt;
        if (this.shockCd <= 0 && dist < 5.6) {
          this.shockCd = 6.5;
          const feet = new THREE.Vector3(this.pos.x, 0.3, this.pos.z);
          this.mgr.effects?.explosion?.(feet, { scale: 0.9 });
          this.mgr.audio?.explosion?.(0.55);
          this.mgr.ctx?.onBossShock?.(feet);
          if (dist < 6.4) this.mgr.ctx?.hurtPlayer?.(16, this, feet);
          this.mgr.ctx?.onShake?.(0.55);
        }
      }
    }

    // smooth yaw
    let dyaw = desiredYaw - this.yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    const turnRate = this.isBoss ? 1.6 : 5.5;
    this.yaw += clamp(dyaw, -turnRate * dt, turnRate * dt);

    // move with acceleration
    const targetVx = moveDirX * moveSpeed, targetVz = moveDirZ * moveSpeed;
    const acc = 1 - Math.exp(-dt * (def.accel + 3));
    this.velocity.x = lerp(this.velocity.x, targetVx, acc);
    this.velocity.y = lerp(this.velocity.y, targetVz, acc);
    let nx = this.pos.x + this.velocity.x * dt;
    let nz = this.pos.z + this.velocity.y * dt;
    [nx, nz] = resolveCircle(nx, nz, this.radius, this.mgr.colliders, this.mgr.boundsRadius - this.radius);
    // separation from other enemies
    const others = this.mgr.enemies;
    for (let i = 0; i < others.length; i++) {
      const o = others[i];
      if (o === this || !o.alive) continue;
      const ox = nx - o.pos.x, oz = nz - o.pos.z;
      const minD = this.radius + o.radius + 0.15;
      const d2 = ox * ox + oz * oz;
      if (d2 < minD * minD && d2 > 1e-5) {
        const d = Math.sqrt(d2);
        const push = (minD - d) * 0.5;
        nx += (ox / d) * push;
        nz += (oz / d) * push;
      }
    }
    const moved = Math.hypot(nx - this.pos.x, nz - this.pos.z);
    this.pos.x = nx; this.pos.z = nz;
    this.moveAmount = clamp(moved / Math.max(dt, 1e-4) / Math.max(def.chaseSpeed, 0.1), 0, 1.2);

    // animation
    const speedNow = Math.hypot(this.velocity.x, this.velocity.y);
    const moving = speedNow > 0.15;
    const freq = this.isBoss ? 2.1 : 4.6 + (this.type === 'elite' ? -0.5 : 0);
    if (moving) this.walkPhase += dt * speedNow * freq;
    const swingAmp = (this.isBoss ? 0.4 : 0.55) * clamp(speedNow / Math.max(def.chaseSpeed, 0.1), 0, 1) * (moving ? 1 : 0);
    const sPhase = Math.sin(this.walkPhase);
    if (this.legs[0]) this.legs[0].rotation.x = sPhase * swingAmp;
    if (this.legs[1]) this.legs[1].rotation.x = -sPhase * swingAmp;
    // subtle idle knee bend / body bob
    this.torso.position.y = (this.isBoss ? 2.0 : 1.0) + Math.abs(Math.sin(this.walkPhase)) * (moving ? (this.isBoss ? 0.06 : 0.025) : 0)
      + Math.sin(time * 1.6 + this.lookWobble) * 0.006;
    this.torso.rotation.x = (moving && !this.isBoss ? 0.05 : 0) - this.stagger * 1.3;
    this.torso.rotation.z = moving ? Math.sin(this.walkPhase) * (this.isBoss ? 0.022 : 0.03) : 0;
    // gun recoil
    if (this.gunRecoil > 0.001) {
      this.gunRecoil *= Math.exp(-dt * 16);
      if (!this.isBoss) {
        this.gunRoot.position.z = 0.28 - this.gunRecoil * 0.06;
      } else {
        for (let i = 0; i < this.muzzles.length; i++) {
          // subtle visual bob on torso as cannon recoil
        }
      }
    } else if (!this.isBoss) {
      this.gunRoot.position.z = 0.28;
    }
    // core pulse for boss
    this.mats.glow.emissiveIntensity = 2.6 + Math.sin(time * (this.isBoss ? 3.2 : 2.0) + this.lookWobble) * 0.5 + (this.enraged ? 0.9 : 0);

    // transforms
    this.model.position.set(this.pos.x, this.pos.y, this.pos.z);
    this.model.rotation.set(0, this.yaw, 0);
    if (this.type === 'boss') {
      this.model.rotation.y = this.yaw;
    }
  }

  updateDeath(dt, time) {
    this.deathT += dt;
    const fall = smooth(clamp(this.deathT / (this.isBoss ? 1.1 : 0.55), 0, 1));
    this.model.rotation.x = -fall * (Math.PI / 2) * 0.94;
    this.model.position.y = this.pos.y - fall * 0.04;
    if (this.isBoss) {
      const c = new THREE.Vector3(this.pos.x, this.centerY * 0.9, this.pos.z);
      const marks = [0.18, 0.5, 0.85, 1.3, 1.9, 2.5];
      while (this.bossBooms < marks.length && this.deathT > marks[this.bossBooms]) {
        const off = this.bossBooms;
        const p = new THREE.Vector3(
          c.x + rand(-1.2, 1.2),
          c.y + rand(-0.8, 1.2),
          c.z + rand(-1.2, 1.2)
        );
        this.mgr.effects?.explosion?.(p, { scale: 0.65 + (off === 3 ? 0.45 : 0.15) });
        this.mgr.effects?.burst?.(p, { color: [3.0, 1.35, 0.4], count: 16 });
        this.mgr.audio?.explosion?.(0.4 + off * 0.05);
        this.mgr.ctx?.onShake?.(0.25);
        this.bossBooms++;
      }
    }
    if (this.deathT > 14 && this.deathT < 20) {
      this.model.position.y -= dt * 0.35;
    }
    if (this.deathT > 20) this.remove = true;
    // glow fades
    this.mats.glow.emissiveIntensity = Math.max(0, 2.6 * (1 - this.deathT / 3));
    if (this.mats.visor) this.mats.visor.color.multiplyScalar(Math.max(0.6, 1 - dt * 0.8));
  }
}

/* ------------------------------------------------------------------ */
// Manager
/* ------------------------------------------------------------------ */
export function createEnemies({ scene, world, effects, audio, ctx }) {
  const colliders = world.colliders;
  const boundsRadius = world.bounds.radius;
  const typeMats = {};
  for (const id of Object.keys(ENEMY_TYPES)) typeMats[id] = trooperMats(id, world.textures);

  const enemies = [];
  let boss = null;
  const mgr = {
    scene, effects, audio, ctx, colliders, boundsRadius, enemies, typeMats,
    alertNear(pos, radius, source = null) {
      for (const e of enemies) {
        if (!e.alive || e === source) continue;
        const d = Math.hypot(e.pos.x - pos.x, e.pos.z - pos.z);
        if (d < radius) e.alert();
      }
    },
  };

  function spawn(type, x, z, opts = {}) {
    if (!ENEMY_TYPES[type]) return null;
    const e = new Enemy(mgr, type, x, z, opts);
    enemies.push(e);
    if (type === 'boss') boss = e;
    if (e.alerted) e.alert();
    return e;
  }

  function update(dt, time) {
    const pcRaw = ctx.getPlayerCenter();
    const pc = pcRaw ? pcRaw.clone() : new THREE.Vector3();
    const alive = ctx.isPlayerAlive ? ctx.isPlayerAlive() : true;
    for (let i = 0; i < enemies.length; i++) {
      enemies[i].update(dt, time, pc, alive);
    }
    // cleanup removed
    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i];
      if (e.remove) {
        scene.remove(e.model);
        e.mats.armor.dispose();
        e.mats.body.dispose();
        if (e === boss) boss = null;
        enemies.splice(i, 1);
      }
    }
  }

  function getTargets() {
    const out = [];
    for (const e of enemies) e.appendTargets(out);
    return out;
  }

  function alertArea(center, radius) {
    mgr.alertNear(center, radius);
  }

  function alertAll() {
    for (const e of enemies) e.alert();
  }

  function clear() {
    for (const e of enemies) {
      scene.remove(e.model);
      e.mats.armor.dispose();
      e.mats.body.dispose();
    }
    enemies.length = 0;
    boss = null;
  }

  return {
    enemies,
    spawn,
    update,
    getTargets,
    alertNear: mgr.alertNear,
    alertArea,
    alertAll,
    clear,
    get boss() { return boss; },
    get aliveCount() { let c = 0; for (const e of enemies) if (e.alive) c++; return c; },
    rayBlocked(origin, dir, maxDist) { return blockedDistance(origin, dir, maxDist, colliders); },
    defs: ENEMY_TYPES,
  };
}
