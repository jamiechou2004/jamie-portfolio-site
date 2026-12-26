/* Every sound is made here, live, out of oscillators and noise: nothing to download, nothing borrowed.
   A slow bed of sound follows the scene; short sounds follow what happens. Starts with the first poke, one button silences it. */
const hz = n => 440 * 2 ** ((n - 69) / 12), pick = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.random() * (b - a);
/* the bed for each place: chord, bells (scale, how often per second), low hum, air, open = how muffled */
const MOOD = {
  gate: { pad: [50, 57, 64, 65], pg: .055, hum: 38, hg: .10, bells: [74, 76, 81, 83, 86, 88], bd: .55, bw: .9, air: .016, open: 5200 },
  under: { pad: [50, 57, 62, 69], pg: .07, hum: 38, hg: .12, bells: [81, 86, 88, 93], bd: 1.6, bw: .9, air: .02, open: 620 },
  sky: { pad: [53, 60, 67, 69], pg: .05, hum: 41, hg: .05, bells: [84, 88, 91, 93], bd: .9, bw: .8, air: .11, open: 14000 },
  day: { pad: [53, 60, 64], pg: .018, hum: 41, hg: .02, tune: [[65, 72, 76, 0, 72, 0, 69, 0], [67, 74, 77, 0, 74, 0, 71, 0], [64, 72, 76, 0, 79, 0, 76, 0], [65, 69, 72, 0, 77, 0, 72, 0]], step: .25, tg: .115, birds: .35, air: .010, open: 15000 },
  evening: { pad: [45, 52, 60, 64], pg: .045, hum: 33, hg: .06, bells: [69, 72, 76, 81], bd: .4, bw: .8, crickets: .012, air: .008, open: 9000 },
  dread: { pad: [40, 47, 53], pg: .05, hum: 28, hg: .15, bells: [64, 65, 71], bd: .22, bw: 1, air: .03, open: 2600 },
  fight: { pad: [40, 47], pg: .025, hum: 28, hg: .10, beat: .30, bass: [40, 0, 40, 43, 0, 40, 46, 45], air: .014, open: 6000 },
  turn: { pad: [45, 52, 57, 60], pg: .055, hum: 33, hg: .05, bells: [69, 72, 76, 77], bd: .8, bw: .9, air: .008, open: 8000 },
  feed: { pad: [53, 60, 64, 69], pg: .05, hum: 41, hg: .04, tune: [[65, 0, 72, 0, 76, 0, 72, 0], [64, 0, 72, 0, 76, 0, 79, 0], [62, 0, 69, 0, 77, 0, 74, 0], [60, 0, 67, 0, 74, 0, 76, 0]], step: .30, tg: .10, air: .006, open: 12000 },
  gold: { pad: [48, 55, 64, 71, 74], pg: .06, hum: 36, hg: .06, tune: [[72, 0, 76, 79, 0, 83, 0, 79], [77, 0, 81, 84, 0, 81, 0, 76], [74, 0, 77, 81, 0, 84, 0, 83], [79, 0, 76, 74, 0, 72, 0, 0]], step: .30, tg: .12, air: .006, open: 14000 },
};
/* how far each short sound stands out from the bed (the rest use 3.2) */
const LOUD = { roar: 1.3, crash: 1.9, tummy: 1.9, thump: 2.4, burst: 2.6, land: 2.8, step: 22, throw: 13, look: 6, tear: 6, miss: 6, go: 4, spit: 4, ouch: 4 };
export class Sound {
  constructor(ctx, muted) {
    const c = this.c = ctx; this.muted = muted; this.mood = ''; this.nodes = []; this.next = {}; this.i = 0; this.off = 0;
    this.out = c.createGain(); this.out.gain.value = muted ? 0 : .8; const lim = c.createDynamicsCompressor(); lim.threshold.value = -12; lim.ratio.value = 8; lim.attack.value = .004; lim.release.value = .2; this.out.connect(lim).connect(c.destination);
    this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 4000; this.lp.Q.value = .4; this.lp.connect(this.out);      // the bed goes through here, so it can sink under the jelly
    const n = Math.floor(c.sampleRate * 2.8), ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const u = i / n; y += ((Math.random() * 2 - 1) - y) * (1 - u * .82); d[i] = y * (1 - u) ** 2.6; } } this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = .55; this.rev.connect(rg).connect(this.out);
    const m = c.sampleRate * 2, nb = this.nb = c.createBuffer(1, m, c.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < m; i++) d[i] = Math.random() * 2 - 1;
  }
  get now() { return this.c.currentTime + this.off; }
  mute(on) { this.muted = on; this.out.gain.setTargetAtTime(on ? 0 : .8, this.c.currentTime, .04); }
  /* one note: f may slide to f2 */
  tone({ f, f2, type = 'sine', at = 0, a = .005, d = .3, g = .1, pan = 0, wet = .2, bed, lp, fm }) {
    if (this.muted) return; if (this.k) { g *= this.k; bed = false; } const c = this.c, t = this.now + at, o = c.createOscillator(), v = c.createGain(), p = c.createStereoPanner(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + d * .9); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + a); v.gain.exponentialRampToValueAtTime(.0001, t + a + d); p.pan.value = pan; let s = o; if (lp) { const q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = lp; o.connect(q); s = q; }
    if (fm) { const w = c.createOscillator(), wg = c.createGain(); w.frequency.value = fm[0]; wg.gain.value = fm[1]; w.connect(wg).connect(o.frequency); w.start(t); w.stop(t + a + d + .05); }
    s.connect(v).connect(p); p.connect(bed ? this.lp : this.out); if (wet) { const w = c.createGain(); w.gain.value = wet; p.connect(w).connect(this.rev); } o.start(t); o.stop(t + a + d + .05);
  }
  /* one breath of noise */
  hiss({ f, f2, q = 1, type = 'bandpass', at = 0, a = .01, d = .3, g = .1, pan = 0, wet = .15 }) {
    if (this.muted) return; g *= this.k || 1; const c = this.c, t = this.now + at, s = c.createBufferSource(), b = c.createBiquadFilter(), v = c.createGain(), p = c.createStereoPanner(); s.buffer = this.nb; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + a + d); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + a); v.gain.exponentialRampToValueAtTime(.0001, t + a + d); p.pan.value = pan; s.connect(b).connect(v).connect(p).connect(this.out); if (wet) { const w = c.createGain(); w.gain.value = wet; p.connect(w).connect(this.rev); } s.start(t, Math.random()); s.stop(t + a + d + .05);
  }
  bell(n, g = .05, at = 0, wet = .9, pan = rnd(-.6, .6)) { const f = hz(n); this.tone({ f, g, at, d: 1.9, wet, pan, bed: true }); this.tone({ f: f * 2.756, g: g * .28, at, d: .7, wet, pan, bed: true }); this.tone({ f: f * 5.4, g: g * .10, at, d: .25, wet, pan, bed: true }); }
  pluck(n, g = .07, at = 0, pan = 0) { const f = hz(n); this.tone({ f, g, at, d: .55, wet: .3, pan, bed: true }); this.tone({ f: f * 4, g: g * .22, at, d: .12, wet: .2, pan, bed: true }); }
  /* change the bed; the old one fades out underneath */
  scene(name, sec = 1.4) {
    if (name === this.mood) return; this.mood = name; const c = this.c, t = this.now; for (const o of this.nodes) { o.v.gain.cancelScheduledValues(t); o.v.gain.setTargetAtTime(0, t, sec / 3); for (const s of o.s) s.stop(t + sec * 2); } this.nodes = []; const m = this.m = MOOD[name]; this.next = {}; this.i = 0; if (!m) return; this.lp.frequency.setTargetAtTime(m.open, t, name === 'under' ? .10 : .35);
    const bed = (g, make) => { const v = c.createGain(); v.gain.setValueAtTime(0, t); v.gain.setTargetAtTime(g, t + .02, sec / 2.4); v.connect(this.lp); const s = make(v); for (const o of s) o.start(t); this.nodes.push({ v, s }); };
    if (m.pad) bed(m.pg, v => { const f = c.createBiquadFilter(), l = c.createOscillator(), lg = c.createGain(), w = c.createGain(); f.type = 'lowpass'; f.frequency.value = 900; f.Q.value = .8; l.frequency.value = .11; lg.gain.value = 380; l.connect(lg).connect(f.frequency); f.connect(v); w.gain.value = .5; v.connect(w).connect(this.rev); const os = [l]; m.pad.forEach((n, i) => { for (const k of [-1, 1]) { const o = c.createOscillator(), p = c.createStereoPanner(), g = c.createGain(); g.gain.value = 1 / m.pad.length; o.type = 'sawtooth'; o.frequency.value = hz(n); o.detune.value = k * (5 + i * 1.5); p.pan.value = k * .5; o.connect(g).connect(p).connect(f); os.push(o); } }); return os; });
    if (m.hum) bed(m.hg, v => { const o = c.createOscillator(), o2 = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(); o.frequency.value = hz(m.hum); o2.frequency.value = hz(m.hum + 12) * 1.003; l.frequency.value = .17; lg.gain.value = m.hg * .35; const h = c.createGain(); h.gain.value = .35; o.connect(v); o2.connect(h).connect(v); l.connect(lg).connect(v.gain); return [o, o2, l]; });
    if (m.air) bed(m.air, v => { const s = c.createBufferSource(), f = c.createBiquadFilter(), l = c.createOscillator(), lg = c.createGain(); s.buffer = this.nb; s.loop = true; f.type = 'bandpass'; f.frequency.value = name === 'sky' ? 900 : 480; f.Q.value = .7; l.frequency.value = .23; lg.gain.value = 260; l.connect(lg).connect(f.frequency); s.connect(f).connect(v); return [s, l]; });
  }
  tick() {      // the parts that are played, a little ahead of time
    const m = this.m; if (!m || this.muted) return; const t = this.now, due = (k, gap, first = .3) => { if (this.next[k] === undefined) this.next[k] = t + first; if (t < this.next[k] - .06) return -1; if (this.next[k] < t - .4) this.next[k] = t; const at = Math.max(0, this.next[k] - t); this.next[k] += gap(); return at; }; let at;
    if (m.bells && (at = due('b', () => rnd(.5, 1.6) / m.bd * .8)) >= 0) { const n = pick(m.bells); this.bell(n, rnd(.022, .045), at, m.bw); if (Math.random() < .35) this.bell(n + pick([5, 7, 12]), .02, at + rnd(.12, .4), m.bw); }
    if (m.tune && (at = due('n', () => m.step)) >= 0) { const bar = m.tune[(this.i >> 3) % m.tune.length], n = bar[this.i & 7]; if (n && (this.i & 7 ? Math.random() < .9 : true)) this.pluck(n, m.tg * rnd(.75, 1), at, ((this.i & 3) - 1.5) * .22); if (!(this.i & 7)) this.pluck(n - 12, m.tg * .8, at); this.i++; }
    if (m.birds && (at = due('c', () => rnd(1.2, 4) / m.birds * .4)) >= 0) { const f = rnd(2600, 3900), k = 1 + Math.floor(Math.random() * 3), p = rnd(-.8, .8); for (let i = 0; i <= k; i++) this.tone({ f: f * rnd(.95, 1.05), f2: f * rnd(1.15, 1.35), at: at + i * .11, d: .07, g: .010, wet: .5, pan: p }); }
    if (m.crickets && (at = due('k', () => rnd(.5, .9))) >= 0) { const p = rnd(-.8, .8); for (let i = 0; i < 4; i++) this.tone({ f: 4300, type: 'triangle', at: at + i * .045, d: .03, g: m.crickets, wet: .3, pan: p }); }
    if (m.beat && (at = due('d', () => m.beat)) >= 0) { const s = this.i++; if (!(s & 3)) { this.tone({ f: 96, f2: 40, at, d: .30, g: .34, wet: .15 }); this.hiss({ f: 180, at, d: .07, g: .10, wet: .1 }); } if ((s & 7) === 6) this.tone({ f: 130, f2: 62, at, d: .16, g: .16, wet: .2 }); const n = m.bass[s & 7]; if (n) this.tone({ f: hz(n), type: 'triangle', at, d: .20, g: .10, lp: 700, wet: .1 }); if (s & 1) this.hiss({ f: 7000, q: .8, at, d: .035, g: .012, wet: 0 }); }
  }
  /* what just happened */
  hit(k, n = 0) {
    if (this.muted) return; const T = this; this.k = LOUD[k] || 3.2;
    ({
      plop() { T.tone({ f: 190, f2: 620, d: .11, g: .20, wet: .3 }); T.tone({ f: 420, f2: 980, at: .07, d: .07, g: .08, wet: .5 }); },
      gather() { T.tone({ f: 70, f2: 210, d: .48, g: .18, type: 'triangle', lp: 700, fm: [17, 16], wet: .3 }); T.hiss({ f: 260, f2: 1500, a: .4, d: .10, g: .07, wet: .4 }); },
      burst() { T.tone({ f: 150, f2: 44, d: .42, g: .42, wet: .3 }); T.hiss({ f: 700, f2: 5200, q: .7, a: .02, d: .62, g: .20, wet: .6 }); for (let i = 0; i < 9; i++) T.bell(74 + [0, 2, 7, 9, 12, 14, 19, 21, 24][i], .040, .05 + i * .055, 1); T.tone({ f: 300, f2: 1300, d: .20, g: .13, wet: .4 }); },
      flood() { T.hiss({ f: 260, f2: 900, q: .8, a: .35, d: .75, g: .17, wet: .5 }); for (let i = 0; i < 8; i++) { const f = rnd(260, 620); T.tone({ f, f2: f * 1.9, at: .25 + i * .13 + rnd(0, .06), d: .07, g: .06, wet: .6, pan: rnd(-.7, .7) }); } },
      open() { T.hiss({ f: 500, f2: 3600, q: .6, a: .35, d: 1.3, g: .15, wet: .4 }); for (let i = 0; i < 5; i++) T.bell([77, 81, 84, 88, 93][i], .03, i * .10, 1); },
      land() { T.tone({ f: 120, f2: 36, d: .45, g: .5, wet: .25 }); T.hiss({ f: 320, f2: 120, d: .32, g: .22, wet: .3 }); for (let i = 0; i < 11; i++) { const f = hz(57 + [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24][i]); T.tone({ f, f2: f * 1.5, at: .16 + i * .075, d: .09, g: .085, wet: .35, pan: (i % 2 ? 1 : -1) * rnd(.2, .7) }); } },
      shake() { for (let i = 0; i < 9; i++) T.tone({ f: 420 + (i % 2) * 160, f2: 300, at: i * .068, d: .05, g: .035, type: 'triangle', wet: .15, pan: i % 2 ? .4 : -.4 }); },
      look() { T.tone({ f: hz(n ? 64 : 72), d: .10, g: .045, wet: .4 }); },
      go() { T.tone({ f: hz(67), d: .12, g: .08, wet: .3 }); T.tone({ f: hz(74), at: .08, d: .18, g: .08, wet: .4 }); T.hiss({ f: 500, f2: 1700, a: .25, d: .8, g: .05, wet: .4 }); },
      step() { T.hiss({ f: n ? 420 : 340, d: .05, g: .045, wet: .1, pan: n ? .15 : -.15 }); },
      catch() { const m = 65 + [0, 4, 7, 11, 12, 16, 19, 23, 24, 28, 31][Math.min(10, n - 1)]; T.hiss({ f: 380, d: .07, g: .12, wet: .1 }); T.pluck(m, .13); T.pluck(m + 12, .04, .06); },
      miss() { T.tone({ f: 210, f2: 120, d: .14, g: .09, type: 'triangle', wet: .2 }); },
      fall() { for (let i = 0; i < Math.min(9, n + 2); i++) { T.tone({ f: 260 - i * 16, f2: 110, at: i * .085, d: .12, g: .12, type: 'triangle', wet: .2, pan: rnd(-.5, .5) }); T.hiss({ f: 300, at: .1 + i * .09, d: .06, g: .08, wet: .15 }); } T.tone({ f: 520, f2: 150, a: .02, d: .7, g: .07, wet: .4 }); },
      thump() { T.tone({ f: 78 - n * 6, f2: 27, d: .55, g: .34 + n * .09, wet: .5 }); T.hiss({ f: 160, f2: 70, d: .28, g: .16 + n * .04, wet: .5 }); T.hiss({ f: 5200, q: 6, at: .12, d: .16, g: .018, wet: .2 }); },
      crash() { T.tone({ f: 92, f2: 24, d: .95, g: .62, wet: .5 }); T.hiss({ f: 420, f2: 70, q: .5, d: .8, g: .38, wet: .5 }); },
      roar() { for (const [f, k] of [[62, .30], [93, .20], [47, .22]]) T.tone({ f: f * 1.35, f2: f * .72, type: 'sawtooth', a: .16, d: 1.35, g: k, lp: 620, fm: [23, f * .30], wet: .45 }); T.hiss({ f: 520, f2: 240, q: .7, a: .18, d: 1.25, g: .24, wet: .5 }); },
      brave() { T.hiss({ f: 1300, f2: 5200, q: 2, a: .05, d: .32, g: .10, wet: .5 }); T.tone({ f: hz(57), type: 'triangle', at: .12, d: .5, g: .13, wet: .5 }); T.tone({ f: hz(64), type: 'triangle', at: .22, d: .8, g: .13, wet: .6 }); },
      throw() { T.hiss({ f: 600, f2: 2300, q: 1.4, a: .03, d: .20, g: .13, wet: .15 }); },
      eat() { for (let i = 0; i < 3; i++) { T.hiss({ f: 760 - i * 90, q: 1.6, at: i * .15, d: .06, g: .20, wet: .12 }); T.tone({ f: 170, f2: 110, at: i * .15, d: .08, g: .13, wet: .1 }); } T.pluck([64, 67, 71, 69, 72, 76, 79][Math.min(6, n - 1)], .10, .08); },
      spit() { T.tone({ f: 340, f2: 90, d: .20, g: .20, type: 'triangle', wet: .2 }); T.hiss({ f: 900, f2: 300, d: .16, g: .12, wet: .2 }); },
      boom() { T.tone({ f: 130, f2: 42, d: .28, g: .28, wet: .3 }); T.hiss({ f: 500, f2: 160, d: .18, g: .13, wet: .3 }); },
      ouch() { T.tone({ f: 620, f2: 230, d: .22, g: .12, type: 'triangle', wet: .3 }); for (let i = 0; i < 4; i++) T.bell(86 + (i % 2) * 3, .022, .15 + i * .13, .5); },
      tummy() { T.tone({ f: 74, f2: 52, type: 'sawtooth', lp: 260, a: .08, d: .75, g: .34, fm: [9, 18], wet: .3 }); T.tone({ f: 58, f2: 92, type: 'sawtooth', lp: 240, at: .5, a: .05, d: .4, g: .24, fm: [12, 14], wet: .3 }); },
      tear() { T.tone({ f: 1150, f2: 1750, d: .07, g: .055, wet: .9 }); },
      hug() { [48, 55, 60, 64, 67, 71, 74].forEach((m, i) => T.pluck(m + 12, .07, i * .07)); T.bell(88, .03, .6, 1); T.bell(91, .03, .8, 1); },
      leave() { T.tone({ f: 200, f2: 700, d: .20, g: .13, wet: .3 }); T.hiss({ f: 1600, f2: 260, q: .7, a: .10, d: .7, g: .15, wet: .4 }); },
      back() { T.tone({ f: 520, f2: 130, d: .22, g: .24, wet: .35 }); T.tone({ f: 180, f2: 420, at: .18, d: .12, g: .12, wet: .4 }); T.bell(74, .03, .25, 1); T.bell(69, .03, .45, 1); },
    })[k]?.(); this.k = 0;
  }
}
