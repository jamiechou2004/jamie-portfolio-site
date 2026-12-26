/* The Christmas opening (Dec 2026), only on the homepage: Santa drops a present, the guide calls from inside, the visitor opens it, and he jumps out and asks what to do first.
   Chat with him, help him put the lights back on the tree, or go straight in; every way ends at his door, and the door opens onto the homepage.
   Loaded in <head> right after xmas.js: it needs html.xmas, so it stops on the same day as the hats.
   Once per tab session. Not shown when the visitor comes from another page of this site, follows a #link, is on a phone, or prefers reduced motion.
   ?door=1 shows it again, ?door=0 never. While it is up <html> has the class "xmas-door"; when it is gone, window gets "xmas-door:done".
   That first click on the present is also what lets browsers play sound: music, effects and his voice are in xmas-door-sound.js.
   To remove for good: delete this file, xmas-door-sound.js, xmas-door.css and assets/xmas/door, and the two tags in index.html. */
(() => {
  'use strict';
  const html = document.documentElement, KEY = 'xmas-door', ask = new URLSearchParams(location.search).get('door');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false; try { seen = !!sessionStorage.getItem(KEY); } catch {}
  let inside = false; try { inside = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch {}
  const phone = matchMedia('(max-width: 700px)').matches; // Jamie: computers only, phones go straight to the homepage
  if (!html.classList.contains('xmas') || calm || phone || ask === '0' || (ask !== '1' && (seen || inside || location.hash))) return;
  try { sessionStorage.setItem(KEY, '1'); } catch {}

  /* ---------- words ---------- */
  // English only, whatever language the site is in (Jamie, 2026-12-25)
  const TEXT = {
    box: 'Hello? I\'m in the box!', open: 'Open the box',
    tickle: 'Hey! That tickles!', snow: 'Ha! Snowball!', sorry: 'Oops. Sorry, snowman.', back: 'He threw one back!', miss: 'Aww, missed it.', cold: 'Um, hello? It\'s cold out here.',
    hello: 'Phew! Made it! What shall we do first?',
    chat: 'Chat with me', play: 'Light the tree', enter: 'Come on in',
    game: 'Santa dropped our lights! Help me catch five: move left and right.',
    bread: 'Mmm. Bread.',
    won: 'We did it! Come in, it\'s warm.',
  };

  /* ---------- the page around it ---------- */
  html.classList.add('xmas-door');
  const root = document.createElement('div');
  root.className = 'xd'; root.dataset.phase = 'story'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('translate', 'no'); root.setAttribute('aria-label', 'Christmas opening'); root.lang = 'en';
  root.innerHTML = '<canvas aria-hidden="true"></canvas><div class="xd-box" data-on="false"><p class="xd-line" aria-live="polite"></p><div class="xd-menu" data-on="false"></div><div class="xd-score" aria-hidden="true"></div></div><div class="xd-tools"><button type="button" class="xd-sound" data-do="sound" aria-pressed="true" aria-label="Sound"><svg viewBox="0 0 13 11" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="M0 3h3v5H0zM3 2h1v7H3zM4 1h1v9H4zM5 0h1v11H5z"/><path class="xd-waves" d="M8 4h1v3H8zM10 2h1v7h-1zM12 0h1v11h-1z"/><path class="xd-mute" d="M8 3h1v1H8zM9 4h1v1H9zM10 5h1v1h-1zM11 4h1v1h-1zM12 3h1v1h-1zM9 6h1v1H9zM8 7h1v1H8zM11 6h1v1h-1zM12 7h1v1h-1z"/></svg></button><button type="button" class="xd-skip" data-do="skip">Skip</button></div>';
  html.append(root);
  const $ = s => root.querySelector(s), view = $('canvas'), out = view.getContext('2d'), low = document.createElement('canvas'), g = low.getContext('2d');
  const box = $('.xd-box'), line = $('.xd-line'), menu = $('.xd-menu'), score = $('.xd-score'), tools = $('.xd-tools'), ear = $('.xd-sound');
  score.innerHTML = '<span></span>'.repeat(5);

  /* ---------- sound: a file of its own; everything here works without it ---------- */
  const MUTE = 'xmas-door-mute'; let snd = null, touched = false, quiet = false; try { quiet = localStorage.getItem(MUTE) === '1'; } catch {}
  const fx = (n, k) => snd?.fx(n, k), voice = (n, cut) => snd?.say(n, cut);
  const file = document.createElement('script'); file.src = '/xmas-door-sound.js?v=1';
  file.onload = () => { snd = window.xmasDoorSound; snd.mute(quiet); if (over) snd.end(true); else snd.wake(); }; document.head.append(file);
  const wake = () => { touched = true; snd?.wake(); };
  addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true);

  /* ---------- pictures ---------- */
  const BITS = { door: [0, 0, 27, 50], sleigh0: [28, 0, 82, 30], sleigh1: [111, 0, 82, 30], bulb0: [194, 0, 9, 12], bulb1: [204, 0, 9, 12], bulb2: [214, 0, 9, 12], bulb3: [224, 0, 9, 12], bulb4: [234, 0, 9, 12], moon: [244, 0, 46, 46], star: [0, 51, 17, 17], staroff: [18, 51, 17, 17], snowman: [36, 51, 36, 60], hat: [73, 51, 36, 60] };
  const TOYS = { loaf0: [0, 48, 37, 13], crumbs: [114, 48, 25, 6], box: [185, 48, 36, 37], boxopen: [222, 48, 36, 37], lid: [259, 48, 35, 11] };
  const POSES = ['walk1', 'walk2', 'stand', 'left', 'right', 'blink', 'eat1', 'eat2', 'shock', 'joy1', 'joy2', 'hold'];
  [...score.children].forEach((el, i) => { el.style.backgroundPosition = `${-3 * BITS[`bulb${i}`][0]}px 0`; el.style.backgroundSize = '900px auto'; });
  let land, bits, toys;
  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const late = new Promise((_, no) => setTimeout(no, 6000)); // a slow line never keeps anyone outside
  Promise.race([late, Promise.all([load('/assets/xmas/door/land.webp?v=2'), load('/assets/xmas/door/bits.webp?v=2'), load('/assets/tv/xmas-sprites.webp')])])
    .then(p => { [land, bits, toys] = p; begin(); }, () => finish());

  /* ---------- size: one art pixel is always a whole number of screen pixels ---------- */
  const G = 130, LAND = 320, FEET = 16, TREE = -50, DOOR = 34, LEFT = -30, SPOT = 4; // G: the house's ground line in land.webp; x is counted from the middle of the scene
  let W = 0, H = 0, px = 1, ox = 0, gy = 0, sky = null, flakes = [], stars = [];
  function fit() {
    const dpr = devicePixelRatio || 1, w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr), s = Math.max(1, Math.floor(Math.min(w / 166, h / 176)));
    W = Math.ceil(w / s); H = Math.ceil(h / s); px = s / dpr; ox = Math.round(W / 2);
    for (const c of [view, low]) { c.width = W; c.height = H; } view.style.width = `${W * px}px`; view.style.height = `${H * px}px`;
    if (phase !== 'game') gy = Math.max(104, H - Math.ceil((innerHeight - box.getBoundingClientRect().top) / px) - FEET - 5);
    paintSky();
    flakes = Array.from({ length: Math.min(150, Math.round(W * H / 620)) }, (_, i) => ({ x: chance(i) * W, y: chance(i, 1) * H, v: 9 + 16 * chance(i, 2), w: i % 5 ? 1 : 2, p: i }));
    stars = Array.from({ length: Math.round(W * gy / 900) }, (_, i) => ({ x: Math.floor(chance(i, 5) * W), y: Math.floor(chance(i, 6) ** 1.4 * (gy - 60)), p: i * 1.9 }));
  }
  const chance = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], clamp = v => Math.max(0, Math.min(1, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  function paintSky() {
    const c = ['#131a3f', '#17264f', '#1f3264', '#2c447c', '#3f5a96'].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))), im = g.createImageData(W, H), end = gy - 30;
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) { const v = clamp(y / end) * (c.length - 1), n = Math.min(c.length - 1, Math.floor(v + BAYER[y % 4 * 4 + x % 4] / 16 * .8)); im.data.set(c[n], i); im.data[i + 3] = 255; }
    sky = document.createElement('canvas'); sky.width = W; sky.height = H; sky.getContext('2d').putImageData(im, 0, 0);
  }

  /* ---------- drawing ---------- */
  const X = x => ox + Math.round(x), Y = y => gy + Math.round(y);
  const dot = (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(X(x), Y(y), w, h); };
  const bit = (n, x, y) => { const [a, b, w, h] = BITS[n]; g.drawImage(bits, a, b, w, h, X(x), Y(y), w, h); };
  const toy = (n, x, y) => { const [a, b, w, h] = TOYS[n]; g.drawImage(toys, a, b, w, h, X(x), Y(y), w, h); };
  function guide(pose, x, y, lift = 0, flip = false) {
    const wide = Math.max(4, 10 - Math.floor(lift / 6)); dot('#8fa6dc', x - wide, y - 1, wide * 2 + 1, 2); dot('#8fa6dc', x - wide + 3, y + 1, wide * 2 - 5, 1);
    g.save(); g.translate(X(x), Y(y - lift) - 46); if (flip) g.scale(-1, 1); g.drawImage(toys, POSES.indexOf(pose) * 40, 0, 40, 48, -20, 0, 40, 48); g.restore();
  }
  const GLASS = ['#ff6b57', '#ffd45e', '#6fc0ff', '#7ed48a', '#ff9ad0'];
  // which bulbs come on with each light caught, from the bottom of the tree up
  const BRANCH = [[[-72, -15], [-64, -18], [-55, -14], [-46, -18], [-37, -15], [-29, -17]], [[-67, -31], [-58, -34], [-49, -30], [-40, -34], [-33, -29]], [[-62, -48], [-53, -45], [-45, -49], [-38, -44]], [[-57, -63], [-49, -60], [-43, -65]], [[-52, -76], [-47, -81]]];
  const EAVES = [[-7, -44], [1, -43], [9, -45], [57, -46], [65, -43], [73, -43]];
  let phase = 'story', now = 0, since = 0, lit = 0, door = 0, bitsOfSnow = [], balls = [], flying = [], hop = 0, look = '', snowman = { t: -9, hits: 0 }, ouch = 0;
  const who = { x: SPOT, y: FEET, pose: 'stand', lift: 0, flip: false, shown: false };
  const puff = (x, y, n = 8, c = ['#f3f7ff', '#cfdcfa']) => { for (let i = 0; i < n; i++) { const a = Math.PI * (1.08 + .84 * (i + .5) / n), v = 26 + 34 * chance(i, now * 9); bitsOfSnow.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, c: c[i % c.length] }); } };

  function scene(t, dt) {
    g.drawImage(sky, 0, 0);
    for (const s of stars) { g.fillStyle = Math.sin(t * 1.3 + s.p) > -.5 ? '#dfe8ff' : '#6f8bc6'; g.fillRect(s.x, s.y, 1, 1); }
    const moon = W > 220 ? [-Math.min(W / 2 - 14, 150), -gy + 12] : [6, Math.max(-gy + 24, -190)]; bit('moon', ...moon);
    if (phase === 'story') sleigh(flight(t));
    g.drawImage(land, ox - LAND, gy - G);
    if (H > gy - G + land.height) { g.fillStyle = '#b4c5ef'; g.fillRect(0, gy - G + land.height, W, H); }
    for (let i = 0; i < 4; i++) { const k = (t * .22 + i / 4) % 1, r = 2 + Math.round(k * 4); g.globalAlpha = .75 * (1 - k); dot('#c3cff0', 61 + Math.sin(k * 5 + i) * 4 + k * 9 - r / 2, -122 - k * 34, r, r); g.globalAlpha = 1; }
    const wob = t - snowman.t < .5 ? Math.round(Math.sin((t - snowman.t) * 40)) : 0, up = t - snowman.t < .6 ? Math.round(18 * Math.sin((t - snowman.t) / .6 * Math.PI)) : 0; dot('#a9bbe8', 98, 6, 21, 2); bit('snowman', 90 + wob, -50); bit('hat', 90 + wob, -50 - up);
    EAVES.forEach(([x, y], i) => bulb(x, y, i, Math.sin(t * 2 + i * 2.4) > -.4));
    BRANCH.forEach((row, n) => row.forEach(([x, y], i) => bulb(x, y, i + n, n < lit && Math.sin(t * 2.2 + i * 1.7 + n) > -.75)));
    bit(lit === 5 ? 'star' : 'staroff', TREE - 8, -103);
    if (door < 1) { const w = Math.max(3, Math.round(27 * (1 - door))); const [a, b, , h] = BITS.door; g.drawImage(bits, a, b, 27, h, X(21), Y(-50), w, h); }
  }
  function bulb(x, y, i, on) { if (on) { g.globalAlpha = .28; dot(GLASS[i % 5], x - 2, y - 1, 6, 4); dot(GLASS[i % 5], x - 1, y - 2, 4, 6); g.globalAlpha = 1; dot(GLASS[i % 5], x - 1, y - 1, 3, 3); dot('#fffaf0', x - 1, y - 1); } else dot('#51608c', x, y, 2, 2); }
  function sleigh(s) { if (!s) return; const n = Math.floor(now * 7) % 2; g.save(); if (s.back) { g.translate(X(s.x) + 82, 0); g.scale(-1, 1); g.translate(-X(s.x), 0); } bit(`sleigh${n}`, s.x, s.y + (n ? 1 : 0)); g.restore(); for (let i = 1; i < 6; i++) dot(i % 2 ? '#ffd45e' : '#fff3c0', s.x + (s.back ? -i * 7 : 80 + i * 7), s.y + 26 + Math.sin(now * 6 + i) * 3); }
  function overlay(t, dt) {
    for (const b of balls) { b.t += dt; const k = Math.min(1, b.t / (b.back ? .6 : .42)); dot('#f3f7ff', b.x0 + (b.x1 - b.x0) * k - 1, b.y0 + (b.y1 - b.y0) * k - 26 * Math.sin(k * Math.PI) - 1, 4, 4); if (k === 1) { b.done = true; puff(b.x1, b.y1, 9); fx('splat'); landed(b); } }
    balls = balls.filter(b => !b.done);
    for (const f of flying) { f.t += dt; const k = ease(f.t / .6), to = BRANCH[f.n][1]; bit(`bulb${f.c}`, f.x + (to[0] - f.x) * k - 4, f.y + (to[1] - f.y) * k - 30 * Math.sin(k * Math.PI)); if (f.t >= .6) { f.done = true; lit = Math.max(lit, f.n + 1); sparks(to[0], to[1]); } }
    flying = flying.filter(f => !f.done);
    for (const p of bitsOfSnow) { p.t += dt; p.vy += 120 * dt; p.x += p.vx * dt; p.y += p.vy * dt; dot(p.c, p.x, p.y, p.t < .25 ? 2 : 1, p.t < .25 ? 2 : 1); }
    bitsOfSnow = bitsOfSnow.filter(p => p.t < .6);
    for (const f of flakes) { const y = (f.y + t * f.v) % (H + 4) - 2, x = (f.x + Math.sin(t * .8 + f.p) * 5 - t * 3 + W * 99) % W; g.fillStyle = f.w > 1 ? '#fff' : '#cfdcfa'; g.fillRect(Math.floor(x), Math.floor(y), f.w, f.w); }
  }
  // a snowball has arrived: on the snowman, who takes two and then throws one back, or on the guide
  function landed(b) {
    if (b.back) { ouch = .9; look = ''; quip('back'); return; }
    if (Math.abs(b.x1 - 108) > 14 || b.y1 < -48 || b.y1 > 8) return;
    snowman.t = now; snowman.hits++;
    if (snowman.hits % 3) { voice('sorry'); quip('sorry'); } else setTimeout(() => { if (over || phase !== 'ask' && phase !== 'won') return; fx('toss'); balls.push({ x0: 94, y0: -20, x1: who.x, y1: FEET - 26, t: 0, back: true }); }, 450);
  }
  const sparks = (x, y) => puff(x, y, 10, GLASS);

  /* ---------- the story ---------- */
  const SPEED = 150, drop = () => (W / 2 + 14 - (LEFT - 72)) / SPEED;
  const flight = t => ({ x: W / 2 + 14 - t * SPEED, y: -gy + (H > 260 ? gy - 158 : 14) + 7 * Math.sin(t * 1.9) });
  const BOXY = FEET - 37, FALL = .62;
  function story(t) {
    const d = drop(), a = t - d, y0 = flight(d).y + 16;
    if (!story.bells) { story.bells = true; fx('bells'); }
    if (a < 0) return; if (!story.fall) { story.fall = true; fx('fall'); }
    if (a < FALL) toy('box', LEFT - 18, y0 + (BOXY - y0) * (a / FALL) ** 2); else land2();
  }
  function land2() { set('box'); puff(LEFT - 12, FEET - 2, 9); puff(LEFT + 12, FEET - 2, 9); fx('thud'); }
  // the present waits, and every now and then he bangs on the lid; after a while he gets out by himself
  let banged = -1;
  function boxed(t) {
    const a = t - since, k = (a - .45) % 1.7, n = Math.floor((a - .45) / 1.7), on = a > .45 && k < .42;
    if (on && n !== banged) { banged = n; fx('rattle'); if (n === 0) { say(TEXT.box, ['open']); voice('box'); } }
    toy('box', LEFT - 18 + (on ? [0, 1, 0, -1][Math.floor(k * 24) % 4] : 0), BOXY - (a < .2 ? Math.round(4 * Math.sin(a / .2 * Math.PI)) : on ? Math.round(3 * Math.abs(Math.sin(k / .42 * Math.PI * 2))) : 0));
    if (a > 14) open();
  }
  function open() { if (phase !== 'box') return; clearInterval(typing); box.dataset.on = 'false'; menu.dataset.on = 'false'; set('open'); sparks(LEFT, BOXY + 8); who.shown = true; fx('open'); }
  function opening(a) {
    const k = clamp(a / .62), l = clamp(a / .7); toy('boxopen', LEFT - 18, BOXY);
    if (l < 1) toy('lid', LEFT - 18 - 26 * l, BOXY + 4 - 70 * l + 100 * l * l);
    who.x = LEFT + (SPOT - LEFT) * k; who.lift = 34 * Math.sin(Math.PI * (.18 + .82 * k)) * (k < 1 ? 1 : 0); who.pose = k < 1 ? 'joy2' : 'joy1';
    if (k === 1 && !opening.done) { opening.done = true; puff(SPOT, FEET - 1, 6); fx('thud'); }
    if (a > .85) choose();
  }

  /* ---------- the box: he types, then the choices appear ---------- */
  let typing = 0;
  function say(text, menuKeys, quick) {
    clearInterval(typing);
    const words = text; let n = quick ? words.length : 0;
    const draw = () => { line.textContent = words.slice(0, n); const rest = document.createElement('i'); rest.setAttribute('aria-hidden', 'true'); rest.textContent = words.slice(n); line.append(rest); };
    box.dataset.on = 'true'; line.setAttribute('aria-label', words); draw();
    if (menuKeys) { menu.replaceChildren(...menuKeys.map(k => { const b = document.createElement('button'); b.type = 'button'; b.dataset.do = k; b.textContent = TEXT[k]; return b; })); menu.dataset.on = String(!!quick); if (quick) point(menu.firstChild, false); }
    if (n < words.length) typing = setInterval(() => { n++; draw(); if (n >= words.length) { clearInterval(typing); if (menu.dataset.on === 'false' && phase !== 'game') { menu.dataset.on = 'true'; point(menu.firstChild, true); } } }, 26);
  }
  function point(b, focus) { if (!b) return; for (const o of menu.children) o.dataset.at = String(o === b); look = b.dataset.do; if (focus) b.focus({ preventScroll: true }); }
  // a passing remark: the words change for a moment, the choices stay
  let remark = 0, stirred = 0, grumbled = false;
  function quip(k) { if (menu.dataset.on !== 'true') return; clearTimeout(remark); const back = phase === 'won' ? TEXT.won : TEXT.hello; say(TEXT[k], null, true); remark = setTimeout(() => { if (!over && (phase === 'ask' || phase === 'won')) say(back, null, true); }, 2300); }
  function choose() { set('ask'); stirred = now; snd?.music(); voice('hello'); who.shown = true; who.x = SPOT; who.y = FEET; who.lift = 0; say(TEXT.hello, ['chat', 'play', 'enter']); }
  function set(p) { phase = p; since = now; root.dataset.phase = p; }
  function idle(t) {
    if (phase === 'ask' && !grumbled && t - stirred > 11) { grumbled = true; voice('cold'); quip('cold'); }
    const shiver = grumbled && t - stirred > 11 && t - stirred < 13.6; if (phase === 'ask') who.x = SPOT + (shiver ? Math.floor(t * 20) % 2 : 0);
    ouch = Math.max(0, ouch - 1 / 30); if (ouch) { who.pose = 'shock'; who.lift = 0; return; }
    const k = t % 3.4; who.flip = false; who.lift = 0;
    if (hop > 0) { who.lift = 16 * Math.sin(Math.PI * (1 - hop / .4)); who.pose = 'joy2'; return; }
    if (phase === 'won' && t - since < 2.6) { who.lift = 10 * Math.abs(Math.sin((t - since) * 7)); who.pose = Math.floor(t * 5) % 2 ? 'joy1' : 'joy2'; return; }
    who.pose = k > 3.2 ? 'blink' : look === 'play' ? 'left' : look === 'enter' ? 'right' : k > 1.6 && k < 2.3 ? 'joy1' : 'stand';
  }

  /* ---------- the game: five lights, one of them is bread ---------- */
  let want = SPOT, items = [], dropAt = 0, sent = 0, caught = 0, santa = null, eating = 0, keysDown = 0, told = 0, missed = -9;
  const reach = () => Math.min(W / 2 - 16, 124);
  function play() { clearTimeout(remark); set('game'); snd?.music(); voice('game'); fx('bells'); missed = -9; items = []; sent = 0; caught = 0; lit = 0; want = who.x; keysDown = 0; santa = { x: W / 2 + 10, y: -gy + (H > 260 ? gy - 158 : 6), back: false }; dropAt = now + 1; for (const s of score.children) s.dataset.on = 'false'; menu.dataset.on = 'false'; say(TEXT.game); root.focus?.({ preventScroll: true }); }
  function game(t, dt) {
    const r = reach(), sack = santa.x + (santa.back ? 10 : 72);
    santa.x += (santa.back ? 1 : -1) * dt * (r < 90 ? 62 : 88); if (!santa.back && sack < -r + 4) { santa.back = true; santa.x += 62; } else if (santa.back && sack > r - 4) { santa.back = false; santa.x -= 62; }
    sleigh(santa);
    if (caught + flying.length < 5 && t > dropAt && Math.abs(sack) < r && items.length < 3) { const bread = sent === 2 || sent > 8 && sent % 6 === 2; items.push({ x: sack, y: santa.y + 24, bread, n: sent % 5, p: sent }); sent++; dropAt = t + 1.35; }
    if (keysDown) want = who.x + keysDown * 40; want = Math.max(-r, Math.min(r, want));
    const gap = want - who.x, go = Math.sign(gap) * Math.min(Math.abs(gap), 150 * dt); who.x += go; eating = Math.max(0, eating - dt);
    const moving = Math.abs(gap) > 2; if (moving) who.flip = gap > 0; who.lift = hop > 0 ? 9 * Math.sin(Math.PI * (1 - hop / .4)) : 0;
    who.pose = hop > 0 ? 'joy1' : moving ? (Math.floor(t * 9) % 2 ? 'walk1' : 'walk2') : eating ? (Math.floor(t * 6) % 2 ? 'eat1' : 'eat2') : 'stand';
    for (const i of items) {
      i.y += dt * (H > 260 ? 58 : 50); const x = i.x + Math.sin(i.y * .06 + i.p) * 5;
      if (Math.abs(x - who.x) < 19 && i.y > FEET - 42 && i.y < FEET - 8) {
        i.done = true; hop = .4;
        if (i.bread) { eating = 1.6; hop = 0; told = t; say(TEXT.bread, null, true); fx('munch'); voice('bread'); puff(x, i.y, 6, ['#eeb566', '#ffe3ab']); }
        else { fx('catch', caught); const slot = score.children[caught]; slot.dataset.on = 'true'; slot.style.backgroundPosition = `${-3 * BITS[`bulb${i.n}`][0]}px 0`; flying.push({ n: caught++, c: i.n, x, y: i.y, t: 0 }); }
      } else if (i.y > FEET - 6) { i.done = true; puff(x, FEET - 1, 7); fx('miss'); if (t - missed > 6) { missed = told = t; voice('miss', false); say(TEXT.miss, null, true); } }
      else if (i.bread) toy('loaf0', x - 18, i.y - 6); else bit(`bulb${i.n}`, x - 4, i.y - 6);
    }
    items = items.filter(i => !i.done);
    if (told && t - told > 2) { told = 0; say(TEXT.game, null, true); }
    if (lit === 5) { told = 0; santa = null; items = []; set('won'); say(TEXT.won, ['enter', 'chat']); fx('win'); voice('won'); for (let i = 0; i < 4; i++) sparks(TREE + (i - 1.5) * 14, -60 + i * 9); }
  }

  /* ---------- in through the door ---------- */
  let goal = 'enter', from = null;
  function leave(kind) { if (phase === 'enter' || phase === 'out') return; goal = kind; clearTimeout(remark); fx('steps'); if (kind !== 'chat') voice('enter'); else if (!window.guideVoice?.on) voice('chat'); from = { x: who.x, y: who.y }; clearInterval(typing); box.dataset.on = 'false'; menu.dataset.on = 'false'; tools.hidden = true; set('enter'); }
  const WALK = .75, IN = 1.25, ZOOM = 2.05;
  function enter(t) {
    const a = t - since; if (a > .3 && !door) fx('door'); door = Math.floor(clamp((a - .3) / .35) * 4) / 4;
    if (a < WALK) { const k = a / WALK; who.x = from.x + (DOOR - from.x) * k; who.y = from.y + (3 - from.y) * ease(k); who.flip = DOOR > from.x; who.pose = Math.floor(a * 9) % 2 ? 'walk1' : 'walk2'; who.lift = 0; }
    else { who.y = 0; who.x = DOOR + 34 * clamp((a - WALK) / (IN - WALK)); who.flip = true; who.pose = Math.floor(a * 9) % 2 ? 'walk1' : 'walk2'; }
  }
  // cells of the picture fall away in an ordered pattern, from the middle out, and the homepage is behind them
  function dissolve(k, pale) {
    const C = 5; if (pale) { out.fillStyle = '#fffdf6'; out.fillRect(0, 0, W, H); } else out.drawImage(low, 0, 0);
    const far = Math.hypot(W / 2, H / 2);
    for (let y = 0; y < H; y += C) for (let x = 0; x < W; x += C) { const v = BAYER[(y / C) % 4 * 4 + (x / C) % 4] / 16; if (Math.hypot(x - W / 2, y - H / 2) / far * .6 + v * .4 < k * 1.02) out.clearRect(x, y, C, C); }
  }
  let gone = 0, pale = true;
  function reveal(white) { if (phase === 'out') return; if (!land) return finish(); // skipped before the pictures arrived
    pale = white; clearTimeout(remark); snd?.end(!white); set('out'); root.style.background = 'none'; html.classList.add('xmas-door-leaving'); box.dataset.on = 'false'; tools.hidden = true; root.style.pointerEvents = 'none'; gone = now + .15; if (goal === 'chat') openChat(); }
  function openChat() { // the same steps a visitor would take: tap the guide's capsule, then "Ask me"
    const start = () => {
      const talk = document.querySelector('.hf-talk'), pill = document.querySelector('.hf-pill-ask'), sub = document.querySelector('.hf-sub'); if (!talk || !pill || pill.hidden) return;
      if (talk.getAttribute('aria-expanded') !== 'true') talk.click();
      let tries = 0; const wait = setInterval(() => { if (!sub.hidden) { clearInterval(wait); pill.click(); } else if (++tries > 60) clearInterval(wait); }, 50);
    };
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
  }
  let over = false;
  function finish() { if (over) return; over = true; snd?.end(true); removeEventListener('pointerdown', wake, true); removeEventListener('keydown', wake, true); cancelAnimationFrame(raf); clearInterval(typing); root.remove(); removeEventListener('resize', fit); removeEventListener('keydown', key, true); removeEventListener('keyup', keyup, true); html.classList.remove('xmas-door', 'xmas-door-leaving'); window.dispatchEvent(new Event('xmas-door:done')); }

  /* ---------- the clock ---------- */
  let raf = 0, last = 0;
  function begin() { if (over) return; words(); fit(); addEventListener('resize', fit); last = performance.now(); raf = requestAnimationFrame(frame); document.fonts?.ready.then(() => { if (phase === 'story') fit(); }); }
  function frame(ms) {
    raf = requestAnimationFrame(frame); const dt = Math.min(.1, (ms - last) / 1000); if (dt < .028) return; last = ms; now += dt; hop = Math.max(0, hop - dt);
    if (phase === 'out') { const k = (now - gone) / .7; if (k >= 1) return finish(); dissolve(Math.max(0, k), pale); return; }
    scene(now, dt);
    if (phase === 'story') story(now); else if (phase === 'box') boxed(now); else if (phase === 'open') opening(now - since); else toy('boxopen', LEFT - 18, BOXY);
    if (phase === 'ask' || phase === 'won') idle(now); else if (phase === 'game') game(now, dt); else if (phase === 'enter') enter(now);
    if (who.shown) { const deep = phase === 'enter' && now - since >= WALK; if (deep) { g.save(); g.beginPath(); g.rect(X(21), Y(-50), 27, 51); g.clip(); } guide(who.pose, who.x, who.y, who.lift, who.flip); if (deep) g.restore(); }
    overlay(now, dt);
    out.imageSmoothingEnabled = false;
    if (phase === 'enter' && now - since > IN) {
      const k = clamp((now - since - IN) / (ZOOM - IN)), z = Math.exp(k * k * Math.log(Math.max(W / 14, H / 26))), cx = X(DOOR), cy = Y(-23), w = W / z, h = H / z;
      out.drawImage(low, cx + (0 - cx) / z, cy + (0 - cy) / z, w, h, 0, 0, W, H); if (k > .8) { out.globalAlpha = Math.ceil((k - .8) / .2 * 4) / 4; out.fillStyle = '#fffdf6'; out.fillRect(0, 0, W, H); out.globalAlpha = 1; } if (k === 1) reveal(true);
    } else out.drawImage(low, 0, 0);
  }

  /* ---------- hands ---------- */
  function words() { // the box takes its full size, unseen, so the ground can be laid above it
    say(TEXT.hello, ['chat', 'play', 'enter'], true); box.dataset.on = 'false'; menu.dataset.on = 'false';
  }
  const hear = () => { ear.setAttribute('aria-pressed', String(!quiet)); ear.setAttribute('aria-label', quiet ? 'Turn sound on' : 'Turn sound off'); }; hear();
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset.do;
    if (d === 'skip') { goal = 'enter'; reveal(false); }
    else if (d === 'sound') { quiet = !quiet; try { localStorage.setItem(MUTE, quiet ? '1' : '0'); } catch {} hear(); snd?.mute(quiet); if (!quiet) fx('pick'); if (e.detail) b.blur(); }
    else if (d === 'open') open();
    else if (d === 'play') { fx('pick'); play(); } else if (d) leave(d);
  });
  menu.addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b) { if (b.dataset.at !== 'true') fx('point'); stirred = now; point(b, false); } });
  menu.addEventListener('focusin', e => point(e.target, false));
  let thrown = false;
  const at = e => [(e.clientX - view.getBoundingClientRect().left) / px - ox, (e.clientY - view.getBoundingClientRect().top) / px - gy];
  root.addEventListener('pointermove', e => { if (phase === 'game') want = at(e)[0]; });
  root.addEventListener('pointerdown', e => {
    stirred = now; if (e.target.closest('button,.xd-box') && phase !== 'game') return; const [x, y] = at(e);
    if (phase === 'game') { want = x; return; }
    if (phase === 'story') { if (land && now > .3) land2(); return; }
    if (phase === 'box') { open(); return; } // anywhere will do // a tap hurries the story along
    if (phase !== 'ask' && phase !== 'won') return;
    if (Math.abs(x - who.x) < 18 && y > FEET - 48 && y < FEET + 4) { hop = .4; fx('hop'); voice('tickle'); quip('tickle'); return; } // poke him and he hops; anywhere else he throws a snowball there
    look = ''; if (balls.length > 3) return; fx('toss'); if (!thrown && Math.abs(x - 108) > 14) { thrown = true; voice('snow'); quip('snow'); }
    balls.push({ x0: who.x, y0: FEET - 24, x1: x, y1: Math.min(y, H - gy - 4), t: 0 });
  });
  function key(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); goal = 'enter'; reveal(false); return; }
    if (phase === 'game' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); keysDown = e.key === 'ArrowLeft' ? -1 : 1; return; }
    if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && menu.dataset.on === 'true') { e.preventDefault(); const all = [...menu.children], i = all.findIndex(b => b.dataset.at === 'true'); fx('point'); stirred = now; point(all[(i + (e.key === 'ArrowDown' ? 1 : all.length - 1)) % all.length], true); return; }
    if (e.key === 'Tab') { const all = [...root.querySelectorAll('button')].filter(b => b.offsetParent && getComputedStyle(b).visibility !== 'hidden'); if (!all.length) return; e.preventDefault(); const i = all.indexOf(document.activeElement); all[(i + (e.shiftKey ? all.length - 1 : 1) + all.length) % all.length].focus(); }
  }
  function keyup(e) { if (e.key === 'ArrowLeft' && keysDown < 0 || e.key === 'ArrowRight' && keysDown > 0) { keysDown = 0; want = who.x; } }
  addEventListener('keydown', key, true); addEventListener('keyup', keyup, true);
})();
