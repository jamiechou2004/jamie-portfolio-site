/* "Tap a thought": the guide sits on the floor and plays with building blocks. Flat drawing, all of it vector, on one canvas.
   Two halves of an arch, a bridge and a roof click together into a little house; then he takes it apart and starts again.
   Every block wears the colour of a thought: point at a thought and he looks up at it, read one and its block is the next to go on. */
(() => {
  'use strict';
  const orbit = document.querySelector('[data-orbit]'), box = orbit?.querySelector('.cv-guide'), canvas = box?.querySelector('canvas'); if (!canvas) return;
  const orbs = [...orbit.querySelectorAll('.cv-orb')], modal = document.querySelector('.cv-modal'), c = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const W = 360, H = 236, FLOOR = 216, MID = 180, INK = '#141414', TAU = Math.PI * 2;
  const TINT = { o1: ['#f0a06a', '#e28a50'], o2: ['#cbc8c1', '#b5b1a9'], o3: ['#bba6ea', '#a48cdb'], o4: ['#8fc9a2', '#74b58a'] }, SPARE = ['#f6d3b1', '#ecbf96'];
  const tints = orbs.map(o => o.matches('.sw2-o3') ? TINT.o4 : TINT[['o1', 'o2', 'o3', 'o4'].find(k => o.classList.contains(k))] || SPARE);

  /* ---- small maths ---- */
  const lerp = (a, b, t) => a + (b - a) * t, clamp = t => Math.min(1, Math.max(0, t)), part = (t, a, b) => clamp((t - a) / (b - a));
  const ease = t => t * t * (3 - 2 * t), out = t => 1 - (1 - t) ** 3, back = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

  /* ---- the four blocks: centre of the base when built, size, and how they lie around him ---- */
  const BLOCKS = [
    { kind: 'left', x: MID - 27, y: FLOOR, w: 54, h: 34, lie: { x: 90, y: FLOOR, r: 0 }, side: -1, spin: -1 },
    { kind: 'right', x: MID + 27, y: FLOOR, w: 54, h: 34, lie: { x: 263, y: FLOOR, r: 0 }, side: 1, spin: 1 },
    { kind: 'bridge', x: MID, y: FLOOR - 34, w: 108, h: 26, lie: { x: 32, y: FLOOR - 41, r: Math.PI / 2 }, side: -1, spin: -1 },
    { kind: 'roof', x: MID, y: FLOOR - 60, w: 68, h: 30, lie: { x: 325, y: FLOOR, r: 0 }, side: 1, spin: 1 }
  ];
  function stud(x, y) { c.beginPath(); c.roundRect(x - 7, y - 6, 14, 9, [3, 3, 0, 0]); c.fill(); }
  // Drawn around the middle of the block.
  function block(b, color, x, y, r = 0, sx = 1, sy = 1) {
    const w = b.w, h = b.h; c.save(); c.translate(x, y); c.rotate(r); c.scale(sx, sy); c.translate(-w / 2, -h / 2);
    c.fillStyle = color[1]; if (b.kind !== 'roof') for (let i = 0, n = w / 27; i < n; i++) stud(13.5 + i * 27, 0);
    c.fillStyle = color[0]; c.beginPath();
    if (b.kind === 'left') { c.moveTo(5, 0); c.lineTo(w, 0); c.lineTo(w, 12); c.arcTo(w - 19, 12, w - 19, 31, 19); c.lineTo(w - 19, h); c.lineTo(5, h); c.arcTo(0, h, 0, h - 5, 5); c.lineTo(0, 5); c.arcTo(0, 0, 5, 0, 5); }
    else if (b.kind === 'right') { c.moveTo(w - 5, 0); c.lineTo(0, 0); c.lineTo(0, 12); c.arcTo(19, 12, 19, 31, 19); c.lineTo(19, h); c.lineTo(w - 5, h); c.arcTo(w, h, w, h - 5, 5); c.lineTo(w, 5); c.arcTo(w, 0, w - 5, 0, 5); }
    else if (b.kind === 'bridge') { c.roundRect(0, 0, w, h, 5); }
    else { c.moveTo(4, h); c.arcTo(0, h, 0, h - 4, 4); c.bezierCurveTo(2, 8, 18, 0, w / 2, 0); c.bezierCurveTo(w - 18, 0, w - 2, 8, w, h - 4); c.arcTo(w, h, w - 4, h, 4); }
    c.closePath(); c.fill();
    if (b.kind === 'bridge') { c.fillStyle = color[1]; for (const q of [-27, 0, 27]) { c.beginPath(); c.arc(w / 2 + q, h / 2, 5, 0, TAU); c.fill(); } }
    c.restore();
  }

  /* ---- the guide ---- */
  const REST = { hl: [118, 194], hr: [242, 194], x: 0, y: 0, tilt: 0, sq: 1, look: [0, .3], open: 1, happy: 0 };
  function arm(from, to, bend) {
    const mx = (from[0] + to[0]) / 2, my = (from[1] + to[1]) / 2, dx = to[0] - from[0], dy = to[1] - from[1], l = Math.hypot(dx, dy) || 1, k = Math.max(0, 74 - l) * .55 * bend;
    const q = [mx + dy / l * -k, my + dx / l * k + 4]; c.lineCap = 'round'; c.beginPath(); c.moveTo(...from); c.quadraticCurveTo(...q, ...to);
    c.strokeStyle = '#fff'; c.lineWidth = 16; c.stroke(); c.strokeStyle = INK; c.lineWidth = 12; c.stroke(); // the white edge keeps an arm readable in front of the body
    return Math.atan2(to[1] - q[1], to[0] - q[0]);
  }
  function hand(at, a, inward) {
    c.save(); c.translate(...at); c.rotate(a); c.strokeStyle = '#fff'; c.lineWidth = 2.6; c.lineCap = 'round'; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(3.6, 0, 13, 11.6, 0, 0, TAU); c.fill(); c.fillStyle = INK;
    c.beginPath(); c.ellipse(3, 0, 11, 9.5, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(4, inward * 8.5, 5.5, 4, inward * .5, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(-6.5, -6.6); c.quadraticCurveTo(-3.6, 0, -6.5, 6.6); c.stroke(); c.restore();
  }
  function body(p) {
    const bx = MID + p.x * .35; c.fillStyle = INK;
    c.beginPath(); c.moveTo(bx - 19, 112 + p.y); c.bezierCurveTo(bx - 30, 160, bx - 34, 190, bx - 32, 206); c.quadraticCurveTo(bx, 218, bx + 32, 206); c.bezierCurveTo(bx + 34, 190, bx + 30, 160, bx + 19, 112 + p.y); c.fill();
    for (const s of [-1, 1]) { c.fillStyle = INK; c.beginPath(); c.ellipse(MID + s * 41, FLOOR - 12, 19, 13, s * .12, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.ellipse(MID + s * 41, FLOOR - 13, 14, 8.5, s * .12, .5, Math.PI - .5); c.stroke(); }
  }
  function head(p) {
    c.save(); c.translate(MID + p.x, 133 + p.y); c.rotate(p.tilt); c.scale(1.13 * (2 - p.sq), 1.13 * p.sq); c.fillStyle = INK;
    c.beginPath(); c.moveTo(-56, -50); c.bezierCurveTo(-56, -88, -34, -104, 0, -104); c.bezierCurveTo(34, -104, 56, -88, 56, -50); c.bezierCurveTo(56, -16, 36, -2, 0, -2); c.bezierCurveTo(-36, -2, -56, -16, -56, -50); c.fill();
    const ex = p.look[0] * 13, ey = -47 + p.look[1] * 11; c.fillStyle = c.strokeStyle = '#fff'; c.lineCap = 'round';
    for (const s of [-1, 1]) {
      const x = ex + s * (18 - Math.abs(p.look[0]) * 1.5), wide = 1 - Math.max(0, s * p.look[0]) * .14;
      if (p.happy > .5) { c.lineWidth = 5; c.beginPath(); c.moveTo(x - 8, ey + 4); c.quadraticCurveTo(x, ey - 10, x + 8, ey + 4); c.stroke(); }
      else { const h = Math.max(2.2, 15 * p.open); c.beginPath(); c.roundRect(x - 8.5 * wide, ey - h, 17 * wide, h * 2, 8.5 * wide); c.fill(); }
    }
    c.lineWidth = 2.8; c.beginPath(); c.moveTo(ex - 6, ey + 20); c.quadraticCurveTo(ex, ey + 25 + p.happy * 3, ex + 6, ey + 20); c.stroke(); c.restore();
  }

  /* ---- the game ---- */
  const PLACE = 2.25, CHEER = 2.2, APART = 1.15;
  let phase = 'build', t = 0, n = 0, order = [], next = null, aim = null, clock = 0, gaze = [0, .3], pops = [], seen = false, raf = 0, last = 0;
  const colorOf = k => tints[k] || SPARE;
  // The colour of the next block: the thought just read, then the one under the cursor, then whichever is left.
  function choose() { const left = [0, 1, 2, 3].filter(k => !order.includes(k)); return next !== null && left.includes(next) ? next : aim !== null && left.includes(aim) ? aim : left[0]; }
  let picks = [0, 1, 2, 3];
  function plan() { const first = choose(), left = [0, 1, 2, 3].filter(k => !order.includes(k) && k !== first); picks = [...order, first, ...left]; }

  const done = b => ({ x: b.x, y: b.y - b.h / 2, r: 0 });
  const lying = b => ({ x: b.lie.x, y: b.lie.r ? b.lie.y : b.lie.y - b.h / 2, r: b.lie.r });
  function sides(b, q) { const cs = Math.cos(q.r), sn = Math.sin(q.r), e = b.w / 2 + 3; const a = [q.x - cs * e, q.y - sn * e], z = [q.x + cs * e, q.y + sn * e]; return a[0] <= z[0] ? [a, z] : [z, a]; }
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

  function draw() {
    const scale = canvas.width / W; c.setTransform(scale, 0, 0, scale, 0, 0); c.clearRect(0, 0, W, H);
    const p = { ...REST, look: [...gaze] }, breathe = Math.sin(clock * 2.4), at = BLOCKS.map((b, i) => i < n ? done(b) : lying(b)), sq = BLOCKS.map(() => [1, 1]); let held = -1, grip = 0;
    p.sq = 1 + breathe * .008; const blink = clock % 3.7; if (blink < .14) p.open = Math.abs(blink - .07) / .07;
    if (phase === 'build') {
      const b = BLOCKS[n], u = t / PLACE, from = lying(b), to = done(b), up = { x: MID + b.side * 5, y: to.y - (b.kind === 'roof' ? 24 : 33), r: 0 };
      const reach = ease(part(u, .02, .22)), lift = ease(part(u, .24, .46)), turn = back(part(u, .44, .60)), think = Math.sin(part(u, .60, .76) * Math.PI), press = part(u, .76, .84) ** 2, free = ease(part(u, .90, 1));
      const q = at[n] = { x: lerp(from.x, up.x, lift), y: lerp(from.y, up.y, lift) - Math.sin(lift * Math.PI) * 16, r: from.r * (1 - lift) };
      // He turns it round once to see which way it fits, then pushes it down until it clicks.
      q.r += b.spin * Math.sin(lift * Math.PI) * .25 + (u > .44 ? b.spin * (Math.PI * (b.kind === 'roof' || b.kind === 'bridge' ? 2 : 2)) * (turn - 1) * (u < .60 ? 1 : 0) : 0);
      if (u > .60) q.r = think * .10 * b.spin;
      q.y = lerp(q.y, to.y, press); q.x = lerp(q.x, to.x, u > .60 ? ease(part(u, .62, .78)) : 0);
      const hit = part(u, .84, .99); if (u > .84) { const k = Math.sin(hit * Math.PI * 2.5) * (1 - hit) ** 2; sq[n] = [1 + k * .06, 1 - k * .14]; q.y = to.y + b.h * k * .07; for (let i = 0; i < n; i++) sq[i] = [1 + k * .02, 1 - k * .04]; }
      held = u < .9 ? n : -1; grip = reach * (1 - free);
      const spinning = u > .44 && u < .60, [L, R] = spinning ? [[q.x - 38, q.y + Math.sin(turn * TAU) * 9], [q.x + 38, q.y - Math.sin(turn * TAU) * 9]] : sides(b, q), both = lift;
      const near = b.side < 0 ? 'hl' : 'hr', far = b.side < 0 ? 'hr' : 'hl', nearAt = b.side < 0 ? L : R, farAt = b.side < 0 ? R : L;
      const grab = lift < .5 ? mix(b.side < 0 ? R : L, nearAt, ease(part(lift, 0, .5))) : nearAt;
      p[near] = mix(REST[near], grab, grip); p[far] = mix(REST[far], farAt, both * (1 - free));
      if (u > .84) { const flat = 1 - free; p.hl = mix(REST.hl, [to.x - b.w / 2 - 2, to.y], flat); p.hr = mix(REST.hr, [to.x + b.w / 2 + 2, to.y], flat); }
      const lean = b.side * reach * (1 - lift); p.x = lean * 20; p.tilt = lean * .16 + think * .13 * b.side; p.y = -(b.kind === 'roof' ? 16 : 5) * lift * (1 - press) + 5 * Math.sin(part(u, .76, .94) * Math.PI); p.sq += .05 * Math.sin(part(u, .76, .94) * Math.PI) * -1;
      if (aim === null || u > .7) p.look = mix(p.look, [clamp((q.x - MID) / 110 * .5 + .5) * 2 - 1, .75], Math.min(1, reach * 1.4));
    } else if (phase === 'cheer') {
      const k = out(part(t, 0, .22)) * (1 - ease(part(t, 1.35, 1.65))), wave = Math.sin(t * 13) * 5 * k; p.hl = mix(REST.hl, [92, 78 + wave], k); p.hr = mix(REST.hr, [268, 78 - wave], k);
      p.happy = t > .08 && t < 1.6 ? 1 : 0; p.y = -Math.abs(Math.sin(t * 6.5)) * 7 * k; p.tilt = Math.sin(t * 6.5) * .05 * k; p.look = [0, 0];
    } else {
      // Apart again: one poke from each side and the blocks hop back to where they lay.
      const poke = Math.sin(part(t, 0, .34) * Math.PI); p.hl = mix(REST.hl, [MID - 58, 172], poke); p.hr = mix(REST.hr, [MID + 58, 172], poke); p.look = [0, .7]; p.y = 3 * poke;
      BLOCKS.forEach((b, i) => { const k = ease(part(t, .2 + (3 - i) * .09, .72 + (3 - i) * .09)), a = done(b), z = lying(b); at[i] = { x: lerp(a.x, z.x, k), y: lerp(a.y, z.y, k) - Math.sin(k * Math.PI) * (34 + i * 8), r: lerp(0, z.r, k) + b.side * Math.sin(k * Math.PI) * .5 }; const l = part(t, .72 + (3 - i) * .09, 1.05 + (3 - i) * .03), s = Math.sin(l * Math.PI) * (1 - l); sq[i] = [1 + s * .06, 1 - s * .12]; });
    }
    c.fillStyle = 'rgba(20,20,20,.055)'; c.beginPath(); c.ellipse(MID, FLOOR + 3, 92, 7, 0, 0, TAU); c.fill();
    for (let i = 0; i < 4; i++) if (at[i].y > FLOOR - 60 && i !== held && Math.abs(at[i].x - MID) > 60) { c.beginPath(); c.ellipse(at[i].x, FLOOR + 2, (BLOCKS[i].lie.r ? BLOCKS[i].h : BLOCKS[i].w) * .58, 4, 0, 0, TAU); c.fill(); }
    body(p);
    const bx = MID + p.x * .35, al = arm([bx - 20, 150 + p.y], p.hl, 1), ar = arm([bx + 20, 150 + p.y], p.hr, -1);
    head(p);
    // Bottom row first, so that the studs of a lower block slip into the one above.
    for (let i = 0; i < 4; i++) if (i !== held) block(BLOCKS[i], colorOf(picks[i]), at[i].x, at[i].y, at[i].r, ...sq[i]);
    if (held >= 0) block(BLOCKS[held], colorOf(picks[held]), at[held].x, at[held].y, at[held].r, ...sq[held]);
    hand(p.hl, al, -1); hand(p.hr, ar, 1);
    for (const o of pops) { const k = o.t / .42; c.strokeStyle = o.color; c.lineWidth = 4 * (1 - k); c.lineCap = 'round'; for (const s of [-1, 1]) for (const a of [-.55, 0, .55]) { const r = lerp(10, 26, out(k)), l = 9 * (1 - k), cx = o.x + s * o.w, cs = Math.cos(a) * s, sn = Math.sin(a); c.beginPath(); c.moveTo(cx + cs * r, o.y + sn * r); c.lineTo(cx + cs * (r + l), o.y + sn * (r + l)); c.stroke(); } }
  }

  function advance(dt) {
    clock += dt; const before = t; t += dt; for (const o of pops) o.t += dt; pops = pops.filter(o => o.t < .42);
    let to = [0, .3]; if (aim !== null) { const a = orbs[aim].getBoundingClientRect(), b = canvas.getBoundingClientRect(), dx = a.left + a.width / 2 - b.left - b.width / 2, dy = a.top + a.height / 2 - b.top - b.height * .35, l = Math.hypot(dx, dy) || 1; to = [dx / l, dy / l * 1.1]; }
    gaze = mix(gaze, to, Math.min(1, dt * 10));
    if (phase === 'build') {
      if (before < PLACE * .24) plan();
      const b = BLOCKS[n]; if (before < PLACE * .84 && t >= PLACE * .84) pops.push({ t: 0, x: b.x, y: b.y - b.h / 2, w: b.w / 2, color: colorOf(picks[n])[1] });
      if (t >= PLACE) { order.push(picks[n]); if (next === picks[n]) next = null; n++; t = 0; if (n === 4) phase = 'cheer'; }
    } else if (phase === 'cheer') { if (t >= CHEER && aim === null || t >= 5) { phase = 'apart'; t = 0; } }
    else if (t >= APART) { phase = 'build'; t = 0; n = 0; order = []; plan(); }
  }
  function size() { const w = canvas.clientWidth; if (w) { canvas.width = Math.round(w * Math.min(3, devicePixelRatio || 1)); canvas.height = Math.round(canvas.width * H / W); } }
  function loop(now) { raf = 0; const dt = Math.min(.05, (now - last) / 1000); last = now; advance(dt); draw(); go(true); }
  // Runs only while it is on screen, and waits while a card is open.
  function go(on) {
    if (still.matches) { phase = 'cheer'; t = 1; n = 4; picks = [0, 1, 2, 3]; clock = 1; draw(); return; }
    if (seen && !raf && (!modal || modal.hidden)) { if (!on) last = performance.now(); raf = requestAnimationFrame(loop); }
  }
  plan(); size(); draw();
  new ResizeObserver(() => { size(); draw(); }).observe(canvas);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen) { cancelAnimationFrame(raf); raf = 0; } else go(); }, { rootMargin: '80px' }).observe(canvas);
  orbs.forEach((orb, i) => {
    const off = () => { if (aim === i) aim = null; };
    orb.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') aim = i; }); orb.addEventListener('pointerleave', off);
    orb.addEventListener('focus', () => { if (orb.matches(':focus-visible')) aim = i; }); orb.addEventListener('blur', off);
    orb.addEventListener('click', () => { next = i; });
  });
  if (modal) new MutationObserver(() => {
    if (!modal.hidden) { cancelAnimationFrame(raf); raf = 0; return; }
    aim = null; if (phase !== 'build' || order.includes(next)) { if (phase !== 'apart') { phase = 'apart'; t = 0; n = 4; } } go(); // start over with this thought's block
  }).observe(modal, { attributes: true, attributeFilter: ['hidden'] });
  still.addEventListener('change', () => go());
})();
