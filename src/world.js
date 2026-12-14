// World construction: terrain, outpost, props, lighting, sky and interactables.
import * as THREE from 'three';
import { buildTextures } from './textures.js';

const UP = new THREE.Vector3(0, 1, 0);
const SUN_DIR = new THREE.Vector3(-0.72, 0.17, -0.22).normalize();

/* ------------------------------------------------------------------ */
// Utilities
/* ------------------------------------------------------------------ */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function scaleUV(geo, su, sv) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  uv.needsUpdate = true;
  return geo;
}

function tiledBoxGeo(w, h, d, tile) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const uv = geo.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) {
    for (let v = 0; v < 4; v++) {
      const i = f * 4 + v;
      uv.setXY(i, uv.getX(i) * dims[f][0] / tile, uv.getY(i) * dims[f][1] / tile);
    }
  }
  uv.needsUpdate = true;
  return geo;
}

function makeBanner(title, sub, bg, accent) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 640;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, bg);
  g.addColorStop(0.5, '#1d1316');
  g.addColorStop(1, bg);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 640);
  // cloth folds
  for (let i = 0; i < 6; i++) {
    const x = 20 + i * 42;
    const fg = ctx.createLinearGradient(x, 0, x + 34, 0);
    fg.addColorStop(0, 'rgba(0,0,0,0.28)');
    fg.addColorStop(0.5, 'rgba(255,255,255,0.07)');
    fg.addColorStop(1, 'rgba(0,0,0,0.25)');
    ctx.fillStyle = fg;
    ctx.fillRect(x, 0, 34, 640);
  }
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 16, 224, 608);
  ctx.fillStyle = accent;
  ctx.fillRect(36, 48, 184, 8);
  ctx.fillRect(36, 584, 184, 8);
  // emblem
  ctx.save();
  ctx.translate(128, 190);
  ctx.rotate(Math.PI / 4);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 7;
  ctx.strokeRect(-58, -58, 116, 116);
  ctx.lineWidth = 3;
  ctx.strokeRect(-40, -40, 80, 80);
  ctx.restore();
  ctx.fillStyle = accent;
  ctx.font = '900 78px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Λ', 128, 214);
  // vertical title
  ctx.save();
  ctx.translate(128, 360);
  ctx.rotate(Math.PI / 2);
  ctx.font = '900 68px Orbitron, sans-serif';
  ctx.fillStyle = '#f2e9df';
  ctx.textAlign = 'center';
  ctx.fillText(title, 0, 22);
  ctx.restore();
  ctx.font = '700 22px Rajdhani, sans-serif';
  ctx.fillStyle = accent;
  ctx.textAlign = 'center';
  ctx.fillText(sub, 128, 560);
  // torn bottom edge
  ctx.fillStyle = 'rgba(0,0,0,0)';
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.arc(i * 36, 642, 14 + (i % 3) * 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const SKY_VERT = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = viewMatrix * vec4(cameraPosition + position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_Position.z = gl_Position.w;
}`;

const SKY_FRAG = /* glsl */`
precision highp float;
uniform vec3 uSunDir;
uniform float uTime;
varying vec3 vDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm2(vec2 p) {
  float s = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { s += a * noise2(p); p = m * p; a *= 0.5; }
  return s;
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  float sd = max(dot(d, normalize(uSunDir)), 0.0);

  vec3 zenith = vec3(0.010, 0.028, 0.095);
  vec3 mid = vec3(0.095, 0.085, 0.21);
  vec3 horizon = vec3(0.96, 0.30, 0.115);
  float t = max(h, 0.0);
  vec3 col = mix(horizon, mid, smoothstep(0.0, 0.2, t));
  col = mix(col, zenith, smoothstep(0.12, 0.72, t));

  // warm bloom around the low sun and cool scattering opposite
  col += vec3(1.0, 0.40, 0.14) * pow(sd, 5.0) * 0.40;
  col += vec3(1.0, 0.58, 0.28) * pow(sd, 40.0) * 0.85;
  col += vec3(0.92, 0.35, 0.13) * pow(max(0.0, 1.0 - abs(h) * 4.2), 3.0) * (1.0 - sd) * 0.35;

  // cloud deck
  vec2 cuv = d.xz / (abs(h) + 0.16);
  float c1 = fbm2(cuv * 0.9 + vec2(uTime * 0.006, 3.0));
  float c2 = fbm2(cuv * 2.2 - vec2(uTime * 0.009, 1.5));
  float cloud = smoothstep(0.50, 0.76, c1 + c2 * 0.25) * smoothstep(-0.01, 0.10, h) * (1.0 - smoothstep(0.45, 0.8, h));
  float lit = smoothstep(0.25, 0.95, sd * 0.85 + smoothstep(0.45, 0.8, c2) * 0.55);
  vec3 cloudCol = mix(vec3(0.035, 0.038, 0.085), vec3(0.95, 0.34, 0.13), lit);
  cloudCol = mix(cloudCol, vec3(0.85, 0.62, 0.42), pow(sd, 8.0) * 0.5);
  col = mix(col, cloudCol, cloud * 0.86);

  // sun disc
  float disc = smoothstep(0.99935, 0.99972, sd);
  col += vec3(11.0, 7.0, 3.6) * disc;

  // stars high up
  vec2 sp = floor(d.xz / max(d.y, 0.25) * 170.0);
  float star = step(0.9975, hash21(sp)) * smoothstep(0.25, 0.55, h) * (1.0 - cloud);
  col += vec3(0.55, 0.65, 1.0) * star * 0.7;

  if (h < 0.0) {
    col = mix(col, vec3(0.075, 0.062, 0.075), smoothstep(0.0, -0.22, h));
  }
  col += (hash21(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.004;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

/* ------------------------------------------------------------------ */
// World
/* ------------------------------------------------------------------ */
export function createWorld(scene, renderer) {
  const tex = buildTextures(renderer);
  const shootables = [];
  const colliders = [];
  const animated = { spins: [], pulses: [], flames: [], holos: [], updaters: [] };
  scene.updateMatrixWorld(true);

  /* ---------------- Sky & environment ---------------- */
  const skyUniforms = { uSunDir: { value: SUN_DIR.clone() }, uTime: { value: 0 } };
  const skyMaterial = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthTest: false,
    depthWrite: false,
    fog: false,
  });
  const skyGeo = new THREE.SphereGeometry(1, 48, 24);
  const sky = new THREE.Mesh(skyGeo, skyMaterial);
  sky.frustumCulled = false;
  sky.renderOrder = -1000;
  scene.add(sky);

  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(skyGeo, skyMaterial);
    envSky.frustumCulled = false;
    envScene.add(envSky);
    const rt = pmrem.fromScene(envScene, 0.015, 0.1, 100);
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.5;
    pmrem.dispose();
  } catch (e) {
    console.warn('PMREM environment unavailable', e);
  }

  scene.fog = new THREE.FogExp2(0x6b4a4a, 0.0054);

  const hemi = new THREE.HemisphereLight(0x8fa6e0, 0x4c3a2e, 0.55);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffb07a, 3.1);
  sun.position.copy(SUN_DIR).multiplyScalar(170);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.camera.left = -98;
  sun.shadow.camera.right = 98;
  sun.shadow.camera.top = 98;
  sun.shadow.camera.bottom = -98;
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 360;
  sun.shadow.bias = -0.00025;
  sun.shadow.normalBias = 0.045;
  scene.add(sun);
  scene.add(sun.target);

  const fill = new THREE.DirectionalLight(0x5e7dff, 0.42);
  fill.position.set(70, 45, 60);
  scene.add(fill);

  /* ---------------- Materials ---------------- */
  const mats = {};
  const M = (name, opts, tile = 4) => { const m = new THREE.MeshStandardMaterial(opts); m.userData.tile = tile; mats[name] = m; return m; };

  const concrete = M('concrete', {
    map: tex.concrete.map, normalMap: tex.concrete.normalMap, normalScale: new THREE.Vector2(1.35, 1.35),
    color: 0xd9d2c4, roughness: 0.93, metalness: 0.02, envMapIntensity: 0.35,
  }, 4.5);
  const concreteDark = M('concreteDark', {
    map: tex.concreteDark.map, normalMap: tex.concreteDark.normalMap, normalScale: new THREE.Vector2(1.35, 1.35),
    color: 0xa3adb8, roughness: 0.9, metalness: 0.05, envMapIntensity: 0.45,
  }, 4);
  const panel = M('panel', {
    map: tex.panel.map, normalMap: tex.panel.normalMap, normalScale: new THREE.Vector2(1.5, 1.5),
    color: 0xaab4bd, roughness: 0.5, metalness: 0.72, envMapIntensity: 0.9,
  }, 3);
  const darkMetal = M('darkMetal', {
    map: tex.brushed.map, normalMap: tex.brushed.normalMap, normalScale: new THREE.Vector2(1.0, 1.0),
    color: 0x434d57, roughness: 0.46, metalness: 0.85, envMapIntensity: 0.85,
  }, 2.5);
  const brushed = M('brushed', {
    map: tex.brushed.map, normalMap: tex.brushed.normalMap, normalScale: new THREE.Vector2(1.0, 1.0),
    color: 0xc3ccd5, roughness: 0.33, metalness: 0.92, envMapIntensity: 1.1,
  }, 3);
  const cream = M('cream', {
    map: tex.brushed.map, normalMap: tex.brushed.normalMap, normalScale: new THREE.Vector2(0.8, 0.8),
    color: 0xd8cfbb, roughness: 0.5, metalness: 0.45, envMapIntensity: 0.75,
  }, 3.5);
  const rust = M('rust', {
    map: tex.rust.map, normalMap: tex.rust.normalMap, normalScale: new THREE.Vector2(1.3, 1.3),
    color: 0xcbb8a8, roughness: 0.86, metalness: 0.35, envMapIntensity: 0.4,
  }, 3);
  const rock = M('rock', {
    map: tex.rock.map, normalMap: tex.rock.normalMap, normalScale: new THREE.Vector2(1.5, 1.5),
    color: 0xd6ccbe, roughness: 0.97, metalness: 0.02, envMapIntensity: 0.3,
  }, 6);
  const sand = M('sand', {
    map: tex.sand.map, normalMap: tex.sand.normalMap, normalScale: new THREE.Vector2(1.5, 1.5),
    color: 0xe2caa4, roughness: 1.0, metalness: 0.0, envMapIntensity: 0.25,
  }, 7);
  const asphalt = M('asphalt', {
    map: tex.concreteDark.map, normalMap: tex.concreteDark.normalMap, normalScale: new THREE.Vector2(1.1, 1.1),
    color: 0x5c636d, roughness: 0.88, metalness: 0.08, envMapIntensity: 0.4,
  }, 4);
  const roadLine = M('roadLine', { color: 0xd8cbac, roughness: 0.8, metalness: 0.05, emissive: 0x3a3120, emissiveIntensity: 0.25 }, 2);
  const hazardMat = M('hazard', { map: tex.hazard, roughness: 0.68, metalness: 0.15 }, 2);
  const dishMat = M('dishMat', {
    map: tex.panel.map, normalMap: tex.panel.normalMap, normalScale: new THREE.Vector2(1.0, 1.0),
    color: 0x98a2aa, roughness: 0.36, metalness: 0.88, envMapIntensity: 1.0, side: THREE.DoubleSide,
  }, 3);
  const mountainMat = M('mountain', {
    map: tex.rock.map, normalMap: tex.rock.normalMap, normalScale: new THREE.Vector2(1.2, 1.2),
    color: 0x716a76, roughness: 0.98, metalness: 0.0, envMapIntensity: 0.15,
  }, 20);
  const black = M('black', { color: 0x11151a, roughness: 0.8, metalness: 0.3 }, 2);

  const crateMats = [
    M('crateWarm', { map: tex.panel.map, normalMap: tex.panel.normalMap, color: 0xb4a083, roughness: 0.66, metalness: 0.35, envMapIntensity: 0.6 }, 2),
    M('crateCool', { map: tex.panel.map, normalMap: tex.panel.normalMap, color: 0x7b8b97, roughness: 0.58, metalness: 0.5, envMapIntensity: 0.7 }, 2),
    M('crateRust', { map: tex.rust.map, normalMap: tex.rust.normalMap, color: 0xc9ae90, roughness: 0.8, metalness: 0.3, envMapIntensity: 0.4 }, 2),
  ];

  const corrugatedMats = {
    orange: M('corrOrange', { map: tex.corrugated.map, normalMap: tex.corrugated.normalMap, color: 0xd8783a, roughness: 0.6, metalness: 0.45, envMapIntensity: 0.7 }, 3),
    teal: M('corrTeal', { map: tex.corrugated.map, normalMap: tex.corrugated.normalMap, color: 0x3f9092, roughness: 0.58, metalness: 0.45, envMapIntensity: 0.7 }, 3),
    blue: M('corrBlue', { map: tex.corrugated.map, normalMap: tex.corrugated.normalMap, color: 0x4e6693, roughness: 0.58, metalness: 0.45, envMapIntensity: 0.7 }, 3),
    gray: M('corrGray', { map: tex.corrugated.map, normalMap: tex.corrugated.normalMap, color: 0xb2bcc4, roughness: 0.52, metalness: 0.55, envMapIntensity: 0.8 }, 3),
    dark: M('corrDark', { map: tex.corrugated.map, normalMap: tex.corrugated.normalMap, color: 0x5f6a73, roughness: 0.55, metalness: 0.55, envMapIntensity: 0.75 }, 3),
    rust: M('corrRust', { map: tex.corrugated.map, normalMap: tex.corrugated.normalMap, color: 0xb18463, roughness: 0.72, metalness: 0.4, envMapIntensity: 0.5 }, 3),
  };

  // Emissive practicals
  const emissive = (hex, intensity = 2.6) => new THREE.MeshStandardMaterial({
    color: 0x050708, emissive: hex, emissiveIntensity: intensity, roughness: 0.4, metalness: 0.2,
  });
  const E = {
    cyan: emissive(0x4fe0e6, 2.6),
    cyanSoft: emissive(0x4fe0e6, 1.35),
    amber: emissive(0xff9a3c, 2.7),
    warm: emissive(0xffb468, 3.0),
    red: emissive(0xff3326, 2.8),
    redDim: emissive(0xff3326, 1.3),
    white: emissive(0xfff0d8, 1.8),
  };
  const flameMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(2.6, 1.0, 0.25), transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
  });
  const flameCoreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(4.5, 2.4, 1.0), transparent: true, opacity: 0.9,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
  });

  /* ---------------- Mesh helpers ---------------- */
  function addBox(w, h, d, mat, x, y, z, opts = {}) {
    const tile = opts.tile ?? mat.userData.tile ?? 4;
    const m = new THREE.Mesh(tiledBoxGeo(w, h, d, tile), mat);
    m.position.set(x, y, z);
    m.rotation.set(opts.rx || 0, opts.ry || 0, opts.rz || 0);
    m.castShadow = opts.cast !== false;
    m.receiveShadow = opts.receive !== false;
    scene.add(m);
    if (opts.hit !== false) shootables.push(m);
    return m;
  }

  function addPlane(w, h, mat, x, y, z, opts = {}) {
    const geo = new THREE.PlaneGeometry(w, h);
    if (opts.tile) scaleUV(geo, w / opts.tile, h / opts.tile);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(opts.rx || 0, opts.ry || 0, opts.rz || 0);
    m.castShadow = !!opts.cast;
    m.receiveShadow = !!opts.receive;
    scene.add(m);
    if (opts.hit) shootables.push(m);
    return m;
  }

  function addCyl(rt, rb, h, mat, x, y, z, opts = {}) {
    const seg = opts.seg ?? 20;
    const geo = new THREE.CylinderGeometry(rt, rb, h, seg, 1, !!opts.open);
    if (opts.uv) scaleUV(geo, opts.uv[0], opts.uv[1]);
    else {
      const tile = opts.tile ?? mat.userData.tile ?? 4;
      scaleUV(geo, Math.max(1, Math.PI * (rt + rb) / tile), h / tile);
    }
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (opts.rx) m.rotation.x = opts.rx;
    if (opts.ry) m.rotation.y = opts.ry;
    if (opts.rz) m.rotation.z = opts.rz;
    m.castShadow = opts.cast !== false;
    m.receiveShadow = opts.receive !== false;
    scene.add(m);
    if (opts.hit !== false) shootables.push(m);
    return m;
  }

  function rodBetween(parent, a, b, radius, mat, { seg = 6, hit = false, cast = true } = {}) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const geo = new THREE.CylinderGeometry(radius, radius, len, seg);
    scaleUV(geo, Math.max(1, (2 * Math.PI * radius) / 2.5), len / 2.5);
    const m = new THREE.Mesh(geo, mat);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(UP, dir.clone().normalize());
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    if (hit) shootables.push(m);
    return m;
  }

  function addRod(a, b, radius, mat, opts = {}) {
    return rodBetween(scene, a, b, radius, mat, { hit: true, ...opts });
  }

  function registerGroup(group, { hit = true, cast = true } = {}) {
    group.traverse((o) => {
      if (!o.isMesh) return;
      if (hit) shootables.push(o);
      if (cast) { o.castShadow = true; o.receiveShadow = true; }
    });
    scene.add(group);
  }

  function boxCollider(x, z, w, d, top, y0 = 0) {
    colliders.push({ type: 'box', minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, minY: y0, maxY: top });
  }
  function cylCollider(x, z, r, top, y0 = 0) {
    colliders.push({ type: 'cyl', x, z, r, minY: y0, maxY: top });
  }

  function signMaterial(map, emissiveIntensity = 0.32) {
    return new THREE.MeshStandardMaterial({
      map, roughness: 0.62, metalness: 0.08, emissive: 0xffffff, emissiveMap: map, emissiveIntensity,
    });
  }

  function holoMaterial(map, color = 0xffffff, opacity = 0.9) {
    const m = new THREE.MeshBasicMaterial({
      map, transparent: true, opacity, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: true, fog: false,
    });
    m.color.setRGB(color * 1.35, color * 1.35, color * 1.35);
    const entry = { mat: m, base: opacity, speed: 2.2 + Math.random() * 2.0, phase: Math.random() * 6 };
    animated.holos.push(entry);
    return m;
  }

  function addGlow(color, size, x, y, z, opacity = 0.6) {
    const mat = new THREE.SpriteMaterial({
      map: tex.glow, color: new THREE.Color(color), transparent: true, opacity,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: true,
    });
    mat.color.multiplyScalar(2.2);
    const s = new THREE.Sprite(mat);
    s.position.set(x, y, z);
    s.scale.set(size, size, 1);
    scene.add(s);
    return s;
  }

  function addLightPool(x, z, r, color, opacity = 0.16) {
    const mat = new THREE.MeshBasicMaterial({
      map: tex.glow, color, transparent: true, opacity, blending: THREE.AdditiveBlending,
      depthWrite: false, fog: true,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.055, z);
    m.renderOrder = 2;
    scene.add(m);
    return m;
  }

  /* ---------------- Terrain ---------------- */
  function terrainHeight(x, z) {
    const r = Math.hypot(x, z);
    const t = THREE.MathUtils.smoothstep(r, 84, 150);
    if (t <= 0) return 0;
    const big = fbmLocal(x * 0.011 + 2.3, z * 0.011 + 1.7, 83, 4, 4);
    const med = fbmLocal(x * 0.032 + 0.4, z * 0.032 + 0.4, 43, 5, 3);
    return t * (10 + big * 26 + (med - 0.5) * 7);
  }
  function fbmLocal(u, v, seed, freq, oct) {
    let s = 0, a = 1, n = 0, f = freq;
    for (let i = 0; i < oct; i++) {
      s += a * vn(u * f, v * f, f, seed + i * 131);
      n += a; a *= 0.5; f *= 2;
    }
    return s / n;
  }
  function hashL(x, y, seed) {
    let h = (x | 0) * 374761393 + (y | 0) * 668265263 + seed * 2147483647;
    h = (h ^ (h >>> 13)) * 1274126177;
    h = h ^ (h >>> 16);
    return ((h >>> 0) % 100000) / 100000;
  }
  function vn(x, y, period, seed) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const fx = x - xi, fy = y - yi;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const x0 = ((xi % period) + period) % period, x1 = (x0 + 1) % period;
    const y0 = ((yi % period) + period) % period, y1 = (y0 + 1) % period;
    const a = hashL(x0, y0, seed), b = hashL(x1, y0, seed), c = hashL(x0, y1, seed), d = hashL(x1, y1, seed);
    const top = a + (b - a) * sx, bot = c + (d - c) * sx;
    return top + (bot - top) * sy;
  }

  const groundGeo = new THREE.PlaneGeometry(640, 640, 128, 128);
  groundGeo.rotateX(-Math.PI / 2);
  {
    const pos = groundGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setY(i, terrainHeight(pos.getX(i), pos.getZ(i)));
    }
    pos.needsUpdate = true;
    groundGeo.computeVertexNormals();
    scaleUV(groundGeo, 640 / 7, 640 / 7);
  }
  const ground = new THREE.Mesh(groundGeo, sand);
  ground.receiveShadow = true;
  scene.add(ground);
  shootables.push(ground);

  // Distant mountains ring
  {
    const rng = mulberry32(2024);
    const count = 26;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (rng() - 0.5) * 0.16;
      const r = 205 + rng() * 95;
      const radius = 38 + rng() * 45;
      const height = 42 + rng() * 80;
      const geo = new THREE.ConeGeometry(radius, height, 7 + Math.floor(rng() * 3), 3);
      const pos = geo.attributes.position;
      for (let v = 0; v < pos.count; v++) {
        const yy = pos.getY(v);
        const k = 1 + (hashL(v, i, 5) - 0.5) * 0.35 * (yy < height * 0.3 ? 1 : 0.4);
        pos.setX(v, pos.getX(v) * k);
        pos.setZ(v, pos.getZ(v) * k);
        if (yy > height * 0.3) pos.setY(v, yy + (hashL(v, i, 9) - 0.5) * height * 0.08);
      }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, mountainMat);
      const h = terrainHeight(Math.cos(a) * 120, Math.sin(a) * 120);
      m.position.set(Math.cos(a) * r, h + height / 2 - 12, Math.sin(a) * r);
      m.rotation.y = rng() * Math.PI;
      m.scale.set(0.8 + rng() * 0.7, 0.85 + rng() * 0.45, 0.8 + rng() * 0.7);
      m.receiveShadow = false;
      m.castShadow = false;
      scene.add(m);
    }
  }

  /* ---------------- Roads & plaza ---------------- */
  function roadPlane(w, len, x, z) {
    const geo = new THREE.PlaneGeometry(w, len);
    scaleUV(geo, w / 5, len / 5);
    const m = new THREE.Mesh(geo, asphalt);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.032, z);
    m.receiveShadow = true;
    scene.add(m);
    shootables.push(m);
    return m;
  }
  roadPlane(8.5, 40, 0, 42);
  roadPlane(8.5, 40, 0, -42);
  roadPlane(8, 48, 46, 0);
  roadPlane(8, 48, -46, 0);
  roadPlane(6, 14, -60, -10);
  roadPlane(6, 10, 56, -7);
  roadPlane(8, 26, 0, -33);

  // lane dashes
  {
    const dashMat = roadLine;
    for (const z of [30, 38, 46, 54, -30, -38, -46, -54, -62]) {
      addBox(0.16, 0.012, 3.0, dashMat, 0, 0.048, z, { hit: false, cast: false, receive: false });
    }
    for (const x of [-30, -38, -46, -54, -62, 30, 38, 46, 54, 62]) {
      addBox(3.0, 0.012, 0.16, dashMat, x, 0.048, 0, { hit: false, cast: false, receive: false });
    }
    // crosswalk at plaza south entry
    for (let i = 0; i < 6; i++) {
      addBox(0.55, 0.012, 2.8, dashMat, -2.6 + i * 1.04, 0.05, 23.5, { hit: false, cast: false, receive: false });
    }
  }

  // plaza paving disc
  {
    const geo = new THREE.CircleGeometry(23, 64);
    geo.rotateX(-Math.PI / 2);
    scaleUV(geo, 23 / 2.3, 23 / 2.3);
    const m = new THREE.Mesh(geo, concreteDark);
    m.position.y = 0.026;
    m.receiveShadow = true;
    scene.add(m);
    shootables.push(m);
    const ringGeo = new THREE.RingGeometry(21.2, 21.55, 96);
    const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.28, 0.1), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    scene.add(ring);
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(20.4, 20.55, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.08, 0.3, 0.32), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring2.rotation.x = -Math.PI / 2;
    ring2.position.y = 0.052;
    scene.add(ring2);
  }

  /* ---------------- Generic prop builders ---------------- */
  const rng = mulberry32(7719);

  function addBarrier(x, z, axis = 'x', beacon = true) {
    const alongX = axis === 'x';
    const bw = alongX ? 4.2 : 0.98, bd = alongX ? 0.98 : 4.2;
    addBox(bw, 0.28, bd, concreteDark, x, 0.14, z, { tile: 2.5 });
    addBox(alongX ? 4.0 : 0.64, 0.86, alongX ? 0.64 : 4.0, concrete, x, 0.7, z, { tile: 2.2 });
    addBox(alongX ? 4.0 : 0.52, 0.17, alongX ? 0.52 : 4.0, concreteDark, x, 1.2, z, { tile: 2 });
    boxCollider(x, z, alongX ? 4.0 : 0.8, alongX ? 0.8 : 4.0, 1.3);
    const stripeMat = signMaterial(tex.hazard, 0.06);
    stripeMat.color.setHex(0x9a9a9a);
    if (alongX) {
      addPlane(1.6, 0.32, stripeMat, x, 0.78, z + 0.335, { hit: false });
      addPlane(1.6, 0.32, stripeMat, x, 0.78, z - 0.335, { hit: false, ry: Math.PI });
    } else {
      addPlane(1.6, 0.32, stripeMat, x + 0.335, 0.78, z, { hit: false, ry: Math.PI / 2 });
      addPlane(1.6, 0.32, stripeMat, x - 0.335, 0.78, z, { hit: false, ry: -Math.PI / 2 });
    }
    if (beacon) {
      addBox(0.2, 0.08, 0.2, E.amber, x, 1.32, z, { hit: false, cast: false });
    }
  }

  function addCrate(x, z, size = 1.8, y = 0, idx = 0, ry = 0) {
    const mat = crateMats[idx % crateMats.length];
    addBox(size, size, size, mat, x, y + size / 2, z, { tile: 2, ry });
    addBox(size + 0.03, 0.1, size + 0.03, darkMetal, x, y + size * 0.76, z, { tile: 1.5, hit: true, ry });
    addBox(size * 0.92, 0.12, 0.12, darkMetal, x, y + size * 0.5, z + size / 2 + 0.01, { hit: true, ry });
    boxCollider(x, z, size, size, y + size, y);
  }

  function addContainer(x, z, axis, mat, signTex, baseY = 0, signSide = 1) {
    const L = 11, W = 2.8, H = 2.6;
    const alongX = axis === 'x';
    const w = alongX ? L : W, d = alongX ? W : L;
    const yc = baseY + H / 2;
    addBox(w, H, d, mat, x, yc, z, { tile: 3 });
    const postW = 0.16;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      addBox(postW, H + 0.06, postW, darkMetal, x + sx * (w / 2 - 0.07), yc, z + sz * (d / 2 - 0.07), { tile: 1.5 });
    }
    const railMat = darkMetal;
    if (alongX) {
      for (const sz of [-1, 1]) for (const yy of [baseY + 0.08, baseY + H - 0.08]) {
        addBox(L + 0.04, 0.15, 0.16, railMat, x, yy, z + sz * (d / 2 - 0.04), { tile: 1.5 });
      }
      for (const sx of [-1, 1]) for (const yy of [baseY + 0.08, baseY + H - 0.08]) {
        addBox(0.16, 0.15, W + 0.04, railMat, x + sx * (w / 2 - 0.04), yy, z, { tile: 1.5 });
      }
    } else {
      for (const sx of [-1, 1]) for (const yy of [baseY + 0.08, baseY + H - 0.08]) {
        addBox(0.16, 0.15, L + 0.04, railMat, x + sx * (w / 2 - 0.04), yy, z, { tile: 1.5 });
      }
      for (const sz of [-1, 1]) for (const yy of [baseY + 0.08, baseY + H - 0.08]) {
        addBox(W + 0.04, 0.15, 0.16, railMat, x, yy, z + sz * (d / 2 - 0.04), { tile: 1.5 });
      }
    }
    if (signTex) {
      const sm = signMaterial(signTex, 0.28);
      const sy = baseY + 1.38;
      if (alongX) {
        addPlane(6.2, 2.07, sm, x, sy, z + signSide * (d / 2 + 0.035), { ry: signSide > 0 ? 0 : Math.PI, hit: false });
      } else {
        addPlane(6.2, 2.07, sm, x + signSide * (w / 2 + 0.035), sy, z, { ry: signSide > 0 ? Math.PI / 2 : -Math.PI / 2, hit: false });
      }
    }
    boxCollider(x, z, w, d, baseY + H, baseY);
  }

  function addRock(x, z, r, seed = 1, solid = true) {
    const geo = new THREE.IcosahedronGeometry(r, 2);
    const pos = geo.attributes.position;
    const rr = mulberry32(seed * 7919 + 13);
    const sx = 0.8 + rr() * 0.5, sy = 0.62 + rr() * 0.35, sz = 0.8 + rr() * 0.5;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
      const n = 1 + (Math.sin(vx * 1.7 + seed) * Math.cos(vz * 1.3 + seed * 2.1) * 0.14) + (hashL(i, seed, 3) - 0.5) * 0.07;
      pos.setXYZ(i, vx * n, vy * n, vz * n);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, rock);
    m.scale.set(sx, sy, sz);
    m.position.set(x, r * sy * 0.28, z);
    m.rotation.set(rr() * 0.3, rr() * Math.PI * 2, rr() * 0.2);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    shootables.push(m);
    if (solid) cylCollider(x, z, r * 0.68 * Math.min(sx, sz), r * sy);
    return m;
  }

  function addCylinderTank(x, z, r, h, y0, nameTex, side = 'front') {
    addCyl(r, r, h, cream, x, y0 + h / 2, z, { seg: 28, tile: 4 });
    const base = addCyl(r + 0.45, r + 0.6, 0.5, concreteDark, x, y0 + 0.25, z, { seg: 28, tile: 3 });
    base.castShadow = true;
    for (const yy of [h * 0.28, h * 0.72]) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(r + 0.06, 0.11, 8, 40), darkMetal);
      band.rotation.x = Math.PI / 2;
      band.position.set(x, y0 + yy, z);
      band.castShadow = true;
      scene.add(band);
      shootables.push(band);
    }
    const hazBand = addCyl(r + 0.03, r + 0.03, 0.55, hazardMat, x, y0 + 1.15, z, { seg: 28, uv: [9, 1], hit: false });
    hazBand.castShadow = false;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), cream);
    cap.scale.y = 0.42;
    cap.position.set(x, y0 + h, z);
    cap.castShadow = true;
    cap.receiveShadow = true;
    scene.add(cap);
    shootables.push(cap);
    const top = new THREE.Mesh(new THREE.TorusGeometry(r + 0.02, 0.12, 8, 40), darkMetal);
    top.rotation.x = Math.PI / 2;
    top.position.set(x, y0 + h, z);
    scene.add(top);
    shootables.push(top);
    const sign = signMaterial(nameTex, 0.25);
    if (side === 'front') addPlane(3.8, 1.9, sign, x, y0 + h * 0.55, z + r + 0.05, { hit: false });
    else if (side === 'west') addPlane(3.8, 1.9, sign, x - r - 0.05, y0 + h * 0.55, z, { ry: -Math.PI / 2, hit: false });
    else addPlane(3.8, 1.9, sign, x + r + 0.05, y0 + h * 0.55, z, { ry: Math.PI / 2, hit: false });
    cylCollider(x, z, r + 0.2, y0 + h);
  }

  function addLightPole(x, z, ax, az) {
    addCyl(0.1, 0.14, 6.6, darkMetal, x, 3.3, z, { seg: 8 });
    boxCollider(x, z, 0.35, 0.35, 6.6);
    const ampMat = darkMetal;
    addBox(ax !== 0 ? 1.5 : 0.09, 0.09, az !== 0 ? 1.5 : 0.09, ampMat, x + ax * 0.75, 6.5, z + az * 0.75, { hit: true });
    const lx = x + ax * 1.4, lz = z + az * 1.4;
    addBox(0.55, 0.1, 0.3, E.warm, lx, 6.4, lz, { hit: false, cast: false, ry: ax !== 0 ? 0 : Math.PI / 2 });
    addGlow(0xffb36a, 2.6, lx, 6.3, lz, 0.5);
    addLightPool(lx, lz, 4.6, 0xffa45c, 0.17);
  }

  function addFloodMast(x, z) {
    addCyl(0.16, 0.24, 9.5, darkMetal, x, 4.75, z, { seg: 8 });
    addBox(1.8, 0.2, 0.5, darkMetal, x, 9.6, z, { hit: true });
    for (const dx of [-0.55, 0.55]) {
      addBox(0.55, 0.36, 0.16, E.white, x + dx, 9.4, z, { hit: false, cast: false });
      addGlow(0xffe2b8, 2.4, x + dx, 9.35, z, 0.55);
    }
    boxCollider(x, z, 0.45, 0.45, 9.6);
    addLightPool(x, z, 6.2, 0xffd0a0, 0.13);
  }

  function addFlag(x, y, z, w, h, texture, ry = 0) {
    const mat = new THREE.MeshStandardMaterial({
      map: texture, roughness: 0.9, metalness: 0.0, side: THREE.DoubleSide,
      emissive: 0xffffff, emissiveMap: texture, emissiveIntensity: 0.12,
    });
    const m = addPlane(w, h, mat, x, y, z, { ry, hit: false });
    m.renderOrder = 1;
    return m;
  }

  function addFlame(x, y, z, scale = 1, lightIntensity = 120, distance = 40) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    const outerGeo = new THREE.ConeGeometry(0.95 * scale, 3.8 * scale, 10, 1, true);
    outerGeo.translate(0, 1.9 * scale, 0);
    const outer = new THREE.Mesh(outerGeo, flameMat);
    group.add(outer);
    const innerGeo = new THREE.ConeGeometry(0.45 * scale, 2.1 * scale, 8, 1, true);
    innerGeo.translate(0, 1.05 * scale, 0);
    const inner = new THREE.Mesh(innerGeo, flameCoreMat);
    group.add(inner);
    scene.add(group);
    addGlow(0xff8a3c, 5.2 * scale, x, y + 1.6 * scale, z, 0.6);
    const light = new THREE.PointLight(0xff8238, lightIntensity, distance, 2);
    light.position.set(x, y + 1.8 * scale, z);
    scene.add(light);
    animated.flames.push({ obj: group, base: 1, sx: 1, sz: 1, speed: 7 + Math.random() * 4, phase: Math.random() * 9, light, intensity: lightIntensity });
    return group;
  }

  /* ---------------- Terminal kiosks ---------------- */
  const terminals = [];
  function buildKiosk(id, x, z, title, titleEn, holdTime, initialMode, markerColor) {
    const phase = terminals.length * 2.1;
    addBox(2.1, 0.2, 1.1, concreteDark, x, 0.1, z, { tile: 1.5 });
    addBox(1.85, 1.0, 0.85, darkMetal, x, 0.62, z, { tile: 1.5 });
    boxCollider(x, z, 2.0, 0.95, 2.6);
    addBox(1.72, 1.05, 0.3, darkMetal, x, 1.46, z + 0.28, { tile: 1.5 });
    addBox(1.85, 0.09, 0.56, darkMetal, x, 0.985, z + 0.48, { tile: 1.2, hit: true });
    addBox(1.2, 0.05, 0.32, black, x, 1.04, z + 0.5, { tile: 1, hit: false });
    // side accent strips (per-terminal material)
    const accentMat = emissive(markerColor, 2.4);
    addBox(0.07, 0.75, 0.07, accentMat, x - 0.9, 0.65, z + 0.4, { hit: false, cast: false });
    addBox(0.07, 0.75, 0.07, accentMat, x + 0.9, 0.65, z + 0.4, { hit: false, cast: false });

    const screenMat = new THREE.MeshBasicMaterial({
      map: tex.holoOnline, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: true, fog: false,
    });
    screenMat.color.setRGB(1.4, 1.4, 1.4);
    const screen = addPlane(1.42, 0.78, screenMat, x, 1.52, z + 0.435, { hit: false });
    screen.renderOrder = 3;

    const holoMat = new THREE.MeshBasicMaterial({
      map: tex.holoOnline, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: true, fog: false,
    });
    holoMat.color.setRGB(1.35, 1.35, 1.35);
    const holo = addPlane(2.25, 1.12, holoMat, x, 2.85, z + 0.18, { hit: false });
    holo.renderOrder = 4;
    animated.holos.push({ mat: holoMat, base: 0.8, speed: 2.9 + phase * 0.2, phase });

    addCyl(0.035, 0.05, 1.7, darkMetal, x - 0.8, 1.72, z - 0.2, { seg: 6 });
    addBox(0.16, 0.12, 0.16, E.red, x - 0.8, 2.62, z - 0.2, { hit: false, cast: false });

    addGlow(markerColor, 2.6, x, 2.7, z + 0.3, 0.35);
    const light = new THREE.PointLight(markerColor, 34, 10, 2);
    light.position.set(x, 2.3, z + 1.4);
    scene.add(light);

    const modeColors = { online: 0x62e3e8, warn: 0xffb14d, offline: 0xff5548 };
    const term = {
      id, title, titleEn, holdTime,
      position: new THREE.Vector3(x, 1.5, z),
      radius: 3.5,
      active: false,
      completed: false,
      progress: 0,
      mode: initialMode,
      screenMat, holoMat, accentMat, light, phase,
      baseLight: 34,
      setMode(mode) {
        const map = mode === 'offline' ? tex.holoOffline : mode === 'warn' ? tex.holoWarning : tex.holoOnline;
        screenMat.map = map; holoMat.map = map;
        screenMat.needsUpdate = true; holoMat.needsUpdate = true;
        const c = modeColors[mode] || 0x62e3e8;
        accentMat.emissive.setHex(c);
        light.color.setHex(c);
        term.mode = mode;
      },
      setActive(v) {
        term.active = v;
        if (v && term.mode === 'offline') term.setMode('online');
        if (!v && !term.completed) term.setMode('offline');
      },
      setCompleted(v) {
        term.completed = v;
        if (v) { term.setMode('online'); term.active = true; }
      },
    };
    term.setMode(initialMode);
    terminals.push(term);
    return term;
  }

  const termA = buildKiosk('hackA', -51.5, -14.2, '破解通讯终端', 'SLICE COMMS UPLINK', 1.8, 'online', 0x5fe0e6);
  termA.active = true;
  const termB = buildKiosk('hackB', 50.5, -7.5, '接管精炼控制', 'SEIZE REFINERY CONTROL', 1.8, 'online', 0xffb054);
  termB.active = true;
  const termC = buildKiosk('coreC', 4.5, -52, '接入指挥核心', 'UPLINK CITADEL CORE', 2.2, 'offline', 0xff5548);
  termC.active = false;

  /* ---------------- Skyline landmark: Relay pylon ---------------- */
  {
    addBox(8.8, 0.35, 8.8, concreteDark, 0, 0.175, 0, { tile: 3 });
    addBox(7.2, 1.1, 7.2, concrete, 0, 0.9, 0, { tile: 3 });
    boxCollider(0, 0, 7.4, 7.4, 12.5);
    addCyl(2.35, 2.5, 10.2, panel, 0, 6.55, 0, { seg: 24, tile: 3 });
    addCyl(2.62, 2.62, 0.5, darkMetal, 0, 1.7, 0, { seg: 24, tile: 2 });
    addCyl(2.52, 2.52, 0.4, darkMetal, 0, 4.7, 0, { seg: 24, tile: 2 });
    addCyl(2.52, 2.52, 0.4, darkMetal, 0, 8.7, 0, { seg: 24, tile: 2 });
    for (const a of [0.7, 2.27, 3.84, 5.41]) {
      const dx = Math.cos(a) * 2.46, dz = Math.sin(a) * 2.46;
      addBox(0.24, 8.2, 0.14, E.cyan, dx, 6.6, dz, { hit: false, cast: false, ry: Math.PI / 2 - a });
    }
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.13, 8, 64), E.cyan);
    ringA.rotation.x = Math.PI / 2;
    ringA.position.y = 9.4;
    scene.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(6.1, 0.08, 8, 64), E.cyanSoft);
    ringB.rotation.x = Math.PI / 2 + 0.16;
    ringB.position.y = 12.3;
    scene.add(ringB);
    animated.spins.push({ obj: ringA, axis: 'y', base: 0, speed: 0.35 });
    animated.spins.push({ obj: ringB, axis: 'y', base: 0.4, speed: -0.22 });
    addCyl(0.18, 0.7, 10.4, darkMetal, 0, 16.9, 0, { seg: 10 });
    addCyl(0.12, 0.12, 6.5, darkMetal, -1.4, 15.2, 0, { seg: 6, rz: 0.5, hit: false });
    addCyl(0.12, 0.12, 6.5, darkMetal, 1.4, 15.2, 0, { seg: 6, rz: -0.5, hit: false });
    const beacon = addBox(0.42, 0.42, 0.42, E.red, 0, 22.3, 0, { hit: false, cast: false });
    addGlow(0xff4a35, 3.4, 0, 22.3, 0, 0.65);
    addBox(0.6, 0.25, 0.6, darkMetal, 0, 21.95, 0, { hit: false });
    // floating hologram ring / shards
    const holoRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.035, 6, 48),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 1.0, 1.1), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
    );
    holoRing.position.set(0, 14.5, 0);
    holoRing.rotation.x = Math.PI / 2 - 0.5;
    scene.add(holoRing);
    animated.spins.push({ obj: holoRing, axis: 'z', base: 0, speed: 0.5 });
    const ringLight = new THREE.PointLight(0x56dce4, 90, 28, 2);
    ringLight.position.set(0, 7.5, 0);
    scene.add(ringLight);
    const pool = addLightPool(0, 0, 10.5, 0x3fc4cc, 0.11);
    pool.position.y = 0.06;
  }

  /* ---------------- Entry gate & LZ ---------------- */
  {
    const gateZ = 60;
    for (const sx of [-1, 1]) {
      addBox(2.2, 8.8, 2.2, concrete, sx * 8.5, 4.4, gateZ, { tile: 3 });
      boxCollider(sx * 8.5, gateZ, 2.2, 2.2, 8.8);
      addBox(2.7, 0.35, 2.7, darkMetal, sx * 8.5, 8.97, gateZ, { tile: 2 });
      addBox(0.14, 4.8, 0.36, E.cyan, sx * 7.36, 4.2, gateZ + 0.95, { hit: false, cast: false });
      addBox(0.16, 0.16, 0.35, E.red, sx * 8.5, 9.4, gateZ + 1.0, { hit: false, cast: false });
      addGlow(0xff4d3a, 1.8, sx * 8.5, 9.4, gateZ + 1.0, 0.55);
    }
    addBox(19.2, 2.5, 2.2, panel, 0, 9.1, gateZ, { tile: 3 });
    addPlane(15.6, 3.9, signMaterial(tex.signs.gate, 0.5), 0, 9.3, gateZ + 1.13, { hit: true });
    addBox(16.4, 0.1, 0.2, E.amber, 0, 7.9, gateZ + 1.18, { hit: false, cast: false });
    addGlow(0xffa44f, 5.5, 0, 8.0, gateZ + 1.4, 0.28);

    // perimeter walls flanking the gate
    for (const sx of [-1, 1]) {
      addBox(20.5, 3.1, 0.75, concrete, sx * 20.0, 1.55, gateZ, { tile: 3 });
      addBox(20.5, 0.22, 1.0, concreteDark, sx * 20.0, 3.2, gateZ, { tile: 2.5 });
      boxCollider(sx * 20.0, gateZ, 20.5, 0.8, 3.2);
      for (const k of [0, 0.33, 0.66]) {
        const wx = sx * (11 + k * 8.5);
        addBox(3.4, 0.55, 0.82, darkMetal, wx, 2.4, gateZ, { tile: 2, hit: true });
        addPlane(2.7, 0.45, signMaterial(tex.signs.warning[0], 0.1), wx, 2.4, gateZ + 0.43, { hit: false });
      }
      addBox(0.8, 3.8, 0.8, concreteDark, sx * 30.4, 1.9, gateZ, { tile: 2.5 });
      boxCollider(sx * 30.4, gateZ, 0.8, 0.8, 3.8);
    }
  }

  // Landing pad
  {
    const padC = addCyl(11.7, 11.95, 0.18, concreteDark, 0, 0.09, 37, { seg: 64, tile: 3 });
    padC.castShadow = false;
    const ringMat = new THREE.MeshStandardMaterial({ map: tex.hazard, roughness: 0.65, metalness: 0.15 });
    const ring = new THREE.Mesh(new THREE.RingGeometry(9.3, 10.9, 64), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.19, 37);
    ring.receiveShadow = true;
    ring.material.map.needsUpdate = true;
    scene.add(ring);
    ring.geometry.attributes.uv.array.forEach((v, i, arr) => { arr[i] = v * 6; });
    ring.geometry.attributes.uv.needsUpdate = true;
    const letterMat = new THREE.MeshBasicMaterial({ map: tex.groundLZ, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const letter = addPlane(6.4, 6.4, letterMat, 0, 0.2, 38, { rx: -Math.PI / 2, hit: false });
    letter.renderOrder = 2;
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const lx = Math.cos(a) * 11.45, lz = 37 + Math.sin(a) * 11.45;
      addCyl(0.11, 0.14, 0.36, i % 3 === 0 ? E.cyan : E.amber, lx, 0.32, lz, { seg: 6, hit: false, cast: false });
    }
    const lzLight = new THREE.PointLight(0xffb066, 45, 22, 2);
    lzLight.position.set(0, 2.2, 37);
    scene.add(lzLight);
    addGlow(0xffb066, 4.0, 0, 1.0, 37, 0.22);
  }

  // Dropship (grounded, hero prop next to the pad)
  {
    const g = new THREE.Group();
    g.position.set(-18.5, 0.02, 34);
    const hullMat = new THREE.MeshStandardMaterial({
      map: tex.panel.map, normalMap: tex.panel.normalMap, color: 0x707b85,
      roughness: 0.42, metalness: 0.8, envMapIntensity: 1.0,
    });
    const hullDark = darkMetal;
    const hullLight = new THREE.MeshStandardMaterial({
      map: tex.panel.map, normalMap: tex.panel.normalMap, color: 0xa48e72,
      roughness: 0.5, metalness: 0.6, envMapIntensity: 0.9,
    });
    const addPart = (geo, mat, px, py, pz, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(px, py, pz);
      m.rotation.set(rx, ry, rz);
      g.add(m);
      return m;
    };
    const fuselage = new THREE.CylinderGeometry(2.05, 2.4, 8.4, 18, 1, false);
    scaleUV(fuselage, 4, 3);
    addPart(fuselage, hullMat, 0, 2.65, 0.4, Math.PI / 2, 0, 0);
    const nose = new THREE.ConeGeometry(2.05, 3.4, 18, 1, false);
    scaleUV(nose, 4, 2);
    addPart(nose, hullMat, 0, 2.65, -5.5, -Math.PI / 2, 0, 0);
    addPart(new THREE.BoxGeometry(3.6, 0.3, 2.8), hullDark, 0, 3.2, 5.0);
    addPart(new THREE.BoxGeometry(1.2, 1.8, 2.4), hullMat, 0, 4.4, 5.2);
    // wings
    const wing = new THREE.BoxGeometry(14.5, 0.24, 3.8);
    scaleUV(wing, 4, 2);
    addPart(wing, hullMat, 0, 2.45, 0.9);
    for (const sx of [-1, 1]) {
      addPart(new THREE.BoxGeometry(2.6, 0.2, 2.2), hullLight, sx * 5.4, 2.5, 2.9);
      const pod = new THREE.CylinderGeometry(0.78, 0.9, 3.8, 14);
      scaleUV(pod, 3, 2);
      addPart(pod, hullDark, sx * 5.6, 2.25, 2.1, Math.PI / 2, 0, 0);
      addPart(new THREE.CylinderGeometry(0.62, 0.7, 0.5, 14), E.cyanSoft, sx * 5.6, 2.25, 4.1, Math.PI / 2, 0, 0);
      // landing gear
      addPart(new THREE.BoxGeometry(0.22, 1.0, 0.22), hullDark, sx * 2.1, 0.55, 1.4);
      addPart(new THREE.BoxGeometry(0.3, 0.15, 3.6), hullDark, sx * 2.1, 0.08, 1.4);
      addPart(new THREE.BoxGeometry(0.22, 1.0, 0.22), hullDark, sx * 2.0, 0.55, -2.4);
      addPart(new THREE.BoxGeometry(0.3, 0.15, 2.2), hullDark, sx * 2.0, 0.08, -2.4);
      // side stripes
      addPart(new THREE.BoxGeometry(0.06, 0.32, 7.2), E.amber, sx * 2.33, 3.15, 0.3);
      // cockpit
    }
    addPart(new THREE.BoxGeometry(2.3, 0.95, 2.2), hullDark, 0, 4.05, -2.9, -0.15, 0, 0);
    addPart(new THREE.BoxGeometry(1.9, 0.55, 0.12), E.cyanSoft, 0, 4.1, -4.02, -0.15, 0, 0);
    addPart(new THREE.BoxGeometry(2.6, 0.12, 0.3), hullLight, 0, 4.5, -1.9);
    registerGroup(g);
    boxCollider(-18.5, 34, 15.0, 14.5, 5.6);
    addGlow(0x4fe0e6, 3.2, -18.5 - 5.6, 2.3, 38.1, 0.5);
    addGlow(0x4fe0e6, 3.2, -18.5 + 5.6, 2.3, 38.1, 0.5);
    const shipLight = new THREE.PointLight(0x4fd8e6, 30, 14, 2);
    shipLight.position.set(-18.5, 2.6, 40.5);
    scene.add(shipLight);
  }

  /* ---------------- Zone A: Comms Array ---------------- */
  {
    // main building
    addBox(26, 7, 15, concrete, -61, 3.5, -27, { tile: 4 });
    boxCollider(-61, -27, 26, 15, 7.2);
    addBox(27.2, 0.4, 16.2, concreteDark, -61, 7.2, -27, { tile: 3.5 });
    // parapet
    addBox(27.2, 0.55, 0.35, concreteDark, -61, 7.62, -19.35, { tile: 3 });
    addBox(27.2, 0.55, 0.35, concreteDark, -61, 7.62, -34.65, { tile: 3 });
    addBox(0.35, 0.55, 16.2, concreteDark, -74.45, 7.62, -27, { tile: 3 });
    addBox(0.35, 0.55, 16.2, concreteDark, -47.55, 7.62, -27, { tile: 3 });
    // front pilasters
    for (const px of [-73, -68.5, -54.5, -49.8]) {
      addBox(0.9, 6.8, 0.42, concreteDark, px, 3.45, -19.38, { tile: 3 });
    }
    // door
    addBox(4.9, 5.2, 0.32, darkMetal, -61, 2.6, -19.4, { tile: 2 });
    addBox(4.0, 4.5, 0.16, black, -61, 2.25, -19.52, { tile: 2 });
    addBox(0.07, 4.5, 0.12, darkMetal, -61, 2.25, -19.6, { hit: true });
    addBox(0.13, 4.6, 0.18, E.cyan, -63.05, 2.35, -19.56, { hit: false, cast: false });
    addBox(0.13, 4.6, 0.18, E.cyan, -58.95, 2.35, -19.56, { hit: false, cast: false });
    addBox(4.2, 0.13, 0.18, E.cyan, -61, 4.65, -19.56, { hit: false, cast: false });
    // zone sign
    addPlane(8.4, 2.95, signMaterial(tex.signs.zoneA, 0.5), -61, 5.7, -19.18, { hit: true });
    addGlow(0x58dce4, 4.4, -61, 5.4, -18.7, 0.2);
    // windows + frames
    const winFrame = (x, y, z, side = 'front') => {
      if (side === 'front') {
        addBox(1.95, 1.35, 0.14, darkMetal, x, y, z, { tile: 1.5, hit: false });
        addBox(1.6, 1.0, 0.08, E.warm, x, y, z + 0.08, { hit: false, cast: false });
      } else {
        addBox(0.14, 1.35, 1.95, darkMetal, x, y, z, { tile: 1.5, hit: false });
        addBox(0.08, 1.0, 1.6, E.cyanSoft, x + 0.08, y, z, { hit: false, cast: false });
      }
    };
    winFrame(-70.4, 3.6, -19.42);
    winFrame(-66.6, 3.6, -19.42);
    winFrame(-52.6, 3.8, -19.42);
    winFrame(-55.7, 1.9, -19.42);
    winFrame(-47.94, 3.6, -23, 'east');
    winFrame(-47.94, 3.6, -28, 'east');
    // holo panel near door
    const hp = addPlane(1.9, 0.95, holoMaterial(tex.holoOnline, 0.8, 0.85), -56.4, 5.6, -19.16, { hit: false });
    hp.renderOrder = 3;
    // annex
    addBox(8, 4, 10, concreteDark, -77.5, 2, -27, { tile: 3.5 });
    boxCollider(-77.5, -27, 8, 10, 4);
    addBox(8.6, 0.3, 10.6, concrete, -77.5, 4.15, -27, { tile: 3 });
    addBox(2.2, 2.1, 1.8, panel, -77, 5.35, -29, { tile: 2 });
    addBox(1.8, 1.6, 1.6, panel, -75, 5.1, -25, { tile: 2 });
    // front generator
    addBox(4.2, 2.2, 2.4, panel, -45.2, 1.1, -23.5, { tile: 2 });
    boxCollider(-45.2, -23.5, 4.2, 2.4, 2.2);
    for (let i = 0; i < 4; i++) addBox(0.1, 1.4, 0.02, black, -46.7 + i * 0.32, 1.15, -22.27, { hit: false, cast: false });
    addBox(0.16, 0.12, 0.16, E.amber, -43.6, 1.9, -22.25, { hit: false, cast: false });
    addGlow(0xff9b42, 1.6, -43.6, 1.9, -22.1, 0.45);
    addRod(new THREE.Vector3(-47.0, 1.3, -23.5), new THREE.Vector3(-48.0, 0.25, -24.4), 0.09, black);
    // roof equipment
    addBox(2.6, 1.2, 1.9, panel, -67.5, 8.1, -30.2, { tile: 2 });
    addBox(1.9, 0.9, 1.5, panel, -57.3, 7.9, -31.2, { tile: 2 });
    addBox(2.2, 1.0, 1.8, darkMetal, -51.5, 8.0, -24.5, { tile: 2 });

    // dishes and antennas
    const makeDish = (r) => {
      const az = new THREE.Group();
      const tilt = new THREE.Group();
      tilt.rotation.x = -0.82;
      az.add(tilt);
      const bowl = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.42), dishMat);
      bowl.rotation.x = Math.PI;
      bowl.position.y = r;
      bowl.castShadow = true; bowl.receiveShadow = true;
      tilt.add(bowl);
      const feed = new THREE.Vector3(0, r * 1.08, 0);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.4;
        rodBetween(tilt, new THREE.Vector3(Math.cos(a) * r * 0.95, r * 0.75, Math.sin(a) * r * 0.95), feed, Math.max(0.03, r * 0.018), darkMetal, { hit: true });
      }
      const head = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.1, r * 0.1, r * 0.16, 8), darkMetal);
      head.position.copy(feed);
      head.castShadow = true;
      tilt.add(head);
      return { az, tilt };
    };
    const dishBig = makeDish(3.7);
    addCyl(0.45, 0.6, 1.4, darkMetal, -68.2, 8.05, -29.3, { seg: 10, tile: 2 });
    addCyl(0.2, 0.2, 1.3, darkMetal, -68.2, 9.4, -29.3, { seg: 8, tile: 2, hit: false });
    dishBig.az.position.set(-68.2, 10.0, -29.3);
    scene.add(dishBig.az);
    dishBig.az.traverse((o) => { if (o.isMesh) { if (!shootables.includes(o)) shootables.push(o); } });
    animated.spins.push({ obj: dishBig.az, axis: 'y', base: 0.5, speed: 0.1 });

    const dishMid = makeDish(2.4);
    addCyl(0.35, 0.5, 1.1, darkMetal, -55.8, 7.95, -28.5, { seg: 10, tile: 2 });
    addCyl(0.16, 0.16, 0.9, darkMetal, -55.8, 8.85, -28.5, { seg: 8, hit: false });
    dishMid.az.position.set(-55.8, 9.3, -28.5);
    dishMid.az.rotation.y = -0.7;
    scene.add(dishMid.az);
    dishMid.az.traverse((o) => { if (o.isMesh && !shootables.includes(o)) shootables.push(o); });

    const dishSmall = makeDish(1.6);
    addCyl(0.25, 0.38, 3.2, darkMetal, -78.5, 1.6, -19.5, { seg: 10, tile: 2 });
    addCyl(0.12, 0.12, 0.7, darkMetal, -78.5, 3.3, -19.5, { seg: 8, hit: false });
    dishSmall.az.position.set(-78.5, 3.65, -19.5);
    dishSmall.az.rotation.y = 1.2;
    scene.add(dishSmall.az);
    dishSmall.az.traverse((o) => { if (o.isMesh && !shootables.includes(o)) shootables.push(o); });
    cylCollider(-78.5, -19.5, 0.4, 5);

    // antenna masts
    const addMast = (x, z, h) => {
      addCyl(0.14, 0.26, h, darkMetal, x, h / 2, z, { seg: 8, tile: 2 });
      cylCollider(x, z, 0.4, h);
      for (let i = 1; i <= 3; i++) {
        const yy = h * (i / 4) + 0.6;
        addBox(1.6 - i * 0.25, 0.08, 0.08, darkMetal, x, yy, z, { hit: false });
        addBox(0.08, 0.08, 1.6 - i * 0.25, darkMetal, x, yy, z, { hit: false });
      }
      addCyl(0.08, 0.08, 3.2, darkMetal, x, h + 1.4, z, { seg: 6, hit: false });
      addBox(0.22, 0.22, 0.22, E.red, x, h + 3.1, z, { hit: false, cast: false });
      addGlow(0xff4333, 2.0, x, h + 3.1, z, 0.6);
    };
    addMast(-72, -10.5, 14);
    addMast(-43.5, -13.5, 11);

    // cover
    addBarrier(-69, -12, 'x');
    addBarrier(-49.5, -12.2, 'x');
    addBarrier(-47.5, -7.5, 'z');
    addBarrier(-72.5, -8, 'z');
    addBarrier(-46, -28.5, 'z');
    addBarrier(-77, -17.5, 'z');
    addCrate(-44.6, -6.6, 1.9, 0, 1);
    addCrate(-46.8, -6.8, 1.6, 0, 0);
    addCrate(-45.4, -6.7, 1.5, 1.9, 2);
    addCrate(-69.5, -5.6, 1.9, 0, 2);
    addCrate(-78.5, -15.5, 2.0, 0, 0);
    addCrate(-44.5, -17.5, 1.6, 0, 0);
    // ground marking & local lights
    const gmA = new THREE.MeshBasicMaterial({ map: tex.groundA, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const gA = addPlane(7.5, 7.5, gmA, -57, 0.14, -15.5, { rx: -Math.PI / 2, hit: false });
    gA.renderOrder = 2;
  }

  /* ---------------- Zone B: Refinery ---------------- */
  {
    // pump house
    addBox(20, 6.5, 12, concrete, 60, 3.25, -19, { tile: 4 });
    boxCollider(60, -19, 20, 12, 6.8);
    addBox(21, 0.4, 13, concreteDark, 60, 6.7, -19, { tile: 3.5 });
    addBox(21, 0.5, 0.35, concreteDark, 60, 7.05, -12.65, { tile: 3 });
    addBox(21, 0.5, 0.35, concreteDark, 60, 7.05, -25.35, { tile: 3 });
    addBox(0.35, 0.5, 13, concreteDark, 49.6, 7.05, -19, { tile: 3 });
    addBox(0.35, 0.5, 13, concreteDark, 70.4, 7.05, -19, { tile: 3 });
    // door
    addBox(2.1, 4.6, 0.32, darkMetal, 65.6, 2.3, -12.9, { tile: 2 });
    addBox(1.65, 3.9, 0.16, black, 65.6, 2.2, -13.02, { tile: 2 });
    addBox(0.11, 4.0, 0.18, E.amber, 64.5, 2.2, -13.06, { hit: false, cast: false });
    addBox(0.11, 4.0, 0.18, E.amber, 66.7, 2.2, -13.06, { hit: false, cast: false });
    // sign + warning notices
    addPlane(8.4, 2.95, signMaterial(tex.signs.zoneB, 0.5), 57.2, 5.15, -12.75, { hit: true });
    addPlane(2.5, 0.78, signMaterial(tex.signs.warning[0], 0.1), 68.8, 4.5, -12.78, { hit: false });
    const hpB = addPlane(1.9, 0.95, holoMaterial(tex.holoOnline, 0.8, 0.85), 52.9, 4.55, -12.76, { hit: false });
    hpB.renderOrder = 3;
    // windows
    for (const wx of [52.6, 58.5, 61.2, 69.2]) {
      addBox(1.8, 1.2, 0.13, darkMetal, wx, 2.6, -12.92, { tile: 1.5, hit: false });
      addBox(1.45, 0.85, 0.08, E.warm, wx, 2.6, -12.83, { hit: false, cast: false });
    }
    for (const wz of [-16, -21]) {
      addBox(0.13, 1.3, 1.9, darkMetal, 70.06, 3.7, wz, { tile: 1.5, hit: false });
      addBox(0.08, 0.95, 1.55, E.cyanSoft, 70.14, 3.7, wz, { hit: false, cast: false });
    }
    // rooftop vents & horizontal vessel
    addBox(2.4, 1.1, 1.6, panel, 54, 7.45, -21, { tile: 2 });
    addBox(2.0, 1.3, 1.8, panel, 66, 7.55, -22.5, { tile: 2 });
    const vessel = addCyl(1.3, 1.3, 8.5, brushed, 58.5, 8.2, -16.5, { seg: 20, rz: Math.PI / 2, tile: 3 });
    addCyl(1.36, 1.36, 0.3, hazardMat, 54.8, 8.2, -16.5, { seg: 20, rz: Math.PI / 2, uv: [4, 1], hit: false, cast: false });
    for (const sx of [-1, 1]) addCyl(0.6, 0.85, 1.2, darkMetal, 58.5 + sx * 3.2, 7.15, -16.5, { seg: 12, tile: 2, hit: false });
    // vertical risers on the front
    for (const px of [51.4, 53.2, 55.0]) {
      addCyl(0.16, 0.16, 6.2, brushed, px, 3.2, -12.68, { seg: 8, tile: 2 });
    }
    addRod(new THREE.Vector3(51.4, 6.2, -12.68), new THREE.Vector3(55.0, 6.2, -12.68), 0.14, darkMetal);
    addRod(new THREE.Vector3(55.0, 6.2, -12.68), new THREE.Vector3(55.0, 8.1, -16.5), 0.14, darkMetal);

    // pipe rack
    for (const px of [58, 64, 70]) {
      addBox(0.38, 3.6, 0.38, darkMetal, px, 1.8, -11.2, { tile: 2 });
      addBox(0.5, 0.25, 1.5, darkMetal, px, 3.5, -11.2, { tile: 2 });
      boxCollider(px, -11.2, 0.45, 0.45, 3.6);
    }
    addCyl(0.2, 0.2, 19, brushed, 64, 3.15, -11.5, { seg: 10, rz: Math.PI / 2, tile: 2.5 });
    addCyl(0.16, 0.16, 19, rust, 64, 2.75, -11.0, { seg: 10, rz: Math.PI / 2, tile: 2.5 });
    addCyl(0.14, 0.14, 19, darkMetal, 64, 3.55, -11.0, { seg: 8, rz: Math.PI / 2, tile: 2.5 });
    for (const vx of [60, 67.5]) {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 6, 18), rust);
      wheel.position.set(vx, 3.15, -10.9);
      wheel.rotation.x = Math.PI / 2;
      scene.add(wheel);
      shootables.push(wheel);
      addCyl(0.07, 0.07, 0.9, darkMetal, vx, 2.85, -11.3, { seg: 6, hit: true });
    }

    // distillation columns
    const addColumn = (x, z, r, h, colorMat = brushed) => {
      addCyl(r + 0.5, r + 0.6, 0.6, concreteDark, x, 0.3, z, { seg: 24, tile: 3 });
      addCyl(r, r, h, colorMat, x, 0.6 + h / 2, z, { seg: 24, tile: 4 });
      cylCollider(x, z, r + 0.35, 0.6 + h);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), colorMat);
      cap.scale.y = 0.55;
      cap.position.set(x, 0.6 + h, z);
      cap.castShadow = true;
      scene.add(cap);
      shootables.push(cap);
      for (const k of [0.25, 0.52, 0.78]) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(r + 0.06, 0.08, 6, 36), darkMetal);
        band.rotation.x = Math.PI / 2;
        band.position.set(x, 0.6 + h * k, z);
        scene.add(band);
        shootables.push(band);
      }
      for (const [k, rw] of [[0.42, r + 0.9], [0.72, r + 0.8]]) {
        const walk = new THREE.Mesh(new THREE.TorusGeometry(rw, 0.055, 6, 32), darkMetal);
        walk.rotation.x = Math.PI / 2;
        walk.position.set(x, 0.6 + h * k, z);
        scene.add(walk);
        shootables.push(walk);
      }
      // ladder-like rail
      addBox(0.08, h * 0.75, 0.5, darkMetal, x - r - 0.08, 0.6 + h * 0.42, z, { tile: 2, hit: true });
      addBox(0.3, 0.12, 0.12, E.red, x, 0.6 + h + r * 0.58 + 0.2, z, { hit: false, cast: false });
      addGlow(0xff4433, 2.3, x, 0.6 + h + r * 0.58 + 0.2, z, 0.6);
    };
    addColumn(44.5, -18, 2.0, 22);
    addColumn(51, -27.5, 1.7, 26, cream);
    addRod(new THREE.Vector3(44.5, 17.5, -18), new THREE.Vector3(51, 17.5, -27.5), 0.25, brushed);
    addRod(new THREE.Vector3(46.2, 12.5, -18), new THREE.Vector3(49.8, 13.2, -20.2), 0.2, darkMetal);
    addRod(new THREE.Vector3(44.5, 7.5, -18), new THREE.Vector3(49.8, 8.5, -20.2), 0.16, rust);

    // flare stack
    addCyl(1.1, 1.4, 27, rust, 42, 13.5, -27, { seg: 18, tile: 4 });
    cylCollider(42, -27, 1.6, 27);
    for (const yy of [7, 14, 21]) addCyl(1.2, 1.2, 0.25, darkMetal, 42, yy, -27, { seg: 18, tile: 2 });
    addCyl(1.25, 1.0, 1.2, darkMetal, 42, 27.4, -27, { seg: 16, tile: 2 });
    for (const [dx, dz] of [[1.5, 0], [-1.2, 1.0], [-1.2, -1.0]]) {
      addRod(new THREE.Vector3(42 + dx, 0.2, -27 + dz), new THREE.Vector3(42 + dx * 0.75, 22, -27 + dz * 0.75), 0.1, darkMetal);
    }
    addFlame(42, 28.1, -27, 1.55, 240, 48);

    // storage tanks
    addCylinderTank(76, -18, 4.4, 12, 0, tex.signs.tanks[0], 'front');
    addCylinderTank(78, -4, 4.0, 10, 0, tex.signs.tanks[1], 'west');
    addCylinderTank(72, 9, 4.2, 13, 0, tex.signs.tanks[2], 'front');
    addCylinderTank(72, 22, 3.2, 9, 0, tex.signs.tanks[3], 'front');
    // tank interconnecting pipes
    addRod(new THREE.Vector3(72, 3.4, -18), new THREE.Vector3(72, 3.4, -4), 0.24, brushed);
    addRod(new THREE.Vector3(76, 3.0, -13.6), new THREE.Vector3(76, 3.0, -12), 0.2, darkMetal);
    addRod(new THREE.Vector3(72, 2.8, 4.8), new THREE.Vector3(72, 2.8, 9), 0.2, rust);
    addRod(new THREE.Vector3(68, 2.8, 9), new THREE.Vector3(72, 2.8, 9), 0.24, brushed);

    // hazard sign post near terminal
    addCyl(0.05, 0.06, 2.4, darkMetal, 53.8, 1.2, -9.2, { seg: 6 });
    addPlane(1.2, 0.9, signMaterial(tex.signs.warning[1], 0.12), 53.8, 2.3, -9.15, { hit: true });
    // cover
    addBarrier(46, -9.5, 'z');
    addBarrier(61.5, -4.5, 'z');
    addBarrier(68.5, -6.5, 'z');
    addBarrier(64, 2, 'x');
    addBarrier(56, 7, 'z');
    addBarrier(77.5, 3.9, 'z');
    addCrate(58.5, 5.2, 1.9, 0, 0);
    addCrate(60.7, 5.3, 1.6, 0, 1);
    addCrate(59.6, 5.2, 1.6, 1.9, 2);
    addCrate(68.2, 3.4, 2.0, 0, 0);
    addCrate(62, 12, 1.8, 0, 1);
    addCrate(44, 2.5, 1.8, 0, 2);
    addCrate(47.2, 8.2, 1.6, 0, 0);
    addCrate(67.5, 16.5, 1.8, 0, 1);
    addCrate(45.5, -30, 2.0, 0, 2);
    const gmB = new THREE.MeshBasicMaterial({ map: tex.groundB, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const gB = addPlane(8, 8, gmB, 58, 0.14, -5.2, { rx: -Math.PI / 2, hit: false });
    gB.renderOrder = 2;
    const bGlow = new THREE.PointLight(0xffa45a, 55, 24, 2);
    bGlow.position.set(56, 7, -10.5);
    scene.add(bGlow);
  }

  /* ---------------- Zone C: Command Citadel ---------------- */
  let citadelBeams = [];
  {
    // main keep
    addBox(34, 13, 18, concrete, 0, 6.5, -70, { tile: 4 });
    boxCollider(0, -70, 34, 18, 13.5);
    addBox(35.2, 0.5, 19.2, concreteDark, 0, 13.25, -70, { tile: 3.5 });
    // parapets
    addBox(35.2, 0.75, 0.45, concreteDark, 0, 13.8, -60.6, { tile: 3 });
    addBox(35.2, 0.75, 0.45, concreteDark, 0, 13.8, -79.4, { tile: 3 });
    addBox(0.45, 0.75, 19.2, concreteDark, -17.4, 13.8, -70, { tile: 3 });
    addBox(0.45, 0.75, 19.2, concreteDark, 17.4, 13.8, -70, { tile: 3 });
    // buttresses on the front
    for (const bx of [-10.2, -5.4, 5.4, 10.2]) {
      addBox(1.3, 12, 0.7, concreteDark, bx, 6, -60.65, { tile: 3 });
    }
    // gate recess & portal
    addBox(8.2, 8.2, 0.5, darkMetal, 0, 4.1, -60.75, { tile: 2.5 });
    addBox(6.8, 7.4, 0.2, black, 0, 3.8, -60.96, { tile: 2 });
    addBox(0.15, 7.2, 0.24, E.red, -3.7, 3.95, -60.45, { hit: false, cast: false });
    addBox(0.15, 7.2, 0.24, E.red, 3.7, 3.95, -60.45, { hit: false, cast: false });
    addBox(7.6, 0.16, 0.24, E.red, 0, 7.7, -60.45, { hit: false, cast: false });
    addBox(0.22, 7.0, 0.12, darkMetal, -2.1, 3.85, -60.8, { hit: true });
    addBox(0.22, 7.0, 0.12, darkMetal, 2.1, 3.85, -60.8, { hit: true });
    for (let i = 0; i < 5; i++) addBox(1.0, 0.15, 0.14, E.redDim, 0, 1.0 + i * 1.35, -60.85, { hit: false, cast: false });
    addPlane(10, 3.5, signMaterial(tex.signs.zoneC, 0.55), 0, 11.2, -60.4, { hit: true });
    addGlow(0xff4433, 6.0, 0, 8.6, -59.9, 0.24);
    // front windows
    for (const wx of [-8.4, -7.0, 7.0, 8.4]) for (const wy of [4.7, 10.3]) {
      addBox(0.7, 2.0, 0.15, darkMetal, wx, wy, -60.5, { tile: 1.2, hit: false });
      addBox(0.42, 1.65, 0.08, E.redDim, wx, wy, -60.4, { hit: false, cast: false });
    }
    // twin towers
    for (const sx of [-1, 1]) {
      const tx = sx * 15.5;
      addBox(8.4, 18.5, 10.4, concrete, tx, 9.25, -65, { tile: 4 });
      boxCollider(tx, -65, 8.4, 10.4, 18.5);
      addBox(9.4, 0.5, 11.4, concreteDark, tx, 18.7, -65, { tile: 3 });
      // battlements
      for (let i = 0; i < 4; i++) {
        addBox(1.3, 0.9, 0.5, concreteDark, tx - 3.6 + i * 2.4, 19.4, -59.55, { tile: 2.5 });
        addBox(1.3, 0.9, 0.5, concreteDark, tx - 3.6 + i * 2.4, 19.4, -70.45, { tile: 2.5 });
      }
      addBox(0.5, 0.9, 9.5, concreteDark, tx - 3.95, 19.4, -65, { tile: 2.5 });
      addBox(0.5, 0.9, 9.5, concreteDark, tx + 3.95, 19.4, -65, { tile: 2.5 });
      // tower slits
      for (const yy of [8.2, 13.0]) {
        addBox(0.7, 2.4, 0.15, darkMetal, tx, yy, -59.7, { tile: 1.2, hit: false });
        addBox(0.4, 1.9, 0.08, E.red, tx, yy, -59.6, { hit: false, cast: false });
        addBox(1.5, 0.45, 0.15, E.red, tx, yy - 1.45, -59.7, { hit: false, cast: false });
      }
      // banners
      addFlag(tx, 11.3, -59.48, 3.0, 7.2, makeBanner('VEIL', 'IRON VEIL COMMAND', '#2c0b0b', '#d8a24e'));
      // roof antenna
      addCyl(0.08, 0.12, 5.5, darkMetal, tx - sx * 1.5, 21.5, -67, { seg: 6 });
      addBox(0.24, 0.24, 0.24, E.red, tx - sx * 1.5, 24.3, -67, { hit: false, cast: false });
      addGlow(0xff4130, 2.6, tx - sx * 1.5, 24.3, -67, 0.65);
      // searchlight shaft
      const beamMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(sx < 0 ? 0.2 : 1.0, sx < 0 ? 0.8 : 0.28, sx < 0 ? 1.0 : 0.2),
        transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
      });
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 2.8, 46, 16, 1, true), beamMat);
      beam.position.set(tx, 42, -65);
      beam.rotation.z = sx * 0.3;
      beam.rotation.x = 0.22;
      scene.add(beam);
      citadelBeams.push({ mat: beamMat, base: 0.055, speed: 1.1, phase: sx });
    }
    // roof center dome / core mast
    addCyl(2.2, 2.8, 2.0, darkMetal, 0, 14.5, -70, { seg: 16, tile: 2 });
    addCyl(0.8, 1.4, 8, panel, 0, 19.5, -70, { seg: 14, tile: 2 });
    addCyl(0.12, 0.35, 5, darkMetal, 0, 25.5, -70, { seg: 8 });
    addBox(0.4, 0.4, 0.4, E.red, 0, 28.2, -70, { hit: false, cast: false });
    addGlow(0xff4030, 4.2, 0, 28.2, -70, 0.7);

    // courtyard paving
    {
      const geo = new THREE.PlaneGeometry(48, 24);
      geo.rotateX(-Math.PI / 2);
      scaleUV(geo, 10, 5);
      const m = new THREE.Mesh(geo, concreteDark);
      m.position.set(0, 0.035, -50);
      m.receiveShadow = true;
      scene.add(m);
      shootables.push(m);
      // hazard perimeter line
      const lineMat = new THREE.MeshStandardMaterial({ map: tex.hazard, roughness: 0.7, metalness: 0.1 });
      const strip = addPlane(32, 0.8, lineMat, 0, 0.055, -39.4, { rx: -Math.PI / 2, hit: false, tile: 2.5 });
      strip.receiveShadow = true;
    }
    // braziers
    for (const bx of [-6.8, 6.8]) {
      addCyl(0.28, 0.4, 2.6, darkMetal, bx, 1.3, -57.2, { seg: 10, tile: 2 });
      addCyl(0.75, 0.4, 0.6, rust, bx, 2.75, -57.2, { seg: 12, tile: 2 });
      boxCollider(bx, -57.2, 0.9, 0.9, 3.0);
      addFlame(bx, 3.0, -57.2, 0.5, 42, 18);
    }
    // cover in the arena
    addBarrier(-10.5, -42.5, 'x');
    addBarrier(10.5, -42.5, 'x');
    addBarrier(-15.5, -48, 'z');
    addBarrier(15.5, -48, 'z');
    addBarrier(-7.5, -51.5, 'x');
    addBarrier(9.5, -56.2, 'x');
    addBarrier(-21, -39.5, 'x');
    addBarrier(21, -39.5, 'x');
    addCrate(7.8, -47, 1.9, 0, 1);
    addCrate(9.9, -47.2, 1.6, 0, 2);
    addCrate(8.8, -47.1, 1.5, 1.9, 0);
    addCrate(-9.2, -53, 2.0, 0, 0);
    addCrate(-11.4, -53.2, 1.6, 0, 1);
    addCrate(-18.5, -54, 1.8, 0, 2);
    addCrate(19.2, -52, 1.9, 0, 0);
    // decorative turret busts
    for (const sx of [-1, 1]) {
      addCyl(1.2, 1.5, 1.0, concreteDark, sx * 22.5, 0.5, -53, { seg: 14, tile: 2 });
      addCyl(0.7, 0.9, 0.8, darkMetal, sx * 22.5, 1.35, -53, { seg: 12, tile: 2 });
      addBox(0.32, 0.32, 3.6, darkMetal, sx * 22.5, 1.55, -50.5, { tile: 1.5, ry: sx * 0.1 });
      cylCollider(sx * 22.5, -53, 1.5, 1.9);
      addBox(0.18, 0.14, 0.18, E.red, sx * 22.5, 2.05, -53.7, { hit: false, cast: false });
    }
    const gmC = new THREE.MeshBasicMaterial({ map: tex.groundC, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const gC = addPlane(8.5, 8.5, gmC, 0, 0.14, -48.5, { rx: -Math.PI / 2, hit: false });
    gC.renderOrder = 2;
    const cLight = new THREE.PointLight(0xff4636, 85, 34, 2);
    cLight.position.set(0, 6, -55.5);
    scene.add(cLight);
    const cLight2 = new THREE.PointLight(0xffa040, 35, 20, 2);
    cLight2.position.set(0, 3.4, -58);
    scene.add(cLight2);
  }

  /* ---------------- Outpost containers ---------------- */
  addContainer(-76, -10, 'z', corrugatedMats.rust, tex.signs.containers[2], 0, 1);
  addContainer(22, 24, 'x', corrugatedMats.teal, tex.signs.containers[0], 0, 1);
  addContainer(22.4, 24, 'x', corrugatedMats.orange, tex.signs.containers[1], 2.62, 1);
  addContainer(-26, 23, 'z', corrugatedMats.orange, tex.signs.containers[3], 0, 1);
  addContainer(-36, 5.2, 'x', corrugatedMats.blue, tex.signs.containers[4], 0, 1);
  addContainer(36, -14, 'x', corrugatedMats.gray, tex.signs.containers[5], 0, 1);
  addContainer(42, 16, 'z', corrugatedMats.rust, tex.signs.containers[2], 0, 1);
  addContainer(-44, -36, 'x', corrugatedMats.rust, tex.signs.containers[4], 0, 1);
  addContainer(27, -36, 'x', corrugatedMats.orange, tex.signs.containers[0], 0, 1);
  addContainer(-30, -52, 'z', corrugatedMats.blue, tex.signs.containers[1], 0, 1);
  addContainer(35, -54, 'z', corrugatedMats.gray, tex.signs.containers[2], 0, 1);
  addContainer(72, 36, 'z', corrugatedMats.teal, tex.signs.containers[1], 0, 1);
  addContainer(-66, 28, 'x', corrugatedMats.rust, tex.signs.containers[5], 0, 1);
  addContainer(52, 30, 'x', corrugatedMats.dark, tex.signs.containers[3], 0, 1);

  /* ---------------- Scattered barriers & crates ---------------- */
  const barriers = [
    [-6.7, 46, 'z'], [6.7, 31, 'z'], [9.6, 20.5, 'x'],
    [10.5, 11.2, 'x'], [-10.5, 11.2, 'x'], [12.2, -10.2, 'z'], [-12.2, -10.2, 'z'],
    [17.5, 4.9, 'z'], [-17.5, 4.9, 'z'],
    [24, 9.3, 'x'], [-28, -6, 'x'], [30, 26, 'z'], [-30, 24, 'z'],
    [44, -36, 'x'], [-46, -42, 'x'], [50, 22, 'z'], [-58, 14, 'x'],
    [26, 52, 'x'], [-34, 44, 'z'], [62, 48, 'x'],
  ];
  barriers.forEach(([x, z, axis], i) => addBarrier(x, z, axis, i % 2 === 0));

  const crates = [
    [14, 8, 2.0, 0, 0], [14.2, 10.3, 1.8, 0, 1], [15.5, 8.2, 1.4, 0, 2], [14, 8, 1.7, 2.0, 1],
    [-13.5, -8.3, 2.0, 0, 0], [-13.5, -10.5, 1.6, 0, 2], [-18.5, 6.2, 1.9, 0, 1], [18.5, -6.2, 1.7, 0, 2],
    [9, 27.2, 1.8, 0, 0], [10.8, 27.4, 1.4, 0, 1], [-9.5, 44.2, 1.8, 0, 1], [9.2, 44.2, 2.0, 0, 0],
    [-22.5, 41.5, 1.8, 0, 2], [26, 38, 1.7, 0, 0], [34, -26, 2.0, 0, 1], [-34, -32, 1.8, 0, 2],
    [42, 40, 2.0, 0, 0], [-40, 21, 1.6, 0, 1], [40, 22, 1.8, 0, 2], [-30, -22, 1.7, 0, 0],
    [30, -22, 1.8, 0, 1], [-56, 32, 1.8, 0, 0], [56, -32, 1.7, 0, 2], [-58, 48, 2.0, 0, 1],
    [58, 54, 1.8, 0, 0], [-22, 62, 1.8, 0, 2], [22, 64, 1.7, 0, 0], [-8, 67, 1.8, 0, 1],
  ];
  crates.forEach(([x, z, s, y, idx]) => addCrate(x, z, s, y, idx));

  /* ---------------- Rocks ---------------- */
  const rocks = [
    [-76, 42, 5.5], [78, 48, 6.0], [84, -30, 5.0], [-82, -30, 5.5],
    [-34, 58, 3.5], [40, 62, 4.2], [36.5, 8.5, 2.2], [-40, 10, 2.4],
    [44, -28, 3.0], [-38, -44, 3.5], [60, 34, 4.5], [-58, 36, 4.0],
    [-60, 58, 4.5], [66, -38, 4.0], [0, 74, 4.2], [25, -68, 4.0],
    [-26, -68, 4.5], [84, 22, 4.0], [-86, 12, 4.6], [68, -33, 2.8],
    [-66, -46, 3.2], [52, -40, 2.6], [-12, 72, 2.6], [12, 72, 3.0],
    [-48, 22, 2.3], [48, 54, 2.8], [-72, 6, 2.5], [78, 30, 2.8],
  ];
  rocks.forEach(([x, z, r], i) => addRock(x, z, r, 11 + i * 7, true));
  // small non-solid debris rocks
  {
    const rr = mulberry32(303);
    for (let i = 0; i < 16; i++) {
      const a = rr() * Math.PI * 2, rad = 30 + rr() * 52;
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (Math.hypot(x, z) > 82) continue;
      addRock(x, z, 0.4 + rr() * 0.7, 300 + i, false);
    }
  }

  /* ---------------- Street lights & flood masts ---------------- */
  addLightPole(6.2, 52, -1, 0);
  addLightPole(-6.2, 24, 1, 0);
  addLightPole(6.2, -27, -1, 0);
  addLightPole(-7.4, -38, 1, 0);
  addLightPole(28, 5.9, 0, -1);
  addLightPole(42, 5.9, 0, -1);
  addLightPole(38, -5.9, 0, 1);
  addLightPole(-28, 5.9, 0, -1);
  addLightPole(-42, 5.9, 0, -1);
  addLightPole(-32, -5.9, 0, 1);
  addLightPole(6.2, -45, -1, 0);
  addLightPole(-7.6, -22, 1, 0);
  addFloodMast(13.8, 48);
  addFloodMast(-13.8, 48);
  addFloodMast(20.5, -58.5);
  addFloodMast(-20.5, -58.5);

  /* ---------------- Grass ---------------- */
  {
    const grassMat = new THREE.MeshStandardMaterial({
      map: tex.grass, alphaTest: 0.38, side: THREE.DoubleSide, roughness: 0.95, metalness: 0.0,
      color: 0xe0d2ad, transparent: false,
    });
    const geo = new THREE.PlaneGeometry(0.95, 0.7);
    geo.translate(0, 0.35, 0);
    const count = 1100;
    const inst = new THREE.InstancedMesh(geo, grassMat, count);
    const rr = mulberry32(9911);
    const dummy = new THREE.Object3D();
    let placed = 0, guard = 0;
    const inProp = (x, z) => {
      if (Math.hypot(x, z) < 23.5) return true;
      if (Math.hypot(x, z - 37) < 12.2) return true;
      for (const c of colliders) {
        if (c.type === 'box') {
          if (x > c.minX - 1 && x < c.maxX + 1 && z > c.minZ - 1 && z < c.maxZ + 1) return true;
        } else if (Math.hypot(x - c.x, z - c.z) < c.r + 1) return true;
      }
      return false;
    };
    while (placed < count && guard < count * 20) {
      guard++;
      const x = (rr() * 2 - 1) * 83, z = (rr() * 2 - 1) * 80;
      if (Math.hypot(x, z) > 83) continue;
      if (Math.abs(x) < 5.8 && Math.abs(z) > 8) continue;
      if (Math.abs(z) < 5.5 && Math.abs(x) > 8) continue;
      if (Math.abs(x + 60) < 4.2 && z < -2 && z > -18) continue;
      if (Math.abs(x - 56) < 4.2 && z < -1 && z > -13) continue;
      if (Math.abs(x) < 5.2 && z < -22 && z > -58) continue;
      if (inProp(x, z)) continue;
      dummy.position.set(x, 0, z);
      dummy.rotation.set(0, rr() * Math.PI * 2, 0);
      const s = 0.75 + rr() * 1.15;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      inst.setMatrixAt(placed, dummy.matrix);
      placed++;
    }
    inst.count = placed;
    inst.instanceMatrix.needsUpdate = true;
    inst.castShadow = false;
    inst.receiveShadow = true;
    inst.frustumCulled = false;
    scene.add(inst);
  }

  /* ---------------- Dust motes ---------------- */
  let dust;
  {
    const count = 700;
    const positions = new Float32Array(count * 3);
    const rr = mulberry32(5150);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rr() * 2 - 1) * 80;
      positions[i * 3 + 1] = 0.2 + rr() * 22;
      positions[i * 3 + 2] = (rr() * 2 - 1) * 78;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      map: tex.glow, color: 0xffcf9e, size: 0.11, sizeAttenuation: true, transparent: true,
      opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    dust = new THREE.Points(geo, mat);
    scene.add(dust);
  }

  /* ---------------- Extraction beacon (hidden until mission complete) ---------------- */
  const extractionBeacon = new THREE.Group();
  extractionBeacon.position.set(0, 0, 37);
  const extRingMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0.25, 1.0, 1.05), transparent: true, opacity: 0.4,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
  });
  const extRing = new THREE.Mesh(new THREE.RingGeometry(8.5, 9.3, 72), extRingMat);
  extRing.rotation.x = -Math.PI / 2;
  extRing.position.y = 0.22;
  extractionBeacon.add(extRing);
  const extBeamMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0.12, 0.55, 0.6), transparent: true, opacity: 0.055,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
  });
  const extBeam = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 8.6, 30, 28, 1, true), extBeamMat);
  extBeam.position.y = 15;
  extractionBeacon.add(extBeam);
  const extGlowMat = new THREE.SpriteMaterial({
    map: tex.glow, color: new THREE.Color(0x55e0e8), transparent: true, opacity: 0.34,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
  });
  extGlowMat.color.multiplyScalar(2.0);
  const extGlow = new THREE.Sprite(extGlowMat);
  extGlow.position.set(0, 0.7, 0);
  extGlow.scale.set(6.5, 6.5, 1);
  extractionBeacon.add(extGlow);
  extractionBeacon.visible = false;
  scene.add(extractionBeacon);

  /* ---------------- Zone metadata ---------------- */
  const zones = {
    A: {
      id: 'A', name: '通讯枢纽', nameEn: 'COMMS ARRAY',
      center: new THREE.Vector3(-57, 0, -17), marker: new THREE.Vector3(-57, 3.6, -17),
      radius: 30, terminal: termA, objective: '入侵通讯阵列终端',
    },
    B: {
      id: 'B', name: '精炼厂', nameEn: 'REFINERY',
      center: new THREE.Vector3(58, 0, -5), marker: new THREE.Vector3(58, 3.8, -5),
      radius: 32, terminal: termB, objective: '夺取精炼厂控制权',
    },
    C: {
      id: 'C', name: '指挥中枢', nameEn: 'COMMAND CITADEL',
      center: new THREE.Vector3(0, 0, -48), marker: new THREE.Vector3(0, 4.2, -51),
      radius: 34, terminal: termC, objective: '击败熔炉 TITAN，接入指挥核心',
    },
  };

  const pickupSpawns = [
    { type: 'ammo', position: new THREE.Vector3(-43.5, 0, -9.0) },
    { type: 'ammo', position: new THREE.Vector3(-67, 0, -5.8) },
    { type: 'health', position: new THREE.Vector3(-45.5, 0, -19.5) },
    { type: 'ammo', position: new THREE.Vector3(55.0, 0, 2.5) },
    { type: 'health', position: new THREE.Vector3(47, 0, 8.2) },
    { type: 'ammo', position: new THREE.Vector3(73.5, 0, -9.5) },
    { type: 'ammo', position: new THREE.Vector3(4, 0, -44.5) },
    { type: 'health', position: new THREE.Vector3(-12.5, 0, -56) },
    { type: 'ammo', position: new THREE.Vector3(15.5, 0, -12) },
    { type: 'health', position: new THREE.Vector3(12.5, 0, 27.5) },
    { type: 'ammo', position: new THREE.Vector3(9.5, 0, 42) },
    { type: 'health', position: new THREE.Vector3(-12.5, 0, 28.5) },
    { type: 'ammo', position: new THREE.Vector3(-18, 0, 18) },
    { type: 'health', position: new THREE.Vector3(32, 0, -32) },
    { type: 'ammo', position: new THREE.Vector3(-36, 0, -28) },
    { type: 'health', position: new THREE.Vector3(53, 0, 18) },
  ];

  const barrelSpawns = [
    new THREE.Vector3(-43.5, 0, -11.5), new THREE.Vector3(-67, 0, -14),
    new THREE.Vector3(61, 0, 7.4), new THREE.Vector3(70.5, 0, -8),
    new THREE.Vector3(64, 0, 10.5), new THREE.Vector3(-9, 0, -45.5),
    new THREE.Vector3(10.2, 0, -49.5), new THREE.Vector3(17, 0, -14),
    new THREE.Vector3(-15.5, 0, 10.5), new THREE.Vector3(8.5, 0, 25.2),
    new THREE.Vector3(-8.5, 0, 38.5), new THREE.Vector3(31, 0, 20),
    new THREE.Vector3(-24, 0, -20), new THREE.Vector3(46, 0, -22),
  ];

  const extract = { center: new THREE.Vector3(0, 0, 37), radius: 9.6 };
  const spawn = { position: new THREE.Vector3(0, 0, 49), yaw: 0 };
  const bounds = { radius: 82 };

  /* ---------------- Animation ---------------- */
  function update(dt, time) {
    skyUniforms.uTime.value = time;
    for (const s of animated.spins) {
      s.obj.rotation[s.axis] = (s.base || 0) + time * s.speed;
    }
    for (const p of animated.pulses) {
      p.mat.emissiveIntensity = p.base + Math.sin(time * p.speed + p.phase) * p.amp;
    }
    for (const f of animated.flames) {
      const k = f.base * (1 + Math.sin(time * f.speed + f.phase) * 0.13 + Math.sin(time * f.speed * 2.37 + f.phase * 0.7) * 0.06);
      f.obj.scale.set(f.sx * k, k, f.sz * k);
      if (f.light) f.light.intensity = f.intensity * (0.84 + 0.16 * k);
    }
    for (const h of animated.holos) {
      h.mat.opacity = Math.max(0.05, h.base * (0.86 + 0.14 * Math.sin(time * h.speed + h.phase)));
    }
    for (let i = 0; i < citadelBeams.length; i++) {
      const b = citadelBeams[i];
      b.mat.opacity = b.base * (0.8 + 0.2 * Math.sin(time * b.speed + b.phase + i));
    }
    for (const term of terminals) {
      const pulse = 0.86 + 0.14 * Math.sin(time * 2.8 + term.phase) - (Math.sin(time * 37 + term.phase) > 0.965 ? 0.25 : 0);
      const strength = term.active ? 1 : 0.45;
      term.screenMat.opacity = Math.min(1, 0.95 * strength * pulse);
      term.holoMat.opacity = Math.min(1, 0.82 * strength * pulse);
      term.light.intensity = (term.active ? term.baseLight : term.baseLight * 0.4) * (0.86 + 0.14 * Math.sin(time * 3.1 + term.phase));
    }
    if (extractionBeacon.visible) {
      extRingMat.opacity = 0.34 + 0.16 * Math.sin(time * 2.6);
      extBeamMat.opacity = 0.048 + 0.018 * Math.sin(time * 1.8 + 1.0);
      extBeam.rotation.y = time * 0.12;
    }
    dust.rotation.y = time * 0.0035;
    dust.position.y = Math.sin(time * 0.11) * 0.3;
  }

  function dispose() {
    scene.traverse((o) => {
      if (o.isMesh) {
        o.geometry?.dispose();
      }
    });
  }

  scene.updateMatrixWorld(true);

  return {
    textures: tex,
    materials: mats,
    colliders,
    shootables,
    zones,
    terminals,
    terminalA: termA,
    terminalB: termB,
    terminalC: termC,
    pickupSpawns,
    barrelSpawns,
    extraction: extract,
    extractionBeacon,
    setExtractionActive(v) { extractionBeacon.visible = v; },
    spawn,
    bounds,
    sunDir: SUN_DIR.clone(),
    update,
    dispose,
  };
}
