/* About portrait, Christmas version (Dec 2026). The photo wears a pixel-art Santa hat and Christmas jumper (about-xmas.css swaps the picture);
   a tap turns it into pixels: Jamie in his snowy yard, the guide comes out of the house and stops beside him, he lights up and waves. Another tap brings the photo back.
   Without html.xmas (from 2 January, see xmas.js) the plain photo turns into the everyday version instead: Jamie in the clothes of the photo, the guide on his shoulder (assets/me/plain.webp). */
(() => {
  'use strict';
  const html = document.documentElement, button = document.querySelector('.ab-portrait-button');
  if (!button) return;
  const xmas = html.classList.contains('xmas');
  const status = document.querySelector('.ab-portrait-status'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const L = pair => pair[html.dataset.language === 'zh' ? 1 : 0];
  const TEXT = { off: xmas ? ['Turn the photo into a pixel Christmas', '把照片变成像素圣诞'] : ['Turn the photo into pixels', '把照片变成像素'], on: ['Back to the photo', '变回照片'], said: ['Pixel Jamie is waving at you, with the guide.', '像素 Jamie 正在向你招手，小向导也在。'] };
  const label = () => button.setAttribute('aria-label', L(on ? TEXT.on : TEXT.off));

  /* ---------- pictures ---------- */
  const DIR = '/assets/xmas/portrait/', load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  let photo, cast, yard, toys, ready = null;
  const fetchAll = () => ready ||= Promise.all((xmas ? [`${DIR}photo.jpg?v=3`, `${DIR}jamie.webp?v=2`, `${DIR}yard.webp?v=1`, '/assets/tv/xmas-sprites.webp'] : ['/assets/jamie-portrait-hd.jpg', '/assets/me/plain.webp?v=1']).map(load)).then(p => { [photo, cast, yard, toys] = p; }).catch(e => { ready = null; throw e; });
  button.addEventListener('pointerenter', () => fetchAll().catch(() => {}), { once: true });

  /* ---------- the stage: W x H art pixels, each S x S on the canvas; low is a little taller, for the close-up ---------- */
  const W = 156, H = 209, DEEP = 232, S = 6, canvas = document.createElement('canvas'), out = canvas.getContext('2d'), low = document.createElement('canvas'), g = low.getContext('2d'), tiny = document.createElement('canvas'), tg = tiny.getContext('2d');
  canvas.className = 'ax-pixels'; canvas.setAttribute('aria-hidden', 'true'); canvas.width = W * S; canvas.height = H * S; low.width = W; low.height = DEEP;
  button.append(canvas);
  const OX = 80, G = 148, ME = { x: 66, y: 190 }, PAL = { x: 114, y: 193 }, DOOR = 114; // OX: where the yard's middle is; G: the line the house stands on
  const POSES = ['walk1', 'walk2', 'stand', 'left', 'right', 'blink', 'eat1', 'eat2', 'shock', 'joy1', 'joy2', 'hold'];
  const GLASS = ['#ff6b57', '#ffd45e', '#6fc0ff', '#7ed48a', '#ff9ad0'];
  const BRANCH = [[[-72, -15], [-64, -18], [-55, -14], [-46, -18], [-37, -15], [-29, -17]], [[-67, -31], [-58, -34], [-49, -30], [-40, -34], [-33, -29]], [[-62, -48], [-53, -45], [-45, -49], [-38, -44]], [[-57, -63], [-49, -60], [-43, -65]], [[-52, -76], [-47, -81]]];
  const EAVES = [[-7, -44], [1, -43], [9, -45], [57, -46], [65, -43], [73, -43]];
  const chance = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], clamp = v => Math.max(0, Math.min(1, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  const flakes = Array.from({ length: 58 }, (_, i) => ({ x: chance(i) * W, y: chance(i, 1) * DEEP, v: 9 + 16 * chance(i, 2), w: i % 5 ? 1 : 2, p: i }));
  const stars = Array.from({ length: 34 }, (_, i) => ({ x: Math.floor(chance(i, 5) * W), y: Math.floor(chance(i, 6) ** 1.4 * 88), p: i * 1.9 }));
  const dot = (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
  const paint = (w, h, at) => { const c = document.createElement('canvas'), k = c.getContext('2d'); c.width = w; c.height = h; const im = k.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { const p = at(x, y, (BAYER[y % 4 * 4 + x % 4] + .5) / 16); if (p) im.data.set(p, i); } k.putImageData(im, 0, 0); return c; };
  const SKY = [[19, 26, 63], [23, 38, 79], [31, 50, 100], [44, 68, 124], [63, 90, 150]];
  const sky = paint(W, G, (x, y, d) => [...SKY[Math.min(4, Math.floor(clamp(y / (G - 30)) * 4 + d * .8))], 255]);
  // warm light falling around him, in dithered steps like the light at the door
  const light = [62, 70].map(r => paint(W, DEEP, (x, y, d) => { const q = 1 - Math.hypot(x - ME.x, (y - 138) * .86) / r; return q > d * .55 ? [255, 190, 96, q > .3 + d * .4 ? 92 : 48] : null; }));

  function bulb(x, y, i, lit) { x += OX; y += G; if (!lit) return dot('#51608c', x, y, 2, 2); g.globalAlpha = .28; dot(GLASS[i % 5], x - 2, y - 1, 6, 4); dot(GLASS[i % 5], x - 1, y - 2, 4, 6); g.globalAlpha = 1; dot(GLASS[i % 5], x - 1, y - 1, 3, 3); dot('#fffaf0', x - 1, y - 1); }
  const shadeOn = (c, x, y, w) => { dot(c, x - w, y - 1, w * 2 + 1, 2); dot(c, x - w + 3, y + 1, w * 2 - 5); }, shade = (x, y, w) => shadeOn('#8fa6dc', x, y, w);
  function guide(pose, x, y, lift = 0) { shade(x, y, Math.max(4, 10 - Math.floor(lift / 3))); g.drawImage(toys, POSES.indexOf(pose) * 40, 0, 40, 48, Math.round(x) - 20, Math.round(y - lift) - 46, 40, 48); }
  // frames of assets/xmas/portrait/jamie.webp: 0 stands, 1 blinks, 2 arm on its way, 3 4 5 waves, 6 waves with smiling eyes
  function jamie(f, glow, t) {
    const x = ME.x - 50, y = ME.y - 110; shade(ME.x, ME.y, 17);
    if (glow > 0) { g.globalAlpha = clamp(glow * 4); g.drawImage(cast, f * 100, 112 + 132 * (Math.floor(t * 3.2) % 2), 100, 132, x, y - 10, 100, 132); g.globalAlpha = 1; }
    g.drawImage(cast, f * 100, 0, 100, 112, x, y, 100, 112);
  }

  /* ---------- the little film, t = seconds since the tap ---------- */
  const MOSAIC = [[0, 312], [.07, 208], [.14, 156], [.23, 104], [.32, 78]], MELT = [.4, .85], PULL = [.8, 1.5], WALK = [.95, 1.8], GLOW = 2.05, STILL = 3;
  function scene(t) {
    const lit = t - GLOW, loop = lit < 0 ? 0 : lit % 4.6, waving = lit >= .16 && loop < 3.3;
    g.drawImage(sky, 0, 0);
    for (const s of stars) dot(Math.sin(t * 1.3 + s.p) > -.5 ? '#dfe8ff' : '#6f8bc6', s.x, s.y);
    g.drawImage(cast, 701, 0, 46, 46, 6, 8, 46, 46);
    g.drawImage(yard, 6, 0, W, DEEP - G + 130, 0, G - 130, W, DEEP - G + 130);
    if (yard.height + G - 130 < DEEP) dot('#b4c5ef', 0, yard.height + G - 130, W, DEEP);
    for (let i = 0; i < 4; i++) { const k = (t * .22 + i / 4) % 1, r = 2 + Math.round(k * 4); g.globalAlpha = .75 * (1 - k); dot('#c3cff0', OX + 61 + Math.sin(k * 5 + i) * 4 + k * 9 - r / 2, G - 122 - k * 34, r, r); g.globalAlpha = 1; }
    EAVES.forEach(([x, y], i) => bulb(x, y, i, Math.sin(t * 2 + i * 2.4) > -.4));
    BRANCH.forEach((row, n) => row.forEach(([x, y], i) => bulb(x, y, i + n, lit > n * .09 && Math.sin(t * 2.2 + i * 1.7 + n) > -.75)));
    g.drawImage(cast, lit > .45 ? 701 : 720, 48, 17, 17, OX - 58, G - 103, 17, 17);
    if (lit > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = clamp(lit * 5); g.drawImage(light[Math.floor(t * 3.2) % 2], 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
    // he stands, looks, and then the arm goes up
    const n = Math.floor(loop * 7.5);
    jamie(lit < 0 ? (t > 1.5 && t < 1.64 ? 1 : 0) : !waving ? (lit < .16 || loop < 3.45 ? 2 : loop > 3.9 && loop < 4.04 ? 1 : loop > 4.45 ? 2 : 0) : loop > 1.5 && loop < 2.7 && n % 4 === 1 ? 6 : loop > 1.5 && loop < 2.7 && n % 4 === 3 ? 6 : [3, 4, 5, 4][n % 4], lit, t);
    // the guide: comes out of the house, stops beside him, jumps when he lights up
    const k = (t - WALK[0]) / (WALK[1] - WALK[0]);
    if (k > 0) {
      if (k < 1) { // in the doorway first (only what fits the door shows), then out onto the snow
        const pose = Math.floor(t * 9) % 2 ? 'walk1' : 'walk2', q = clamp(k / .35), w = ease((k - .35) / .65);
        g.save(); if (q < 1) { g.beginPath(); g.rect(OX + 21, G - 50, 27, 51); g.clip(); } guide(pose, DOOR + 30 * (1 - q) + (PAL.x - DOOR) * w, G + (PAL.y - G) * w); g.restore();
      }
      else if (lit < 0) guide('left', PAL.x, PAL.y);
      else if (lit < 1.1) { const h = Math.abs(Math.sin(lit * Math.PI / .55)); guide(h > .35 ? 'joy2' : 'joy1', PAL.x, PAL.y, 9 * h); }
      else { const h = loop > 1.5 && loop < 2.6 ? Math.abs(Math.sin((loop - 1.5) * Math.PI / .55)) : 0; guide(h ? (h > .35 ? 'joy2' : 'joy1') : loop > 3.3 ? 'left' : loop % 1.7 > 1.58 ? 'blink' : loop < 1.5 ? 'joy1' : 'stand', PAL.x, PAL.y, 7 * h); }
    }
    // sparks: a ring of them when he lights up, then a few that come and go
    if (lit > 0 && lit < .6) for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, r = 40 + 62 * (1 - (1 - lit / .6) ** 2) - (i % 2) * 9; dot(i % 3 ? '#ffd45e' : '#fff6cf', ME.x + Math.cos(a) * r, 136 + Math.sin(a) * r * 1.12, lit < .3 ? 3 : 2, lit < .3 ? 3 : 2); }
    if (lit > .3) for (let i = 0; i < 9; i++) { const c = t * .8 + i * .37, q = c % 1, m = Math.floor(c), a = chance(i, m) * Math.PI * 2, x = ME.x + Math.cos(a) * (34 + 16 * chance(i, m + 3)), y = 132 + Math.sin(a) * (58 + 12 * chance(i, m + 7)), b = q < .2 || q > .8 ? 0 : q < .35 || q > .65 ? 1 : 2; dot('#fff6cf', x, y); if (b) { dot('#ffe08a', x - b, y, b * 2 + 1); dot('#ffe08a', x, y - b, 1, b * 2 + 1); dot('#ffffff', x, y); } }
    for (const f of flakes) dot(f.w > 1 ? '#fff' : '#cfdcfa', Math.floor((f.x + Math.sin(t * .8 + f.p) * 5 - t * 3 + W * 99) % W), Math.floor((f.y + t * f.v) % (DEEP + 4) - 2), f.w, f.w);
  }
  // the everyday version: the grey of the photo's own backdrop, Jamie waving, the guide sitting on his shoulder. Frames as above, then 4 guides of 26 x 32: open, blink, happy, happy with a hand up.
  const wall = xmas ? null : paint(W, DEEP, (x, y, d) => { const v = 134 + 20 * Math.min(4, Math.floor(clamp((y - 84) / 140) * 4 + d * .9)); return [v, v, v + 3, 255]; });
  function plain(t) {
    const loop = t < 1.05 ? -1 : (t - 1.05) % 5.2, waving = loop >= .16 && loop < 2.6, n = Math.floor(loop * 7.5), wink = loop > 3.9 && loop < 4.04 || t > .9 && t < 1;
    g.drawImage(wall, 0, 0); shadeOn('#a3a3a8', ME.x, ME.y, 19);
    g.drawImage(cast, (waving ? n % 4 === 1 && loop > 1.2 ? 6 : [3, 4, 5, 4][n % 4] : loop >= 0 && loop < .16 || loop >= 2.6 && loop < 2.75 ? 2 : wink ? 1 : 0) * 80, 0, 80, 112, ME.x - 40, ME.y - 110, 80, 112);
    g.drawImage(cast, 560 + (waving ? 2 + n % 2 : wink ? 1 : 0) * 26, 0, 26, 32, ME.x + 14, ME.y - 64, 26, 32);
  }
  // he starts exactly where his face is in the photo, then the picture steps back to show the yard
  function camera(t) { const k = xmas ? ease((t - PULL[0]) / (PULL[1] - PULL[0])) : 0, z = 1.48 ** (1 - k), x = (ME.x - 79.7 / 1.48) * (1 - k), y = (ME.y - 59.5 - 69.9 / 1.48) * (1 - k); out.drawImage(low, x, y, W / z, H / z, 0, 0, W * S, H * S); }
  const order = (x, y) => Math.hypot(x - 78, y - 80) / 151 * .6 + BAYER[(y / 4) % 4 * 4 + (x / 4) % 4] / 16 * .4; // which cell goes when, from his face outwards
  function draw(t) {
    out.imageSmoothingEnabled = false;
    if (t >= MELT[0]) { (xmas ? scene : plain)(t); camera(t); }
    if (t < MELT[1]) {
      const wide = MOSAIC.findLast(m => t >= m[0])[1], high = Math.round(wide * H / W); if (tiny.width !== wide) { tiny.width = wide; tiny.height = high; tg.imageSmoothingQuality = 'high'; tg.drawImage(photo, 0, 0, wide, high); }
      const k = (t - MELT[0]) / (MELT[1] - MELT[0]);
      if (k <= 0) out.drawImage(tiny, 0, 0, W * S, H * S);
      else for (let y = 0; y < H; y += 4) for (let x = 0; x < W; x += 4) if (order(x, y) > k * 1.02) out.drawImage(tiny, x * wide / W, y * high / H, 4 * wide / W, 4 * high / H, x * S, y * S, 4 * S, 4 * S);
    }
  }
  function melt(k) { for (let y = 0; y < H; y += 4) for (let x = 0; x < W; x += 4) if (order(x, y) < k * 1.02) out.clearRect(x * S, y * S, 4 * S, 4 * S); }

  /* ---------- the clock: runs only while the pixels are up and on screen ---------- */
  let on = false, t = 0, back = -1, raf = 0, last = 0, seen = true;
  const stop = () => { cancelAnimationFrame(raf); raf = 0; }, run = () => { if (!raf && seen && button.classList.contains('is-pixel') && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const clear = () => { stop(); back = -1; button.classList.remove('is-pixel'); out.clearRect(0, 0, canvas.width, canvas.height); };
  function tick(ms) {
    raf = requestAnimationFrame(tick); const dt = Math.min(.1, (ms - last) / 1000); if (dt < .028) return; last = ms;
    if (back >= 0) { back += dt; if (back >= .42) return clear(); draw(t); melt(back / .42); return; }
    t += dt; draw(t);
  }
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? run() : stop(); }).observe(button);
  // The old doodle listens on the button itself; this one is above it and first, so only one of them answers.
  button.parentElement.addEventListener('click', async e => {
    if (!e.target.closest('.ab-portrait-button')) return; e.stopPropagation();
    on = !on; button.setAttribute('aria-pressed', String(on)); label(); status.textContent = on ? L(TEXT.said) : '';
    if (!on) { if (calm.matches) clear(); else if (button.classList.contains('is-pixel')) { back = 0; run(); } return; }
    try { await fetchAll(); } catch { on = false; button.setAttribute('aria-pressed', 'false'); label(); status.textContent = ''; return; }
    if (!on) return; // tapped again while it was loading
    t = calm.matches ? GLOW + STILL : 0; back = -1; tiny.width = 0; draw(t); button.classList.add('is-pixel'); run();
  }, true);
  new MutationObserver(label).observe(html, { attributes: true, attributeFilter: ['data-language'] });
  label();
})();
