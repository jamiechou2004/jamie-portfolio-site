/* About > Off the clock. A TV with channels, and the guide on the couch who feels every one of them.
   The remote, the left and right arrow keys: change the channel. The TV itself: skip to the next scene.
   Nothing loads until the block is close, nothing moves unless it is on screen, and it is silent until the visitor
   presses the sound button. The show can be heard in Korean, English or Chinese; the subtitles follow the page.

   A channel is one entry in CHANNELS:
     scenes  [[length in seconds, draw(t, u)], ...]   what is on TV (t = seconds into the scene, u = 0..1 through it)
     lines   [[from, to, English, Chinese], ...]      subtitles, in seconds from the start of the show
     couch   [[from, move], ...]                      what the guide does, in seconds from the start of the show
     sound   folder in assets/tv/sound/               bed.mp3 (music and street) + voice-ko/en/zh.mp3, each exactly as long as the show
     still   seconds                                  the one frame shown when the visitor prefers reduced motion */
(() => {
  const root = document.querySelector('.ab-tv');
  if (!root) return;
  const $ = s => root.querySelector(s), tv = $('.tv-set'), screen = $('.tv-screen'), ctx = screen.getContext('2d');
  const seat = $('.tv-couch'), sc = seat.getContext('2d'), hey = $('.tv-hey'), remote = $('.tv-remote'), keys = [...remote.querySelectorAll('button')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), W = 640, H = 400, DIR = 'assets/tv/';
  const zh = () => document.documentElement.dataset.language === 'zh', say = pair => pair[zh() ? 1 : 0];
  const FONT = '"SF Pro Text",Inter,"PingFang SC","Noto Sans SC",system-ui,sans-serif';
  const clamp = v => Math.max(0, Math.min(1, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); }, out = v => 1 - (1 - clamp(v)) ** 3;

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
    sound: 'drama', still: 14.6
  };
  function credit(t) { const a = clamp(t * 3) * clamp((3.2 - t) * 2); if (a > 0) { ctx.save(); ctx.globalAlpha = a; type(say(['The last episode', '大结局']), 26, 42, 17, 'left'); ctx.restore(); } }
  function fade(k) { if (k > 0 && !calm.matches) { ctx.fillStyle = `rgba(8,11,20,${k})`; ctx.fillRect(0, 0, W, H); } }

  const CHANNELS = [drama]; // the next ones go here

  /* ---------- the couch ----------
     couch.webp is the empty-handed background; every move is a run of frames on one sheet, dropped onto the same spot. */
  const COUCH = { w: 1075, h: 725, x: 405, y: -50, fw: 439, fh: 519, cols: 8 };
  const run2 = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const MOVES = { // frames, frames per second, loop?
    watch: [[...run2(0, 11), ...run2(0, 11), ...run2(0, 5), 12, ...run2(6, 11)], 7, true], bite: [run2(13, 24), 8, false], break: [[25, 26], 9, false], sob: [run2(27, 42), 13, true],
    wipe: [run2(43, 54), 9, false], jump: [[55, 56, 57, 58, 59], 14, false]
  };
  const SHEET = matchMedia('(max-width: 820px)').matches ? 'guide-drama-s' : 'guide-drama';
  let move = 'watch', since = 0, shown = -1;
  function act(name) { if (move !== name) { move = name; since = 0; } }
  function couch(dt) {
    since += dt; const [frames, fps, loop] = MOVES[move], i = Math.floor(since * fps), n = calm.matches ? (move === 'jump' ? 59 : 30) : loop ? frames[i % frames.length] : frames[Math.min(i, frames.length - 1)];
    const base = pic('couch'), sheet = pic(SHEET); if (!base || !sheet) return;
    const w = Math.round(Math.min(COUCH.w, seat.clientWidth * Math.min(2, devicePixelRatio || 1) * zoom())); if (!w) return;
    if (seat.width !== w) { seat.width = w; seat.height = Math.round(w * COUCH.h / COUCH.w); shown = -1; }
    if (shown === n) return; const first = shown < 0; shown = n; const k = w / COUCH.w, { x, y, fw, fh, cols } = COUCH;
    sc.setTransform(k, 0, 0, k, 0, 0); if (first) { sc.clearRect(0, 0, COUCH.w, COUCH.h); sc.drawImage(base, 0, 0); }
    // whole device pixels, so the edges of the patch never show
    const X = Math.round(x * k), Y = Math.round(y * k), R = Math.round((x + fw) * k), B = Math.round((y + fh) * k);
    sc.setTransform(1, 0, 0, 1, 0, 0); sc.clearRect(X, Y, R - X, B - Y); const u = sheet.width / cols, v = u * fh / fw; sc.drawImage(sheet, n % cols * u, Math.floor(n / cols) * Math.round(v), u, Math.round(v), X, Y, R - X, B - Y);
  }

  /* ---------- the set ---------- */
  const STATIC = .34, AWAY = 1.9; // seconds of snow, seconds until the guide has its show back
  let ch = 0, t = 0, zap = 0, dir = 1;
  const total = c => c.scenes.reduce((a, s) => a + s[0], 0);
  function type(s, x, y, px, align = 'center') {
    ctx.save(); ctx.font = `600 ${px}px ${FONT}`; ctx.textAlign = align; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 8 * screen.width / W; ctx.fillStyle = '#fff'; ctx.fillText(s, x, y); ctx.restore();
  }
  // Snow on an empty channel: a small tile of noise, thrown somewhere new every frame.
  const grain = document.createElement('canvas'); grain.width = 160; grain.height = 100;
  { const g = grain.getContext('2d'), d = g.createImageData(160, 100); for (let i = 0; i < d.data.length; i += 4) { const v = 40 + Math.random() * 190; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
  function noise() {
    const x = calm.matches ? 0 : Math.random() * 160, y = calm.matches ? 0 : Math.random() * 100; ctx.save(); ctx.imageSmoothingEnabled = false; ctx.scale(2, 2);
    for (const a of [0, 160, 320]) for (const b of [0, 100, 200]) ctx.drawImage(grain, Math.round(a - x), Math.round(b - y)); ctx.restore(); ctx.fillStyle = 'rgba(20,24,34,.42)'; ctx.fillRect(0, 0, W, H);
  }
  function show(dt) {
    const c = CHANNELS[ch];
    if (zap > 0) { zap -= dt; if (zap <= 0) { zap = 0; root.classList.remove('is-zapped'); act('watch'); tune(); } else { noise(); if (AWAY - zap > STATIC / 2) type(String(1 + (dir > 0 ? 1 : 3)).padStart(2, '0'), 594, 60, 34, 'right'); return; } }
    if (live) t = Math.max(0, ctxA.currentTime - live.from); else t += dt; // the picture follows the sound
    const all = total(c); if (t >= all) t %= all;
    let at = 0, i = 0; while (t - at >= c.scenes[i][0]) at += c.scenes[i++][0];
    c.scenes[i][1](t - at, (t - at) / c.scenes[i][0]);
    const line = c.lines.find(l => t >= l[0] && t < l[1]);
    if (line) { const small = screen.clientWidth < 420 ? 1.3 : 1, g = ctx.createLinearGradient(0, 300, 0, H); g.addColorStop(0, 'rgba(8,11,20,0)'); g.addColorStop(1, 'rgba(8,11,20,.62)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 100); type(line[zh() ? 3 : 2], W / 2, 372, 24 * small); }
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
  // One channel for now: the remote lands on an empty one, and the guide takes its show back.
  let timer = 0;
  function change(step) {
    near = true; dir = step; zap = AWAY; act('jump'); since = 0; root.classList.add('is-zapped');
    remote.classList.remove('is-prev', 'is-next'); remote.classList.add(step > 0 ? 'is-next' : 'is-prev'); setTimeout(() => remote.classList.remove('is-prev', 'is-next'), 140);
    tune(); grumble();
    clearTimeout(timer); if (calm.matches) { paint(0); timer = setTimeout(() => { zap = 0; root.classList.remove('is-zapped'); rest(); tune(); }, AWAY * 1000); }
  }
  function skip() {
    if (zap > 0) return; const c = CHANNELS[ch]; let at = 0;
    if (calm.matches) { const cuts = c.lines.map(l => (l[0] + l[1]) / 2), n = cuts.find(v => v > t + .01); t = n ?? cuts[0]; paint(0); tune(); return; }
    for (const [len] of c.scenes) { at += len; if (at > t) break; } t = at % total(c); since = 0; tune();
  }
  function rest() { t = CHANNELS[ch].still; act('sob'); paint(0); }
  keys[0].addEventListener('click', () => change(-1)); keys[1].addEventListener('click', () => change(1)); tv.addEventListener('click', skip);
  addEventListener('keydown', e => {
    if (!inView || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    const f = document.activeElement; if (f && f !== document.body && !root.contains(f)) return; // another control has the keys
    e.preventDefault(); change(e.key === 'ArrowRight' ? 1 : -1);
  });

  /* ---------- sound ----------
     Off until somebody asks for it, and only while the TV is in view: the files are not even fetched before that. */
  const VOICES = [['ko', '한', 'Voices: Korean', '配音：韩语'], ['en', 'EN', 'Voices: English', '配音：英语'], ['zh', '中', 'Voices: Chinese', '配音：中文']];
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
    ctxA.resume(); if (zap > 0) return;
    const c = CHANNELS[ch], all = total(c);
    try {
      const parts = await Promise.all([clip(`${c.sound}/bed`), clip(`${c.sound}/voice-${VOICES[voice][0]}`)]); if (mine !== turn || !audible()) return;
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
    const mine = turn; clip(`hey-${VOICES[voice][0]}`).then(b => { if (mine === turn && audible()) spin(b, hall, 0); }).catch(() => {});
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
  function wake() { last = 0; if (calm.matches) { cancelAnimationFrame(frame); frame = 0; if (!zap) rest(); } else go(); }
  new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); near = true; ['couch', SHEET, 'bus-bg', 'bus-far', 'bus-bus', 'bus-apart', 'bus-together', 'bus-a0', 'bus-a2', 'bus-b1', 'bus-b2'].forEach(pic); wake(); if (!running()) paint(0); }, { rootMargin: '700px 0px' }).observe(root);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; inView = e.intersectionRatio > .55; const h = e.intersectionRatio > .3; if (h !== heard) { heard = h; tune(); } wake(); }, { threshold: [0, .1, .31, .56, .8] }).observe($('.tv-room'));
  document.addEventListener('visibilitychange', () => { tune(); wake(); }); calm.addEventListener('change', wake); addEventListener('resize', () => { shown = -1; if (!running()) paint(0); });
  function words() { hey.textContent = say(['Hey, I was watching that!', '喂，我还在看呢！']); labels(); if (!running()) paint(0); }
  new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] }); words();
})();
