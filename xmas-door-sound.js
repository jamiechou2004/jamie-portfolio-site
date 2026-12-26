/* Sound for the Christmas opening (xmas-door.js loads this file itself, only when the opening shows).
   The music and every effect are made here, note by note, like an old game console: the tunes are Jingle Bells and Deck the Halls, both old
   enough to belong to everyone. The guide speaks with Jamie's own voice: assets/xmas/door/voice.mp3, all lines in one file, VOICE says where.
   Browsers only allow sound after a click or a key press; wake() is called on the first one. */
(() => {
  'use strict';
  const VOICE = { // start and length in seconds
    box: [0.00, 2.05],
    hello: [2.25, 2.91],
    tickle: [5.36, 2.27],
    snow: [7.83, 1.45],
    sorry: [9.48, 1.95],
    game: [11.63, 2.75],
    bread: [14.58, 1.58],
    miss: [16.36, 1.52],
    won: [18.08, 2.47],
    chat: [20.75, 1.00],
    enter: [21.95, 0.63],
    cold: [22.78, 2.90],
  };
  let ctx, all, tune, fx, talk, noise, voice, muted = false, playing = false, next = 0, beat = 0, timer = 0, now = null, ended = false;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
    const soft = ctx.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 5200; // takes the edge off the square waves
    const lid = ctx.createDynamicsCompressor(); lid.threshold.value = -9; lid.knee.value = 6; lid.ratio.value = 14; lid.attack.value = .002; lid.release.value = .12; lid.connect(ctx.destination); // nothing ever jumps out
    all = gain(muted ? 0 : .85, lid); soft.connect(all); tune = gain(.5, soft); fx = gain(.8, soft); talk = gain(.95, all);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  // one note: a wave that starts at once and fades; "to" bends it to another pitch
  function note(out, type, f, t, len, vol, to) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.setValueAtTime(vol * .8, t + len * .35); g.gain.exponentialRampToValueAtTime(.0008, t + len);
    o.connect(g).connect(out); o.start(t); o.stop(t + len + .02);
  }
  function hiss(out, t, len, vol, f, kind = 'bandpass', q = 1) {
    const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; b.type = kind; b.frequency.value = f; b.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + len); s.connect(b).connect(g).connect(out); s.start(t, Math.random() * .5); s.stop(t + len + .02);
  }

  /* ---------- the tune ----------
     "E5:2" is a note and how many eighths it lasts; a bar is eight of them. One bass chord for each bar. */
  const SONG = `E5:2 E5:2 E5:4|E5:2 E5:2 E5:4|E5:2 G5:2 C5:3 D5:1|E5:8|F5:2 F5:2 F5:3 F5:1|F5:2 E5:2 E5:2 E5:1 E5:1|E5:2 D5:2 D5:2 E5:2|D5:4 G5:4
E5:2 E5:2 E5:4|E5:2 E5:2 E5:4|E5:2 G5:2 C5:3 D5:1|E5:8|F5:2 F5:2 F5:3 F5:1|F5:2 E5:2 E5:2 E5:1 E5:1|G5:2 G5:2 F5:2 D5:2|C5:8
G5:3 F5:1 E5:2 D5:2|C5:2 D5:2 E5:2 C5:2|D5:1 E5:1 F5:1 D5:1 E5:3 D5:1|C5:2 B4:2 C5:4|G5:3 F5:1 E5:2 D5:2|C5:2 D5:2 E5:2 C5:2|D5:1 E5:1 F5:1 D5:1 E5:3 D5:1|C5:2 B4:2 C5:4
D5:3 E5:1 F5:2 D5:2|E5:3 F5:1 G5:2 D5:2|E5:1 F#5:1 G5:2 A5:1 B5:1 C6:2|B5:2 A5:2 G5:4|G5:3 F5:1 E5:2 D5:2|C5:2 D5:2 E5:2 C5:2|A5:1 A5:1 A5:1 A5:1 G5:3 F5:1|E5:2 D5:2 C5:4`.replace(/\n/g, '|').split('|');
  const CHORDS = 'C C C C F C D G C C C C F C G C C C G C C C G C G C C G C C F C'.split(' ');
  const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, TRIAD = { C: [48, 55, 64, 67], F: [41, 48, 65, 69], G: [43, 50, 62, 67], D: [38, 45, 62, 66] };
  const midi = n => STEP[n[0]] + (n[1] === '#' ? 1 : 0) + 12 * (+n.at(-1) + 1);
  const EIGHTH = 60 / 156 / 2;
  function bar(i, t) {
    let at = 0; for (const w of SONG[i].split(' ')) { const [n, l] = w.split(':'), f = hz(midi(n)); note(tune, 'square', f, t + at * EIGHTH, l * EIGHTH * .92, .13); note(tune, 'triangle', f * 2, t + at * EIGHTH, l * EIGHTH * .6, .07); at += +l; }
    const [low, fifth, a, b] = TRIAD[CHORDS[i]];
    for (let e = 0; e < 8; e++) { const s = t + e * EIGHTH; if (e % 2 === 0) note(tune, 'triangle', hz(e % 4 ? fifth : low), s, EIGHTH * 1.7, .3); else { note(tune, 'square', hz(a), s, EIGHTH * .5, .035); note(tune, 'square', hz(b), s, EIGHTH * .5, .035); } hiss(tune, s, .05, e % 2 ? .05 : .1, 7600, 'bandpass', 3); }
  }
  function keep() { while (playing && next < ctx.currentTime + .5) { bar(beat % SONG.length, next); next += 8 * EIGHTH; beat++; } }

  /* ---------- effects ---------- */
  const FX = {
    bells: t => { for (let i = 0; i < 16; i++) hiss(fx, t + i * .13, .07, .16 * Math.sin((i + 1) / 17 * Math.PI), i % 2 ? 8200 : 6800, 'bandpass', 4); },
    fall: t => note(fx, 'square', 900, t, .55, .06, 180),
    thud: t => { note(fx, 'triangle', 150, t, .18, .6, 45); hiss(fx, t, .16, .25, 700, 'lowpass'); },
    rattle: t => { for (let i = 0; i < 4; i++) { hiss(fx, t + i * .075, .04, .22, 1500 + 400 * (i % 2)); note(fx, 'square', 170 + 40 * (i % 2), t + i * .075, .04, .05); } },
    open: t => { [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => note(fx, 'square', hz(n), t + i * .045, .12, .12)); hiss(fx, t, .3, .15, 3000); },
    hop: t => note(fx, 'square', 300, t, .16, .1, 720),
    point: t => note(fx, 'square', 880, t, .04, .05),
    pick: t => { note(fx, 'square', 660, t, .07, .09); note(fx, 'square', 990, t + .07, .12, .09); },
    toss: t => hiss(fx, t, .2, .14, 1900),
    splat: t => { hiss(fx, t, .13, .35, 1100, 'lowpass'); note(fx, 'triangle', 240, t, .08, .2, 90); },
    catch: (t, n = 0) => { const k = [72, 74, 76, 79, 84][n % 5]; note(fx, 'square', hz(k), t, .09, .13); note(fx, 'square', hz(k + 7), t + .08, .26, .13); note(fx, 'triangle', hz(k + 12), t + .08, .3, .12); },
    munch: t => { for (let i = 0; i < 4; i++) hiss(fx, t + i * .17, .07, .3, 900 + 300 * (i % 2), 'lowpass'); },
    miss: t => { note(fx, 'square', 392, t, .14, .08, 330); note(fx, 'square', 311, t + .15, .24, .08, 233); },
    win: t => { [[67, 0], [72, .11], [76, .22], [79, .33], [76, .47], [79, .56], [84, .66]].forEach(([n, d], i) => { note(fx, 'square', hz(n), t + d, i > 5 ? .7 : .13, .13); note(fx, 'triangle', hz(n - 12), t + d, i > 5 ? .7 : .13, .2); }); },
    door: t => { note(fx, 'triangle', 110, t, .12, .3, 80); note(fx, 'square', 210, t + .12, .3, .035, 330); },
    steps: t => { for (let i = 0; i < 6; i++) hiss(fx, t + i * .13, .06, .16, 2300, 'highpass'); },
  };

  const S = window.xmasDoorSound = {
    get on() { return !!ctx && ctx.state === 'running' && !muted; },
    /* build and unlock; before the first click this only works where the browser already trusts the site */
    wake() {
      if (ended) return; try { if (!ctx) build(); } catch { return; }
      if (ctx.state === 'suspended' && !document.hidden) ctx.resume().catch(() => {});
      voice ||= fetch('/assets/xmas/door/voice.mp3?v=1').then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => ctx.decodeAudioData(b)).catch(() => null);
    },
    fx(name, n) { if (S.on) FX[name](ctx.currentTime + .01, n); },
    music() { if (playing || !ctx || ended) return; playing = true; next = ctx.currentTime + .12; beat = 0; keep(); timer = setInterval(keep, 120); },
    /* a line; "cut" lets it interrupt the one before it */
    async say(name, cut = true) {
      if (!S.on || (now && !cut)) return; const asked = ctx.currentTime, b = await voice; if (!b || !S.on || ctx.currentTime - asked > 1.2 || (now && !cut)) return;
      S.hush(); const s = ctx.createBufferSource(), g = ctx.createGain(), [from, len] = VOICE[name], t = ctx.currentTime; s.buffer = b; s.connect(g).connect(talk); s.start(t, from, len);
      const mine = now = { s, g }; tune.gain.cancelScheduledValues(t); tune.gain.setTargetAtTime(.2, t, .05); // the music steps back while he talks
      s.onended = () => { if (now === mine) { now = null; if (!ended) tune.gain.setTargetAtTime(.5, ctx.currentTime, .25); } };
    },
    hush() { if (!now) return; const { s, g } = now, t = ctx.currentTime; now = null; g.gain.setTargetAtTime(0, t, .02); s.stop(t + .12); },
    mute(v) { muted = v; if (all) all.gain.setTargetAtTime(v ? 0 : .85, ctx.currentTime, .03); },
    /* the music goes out with the picture; a line that is being said may finish */
    end(quick) { if (ended) return; ended = true; clearInterval(timer); playing = false; if (!ctx) return; const t = ctx.currentTime; tune.gain.cancelScheduledValues(t); tune.gain.setTargetAtTime(0, t, quick ? .12 : .4); if (quick) S.hush(); setTimeout(() => ctx.close().catch(() => {}), quick ? 900 : 2600); },
  };
  document.addEventListener('visibilitychange', () => { if (!ctx || ended) return; if (document.hidden) ctx.suspend(); else ctx.resume().then(() => { next = Math.max(next, ctx.currentTime + .1); }).catch(() => {}); });
})();
