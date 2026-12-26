/* About > Off the clock. A TV with channels, and the guide on the couch who feels every one of them.
   The remote, the left and right arrow keys: change the channel. The roll beside it: what is on, pick any show. The TV itself: skip to the next scene.
   Nothing loads until the block is close, nothing moves unless it is on screen, and it is silent until the visitor
   presses the sound key. The shows can be heard in English, Korean or Chinese; the subtitles follow the page.

   A channel is one entry in CHANNELS:
     scenes  [[length in seconds, draw(t, u)], ...]   what is on TV (t = seconds into the scene, u = 0..1 through it)
     lines   [[from, to, English, Chinese], ...]      subtitles, in seconds from the start of the show
     couch   [[from, move], ...]                      what the guide does, in seconds from the start of the show
     sofa    the pictures of the guide for this show, and which frames make each move
     pics    every picture the show needs
     sound   folder in assets/tv/sound/               bed.mp3 (music and street) + voice-ko/en/zh.mp3, each exactly as long as the show (18 s)
     hey     [English, Chinese]                       what the guide says when somebody changes the channel on it; spoken in sound/<sound>/hey-<voice>.mp3
     still   seconds                                  the one frame shown when the visitor prefers reduced motion
     film    name                                     a finished cartoon instead of scenes painted here: assets/tv/<film>.mp4 (and .webm), silent, as long as the
                                                      scenes add up to; it is a song, so sound/<sound>/ holds only bed.mp3 and the voices key leaves it alone */
(() => {
  const root = document.querySelector('.ab-tv');
  if (!root) return;
  const $ = s => root.querySelector(s), tv = $('.tv-set'), screen = $('.tv-screen'), ctx = screen.getContext('2d');
  const seat = $('.tv-couch'), sc = seat.getContext('2d'), hey = $('.tv-hey'), remote = $('.tv-remote'), keys = [...remote.querySelectorAll('.tv-key')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), W = 640, H = 400, DIR = 'assets/tv/';
  const zh = () => document.documentElement.dataset.language === 'zh', say = pair => pair[zh() ? 1 : 0];
  const FONT = '"SF Pro Text",Inter,"PingFang SC","Noto Sans SC",system-ui,sans-serif';
  const clamp = v => Math.max(0, Math.min(1, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); }, out = v => 1 - (1 - clamp(v)) ** 3;

  const run2 = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  /* ---------- pictures ---------- */
  const pics = {}; let near = false;
  // Decoded away from the page's own thread, so scrolling past never waits for a picture.
  function pic(name) {
    if (!(name in pics)) {
      pics[name] = null;
      fetch(`${DIR}${name}.webp`).then(r => r.ok ? r.blob() : Promise.reject(r.status)).then(b => createImageBitmap(b)).then(b => { pics[name] = b; if (!running()) paint(0); }).catch(() => {});
    }
    return pics[name];
  }
  // A finished cartoon. Muted, and it follows the clock of the TV: when a browser will not play it by itself, it is moved along instead.
  let reel = null;
  function film(name) {
    if (!(name in pics)) {
      pics[name] = null; const v = document.createElement('video'), ext = v.canPlayType('video/mp4; codecs="avc1.4d001e"') ? 'mp4' : 'webm'; v.muted = v.playsInline = v.loop = true; v.preload = 'auto';
      v.addEventListener('loadedmetadata', () => { pics[name] = v; if (!running()) paint(0); }, { once: true }); for (const e of ['seeked', 'loadeddata']) v.addEventListener(e, () => { if (!running()) paint(0); });
      fetch(`${DIR}${name}.${ext}?v=1`).then(r => r.ok ? r.blob() : Promise.reject(r.status)).then(b => { v.src = URL.createObjectURL(b); v.load(); }).catch(() => {});
    }
    return pics[name];
  }
  function project(name) {
    const v = film(name); if (!v) return; const off = Math.abs(v.currentTime - t), go = running();
    if (off > (go ? .25 : .05) && !v.seeking) v.currentTime = t; if (go) { reel = v; if (v.paused) v.play().catch(() => {}); }
    if (v.readyState < 2) return; if (BIG.width !== 1280) { BIG.width = 1280; BIG.height = 800; } bg.imageSmoothingEnabled = false; bg.drawImage(v, 0, 0, 1280, 800); ctx.imageSmoothingQuality = 'medium'; ctx.drawImage(BIG, 0, 0, W, H);
  }
  const halt = () => { if (reel) { reel.pause(); reel = null; } };
  // a layer the size of the screen, zoomed about a point
  function layer(name, { x = 0, y = 0, z = 1, ox = W / 2, oy = H / 2, alpha = 1 } = {}) {
    const p = pic(name); if (!p) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(ox + x, oy + y); ctx.scale(z, z); ctx.drawImage(p, -ox, -oy, W, H); ctx.restore();
  }

  /* ---------- channel 1: a drama, last episode ----------
     Our own two characters and our own story: the last bus on a snowy night, and nobody gets on it. */
  const flakes = Array.from({ length: 110 }, (_, i) => ({ x: i * 137 % 640, y: i * 89 % 400, d: .35 + i * 37 % 100 / 100 * .9, p: i * 1.7 }));
  function snow(t, big = 1, thick = 1) {
    ctx.fillStyle = '#fff';
    for (const f of flakes.slice(0, Math.round(flakes.length * thick))) {
      const y = (f.y + t * (22 + 34 * f.d)) % (H + 20) - 10, x = (f.x + Math.sin(t * .7 + f.p) * 12 - t * 9 * f.d + 6400) % W, r = (.7 + 1.7 * f.d) * big;
      ctx.globalAlpha = .25 + .5 * f.d; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function lamp(t, x, y, r) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, 'rgba(255,214,150,.5)'); g.addColorStop(.3, 'rgba(255,196,120,.16)'); g.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .9 + .1 * Math.sin(t * 2.3); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
  }
  const shut = t => t % 2.9 > 2.72; // a blink now and then
  function street(z, people, bus, t, thick) {
    const o = { z, ox: 330, oy: 260 }; layer('bus-bg', o); if (bus < 760 && bus > -760) layer('bus-bus', { ...o, x: bus }); layer(people, o);
    lamp(t, 330 + (499 - 330) * z, 260 + (54 - 260) * z, 150); snow(t, 1, thick);
  }
  function close(who, t, u) { layer('bus-far', { z: 1.12 + .03 * u, x: who === 'a' ? 26 - 14 * u : -26 + 14 * u }); snow(t + 9, .8, .5); layer(`bus-${who}${shut(t) ? 2 : who === 'a' ? 0 : 1}`, { z: 1 + .07 * u, oy: 230 }); snow(t * 1.3, 2.1, .16); }
  const drama = {
    name: ['TV dramas', '韩剧'],
    scenes: [
      [4.6, (t, u) => { street(1 + .05 * u, 'bus-apart', -720 * (1 - out((t - .2) / 2.6)), t, .8); credit(t); }],
      [3.2, (t, u) => close('b', t, u)],
      [2.8, (t, u) => close('a', t, u)],
      [7.4, (t, u) => { street(1.02 + .13 * ease(u), 'bus-together', 760 * ease((t - .1) / 2.4) ** 1.3, t, 1); fade(clamp((t - 6.7) / .7)); }]
    ],
    lines: [[1.5, 4.3, 'That’s the last bus.', '末班车来了。'], [5, 7.6, 'So you’re really going.', '你真的要走了。'], [8.2, 10.4, 'I was.', '本来是要走的。'], [12.4, 16.6, 'I’d rather miss the bus than miss you.', '错过车，也不想错过你。']],
    couch: [[0, 'watch'], [2.2, 'bite'], [3.9, 'watch'], [12.7, 'break'], [12.95, 'sob'], [16.9, 'wipe']],
    sofa: { base: 'couch', sheet: 'guide-drama', calm: 30, startled: 59, moves: { // frames, frames per second, loop?
      watch: [[...run2(0, 11), ...run2(0, 11), ...run2(0, 5), 12, ...run2(6, 11)], 7, true], bite: [run2(13, 24), 8, false], break: [[25, 26], 9, false], sob: [run2(27, 42), 13, true], wipe: [run2(43, 54), 9, false], jump: [run2(55, 59), 14, false]
    } },
    pics: ['bus-bg', 'bus-far', 'bus-bus', 'bus-apart', 'bus-together', 'bus-a0', 'bus-a2', 'bus-b1', 'bus-b2'], sound: 'drama', still: 14.6
  };
  function credit(t) { const a = clamp(t * 3) * clamp((3.2 - t) * 2); if (a > 0) { ctx.save(); ctx.globalAlpha = a; type(say(['The last episode', '大结局']), 26, 42, 17, 'left'); ctx.restore(); } }
  function fade(k) { if (k > 0 && !calm.matches) { ctx.fillStyle = `rgba(8,11,20,${k})`; ctx.fillRect(0, 0, W, H); } }

  /* ---------- channel 2: a pixel cartoon, Christmas Eve ----------
     Painted at 256 x 160 and blown up. The guide bakes a loaf for Santa, and does not manage to leave it alone. */
  const LOW = document.createElement('canvas'), BIG = document.createElement('canvas'), lo = LOW.getContext('2d'), bg = BIG.getContext('2d'); LOW.width = 256; LOW.height = 160;
  const POSES = ['walk1', 'walk2', 'stand', 'left', 'right', 'blink', 'eat1', 'eat2', 'shock', 'joy1', 'joy2', 'hold'];
  const BITS = { loaf0: [0, 48, 37, 13], loaf1: [38, 48, 37, 13], loaf2: [76, 48, 37, 13], crumbs: [114, 48, 25, 6], plate: [140, 48, 44, 11], box: [185, 48, 36, 37], boxopen: [222, 48, 36, 37], lid: [259, 48, 35, 11], sleigh: [295, 48, 25, 10], big: [321, 48, 19, 60], star: [341, 48, 13, 13] };
  const BULBS = [[42, 34], [50, 39], [36, 46], [47, 52], [58, 54], [30, 58], [41, 64], [54, 68], [66, 72], [25, 74], [36, 79], [48, 82], [62, 85], [18, 90], [31, 94], [44, 97], [57, 99], [71, 96], [14, 105], [26, 109], [40, 111], [54, 112], [68, 110], [79, 108]], GLASS = ['#ff6b57', '#ffd45e', '#7fd0ff', '#fff0cf'];
  const chance = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  const dot = (c, x, y, w = 1, h = 1) => { lo.fillStyle = c; lo.fillRect(Math.round(x), Math.round(y), w, h); };
  function bit(name, x, y) { const p = pic('xmas-sprites'), [a, b, w, h] = BITS[name]; lo.drawImage(p, a, b, w, h, Math.round(x), Math.round(y), w, h); }
  function guide(pose, x, y) { lo.fillStyle = 'rgba(20,6,8,.45)'; lo.fillRect(Math.round(x) - 10, y - 1, 21, 2); lo.fillRect(Math.round(x) - 7, y + 1, 15, 1); lo.drawImage(pic('xmas-sprites'), POSES.indexOf(pose) * 40, 0, 40, 48, Math.round(x) - 20, Math.round(y) - 46, 40, 48); }
  // The room and everything in it that never stops: fire, candles, tree lights, snow behind the glass.
  function room(t, sleigh = -1) {
    const n = Math.floor(t * 9); lo.drawImage(pic('xmas-room'), 0, 0); bit('star', 39, 9);
    lo.save(); lo.beginPath(); for (const [x, y] of [[204, 30], [225, 30], [204, 56], [225, 56]]) lo.rect(x, y, 18, y < 50 ? 23 : 24); lo.clip();
    if (sleigh > 0) bit('sleigh', 246 - 72 * sleigh, 44 - 12 * Math.sin(sleigh * 2.6));
    for (let i = 0; i < 22; i++) dot(i % 3 ? '#dfe8ff' : '#8fa6d8', 204 + (chance(i) * 39 + Math.sin(t + i) * 2 + 39) % 39, 30 + (chance(i, 1) * 50 + t * (6 + 7 * chance(i, 2))) % 50); lo.restore();
    BULBS.forEach(([x, y], i) => { const on = Math.sin(t * 1.7 + i * 2.1) > -.35, c = GLASS[i % 4]; dot(on ? c : '#7a4630', x, y, 2, 2); if (on) dot('#fffaf0', x, y); });
    for (let x = 119; x < 154; x++) { // each column of the fire burns to its own height
      const mid = 1 - Math.abs(x - 136) / 19, h = Math.max(1, mid * 20 + 9 * (chance(x >> 1, n) - .4) + 4 * Math.sin(x * .6 + t * 5)); dot('#c8402a', x, 107 - h, 1, h); if (h > 6) dot('#f0813a', x, 107 - h * .72, 1, h * .72); if (h > 11) dot('#ffd06a', x, 107 - h * .42, 1, h * .42);
    }
    for (let i = 0; i < 5; i++) { const k = (t * .6 + chance(i)) % 1; dot('#ffb45a', 124 + chance(i, Math.floor(t * .6 + chance(i))) * 26, 92 - k * 17); }
    dot('#5a2f22', 124, 105, 25, 3); dot('#8a5134', 124, 105, 25, 1); for (const x of [99, 172]) { dot('#ffb45a', x, 41 + n % 2, 2, 4 - n % 2); dot('#fff3c0', x, 43, 2, 2); }
  }
  // onto the TV: hard square pixels first, then down to the size of the set. at = [x, y, how many times closer]
  function show2(t, at = [0, 0, 1], fire = true) {
    if (!BIG.width || BIG.width !== 1280) { BIG.width = 1280; BIG.height = 800; } bg.imageSmoothingEnabled = false; bg.drawImage(LOW, at[0], at[1], 256 / at[2], 160 / at[2], 0, 0, 1280, 800);
    ctx.imageSmoothingQuality = 'medium'; ctx.drawImage(BIG, 0, 0, W, H); if (!fire) return; const s = 2.5 * at[2]; lamp(t * 2.2, (136 - at[0]) * s, (98 - at[1]) * s, 150 * at[2]); if (at[2] === 1) lamp(t, 45 * s, 16 * s, 46);
  }
  const PX = 'xmas-sprites', step = (t, f, a) => a[Math.floor(t * f) % a.length], look = t => t < .5 ? 'hold' : t < 1.2 ? 'left' : t < 1.9 ? 'right' : t < 2.1 ? 'blink' : 'hold';
  const xmas = {
    name: ['Christmas Eve', '圣诞夜'],
    scenes: [
      [4.6, t => { room(t); const k = Math.min(1, t / 1.5), x = 240 - 72 * k; if (k === 1) { bit('plate', 106, 131); bit('loaf0', 109, 124); } guide(k < 1 ? step(t, 7, ['walk1', 'walk2']) : t > 3.9 && t < 4.05 ? 'blink' : 'hold', x, 146); if (k < 1) { bit('plate', x - 52, 125); bit('loaf0', x - 49, 118); } show2(t); }],
      [5, t => { // up close: one bite, and another, and another
        room(t + 4.6); const n = t < 3 ? 0 : t < 3.7 ? 1 : t < 4.35 ? 2 : 3, held = t > 2.6 && n < 3; bit('plate', 106, 131); if (!held) n < 3 ? bit('loaf0', 109, 124) : bit('crumbs', 115, 130);
        guide(t < 2.6 ? look(t) : t < 3 ? 'eat1' : step(t, 6, ['eat2', 'blink']), 168, 146); if (held) bit(`loaf${n}`, [128, 137, 147][n], 122 + (t > 3 ? Math.floor(t * 6) % 2 : 0)); show2(t, [88, 72, 1.9]);
      }],
      [3, t => { room(t + 9.6, t / 2.2); bit('plate', 106, 131); bit('crumbs', 115, 130); guide(t < .5 ? 'blink' : t < 1.1 ? 'right' : 'shock', 168 + (t > 1.1 && t < 1.6 ? Math.floor(t * 20) % 2 : 0), 146); show2(t); }],
      [5.4, (t, u) => { // something comes down the chimney
        room(t + 12.6); const fall = t < .75 ? (t / .75) ** 2 : 1, hop = t > .75 && t < 1.05 ? Math.sin((t - .75) / .3 * Math.PI) * 5 : 0, y = -40 + 144 * fall - hop, open = clamp((t - 1.65) / .5);
        if (t < .75) { bit('plate', 106, 131); bit('crumbs', 115, 130); bit('box', 110, y); } else if (!open) { bit('box', 110 + (t > 1.35 ? Math.floor(t * 18) % 2 : 0), y); }
        else { lo.save(); lo.beginPath(); lo.rect(0, 0, 256, 118); lo.clip(); bit('big', 118, 104 - 43 * out(open * 1.1) + (open === 1 ? Math.round(Math.sin(t * 5)) : 0)); lo.restore(); bit('boxopen', 110, 104); if (open < 1) bit('lid', 104 - 60 * open, 98 - 90 * open + 120 * open * open);
          for (let i = 0; i < 14; i++) { const k = (t - 1.65) * (.7 + chance(i)) % 1.5, a = chance(i, 3) * 6.3; if (k < 1) dot(GLASS[i % 4], 128 + Math.cos(a) * 46 * k, 84 + Math.sin(a) * 40 * k + 14 * k * k, 2 - Math.round(k), 2 - Math.round(k)); } }
        guide(t < .8 ? 'shock' : t < 1.7 ? 'left' : step(t, 4, ['joy1', 'joy2']), 180, 146); show2(t); fade(clamp((t - 4.8) / .6));
      }]
    ],
    lines: [[1.7, 4.4, 'Santa, I baked you some bread!', '圣诞老人，我给你烤了面包！'], [5, 7.5, 'Just one bite… he won’t notice.', '就一口…他不会发现的。'], [10.9, 12.5, 'Uh… oh.', '呃…糟了。'], [14.7, 17.4, 'Whoa! A bigger one!', '哇！更大的一根！']],
    couch: [[0, 'watch'], [5, 'lean'], [7.7, 'watch'], [9.9, 'lean'], [14.3, 'cheer']],
    sofa: { base: 'couch-xmas', sheet: 'guide-xmas', calm: 17, startled: 29, moves: { watch: [[...run2(0, 11), ...run2(0, 5), 12, ...run2(6, 11)], 9, true], lean: [run2(13, 16), 9, false], cheer: [run2(17, 24), 11, true], jump: [run2(25, 29), 14, false] } },
    pics: ['xmas-room', PX], ink: '#ffe9b0', sound: 'xmas', hey: ['Wait! Did Santa notice?', '等等！圣诞老人发现了吗？'], still: 15.9
  };

  /* ---------- the other pixel shows ----------
     One sheet for the whole cast: 56 x 60 a pose, feet at (28, 57); under them the things in BOX. Painted by src/pixel/art2.py. */
  const CAST = 'swing swing2 worry drop hang hang2 a0 a1 a2 a3 b0 b1 b2 b3 c0 c1 c2 c3 d0 d1 d2 d3 small p-talk p-wait p-blink p-lean p-joy q-wait q-blink q-panic q-away q-shy q-say q-joy'.split(' ');
  const BOX = { 't-angry': [0, 180, 118, 92], 't-full': [119, 180, 118, 92], 't-happy': [238, 180, 118, 92], slice: [357, 180, 62, 58], toast: [420, 180, 62, 58], 'toast-s': [483, 180, 20, 19], 'cat-sleepy': [504, 180, 60, 75], 'cat-wide': [565, 180, 60, 75], 'cat-love': [0, 273, 60, 75], loaf: [61, 273, 37, 13], table: [99, 273, 80, 42], candle: [180, 273, 8, 15], 'b-ask': [189, 273, 48, 36], 'b-bread': [238, 273, 48, 36], 'b-bread2': [287, 273, 48, 36], 'b-heart': [336, 273, 48, 36], 'b-dots': [385, 273, 48, 36], heart: [434, 273, 17, 16], 'heart-s': [452, 273, 9, 8] };
  function thing(name, x, y) { const [a, b, w, h] = BOX[name]; lo.drawImage(pic('px-cast'), a, b, w, h, Math.round(x), Math.round(y), w, h); }
  // somebody, by the feet; over = hanging upside down, by the feet as well
  function who(name, x, y, over) {
    const i = CAST.indexOf(name), sx = i % 12 * 56, sy = Math.floor(i / 12) * 60; x = Math.round(x) - 28; y = Math.round(y);
    if (over) { lo.save(); lo.translate(0, y * 2); lo.scale(1, -1); } lo.drawImage(pic('px-cast'), sx, sy, 56, 60, x, y - 57, 56, 60); if (over) lo.restore();
  }
  const back = (name, n, x = 0, y = 0) => lo.drawImage(pic(name), n * 256, 0, 256, 160, Math.round(x), Math.round(y), 256, 160);
  const strip = (name, n, x) => { x = -(((x % 256) + 256) % 256); back(name, n, x); back(name, n, x + 256); };
  const shake = (t, n = 2) => Math.round((chance(Math.floor(t * 24)) - .5) * 2 * n);
  function dough(x0, y0, x1, y1, thick) { // a rope of bread dough: it sags a little and gets thinner as it stretches
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (const [c, d] of [['#a8793f', thick + 1], ['#fff0cf', thick - 1]]) for (let i = 0; i <= n; i++) { const k = i / n, bend = Math.sin(k * Math.PI) * 3; dot(c, x0 + (x1 - x0) * k + bend - d / 2, y0 + (y1 - y0) * k - d / 2, d, d); }
  }
  const spring = v => v <= 0 ? 0 : 1 - Math.exp(-4.2 * v) * Math.cos(9 * v);

  /* ---------- channel 3: how do you say it ----------
     Two of ours on a roof, one word nobody dares to translate. */
  const WIRES = [[-6, 132], [124, 262]];
  function cafe(t, still) {
    back('px-love', 0);
    WIRES.forEach(([a, b], w) => { for (let i = 1; i < 9; i++) { const k = i / 9, x = a + (b - a) * k, y = 9 + 61.2 * k * (1 - k), on = Math.sin(t * 1.3 + i * 2.3 + w) > -.75; if (on) { lo.globalAlpha = .22; dot('#ffb45a', x - 3, y - 1, 7, 7); lo.globalAlpha = 1; } dot(on ? '#ffd27a' : '#9a6a4a', x - 1, y + 1, 3, 3); if (on) dot('#fffaf0', x, y + 2); } });
    for (let i = 0; i < 9; i++) if (Math.sin(t * 2 + i * 1.9) > .6) dot('#ffffff', 90 + chance(i) * 150, 22 + chance(i, 2) * 50);
    lo.fillStyle = 'rgba(40,14,30,.35)'; lo.fillRect(60, 123, 36, 3); lo.fillRect(162, 123, 36, 3);
  }
  function supper(t) { thing('table', 88, 95); thing('loaf', 104, 90); thing('candle', 146, 87); const n = Math.floor(t * 8); dot('#ffb45a', 149, 88 + n % 2, 2, 4 - n % 2); dot('#fff3c0', 149, 90, 2, 2); }
  const pop3 = (name, x, y, t) => { if (t > 0) thing(name, x, y + (t < .12 ? 4 : t < .2 ? -1 : 0)); };
  const love = {
    name: ['How do you say it', '这句怎么翻'],
    scenes: [
      [4.6, t => { cafe(t); who(t > .9 && t < 3.4 && Math.floor(t * 6) % 2 ? 'p-talk' : t > 4 && t < 4.15 ? 'p-blink' : 'p-wait', 78, 125); who(t > 2.2 && t < 2.35 ? 'q-blink' : t > 3.5 ? 'q-panic' : 'q-wait', 178, 125); supper(t); pop3('b-ask', 76, 34, t - .8); show2(t, undefined, false); lamp(t, 375, 215, 150); }],
      [4.2, t => { cafe(t + 4.6); who('p-wait', 78, 125); who(t < 1.4 ? 'q-panic' : t < 3.9 && Math.floor(t * 6) % 2 ? 'q-away' : 'q-shy', 178 + (t < .5 ? shake(t, 1) : 0), 125); supper(t); pop3(t < 1.4 ? 'b-dots' : 'b-bread', 126, 54, t < 1.4 ? t - .3 : t - 1.4); show2(t, [114, 51, 1.9], false); lamp(t, 170, 185, 220); }],
      [4, t => { cafe(t + 8.8); who('q-shy', 178, 125); who(t < .7 ? 'p-wait' : t < 3.4 && Math.floor(t * 6) % 2 ? 'p-lean' : 'p-wait', 78 + 3 * ease((t - .5) / .5), 125); supper(t); pop3('b-bread2', 88, 54, t - .9); show2(t, [30, 51, 1.9], false); lamp(t, 560, 185, 220); }],
      [5.2, t => {
        cafe(t + 12.8); const yes = t > 3; who(yes ? 'p-joy' : t > 1.6 && t < 1.75 ? 'p-blink' : 'p-wait', 81, 125 - (yes ? Math.floor(t * 4) % 2 : 0)); who(yes ? 'q-joy' : t > 1.1 && t < 2.8 && Math.floor(t * 6) % 2 ? 'q-say' : 'q-shy', 178, 125 - (yes ? Math.floor(t * 4 + 1) % 2 : 0)); supper(t); pop3('b-heart', 130, 34, t - 1);
        if (yes) for (let i = 0; i < 9; i++) { const k = ((t - 3) * .55 - i * .09); if (k > 0 && k < 1) thing(i % 3 ? 'heart-s' : 'heart', 84 + i * 37 % 92 + Math.sin(t * 3 + i) * 3, 88 - 74 * k); }
        show2(t, undefined, false); lamp(t, 375, 215, 170); fade(clamp((t - 4.6) / .6));
      }]
    ],
    lines: [[.9, 3.7, 'How do you say “I like you” here?', '“我喜欢你”，用你们的话怎么说？'], [6, 8.5, 'Um… “The bread is nice.”', '呃…“这面包真好吃。”'], [9.7, 12.3, 'Then… the bread is nice.', '那…这面包真好吃。'], [13.9, 15.9, '…I like you too.', '…我也喜欢你。']],
    couch: [[0, 'watch'], [5, 'lean'], [9.6, 'swoon'], [12.6, 'lean'], [14.2, 'swoon']], pics: ['px-love', 'px-cast'], ink: '#ffe9c4', sound: 'love', hey: ['No, no, no! Say it back!', '别别别！还没回答呢！'], still: 14.6
  };

  /* ---------- channel 4: the bread courier ----------
     Swings over the city on a rope of dough. Dough stretches. */
  function town(cam) { back('px-city', 0); strip('px-city', 1, cam * .3); strip('px-city', 2, cam); }
  const courier = {
    name: ['The Bread Courier', '面包快递侠'],
    scenes: [
      [4.6, t => { const a = Math.sin(t * 2.3 - 1.2), x = 128 + 62 * a, y = 112 - 26 * a * a + 8 * Math.cos(t * 2.3 - 1.2), cam = t * 95 + 30 * a; town(cam); const go = Math.cos(t * 2.3 - 1.2) > 0; dough(128 + 14 * a, -6, x + 18, y - 48, 4); who(go ? 'swing' : 'swing2', x, y); if (go) for (let i = 0; i < 6; i++) dot('#aab8ee', (chance(i) * 256 - t * 420 % 256 + 512) % 256, 20 + chance(i, 4) * 110, 14, 1); show2(t, undefined, false); }],
      [3.6, t => { const k = ease((t - .3) / 3), a = Math.sin(t * 3.4) * (1 - k), x = 128 + 26 * a, y = 112 + 128 * k ** 1.6 + (t > .4 ? Math.sin(t * 11) * 3 * (1 - k) : 0); town(437 + 60 * out(t / 1.4)); dough(128, -6, x + 18, y - 48, Math.max(2, 4 - 2 * k)); who('worry', x, y); show2(t, undefined, false); }],
      [2.8, t => { const v = t < 2.1 ? t * 260 : 546 + 90 * out((t - 2.1) / .7), y = 104 + Math.sin(t * 7) * 5; const o = -(v % 160); back('px-city', 3, 0, o); back('px-city', 3, 0, o + 160); dough(128 + Math.sin(t * 5) * 6, -6, 146, y - 46, 2); who('drop', 126 + shake(t, 1), y); if (t < 2.1) for (let i = 0; i < 9; i++) dot('#c9b8e8', 70 + chance(i) * 116, (chance(i, 2) * 200 - t * 520 % 200 + 400) % 200 - 20, 1, 22); show2(t, undefined, false); }],
      [7, t => {
        back('px-city', 4); lo.save(); lo.beginPath(); lo.rect(78, 52, 101, 69); lo.clip(); const mood = t < 1 ? 'sleepy' : t < 3.7 ? 'wide' : 'love'; thing('cat-' + mood, 88, 54 + (t < 1 ? Math.round(Math.sin(t * 3)) : t < 1.15 ? -4 : 0)); if (t > 3.5) thing('loaf', 99, 105); lo.restore();
        const drop = spring((t - .5) / 1.1), sink = Math.max(0, t - 4.7) ** 2 * 26, y = -56 + 92 * drop + sink; dough(160 + Math.sin(t * 2), -6, 160, y + 1, sink > 30 ? 2 : 3); who(t < 3.5 ? 'hang' : 'hang2', 160, y, true);
        if (t > 3.8) for (let i = 0; i < 6; i++) { const k = (t - 3.8) * .5 - i * .13; if (k > 0 && k < 1) thing('heart-s', 96 + i * 23 % 48 + Math.sin(t * 3 + i) * 3, 66 - 62 * k); }
        show2(t, undefined, false); fade(clamp((t - 6.4) / .6));
      }]
    ],
    lines: [[1, 3, 'Someone ordered bread?', '谁点的面包？'], [5.1, 7.4, 'Uh-oh. Too stretchy!', '糟了，拉得太长了！'], [12.5, 15.2, 'Your baguette. Still warm.', '您的法棍，还热着呢。'], [16, 17.4, 'Good night!', '晚安！']],
    couch: [[0, 'watch'], [4.8, 'lean'], [8.2, 'hide'], [12.2, 'lean'], [14.7, 'cheer']], pics: ['px-city', 'px-cast'], ink: '#fff3d6', sound: 'courier', hey: ['The cat! What about the cat?', '猫呢？猫怎么样了？'], still: 14
  };

  /* ---------- channel 5: four heroes, one very large toaster ---------- */
  const SPOT = [44, 98, 158, 212], TEAM = 'abcd';
  const puff = (x, y, k) => { if (k > 0 && k < 1) for (let i = 0; i < 6; i++) dot('#f0c9a8', x + (i - 2.5) * 9 * k * 1.6, y - 3 - 7 * Math.sin(k * 3) * chance(i), 3 - Math.round(2 * k), 3 - Math.round(2 * k)); };
  const steam = (x, y, t) => { for (let i = 0; i < 8; i++) { const k = (t * .8 + i / 8) % 1; lo.globalAlpha = .55 * (1 - k); dot('#ffe9dc', x + (i % 4) * 17 + Math.sin(t * 3 + i) * 4, y - 34 * k, 4 + 5 * k, 4 + 5 * k); } lo.globalAlpha = 1; };
  const heroes = {
    name: ['The Breakfast Team', '早餐小队'],
    scenes: [
      [4.6, t => { const k = ease((t - .3) / 2.6), y = 150 - 108 * k, s = t > .3 && t < 3 ? shake(t, 1) : 0; back('px-team', 0); steam(136, y + 8, t); thing('t-angry', 104 + s, y); back('px-team', 1, s, 5); back('px-team', 2, 0, 16); who('small', 44, 134 + (t > .5 && t < 3 ? Math.floor(t * 12) % 2 : 0)); show2(t, undefined, false); if (k > .5) lamp(t * 3, 470, (y + 12) * 2.5, 190); }],
      [4.4, t => { const at = [.3, .8, 1.3, 1.8], hit = at.some(a => t > a + .22 && t < a + .38); back('px-team', 0, 0, hit ? 2 : 0); back('px-team', 2, 0, hit ? 2 : 0); at.forEach((a, i) => { const k = (t - a) / .22, c = TEAM[i]; if (k <= 0) return; who(k < 1 ? c + '0' : t > 2.5 ? c + '2' : c + '1', SPOT[i], k < 1 ? 130 - 170 * (1 - k) : 130 - (t > 2.5 ? Math.max(0, Math.sin((t - 2.5) * 9) * 5 * (t < 2.85)) : 0)); puff(SPOT[i], 130, (t - a - .22) / .5); }); show2(t, undefined, false); }],
      [4, t => {
        const full = t > 2.5, s = full ? shake(t, 1) : 0; back('px-team', 0); steam(150, 46, t); const fly = ease(t / 1.7), drop = clamp((t - 2) / .45) ** 2, x = -40 + 188 * fly, y = 92 - 98 * fly + 12 * Math.sin(t * 6) * (1 - fly), low = y + 62 * drop;
        if (t < 2.5) { lo.save(); lo.beginPath(); lo.rect(0, 0, 256, 52); if (t < 1.6) lo.rect(0, 0, 256, 160); lo.clip(); thing('slice', x, low); lo.restore(); }
        thing(full ? 't-full' : 't-angry', 118 + s, 44); back('px-team', 1, 0, 22);
        if (t < 2.4) TEAM.split('').forEach((c, i) => who(c + '2', x + [-12, 4, 52, 74][i], y + [52, 82, 84, 48][i] + Math.sin(t * 8 + i) * 2 - 30 * drop * (i % 2 ? 1 : .6)));
        if (full) { for (let i = 0; i < 3; i++) if (t > 2.7 + i * .35) dot('#fff3cf', 166 + i * 9, 30, 4, 4); } show2(t, undefined, false); if (!full) lamp(t * 3, 440, 135, 150); else lamp(t * 5, 440, 140, 220);
      }],
      [5, t => {
        const up = spring((t - .25) / .7), jump = t > .25 && t < .6 ? shake(t, 2) : 0; back('px-team', 0); lo.save(); lo.beginPath(); lo.rect(0, 0, 256, 46); lo.clip(); if (t > .25) thing('toast', 97, 46 - 36 * up); lo.restore(); thing(t > .25 ? 't-happy' : 't-full', 69 + jump, 36 + (t > .25 ? Math.round(Math.sin(t * 5)) : shake(t, 1))); back('px-team', 2, 0, 16);
        TEAM.split('').forEach((c, i) => who(t < .25 ? c + '1' : c + '3', [22, 60, 198, 236][i], 139 - (t > .25 ? Math.abs(Math.sin(t * 6 + i * .8)) * 6 : 0)));
        if (t > .25) for (let i = 0; i < 26; i++) { const k = (t - .25) * (.45 + .4 * chance(i)), a = chance(i, 3) * 6.3; if (k < 1.1) i % 6 ? dot(GLASS[i % 4], 128 + Math.cos(a) * 130 * k, 34 + Math.sin(a) * 50 * k + 70 * k * k, 2, 2) : thing('toast-s', 118 + Math.cos(a) * 120 * k, 20 + Math.sin(a) * 40 * k + 80 * k * k); }
        show2(t, undefined, false); fade(clamp((t - 4.4) / .6));
      }]
    ],
    lines: [[1.5, 4.1, 'Is that… a giant toaster?', '那是…一台巨大的烤面包机？'], [6.6, 8.8, 'Team! Breakfast positions!', '队员们！早餐阵型！'], [10.6, 11.6, 'Now!', '就是现在！'], [14.4, 16.8, 'Breakfast is saved.', '早餐得救了。']],
    couch: [[0, 'watch'], [1.4, 'hide'], [6, 'lean'], [9.2, 'hide'], [13.3, 'cheer']], pics: ['px-team', 'px-cast'], ink: '#fff0d2', sound: 'heroes', hey: ['Okay. Who has the remote?', '好吧，遥控器在谁手里？'], still: 14.9
  };
  // The three of them share one evening on the couch: popcorn, and a pillow to hide behind.
  love.sofa = courier.sofa = heroes.sofa = { base: 'couch-pop', sheet: 'guide-pop', calm: 0, startled: 29, moves: {
    watch: [[...run2(0, 11), ...run2(0, 5), 12, ...run2(6, 11)], 8, true], lean: [run2(13, 16), 9, false], cheer: [run2(17, 24), 11, true], jump: [run2(25, 29), 14, false],
    hide: [[30, 31, 32, 33, 35, 33, 35, 33, 35, 33, 34, 34, 34, 34, 35, 33, 35, 33, 35, 33, 34, 34, 34, 34, 33], 7, false], swoon: [run2(36, 43), 9, true]
  } };

  /* ---------- channels 6 and 7: two Christmas songs ----------
     Finished pixel cartoons (singing-guide/pixel/ paints them); skipping moves to the next verse. */
  const song = (film, cuts, rest) => ({ film, scenes: cuts.map(len => [len, () => project(film)]), pics: [], sofa: xmas.sofa, ink: '#fff3d6', ...rest });
  const hire = song('song-hire', [3.58, 1.92, 1.92, 1.9, 1.96, 3.66, 4.48, 7.08], {
    name: ['Hire Me', '录用我吧'], sound: 'hire', still: 16.8,
    lines: [[1.7, 3.58, 'Dear recruiter, look under your tree', '亲爱的招聘官，看看你的圣诞树下'], [3.6, 5.02, 'There’s something small and round,', '有个又小又圆的东西'], [5.02, 5.5, 'it’s me!', '是我！'], [5.52, 6.57, 'I push my pixels,', '我搬像素'], [6.58, 7.42, 'I bake my bread', '我烤面包'], [7.44, 9.32, 'I dream of buttons in my bed', '做梦都在想按钮'], [9.36, 10.26, 'I’m cheap to feed,', '我很好养活'], [10.28, 11.25, 'I’m fun to keep', '留着还好玩'], [11.35, 13.6, 'I only crash when I’m asleep', '只有睡着了才会死机'], [14.96, 16.15, 'So hire me!', '所以，录用我吧！'], [16.17, 17.15, 'Hire me!', '录用我！'], [17.17, 19.42, 'Hire meeeee!', '录——用——我——！'], [22.55, 24.3, '…still open to work.', '……还在找工作。']],
    couch: [[0, 'watch'], [5, 'cheer'], [7.4, 'watch'], [13.1, 'lean'], [15, 'cheer'], [18.2, 'lean'], [24.6, 'watch']]
  });
  const hole = song('song-hole', [2.1, 4.2, 3.07, 3.01, 2.1, 2.04, 5.88], {
    name: ['Santa Is Stuck', '得个窿'], sound: 'hole', still: 8.1,
    lines: [[0, 2.05, 'One! Two! Three!', '一！二！三！'], [2.12, 4.22, 'Santa climbed up the chimney', '圣诞老人爬烟囱'], [4.24, 6.28, 'His belly got stuck halfway', '个肚太大塞喺中'], [6.3, 8.5, 'So the two of us pulled his legs', '我哋两个拉佢脚'], [8.52, 10.12, 'And ripped a hole in his pants!', '拉到条裤穿咗窿'], [10.16, 12.36, 'Ding ding dong! Ding ding dong!', '叮叮当！叮叮当！'], [12.38, 13.4, 'No presents…', '礼物冇！'], [13.4, 14.46, '…just a hole!', '得个窿！'], [14.48, 16.5, 'Ding ding dong! Ding ding dong!', '叮叮当！叮叮当！'], [16.52, 17.64, 'Merry Christmas,', '圣诞快乐！'], [17.64, 18.6, 'here’s a hole!', '得个窿！'], [19, 21.6, 'Merry Christmas! Ho, ho, ho!', '圣诞快乐！呵呵呵！']],
    couch: [[0, 'watch'], [4.3, 'lean'], [9.4, 'cheer'], [12.4, 'lean'], [14.5, 'cheer'], [18.7, 'watch']]
  });

  const CHANNELS = [drama, xmas, love, courier, heroes, hire, hole]; // the next ones go here

  /* ---------- the couch ----------
     sofa.base is the whole couch; every move is a run of frames on one sheet, dropped onto the same spot. */
  const COUCH = { w: 1075, h: 753, x: 405, y: -22, fw: 439, fh: 519, cols: 8 };
  const SMALL = matchMedia('(max-width: 820px)').matches ? '-s' : '';
  let move = 'watch', since = 0, shown = -1, sat = null;
  function act(name) { if (move !== name) { move = name; since = 0; } }
  function couch(dt) {
    const s = CHANNELS[ch].sofa; if (sat !== s) { sat = s; shown = -1; }
    since += dt; const [frames, fps, loop] = s.moves[move], i = Math.floor(since * fps), n = calm.matches ? (move === 'jump' ? s.startled : s.calm) : loop ? frames[i % frames.length] : frames[Math.min(i, frames.length - 1)];
    const base = pic(s.base), sheet = pic(s.sheet + SMALL); if (!base || !sheet) return;
    const w = Math.round(Math.min(COUCH.w, seat.clientWidth * Math.min(2, devicePixelRatio || 1) * zoom())); if (!w) return;
    if (seat.width !== w) { seat.width = w; seat.height = Math.round(w * COUCH.h / COUCH.w); shown = -1; }
    if (shown === n) return; const first = shown < 0; shown = n; const k = w / COUCH.w, { x, y, fw, fh, cols } = COUCH;
    sc.setTransform(k, 0, 0, k, 0, 0); if (first) { sc.clearRect(0, 0, COUCH.w, COUCH.h); sc.drawImage(base, 0, COUCH.h - base.height); }
    // whole device pixels, so the edges of the patch never show
    const X = Math.round(x * k), Y = Math.round(y * k), R = Math.round((x + fw) * k), B = Math.round((y + fh) * k);
    sc.setTransform(1, 0, 0, 1, 0, 0); sc.clearRect(X, Y, R - X, B - Y); const u = sheet.width / cols, v = u * fh / fw; sc.drawImage(sheet, n % cols * u, Math.floor(n / cols) * Math.round(v), u, Math.round(v), X, Y, R - X, B - Y);
  }

  /* ---------- the set ---------- */
  const AWAY = 1.2; // seconds of snow between two channels
  const needs = c => [...c.pics, c.sofa.base, c.sofa.sheet + SMALL], ready = c => [...needs(c).map(pic), !c.film || film(c.film)].every(Boolean), fetchAll = c => { needs(c).forEach(pic); if (c.film) film(c.film); };
  let ch = 0, next = 0, t = 0, zap = 0;
  const total = c => c.scenes.reduce((a, s) => a + s[0], 0);
  function type(s, x, y, px, align = 'center', ink = '#fff') {
    ctx.save(); ctx.font = `600 ${px}px ${FONT}`; ctx.textAlign = align; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 8 * screen.width / W; ctx.fillStyle = ink; ctx.fillText(s, x, y); ctx.restore();
  }
  // Snow on an empty channel: a small tile of noise, thrown somewhere new every frame.
  const grain = document.createElement('canvas'); grain.width = 160; grain.height = 100;
  { const g = grain.getContext('2d'), d = g.createImageData(160, 100); for (let i = 0; i < d.data.length; i += 4) { const v = 40 + Math.random() * 190; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
  function noise() {
    const x = calm.matches ? 0 : Math.random() * 160, y = calm.matches ? 0 : Math.random() * 100; ctx.save(); ctx.imageSmoothingEnabled = false; ctx.scale(2, 2);
    for (const a of [0, 160, 320]) for (const b of [0, 100, 200]) ctx.drawImage(grain, Math.round(a - x), Math.round(b - y)); ctx.restore(); ctx.fillStyle = 'rgba(20,24,34,.42)'; ctx.fillRect(0, 0, W, H);
  }
  const ahead = () => [1, -1].forEach(d => fetchAll(CHANNELS[(ch + d + CHANNELS.length) % CHANNELS.length])); // the shows next door
  function land() { zap = 0; ch = next; t = 0; act('watch'); tune(); ahead(); }
  function show(dt) {
    // Snow until the next channel's pictures are here (six seconds at most).
    if (zap) { zap = zap - dt || -.001; if (zap < 0 && (ready(CHANNELS[next]) || zap < -6)) land(); }
    if (zap) { noise(); if (AWAY - zap > .17) type(String(next + 1).padStart(2, '0'), 594, 60, 34, 'right'); return; }
    if (!ready(CHANNELS[ch]) && ch) { noise(); return; }
    if (live) t = Math.max(0, ctxA.currentTime - live.from); else t += dt; // the picture follows the sound
    const c = CHANNELS[ch], all = total(c); if (t >= all) t %= all;
    let at = 0, i = 0; while (t - at >= c.scenes[i][0]) at += c.scenes[i++][0];
    c.scenes[i][1](t - at, (t - at) / c.scenes[i][0]);
    const line = c.lines.find(l => t >= l[0] && t < l[1]);
    if (line) { const small = screen.clientWidth < 420 ? 1.3 : 1, g = ctx.createLinearGradient(0, 300, 0, H); g.addColorStop(0, 'rgba(8,11,20,0)'); g.addColorStop(1, 'rgba(8,11,20,.62)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 100); type(line[zh() ? 3 : 2], W / 2, 372, 24 * small, 'center', c.ink); }
    act(c.couch.filter(m => t >= m[0]).pop()[1]);
  }
  const zoom = () => +getComputedStyle(document.documentElement).zoom || 1;
  function paint(dt) {
    if (!near) return;
    const w = Math.round(Math.min(1280, screen.clientWidth * Math.min(2, devicePixelRatio || 1) * zoom())); if (!w) return;
    if (screen.width !== w) { screen.width = w; screen.height = Math.round(w * H / W); }
    ctx.setTransform(w / W, 0, 0, w / W, 0, 0); ctx.fillStyle = '#0d1322'; ctx.fillRect(0, 0, W, H); show(dt); couch(dt);
  }

  /* ---------- controls ---------- */
  let timer = 0, hush2 = 0;
  const change = step => tuneTo((next + step + CHANNELS.length) % CHANNELS.length, step);
  function tuneTo(n, step) {
    near = true; next = n; mark(); zap = AWAY; halt(); fetchAll(CHANNELS[next]); act('jump'); since = 0; root.classList.add('is-zapped'); clearTimeout(hush2); hush2 = setTimeout(() => root.classList.remove('is-zapped'), 2100);
    remote.classList.remove('is-prev', 'is-next'); if (step) remote.classList.add(step > 0 ? 'is-next' : 'is-prev'); setTimeout(() => remote.classList.remove('is-prev', 'is-next'), 140);
    words(); tune(); grumble();
    clearTimeout(timer); if (calm.matches) { paint(0); timer = setTimeout(() => { land(); rest(); }, AWAY * 1000); }
  }
  function skip() {
    if (zap) return; const c = CHANNELS[ch]; let at = 0;
    if (calm.matches) { const cuts = c.lines.map(l => (l[0] + l[1]) / 2), n = cuts.find(v => v > t + .01); t = n ?? cuts[0]; paint(0); tune(); return; }
    for (const [len] of c.scenes) { at += len; if (at > t) break; } t = at % total(c); since = 0; tune();
  }
  function rest() { t = CHANNELS[ch].still; act('watch'); paint(0); }
  keys[0].addEventListener('click', () => change(-1)); keys[1].addEventListener('click', () => change(1)); tv.addEventListener('click', skip);
  addEventListener('keydown', e => {
    if (!inView || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    const f = document.activeElement; if (f && f !== document.body && !root.contains(f)) return; // another control has the keys
    e.preventDefault(); change(e.key === 'ArrowRight' ? 1 : -1);
  });

  /* ---------- what is on ----------
     The roll puts a small guide over the picture: one still per show (assets/tv/stills.webp, side by side, in channel order). */
  const more = $('.tv-more'), list = $('.tv-list'), rows = CHANNELS.map((c, i) => {
    const b = document.createElement('button'), still = document.createElement('i'), name = document.createElement('span'); b.type = 'button'; still.style.backgroundPosition = `${i / (CHANNELS.length - 1) * 100}% 0`; still.style.backgroundSize = `${CHANNELS.length * 100}% 100%`; b.append(still, name);
    b.addEventListener('click', () => { listing(false); if (i !== next) tuneTo(i, 0); }); list.append(b); return b;
  });
  function mark() { rows.forEach((b, i) => b.setAttribute('aria-pressed', i === next)); }
  function listing(on) { if (list.hidden === !on) return; list.hidden = !on; more.setAttribute('aria-expanded', on); mark(); if (on) rows[next].focus({ preventScroll: true }); else if (list.contains(document.activeElement) || document.activeElement === document.body) more.focus({ preventScroll: true }); }
  more.addEventListener('click', () => listing(list.hidden));
  addEventListener('pointerdown', e => { if (!list.hidden && !list.contains(e.target) && !more.contains(e.target)) listing(false); });
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && !list.hidden) { e.stopPropagation(); listing(false); } });

  /* ---------- sound ----------
     Off until somebody asks for it, and only while the TV is in view: the files are not even fetched before that. */
  const VOICES = [['en', 'EN', 'Voices: English', '配音：英语'], ['ko', '한', 'Voices: Korean', '配音：韩语'], ['zh', '中', 'Voices: Chinese', '配音：中文']];
  const ear = $('.tv-ear'), tongue = $('.tv-tongue'), glyph = tongue.querySelector('span'), clips = {};
  let ctxA = null, hall = null, live = null, on = false, voice = 0, turn = 0, heard = false, caption = 0;
  const clip = name => clips[name] ||= fetch(`${DIR}sound/${name}.mp3?v=1`).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => ctxA.decodeAudioData(b)).catch(e => { delete clips[name]; throw e; });
  const audible = () => on && heard && !document.hidden && !root.closest('[inert]'); // inert: the jelly town is open on top
  function hush() {
    if (!live) return; const { g, nodes } = live, n = ctxA.currentTime; live = null; clearInterval(caption);
    g.gain.setTargetAtTime(0, n, .04); for (const s of nodes) s.stop(n + .3);
  }
  function spin(buffer, out, from, loop) { const s = ctxA.createBufferSource(); s.buffer = buffer; s.connect(out); if (loop) { s.loop = true; s.loopEnd = loop; } s.start(ctxA.currentTime + .02, from); return s; }
  // Starts, stops or moves the soundtrack so that it matches what the TV is doing right now.
  async function tune(from) {
    const mine = ++turn; hush(); if (!ctxA) return;
    if (!audible()) { setTimeout(() => { if (mine === turn && !audible()) ctxA.suspend(); }, 400); return; }
    ctxA.resume(); if (zap) return;
    const c = CHANNELS[ch], all = total(c);
    try {
      const parts = await Promise.all([clip(`${c.sound}/bed`), ...(c.film ? [] : [clip(`${c.sound}/voice-${VOICES[voice][0]}`)])]); if (mine !== turn || !audible()) return;
      if (from !== undefined) t = from; const g = ctxA.createGain(), at = t % all; g.gain.setValueAtTime(0, ctxA.currentTime); g.gain.linearRampToValueAtTime(1, ctxA.currentTime + .12); g.connect(hall);
      live = { g, nodes: parts.map(b => spin(b, g, at, all)), from: ctxA.currentTime + .02 - at };
      // Reduced motion: the picture stays still and only changes with the line being spoken.
      if (calm.matches) caption = setInterval(() => { const p = (ctxA.currentTime - live.from) % all, l = c.lines.findLast(l => p >= l[0]) || c.lines[0], cut = (l[0] + l[1]) / 2; if (cut !== t) { const keep = live; live = null; t = cut; paint(0); live = keep; } }, 200);
    } catch { if (mine === turn) { on = false; labels(); } }
  }
  // The empty channel hisses, and the guide says its line out loud.
  function grumble() {
    if (!audible()) return; const n = ctxA.currentTime, b = ctxA.createBuffer(1, ctxA.sampleRate * .5, ctxA.sampleRate), d = b.getChannelData(0), g = ctxA.createGain(); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    g.gain.setValueAtTime(.05, n); g.gain.setValueAtTime(.05, n + .2); g.gain.exponentialRampToValueAtTime(.0001, n + .48); g.connect(hall); spin(b, g, 0);
    const mine = turn; clip(`${CHANNELS[ch].hey ? CHANNELS[ch].sound + '/' : ''}hey-${VOICES[voice][0]}`).then(b => { if (mine === turn && audible()) spin(b, hall, 0); }).catch(() => {});
  }
  function open() { if (!ctxA) { ctxA = new (window.AudioContext || window.webkitAudioContext)(); hall = ctxA.createGain(); hall.gain.value = .9; hall.connect(ctxA.destination); } ctxA.resume(); }
  function labels() {
    const v = VOICES[voice], e = say(on ? ['Turn sound off', '关闭声音'] : ['Turn sound on', '打开声音']), l = say([v[2], v[3]]);
    ear.classList.toggle('is-off', !on); ear.setAttribute('aria-label', e); glyph.textContent = v[1]; tongue.setAttribute('aria-label', l);
  }
  function scene() { let at = 0; for (const [len] of CHANNELS[ch].scenes) { if (at + len > t) break; at += len; } return at; }
  ear.addEventListener('click', () => { open(); on = !on; heard = true; labels(); tune(on ? 0 : undefined); });
  // Another language: hear this scene again in it.
  tongue.addEventListener('click', () => { open(); voice = (voice + 1) % VOICES.length; const was = on; on = true; heard = true; labels(); tune(was ? scene() : 0); });
  new MutationObserver(() => { if (on) tune(); }).observe(root.closest('main') || root, { attributes: true, attributeFilter: ['inert'] });

  /* ---------- loop ---------- */
  let visible = false, inView = false, frame = 0, last = 0;
  const running = () => visible && !document.hidden && !calm.matches;
  // 30 pictures a second is plenty for snow, and leaves the page free.
  function tick(now) { frame = 0; const dt = last ? (now - last) / 1000 : 0; if (last && dt < .030) { go(); return; } last = now; paint(Math.min(.1, dt)); go(); }
  function go() { if (running() && !frame) frame = requestAnimationFrame(tick); }
  function wake() { last = 0; if (!running()) halt(); if (calm.matches) { cancelAnimationFrame(frame); frame = 0; if (!zap) rest(); } else go(); }
  new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); near = true; needs(CHANNELS[ch]).forEach(pic); wake(); if (!running()) paint(0); }, { rootMargin: '700px 0px' }).observe(root);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (e.intersectionRatio > .55) ahead(); inView = e.intersectionRatio > .55; const h = e.intersectionRatio > .3; if (h !== heard) { heard = h; tune(); } wake(); }, { threshold: [0, .1, .31, .56, .8] }).observe($('.tv-room'));
  document.addEventListener('visibilitychange', () => { tune(); wake(); }); calm.addEventListener('change', wake); addEventListener('resize', () => { shown = -1; if (!running()) paint(0); });
  function words() { hey.textContent = say(CHANNELS[ch].hey || ['Hey, I was watching that!', '喂，我还在看呢！']); rows.forEach((b, i) => { b.lastChild.textContent = say(CHANNELS[i].name); }); const w = say(['What’s on', '节目单']); more.setAttribute('aria-label', w); list.setAttribute('aria-label', w); labels(); if (!running()) paint(0); }
  new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] }); words();
})();
