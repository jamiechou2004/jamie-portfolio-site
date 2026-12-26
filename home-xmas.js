/* Homepage at Christmas: the guide sits on its couch, on the edge of a project card, plays about and says Merry Christmas.
   Tap it and Jamie's own voice says it. Only runs while html.xmas is on (xmas.js), so it leaves on the same day.
   To remove for good: this file, home-xmas.css, assets/xmas/home and their two tags in index.html. */
(() => {
  const root = document.documentElement, cards = document.querySelectorAll('.hr-work .hp-project');
  if (!root.classList.contains('xmas') || cards.length < 2) return;
  const DIR = '/assets/xmas/home/', V = '?v=1', phone = matchMedia('(max-width:820px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const run = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const SWAY = run(0, 11), WAVE = run(15, 22), CHEER = run(23, 30);
  // frames, and how many a second
  const MOVES = {
    sway: [[...SWAY, ...SWAY, ...run(0, 5), 12, ...run(6, 11), ...SWAY], 9],
    hello: [[13, 14, ...WAVE, ...WAVE, ...WAVE, ...WAVE, ...WAVE, 14, 13], 11],
    cheer: [[13, 14, ...CHEER, ...CHEER, 14, 13], 12]
  };
  const W = 800, H = 640, TOP = 8, AT = [264, 52 - TOP, 368, 392], COLS = 8; // the couch picture, and the patch of it that moves

  const hx = document.createElement('button');
  hx.type = 'button'; hx.className = 'hx'; hx.translate = false;
  hx.innerHTML = '<canvas aria-hidden="true"></canvas><span class="hx-say"><span></span><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M155.5 24.8a8 8 0 0 0-8.4.9L77.3 80H32a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h45.3l69.8 54.3A8 8 0 0 0 160 224V32a8 8 0 0 0-4.5-7.2ZM144 207.6 84.9 161.7A8 8 0 0 0 80 160H32V96h48a8 8 0 0 0 4.9-1.7L144 48.4ZM198 101.3a40 40 0 0 1 0 53.4 8 8 0 0 1-12-10.6 24 24 0 0 0 0-32.2 8 8 0 0 1 12-10.6ZM248 128a79.9 79.9 0 0 1-20.4 53.3 8 8 0 0 1-11.9-10.7 64 64 0 0 0 0-85.3 8 8 0 1 1 11.9-10.7A79.8 79.8 0 0 1 248 128Z"/></svg></span>';
  const canvas = hx.firstChild, ctx = canvas.getContext('2d'), words = hx.querySelector('.hx-say span');
  const place = () => cards[phone.matches ? 0 : 1].append(hx);
  const zh = () => root.dataset.language === 'zh';
  let line = 0;
  const say = n => { line = n; words.textContent = [['Merry Christmas!', '圣诞快乐！'], ['Want some bread?', '吃面包吗？']][n][+zh()]; hx.setAttribute('aria-label', zh() ? '圣诞快乐！点一下，听 Jamie 说' : 'Merry Christmas! Tap to hear Jamie say it'); };

  /* ---------- drawing: a new frame about ten times a second, and nothing at all when it is off screen ---------- */
  let couch, sheet, move = 'sway', i = 0, timer = 0, seen = false, shown = -1, plays = 0;
  function draw(n) {
    const w = Math.min(W, Math.round(hx.clientWidth * Math.min(2, devicePixelRatio || 1) * (hx.currentCSSZoom || 1))); if (!w) return;
    if (canvas.width !== w) { canvas.width = w; canvas.height = Math.round(w * H / W); shown = -1; }
    if (n === shown) return;
    const k = w / W, [x, y, fw, fh] = AT, X = Math.round(x * k), Y = Math.round(y * k), R = Math.round((x + fw) * k), B = Math.round((y + fh) * k), sw = sheet.width / COLS, sh = sheet.height / 4;
    if (shown < 0) { ctx.clearRect(0, 0, w, canvas.height); ctx.drawImage(couch, 0, -TOP * k, w, couch.height * k); }
    ctx.clearRect(X, Y, R - X, B - Y); ctx.drawImage(sheet, n % COLS * sw, Math.floor(n / COLS) * sh, sw, sh, X, Y, R - X, B - Y); shown = n;
  }
  function tick() {
    clearTimeout(timer); timer = 0; if (!sheet || !seen || document.hidden) return;
    if (calm.matches) return draw(15);
    const [frames, fps] = MOVES[move]; draw(frames[i]);
    if (++i >= frames.length) { i = 0; move = speaking ? 'hello' : move === 'sway' && ++plays % 3 === 0 ? 'cheer' : 'sway'; }
    timer = setTimeout(tick, 1000 / fps);
  }
  const act = name => { move = name; i = 0; tick(); };

  /* ---------- the voice ---------- */
  let audio, speaking = false, next = 0;
  const voice = () => audio || (audio = Object.assign(new Audio(), { preload: 'auto', src: DIR + 'hello.mp3' + V, onended: hush }));
  function hush() { clearTimeout(next); if (audio) audio.pause(); speaking = false; hx.classList.remove('is-speaking'); say(0); }
  function speak() {
    if (speaking) return hush();
    const a = voice(); a.currentTime = 0;
    a.play().then(() => { speaking = true; hx.classList.add('is-speaking', 'is-saying'); say(0); act('hello'); next = setTimeout(() => say(1), BREAD * 1000); }).catch(() => {});
  }
  const BREAD = 3.05; // seconds into hello.mp3 where "Want some bread?" starts
  hx.addEventListener('click', speak);
  hx.addEventListener('pointerenter', voice, { once: true });

  /* ---------- arriving: after the page itself, and after the opening if there is one ---------- */
  const picture = src => new Promise((ok, no) => { const p = new Image(); p.onload = () => p.decode().then(() => ok(p), () => ok(p)); p.onerror = no; p.src = DIR + src + V; });
  async function arrive() {
    say(0); place(); phone.addEventListener('change', () => { place(); shown = -1; });
    [couch, sheet] = await Promise.all([picture('couch.webp'), picture(phone.matches ? 'guide-s.webp' : 'guide.webp')]);
    draw(calm.matches ? 15 : 0); hx.classList.add('is-in');
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen && speaking) hush(); tick(); }).observe(hx);
    document.addEventListener('visibilitychange', () => { if (document.hidden && speaking) hush(); tick(); });
    new ResizeObserver(() => { const n = shown; shown = -1; if (n >= 0) draw(n); }).observe(hx);
    new MutationObserver(() => say(line)).observe(root, { attributes: true, attributeFilter: ['data-language'] });
    setTimeout(greet, 900);
  }
  function greet() { hx.classList.add('is-saying'); if (window.guideVoice && window.guideVoice.on) speak(); else act('hello'); }
  const start = () => root.classList.contains('xmas-door') ? addEventListener('xmas-door:done', () => arrive().catch(() => hx.remove()), { once: true }) : arrive().catch(() => hx.remove());
  const idle = () => (window.requestIdleCallback || setTimeout)(start, { timeout: 1500 });
  document.readyState === 'complete' ? idle() : addEventListener('load', idle, { once: true });
})();
