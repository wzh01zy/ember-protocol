// Visual effects: GPU-instanced particles, tracers, decals, shells, explosions.
import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);

const PARTICLE_VERT = /* glsl */`
attribute vec3 aColor;
attribute float aSize;
attribute float aAlpha;
uniform float uScale;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vColor = aColor;
  vAlpha = aAlpha;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp(aSize * uScale / max(0.6, -mv.z), 0.0, 720.0);
  gl_Position = projectionMatrix * mv;
}`;

const PARTICLE_FRAG = /* glsl */`
precision highp float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.06, d);
  gl_FragColor = vec4(vColor, vAlpha * a);
}`;

class ParticlePool {
  constructor(scene, capacity, additive, renderOrder) {
    this.capacity = capacity;
    this.positions = new Float32Array(capacity * 3);
    this.colors = new Float32Array(capacity * 3);
    this.sizes = new Float32Array(capacity);
    this.alphas = new Float32Array(capacity);
    this.parts = Array.from({ length: capacity }, () => ({
      active: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(),
      age: 0, life: 1, size0: 0.1, size1: 0.1, color0: [1, 1, 1], color1: [1, 1, 1],
      gravity: 0, drag: 0, alpha: 1, fadeIn: 0.1, hold: 0.5,
    }));
    this.cursor = 0;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));
    this.geo = geo;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 700 } },
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = renderOrder;
    scene.add(this.points);
    this.active = 0;
  }

  emit(o) {
    const p = this.parts[this.cursor];
    this.cursor = (this.cursor + 1) % this.capacity;
    if (!p.active) this.active++;
    p.active = true;
    p.age = 0;
    p.pos.copy(o.pos);
    p.vel.copy(o.vel);
    p.life = o.life;
    p.size0 = o.size;
    p.size1 = o.sizeEnd ?? o.size;
    p.color0 = o.color;
    p.color1 = o.colorEnd ?? o.color;
    p.gravity = o.gravity ?? 0;
    p.drag = o.drag ?? 0;
    p.alpha = o.alpha ?? 1;
    p.fadeIn = o.fadeIn ?? 0.08;
    p.hold = o.hold ?? 0.55;
  }

  update(dt) {
    let active = 0;
    for (let i = 0; i < this.capacity; i++) {
      const p = this.parts[i];
      if (!p.active) {
        this.alphas[i] = 0;
        continue;
      }
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        this.alphas[i] = 0;
        continue;
      }
      active++;
      const damp = Math.exp(-p.drag * dt);
      p.vel.multiplyScalar(damp);
      p.vel.y += p.gravity * dt;
      p.pos.addScaledVector(p.vel, dt);
      const t = p.age / p.life;
      const i3 = i * 3;
      this.positions[i3] = p.pos.x;
      this.positions[i3 + 1] = p.pos.y;
      this.positions[i3 + 2] = p.pos.z;
      const c0 = p.color0, c1 = p.color1;
      this.colors[i3] = c0[0] + (c1[0] - c0[0]) * t;
      this.colors[i3 + 1] = c0[1] + (c1[1] - c0[1]) * t;
      this.colors[i3 + 2] = c0[2] + (c1[2] - c0[2]) * t;
      this.sizes[i] = p.size0 + (p.size1 - p.size0) * t;
      let a = p.alpha * Math.min(1, t / Math.max(0.001, p.fadeIn));
      if (t > p.hold) a *= Math.max(0, 1 - (t - p.hold) / (1 - p.hold));
      this.alphas[i] = a;
    }
    this.active = active;
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
  }
}

/* ------------------------------------------------------------------ */
export function createEffects(scene, world, camera, renderer) {
  const tex = world.textures;
  const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);

  const glowPool = new ParticlePool(scene, 900, true, 8);
  const smokePool = new ParticlePool(scene, 500, false, 7);

  /* ---------------- Tracers ---------------- */
  const tracers = [];
  const tracerGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
  for (let i = 0; i < 28; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setScalar(1), transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: true,
    });
    const mesh = new THREE.Mesh(tracerGeo, mat);
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.renderOrder = 6;
    scene.add(mesh);
    tracers.push({
      mesh, mat, active: false, travel: 0, dist: 1, speed: 240, segLen: 2.4,
      from: new THREE.Vector3(), dir: new THREE.Vector3(), radius: 0.02, color: [1, 1, 1],
    });
  }
  let tracerCursor = 0;

  function tracer(from, to, color = [2.6, 1.55, 0.65], opts = {}) {
    const t = tracers[tracerCursor];
    tracerCursor = (tracerCursor + 1) % tracers.length;
    t.from.copy(from);
    t.dir.subVectors(to, from);
    t.dist = t.dir.length();
    if (t.dist < 0.05) return;
    t.dir.multiplyScalar(1 / t.dist);
    t.travel = 0;
    t.speed = opts.speed ?? 260;
    t.segLen = opts.segLen ?? 2.6;
    t.radius = opts.radius ?? 0.022;
    t.color = color;
    t.active = true;
    t.mesh.quaternion.setFromUnitVectors(UP, t.dir);
    t.mesh.scale.set(t.radius, t.segLen, t.radius);
    t.mat.color.setRGB(color[0], color[1], color[2]);
    t.mat.opacity = 0.95;
    t.mesh.visible = true;
  }

  /* ---------------- Decal pools ---------------- */
  const decalTypes = {
    metal: { tex: tex.decalMetal, metalness: 0.2, roughness: 1, color: 0xdddddd },
    concrete: { tex: tex.decalConcrete, metalness: 0.0, roughness: 1, color: 0xcccccc },
    sand: { tex: tex.decalSand, metalness: 0.0, roughness: 1, color: 0xd8c8b0 },
    scorch: { tex: tex.scorch, metalness: 0.0, roughness: 1, color: 0xffffff },
  };
  const decalPools = {};
  const decalGeo = new THREE.PlaneGeometry(1, 1);
  const DECAL_POOL = 44;
  for (const key of Object.keys(decalTypes)) {
    const def = decalTypes[key];
    const mat = new THREE.MeshStandardMaterial({
      map: def.tex, color: def.color, transparent: true, depthWrite: false,
      roughness: def.roughness, metalness: def.metalness, polygonOffset: true,
      polygonOffsetFactor: -4, polygonOffsetUnits: -4, alphaTest: 0.02, toneMapped: true,
    });
    const meshes = [];
    for (let i = 0; i < DECAL_POOL; i++) {
      const m = new THREE.Mesh(decalGeo, mat);
      m.visible = false;
      m.renderOrder = 2;
      m.receiveShadow = false;
      scene.add(m);
      meshes.push(m);
    }
    decalPools[key] = { meshes, cursor: 0 };
  }

  function decal(type, point, normal, size = 0.32) {
    const pool = decalPools[type] || decalPools.concrete;
    const m = pool.meshes[pool.cursor];
    pool.cursor = (pool.cursor + 1) % pool.meshes.length;
    m.position.copy(point).addScaledVector(normal, 0.016);
    m.quaternion.setFromUnitVectors(Z_AXIS, normal);
    m.rotateZ(Math.random() * Math.PI * 2);
    const s = size * rnd(0.85, 1.2);
    m.scale.set(s, s, s);
    m.visible = true;
  }

  /* ---------------- Flash light pool ---------------- */
  const flashes = [];
  for (let i = 0; i < 5; i++) {
    const light = new THREE.PointLight(0xffb060, 0, 20, 2);
    scene.add(light);
    flashes.push({ light, life: 0, max: 0.1, intensity: 0 });
  }
  let flashCursor = 0;
  function flash(pos, color = 0xffb060, intensity = 80, duration = 0.09, distance = 14) {
    const f = flashes[flashCursor];
    flashCursor = (flashCursor + 1) % flashes.length;
    f.light.position.copy(pos);
    f.light.color.setHex(color);
    f.light.distance = distance;
    f.light.intensity = intensity;
    f.life = duration;
    f.max = duration;
    f.intensity = intensity;
  }

  /* ---------------- Shell casings ---------------- */
  const shells = [];
  const shellGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1);
  const shellMat = new THREE.MeshStandardMaterial({ color: 0xd7a33c, metalness: 1.0, roughness: 0.28, envMapIntensity: 1.1 });
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(shellGeo, shellMat);
    m.visible = false;
    m.castShadow = false;
    scene.add(m);
    shells.push({ mesh: m, active: false, life: 0, vel: new THREE.Vector3(), spin: new THREE.Vector3(), rest: false });
  }
  let shellCursor = 0;
  function shell(pos, vel, opts = {}) {
    const s = shells[shellCursor];
    shellCursor = (shellCursor + 1) % shells.length;
    s.active = true;
    s.rest = false;
    s.life = 3.5;
    s.mesh.position.copy(pos);
    s.mesh.visible = true;
    const rad = opts.radius ?? 0.011;
    s.mesh.scale.set(rad, opts.length ?? 0.06, rad);
    s.mesh.rotation.set(rnd(0, 6), rnd(0, 6), rnd(0, 6));
    s.vel.copy(vel);
    s.spin.set(rnd(-18, 18), rnd(-18, 18), rnd(-18, 18));
  }

  /* ---------------- Explosion rings & fireballs ---------------- */
  const rings = [];
  const ringGeo = new THREE.RingGeometry(0.82, 1.0, 64);
  for (let i = 0; i < 5; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.6, 0.75, 0.3), transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
    });
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.visible = false;
    scene.add(mesh);
    rings.push({ mesh, mat, active: false, life: 0, max: 0.55, radius: 6, strength: 1 });
  }
  let ringCursor = 0;

  const fireballs = [];
  const fbGeo = new THREE.SphereGeometry(1, 18, 12);
  for (let i = 0; i < 4; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.2, 0.9, 0.28), transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    });
    const mesh = new THREE.Mesh(fbGeo, mat);
    mesh.visible = false;
    scene.add(mesh);
    fireballs.push({ mesh, mat, active: false, life: 0, max: 0.24, radius: 3 });
  }
  let fbCursor = 0;

  /* ---------------- Helpers ---------------- */
  const tmpV = new THREE.Vector3();
  const tmpV2 = new THREE.Vector3();
  const tmpV3 = new THREE.Vector3();

  function basisFromNormal(n) {
    const t1 = tmpV2;
    const t2 = tmpV3;
    if (Math.abs(n.y) > 0.9) t1.set(1, 0, 0); else t1.crossVectors(UP, n).normalize();
    t2.crossVectors(n, t1).normalize();
    return [t1.clone(), t2.clone()];
  }

  function coneDir(n, spreadDeg, out) {
    const [t1, t2] = basisFromNormal(n);
    const cosT = Math.cos(THREE.MathUtils.degToRad(spreadDeg));
    const cosA = 1 - Math.random() * (1 - cosT);
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    const phi = Math.random() * Math.PI * 2;
    out.set(0, 0, 0).addScaledVector(n, cosA).addScaledVector(t1, Math.cos(phi) * sinA).addScaledVector(t2, Math.sin(phi) * sinA);
    return out;
  }

  const tmpDir = new THREE.Vector3();

  function glow(pos, vel, life, size, sizeEnd, c0, c1, opts = {}) {
    glowPool.emit({
      pos, vel, life, size, sizeEnd, color: c0, colorEnd: c1,
      gravity: opts.gravity ?? -6, drag: opts.drag ?? 0.5, alpha: opts.alpha ?? 1,
      fadeIn: opts.fadeIn ?? 0.04, hold: opts.hold ?? 0.35,
    });
  }
  function smoke(pos, vel, life, size, sizeEnd, color, opacity = 0.4, opts = {}) {
    smokePool.emit({
      pos, vel, life, size, sizeEnd, color, colorEnd: color,
      gravity: opts.gravity ?? 0.35, drag: opts.drag ?? 1.4, alpha: opacity,
      fadeIn: opts.fadeIn ?? 0.12, hold: opts.hold ?? 0.4,
    });
  }

  /* ---------------- Public effect API ---------------- */
  function sparks(point, normal, count, color, opts = {}) {
    const speed = opts.speed ?? 5.5;
    for (let i = 0; i < count; i++) {
      coneDir(normal, opts.spread ?? 62, tmpDir);
      tmpV.copy(point).addScaledVector(normal, 0.02);
      tmpV2.copy(tmpDir).multiplyScalar(speed * rnd(0.4, 1.25));
      tmpV2.y += rnd(0.2, 1.4);
      glow(tmpV.clone(), tmpV2.clone(), rnd(0.16, 0.45), rnd(0.035, 0.085), 0.005, color, [color[0] * 0.3, color[1] * 0.15, 0.02], { gravity: -11, drag: 1.2, fadeIn: 0.02, hold: 0.2 });
    }
  }

  function impact(point, normal, surface = 'concrete') {
    const n = normal || UP;
    if (surface === 'metal') {
      decal('metal', point, n, 0.3);
      sparks(point, n, 10, [3.2, 1.8, 0.65], { speed: 7.5, spread: 68 });
      for (let i = 0; i < 2; i++) {
        tmpV.copy(point).addScaledVector(n, 0.1);
        smoke(tmpV.clone(), tmpV2.copy(n).multiplyScalar(rnd(0.3, 0.9)).add(tmpV3.set(rnd(-0.3, 0.3), rnd(0.2, 0.6), rnd(-0.3, 0.3))).clone(),
          rnd(0.4, 0.8), 0.16, 0.7, [0.16, 0.15, 0.14], 0.18, { gravity: 0.4, drag: 1.5 });
      }
    } else if (surface === 'sand') {
      decal('sand', point, n, 0.4);
      for (let i = 0; i < 6; i++) {
        coneDir(n, 55, tmpDir);
        tmpV.copy(point).addScaledVector(n, 0.05);
        tmpV2.copy(tmpDir).multiplyScalar(rnd(0.5, 1.6));
        smoke(tmpV.clone(), tmpV2.clone(), rnd(0.45, 1.0), rnd(0.18, 0.3), rnd(0.7, 1.2), [0.34, 0.27, 0.18], 0.3, { gravity: -0.4, drag: 2.2, fadeIn: 0.1, hold: 0.3 });
      }
    } else {
      decal('concrete', point, n, 0.34);
      sparks(point, n, 4, [2.4, 1.5, 0.7], { speed: 4.0, spread: 55 });
      for (let i = 0; i < 4; i++) {
        coneDir(n, 50, tmpDir);
        tmpV.copy(point).addScaledVector(n, 0.05);
        tmpV2.copy(tmpDir).multiplyScalar(rnd(0.4, 1.3));
        tmpV2.y += 0.2;
        smoke(tmpV.clone(), tmpV2.clone(), rnd(0.5, 1.0), rnd(0.16, 0.28), rnd(0.6, 1.1), [0.42, 0.4, 0.37], 0.3, { gravity: -0.2, drag: 2.4, fadeIn: 0.1, hold: 0.3 });
      }
      // tiny chips
      for (let i = 0; i < 4; i++) {
        coneDir(n, 70, tmpDir);
        tmpV.copy(point).addScaledVector(n, 0.03);
        tmpV2.copy(tmpDir).multiplyScalar(rnd(1.5, 4.0));
        tmpV2.y += rnd(0.4, 1.2);
        smoke(tmpV.clone(), tmpV2.clone(), rnd(0.4, 0.8), rnd(0.04, 0.08), 0.03, [0.1, 0.1, 0.1], 0.6, { gravity: -9, drag: 0.5 });
      }
    }
  }

  function enemyHit(point, normal, opts = {}) {
    const n = normal || UP;
    const col = opts.color || [2.8, 1.5, 0.55];
    sparks(point, n, opts.count ?? 7, col, { speed: 5.0, spread: 70 });
    tmpV.copy(point).addScaledVector(n, 0.12);
    glow(tmpV.clone(), tmpV.copy(n).multiplyScalar(0.6).clone(), 0.14, 0.65, 0.1, col, [col[0] * 0.3, col[1] * 0.2, 0.05], { gravity: 0, drag: 2, fadeIn: 0.01, hold: 0.2 });
  }

  function enemyDeath(pos, opts = {}) {
    const col = opts.color || [2.8, 1.25, 0.4];
    flash(pos, opts.flashColor ?? 0xff7a40, opts.big ? 200 : 65, 0.18, opts.big ? 26 : 14);
    const count = opts.big ? 40 : 18;
    for (let i = 0; i < count; i++) {
      tmpDir.set(rnd(-1, 1), rnd(-0.3, 1), rnd(-1, 1)).normalize();
      tmpV.copy(pos);
      tmpV2.copy(tmpDir).multiplyScalar(rnd(1.0, opts.big ? 7 : 4));
      tmpV2.y += rnd(0.5, 2.2);
      glow(tmpV.clone(), tmpV2.clone(), rnd(0.25, 0.7), rnd(0.09, 0.25), 0.01, col, [0.25, 0.08, 0.03], { gravity: -4, drag: 1.3, hold: 0.25 });
    }
    for (let i = 0; i < (opts.big ? 18 : 7); i++) {
      tmpDir.set(rnd(-1, 1), rnd(-0.2, 1), rnd(-1, 1)).normalize();
      tmpV.copy(pos).addScaledVector(tmpDir, 0.3);
      tmpV2.copy(tmpDir).multiplyScalar(rnd(0.3, 1.4));
      smoke(tmpV.clone(), tmpV2.clone(), rnd(0.8, 1.8), rnd(0.4, 0.7), rnd(1.4, 2.4), [0.1, 0.1, 0.11], 0.35, { gravity: 0.6, drag: 1.8 });
    }
  }

  function explosion(pos, opts = {}) {
    const scale = opts.scale ?? 1;
    const center = pos.clone();
    flash(center, 0xffa04a, 320 * scale, 0.3, 48 * scale);
    // ring
    const r = rings[ringCursor];
    ringCursor = (ringCursor + 1) % rings.length;
    r.active = true; r.life = 0; r.max = 0.55; r.radius = 7.5 * scale; r.strength = 1;
    r.mesh.visible = true;
    r.mesh.position.set(center.x, 0.12, center.z);
    r.mesh.scale.setScalar(0.6);
    r.mat.opacity = 0.75;
    // fireball
    const fb = fireballs[fbCursor];
    fbCursor = (fbCursor + 1) % fireballs.length;
    fb.active = true; fb.life = 0; fb.max = 0.24; fb.radius = 2.5 * scale;
    fb.mesh.visible = true;
    fb.mesh.position.copy(center);
    fb.mesh.scale.setScalar(0.5);
    fb.mat.opacity = 0.9;

    // fire
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * Math.PI * 2;
      const up = rnd(0.15, 1.0);
      tmpDir.set(Math.cos(a) * rnd(0.2, 1), up, Math.sin(a) * rnd(0.2, 1)).normalize();
      tmpV.copy(center).addScaledVector(tmpDir, rnd(0.1, 0.6) * scale);
      tmpV2.copy(tmpDir).multiplyScalar(rnd(2.0, 8.0) * scale);
      tmpV2.y += rnd(0.5, 2.5);
      glow(tmpV.clone(), tmpV2.clone(), rnd(0.22, 0.65), rnd(0.7, 1.6) * scale, rnd(0.2, 0.5) * scale,
        [3.4, 1.5, 0.4], [0.45, 0.08, 0.01], { gravity: -1.5, drag: 2.2, hold: 0.3 });
    }
    // sparks
    for (let i = 0; i < 56; i++) {
      tmpDir.set(rnd(-1, 1), rnd(0.05, 1), rnd(-1, 1)).normalize();
      tmpV.copy(center).addScaledVector(tmpDir, 0.2);
      tmpV2.copy(tmpDir).multiplyScalar(rnd(5, 17) * Math.sqrt(scale));
      glow(tmpV.clone(), tmpV2.clone(), rnd(0.35, 1.0), rnd(0.035, 0.09), 0.006,
        [3.2, 1.7, 0.6], [1.0, 0.25, 0.03], { gravity: -12, drag: 0.8, hold: 0.2 });
    }
    // smoke column
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2;
      tmpDir.set(Math.cos(a), rnd(0.1, 1), Math.sin(a)).normalize();
      tmpV.copy(center).addScaledVector(tmpDir, rnd(0.2, 1.5) * scale);
      tmpV2.copy(tmpDir).multiplyScalar(rnd(0.5, 2.2) * scale);
      tmpV2.y += rnd(0.8, 2.4);
      smoke(tmpV.clone(), tmpV2.clone(), rnd(1.4, 3.2), rnd(0.7, 1.3) * scale, rnd(2.5, 4.5) * scale,
        [0.12, 0.1, 0.085], 0.45, { gravity: 0.5, drag: 1.5, fadeIn: 0.15, hold: 0.35 });
    }
    // ground scorch
    if (center.y < 3.5) {
      decal('scorch', new THREE.Vector3(center.x, 0.065, center.z), UP, 4.2 * scale);
    }
  }

  function dash(pos, dir) {
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      tmpV.set(pos.x + Math.cos(a) * 0.35, 0.08 + Math.random() * 0.25, pos.z + Math.sin(a) * 0.35);
      tmpV2.set(Math.cos(a) * rnd(0.8, 2.0), rnd(0.1, 0.5), Math.sin(a) * rnd(0.8, 2.0)).addScaledVector(dir, -rnd(0.5, 2.5));
      smoke(tmpV.clone(), tmpV2.clone(), rnd(0.45, 0.9), rnd(0.4, 0.65), rnd(1.2, 2.0), [0.3, 0.26, 0.2], 0.28, { gravity: 0.1, drag: 2.2, fadeIn: 0.05, hold: 0.3 });
    }
    for (let i = 0; i < 12; i++) {
      tmpV.set(pos.x + rnd(-0.5, 0.5), rnd(0.1, 1.8), pos.z + rnd(-0.5, 0.5));
      tmpV2.copy(dir).multiplyScalar(-rnd(1.0, 4.0));
      tmpV2.y += rnd(-0.2, 0.5);
      glow(tmpV.clone(), tmpV2.clone(), rnd(0.2, 0.45), rnd(0.05, 0.12), 0.01, [0.3, 1.6, 1.9], [0.04, 0.2, 0.28], { gravity: 0, drag: 1.5, hold: 0.2 });
    }
  }

  function burst(pos, opts = {}) {
    // generic celebratory / pickup burst
    const col = opts.color || [0.4, 1.8, 2.1];
    const count = opts.count ?? 14;
    for (let i = 0; i < count; i++) {
      tmpDir.set(rnd(-1, 1), rnd(0, 1), rnd(-1, 1)).normalize();
      tmpV.copy(pos);
      tmpV2.copy(tmpDir).multiplyScalar(rnd(0.6, 2.2));
      glow(tmpV.clone(), tmpV2.clone(), rnd(0.3, 0.7), rnd(0.05, 0.12), 0.01, col, [col[0] * 0.2, col[1] * 0.2, col[2] * 0.2], { gravity: 0.5, drag: 1.8, hold: 0.3 });
    }
  }

  /* ---------------- Update ---------------- */
  function update(dt, time) {
    if (renderer && camera) {
      const h = renderer.domElement.height;
      const f = h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) * 0.5));
      glowPool.mat.uniforms.uScale.value = f;
      smokePool.mat.uniforms.uScale.value = f;
    }
    glowPool.update(dt);
    smokePool.update(dt);

    for (const t of tracers) {
      if (!t.active) continue;
      t.travel += t.speed * dt;
      const headT = t.travel / t.dist;
      if (headT >= 1.0) {
        t.active = false;
        t.mesh.visible = false;
        continue;
      }
      const tailT = Math.max(0, headT - t.segLen / t.dist);
      const len = Math.max(0.05, (headT - tailT) * t.dist);
      tmpV.copy(t.from).addScaledVector(t.dir, tailT * t.dist);
      tmpV2.copy(t.from).addScaledVector(t.dir, headT * t.dist);
      t.mesh.position.copy(tmpV).add(tmpV2).multiplyScalar(0.5);
      t.mesh.scale.set(t.radius, len, t.radius);
      if (headT > 0.85) t.mat.opacity = Math.max(0, (1 - headT) / 0.15) * 0.95;
    }

    for (const f of flashes) {
      if (f.life <= 0) continue;
      f.life -= dt;
      if (f.life <= 0) { f.light.intensity = 0; continue; }
      const k = f.life / f.max;
      f.light.intensity = f.intensity * k * k;
    }

    for (const s of shells) {
      if (!s.active) continue;
      s.life -= dt;
      if (s.life <= 0) { s.active = false; s.mesh.visible = false; continue; }
      if (!s.rest) {
        s.vel.y -= 13 * dt;
        s.mesh.position.addScaledVector(s.vel, dt);
        s.mesh.rotation.x += s.spin.x * dt;
        s.mesh.rotation.y += s.spin.y * dt;
        s.mesh.rotation.z += s.spin.z * dt;
        if (s.mesh.position.y < 0.035) {
          s.mesh.position.y = 0.035;
          if (Math.abs(s.vel.y) > 0.8) {
            s.vel.y = -s.vel.y * 0.32;
            s.vel.x *= 0.55; s.vel.z *= 0.55;
            s.spin.multiplyScalar(0.5);
          } else {
            s.vel.set(0, 0, 0);
            s.spin.set(0, 0, 0);
            s.rest = true;
          }
        }
      }
    }

    for (const r of rings) {
      if (!r.active) continue;
      r.life += dt;
      const t = r.life / r.max;
      if (t >= 1) { r.active = false; r.mesh.visible = false; continue; }
      const s = 0.6 + r.radius * (1 - Math.pow(1 - t, 2.2));
      r.mesh.scale.set(s, s, s);
      r.mat.opacity = 0.75 * (1 - t) * (1 - t);
    }
    for (const fb of fireballs) {
      if (!fb.active) continue;
      fb.life += dt;
      const t = fb.life / fb.max;
      if (t >= 1) { fb.active = false; fb.mesh.visible = false; continue; }
      const s = 0.5 + fb.radius * Math.pow(t, 0.55);
      fb.mesh.scale.setScalar(s);
      fb.mat.opacity = 0.9 * (1 - t);
    }
  }

  return { update, tracer, impact, enemyHit, enemyDeath, explosion, dash, shell, decal, flash, burst, sparks };
}
