/* About portrait (Dec 2026): a click turns Jamie's photo into a flat pixel group picture, in the style of the "Don't click him" film.
   The photo breaks into pixels, pixel Jamie hops down, the guide runs in, the crew pops up behind them, and a camera takes the picture.
   Another click brings the photo back. While the Christmas switch in xmas.js is on, about-xmas.js answers the click instead.
   All figures are in assets/me/cast.webp: 72 x 72 cells, feet at 36,57. Rows: Jamie, the guide, the crew. */
(() => {
  'use strict';
  const html = document.documentElement, button = document.querySelector('.ab-portrait-button');
  if (!button || html.classList.contains('xmas')) return;
  const status = document.querySelector('.ab-portrait-status'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const L = pair => pair[html.dataset.language === 'zh' ? 1 : 0];
  const TEXT = { off: ['Turn the photo into a pixel group picture', '把照片变成像素合影'], on: ['Back to the photo', '变回照片'], said: ['Pixel Jamie and his little guide pose together, with the whole crew behind them.', '像素 Jamie 和小向导正在合影，一群小伙伴站在后面。'] };
  let on = false;
  const label = () => button.setAttribute('aria-label', L(on ? TEXT.on : TEXT.off));

  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  let photo, cast, ready = null;
  const fetchAll = () => ready ||= Promise.all([load(button.querySelector('img').src), load('/assets/me/cast.webp?v=1')]).then(p => { [photo, cast] = p; }).catch(e => { ready = null; throw e; });
  button.addEventListener('pointerenter', () => fetchAll().catch(() => {}), { once: true });

  /* ---------- the stage: 936 x 1254, the shape of the card; one of Jamie's pixels is P wide ---------- */
  const W = 936, H = 1254, P = 11, FLOOR = 1012, canvas = document.createElement('canvas'), g = canvas.getContext('2d'), tiny = document.createElement('canvas'), tg = tiny.getContext('2d');
  canvas.className = 'ap-pixels'; canvas.setAttribute('aria-hidden', 'true'); canvas.width = W; canvas.height = H;
  button.append(canvas); button.classList.add('has-pixels');
  const chance = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  const clamp = v => Math.max(0, Math.min(1, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); }, pop = v => { v = clamp(v) - 1; return 1 + 2.4 * v ** 3 + 1.4 * v * v; };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const box = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const figure = (row, cell, x, y, s) => g.drawImage(cast, cell * 72, row * 72, 72, 72, Math.round(x) - 36 * s, Math.round(y) - 57 * s, 72 * s, 72 * s);

  // five flat purples, each edge broken into blocks
  const sky = document.createElement('canvas'); sky.width = W; sky.height = H;
  { const k = sky.getContext('2d'), B = 26; ['#1d0f63', '#2f1f94', '#4a2cc0', '#6a3df0', '#8a63ff'].forEach((c, i) => { const y = [0, 150, 400, 660, 940][i]; k.fillStyle = c; k.fillRect(0, y, W, H); if (i) for (let x = 0; x < W / B; x++) { const d = Math.floor(chance(x * 3 + i * 71) * 3) * B; k.fillRect(x * B, y - d, B, d); } }); }

  // Jamie's frames and the guide's
  const ME = { stand: 0, blink: 1, look: 2, side: 3, sideBlink: 4, wave: 5, wave2: 6, cheer: 7, hand: 8 }, PAL = { run: 0, run2: 1, stand: 2, blink: 3, look: 4, joy: 5, cheer: 6 };
  // the crew: rows from the back to the front, [scale, line they stand on, distance between two, how far the row is shifted, who]
  const ROWS = [[5, 596, 152, 20, [7, 1, 6, 2, 0, 3, 4]], [6, 730, 186, -54, [3, 4, 0, 5, 6, 1, 7]], [8, 900, 236, -118, [0, 2, 7, 5, 3]]], FRONT = [14, 1692, 312, 0, [4, 6, 0, 5]];
  const paper = Array.from({ length: 34 }, (_, i) => ({ x: chance(i) * W, y: chance(i, 1), v: 70 + 70 * chance(i, 2), p: i * 1.7, c: ['#ff6a1a', '#ffc21f', '#fff6dc'][i % 3] }));

  /* ---------- the little film, t = seconds since the click ---------- */
  const MOSAIC = [[0, 312], [.07, 156], [.14, 104], [.23, 78], [.32, 52]], MELT = [.4, .85], DROP = [1, 1.24], RUN = [1.3, 2], CREW = 1.75, AIM = 2.35, SNAP = 3.05, STILL = SNAP + 1.5;
  function crew([s, y, gap, shift, who], delay, t) {
    who.forEach((k, i) => {
      const up = pop((t - CREW - delay - chance(k, i) * .22) / .32); if (up <= 0) return;
      const x = shift + i * gap, after = t - SNAP, bounce = after > 0 ? Math.max(0, Math.sin(after * 4.6 - x / 210 - delay * 3)) * (after < 1.6 ? 3.4 : 1.6) : 0;
      figure(2, k, x, y + (1 - up) * 46 * s - Math.round(bounce) * s, s);
    });
  }
  function scene(t) {
    g.drawImage(sky, 0, 0);
    ROWS.forEach((r, i) => crew(r, i * .1, t));
    const after = t - SNAP;
    // confetti, behind the two of them so it never covers a face
    if (after > 0) for (const c of paper) { const fly = c.y * 1300 + after * c.v, yy = (fly % 1330) - 40; if (after * 2600 < yy) continue; g.save(); g.translate(c.x + Math.sin(t * 1.2 + c.p) * 16, yy); g.rotate(t * 1.4 + c.p); box(c.c, -9, -15, 18, 30); g.restore(); }
    const k = ease((t - RUN[0]) / (RUN[1] - RUN[0])), fall = clamp((t - DROP[0]) / (DROP[1] - DROP[0]));
    // Jamie starts where his head is in the photo and drops to the floor, then makes room for his friend
    const jump = after > .12 && after < 1.3 ? Math.abs(Math.sin((after - .12) * Math.PI / .59)) : 0, loop = after > 1.3 ? (after - 1.3) % 6 : -1;
    const x = 473 - 110 * k, y = FLOOR - 212 * (1 - fall * fall) - Math.round(jump * 6) * P;
    const px = W + 190 - (W + 190 - 704) * k, py = FLOOR + P;
    const together = after >= -.5 && !(jump > .05);
    const me = jump > .05 ? 'cheer' : !together ? (k > .15 ? 'look' : t > .96 && t < 1.3 && fall === 1 ? 'blink' : 'stand') : loop < 0 || loop < 2.6 ? (after < 0 ? 'wave' : ['wave', 'wave2'][Math.floor(t * 5) % 2]) : loop % 2 > 1.86 ? 'sideBlink' : 'side';
    figure(0, ME[me], x, y, P);
    if (k > 0) {
      const pal = jump > .05 ? 'cheer' : k < 1 ? (Math.floor(t * 11) % 2 ? 'run' : 'run2') : !together ? 'look' : loop < 0 || loop < 2.6 ? 'joy' : loop > 4 && loop < 5.2 ? 'look' : loop % 2.3 > 2.16 ? 'blink' : 'stand';
      figure(1, PAL[pal], px, py - (k < 1 && Math.floor(t * 11) % 2 ? P : 0) - Math.round(jump * 8) * P, P);
      if (together) figure(0, ME.hand, px + 13 * P, py + 4 * P, P); // his hand, on the guide's far shoulder
    }
    crew(FRONT, .34, t);
    // the camera: four corners find them, then one flash
    if (t > AIM && after < 0) { const q = Math.round((1 - ease((t - AIM) / .3)) * 5) * P, a = 40 - q, l = 88, w = P, r = W - a, b = H - a; for (const [cx, cy, sx, sy] of [[a, a, 1, 1], [r, a, -1, 1], [a, b, 1, -1], [r, b, -1, -1]]) { box('#fffaf0', sx > 0 ? cx : cx - l, sy > 0 ? cy : cy - w, l, w); box('#fffaf0', sx > 0 ? cx : cx - w, sy > 0 ? cy : cy - l, w, l); } }
    if (after >= 0 && after < .4) { g.globalAlpha = 1 - Math.floor(after / .4 * 6) / 6; box('#fffaf0', 0, 0, W, H); g.globalAlpha = 1; }
  }
  const CELL = 26, order = (x, y) => Math.hypot(x - W / 2, y - 420) / 960 * .6 + BAYER[(y / CELL) % 4 * 4 + (x / CELL) % 4] / 16 * .4; // which block goes when, from his face outwards
  function draw(t) {
    g.imageSmoothingEnabled = false;
    if (t >= MELT[0]) scene(t);
    if (t < MELT[1]) {
      const wide = MOSAIC.findLast(m => t >= m[0])[1], high = Math.round(wide * H / W);
      if (tiny.width !== wide) { tiny.width = wide; tiny.height = high; tg.imageSmoothingQuality = 'high'; tg.drawImage(photo, 0, 0, wide, high); }
      const k = (t - MELT[0]) / (MELT[1] - MELT[0]);
      if (k <= 0) g.drawImage(tiny, 0, 0, W, H);
      else for (let y = 0; y < H; y += CELL) for (let x = 0; x < W; x += CELL) if (order(x, y) > k * 1.02) g.drawImage(tiny, x * wide / W, y * high / H, CELL * wide / W, CELL * high / H, x, y, CELL, CELL);
    }
  }
  function melt(k) { for (let y = 0; y < H; y += CELL) for (let x = 0; x < W; x += CELL) if (order(x, y) < k * 1.02) g.clearRect(x, y, CELL, CELL); }

  /* ---------- the clock: runs only while the pixels are up and on screen ---------- */
  let t = 0, back = -1, raf = 0, last = 0, seen = true;
  const stop = () => { cancelAnimationFrame(raf); raf = 0; }, run = () => { if (!raf && seen && button.classList.contains('is-pixel') && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const clear = () => { stop(); back = -1; button.classList.remove('is-pixel'); g.clearRect(0, 0, W, H); };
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
    if (!on) return; // clicked again while it was loading
    t = calm.matches ? STILL : 0; back = -1; tiny.width = 0; draw(t); button.classList.add('is-pixel'); run();
  }, true);
  // the pixel arrow (about-pixel.css) shows its sparks long enough to be seen, however quick the click
  let sparks = 0;
  button.addEventListener('pointerdown', () => { const c = document.querySelector('[data-portfolio-cursor]'); if (!c) return; c.dataset.tap = ''; clearTimeout(sparks); sparks = setTimeout(() => delete c.dataset.tap, 280); });
  // no room for the words at the right edge of the window: the arrow alone, never half a word
  button.addEventListener('pointermove', e => { const c = document.querySelector('[data-portfolio-cursor]'); if (c) c.toggleAttribute('data-tight', innerWidth - e.clientX < 190 * (html.currentCSSZoom || 1)); });
  new MutationObserver(label).observe(html, { attributes: true, attributeFilter: ['data-language'] });
  label();
})();
