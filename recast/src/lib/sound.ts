/** Optional ambient sound (off by default). Synthesised with Web Audio, no files. */
type World = 'dark' | 'light';
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let darkBus: GainNode | null = null;
let lightBus: GainNode | null = null;
let chirpTimer: number | undefined;

function noiseBuffer(c: AudioContext) {
  const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
  return b;
}

function build() {
  ctx = new AudioContext();
  master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
  darkBus = ctx.createGain(); darkBus.gain.value = 0; darkBus.connect(master);
  lightBus = ctx.createGain(); lightBus.gain.value = 0; lightBus.connect(master);
  // foundry hum: two low sines + rumble
  [55, 82.4].forEach((f, i) => {
    const o = ctx!.createOscillator(); o.frequency.value = f; o.type = 'sine';
    const g = ctx!.createGain(); g.gain.value = i ? 0.05 : 0.09; o.connect(g).connect(darkBus!); o.start();
  });
  const n = ctx.createBufferSource(); n.buffer = noiseBuffer(ctx); n.loop = true;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 180;
  const ng = ctx.createGain(); ng.gain.value = 0.25; n.connect(lp).connect(ng).connect(darkBus); n.start();
  // morning air: soft high-passed noise
  const n2 = ctx.createBufferSource(); n2.buffer = noiseBuffer(ctx); n2.loop = true;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1200; bp.Q.value = 0.4;
  const g2 = ctx.createGain(); g2.gain.value = 0.05; n2.connect(bp).connect(g2).connect(lightBus); n2.start();
}

function chirp() {
  if (!ctx || !lightBus) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator(); const g = ctx.createGain();
  const f = 2400 + Math.random() * 1600;
  o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.4, t + 0.08);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.025, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  o.connect(g).connect(lightBus); o.start(t); o.stop(t + 0.2);
}

export const ambient = {
  on: false,
  world: 'dark' as World,
  enable() {
    if (!ctx) build();
    ctx!.resume();
    this.on = true;
    master!.gain.setTargetAtTime(0.6, ctx!.currentTime, 0.6);
    this.setWorld(this.world);
    chirpTimer = window.setInterval(() => { if (this.world === 'light' && Math.random() < 0.5) { chirp(); setTimeout(chirp, 140); } }, 2600);
  },
  disable() {
    this.on = false;
    if (ctx && master) master.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
    window.clearInterval(chirpTimer);
  },
  setWorld(w: World) {
    this.world = w;
    if (!ctx || !darkBus || !lightBus) return;
    darkBus.gain.setTargetAtTime(w === 'dark' ? 1 : 0, ctx.currentTime, 0.8);
    lightBus.gain.setTargetAtTime(w === 'light' ? 1 : 0, ctx.currentTime, 0.8);
  },
};
