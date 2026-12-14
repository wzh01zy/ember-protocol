// Procedural texture factory — every pixel of the world is generated at runtime.
import * as THREE from 'three';

/* ------------------------------------------------------------------ */
// Small deterministic noise toolkit (tileable)
/* ------------------------------------------------------------------ */
function hash2(x, y, seed) {
  let h = (x | 0) * 374761393 + (y | 0) * 668265263 + (seed | 0) * 2147483647;
  h = (h ^ (h >>> 13)) * 1274126177;
  h = h ^ (h >>> 16);
  return ((h >>> 0) % 100000) / 100000;
}

function vnoise(x, y, period, seed) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const fx = x - xi, fy = y - yi;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const x0 = ((xi % period) + period) % period, x1 = (x0 + 1) % period;
  const y0 = ((yi % period) + period) % period, y1 = (y0 + 1) % period;
  const a = hash2(x0, y0, seed), b = hash2(x1, y0, seed);
  const c = hash2(x0, y1, seed), d = hash2(x1, y1, seed);
  return (a + (b - a) * sx) + ((c + (d - c) * sx) - (a + (b - a) * sx)) * sy;
}

function fbm(u, v, seed, freq = 4, oct = 4, gain = 0.5) {
  let sum = 0, amp = 1, norm = 0, f = freq;
  for (let i = 0; i < oct; i++) {
    sum += amp * vnoise(u * f, v * f, f, seed + i * 131);
    norm += amp;
    amp *= gain;
    f *= 2;
  }
  return sum / norm;
}

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ------------------------------------------------------------------ */
// Texture helpers
/* ------------------------------------------------------------------ */
function canvasTexture(canvas, { srgb = true, anisotropy = 8, wrap = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  else tex.colorSpace = THREE.NoColorSpace;
  if (wrap) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  }
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Build albedo + normal textures from a single per-pixel evaluator.
 * fn(u, v, x, y) -> [r, g, b, height]  (r,g,b 0..255, height 0..1)
 */
function buildSurface(size, fn, normalStrength, anisotropy) {
  const color = new Uint8ClampedArray(size * size * 4);
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size, v = (y + 0.5) / size;
      const out = fn(u, v, x, y);
      const i = (y * size + x) * 4;
      color[i] = out[0];
      color[i + 1] = out[1];
      color[i + 2] = out[2];
      color[i + 3] = 255;
      height[y * size + x] = out[3];
    }
  }
  const normal = new Uint8ClampedArray(size * size * 4);
  const at = (x, y) => height[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * normalStrength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * normalStrength;
      let nx = -dx, ny = dy, nz = 1.0;
      const len = Math.hypot(nx, ny, nz);
      nx /= len; ny /= len; nz /= len;
      const i = (y * size + x) * 4;
      normal[i] = (nx * 0.5 + 0.5) * 255;
      normal[i + 1] = (ny * 0.5 + 0.5) * 255;
      normal[i + 2] = (nz * 0.5 + 0.5) * 255;
      normal[i + 3] = 255;
    }
  }
  const c1 = document.createElement('canvas');
  c1.width = c1.height = size;
  c1.getContext('2d').putImageData(new ImageData(color, size, size), 0, 0);
  const c2 = document.createElement('canvas');
  c2.width = c2.height = size;
  c2.getContext('2d').putImageData(new ImageData(normal, size, size), 0, 0);
  return {
    map: canvasTexture(c1, { srgb: true, anisotropy }),
    normalMap: canvasTexture(c2, { srgb: false, anisotropy }),
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/* ------------------------------------------------------------------ */
// Surface definitions
/* ------------------------------------------------------------------ */
function concreteFn(u, v, x, y) {
  const n1 = fbm(u, v, 11, 4, 5);
  const n2 = fbm(u, v, 23, 16, 3);
  const n3 = fbm(u, v, 41, 2, 4);
  const ridge = Math.abs(fbm(u, v, 77, 5, 4) - 0.5);
  const crackMask = smoothstep(0.42, 0.62, fbm(u, v, 89, 3, 2));
  const crack = (1 - smoothstep(0.0, 0.018, ridge)) * crackMask;
  const stains = smoothstep(0.55, 0.78, n3);
  const pore = hash2(x, y, 5) > 0.988 ? -20 : 0;
  let b = 128 + n1 * 28 + n2 * 14 - stains * 34 + pore - crack * 86;
  // subtle warm / cool mineral variation
  const warm = (n2 - 0.5) * 14;
  return [clamp01((b + warm) / 255) * 255, clamp01((b + warm * 0.3) / 255) * 255, clamp01((b - warm * 0.4) / 255) * 255,
    clamp01(0.45 + n1 * 0.35 + n2 * 0.15 - crack * 0.4)];
}

function concreteDarkFn(u, v, x, y) {
  const n1 = fbm(u, v, 111, 5, 5);
  const n2 = fbm(u, v, 133, 18, 3);
  const n3 = fbm(u, v, 151, 2, 3);
  const ridge = Math.abs(fbm(u, v, 171, 6, 3) - 0.5);
  const crack = (1 - smoothstep(0.0, 0.014, ridge)) * smoothstep(0.45, 0.65, fbm(u, v, 99, 3, 2));
  let b = 92 + n1 * 34 + n2 * 12 + (n3 - 0.5) * 28 - crack * 55;
  return [b * 0.96, b * 0.98, b * 1.02, clamp01(0.4 + n1 * 0.35 + n2 * 0.12 - crack * 0.3)];
}

function panelFn(u, v, x, y) {
  // 2x2 beveled armor plates per tile
  const cx = u * 2, cy = v * 2;
  const px = cx - Math.floor(cx), py = cy - Math.floor(cy);
  const cxi = Math.floor(cx) % 2, cyi = Math.floor(cy) % 2;
  const edgeX = Math.min(px, 1 - px), edgeY = Math.min(py, 1 - py);
  const edge = Math.min(edgeX, edgeY);
  const seam = 1 - smoothstep(0.0, 0.016, edge);
  const bevel = smoothstep(0.016, 0.03, edge) * (1 - smoothstep(0.03, 0.05, edge));
  const rd = (ax, ay) => Math.hypot(px - ax, py - ay);
  let rivet = 0;
  for (const [ax, ay] of [[0.08, 0.08], [0.92, 0.08], [0.08, 0.92], [0.92, 0.92]]) {
    rivet = Math.max(rivet, 1 - smoothstep(0.012, 0.022, rd(ax, ay)));
  }
  const n = fbm(u, v, 31, 6, 4);
  const n2 = fbm(u, v, 37, 22, 2);
  const grime = smoothstep(0.52, 0.8, fbm(u, v, 53, 5, 4)) * 0.5;
  const cellVar = (hash2(cxi, cyi, 7) - 0.5) * 18;
  let b = 152 + n * 28 + n2 * 10 + cellVar - seam * 92 - grime * 34 + bevel * 16 + rivet * 42;
  // paint scratches
  const scr = fbm(u * 2.0, v * 18.0, 61, 5, 2);
  if (scr > 0.62) b -= (scr - 0.62) * 90;
  return [b, b * 1.01, b * 1.02, clamp01(0.5 + n * 0.15 - seam * 0.55 + rivet * 0.4 + bevel * 0.15)];
}

function corrugatedFn(u, v, x, y) {
  const ribs = 14;
  const s = Math.sin(u * Math.PI * 2 * ribs);
  const ridge = s * 0.5 + 0.5;
  const n = fbm(u, v, 201, 6, 4);
  const streak = smoothstep(0.55, 0.85, fbm(u * 3.0, v, 207, 4, 3));
  const grime = smoothstep(0.5, 0.85, fbm(u, v * 0.45, 211, 3, 3)) * 0.45;
  let b = 150 + ridge * 34 + n * 20 - streak * 32 - grime * 30;
  const rust = smoothstep(0.6, 0.78, streak + grime * 0.5);
  return [b + rust * 30, b * 0.99 - rust * 18, b * 0.97 - rust * 32, clamp01(0.2 + ridge * 0.6 + n * 0.1)];
}

function rustFn(u, v, x, y) {
  const n1 = fbm(u, v, 301, 5, 5);
  const n2 = fbm(u, v, 307, 18, 3);
  const n3 = fbm(u, v, 311, 2, 3);
  const t = clamp01(n1 * 0.8 + n2 * 0.25);
  const dark = smoothstep(0.35, 0.6, n1);
  const r = lerp(88, 158, t), g = lerp(58, 92, t) * (0.85 + n3 * 0.3), b = lerp(44, 54, t);
  const bare = dark * 0.35;
  return [lerp(r, 70, bare), lerp(g, 72, bare), lerp(b, 76, bare), clamp01(0.35 + n1 * 0.4 + n2 * 0.2)];
}

function sandFn(u, v, x, y) {
  const n1 = fbm(u, v, 401, 4, 5);
  const n2 = fbm(u, v, 409, 16, 3);
  const n3 = fbm(u, v, 419, 48, 2);
  const ripple = Math.sin((u + v * 0.4 + n1 * 0.25) * Math.PI * 2 * 10) * 0.5 + 0.5;
  const pebble = hash2(x, y, 33) > 0.992 ? 1 : 0;
  const dark = hash2(x, y, 71) > 0.995 ? 1 : 0;
  let b = 126 + n1 * 30 + n2 * 14 + ripple * 8 + n3 * 6 + pebble * 35 - dark * 30;
  return [b * 1.1, b * 0.98, b * 0.82, clamp01(0.35 + ripple * 0.2 + n1 * 0.3 + n2 * 0.1 + pebble * 0.2)];
}

function rockFn(u, v, x, y) {
  const n1 = fbm(u, v, 501, 4, 5);
  const n2 = fbm(u, v, 509, 12, 4);
  const strata = Math.sin((v * 5 + n1 * 2.2) * Math.PI * 2) * 0.5 + 0.5;
  const crack = 1 - smoothstep(0, 0.05, Math.abs(fbm(u, v, 521, 7, 4) - 0.5));
  let b = 86 + n1 * 36 + n2 * 22 + strata * 14 - crack * 34;
  return [b * 1.06, b * 0.97, b * 0.88, clamp01(0.35 + n1 * 0.35 + n2 * 0.2 + strata * 0.1 - crack * 0.2)];
}

function brushedFn(u, v, x, y) {
  const n1 = fbm(u * 0.35, v * 5.0, 601, 16, 3);
  const n2 = fbm(u, v, 607, 24, 3);
  const streak = fbm(u * 0.2, v * 14, 611, 8, 2);
  const scratch = smoothstep(0.62, 0.72, fbm(u * 3, v * 0.4, 617, 12, 2));
  let b = 146 + n1 * 26 + n2 * 12 + (streak - 0.5) * 36 + scratch * 22;
  const grime = smoothstep(0.62, 0.82, fbm(u, v, 631, 4, 3));
  b -= grime * 30;
  return [b * 0.98, b, b * 1.04, clamp01(0.5 + n1 * 0.14 + scratch * 0.16)];
}

/* ------------------------------------------------------------------ */
// Decal / sprite / icon canvases
/* ------------------------------------------------------------------ */
function drawRadialGlow(size = 128) {
  const c = makeCanvas(size, size), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.22, 'rgba(255,255,255,0.82)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.3)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

function drawDecal(kind) {
  const s = 128;
  const c = makeCanvas(s, s), ctx = c.getContext('2d');
  const cx = s / 2, cy = s / 2;
  ctx.translate(cx, cy);
  // base hole
  const holeR = kind === 'metal' ? 8 : kind === 'sand' ? 11 : 9;
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, holeR * 2.2);
  if (kind === 'metal') {
    g.addColorStop(0, 'rgba(6,6,8,0.98)');
    g.addColorStop(0.42, 'rgba(10,10,12,0.96)');
    g.addColorStop(0.62, 'rgba(190,180,160,0.85)');
    g.addColorStop(1, 'rgba(80,75,70,0)');
  } else if (kind === 'sand') {
    g.addColorStop(0, 'rgba(28,22,15,0.8)');
    g.addColorStop(0.45, 'rgba(60,48,34,0.6)');
    g.addColorStop(1, 'rgba(80,65,45,0)');
  } else {
    g.addColorStop(0, 'rgba(12,12,12,0.96)');
    g.addColorStop(0.44, 'rgba(25,24,22,0.92)');
    g.addColorStop(0.62, 'rgba(150,146,136,0.75)');
    g.addColorStop(1, 'rgba(110,105,96,0)');
  }
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, holeR * 2.2, 0, Math.PI * 2); ctx.fill();
  // impact rays / cracks
  const rays = kind === 'sand' ? 14 : 9;
  ctx.lineCap = 'round';
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 + Math.random() * 0.5;
    const len = holeR * (kind === 'metal' ? 2.5 + Math.random() * 3.4 : 1.8 + Math.random() * 2.4);
    ctx.strokeStyle = kind === 'metal' ? 'rgba(210,200,180,0.55)' : kind === 'sand' ? 'rgba(35,28,20,0.38)' : 'rgba(200,195,185,0.55)';
    ctx.lineWidth = kind === 'sand' ? 1.6 : 1.1 + Math.random() * 1.2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * holeR * 0.7, Math.sin(a) * holeR * 0.7);
    ctx.lineTo(Math.cos(a + 0.08) * len * 0.6, Math.sin(a + 0.08) * len * 0.6);
    ctx.lineTo(Math.cos(a - 0.05) * len, Math.sin(a - 0.05) * len);
    ctx.stroke();
  }
  return c;
}

function drawScorch() {
  const s = 256, c = makeCanvas(s, s), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(4,4,4,0.92)');
  g.addColorStop(0.3, 'rgba(8,7,6,0.72)');
  g.addColorStop(0.62, 'rgba(16,13,10,0.34)');
  g.addColorStop(1, 'rgba(20,16,12,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, r = 40 + Math.random() * 72;
    const x = s / 2 + Math.cos(a) * r * 0.55, y = s / 2 + Math.sin(a) * r * 0.55;
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r * 0.7);
    rg.addColorStop(0, 'rgba(5,4,3,0.28)');
    rg.addColorStop(1, 'rgba(5,4,3,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return c;
}

function drawReticle(style = 'holo') {
  const s = 256, c = makeCanvas(s, s), ctx = c.getContext('2d');
  ctx.translate(s / 2, s / 2);
  ctx.strokeStyle = '#ff6a45';
  ctx.fillStyle = '#ff8a5c';
  ctx.shadowColor = '#ff5a30';
  ctx.shadowBlur = 12;
  if (style === 'holo') {
    ctx.lineWidth = 3.2;
    ctx.globalAlpha = 0.95;
    ctx.beginPath(); ctx.arc(0, 0, 54, 0, Math.PI * 2); ctx.stroke();
    // broken outer arcs
    for (let i = 0; i < 4; i++) {
      const a0 = i * Math.PI / 2 + 0.22, a1 = a0 + 0.55;
      ctx.beginPath(); ctx.arc(0, 0, 78, a0, a1); ctx.stroke();
      const dx = Math.cos(a0 - 0.1) * 94, dy = Math.sin(a0 - 0.1) * 94;
      ctx.beginPath(); ctx.arc(dx, dy, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
    // tick lines
    ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 16, Math.sin(a) * 16);
      ctx.lineTo(Math.cos(a) * 32, Math.sin(a) * 32);
      ctx.stroke();
    }
  } else {
    // low-profile iron/reflex dot
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 3.4;
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 30);
      ctx.lineTo(Math.cos(a) * 46, Math.sin(a) * 46);
      ctx.stroke();
    }
  }
  return c;
}

function drawGrass() {
  const w = 256, h = 256, c = makeCanvas(w, h), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  const rnd = (() => { let s = 1337; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); })();
  for (let i = 0; i < 46; i++) {
    const baseX = w * (0.12 + rnd() * 0.76), baseY = h - 4;
    const height = h * (0.35 + rnd() * 0.6);
    const lean = (rnd() - 0.5) * 120;
    const width = 2 + rnd() * 4;
    const dry = rnd();
    const col = dry > 0.6 ? [150 + rnd() * 30, 128 + rnd() * 22, 78 + rnd() * 25] : [96 + rnd() * 30, 100 + rnd() * 26, 56 + rnd() * 20];
    ctx.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${0.82 + rnd() * 0.18})`;
    ctx.beginPath();
    ctx.moveTo(baseX - width, baseY);
    ctx.quadraticCurveTo(baseX + lean * 0.35 - width * 0.3, baseY - height * 0.55, baseX + lean, baseY - height);
    ctx.quadraticCurveTo(baseX + lean * 0.35 + width * 0.5, baseY - height * 0.5, baseX + width, baseY);
    ctx.closePath();
    ctx.fill();
  }
  const tex = canvasTexture(c, { srgb: true, anisotropy: 4, wrap: false });
  return tex;
}

/* ------------------------------------------------------------------ */
// Signs, holograms & letters
/* ------------------------------------------------------------------ */
const FONT = {
  head: 'Rajdhani',
  display: 'Orbitron',
  mono: 'Share Tech Mono',
};

function plateBackground(ctx, w, h, { bg = '#0b1118', border = '#ff9d4d', noise = true } = {}) {
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  if (noise) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,0.07)');
    g.addColorStop(0.45, 'rgba(255,255,255,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.35)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    let s = 91;
    for (let i = 0; i < 600; i++) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const x = (s % w), y = (s >>> 10) % h;
      const a = ((s >>> 20) % 20) / 255;
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.fillRect(x, y, 2, 1);
    }
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = Math.max(2, w * 0.004);
  ctx.strokeRect(w * 0.012, h * 0.03, w * 0.976, h * 0.94);
  // accent cut at top-left
  ctx.fillStyle = border;
  ctx.fillRect(w * 0.012, h * 0.03, w * 0.015, h * 0.94);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  for (let i = 0; i < 12; i++) {
    ctx.fillRect(w * 0.012, h * (0.1 + i * 0.065), w * 0.015, h * 0.03);
  }
}

function signTexture(w, h, draw, { transparent = false } = {}) {
  const c = makeCanvas(w, h), ctx = c.getContext('2d');
  if (!transparent) ctx.clearRect(0, 0, w, h);
  draw(ctx, w, h);
  const tex = canvasTexture(c, { srgb: true, anisotropy: 8, wrap: false });
  return tex;
}

function spaced(ctx, text, x, y, spacing, { align = 'left', stroke = false } = {}) {
  // manual letter spacing for browsers without ctx.letterSpacing
  const chars = [...text];
  let total = 0;
  const widths = chars.map((ch) => { const w = ctx.measureText(ch).width; total += w + spacing; return w; });
  total -= spacing;
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  const prevAlign = ctx.textAlign;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    if (stroke) ctx.strokeText(chars[i], cx, y);
    else ctx.fillText(chars[i], cx, y);
    cx += widths[i] + spacing;
  }
  ctx.textAlign = prevAlign;
}

function makeZoneSign({ code, cn, en, sub, accent = '#ff9d4d', dark = '#0a1017' }) {
  return signTexture(1024, 360, (ctx, w, h) => {
    plateBackground(ctx, w, h, { bg: dark, border: accent });
    ctx.fillStyle = accent;
    ctx.fillRect(w * 0.045, h * 0.12, w * 0.012, h * 0.42);
    ctx.font = `800 ${Math.floor(h * 0.3)}px ${FONT.display}`;
    ctx.fillStyle = accent;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(code, w * 0.075, h * 0.42);
    ctx.font = `700 ${Math.floor(h * 0.19)}px ${FONT.head}`;
    ctx.fillStyle = '#f1f4f7';
    spaced(ctx, en, w * 0.22, h * 0.37, 5);
    ctx.font = `700 ${Math.floor(h * 0.17)}px "Microsoft YaHei", sans-serif`;
    ctx.fillStyle = '#cbd5dd';
    spaced(ctx, cn, w * 0.22, h * 0.56, 4);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(w * 0.075, h * 0.66, w * 0.85, 2);
    ctx.font = `500 ${Math.floor(h * 0.095)}px ${FONT.mono}`;
    ctx.fillStyle = 'rgba(230,238,244,0.62)';
    spaced(ctx, sub, w * 0.075, h * 0.81, 2);
    // hazard dashes
    ctx.fillStyle = accent;
    for (let i = 0; i < 9; i++) {
      ctx.save();
      ctx.translate(w * 0.72 + i * 26, h * 0.78);
      ctx.rotate(-0.5);
      ctx.fillRect(0, 0, 12, 24);
      ctx.restore();
    }
  });
}

function makeTankSign(label, sub, accent = '#ffb35c') {
  return signTexture(512, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = accent;
    ctx.fillRect(20, 30, 10, h - 60);
    ctx.font = `800 112px ${FONT.display}`;
    ctx.fillStyle = '#f2f0e9';
    ctx.fillText(label, 54, 132);
    ctx.font = `600 30px ${FONT.head}`;
    ctx.fillStyle = 'rgba(240,236,228,0.72)';
    spaced(ctx, sub, 58, 180, 4);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(58, 202, 330, 3);
  }, { transparent: true });
}

function makeContainerSign(text, sub, accent) {
  return signTexture(768, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 28, w * 0.014, h * 0.56);
    ctx.font = `800 86px ${FONT.display}`;
    ctx.fillStyle = 'rgba(9,13,18,0.82)';
    ctx.fillText(text, 32, 112);
    ctx.font = `700 36px ${FONT.head}`;
    ctx.fillStyle = 'rgba(9,13,18,0.66)';
    spaced(ctx, sub, 34, 164, 2);
    // stencil block marks
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? accent : 'rgba(9,13,18,0.55)';
      ctx.fillRect(34 + i * 28, 196, 17, 26);
    }
  }, { transparent: true });
}

function makeGroundLetter(letter, label = 'OBJECTIVE', accent = '#ff9d4d') {
  return signTexture(512, 512, (ctx, w, h) => {
    ctx.translate(w / 2, h / 2);
    ctx.clearRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.88;
    ctx.lineWidth = 12;
    ctx.setLineDash([84, 26]);
    ctx.beginPath(); ctx.arc(0, 0, 206, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 166, 0, Math.PI * 2); ctx.stroke();
    ctx.rotate(-0.12);
    ctx.font = `900 230px ${FONT.display}`;
    ctx.fillStyle = accent;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, 0, 4);
    ctx.rotate(0.12);
    ctx.font = `700 30px ${FONT.head}`;
    ctx.fillStyle = accent;
    ctx.textAlign = 'center';
    spaced(ctx, label, 0, 144, 8, { align: 'center' });
    spaced(ctx, 'ZONE', 0, -132, 16, { align: 'center' });
  }, { transparent: true });
}

function makeHoloPanel(kind = 'online') {
  const accent = kind === 'offline' ? '#ff5548' : kind === 'warn' ? '#ffb14d' : '#62e3e8';
  const title = kind === 'offline' ? 'SIGNAL LOST' : kind === 'warn' ? 'CONTAINMENT BREACH' : 'SYSTEM ONLINE';
  return signTexture(512, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(2,10,14,0.55)';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = accent;
    ctx.fillRect(22, 24, 10, 10);
    ctx.font = `700 28px ${FONT.head}`;
    ctx.fillText(title, 44, 42);
    ctx.font = `400 20px ${FONT.mono}`;
    ctx.globalAlpha = 0.75;
    for (let i = 0; i < 5; i++) {
      const y = 84 + i * 28;
      const len = [180, 260, 140, 300, 220][i];
      ctx.fillStyle = accent;
      ctx.fillRect(26, y, len * (0.8 + Math.random() * 0.2), 8);
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.fillRect(26, y + 12, w - 80, 2);
    }
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = accent;
    ctx.beginPath();
    for (let x = 26; x < w - 26; x += 12) {
      const y = 220 - Math.sin(x * 0.09) * 8 - Math.random() * 8;
      if (x === 26) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }, { transparent: true });
}

function makeHazardStripe() {
  const c = makeCanvas(256, 128), ctx = c.getContext('2d');
  ctx.fillStyle = '#e8b22b';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#121417';
  for (let i = -4; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 42, 128); ctx.lineTo(i * 42 + 22, 128); ctx.lineTo(i * 42 + 86, 0); ctx.lineTo(i * 42 + 64, 0);
    ctx.closePath(); ctx.fill();
  }
  // wear
  ctx.fillStyle = 'rgba(20,18,14,0.25)';
  for (let i = 0; i < 80; i++) ctx.fillRect(Math.random() * 256, Math.random() * 128, 2 + Math.random() * 8, 1 + Math.random() * 3);
  return canvasTexture(c, { srgb: true, anisotropy: 8 });
}

function makeNoiseStrip() {
  // reusable film-grain-ish UI noise not needed; kept for completeness
  return null;
}

/* ------------------------------------------------------------------ */
// Public factory
/* ------------------------------------------------------------------ */
export function buildTextures(renderer) {
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const textures = {};

  const S = 512;
  textures.concrete = buildSurface(S, concreteFn, 3.6, aniso);
  textures.concreteDark = buildSurface(S, concreteDarkFn, 3.4, aniso);
  textures.panel = buildSurface(S, panelFn, 4.2, aniso);
  textures.corrugated = buildSurface(S, corrugatedFn, 5.0, aniso);
  textures.rust = buildSurface(384, rustFn, 3.0, aniso);
  textures.sand = buildSurface(S, sandFn, 3.0, aniso);
  textures.rock = buildSurface(S, rockFn, 4.0, aniso);
  textures.brushed = buildSurface(384, brushedFn, 2.2, aniso);

  const glowC = drawRadialGlow(128);
  textures.glow = canvasTexture(glowC, { srgb: true, anisotropy: 4, wrap: false });
  textures.smoke = canvasTexture(drawRadialGlow(128), { srgb: true, anisotropy: 4, wrap: false });

  const mkDecal = (kind) => canvasTexture(drawDecal(kind), { srgb: true, anisotropy: 4, wrap: false });
  textures.decalMetal = mkDecal('metal');
  textures.decalConcrete = mkDecal('concrete');
  textures.decalSand = mkDecal('sand');
  textures.scorch = canvasTexture(drawScorch(), { srgb: true, anisotropy: 4, wrap: false });
  textures.reticleHolo = canvasTexture(drawReticle('holo'), { srgb: true, anisotropy: 4, wrap: false });
  textures.reticlePistol = canvasTexture(drawReticle('pistol'), { srgb: true, anisotropy: 4, wrap: false });
  textures.grass = drawGrass();

  // ---- Signs ----
  const signs = {};
  signs.zoneA = makeZoneSign({ code: 'A', cn: '通讯枢纽', en: 'COMMS ARRAY', sub: 'SIGNAL RELAY // SECTOR WEST', accent: '#5fe0e6' });
  signs.zoneB = makeZoneSign({ code: 'B', cn: '精炼厂', en: 'REFINERY', sub: 'HELIOS FUEL PROCESSING // SECTOR EAST', accent: '#ffb054' });
  signs.zoneC = makeZoneSign({ code: 'C', cn: '指挥中枢', en: 'COMMAND CITADEL', sub: 'IRON VEIL C2 NODE // SECTOR NORTH', accent: '#ff4d42', dark: '#130b0c' });
  signs.logistics = makeZoneSign({ code: '04', cn: '物流仓储', en: 'LOGISTICS BAY', sub: 'CARGO HANDLING // AUTHORIZED ONLY', accent: '#ffc56b' });
  signs.landing = makeZoneSign({ code: '01', cn: '登陆区', en: 'LANDING ZONE', sub: 'K-7 OUTPOST // HELIOS RIFT', accent: '#ff9d4d' });

  signs.gate = signTexture(1536, 384, (ctx, w, h) => {
    plateBackground(ctx, w, h, { bg: '#090f16', border: '#ff9d4d' });
    ctx.fillStyle = '#ff9d4d';
    ctx.fillRect(w * 0.035, h * 0.17, 16, h * 0.6);
    ctx.font = `900 152px ${FONT.display}`;
    ctx.fillStyle = '#f3f5f7';
    spaced(ctx, 'HELIOS RIFT', 94, h * 0.53, 10);
    ctx.font = `700 46px ${FONT.head}`;
    ctx.fillStyle = '#ffb168';
    spaced(ctx, 'K-7 OUTPOST  //  赫利俄斯裂谷前哨站', 98, h * 0.77, 4);
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fillRect(w * 0.66, h * 0.2, 2, h * 0.46);
    ctx.font = `500 34px ${FONT.mono}`;
    ctx.fillStyle = 'rgba(230,235,240,0.6)';
    ctx.fillText('SECTOR 07', w * 0.69, h * 0.34);
    ctx.fillText('18:42 SOL-7', w * 0.69, h * 0.47);
    ctx.fillText('CLEARANCE OMEGA', w * 0.69, h * 0.6);
    ctx.fillStyle = '#ff9d4d';
    for (let i = 0; i < 4; i++) ctx.fillRect(w * 0.835 + i * 32, h * 0.68, 20, 20);
  });

  signs.containers = [
    makeContainerSign('HELIOS', 'ORBITAL FREIGHT // K-7', '#ff9d4d'),
    makeContainerSign('K-7 CARGO', 'PRIORITY 02 // RIFLE', '#62e3e8'),
    makeContainerSign('NORTHSTAR', 'HEAVY INDUSTRIES', '#c5d1d8'),
    makeContainerSign('VEKTOR', 'FUEL CELLS // HAZMAT', '#ffb054'),
    makeContainerSign('AXIOM', 'LOGISTICS DIVISION', '#6fd4b8'),
    makeContainerSign('DANGER', 'FLAMMABLE // NO OPEN FLAME', '#ff5a45'),
  ];
  signs.tanks = [
    makeTankSign('H-01', 'HYDRO-CELL STORAGE', '#ffb054'),
    makeTankSign('H-02', 'HYDRO-CELL STORAGE', '#ffb054'),
    makeTankSign('H-03', 'COOLANT RESERVE', '#62e3e8'),
    makeTankSign('V-09', 'VOLATILE // CLASS A', '#ff6a4a'),
  ];
  signs.warning = [
    signTexture(512, 160, (ctx, w, h) => {
      ctx.fillStyle = '#e8b22b'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#111'; ctx.fillRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = '#e8b22b'; ctx.font = `800 66px ${FONT.display}`; ctx.textAlign = 'center';
      ctx.fillText('DANGER', w / 2, 84);
      ctx.font = `700 28px ${FONT.head}`; ctx.fillStyle = '#f2e8c8';
      spaced(ctx, 'HIGH VOLTAGE // 高压危险', w / 2, 124, 3, { align: 'center' });
    }),
    signTexture(512, 160, (ctx, w, h) => {
      plateBackground(ctx, w, h, { bg: '#e8b22b', border: '#111' });
      ctx.fillStyle = '#111'; ctx.font = `800 64px ${FONT.display}`; ctx.textAlign = 'center';
      ctx.fillText('RESTRICTED', w / 2, 82);
      ctx.font = `700 30px ${FONT.head}`; ctx.textAlign = 'center';
      spaced(ctx, 'AUTHORIZED PERSONNEL ONLY', w / 2, 124, 3, { align: 'center' });
    }),
  ];
  textures.signs = signs;

  textures.groundA = makeGroundLetter('A', 'COMMS ARRAY', '#62e3e8');
  textures.groundB = makeGroundLetter('B', 'REFINERY', '#ffb054');
  textures.groundC = makeGroundLetter('C', 'COMMAND', '#ff5147');
  textures.groundLZ = makeGroundLetter('LZ', 'LANDING ZONE', '#ff9d4d');

  textures.holoOnline = makeHoloPanel('online');
  textures.holoWarning = makeHoloPanel('warn');
  textures.holoOffline = makeHoloPanel('offline');
  textures.hazard = makeHazardStripe();
  textures.noiseStrip = makeNoiseStrip();

  return textures;
}

export { makeCanvas, canvasTexture, smoothstep, clamp01 };
