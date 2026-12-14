/**
 * 《余烬协议 / EMBER PROTOCOL》—— 全程序化 Web Audio 音频引擎
 * ---------------------------------------------------------------------------
 * 设计目标：
 *  - 不加载任何外部音频文件，所有声音（枪声、环境、配乐）都由 Web Audio 实时合成；
 *  - 总线：master → DynamicsCompressor → 安全软限幅 → 高通(22Hz) → 输出增益(0.95) → destination；
 *    sfx / music 子总线 + 共享卷积混响（程序化 IR）；
 *  - 所有音效在未初始化 / 上下文未运行时安全 no-op，不抛异常；
 *  - 节点即用即弃：每个短音效结束时通过 onended 断开整条链路，交给 GC；
 *  - 音乐用前瞻调度器（lookahead ≈ 0.15s，内部 25ms 定时器 + 外部 update 双重驱动），
 *    页面隐藏 / 上下文挂起后不堆积，恢复时自动重新对齐节拍。
 *
 * 说明：本文件只依赖浏览器 Web Audio API，无任何 import。模块顶层不访问 window /
 * AudioContext（只在方法内部使用），因此可以被静态导入。
 */

/* ============================================================================
 * 1. 常量与纯工具函数（模块顶层，不触碰 DOM / AudioContext）
 * ========================================================================== */

/** 音乐调度前瞻时间（秒） */
const SCHED_AHEAD = 0.15;
/** 内部定时器间隔（毫秒） */
const SCHED_INTERVAL_MS = 25;
/** 100 BPM → 四分音符 0.6s */
const BEAT_DUR = 0.6;
/** 十六分音符 0.15s */
const STEP_DUR = BEAT_DUR / 4;
const BEATS_PER_BAR = 4;
/** 每个和弦持续 2 小节（8 拍 = 4.8s） */
const BARS_PER_CHORD = 2;
/** 音乐层次增益平滑时间常数（秒） */
const LAYER_TAU = 0.5;

const clamp = (x, lo, hi) => (x < lo ? lo : x > hi ? hi : x);
const num = (x, fallback = 0) => {
  if (x === null || x === undefined || x === '') return fallback;
  const n = typeof x === 'number' ? x : Number(x);
  return Number.isFinite(n) ? n : fallback;
};
/** MIDI 音高 → 频率 */
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

/**
 * D 小调和声进行：Dm → Bb → F → C
 *  - pad : 铺底和弦的 4 个 MIDI 音高
 *  - bass: 低音根音（MIDI）
 *  - arp : Boss 层高音 ostinato 的循环音型
 *  - bell: title 模式钟声动机可选音高
 */
const CHORDS = [
  { name: 'Dm', pad: [50, 53, 57, 62], bass: 38, arp: [74, 77, 81, 86], bell: [74, 77, 81, 84, 86, 89] },
  { name: 'Bb', pad: [46, 50, 53, 58], bass: 34, arp: [74, 77, 82, 86], bell: [74, 77, 82, 86, 89] },
  { name: 'F', pad: [53, 57, 60, 65], bass: 41, arp: [72, 77, 81, 84], bell: [72, 77, 81, 84, 89] },
  { name: 'C', pad: [48, 55, 60, 64], bass: 36, arp: [72, 76, 79, 84], bell: [72, 76, 79, 84, 88] },
];

/* ============================================================================
 * 2. AudioEngine
 * ========================================================================== */

export class AudioEngine {
  constructor() {
    /** @type {AudioContext|null} */
    this.ctx = null;
    this._ready = false;
    this._initing = false;

    this.mode = 'title';
    this.intensity = 0;
    /** 默认音量：配乐默认为主 music 总线增益的 0.5（总输出约 40%–60% 区间） */
    this.vol = { master: 0.8, music: 0.5, sfx: 0.85 };

    // 失真曲线不需要 AudioContext，构造函数里一次生成，之后所有 waveshaper 复用
    this._curves = {
      soft: this._makeCurve(1.0, 0),   // 温和软限幅 / 总线保护
      drive: this._makeCurve(3.2, 0.06), // 中等失真（机械 / 贝斯 / 号角）
      fuzz: this._makeCurve(7.0, 0.15),  // 强失真（枪声主体 / 爆炸）
    };

    /** @type {Record<string, AudioBuffer>} 复用噪声缓冲 */
    this._noise = {};
    this._timer = null;
    this._onVisibility = null;
    this._lastDt = 0;

    // 音乐调度状态
    this._beatIndex = 0;
    this._nextBeatTime = 0;
    this._nextBoomAt = 0;

    // 运行期节点（init 后填充）
    this.masterGain = null;
    this.compressor = null;
    this.safetyLimiter = null;
    this.outputGain = null;
    this.sfxBus = null;
    this.musicBus = null;
    this.sfxSend = null;
    this.musicSend = null;
    this.reverb = null;
    this.reverbReturn = null;

    /** 音乐各层输入增益：pad / drone / rhythm / ostinato / motif */
    this.layers = null;
    /** @type {{gain: GainNode, filter: BiquadFilterNode}[]} */
    this.padChords = [];
    /** 环境声控制节点 */
    this.ambience = null;
    /** 持久节点引用（防 GC，dispose 时统一释放） */
    this._persistentNodes = [];
  }

  /* ==========================================================================
   * 2.1 生命周期
   * ======================================================================== */

  /** 当前是否已经初始化并可用（不要求上下文处于 running） */
  get ready() {
    return this._ready === true && this.ctx !== null;
  }

  /**
   * 首次用户手势时调用：创建 AudioContext 与完整音频图、噪声缓冲、混响、环境声与音乐调度器。
   * 幂等；在任何阶段失败都不会抛出异常（音频自动禁用，游戏继续）。
   */
  init() {
    if (this._ready || this._initing) return;
    if (typeof window === 'undefined') return;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (typeof Ctor !== 'function') return;

    this._initing = true;
    let ctx = null;
    try {
      ctx = new Ctor();
      this.ctx = ctx;

      this._buildGraph();
      this._noise = {
        white: this._makeNoise('white', 3),
        brown: this._makeNoise('brown', 4),
        pink: this._makeNoise('pink', 3),
      };
      this._buildMusic();
      this._buildAmbience();

      this._ready = true;
      this._applyVolumes(0.02, true);
      this._applyLayers(true);

      // 页面可见性变化：恢复可见时把节拍时钟重新对齐，避免补播隐藏期间堆积的事件
      this._onVisibility = () => {
        if (!this._ready || !this.ctx) return;
        if (typeof document !== 'undefined' && !document.hidden) {
          const now = this.ctx.currentTime;
          this._beatIndex = 0;
          this._nextBeatTime = now + 0.06;
          this._nextBoomAt = Math.max(this._nextBoomAt, now + 2);
        }
      };
      if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
        document.addEventListener('visibilitychange', this._onVisibility);
      }

      this._beatIndex = 0;
      this._nextBeatTime = ctx.currentTime + 0.12;
      this._nextBoomAt = ctx.currentTime + 8 + Math.random() * 12;
      this._timer = setInterval(() => this._scheduleTick(), SCHED_INTERVAL_MS);

      // 若上下文因浏览器策略仍处于 suspended，顺手尝试恢复（失败不抛出）
      if (ctx.state === 'suspended') {
        try {
          const p = ctx.resume();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (_) { /* ignore */ }
      }
    } catch (err) {
      // 音频初始化失败不能影响游戏主流程
      try { console.warn('[AudioEngine] 初始化失败，音频已禁用：', err); } catch (_) {}
      this._ready = false;
      if (this._timer) {
        try { clearInterval(this._timer); } catch (_) {}
        this._timer = null;
      }
      if (this._onVisibility && typeof document !== 'undefined' &&
          typeof document.removeEventListener === 'function') {
        try { document.removeEventListener('visibilitychange', this._onVisibility); } catch (_) {}
      }
      this._onVisibility = null;
      this.ctx = null;
      if (ctx) { try { ctx.close(); } catch (_) {} }
    } finally {
      this._initing = false;
    }
  }

  /** 若上下文被挂起（自动播放策略 / 切后台 / 移动端中断），恢复它 */
  resume() {
    if (!this.ctx) return;
    try {
      if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } catch (_) { /* ignore */ }
  }

  /** 可选辅助：停止定时器、移除监听并关闭上下文（主程序一般不需要调用） */
  dispose() {
    if (this._timer) {
      try { clearInterval(this._timer); } catch (_) {}
      this._timer = null;
    }
    if (this._onVisibility && typeof document !== 'undefined' &&
        typeof document.removeEventListener === 'function') {
      try { document.removeEventListener('visibilitychange', this._onVisibility); } catch (_) {}
    }
    this._onVisibility = null;
    this._ready = false;
    const ctx = this.ctx;
    this.ctx = null;
    if (ctx) {
      try { if (ctx.state !== 'closed') ctx.close(); } catch (_) {}
    }
  }

  /* ==========================================================================
   * 2.2 音量 / 模式 / 强度 / 每帧更新
   * ======================================================================== */

  /**
   * 设置总线音量（0..1），支持只传部分字段，平滑过渡。
   * @param {{master?: number, music?: number, sfx?: number}} v
   */
  setVolumes(v) {
    if (!v || typeof v !== 'object') return;
    if (v.master !== undefined) this.vol.master = clamp(num(v.master, this.vol.master), 0, 1);
    if (v.music !== undefined) this.vol.music = clamp(num(v.music, this.vol.music), 0, 1);
    if (v.sfx !== undefined) this.vol.sfx = clamp(num(v.sfx, this.vol.sfx), 0, 1);
    if (this.ctx) this._applyVolumes(0.06, false);
  }

  _applyVolumes(tau = 0.06, immediate = false) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const set = (param, value) => {
      if (!param) return;
      try {
        if (immediate) {
          param.cancelScheduledValues(t);
          param.setValueAtTime(value, t);
        } else {
          param.cancelScheduledValues(t);
          param.setTargetAtTime(value, t, Math.max(0.01, tau));
        }
      } catch (_) {
        try { param.value = value; } catch (_) {}
      }
    };
    set(this.masterGain && this.masterGain.gain, this.vol.master);
    set(this.sfxBus && this.sfxBus.gain, this.vol.sfx);
    set(this.musicBus && this.musicBus.gain, this.vol.music);
    set(this.sfxSend && this.sfxSend.gain, this.vol.sfx * 0.55);
    set(this.musicSend && this.musicSend.gain, this.vol.music * 0.7);
  }

  /**
   * 切换模式：'title' | 'game' | 'paused'。
   * 只改变各层的目标增益，用 setTargetAtTime(≈0.5s) 平滑过渡。
   */
  setMode(mode) {
    if (mode !== 'title' && mode !== 'game' && mode !== 'paused') return;
    this.mode = mode;
    if (this.ready) {
      this._applyLayers(false);
      this._scheduleTick();
    }
  }

  /**
   * 设置战斗强度：0 = 平静探索，1 = 交战中，2 = Boss 战。
   */
  setIntensity(level) {
    const lvl = clamp(Math.round(num(level, 0)), 0, 2);
    this.intensity = lvl;
    if (this.ready) {
      this._applyLayers(false);
      this._scheduleTick();
    }
  }

  /**
   * 每帧调用（也可以不调用，内部定时器同样驱动调度）。
   * dt 仅作兼容保留；所有定时都基于 AudioContext 时钟，可安全重复调用。
   */
  update(dt) {
    this._lastDt = num(dt, 0);
    this._scheduleTick();
  }

  _applyLayers(immediate = false) {
    if (!this.ctx || !this.layers) return;
    const t = this.ctx.currentTime;
    const L = { pad: 0, drone: 0, rhythm: 0, ostinato: 0, motif: 0 };
    const A = { wind: 0.8, hum: 0.5 };
    const mode = this.mode;
    const lv = this.intensity;

    if (mode === 'title') {
      // 标题：氛围 Pad + 钟声动机，几乎无节奏
      L.pad = 0.92;
      L.drone = 0.2;
      L.motif = 0.9;
      A.wind = 1.0;
      A.hum = 0.35;
    } else if (mode === 'paused') {
      // 暂停：只留一点极轻的垫底，环境风也被压低
      L.pad = 0.14;
      L.drone = 0.1;
      A.wind = 0.2;
      A.hum = 0.08;
    } else {
      // game：三档强度逐层叠加
      A.wind = 0.82;
      A.hum = 0.55;
      if (lv <= 0) {
        // 探索层刻意压低，让强度 1/2 的节奏层一进来就有明显推进感
        L.pad = 0.24;
        L.drone = 0.36;
        L.rhythm = 0.42; // 只安排稀疏低音脉冲 / 氛围纹理
      } else if (lv === 1) {
        L.pad = 0.46;
        L.drone = 0.28;
        L.rhythm = 0.85;
      } else {
        L.pad = 0.56;
        L.drone = 0.4;
        L.rhythm = 0.95;
        L.ostinato = 0.85;
        A.wind = 0.7;
      }
    }

    const smooth = (param, value) => {
      if (!param) return;
      try {
        param.cancelScheduledValues(t);
        if (immediate) param.setValueAtTime(value, t);
        else param.setTargetAtTime(value, t, LAYER_TAU);
      } catch (_) {
        try { param.value = value; } catch (_) {}
      }
    };
    for (const key of Object.keys(L)) smooth(this.layers[key] && this.layers[key].gain, L[key]);
    if (this.ambience) {
      smooth(this.ambience.windLevel && this.ambience.windLevel.gain, A.wind);
      smooth(this.ambience.humLevel && this.ambience.humLevel.gain, A.hum);
    }
  }

  /* ==========================================================================
   * 2.3 音频图 / 噪声缓冲 / 卷积混响 IR
   * ======================================================================== */

  _buildGraph() {
    const ctx = this.ctx;

    const master = ctx.createGain();
    master.gain.value = this.vol.master;

    // 总线压缩器：控制枪声 / 爆炸峰值，保留动态余量（headroom）
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.knee.value = 12;
    comp.ratio.value = 4;
    comp.attack.value = 0.003;
    comp.release.value = 0.25;

    // 去掉次声 / 直流
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 22;
    hp.Q.value = 0.7;

    // 输出留 5% headroom
    const out = ctx.createGain();
    out.gain.value = 0.95;

    // 末端软限幅器：压缩器之后再兜一层底，保证任何音量设置下都不出现数字削波
    // 注意：这里刻意不用 oversample —— 过采样重采样滤波器的振铃会让输出超过
    // 曲线端点（实测可达 +15%），而 'none' 时 WaveShaper 逐样本查表，输出严格
    // 落在曲线范围内，headroom 才有保证。限幅只削超过 0.7 的峰值，正常音量不触发。
    const safety = ctx.createWaveShaper();
    safety.curve = this._makeLimiterCurve(0.7, 0.9);
    safety.oversample = 'none';

    master.connect(comp);
    comp.connect(safety);
    safety.connect(hp);
    hp.connect(out);
    out.connect(ctx.destination);

    this.masterGain = master;
    this.compressor = comp;
    this.safetyLimiter = safety;
    this.outputGain = out;

    // SFX / 音乐子总线
    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = this.vol.sfx;
    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.vol.music;
    this.sfxBus.connect(master);
    this.musicBus.connect(master);

    // 共享卷积混响：所有发送先汇入同一只 ConvolverNode
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this._makeIR(2.6);
    this.reverbReturn = ctx.createGain();
    this.reverbReturn.gain.value = 0.85;
    this.reverb.connect(this.reverbReturn);
    this.reverbReturn.connect(master);

    // 发送量跟随各自音量（在 _applyVolumes 中按比例乘上总线音量）
    this.sfxSend = ctx.createGain();
    this.sfxSend.gain.value = this.vol.sfx * 0.55;
    this.musicSend = ctx.createGain();
    this.musicSend.gain.value = this.vol.music * 0.7;
    this.sfxSend.connect(this.reverb);
    this.musicSend.connect(this.reverb);
  }

  /** 对称（可选不对称）软削波曲线，输出范围 [-1, 1] */
  _makeCurve(drive = 2, asym = 0) {
    const n = 1024;
    const curve = new Float32Array(n);
    const norm = Math.tanh(drive);
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1;
      let y = Math.tanh(drive * (x + asym * x * x));
      y = norm > 1e-6 ? y / norm : y;
      curve[i] = clamp(y, -1, 1);
    }
    return curve;
  }

  /**
   * 末端安全软限幅曲线：|x| <= threshold 时完全线性；超过后平滑压缩，
   * 渐近于 ceiling。WaveShaper 会把 [-1, 1] 之外的输入钳制到端点，
   * 因此最大输出不会超过曲线在 x=1 处的值（< ceiling < 1）。
   */
  _makeLimiterCurve(threshold = 0.8, ceiling = 0.96) {
    const n = 2048;
    const curve = new Float32Array(n);
    const range = Math.max(1e-4, ceiling - threshold);
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1;
      const a = Math.abs(x);
      let y = a;
      if (a > threshold) y = threshold + range * Math.tanh((a - threshold) / range);
      curve[i] = clamp(x < 0 ? -y : y, -ceiling, ceiling);
    }
    return curve;
  }

  _makeNoise(kind, seconds) {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;
    const len = Math.max(1, Math.floor(sr * seconds));
    const buf = ctx.createBuffer(1, len, sr);
    const d = buf.getChannelData(0);
    if (kind === 'brown') {
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.02 * w) / 1.02;
        d[i] = clamp(last * 3.5, -1, 1);
      }
    } else if (kind === 'pink') {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        d[i] = clamp((b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11, -1, 1);
        b6 = w * 0.115926;
      }
    } else {
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  /** 程序化立体声混响 IR：指数衰减噪声 + 少量早期反射 */
  _makeIR(seconds = 2.6) {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;
    const len = Math.max(1, Math.floor(sr * seconds));
    const pre = Math.floor(sr * 0.012);
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        if (i < pre) { d[i] = 0; continue; }
        const t = (i - pre) / sr;
        const n = Math.random() * 2 - 1;
        lp = lp * 0.68 + n * 0.32; // 让混响尾音稍暗
        const decay = Math.exp(-t * 2.1) * Math.pow(Math.max(0, 1 - i / len), 1.5);
        let early = 0;
        if (i === pre + Math.floor(sr * (0.017 + ch * 0.004))) early = 0.55;
        if (i === pre + Math.floor(sr * (0.037 + ch * 0.006))) early = 0.35;
        if (i === pre + Math.floor(sr * (0.061 + ch * 0.009))) early = 0.22;
        d[i] = lp * decay * (ch === 0 ? 1 : 0.92) + early * (ch === 0 ? 0.5 : -0.5);
      }
    }
    return buf;
  }

  /* ==========================================================================
   * 2.4 基础合成辅助（所有短音效共用）
   * ======================================================================== */

  /** 一次触发（voice）的节点 / 音源登记表 */
  _v() {
    return { nodes: [], sources: [] };
  }

  _gain(v, value = 1) {
    const g = this.ctx.createGain();
    g.gain.value = value;
    v.nodes.push(g);
    return g;
  }

  _biquad(v, type, freq = 1000, q = 0.7) {
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = Math.max(10, num(freq, 1000));
    f.Q.value = Math.max(0.0001, num(q, 0.7));
    v.nodes.push(f);
    return f;
  }

  _shaper(v, key = 'soft', oversample = 'none') {
    const w = this.ctx.createWaveShaper();
    w.curve = this._curves[key] || this._curves.soft;
    w.oversample = oversample;
    v.nodes.push(w);
    return w;
  }

  _panner(v, pan = 0) {
    const p = clamp(num(pan, 0), -1, 1);
    if (typeof this.ctx.createStereoPanner === 'function') {
      const n = this.ctx.createStereoPanner();
      n.pan.value = p;
      v.nodes.push(n);
      return n;
    }
    // 极老浏览器兼容：退化为无 pan 的增益节点
    return this._gain(v, 1);
  }

  /**
   * 在“最长寿命音源”结束时断开整条链路，交给 GC。
   * 注意：只把 onended 挂到结束最晚的音源上，避免较早结束的音源把还在响的层切断。
   */
  _end(v) {
    if (!v.sources.length) {
      for (const n of v.nodes) { try { n.disconnect(); } catch (_) {} }
      return;
    }
    let last = v.sources[0];
    for (const s of v.sources) if (s.end > last.end) last = s;
    const allNodes = v.nodes.slice();
    const allSrcs = v.sources.map((s) => s.src);
    last.src.onended = () => {
      for (const n of allNodes) { try { n.disconnect(); } catch (_) {} }
      for (const s of allSrcs) { try { s.disconnect(); } catch (_) {} }
    };
  }

  /** 音频上下文是否处于可播放状态 */
  _canPlay() {
    return this._ready === true && !!this.ctx && this.ctx.state === 'running';
  }

  /**
   * 公共音效入口的安全包装：未就绪 / 挂起时 no-op；兜底捕获异常；自动清理节点。
   * 传给 fn 的 t 为“稍微提前于当前时间”的起始时刻，v 为本次触发的登记表。
   */
  _safe(fn) {
    if (!this._canPlay()) return;
    const ctx = this.ctx;
    const v = this._v();
    try {
      fn.call(this, ctx.currentTime + 0.004, v);
    } catch (_) {
      // 音频异常不应中断游戏主循环
    } finally {
      this._end(v);
    }
  }

  /**
   * 噪声爆发：BufferSource → [WaveShaper] → [BiquadFilter] → ADSR 增益 → dest。
   * 失真放在滤波之前，方便“先失真、再下扫低通”得到有冲击力且不刺耳的枪声/爆炸。
   * 选项：buf('white'|'brown'|'pink'), rate, filter, freq, freqEnd, sweep, q,
   *       shaper('soft'|'drive'|'fuzz'), oversample, peak, attack, hold, dur
   */
  _nz(v, t, dest, o = {}) {
    const ctx = this.ctx;
    const buf = this._noise[o.buf || 'white'] || this._noise.white;
    if (!buf) return null;

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    if (o.rate) src.playbackRate.setValueAtTime(Math.max(0.25, num(o.rate, 1)), t);

    const peak = Math.max(0.0001, num(o.peak, 0.3));
    const attack = Math.max(0.0005, num(o.attack, 0.002));
    const hold = Math.max(0, num(o.hold, 0));
    const decay = Math.max(0.01, num(o.dur, 0.1));
    const endT = t + attack + hold + decay;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    if (hold > 0) g.gain.setValueAtTime(peak, t + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, endT);

    let node = src;
    if (o.shaper) {
      const w = ctx.createWaveShaper();
      w.curve = this._curves[o.shaper] || this._curves.soft;
      w.oversample = o.oversample || 'none';
      node.connect(w);
      node = w;
      v.nodes.push(w);
    }
    if (o.filter && o.filter !== 'none') {
      const f = ctx.createBiquadFilter();
      f.type = o.filter;
      const f0 = Math.max(20, num(o.freq, 1000));
      f.frequency.setValueAtTime(f0, t);
      if (o.freqEnd) {
        const f1 = Math.max(20, num(o.freqEnd, f0));
        const sweep = Math.max(0.005, num(o.sweep, attack + hold + decay));
        f.frequency.exponentialRampToValueAtTime(f1, t + sweep);
      }
      f.Q.value = Math.max(0.0001, num(o.q, 0.7));
      node.connect(f);
      node = f;
      v.nodes.push(f);
    }
    node.connect(g);
    g.connect(dest);
    v.nodes.push(g);

    // 每次从噪声缓冲的随机位置起播，避免连发时听感完全重复
    const maxOff = Math.max(0, buf.duration - 0.15);
    const off = Math.random() * maxOff;
    src.start(t, off);
    src.stop(endT + 0.03);
    v.sources.push({ src, end: endT + 0.03 });
    return g;
  }

  /**
   * 振荡器音：Oscillator → [BiquadFilter] → [WaveShaper] → ADSR 增益 → dest。
   * 选项：type, freq, freqEnd, sweep, detune,
   *       filter, cutoff, cutoffEnd, cutoffSweep, q,
   *       shaper, oversample, peak, attack, hold, decay
   */
  _osc(v, t, dest, o = {}) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = o.type || 'sine';

    const f0 = Math.max(10, num(o.freq, 440));
    osc.frequency.setValueAtTime(f0, t);
    if (o.freqEnd) {
      const f1 = Math.max(10, num(o.freqEnd, f0));
      const sweep = Math.max(0.005, num(o.sweep, 0.1));
      osc.frequency.exponentialRampToValueAtTime(f1, t + sweep);
    }
    if (o.detune) osc.detune.setValueAtTime(num(o.detune, 0), t);

    const peak = Math.max(0.0001, num(o.peak, 0.2));
    const attack = Math.max(0.0005, num(o.attack, 0.002));
    const hold = Math.max(0, num(o.hold, 0));
    const decay = Math.max(0.01, num(o.decay, 0.1));
    const endT = t + attack + hold + decay;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    if (hold > 0) g.gain.setValueAtTime(peak, t + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, endT);

    let node = osc;
    if (o.filter && o.filter !== 'none') {
      const f = ctx.createBiquadFilter();
      f.type = o.filter;
      const c0 = Math.max(20, num(o.cutoff, 1000));
      f.frequency.setValueAtTime(c0, t);
      if (o.cutoffEnd) {
        const c1 = Math.max(20, num(o.cutoffEnd, c0));
        const cs = Math.max(0.005, num(o.cutoffSweep, attack + hold + decay));
        f.frequency.exponentialRampToValueAtTime(c1, t + cs);
      }
      f.Q.value = Math.max(0.0001, num(o.q, 0.7));
      node.connect(f);
      node = f;
      v.nodes.push(f);
    }
    if (o.shaper) {
      const w = ctx.createWaveShaper();
      w.curve = this._curves[o.shaper] || this._curves.soft;
      w.oversample = o.oversample || 'none';
      node.connect(w);
      node = w;
      v.nodes.push(w);
    }
    node.connect(g);
    g.connect(dest);
    v.nodes.push(g);

    osc.start(t);
    osc.stop(endT + 0.03);
    v.sources.push({ src: osc, end: endT + 0.03 });
    return g;
  }

  /**
   * 非空间化（玩家自身 / UI）音效输出：input → dry(→sfxBus) 和 input → send(→sfxSend)。
   * 返回 input，调用方把各层接到它上面。
   */
  _sfxBusOut(v, gain = 1, send = 0) {
    const g = clamp(num(gain, 1), 0, 4);
    const input = this._gain(v, 1);
    const dry = this._gain(v, g);
    input.connect(dry);
    dry.connect(this.sfxBus);
    if (send > 0) {
      const s = this._gain(v, g * clamp(num(send, 0), 0, 2));
      input.connect(s);
      s.connect(this.sfxSend);
    }
    return input;
  }

  /**
   * 空间化输出：input → lowpass(随距离变暗) → StereoPanner → 距离衰减增益 → sfxBus，
   * 并从 panner 分出一路发送到混响。
   * 距离越远：越轻、越闷；pan 为 -1..1。
   */
  _spatialOut(v, distance, pan, opt = {}) {
    const d = Math.max(0, num(distance, 0));
    const baseGain = clamp(num(opt.gain, 1), 0, 4);
    const att = clamp(1 / (1 + Math.pow(d / 14, 1.15)), 0.03, 1);
    const gain = att * baseGain;
    const lpScale = clamp(num(opt.lpScale, 1), 0.1, 4);
    const cutoff = clamp((17500 * Math.exp(-d / 55) + 500) * lpScale, 250, 19000);

    const input = this._gain(v, 1);
    const lp = this._biquad(v, 'lowpass', cutoff, 0.6);
    input.connect(lp);
    const panner = this._panner(v, pan);
    lp.connect(panner);

    const dry = this._gain(v, gain);
    panner.connect(dry);
    dry.connect(this.sfxBus);

    const send = clamp(num(opt.send, 0.2), 0, 2);
    if (send > 0) {
      const s = this._gain(v, gain * send);
      panner.connect(s);
      s.connect(this.sfxSend);
    }
    return input;
  }

  /* ==========================================================================
   * 2.5 UI 音效
   * ======================================================================== */

  /** UI 点击：短促的合成 blip（三角波下滑）+ 细微高频噪声瞬态，音量克制不刺耳。 */
  uiClick() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.2, 0.06);
      this._osc(v, t, out, {
        type: 'triangle', freq: 1180, freqEnd: 760, sweep: 0.028,
        peak: 0.5, attack: 0.001, decay: 0.045,
      });
      this._nz(v, t, out, {
        buf: 'white', filter: 'bandpass', freq: 3200, q: 1.2, peak: 0.22,
        attack: 0.0005, dur: 0.014,
      });
    });
  }

  /** UI 悬停：极轻的高频 tick，比点击更短更亮。 */
  uiHover() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.1, 0.03);
      this._osc(v, t, out, {
        type: 'sine', freq: 1900, freqEnd: 2200, sweep: 0.02,
        peak: 0.32, attack: 0.001, decay: 0.028,
      });
    });
  }

  /* ==========================================================================
   * 2.6 枪声（玩家）
   * ======================================================================== */

  /**
   * 玩家开火：
   *  - 'rifle'  全自动突击步枪：干脆、低频冲击 + 高频撕裂，主尾音约 0.18s
   *  - 'pistol' 重型手枪：更低沉、更响、尾音更长（约 0.45s）
   * 多层：高频 crack 噪声 / 失真噪声主体 / 中频冲击 / 低频正弦下扫 / 次低频 / 机械 click，
   * 各级汇总后先经过 soft 软限幅，再按枪种增益送入总线，防止叠加削波。
   */
  shoot(kind = 'rifle') {
    this._safe((t, v) => {
      const isPistol = kind === 'pistol';
      const out = this._sfxBusOut(v, isPistol ? 0.78 : 0.58, isPistol ? 0.32 : 0.16);
      const sum = this._gain(v, 1);
      const lim = this._shaper(v, 'soft', '2x');
      sum.connect(lim);
      lim.connect(out);
      const p = 1 + (Math.random() - 0.5) * 0.05; // 音高轻微随机，避免机枪连发机械感

      if (isPistol) {
        // 高频 crack
        this._nz(v, t, sum, {
          buf: 'white', filter: 'highpass', freq: 3000 * p, q: 0.7,
          peak: 0.5, attack: 0.0006, dur: 0.045,
        });
        // 失真噪声主体，低通从 2100 下扫到 300（更闷、更厚）
        this._nz(v, t, sum, {
          buf: 'white', shaper: 'fuzz', oversample: '2x',
          filter: 'lowpass', freq: 2100 * p, freqEnd: 300, sweep: 0.28, q: 0.9,
          peak: 0.9, attack: 0.0015, dur: 0.34,
        });
        // 中频冲击
        this._nz(v, t, sum, {
          buf: 'white', filter: 'bandpass', freq: 720 * p, q: 1.0,
          peak: 0.45, attack: 0.001, dur: 0.11,
        });
        // 低频下扫
        this._osc(v, t, sum, {
          type: 'sine', freq: 200 * p, freqEnd: 36, sweep: 0.14,
          peak: 1.0, attack: 0.001, decay: 0.3,
        });
        // 次低频余震
        this._osc(v, t, sum, {
          type: 'sine', freq: 90 * p, freqEnd: 27, sweep: 0.2,
          peak: 0.42, attack: 0.002, decay: 0.42,
        });
        // 机械 click 瞬态
        this._nz(v, t + 0.006, sum, {
          buf: 'white', filter: 'bandpass', freq: 2400, q: 5,
          peak: 0.22, attack: 0.0006, dur: 0.016,
        });
        this._osc(v, t + 0.006, sum, {
          type: 'triangle', freq: 540 * p, peak: 0.06, attack: 0.001, decay: 0.09,
        });
      } else {
        // 高频撕裂
        this._nz(v, t, sum, {
          buf: 'white', filter: 'highpass', freq: 3900 * p, q: 0.7,
          peak: 0.48, attack: 0.0005, dur: 0.032,
        });
        // 失真噪声主体，低通从 4800 下扫到 560
        this._nz(v, t, sum, {
          buf: 'white', shaper: 'fuzz', oversample: '2x',
          filter: 'lowpass', freq: 4800 * p, freqEnd: 560, sweep: 0.12, q: 0.8,
          peak: 0.82, attack: 0.001, dur: 0.145,
        });
        // 中频冲击
        this._nz(v, t, sum, {
          buf: 'white', filter: 'bandpass', freq: 1150 * p, q: 0.9,
          peak: 0.32, attack: 0.001, dur: 0.06,
        });
        // 主低频下扫（枪身冲击）
        this._osc(v, t, sum, {
          type: 'sine', freq: 168 * p, freqEnd: 48, sweep: 0.09,
          peak: 0.88, attack: 0.0008, decay: 0.165,
        });
        // 次低频支撑
        this._osc(v, t, sum, {
          type: 'sine', freq: 82 * p, freqEnd: 40, sweep: 0.14,
          peak: 0.4, attack: 0.002, decay: 0.2,
        });
        // 机械 click 瞬态
        this._nz(v, t + 0.005, sum, {
          buf: 'white', filter: 'bandpass', freq: 2700, q: 6,
          peak: 0.24, attack: 0.0006, dur: 0.014,
        });
        this._osc(v, t + 0.005, sum, {
          type: 'triangle', freq: 1880 * p, peak: 0.07, attack: 0.0008, decay: 0.02,
        });
      }
    });
  }

  /* ==========================================================================
   * 2.7 命中 / 击杀反馈
   * ======================================================================== */

  /**
   * 命中反馈：1–2kHz 短促清脆 tick + 高频噪声瞬态；
   * headshot 更亮；kill 追加双音上行确认（普通 D6→A6 / 爆头 G6→D7）。
   * 音量克制、衰减极短，连续射击时不会刺耳。
   */
  hitmarker(headshot = false, kill = false) {
    this._safe((t, v) => {
      const head = !!headshot;
      const out = this._sfxBusOut(v, 1, 0.03);
      const base = head ? 2250 : 1400;
      // 主 tick
      this._osc(v, t, out, {
        type: 'triangle', freq: base, peak: head ? 0.17 : 0.16, attack: 0.0008, decay: 0.03,
      });
      this._osc(v, t, out, {
        type: 'sine', freq: base * 1.5, peak: 0.05, attack: 0.0006, decay: 0.018,
      });
      // 噪声 transient
      this._nz(v, t, out, {
        buf: 'white', filter: 'highpass', freq: 5200, q: 0.7,
        peak: head ? 0.17 : 0.12, attack: 0.0004, dur: 0.011,
      });
      if (head) {
        this._osc(v, t, out, {
          type: 'sine', freq: 3600, peak: 0.055, attack: 0.0005, decay: 0.035,
        });
      }
      if (kill) {
        // 双音上行确认
        const a = head ? 1568 : 1175; // G6 / D6
        const b = head ? 2349 : 1760; // D7 / A6
        this._osc(v, t + 0.012, out, {
          type: 'triangle', freq: a, peak: 0.13, attack: 0.002, decay: 0.07,
        });
        this._osc(v, t + 0.075, out, {
          type: 'triangle', freq: b, peak: 0.15, attack: 0.002, decay: 0.11,
        });
        this._osc(v, t + 0.075, out, {
          type: 'sine', freq: b * 2, peak: 0.035, attack: 0.002, decay: 0.06,
        });
      }
    });
  }

  /**
   * 击杀确认音：独立的短促双音 / 三音上行 jingle，带一点混响尾音。
   * 普通击杀 E5→E6（880→1318），爆头 D6→G6→D7 三音。
   */
  killConfirm(headshot = false) {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 1, 0.12);
      const head = !!headshot;
      const notes = head ? [1174.66, 1567.98, 2349.32] : [880, 1318.51];
      const step = head ? 0.07 : 0.085;
      notes.forEach((f, i) => {
        const ts = t + i * step;
        this._osc(v, ts, out, {
          type: 'triangle', freq: f, peak: 0.15, attack: 0.004, decay: 0.22,
        });
        this._osc(v, ts, out, {
          type: 'sine', freq: f * 2, peak: 0.035, attack: 0.004, decay: 0.12,
        });
      });
    });
  }

  /* ==========================================================================
   * 2.8 换弹 / 武器切换
   * ======================================================================== */

  /**
   * 换弹分段音效：
   *  - 'out'  弹匣退出：卡榫 click + 滑出摩擦 + 轻碰撞
   *  - 'in'   弹匣插入：滑入 + 落位闷响 + 锁止 click
   *  - 'rack' 拉栓：两段金属滑动 + 前后两次 click
   *  - 'dry'  空仓/空击：清脆干涩的咔哒
   */
  reload(stage = 'out') {
    if (stage !== 'out' && stage !== 'in' && stage !== 'rack' && stage !== 'dry') return;
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.9, 0.09);

      if (stage === 'out') {
        this._nz(v, t, out, {
          buf: 'white', filter: 'bandpass', freq: 2500, q: 5, peak: 0.3, attack: 0.0008, dur: 0.02,
        });
        this._osc(v, t, out, { type: 'triangle', freq: 880, peak: 0.08, attack: 0.001, decay: 0.035 });
        this._nz(v, t + 0.02, out, {
          buf: 'white', filter: 'bandpass', freq: 900, freqEnd: 480, sweep: 0.11, q: 1.0,
          peak: 0.22, attack: 0.012, dur: 0.1,
        });
        this._osc(v, t + 0.1, out, {
          type: 'sine', freq: 150, freqEnd: 68, sweep: 0.05, peak: 0.2, attack: 0.002, decay: 0.07,
        });
      } else if (stage === 'in') {
        this._nz(v, t, out, {
          buf: 'white', filter: 'bandpass', freq: 620, freqEnd: 1400, sweep: 0.09, q: 1.0,
          peak: 0.2, attack: 0.018, dur: 0.075,
        });
        this._osc(v, t + 0.105, out, {
          type: 'sine', freq: 115, freqEnd: 55, sweep: 0.05, peak: 0.36, attack: 0.0015, decay: 0.085,
        });
        this._nz(v, t + 0.105, out, {
          buf: 'white', filter: 'lowpass', freq: 1100, q: 0.7, peak: 0.25, attack: 0.001, dur: 0.03,
        });
        this._nz(v, t + 0.108, out, {
          buf: 'white', filter: 'bandpass', freq: 2300, q: 5, peak: 0.18, attack: 0.0006, dur: 0.013,
        });
      } else if (stage === 'rack') {
        this._nz(v, t, out, {
          buf: 'white', filter: 'bandpass', freq: 2200, q: 5, peak: 0.26, attack: 0.0008, dur: 0.018,
        });
        this._osc(v, t, out, { type: 'triangle', freq: 1050, peak: 0.06, attack: 0.001, decay: 0.05 });
        this._nz(v, t + 0.015, out, {
          buf: 'white', filter: 'bandpass', freq: 720, freqEnd: 1500, sweep: 0.075, q: 2,
          peak: 0.14, attack: 0.008, dur: 0.07,
        });
        this._nz(v, t + 0.105, out, {
          buf: 'white', filter: 'bandpass', freq: 3100, q: 6, peak: 0.3, attack: 0.0006, dur: 0.02,
        });
        this._osc(v, t + 0.105, out, { type: 'triangle', freq: 1280, peak: 0.07, attack: 0.001, decay: 0.06 });
        this._osc(v, t + 0.106, out, {
          type: 'sine', freq: 185, freqEnd: 80, sweep: 0.05, peak: 0.18, attack: 0.0015, decay: 0.07,
        });
      } else {
        // 'dry'
        this._nz(v, t, out, {
          buf: 'white', filter: 'highpass', freq: 2800, q: 0.7, peak: 0.2, attack: 0.0005, dur: 0.012,
        });
        this._osc(v, t, out, { type: 'triangle', freq: 1900, peak: 0.075, attack: 0.0008, decay: 0.022 });
        this._osc(v, t, out, {
          type: 'sine', freq: 130, freqEnd: 80, sweep: 0.03, peak: 0.06, attack: 0.001, decay: 0.035,
        });
        this._osc(v, t + 0.006, out, { type: 'triangle', freq: 2850, peak: 0.022, attack: 0.001, decay: 0.04 });
      }
    });
  }

  /** 切换武器：装备摆动摩擦 + 两下轻金属卡扣 */
  weaponSwitch() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.85, 0.1);
      this._nz(v, t, out, {
        buf: 'white', filter: 'bandpass', freq: 700, freqEnd: 1800, sweep: 0.14, q: 0.9,
        peak: 0.22, attack: 0.025, dur: 0.12,
      });
      this._nz(v, t + 0.11, out, {
        buf: 'white', filter: 'bandpass', freq: 2400, q: 5, peak: 0.24, attack: 0.0008, dur: 0.02,
      });
      this._osc(v, t + 0.11, out, {
        type: 'sine', freq: 160, freqEnd: 80, sweep: 0.05, peak: 0.18, attack: 0.002, decay: 0.07,
      });
      this._nz(v, t + 0.17, out, {
        buf: 'white', filter: 'bandpass', freq: 1700, q: 4, peak: 0.18, attack: 0.0008, dur: 0.018,
      });
    });
  }

  /** 装备就位：一声实在的卡合 + 闷响 */
  equip() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.9, 0.1);
      this._nz(v, t, out, {
        buf: 'white', filter: 'bandpass', freq: 900, freqEnd: 1500, sweep: 0.06, q: 1,
        peak: 0.16, attack: 0.008, dur: 0.06,
      });
      this._nz(v, t + 0.06, out, {
        buf: 'white', filter: 'bandpass', freq: 2100, q: 5, peak: 0.26, attack: 0.0008, dur: 0.018,
      });
      this._osc(v, t + 0.06, out, {
        type: 'sine', freq: 140, freqEnd: 68, sweep: 0.05, peak: 0.26, attack: 0.0015, decay: 0.08,
      });
      this._nz(v, t + 0.115, out, {
        buf: 'white', filter: 'bandpass', freq: 2800, q: 5, peak: 0.16, attack: 0.0006, dur: 0.014,
      });
    });
  }

  /* ==========================================================================
   * 2.9 移动：脚步 / 跳跃 / 落地 / 冲刺
   * ======================================================================== */

  /**
   * 脚步：短促有质感、不爆音，随速度变响。
   * @param {number} speed 0..1
   * @param {'concrete'|'metal'|'sand'} surface
   */
  footstep(speed = 0.5, surface = 'concrete') {
    if (!this._canPlay()) return;
    const sp = clamp(num(speed, 0.5), 0, 1);
    if (sp < 0.02) return;
    this._safe((t, v) => {
      const surf = surface === 'metal' || surface === 'sand' ? surface : 'concrete';
      const g = 0.22 + 0.58 * sp;
      const out = this._sfxBusOut(v, g, 0.05);
      const p = 1 + (Math.random() - 0.5) * 0.1;

      if (surf === 'metal') {
        this._nz(v, t, out, {
          buf: 'white', filter: 'bandpass', freq: 1650 * p, q: 2.6, peak: 0.34, attack: 0.0015, dur: 0.06,
        });
        this._nz(v, t, out, {
          buf: 'white', filter: 'bandpass', freq: 4200 * p, q: 3, peak: 0.09, attack: 0.001, dur: 0.022,
        });
        this._osc(v, t, out, {
          type: 'triangle', freq: 370 * p, peak: 0.06, attack: 0.002, decay: 0.09,
          filter: 'lowpass', cutoff: 1800, q: 0.7,
        });
        this._osc(v, t, out, {
          type: 'sine', freq: 110 * p, freqEnd: 58, sweep: 0.04, peak: 0.3, attack: 0.002, decay: 0.065,
        });
      } else if (surf === 'sand') {
        this._nz(v, t, out, {
          buf: 'white', filter: 'bandpass', freq: 950 * p, freqEnd: 480, sweep: 0.07, q: 0.7,
          peak: 0.3, attack: 0.006, dur: 0.09,
        });
        this._nz(v, t, out, {
          buf: 'brown', filter: 'lowpass', freq: 380, q: 0.8, peak: 0.26, attack: 0.004, dur: 0.07,
        });
        this._osc(v, t, out, {
          type: 'sine', freq: 82 * p, freqEnd: 48, sweep: 0.03, peak: 0.12, attack: 0.004, decay: 0.055,
        });
      } else {
        // concrete
        this._nz(v, t, out, {
          buf: 'white', filter: 'bandpass', freq: 760 * p, q: 1.2, peak: 0.33, attack: 0.0015, dur: 0.042,
        });
        this._nz(v, t, out, {
          buf: 'brown', filter: 'lowpass', freq: 260, q: 0.8, peak: 0.24, attack: 0.002, dur: 0.05,
        });
        this._osc(v, t, out, {
          type: 'sine', freq: 112 * p, freqEnd: 54, sweep: 0.035, peak: 0.3, attack: 0.0015, decay: 0.06,
        });
        this._nz(v, t, out, {
          buf: 'white', filter: 'highpass', freq: 2500, q: 0.7, peak: 0.06, attack: 0.001, dur: 0.016,
        });
      }
    });
  }

  /** 起跳：布料 / 空气的短促上扫 + 轻蹬地 */
  jump() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.8, 0.06);
      this._nz(v, t, out, {
        buf: 'white', filter: 'bandpass', freq: 380, freqEnd: 950, sweep: 0.14, q: 0.8,
        peak: 0.2, attack: 0.03, dur: 0.13,
      });
      this._osc(v, t + 0.03, out, {
        type: 'sine', freq: 95, freqEnd: 58, sweep: 0.06, peak: 0.18, attack: 0.004, decay: 0.1,
      });
    });
  }

  /** 落地：strength 0..1 → 力度越大越沉、越响 */
  land(strength = 0.5) {
    this._safe((t, v) => {
      const s = clamp(num(strength, 0.5), 0, 1);
      const out = this._sfxBusOut(v, 0.35 + 0.65 * s, 0.08);
      this._osc(v, t, out, {
        type: 'sine', freq: 135, freqEnd: 42, sweep: 0.075, peak: 0.58, attack: 0.002, decay: 0.16,
      });
      this._nz(v, t, out, {
        buf: 'brown', filter: 'lowpass', freq: 620, freqEnd: 170, sweep: 0.11, q: 0.8,
        peak: 0.4, attack: 0.002, dur: 0.12,
      });
      this._nz(v, t + 0.01, out, {
        buf: 'white', filter: 'bandpass', freq: 1500, freqEnd: 650, sweep: 0.05, q: 0.9,
        peak: 0.12, attack: 0.002, dur: 0.045,
      });
    });
  }

  /** 冲刺：短促推进器 whoosh */
  dash() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.85, 0.14);
      this._nz(v, t, out, {
        buf: 'white', filter: 'bandpass', freq: 480, freqEnd: 2600, sweep: 0.13, q: 0.8,
        peak: 0.3, attack: 0.022, dur: 0.16,
      });
      this._nz(v, t + 0.02, out, {
        buf: 'white', filter: 'highpass', freq: 1800, q: 0.7, peak: 0.12, attack: 0.03, dur: 0.12,
      });
      this._osc(v, t, out, {
        type: 'sawtooth', freq: 130, freqEnd: 62, sweep: 0.18, peak: 0.16, attack: 0.015, decay: 0.18,
        filter: 'lowpass', cutoff: 600, cutoffEnd: 220, cutoffSweep: 0.16, q: 1.5,
      });
      this._osc(v, t, out, {
        type: 'sine', freq: 95, freqEnd: 48, sweep: 0.07, peak: 0.22, attack: 0.006, decay: 0.14,
      });
    });
  }

  /* ==========================================================================
   * 2.10 敌人开火 / 环境命中 / 敌人受击与死亡
   * ======================================================================== */

  /**
   * 敌人开火。按 kind 区分音色，按 distance（米）衰减与低通，pan（-1..1）定位。
   * kind: 'trooper' | 'elite' | 'heavy' | 'drone' | 'boss'
   */
  enemyShoot(kind = 'trooper', distance = 0, pan = 0) {
    this._safe((t, v) => {
      const k = kind || 'trooper';
      const configs = {
        trooper: { gain: 0.58, send: 0.2 },
        elite: { gain: 0.64, send: 0.2 },
        heavy: { gain: 0.82, send: 0.28 },
        drone: { gain: 0.45, send: 0.15 },
        boss: { gain: 0.98, send: 0.45 },
      };
      const cfg = configs[k] || configs.trooper;
      const out = this._spatialOut(v, distance, pan, {
        gain: cfg.gain,
        send: cfg.send,
        lpScale: k === 'drone' ? 1.15 : 1,
      });
      const p = 1 + (Math.random() - 0.5) * 0.06;

      if (k === 'drone') {
        // 无人机：高频能量锯齿下扫 + 细窄噪声
        const sum = this._gain(v, 1);
        const lim = this._shaper(v, 'soft', '2x');
        sum.connect(lim);
        lim.connect(out);
        this._osc(v, t, sum, {
          type: 'sawtooth', freq: 1900 * p, freqEnd: 420, sweep: 0.12, peak: 0.5,
          attack: 0.002, decay: 0.15,
          filter: 'lowpass', cutoff: 4200, cutoffEnd: 800, cutoffSweep: 0.13, q: 2, shaper: 'drive',
        });
        this._osc(v, t, sum, {
          type: 'square', freq: 2600 * p, freqEnd: 900, sweep: 0.09, peak: 0.25,
          attack: 0.001, decay: 0.1,
          filter: 'lowpass', cutoff: 3600, q: 1,
        });
        this._nz(v, t, sum, {
          buf: 'white', filter: 'bandpass', freq: 3200 * p, freqEnd: 900, sweep: 0.1, q: 1.2,
          peak: 0.35, attack: 0.001, dur: 0.1, shaper: 'drive',
        });
        this._osc(v, t, sum, {
          type: 'sine', freq: 120, freqEnd: 60, sweep: 0.12, peak: 0.3, attack: 0.003, decay: 0.14,
        });
      } else if (k === 'boss') {
        // Boss：巨大下扫 + 金属/能量混合体
        const sum = this._gain(v, 1);
        const lim = this._shaper(v, 'soft', '2x');
        sum.connect(lim);
        lim.connect(out);
        this._nz(v, t, sum, {
          buf: 'white', filter: 'highpass', freq: 1800, q: 0.7, peak: 0.3, attack: 0.0006, dur: 0.05,
        });
        this._nz(v, t, sum, {
          buf: 'white', shaper: 'fuzz', oversample: '2x',
          filter: 'lowpass', freq: 2600 * p, freqEnd: 180, sweep: 0.5, q: 0.9,
          peak: 0.78, attack: 0.002, dur: 0.6,
        });
        this._osc(v, t, sum, {
          type: 'sine', freq: 120 * p, freqEnd: 26, sweep: 0.3, peak: 0.95, attack: 0.002, decay: 0.55,
        });
        this._osc(v, t, sum, {
          type: 'sawtooth', freq: 88 * p, freqEnd: 42, sweep: 0.45, peak: 0.3,
          attack: 0.006, decay: 0.5,
          filter: 'lowpass', cutoff: 650, cutoffEnd: 160, cutoffSweep: 0.45, q: 2, shaper: 'drive',
        });
        this._osc(v, t, sum, {
          type: 'sine', freq: 58 * p, freqEnd: 24, sweep: 0.4, peak: 0.45, attack: 0.004, decay: 0.65,
        });
        this._nz(v, t + 0.01, sum, {
          buf: 'white', filter: 'bandpass', freq: 520, q: 3, peak: 0.25, attack: 0.01, dur: 0.3,
        });
        this._nz(v, t + 0.05, sum, {
          buf: 'brown', filter: 'bandpass', freq: 260, freqEnd: 120, sweep: 0.3, q: 1,
          peak: 0.3, attack: 0.03, dur: 0.5,
        });
      } else if (k === 'heavy') {
        // 重装兵：低沉、尾音更长
        const sum = this._gain(v, 1);
        const lim = this._shaper(v, 'soft', '2x');
        sum.connect(lim);
        lim.connect(out);
        this._nz(v, t, sum, {
          buf: 'white', filter: 'highpass', freq: 2200 * p, q: 0.7, peak: 0.25, attack: 0.0006, dur: 0.035,
        });
        this._nz(v, t, sum, {
          buf: 'white', shaper: 'fuzz', oversample: '2x',
          filter: 'lowpass', freq: 1500 * p, freqEnd: 240, sweep: 0.25, q: 0.9,
          peak: 0.75, attack: 0.0015, dur: 0.3,
        });
        this._osc(v, t, sum, {
          type: 'sine', freq: 112 * p, freqEnd: 36, sweep: 0.2, peak: 0.82, attack: 0.001, decay: 0.28,
        });
        this._osc(v, t, sum, {
          type: 'sine', freq: 60 * p, freqEnd: 28, sweep: 0.3, peak: 0.4, attack: 0.002, decay: 0.38,
        });
        this._nz(v, t + 0.006, sum, {
          buf: 'white', filter: 'bandpass', freq: 2600, q: 4, peak: 0.16, attack: 0.0008, dur: 0.014,
        });
      } else if (k === 'elite') {
        // 精英兵：更亮、更干脆的短点射
        this._nz(v, t, out, {
          buf: 'white', filter: 'highpass', freq: 4200 * p, q: 0.7, peak: 0.4, attack: 0.0005, dur: 0.028,
        });
        this._nz(v, t, out, {
          buf: 'white', filter: 'bandpass', freq: 1900 * p, q: 0.8, peak: 0.3, attack: 0.001, dur: 0.05,
        });
        this._nz(v, t, out, {
          buf: 'white', shaper: 'fuzz', oversample: '2x',
          filter: 'lowpass', freq: 4200 * p, freqEnd: 800, sweep: 0.09, q: 0.9,
          peak: 0.58, attack: 0.001, dur: 0.105,
        });
        this._osc(v, t, out, {
          type: 'sine', freq: 170 * p, freqEnd: 60, sweep: 0.07, peak: 0.6, attack: 0.001, decay: 0.11,
        });
        this._osc(v, t, out, {
          type: 'triangle', freq: 880 * p, peak: 0.08, attack: 0.001, decay: 0.025,
        });
      } else {
        // trooper
        this._nz(v, t, out, {
          buf: 'white', filter: 'highpass', freq: 2600 * p, q: 0.7, peak: 0.32, attack: 0.0006, dur: 0.03,
        });
        this._nz(v, t, out, {
          buf: 'white', shaper: 'fuzz', oversample: '2x',
          filter: 'lowpass', freq: 3400 * p, freqEnd: 500, sweep: 0.12, q: 0.8,
          peak: 0.58, attack: 0.001, dur: 0.13,
        });
        this._osc(v, t, out, {
          type: 'sine', freq: 140 * p, freqEnd: 48, sweep: 0.09, peak: 0.62, attack: 0.001, decay: 0.14,
        });
        this._osc(v, t, out, {
          type: 'sine', freq: 70 * p, freqEnd: 36, sweep: 0.13, peak: 0.28, attack: 0.002, decay: 0.18,
        });
        this._nz(v, t + 0.004, out, {
          buf: 'white', filter: 'bandpass', freq: 2800, q: 5, peak: 0.18, attack: 0.0006, dur: 0.012,
        });
      }
    });
  }

  /**
   * 子弹命中环境。surface: 'metal' | 'concrete' | 'sand'；带距离衰减、低通与 pan。
   */
  impact(surface = 'concrete', distance = 0, pan = 0) {
    this._safe((t, v) => {
      const surf = surface === 'metal' || surface === 'sand' ? surface : 'concrete';
      const out = this._spatialOut(v, distance, pan, { gain: 0.72, send: 0.16, lpScale: 1.1 });
      const p = 1 + (Math.random() - 0.5) * 0.12;

      if (surf === 'metal') {
        // 金属：明亮泛音 + 高频噪声钉
        this._osc(v, t, out, { type: 'triangle', freq: 2450 * p, peak: 0.22, attack: 0.0008, decay: 0.13 });
        this._osc(v, t, out, { type: 'sine', freq: 3650 * p, peak: 0.09, attack: 0.0008, decay: 0.07 });
        this._osc(v, t, out, { type: 'triangle', freq: 5150 * p, peak: 0.045, attack: 0.0006, decay: 0.04 });
        this._nz(v, t, out, {
          buf: 'white', filter: 'highpass', freq: 3800, q: 0.7, peak: 0.26, attack: 0.0005, dur: 0.022,
        });
        this._osc(v, t, out, {
          type: 'sine', freq: 140, freqEnd: 78, sweep: 0.04, peak: 0.12, attack: 0.001, decay: 0.045,
        });
      } else if (surf === 'sand') {
        // 沙地：沉闷的沙尘噗声
        this._nz(v, t, out, {
          buf: 'white', filter: 'lowpass', freq: 1500 * p, freqEnd: 300, sweep: 0.1, q: 0.7,
          peak: 0.3, attack: 0.004, dur: 0.11,
        });
        this._nz(v, t, out, {
          buf: 'brown', filter: 'lowpass', freq: 420, q: 0.7, peak: 0.2, attack: 0.004, dur: 0.07,
        });
        this._osc(v, t, out, {
          type: 'sine', freq: 85, freqEnd: 55, sweep: 0.04, peak: 0.08, attack: 0.003, decay: 0.05,
        });
      } else {
        // concrete：脆裂 + 粉尘
        this._nz(v, t, out, {
          buf: 'white', filter: 'bandpass', freq: 1550 * p, freqEnd: 480, sweep: 0.075, q: 0.9,
          peak: 0.34, attack: 0.001, dur: 0.075,
        });
        this._nz(v, t, out, {
          buf: 'brown', filter: 'lowpass', freq: 650, q: 0.8, peak: 0.22, attack: 0.0015, dur: 0.055,
        });
        this._osc(v, t, out, {
          type: 'sine', freq: 125, freqEnd: 58, sweep: 0.04, peak: 0.2, attack: 0.0015, decay: 0.05,
        });
      }
    });
  }

  /** 敌人受击（近处反馈）：闷响 + 金属/装甲质感的短促噪声；爆头更亮 */
  enemyHit(headshot = false) {
    this._safe((t, v) => {
      const head = !!headshot;
      const out = this._sfxBusOut(v, 0.9, 0.08);
      this._osc(v, t, out, {
        type: 'sine', freq: 145, freqEnd: 62, sweep: 0.06, peak: 0.26, attack: 0.0015, decay: 0.08,
      });
      this._nz(v, t, out, {
        buf: 'white', shaper: 'drive', filter: 'bandpass', freq: 880, q: 1.2,
        peak: 0.24, attack: 0.001, dur: 0.05,
      });
      this._nz(v, t, out, {
        buf: 'white', filter: 'highpass', freq: 2600, q: 0.7, peak: 0.12, attack: 0.0006, dur: 0.013,
      });
      if (head) {
        this._osc(v, t, out, { type: 'triangle', freq: 2150, peak: 0.15, attack: 0.0008, decay: 0.06 });
        this._nz(v, t, out, {
          buf: 'white', filter: 'bandpass', freq: 3900, q: 4, peak: 0.12, attack: 0.0006, dur: 0.028,
        });
        this._osc(v, t, out, { type: 'triangle', freq: 3300, peak: 0.06, attack: 0.0006, decay: 0.035 });
      }
    });
  }

  /** 敌人死亡：躯干倒地闷响 + 能量/伺服下扫 + 金属磕碰；带距离与 pan */
  enemyDeath(distance = 0, pan = 0) {
    this._safe((t, v) => {
      const out = this._spatialOut(v, distance, pan, { gain: 0.85, send: 0.28 });
      const p = 1 + (Math.random() - 0.5) * 0.08;
      // 第一声：能量/伺服关断 + 冲击
      this._osc(v, t, out, {
        type: 'sine', freq: 122 * p, freqEnd: 38, sweep: 0.12, peak: 0.5, attack: 0.002, decay: 0.22,
      });
      this._nz(v, t, out, {
        buf: 'white', shaper: 'fuzz',
        filter: 'lowpass', freq: 900, freqEnd: 220, sweep: 0.16, q: 0.8,
        peak: 0.36, attack: 0.002, dur: 0.18,
      });
      this._osc(v, t, out, {
        type: 'sawtooth', freq: 250 * p, freqEnd: 52, sweep: 0.34, peak: 0.18,
        attack: 0.005, decay: 0.38,
        filter: 'lowpass', cutoff: 1100, cutoffEnd: 220, cutoffSweep: 0.3, q: 2, shaper: 'drive',
      });
      // 第二声：倒地磕碰
      this._nz(v, t + 0.12, out, {
        buf: 'white', filter: 'bandpass', freq: 1800, q: 4, peak: 0.15, attack: 0.0008, dur: 0.035,
      });
      this._osc(v, t + 0.17, out, {
        type: 'sine', freq: 92 * p, freqEnd: 44, sweep: 0.08, peak: 0.28, attack: 0.002, decay: 0.15,
      });
      this._nz(v, t + 0.17, out, {
        buf: 'brown', filter: 'lowpass', freq: 420, q: 0.8, peak: 0.2, attack: 0.002, dur: 0.09,
      });
    });
  }

  /* ==========================================================================
   * 2.11 爆炸 / 手雷
   * ======================================================================== */

  /**
   * 手雷 / 油桶爆炸。big 为 0/1（也接受布尔）；带低频冲击、失真噪声尾音与较长混响。
   */
  explosion(distance = 0, pan = 0, big = 1) {
    const size = big ? 1 : 0.68;
    this._explode(distance, pan, size, false);
  }

  /** 油桶爆炸：更近/更脆的金属爆裂感 + 残响 */
  barrelExplode(distance = 0) {
    const pan = (Math.random() * 2 - 1) * 0.25;
    this._explode(distance, pan, 0.95, true);
  }

  _explode(distance, pan, size, metal) {
    this._safe((t, v) => {
      const p = 1 + (Math.random() - 0.5) * 0.06;
      const out = this._spatialOut(v, distance, pan, {
        gain: clamp(num(size, 0.8), 0.1, 1.2) * 0.95,
        send: 0.5,
      });
      // 所有层汇总后先过软限幅，再到输出，避免多层叠加的瞬态削波
      const sum = this._gain(v, 1);
      const lim = this._shaper(v, 'soft', '2x');
      sum.connect(lim);
      lim.connect(out);
      const durScale = 0.7 + 0.3 * size;

      // 低频冲击：主下扫 + 次低频
      this._osc(v, t, sum, {
        type: 'sine', freq: 130 * p, freqEnd: 27, sweep: 0.24, peak: 0.95, attack: 0.002, decay: 0.5 * durScale,
      });
      this._osc(v, t, sum, {
        type: 'sine', freq: 72 * p, freqEnd: 23, sweep: 0.4, peak: 0.5, attack: 0.003, decay: 0.8 * durScale,
      });
      // 主爆轰：失真噪声 + 下扫低通
      this._nz(v, t, sum, {
        buf: 'white', shaper: 'fuzz', oversample: '2x',
        filter: 'lowpass', freq: 3800 * p, freqEnd: 180, sweep: 0.45, q: 0.8,
        peak: 0.95, attack: 0.002, dur: 0.7 * durScale,
      });
      // 爆裂瞬态
      this._nz(v, t, sum, {
        buf: 'white', filter: 'highpass', freq: 1800, q: 0.7, peak: 0.32, attack: 0.0005, dur: 0.06,
      });
      // 碎片 / 沙石扬起的尾音
      this._nz(v, t + 0.06, sum, {
        buf: 'white', filter: 'bandpass', freq: 2500 * p, q: 0.8, peak: 0.16,
        attack: 0.03, hold: 0.1, dur: 0.55 * durScale,
      });
      // 低频烟尘滚动
      this._nz(v, t + 0.04, sum, {
        buf: 'brown', filter: 'lowpass', freq: 170, q: 0.9, peak: 0.38,
        attack: 0.03, hold: 0.12, dur: 0.85 * durScale,
      });
      if (metal) {
        // 金属罐体撕裂 + 回弹
        this._nz(v, t + 0.02, sum, {
          buf: 'white', filter: 'bandpass', freq: 780 * p, q: 3, peak: 0.2, attack: 0.002, dur: 0.3,
        });
        this._osc(v, t + 0.02, sum, {
          type: 'triangle', freq: 270 * p, peak: 0.08, attack: 0.002, decay: 0.45,
        });
        this._nz(v, t + 0.24, sum, {
          buf: 'white', filter: 'bandpass', freq: 1300, q: 4, peak: 0.12, attack: 0.001, dur: 0.04,
        });
      }
    });
  }

  /** 拔手雷保险销：短促金属清脆响声 */
  grenadePin() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.65, 0.2);
      this._nz(v, t, out, {
        buf: 'white', filter: 'highpass', freq: 5000, q: 0.7, peak: 0.16, attack: 0.0005, dur: 0.012,
      });
      this._osc(v, t, out, { type: 'sine', freq: 3300, peak: 0.1, attack: 0.0008, decay: 0.075 });
      this._osc(v, t, out, { type: 'triangle', freq: 4650, peak: 0.06, attack: 0.0008, decay: 0.055 });
      this._osc(v, t, out, { type: 'triangle', freq: 1500, peak: 0.05, attack: 0.001, decay: 0.025 });
    });
  }

  /** 投掷手雷：短促布料 / 空气 whoosh */
  throwGrenade() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.8, 0.08);
      this._nz(v, t, out, {
        buf: 'white', filter: 'bandpass', freq: 480, freqEnd: 1400, sweep: 0.13, q: 0.9,
        peak: 0.24, attack: 0.03, dur: 0.15,
      });
      this._nz(v, t + 0.03, out, {
        buf: 'white', filter: 'highpass', freq: 2000, q: 0.7, peak: 0.06, attack: 0.04, dur: 0.1,
      });
    });
  }

  /** 手雷落地弹跳：金属磕碰 clack；带距离衰减与 pan */
  grenadeBounce(distance = 0, pan = 0) {
    this._safe((t, v) => {
      const out = this._spatialOut(v, distance, pan, { gain: 0.65, send: 0.22 });
      const p = 1 + (Math.random() - 0.5) * 0.12;
      this._nz(v, t, out, {
        buf: 'white', filter: 'bandpass', freq: 1900 * p, q: 4, peak: 0.3, attack: 0.0008, dur: 0.025,
      });
      this._osc(v, t, out, { type: 'triangle', freq: 690 * p, peak: 0.09, attack: 0.001, decay: 0.06 });
      this._osc(v, t, out, {
        type: 'sine', freq: 235 * p, freqEnd: 120, sweep: 0.04, peak: 0.2, attack: 0.0015, decay: 0.075,
      });
      this._nz(v, t, out, {
        buf: 'brown', filter: 'lowpass', freq: 520, q: 0.8, peak: 0.13, attack: 0.001, dur: 0.035,
      });
    });
  }

  /* ==========================================================================
   * 2.12 警报 / 目标 / Boss / 受击 / 近战
   * ======================================================================== */

  /** 基地警报：1.2s 双音（740Hz / 587Hz 交替 4 段），克制不刺耳 */
  alarm() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.6, 0.3);
      const order = [0, 1, 0, 1];
      const freqs = [740, 587.33];
      for (let i = 0; i < 4; i++) {
        const ts = t + i * 0.3;
        const f = freqs[order[i]];
        this._osc(v, ts, out, {
          type: 'sawtooth', freq: f, detune: -5, peak: 0.21, attack: 0.012, hold: 0.2, decay: 0.065,
          filter: 'lowpass', cutoff: 1700, q: 1.2, shaper: 'soft',
        });
        this._osc(v, ts, out, {
          type: 'square', freq: f, detune: 6, peak: 0.07, attack: 0.012, hold: 0.18, decay: 0.05,
          filter: 'lowpass', cutoff: 1500, q: 1,
        });
        this._osc(v, ts, out, {
          type: 'sine', freq: f * 2, peak: 0.035, attack: 0.015, hold: 0.16, decay: 0.05,
        });
      }
    });
  }

  /** 目标占领 / 信标关闭时的周期提示音（主程序约每 0.35s 调一次） */
  objectiveProgress() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.8, 0.06);
      this._osc(v, t, out, { type: 'sine', freq: 880, peak: 0.11, attack: 0.002, decay: 0.075 });
      this._osc(v, t, out, { type: 'triangle', freq: 1320, peak: 0.035, attack: 0.002, decay: 0.04 });
      this._nz(v, t, out, {
        buf: 'white', filter: 'highpass', freq: 6000, q: 0.7, peak: 0.05, attack: 0.0005, dur: 0.01,
      });
    });
  }

  /** 目标完成：上扬合成器 sting（D 小调琶音上行 + 和弦垫底 + 钟声） */
  objectiveDone() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.62, 0.42);
      const sum = this._gain(v, 1);
      const lim = this._shaper(v, 'soft');
      sum.connect(lim);
      lim.connect(out);

      // 上行琶音 D4 F4 A4 D5 F5
      const seq = [62, 65, 69, 74, 77];
      seq.forEach((m, i) => {
        const ts = t + i * 0.09;
        this._osc(v, ts, sum, {
          type: 'triangle', freq: mtof(m), peak: 0.16, attack: 0.006, decay: 0.55,
          filter: 'lowpass', cutoff: 2600, q: 0.7,
        });
        this._osc(v, ts, sum, {
          type: 'sawtooth', freq: mtof(m), detune: 5, peak: 0.045, attack: 0.008, decay: 0.4,
          filter: 'lowpass', cutoff: 1900, q: 0.8,
        });
      });
      // 持久和弦垫底（D3 A3 D4 F4）
      [50, 57, 62, 65].forEach((m, i) => {
        this._osc(v, t + i * 0.02, sum, {
          type: 'triangle', freq: mtof(m), peak: 0.06, attack: 0.35, hold: 0.35, decay: 1.1,
          filter: 'lowpass', cutoff: 1200, q: 0.7,
        });
      });
      // 顶部闪烁
      this._nz(v, t + 0.25, sum, {
        buf: 'white', filter: 'highpass', freq: 6000, q: 0.7, peak: 0.035, attack: 0.08, decay: 0.8,
      });
      this._osc(v, t + 0.42, sum, { type: 'sine', freq: mtof(86), peak: 0.07, attack: 0.01, decay: 1.2 });
    });
  }

  /** 重型 Boss 登场：低沉金属号角 / 下扫 + 次低频轰鸣 + 失真的机械咆哮，约 2.2s */
  bossRoar() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.78, 0.5);
      const sum = this._gain(v, 1);
      const lim = this._shaper(v, 'soft', '2x');
      sum.connect(lim);
      lim.connect(out);

      // 次低频下扫
      this._osc(v, t, sum, {
        type: 'sine', freq: 58, freqEnd: 23, sweep: 1.8, peak: 0.65, attack: 0.08, hold: 0.25, decay: 1.6,
      });
      this._osc(v, t, sum, {
        type: 'sine', freq: 110, freqEnd: 45, sweep: 1.5, peak: 0.25, attack: 0.15, hold: 0.2, decay: 1.4,
        shaper: 'soft',
      });
      // 金属号角：两个失谐锯齿波，下扫低通 + 失真
      this._osc(v, t, sum, {
        type: 'sawtooth', freq: 98, freqEnd: 42, sweep: 1.9, detune: -9, peak: 0.34,
        attack: 0.16, hold: 0.35, decay: 1.6,
        filter: 'lowpass', cutoff: 950, cutoffEnd: 150, cutoffSweep: 1.6, q: 2.4, shaper: 'drive',
      });
      this._osc(v, t, sum, {
        type: 'sawtooth', freq: 147, freqEnd: 63, sweep: 1.9, detune: 8, peak: 0.2,
        attack: 0.18, hold: 0.3, decay: 1.5,
        filter: 'lowpass', cutoff: 1200, cutoffEnd: 240, cutoffSweep: 1.5, q: 2.2, shaper: 'drive',
      });
      // 低频机械咆哮噪声
      this._nz(v, t + 0.03, sum, {
        buf: 'brown', shaper: 'drive',
        filter: 'bandpass', freq: 240, freqEnd: 110, sweep: 1.5, q: 1.2,
        peak: 0.4, attack: 0.12, hold: 0.3, dur: 1.4,
      });
      // 金属高频余响
      this._osc(v, t + 0.08, sum, {
        type: 'triangle', freq: 740, freqEnd: 360, sweep: 0.9, peak: 0.08, attack: 0.05, decay: 0.85,
      });
      this._nz(v, t + 0.05, sum, {
        buf: 'white', filter: 'bandpass', freq: 2400, q: 6, peak: 0.1, attack: 0.06, dur: 0.8,
      });
    });
  }

  /** 玩家受击：闷响（经低通）+ 轻微耳鸣；amount 0..1 决定力度 */
  playerHurt(amount = 0.5) {
    this._safe((t, v) => {
      const a = clamp(num(amount, 0.5), 0, 1);
      const out = this._sfxBusOut(v, 0.9, 0.1);
      // 闷响部分整体经过低通，模拟被冲击震闷的听感
      const body = this._gain(v, 1);
      const lp = this._biquad(v, 'lowpass', 900, 0.7);
      body.connect(lp);
      lp.connect(out);
      this._osc(v, t, body, {
        type: 'sine', freq: 112, freqEnd: 44, sweep: 0.09, peak: 0.36 + 0.34 * a,
        attack: 0.002, decay: 0.2 + 0.12 * a,
      });
      this._nz(v, t, body, {
        buf: 'brown', filter: 'lowpass', freq: 520, freqEnd: 180, sweep: 0.12, q: 0.8,
        peak: 0.16 + 0.22 * a, attack: 0.002, dur: 0.13 + 0.08 * a,
      });
      this._nz(v, t, body, {
        buf: 'white', shaper: 'drive', filter: 'bandpass', freq: 1200, q: 1,
        peak: 0.08 + 0.08 * a, attack: 0.001, dur: 0.03,
      });
      // 耳鸣：极轻的双正弦拍频，短暂出现
      this._osc(v, t + 0.04, out, {
        type: 'sine', freq: 5200, peak: 0.012 + 0.04 * a, attack: 0.04, hold: 0.06, decay: 0.35 + 0.35 * a,
      });
      this._osc(v, t + 0.04, out, {
        type: 'sine', freq: 5270, peak: 0.008 + 0.022 * a, attack: 0.04, hold: 0.05, decay: 0.3 + 0.3 * a,
      });
    });
  }

  /** 空仓扳机咔哒 */
  emptyMag() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.8, 0.04);
      this._nz(v, t, out, {
        buf: 'white', filter: 'highpass', freq: 3000, q: 0.7, peak: 0.15, attack: 0.0005, dur: 0.01,
      });
      this._osc(v, t, out, { type: 'triangle', freq: 1850, peak: 0.07, attack: 0.0008, decay: 0.022 });
      this._osc(v, t, out, {
        type: 'sine', freq: 130, freqEnd: 80, sweep: 0.03, peak: 0.06, attack: 0.001, decay: 0.035,
      });
      this._osc(v, t + 0.012, out, { type: 'triangle', freq: 2750, peak: 0.022, attack: 0.001, decay: 0.035 });
    });
  }

  /** 近战：挥击 whoosh + 金属撞击 */
  melee() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.82, 0.2);
      // 挥击
      this._nz(v, t, out, {
        buf: 'white', filter: 'bandpass', freq: 340, freqEnd: 1900, sweep: 0.1, q: 0.9,
        peak: 0.28, attack: 0.035, dur: 0.14,
      });
      this._nz(v, t + 0.02, out, {
        buf: 'white', filter: 'highpass', freq: 1600, q: 0.7, peak: 0.07, attack: 0.04, dur: 0.1,
      });
      // 金属撞击
      const th = t + 0.11;
      this._nz(v, th, out, {
        buf: 'white', filter: 'bandpass', freq: 2800, q: 3, peak: 0.3, attack: 0.0008, dur: 0.03,
      });
      this._osc(v, th, out, { type: 'triangle', freq: 640, peak: 0.12, attack: 0.001, decay: 0.12 });
      this._osc(v, th, out, { type: 'sine', freq: 1950, peak: 0.05, attack: 0.001, decay: 0.05 });
      this._osc(v, th, out, {
        type: 'sine', freq: 130, freqEnd: 58, sweep: 0.05, peak: 0.3, attack: 0.0015, decay: 0.1,
      });
    });
  }

  /* ==========================================================================
   * 2.13 结算音乐 sting
   * ======================================================================== */

  /** 胜利：明亮上扬的 D 大调号角琶音 + 大三和弦 + 高音钟声，约 2.7s */
  victory() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.55, 0.5);
      const sum = this._gain(v, 1);
      const lim = this._shaper(v, 'soft');
      sum.connect(lim);
      lim.connect(out);

      // 上行号角 D4 F#4 A4 D5 F#5 A5 D6
      const seq = [62, 66, 69, 74, 78, 81, 86];
      seq.forEach((m, i) => {
        const ts = t + i * 0.105;
        this._osc(v, ts, sum, {
          type: 'triangle', freq: mtof(m), peak: 0.14, attack: 0.005, decay: 0.6,
          filter: 'lowpass', cutoff: 3000, q: 0.7,
        });
        this._osc(v, ts, sum, {
          type: 'sawtooth', freq: mtof(m), detune: 5, peak: 0.04, attack: 0.008, decay: 0.4,
          filter: 'lowpass', cutoff: 2200, q: 0.8,
        });
      });
      // 结束的 D 大三和弦（D3 A3 D4 F#4 A4）
      [50, 57, 62, 66, 69].forEach((m, i) => {
        this._osc(v, t + 0.62 + i * 0.015, sum, {
          type: 'triangle', freq: mtof(m), peak: 0.06, attack: 0.12, hold: 0.5, decay: 1.4,
          filter: 'lowpass', cutoff: 1500, q: 0.7,
        });
      });
      // 高音钟声 + 空气闪烁
      this._osc(v, t + 0.66, sum, { type: 'sine', freq: mtof(86), peak: 0.1, attack: 0.01, decay: 1.6 });
      this._osc(v, t + 0.66, sum, { type: 'sine', freq: mtof(98), peak: 0.035, attack: 0.01, decay: 1.0 });
      this._nz(v, t + 0.55, sum, {
        buf: 'white', filter: 'highpass', freq: 6000, q: 0.7, peak: 0.03,
        attack: 0.12, hold: 0.1, dur: 1.0,
      });
      // 低音支撑
      this._osc(v, t + 0.62, sum, {
        type: 'sine', freq: mtof(38), peak: 0.16, attack: 0.05, hold: 0.3, decay: 1.2,
      });
    });
  }

  /** 失败：低沉下行的 D 小调长音 + 次低频坠落下扫 + 暗色噪声，约 4s */
  defeat() {
    this._safe((t, v) => {
      const out = this._sfxBusOut(v, 0.62, 0.55);
      const sum = this._gain(v, 1);
      const lim = this._shaper(v, 'soft');
      sum.connect(lim);
      lim.connect(out);

      // 下行 D3 C3 Bb2 A2
      const seq = [50, 48, 46, 45];
      seq.forEach((m, i) => {
        const ts = t + i * 0.42;
        this._osc(v, ts, sum, {
          type: 'sawtooth', freq: mtof(m), detune: -6, peak: 0.15, attack: 0.02, hold: 0.15, decay: 1.0,
          filter: 'lowpass', cutoff: 720, cutoffEnd: 260, cutoffSweep: 0.9, q: 1.8, shaper: 'soft',
        });
        this._osc(v, ts, sum, {
          type: 'triangle', freq: mtof(m), detune: 4, peak: 0.1, attack: 0.02, hold: 0.15, decay: 1.0,
          filter: 'lowpass', cutoff: 900, q: 0.8,
        });
      });
      // 最后沉入暗色低音（D2 A2 D3）
      [38, 45, 50].forEach((m, i) => {
        this._osc(v, t + 1.5 + i * 0.02, sum, {
          type: 'triangle', freq: mtof(m), peak: 0.07, attack: 0.3, hold: 0.5, decay: 1.8,
          filter: 'lowpass', cutoff: 650, q: 0.7,
        });
      });
      // 低频坠落 + 暗色噪声铺底
      this._osc(v, t + 1.7, sum, {
        type: 'sine', freq: 62, freqEnd: 26, sweep: 0.8, peak: 0.42, attack: 0.02, hold: 0.1, decay: 1.4,
      });
      this._nz(v, t + 0.2, sum, {
        buf: 'brown', filter: 'lowpass', freq: 220, q: 0.8, peak: 0.22, attack: 0.4, hold: 0.4, dur: 1.6,
      });
      this._osc(v, t + 3.0, sum, {
        type: 'sine', freq: 55, freqEnd: 30, sweep: 0.5, peak: 0.16, attack: 0.05, decay: 0.9,
      });
    });
  }

  /* ==========================================================================
   * 2.14 配乐：持久层（Pad / Drone）+ 程序化乐器
   * ======================================================================== */

  /**
   * 创建持久音乐节点：
   *  - layers: pad / drone / rhythm / ostinato / motif 五个增益层，由 _applyLayers 平滑控制；
   *  - pad: Dm → Bb → F → C 四个和弦组，每组 4 音 × 2 个失谐振荡器，经低通 + 缓慢 LFO；
   *  - drone: D1/D2 低频持续音。
   * 所有层默认 0，由 _applyLayers 的目标值决定当前发声层次。
   */
  _buildMusic() {
    const ctx = this.ctx;
    const L = {};
    for (const name of ['pad', 'drone', 'rhythm', 'ostinato', 'motif']) {
      const g = ctx.createGain();
      g.gain.value = 0;
      g.connect(this.musicBus);
      L[name] = g;
      this._persistentNodes.push(g);
    }
    this.layers = L;

    // 各层混响发送量（发送总线 musicSend 还会乘以 music 音量）
    const sendAmounts = { pad: 0.5, drone: 0.12, ostinato: 0.2, motif: 0.55 };
    for (const name of Object.keys(sendAmounts)) {
      const sg = ctx.createGain();
      sg.gain.value = sendAmounts[name];
      L[name].connect(sg);
      sg.connect(this.musicSend);
      this._persistentNodes.push(sg);
    }

    // —— Pad：缓慢电影感和弦铺底
    const padLfo = ctx.createOscillator();
    padLfo.type = 'sine';
    padLfo.frequency.value = 0.06;
    const padLfoGain = ctx.createGain();
    padLfoGain.gain.value = 140; // 低通截止频率 ±140Hz 缓慢摆动
    padLfo.connect(padLfoGain);
    padLfo.start();
    this._persistentNodes.push(padLfo, padLfoGain);

    this.padChords = [];
    for (let ci = 0; ci < CHORDS.length; ci++) {
      const chord = CHORDS[ci];
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 760;
      filter.Q.value = 0.8;
      padLfoGain.connect(filter.frequency);

      const gain = ctx.createGain();
      gain.gain.value = ci === 0 ? 1 : 0; // 初始只激活 Dm
      filter.connect(gain);
      gain.connect(L.pad);

      chord.pad.forEach((midi, ni) => {
        const f = mtof(midi);
        // 失谐锯齿波
        const saw = ctx.createOscillator();
        saw.type = 'sawtooth';
        saw.frequency.value = f;
        saw.detune.value = -7 - ni * 0.8;
        const sg = ctx.createGain();
        sg.gain.value = 0.085;
        saw.connect(sg);
        sg.connect(filter);
        saw.start();
        // 失谐三角波
        const tri = ctx.createOscillator();
        tri.type = 'triangle';
        tri.frequency.value = f;
        tri.detune.value = 6 + ni * 0.9;
        const tg = ctx.createGain();
        tg.gain.value = 0.1;
        tri.connect(tg);
        tg.connect(filter);
        tri.start();
        this._persistentNodes.push(saw, tri, sg, tg);
      });

      this._persistentNodes.push(filter, gain);
      this.padChords.push({ gain, filter });
    }

    // —— 持续 Drone（D1 / D2 / A2）
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 150;
    droneFilter.Q.value = 0.9;
    droneFilter.connect(L.drone);

    const droneLfo = ctx.createOscillator();
    droneLfo.type = 'sine';
    droneLfo.frequency.value = 0.07;
    const droneLfoGain = ctx.createGain();
    droneLfoGain.gain.value = 32;
    droneLfo.connect(droneLfoGain);
    droneLfoGain.connect(droneFilter.frequency);
    droneLfo.start();
    this._persistentNodes.push(droneFilter, droneLfo, droneLfoGain);

    const droneSpecs = [
      { type: 'sine', freq: 36.71, gain: 0.28, detune: -3 },    // D1
      { type: 'triangle', freq: 73.42, gain: 0.12, detune: 4 },  // D2
      { type: 'sawtooth', freq: 73.42, gain: 0.06, detune: -7 },
      { type: 'sine', freq: 110.0, gain: 0.04, detune: 5 },      // A2
    ];
    for (const spec of droneSpecs) {
      const o = ctx.createOscillator();
      o.type = spec.type;
      o.frequency.value = spec.freq;
      o.detune.value = spec.detune;
      const g = ctx.createGain();
      g.gain.value = spec.gain;
      o.connect(g);
      g.connect(droneFilter);
      o.start();
      this._persistentNodes.push(o, g);
    }
  }

  /** 在 time 时刻平滑切换到第 index 个 Pad 和弦（交叉淡化，时间常数 0.6s） */
  _setPadChord(index, time) {
    if (!this.padChords || !this.padChords.length) return;
    for (let i = 0; i < this.padChords.length; i++) {
      try {
        this.padChords[i].gain.gain.setTargetAtTime(i === index ? 1 : 0, time, 0.6);
      } catch (_) { /* ignore */ }
    }
  }

  /* ---------- 配乐乐器（全部即用即弃，结束即断开） ---------- */

  /** Kick：正弦下扫（Boss 层更重 + 额外次低频脉冲 + 轻 click） */
  _kick(t, vel, heavy) {
    const v = this._v();
    const dest = this.layers.rhythm;
    const peak = clamp(num(vel, 0.5), 0.0001, 1.5);
    this._osc(v, t, dest, {
      type: 'sine',
      freq: heavy ? 172 : 150,
      freqEnd: heavy ? 42 : 48,
      sweep: heavy ? 0.13 : 0.09,
      peak,
      attack: 0.0015,
      decay: heavy ? 0.34 : 0.24,
    });
    if (heavy) {
      this._osc(v, t, dest, {
        type: 'sine', freq: 64, freqEnd: 40, sweep: 0.22, peak: peak * 0.42,
        attack: 0.003, decay: 0.3,
      });
    }
    this._nz(v, t, dest, {
      buf: 'white', filter: 'lowpass', freq: 1700, q: 0.7, peak: peak * 0.16,
      attack: 0.0005, dur: 0.018,
    });
    this._end(v);
  }

  /** Hi-hat：高通白噪声短促衰减；open 为开镲 */
  _hat(t, vel, open = false) {
    const v = this._v();
    this._nz(v, t, this.layers.rhythm, {
      buf: 'white', filter: 'highpass', freq: open ? 6200 : 7600, q: 0.7,
      peak: Math.max(0.0001, vel), attack: 0.001, decay: open ? 0.1 : 0.032,
    });
    this._end(v);
  }

  /** Boss 层的军鼓/拍击（噪声 + 短促低频鼓腔） */
  _snare(t, vel) {
    const v = this._v();
    const dest = this.layers.rhythm;
    this._nz(v, t, dest, {
      buf: 'white', filter: 'bandpass', freq: 1900, q: 0.8, peak: vel, attack: 0.001, decay: 0.11,
    });
    this._nz(v, t, dest, {
      buf: 'white', filter: 'highpass', freq: 4200, q: 0.7, peak: vel * 0.4, attack: 0.0008, decay: 0.045,
    });
    this._osc(v, t, dest, {
      type: 'sine', freq: 185, freqEnd: 120, sweep: 0.06, peak: vel * 0.85, attack: 0.0015, decay: 0.075,
    });
    this._end(v);
  }

  /** 低音序列音：锯齿 + 方波，经低通自动包络（cutoff 下扫）+ 软失真 */
  _bassNote(t, freq, vel, heavy) {
    const v = this._v();
    const dest = this.layers.rhythm;
    const f = clamp(num(freq, 73), 20, 400);
    this._osc(v, t, dest, {
      type: 'sawtooth', freq: f, peak: vel, attack: 0.006, hold: 0.09, decay: 0.2,
      filter: 'lowpass', cutoff: heavy ? 900 : 760, cutoffEnd: 170, cutoffSweep: 0.18,
      q: heavy ? 3.2 : 2.6, shaper: 'soft',
    });
    this._osc(v, t, dest, {
      type: 'square', freq: f, detune: 5, peak: vel * (heavy ? 0.4 : 0.3),
      attack: 0.006, hold: 0.06, decay: 0.16,
      filter: 'lowpass', cutoff: 560, cutoffEnd: 180, cutoffSweep: 0.15, q: 1.4,
    });
    this._end(v);
  }

  /** Boss 层高音 ostinato 单音：低通方波短促拨弦，左右轻微交替声像 */
  _ostNote(t, freq, vel, idx) {
    const v = this._v();
    const pans = [-0.3, 0.3, -0.14, 0.14];
    const panner = this._panner(v, pans[idx & 3]);
    panner.connect(this.layers.ostinato);
    this._osc(v, t, panner, {
      type: 'square', freq, peak: vel, attack: 0.002, hold: 0.015, decay: 0.055,
      filter: 'lowpass', cutoff: 2500, cutoffEnd: 1300, cutoffSweep: 0.07, q: 1.2,
    });
    this._end(v);
  }

  /** title 模式钟声：正弦基音 + 两个泛音，长衰减；带轻微声像 */
  _bell(t, freq, vel, long, pan) {
    const v = this._v();
    const panner = this._panner(v, pan);
    panner.connect(this.layers.motif);
    const f = clamp(num(freq, 880), 60, 8000);
    this._osc(v, t, panner, {
      type: 'sine', freq: f, peak: vel, attack: 0.012, hold: long ? 0.04 : 0, decay: long ? 2.2 : 1.1,
    });
    this._osc(v, t, panner, {
      type: 'sine', freq: f * 2.005, peak: vel * 0.26, attack: 0.008, decay: long ? 1.2 : 0.65,
    });
    this._osc(v, t, panner, {
      type: 'triangle', freq: f * 3.01, peak: vel * 0.07, attack: 0.005, decay: 0.45,
    });
    this._end(v);
  }

  /** intensity 0 稀疏低音脉冲：正弦基音 + 弱二次谐波，慢衰减，不抢戏 */
  _musicPulse(t, midi, vel) {
    const v = this._v();
    const f = mtof(midi);
    const dest = this.layers.rhythm;
    this._osc(v, t, dest, {
      type: 'sine', freq: f, peak: vel, attack: 0.03, hold: 0.06, decay: 1.3,
    });
    this._osc(v, t, dest, {
      type: 'sine', freq: f * 2, peak: vel * 0.22, attack: 0.03, hold: 0.02, decay: 0.7,
    });
    this._end(v);
  }

  /** intensity 0 氛围纹理：棕噪声带通缓慢上扫 + 长起音 */
  _texture(t, vel) {
    const v = this._v();
    this._nz(v, t, this.layers.rhythm, {
      buf: 'brown', filter: 'bandpass', freq: 420, freqEnd: 980, sweep: 2.2, q: 0.8,
      peak: vel, attack: 1.1, hold: 0.2, decay: 0.9,
    });
    this._end(v);
  }

  /* ==========================================================================
   * 2.15 配乐调度器
   * ======================================================================== */

  /**
   * 安排一拍（quarter note = 0.6s）内的所有音乐事件。
   * 调用时机由 _scheduleTick 的前瞻窗口决定；time 是这一拍在 AudioContext 时钟上的起点。
   */
  _scheduleBeat(beatIndex, time) {
    if (!this.layers) return;
    const bar = Math.floor(beatIndex / BEATS_PER_BAR);
    const beatInBar = beatIndex % BEATS_PER_BAR;
    const chordIdx = Math.floor(bar / BARS_PER_CHORD) % CHORDS.length;
    const chord = CHORDS[chordIdx];

    // 每 2 小节换一次和弦（即使暂停也保持和声推进，恢复时无缝）
    if (beatInBar === 0 && bar % BARS_PER_CHORD === 0) {
      this._setPadChord(chordIdx, Math.max(time, this.ctx.currentTime));
    }

    if (this.mode === 'paused') return;

    if (this.mode === 'title') {
      // title：缓慢 Pad + 偶尔稀疏的钟声动机
      const probs = [0.4, 0.14, 0.26, 0.1];
      if (Math.random() < probs[beatInBar]) {
        const pool = chord.bell;
        const note = pool[Math.floor(Math.random() * pool.length)];
        const off = Math.random() < 0.38 ? STEP_DUR * 2 : 0; // 偶尔落在反拍（八分音符）上
        const longNote = beatInBar === 0 || Math.random() < 0.3;
        const pan = (Math.random() * 2 - 1) * 0.45;
        const ts = time + off + (Math.random() - 0.5) * 0.015;
        this._bell(ts, mtof(note), longNote ? 0.115 : 0.085, longNote, pan);
        // 偶尔补一个低八度的和声钟声
        if (longNote && Math.random() < 0.3) {
          this._bell(ts + 0.015, mtof(note - 12), 0.045, true, -pan * 0.6);
        }
      }
      return;
    }

    // —— game 模式
    const lv = this.intensity;
    if (lv <= 0) {
      // 强度 0：很轻的 drone + 稀疏低音脉冲 / 氛围纹理，不抢戏
      if (beatInBar === 0) {
        this._musicPulse(time, chord.bass, 0.2);
        if (bar % 2 === 0) this._texture(time + 0.3, 0.26);
      } else if (beatInBar === 2 && bar % 2 === 1) {
        this._musicPulse(time + STEP_DUR * 2, chord.bass + 7, 0.1);
      }
      return;
    }

    const heavy = lv >= 2;
    for (let s = 0; s < 4; s++) {
      const st = beatInBar * 4 + s; // 小节内第几个十六分音符（0..15）
      const ts = time + s * STEP_DUR;

      // —— Kick
      if (!heavy) {
        if (st === 0) this._kick(ts, 0.52, false);
        else if (st === 8) this._kick(ts, 0.48, false);
        else if (st === 10) this._kick(ts, 0.27, false);
        else if (st === 14 && bar % 2 === 1) this._kick(ts, 0.22, false);
      } else {
        if (st === 0 || st === 8) this._kick(ts, 0.82, true);
        else if (st === 4 || st === 12) this._kick(ts, 0.7, true);
        else if (st === 10) this._kick(ts, 0.34, true);
        else if (st === 14) this._kick(ts, 0.3, true);
      }

      // —— Hi-hat
      if (!heavy) {
        if (st % 2 === 0) this._hat(ts, st % 4 === 2 ? 0.085 : 0.055, false);
        if (st === 14 && bar % 2 === 0) this._hat(ts, 0.055, true);
      } else {
        this._hat(ts, st % 4 === 2 ? 0.09 : (st % 2 === 0 ? 0.06 : 0.032), false);
        if (st === 14) this._hat(ts, 0.065, true);
      }

      // —— Snare / 拍击（仅 Boss 层）
      if (heavy && (st === 4 || st === 12)) this._snare(ts, 0.14);

      // —— Bass：八分音符序列，跟随当前和弦根音
      if (st % 2 === 0) {
        const n = st / 2; // 0..7
        const pattern = [0, 0, 12, 0, 7, 0, 12, 7];
        const accent = (n === 0 || n === 4) ? 1.15 : ((n === 2 || n === 6) ? 0.95 : 0.85);
        const vel = 0.165 * accent * (heavy ? 1.12 : 1);
        this._bassNote(ts, mtof(chord.bass + pattern[n]), vel, heavy);
      }

      // —— Boss 层高音 ostinato：连续十六分音符
      if (heavy) {
        const arp = chord.arp;
        const accent = st % 4 === 0 ? 1.12 : (st % 4 === 2 ? 0.9 : 0.72);
        this._ostNote(ts, mtof(arp[st % 4]), 0.075 * accent, st);
      }
    }
  }

  /**
   * 调度心跳：内部 25ms 定时器与 update(dt) 都会调用。
   *  - 以 AudioContext 时钟为准，不依赖页面定时器累计误差；
   *  - 前瞻 ~0.15s 安排音符；
   *  - 页面隐藏 / 上下文未运行时直接返回，不产生积压；
   *  - 节拍时钟落后或超前过多时重置到小节起点，实现漂移自恢复。
   */
  _scheduleTick() {
    if (!this.ready || !this.ctx) return;
    const ctx = this.ctx;
    if (ctx.state !== 'running') return;
    if (typeof document !== 'undefined' && document.hidden) return;
    const now = ctx.currentTime;

    // —— 环境远炮：随机 8–20s 一发，时间到才触发，不会因后台挂起堆积
    if (this._nextBoomAt <= 0) this._nextBoomAt = now + 8 + Math.random() * 12;
    if (now >= this._nextBoomAt) {
      if (this.mode !== 'paused') {
        try { this._distantBoom(now); } catch (_) { /* ignore */ }
      }
      this._nextBoomAt = now + 8 + Math.random() * 12;
    }

    // —— 音乐节拍时钟
    if (this._nextBeatTime <= 0) this._nextBeatTime = now + 0.07;
    // 时间漂移 / 挂起恢复：落后 >0.08s 或超前过多 → 丢弃积压，回到小节起点
    if (this._nextBeatTime < now - 0.08 || this._nextBeatTime > now + 1.2) {
      this._beatIndex = 0;
      this._nextBeatTime = now + 0.06;
    }
    const horizon = now + SCHED_AHEAD;
    let guard = 0;
    while (this._nextBeatTime < horizon && guard++ < 8) {
      try {
        this._scheduleBeat(this._beatIndex, this._nextBeatTime);
      } catch (_) { /* 单拍异常不影响后续调度 */ }
      this._beatIndex++;
      this._nextBeatTime += BEAT_DUR;
    }
  }

  /* ==========================================================================
   * 2.16 环境声（循环风 / 低频嗡鸣 / 远处炮火）
   * ======================================================================== */

  /**
   * 持续环境声：
   *  - 风：棕噪声经带通（慢 LFO 摆动中心频率）+ 振幅 LFO；另有一层白噪声风哨；
   *  - 场地嗡鸣：D1/A2 等低频正弦 + 三角波经低通，极轻；
   *  - 两层都受 windLevel / humLevel 控制，由模式平滑切换；
   *  - 所有循环声源在 init 时启动一次，不随游戏帧创建节点。
   */
  _buildAmbience() {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.8;
    bus.connect(this.sfxBus);

    // —— 风
    const windLevel = ctx.createGain();
    windLevel.gain.value = 0.8;
    windLevel.connect(bus);

    const windInner = ctx.createGain();
    windInner.gain.value = 0.22;
    windInner.connect(windLevel);

    const windBP = ctx.createBiquadFilter();
    windBP.type = 'bandpass';
    windBP.frequency.value = 420;
    windBP.Q.value = 0.65;
    windBP.connect(windInner);

    const windSrc = ctx.createBufferSource();
    windSrc.buffer = this._noise.brown;
    windSrc.loop = true;
    windSrc.connect(windBP);
    windSrc.start();

    const lfo1 = ctx.createOscillator();
    lfo1.type = 'sine';
    lfo1.frequency.value = 0.065;
    const lfo1g = ctx.createGain();
    lfo1g.gain.value = 170; // 带通频率 ±170Hz
    lfo1.connect(lfo1g);
    lfo1g.connect(windBP.frequency);
    lfo1.start();

    const lfo2 = ctx.createOscillator();
    lfo2.type = 'sine';
    lfo2.frequency.value = 0.1;
    const lfo2g = ctx.createGain();
    lfo2g.gain.value = 0.07; // 风量缓慢起伏
    lfo2.connect(lfo2g);
    lfo2g.connect(windInner.gain);
    lfo2.start();

    // 高层风哨（白噪声带通）
    const windHi = ctx.createBiquadFilter();
    windHi.type = 'bandpass';
    windHi.frequency.value = 1500;
    windHi.Q.value = 1.4;
    const windHiGain = ctx.createGain();
    windHiGain.gain.value = 0.045;
    windHi.connect(windHiGain);
    windHiGain.connect(windLevel);
    const windHiSrc = ctx.createBufferSource();
    windHiSrc.buffer = this._noise.white;
    windHiSrc.loop = true;
    windHiSrc.connect(windHi);
    windHiSrc.start();
    const lfo3 = ctx.createOscillator();
    lfo3.type = 'sine';
    lfo3.frequency.value = 0.043;
    const lfo3g = ctx.createGain();
    lfo3g.gain.value = 420;
    lfo3.connect(lfo3g);
    lfo3g.connect(windHi.frequency);
    lfo3.start();

    // —— 低频场地嗡鸣
    const humLevel = ctx.createGain();
    humLevel.gain.value = 0.5;
    humLevel.connect(bus);
    const humInner = ctx.createGain();
    humInner.gain.value = 0.3;
    humInner.connect(humLevel);
    const humLP = ctx.createBiquadFilter();
    humLP.type = 'lowpass';
    humLP.frequency.value = 130;
    humLP.Q.value = 0.8;
    humLP.connect(humInner);
    const humSpecs = [
      { type: 'sine', freq: 36.71, gain: 0.55, detune: 0 },
      { type: 'triangle', freq: 55.0, gain: 0.22, detune: 5 },
      { type: 'sawtooth', freq: 73.42, gain: 0.1, detune: -6 },
    ];
    for (const spec of humSpecs) {
      const o = ctx.createOscillator();
      o.type = spec.type;
      o.frequency.value = spec.freq;
      o.detune.value = spec.detune;
      const g = ctx.createGain();
      g.gain.value = spec.gain;
      o.connect(g);
      g.connect(humLP);
      o.start();
      this._persistentNodes.push(o, g);
    }
    const lfo4 = ctx.createOscillator();
    lfo4.type = 'sine';
    lfo4.frequency.value = 0.05;
    const lfo4g = ctx.createGain();
    lfo4g.gain.value = 0.06;
    lfo4.connect(lfo4g);
    lfo4g.connect(humInner.gain);
    lfo4.start();

    this._persistentNodes.push(
      bus, windLevel, windInner, windBP, windSrc, lfo1, lfo1g, lfo2, lfo2g,
      windHi, windHiGain, windHiSrc, lfo3, lfo3g,
      humLevel, humInner, humLP, lfo4, lfo4g
    );
    this.ambience = { bus, windLevel, humLevel };
  }

  /**
   * 远处炮火：8–20s 随机触发一次，很轻、低通、带长混响。
   * 主弹 + 偶尔一发补炮；随机声像；所有节点结束即断开。
   */
  _distantBoom(now) {
    if (!this._canPlay()) return;
    const v = this._v();
    const t = now + 0.02;
    try {
      const pan = (Math.random() * 2 - 1) * 0.6;
      const input = this._gain(v, 1);
      const lp = this._biquad(v, 'lowpass', 260 + Math.random() * 140, 0.8);
      const panner = this._panner(v, pan);
      const dry = this._gain(v, 0.1 + Math.random() * 0.05);
      const send = this._gain(v, 0.11);
      input.connect(lp);
      lp.connect(panner);
      panner.connect(dry);
      dry.connect(this.sfxBus);
      panner.connect(send);
      send.connect(this.sfxSend);

      // 主弹：低频下扫 + 低通棕噪声
      this._osc(v, t, input, {
        type: 'sine', freq: 62, freqEnd: 26, sweep: 0.25, peak: 0.85, attack: 0.02, decay: 0.55,
      });
      this._nz(v, t, input, {
        buf: 'brown', filter: 'lowpass', freq: 230, q: 0.8, peak: 0.6, attack: 0.05, dur: 0.7,
      });
      // 偶尔的补炮
      if (Math.random() < 0.7) {
        const t2 = t + 0.3 + Math.random() * 0.3;
        this._osc(v, t2, input, {
          type: 'sine', freq: 55, freqEnd: 25, sweep: 0.2, peak: 0.45, attack: 0.02, decay: 0.5,
        });
        this._nz(v, t + 0.3, input, {
          buf: 'brown', filter: 'lowpass', freq: 190, q: 0.8, peak: 0.3, attack: 0.05, dur: 0.5,
        });
      }
    } catch (_) {
      // ignore
    } finally {
      this._end(v);
    }
  }
}

export function createAudio() {
  return new AudioEngine();
}
