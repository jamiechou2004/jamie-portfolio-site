/* About portrait: tap it and the guide flies in, circles Jamie from the waist up to the eyes, and the costume appears where it has been.
   It puts the mask on during the last pass, then sits down on his shoulder. Three costumes; the fourth tap flies everything off again.
   One canvas sits over the photo and is larger than the card, so the guide and the things it scatters can leave the frame. */
(() => {
  'use strict';
  const button = document.querySelector('.ab-portrait-button'); if (!button) return;
  const status = document.querySelector('.ab-portrait-status'), photo = button.querySelector('img');
  const still = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover:hover) and (pointer:fine)');
  const zh = () => document.documentElement.dataset.language === 'zh', L = pair => pair[zh() ? 1 : 0];
  const LOOKS = [
    { name: 'design', near: '#5f6165', far: '#121315', ribbon: '#e8762a', props: [0, 1], say: ['Suited up: design hero, in graphite armour with an orange emblem.', '换上设计英雄的石墨盔甲。'] },
    { name: 'bread', near: '#6c5c4d', far: '#15110e', ribbon: '#d9a441', props: [2, 3], say: ['Suited up: bread hero, in black armour with a golden ear of wheat.', '换上面包英雄的金色麦穗盔甲。'] },
    { name: 'drama', near: '#516561', far: '#0e1413', ribbon: '#a9bdb6', props: [4, 5], say: ['Suited up: TV drama hero, in midnight green armour.', '换上追剧英雄的墨绿盔甲。'] },
    { name: '', ribbon: '#ffffff', props: [], say: ['Back to normal.', '换回日常。'] }
  ];
  const TAU = Math.PI * 2, lerp = (a, b, t) => a + (b - a) * t, clamp = t => Math.min(1, Math.max(0, t)), ease = t => t * t * (3 - 2 * t);
  const SEAT = { x: .80, y: .458, s: .9 };          // where it sits: the middle of its picture, in card units
  const FLY_IN = .34, TURN = .6, LAND = .5;          // seconds
  const img = {}, pic = name => img[name] ||= (() => { const i = new Image(); i.decoding = 'async'; i.src = `assets/suit/${name}.webp`; return i; })();
  const ready = names => Promise.all(names.map(n => pic(n).decode().catch(() => {})));
  const filesOf = look => look.name ? ['jamie', 'props', ...['cape', 'suit', 'mask', 'side'].map(p => `${look.name}-${p}`)] : ['jamie'];

  const canvas = document.createElement('canvas'); canvas.className = 'suit-canvas'; canvas.setAttribute('aria-hidden', 'true'); button.append(canvas);
  const ctx = canvas.getContext('2d'), layer = document.createElement('canvas'), lay = layer.getContext('2d');
  let W = 0, H = 0, D = 1, left = 0, up = 0;
  let worn = null, flight = null, next = -1, queued = false, loading = false, visible = true, raf = 0, last = 0, clock = 0, wind = 0, gust = 0;
  const bits = [];

  function size() {
    const w = button.offsetWidth, h = button.offsetHeight; if (!w) return;
    const r = button.getBoundingClientRect(), k = r.width / w || 1, page = document.documentElement.clientWidth;
    const l = Math.max(0, Math.min(w * .34, r.left / k)), rr = Math.max(0, Math.min(w * .34, (page - r.right) / k)), t = h * .14, b = h * .22;
    W = w; H = h; D = Math.min(2, devicePixelRatio || 1); left = l; up = t;
    canvas.style.cssText = `left:${-l}px;top:${-t}px;width:${w + l + rr}px;height:${h + t + b}px`;
    canvas.width = Math.round((w + l + rr) * D); canvas.height = Math.round((h + t + b) * D);
    layer.width = Math.round(w * D); layer.height = Math.round(h * D);
  }

  /* ---- the figure ---- */
  function backdrop(c, look) {
    if (!look || !look.name) { c.drawImage(photo, 0, 0, W, H); return; }
    const g = c.createRadialGradient(W * .515, H * .36, 0, W * .515, H * .36, W * .95);
    g.addColorStop(0, look.near); g.addColorStop(1, look.far); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // the cape, in strips, so that it can wave
    const cape = pic(`${look.name}-cape`), n = still.matches ? 1 : 48, sh = cape.naturalHeight / n, power = 1 + gust * 2.4;
    for (let i = 0; i < n; i++) {
      const v = i / n, far = Math.max(0, v - .34) / .66, wave = Math.sin(v * 9 - clock * 3.1) * .010 + Math.sin(v * 15 - clock * 4.7) * .004;
      const open = 1.02 + far * (.03 + .012 * Math.sin(clock * 1.7) + gust * .07), dx = n === 1 ? 0 : wave * far * power * W;
      c.drawImage(cape, 0, i * sh, cape.naturalWidth, Math.min(sh + 1, cape.naturalHeight - i * sh), W * .5 - W * .5 * open + dx, v * H, W * open, H / n + .8);
    }
  }
  // Everything on one side of a soft, tilted edge at height e. keep = 1: below the edge, -1: above it.
  function masked(draw, e, slope, keep) {
    lay.setTransform(D, 0, 0, D, 0, 0); lay.globalCompositeOperation = 'source-over'; lay.clearRect(0, 0, W, H); draw(lay);
    const a = Math.atan(slope), nx = -Math.sin(a), ny = Math.cos(a), cx = W / 2, cy = e * H, s = H * .035;
    const g = lay.createLinearGradient(cx - nx * s, cy - ny * s, cx + nx * s, cy + ny * s);
    g.addColorStop(0, keep > 0 ? '#0000' : '#000'); g.addColorStop(1, keep > 0 ? '#000' : '#0000');
    lay.globalCompositeOperation = 'destination-in'; lay.fillStyle = g; lay.fillRect(0, 0, W, H); lay.globalCompositeOperation = 'source-over';
    ctx.drawImage(layer, 0, 0, W, H);
  }
  const full = name => c => c.drawImage(pic(name), 0, 0, W, H);
  // Under a cowl only the eyes, mouth and jaw of the photo are kept, so no hair shows around it.
  function person(cowl) { ctx.save(); if (cowl) { ctx.beginPath(); ctx.rect(W * .382, H * .313, W * .257, H * .218); ctx.clip(); } full('jamie')(ctx); ctx.restore(); }
  function card(paint) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, W, H, 24); ctx.clip(); paint(); ctx.restore(); }

  /* ---- the guide ---- */
  // Where it is at time t of a flight, in card units. d > 0: in front of Jamie.
  function where(f, t) {
    const orbit = f.turns * TURN, u = clamp((t - FLY_IN) / orbit), a = u * f.turns * TAU;
    const at = (u, a) => ({ x: .5 + .60 * Math.cos(a), y: lerp(f.from, f.to, u) + .045 * Math.sin(a), s: 1 + .2 * Math.sin(a), d: Math.sin(a), a, u });
    if (t < FLY_IN) {
      const p = clamp(t / FLY_IN), q = at(0, 0), s = f.start, k = ease(p);
      return { x: lerp(s.x, q.x, k) + Math.sin(p * Math.PI) * .10, y: lerp(s.y, q.y, k) - Math.sin(p * Math.PI) * .07, s: lerp(s.s, q.s, k), d: 1, a: (p - 1) * .9, u: 0 };
    }
    if (u < 1) return at(u, a);
    const p = clamp((t - FLY_IN - orbit) / LAND), q = at(1, a), e = f.end;
    if (f.off) return { x: lerp(q.x, e.x, p * p), y: lerp(q.y, e.y, p) + Math.sin(p * Math.PI) * .05, s: lerp(q.s, e.s, p), d: 1, a: a + p * .6, u: 1 };
    const k = 1 - (1 - p) ** 2; return { x: lerp(q.x, e.x, ease(p)) + Math.sin(p * Math.PI) * .03, y: lerp(q.y, e.y, p * p) - Math.sin(k * Math.PI) * .10, s: lerp(q.s, e.s, ease(p)), d: 1, a: a + ease(p) * .5, u: 1 };
  }
  function guide(sheet, frame, x, y, s, squash = 0) {
    const im = pic(sheet), n = im.naturalWidth / 8, c = W * .46 * s, h = c * (1 - squash);
    ctx.save(); ctx.shadowColor = 'rgba(255,255,255,.55)'; ctx.shadowBlur = 7 * D; // a thin light edge: black guide, black armour
    ctx.drawImage(im, frame % 8 * n, Math.floor(frame / 8) * n, n, n, x * W - c * (1 + squash * .6) / 2, y * H - c / 2 + (c - h) * .76, c * (1 + squash * .6), h); ctx.restore();
  }
  const flying = (f, p) => guide(f.sheet, ((Math.round(p.a / TAU * 24) % 24) + 24) % 24, p.x, p.y, p.s);
  // One tapering strip; the parts behind Jamie are drawn before him, the rest after.
  function ribbon(f, t, front) {
    const N = 40, SPAN = .55, pts = [];
    for (let i = 0; i <= N && t - i / N * SPAN >= 0; i++) { const q = where(f, t - i / N * SPAN); pts.push({ x: q.x * W, y: q.y * H + W * .035, r: W * .019 * (1 - i / N) ** .7 * q.s * Math.min(1, i / 3), front: q.d >= 0 }); }
    ctx.fillStyle = f.color;
    for (let i = 0; i < pts.length - 1;) {
      let j = i; const side = pts[i].front; while (j < pts.length - 1 && pts[j].front === side) j++;
      if (side === front) {
        const run = pts.slice(i, j + 1), edge = run.map((q, k) => { const a = run[Math.max(0, k - 1)], b = run[Math.min(run.length - 1, k + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1; return [-(b.y - a.y) / l * q.r, (b.x - a.x) / l * q.r]; });
        ctx.beginPath(); run.forEach((q, k) => ctx.lineTo(q.x + edge[k][0], q.y + edge[k][1])); for (let k = run.length; k--;) ctx.lineTo(run[k].x - edge[k][0], run[k].y - edge[k][1]); ctx.closePath(); ctx.fill();
      }
      i = j;
    }
  }

  /* ---- the things it scatters ---- */
  const rnd = (a, b) => a + Math.random() * (b - a);
  function toss(look, x, y, vx, vy, front = true) { if (look.props.length) bits.push({ k: look.props[bits.length % 2], x, y, vx, vy, r: rnd(-.6, .6), w: rnd(-5, 5), s: rnd(.075, .125), t: 0, front }); }
  function scatter(dt, front) {
    const im = pic('props'), n = im.naturalHeight;
    for (const b of bits) {
      if (b.front !== front) continue;
      if (dt) { b.t += dt; b.vy += 2.5 * dt; b.x += b.vx * dt; b.y += b.vy * dt * W / H; b.r += b.w * dt; }
      const c = b.s * W * Math.min(1, b.t * 9 + .2); ctx.save(); ctx.globalAlpha = clamp((1.5 - b.t) * 4) * clamp((1.2 - b.y) * 9); ctx.translate(b.x * W, b.y * H); ctx.rotate(b.r); ctx.drawImage(im, b.k * n, 0, n, n, -c / 2, -c / 2, c, c); ctx.restore();
    }
    for (let i = bits.length; i--;) if (bits[i].t > 1.5 || bits[i].y > 1.25) bits.splice(i, 1);
  }

  /* ---- one picture ---- */
  function paint(dt) {
    ctx.setTransform(D, 0, 0, D, left * D, up * D); ctx.clearRect(-left, -up, canvas.width / D, canvas.height / D);
    if (!flight) {
      if (!worn) { scatter(dt, false); scatter(dt, true); return; }
      card(() => { backdrop(ctx, worn); person(true); full(`${worn.name}-suit`)(ctx); full(`${worn.name}-mask`)(ctx); });
      scatter(dt, false); const since = clock - worn.at, sq = since < .7 ? .16 * Math.exp(-since * 6) * Math.cos(since * 19) : 0;
      guide(`${worn.name}-side`, 24 + (still.matches ? 0 : Math.floor(since * 12) % 24), SEAT.x, SEAT.y, SEAT.s, sq); scatter(dt, true); return;
    }
    const f = flight, t = f.t, p = where(f, t), e = lerp(f.edge[0], f.edge[1], p.u), slope = .24 * Math.cos(p.a), keep = f.off ? -1 : 1, going = p.u > 0;
    card(() => { backdrop(ctx, f.was); if (going) p.u >= 1 ? backdrop(ctx, f.look) : masked(c => backdrop(c, f.look), e, slope, keep); });
    if (p.d < 0) { ribbon(f, t, false); flying(f, p); } else ribbon(f, t, false);
    scatter(dt, false);
    const on = t - f.maskAt;
    card(() => {
      person(on < 0 ? f.was : f.look.name);
      if (f.was) p.u <= 0 ? full(`${f.was.name}-suit`)(ctx) : p.u < 1 && masked(full(`${f.was.name}-suit`), e, slope, -keep);
      if (f.look.name && going) p.u >= 1 ? full(`${f.look.name}-suit`)(ctx) : masked(full(`${f.look.name}-suit`), e, slope, keep);
      // the mask changes hands while the guide passes in front of the eyes
      if (on < 0) { if (f.was) full(`${f.was.name}-mask`)(ctx); }
      else if (f.look.name) { const z = 1 + .22 * Math.exp(-on * 13) * Math.cos(on * 26); ctx.save(); ctx.translate(W * .5, H * .33); ctx.scale(z, z); ctx.translate(-W * .5, -H * .33); full(`${f.look.name}-mask`)(ctx); ctx.restore(); }
    });
    ribbon(f, t, true); if (p.d >= 0) flying(f, p); scatter(dt, true);
  }
  function step(now) {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; clock += dt; gust += (wind - gust) * Math.min(1, dt * 5); wind *= Math.exp(-dt * 2.2);
    if (flight) {
      const f = flight; f.t += dt; wind = 1; const p = where(f, f.t);
      if (p.u > 0 && p.u < 1 && f.t - f.shed > .085) { f.shed = f.t; toss(f.off ? f.was : f.look, p.x, p.y, rnd(-.25, .25), rnd(-.7, -.2), p.d >= 0); }
      if (f.t >= FLY_IN + f.turns * TURN + LAND) { flight = null; worn = f.look.name ? { ...f.look, at: clock } : null; paint(dt); landed(); go(); return; }
    }
    paint(dt); go();
  }
  // The loop runs only while there is something to move and it can be seen.
  function go() { if (!raf && visible && !still.matches && (flight || worn || bits.length)) raf = requestAnimationFrame(step); }

  function landed() {
    button.classList.remove('is-flying');
    if (worn) {
      for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1; toss(worn, .515 + side * rnd(.02, .16), rnd(.62, .76), side * rnd(.35, 1.15), -rnd(.35, 1.25)); }
      button.animate([{ scale: 1 }, { scale: .985 }, { scale: 1.008 }, { scale: 1 }], { duration: 420, easing: 'ease-out' });
    }
    if (queued) { queued = false; change(); }
  }
  async function change() {
    if (flight || loading) { queued = true; return; }
    loading = true; const to = LOOKS[(next + 1) % LOOKS.length]; await ready(filesOf(to)); loading = false; next = (next + 1) % LOOKS.length;
    size(); status.textContent = L(to.say); button.dataset.suit = to.name || 'none'; ready(filesOf(LOOKS[(next + 1) % LOOKS.length]));
    if (still.matches) { worn = to.name ? { ...to, at: -9 } : null; paint(0); return; }
    const off = !to.name, turns = off ? 2 : 3, hands = off ? .125 : .75;
    flight = { look: to, was: worn, off, turns, t: 0, shed: 0, sheet: `${off ? worn.name : to.name}-side`, color: off ? worn.ribbon : to.ribbon, from: off ? .27 : .98, to: off ? .98 : .08,
      edge: off ? [-.1, 1.12] : [1.12, -.12], maskAt: FLY_IN + turns * TURN * hands, start: worn ? SEAT : { x: 1.5, y: 1.06, s: .7 }, end: off ? { x: 1.7, y: .8, s: .8 } : SEAT };
    button.classList.add('is-flying'); last = performance.now(); go();
  }

  const label = () => button.setAttribute('aria-label', L(['Suit up', '换装'])); label();
  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
  button.addEventListener('click', change);
  for (const e of ['pointerenter', 'focus', 'touchstart']) button.addEventListener(e, () => ready(filesOf(LOOKS[0])), { once: true, passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); go(); }, { rootMargin: '60px' }).observe(button);
  new ResizeObserver(() => { if (worn || flight) { size(); paint(0); } }).observe(button);

  const level = () => { button.style.removeProperty('--portrait-x'); button.style.removeProperty('--portrait-y'); };
  button.addEventListener('pointermove', e => {
    if (still.matches || !fine.matches || e.pointerType === 'touch') return;
    const r = button.getBoundingClientRect(); wind = Math.min(1, wind + Math.abs(e.movementX) * .012);
    button.style.setProperty('--portrait-x', `${(.5 - (e.clientY - r.top) / r.height) * 5}deg`); button.style.setProperty('--portrait-y', `${((e.clientX - r.left) / r.width - .5) * 7}deg`);
  });
  button.addEventListener('pointerleave', level); button.addEventListener('blur', level);
  still.addEventListener('change', () => { level(); if (still.matches && flight) { worn = flight.look.name ? { ...flight.look, at: -9 } : null; flight = null; } bits.length = 0; paint(0); go(); });
})();
