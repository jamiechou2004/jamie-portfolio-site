/* Homepage hello, preview of three versions: data-hello-bits on <html>, or ?hello=head|shift|drift
   head  - the name gathers from squares and parts around the pointer; the full stop is the guide's head
   shift - the name stays as it is; the full stop is a handful of squares that turn into small pictures
   drift - the last letter comes loose into squares, the full stop is the ones that stayed together */
(() => {
  const h1 = document.querySelector('#home-title');
  if (!h1) return;
  const KINDS = ['head', 'shift', 'drift'];
  const asked = document.documentElement.dataset.helloBits || new URLSearchParams(location.search).get('hello');
  const kind = KINDS.includes(asked) ? asked : 'head';
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const INK = '#202124', CREAM = '#fffaf0', PAD = 90;
  const zh = () => document.documentElement.dataset.language === 'zh';
  let run = 0, stop = () => {};

  // 13 squares wide: the guide's own head, o = eyes
  const HEAD = '....#####.... ..#########.. .###########. ############# ###oo###oo### ###oo###oo### ###oo###oo### ############# .###########. .###########. ..#########..'.split(' ');
  const PICS = {
    dot: '......... ......... ..#####.. .#######. .#######. .#######. .#######. .#######. ..#####..',
    face: '..#####.. .#######. ######### ##.###.## ##.###.## ######### ##.###.## .##...##. ..#####..',
    arrow: '#........ ##....... ###...... ####..... #####.... ######... ###...... #.##..... ...##....',
    heart: '......... .##...##. ######### ######### ######### .#######. ..#####.. ...###... ....#....',
  };
  const cells = (map) => map.split(' ').flatMap((r, y) => [...r].map((c, x) => c === '#' ? [x, y] : 0)).filter(Boolean);

  const zoom = () => h1.currentCSSZoom || 1;
  const geo = () => {
    const b = h1.getBoundingClientRect(), z = zoom(), cs = getComputedStyle(h1), fs = parseFloat(cs.fontSize);
    const d = h1.querySelector('.hf-dot').getBoundingClientRect(), px = devicePixelRatio * z;
    const base = document.createElement('span'); base.style.cssText = 'display:inline-block;width:0;height:0'; h1.prepend(base);
    const y = (base.getBoundingClientRect().bottom - b.top) / z; base.remove();
    return { b, z, cs, fs, px, base: y, w: b.width / z, h: b.height / z, dot: (d.left - b.left) / z, q: Math.max(1, Math.round(fs / 28 * px)) / px };
  };

  function build() {
    stop(); stop = () => {};
    h1.querySelectorAll('.hb-canvas,.hb-stop').forEach((n) => n.remove());
    h1.dataset.hello = kind; h1.classList.remove('is-bits');
    const id = ++run, off = [], on = (t, e, f, o) => { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)); };
    stop = () => off.forEach((f) => f());
    const g = geo();
    if (kind !== 'shift') name(g, id, on);
    if (kind === 'head') head(g, id, on, off); else if (kind === 'shift') shift(g, id, on, off);
  }

  const button = (g, w, h, x, y) => {
    const b = document.createElement('button'), c = document.createElement('canvas');
    b.type = 'button'; b.className = 'hb-stop'; b.setAttribute('aria-label', zh() ? '逗一下句点' : 'Poke the full stop');
    b.style.cssText = `width:${w}px;height:${h}px;transform:translate(${Math.round(x * g.px) / g.px}px,${Math.round(y * g.px) / g.px}px)`;
    c.width = Math.round(w * g.px); c.height = Math.round(h * g.px); c.style.cssText = `width:${w}px;height:${h}px`;
    b.append(c); h1.append(b);
    return [b, c.getContext('2d'), Math.round(g.q * g.px)];
  };

  // ---- the name as squares ----
  function name(g, id, on) {
    const text = [...h1.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join(''), { q, px } = g;
    const W = Math.floor(Math.min(g.w + PAD * 2, document.documentElement.clientWidth / g.z - g.b.left / g.z + PAD)), H = Math.ceil(g.h + PAD * 2), c = document.createElement('canvas'), x = c.getContext('2d');
    c.className = 'hb-canvas'; c.setAttribute('aria-hidden', 'true'); c.width = W * px; c.height = H * px;
    c.style.cssText = `left:${-PAD}px;top:${-PAD}px;width:${W}px;height:${H}px`; h1.append(c);
    // read the letters at full size, then keep a square wherever they cover at least half of it
    const m = document.createElement('canvas'), k = m.getContext('2d', { willReadFrequently: true }), S = Math.round(q * px);
    m.width = Math.ceil(g.w * px); m.height = Math.ceil(g.h * 1.3 * px);
    k.scale(px, px); k.font = `800 ${g.fs}px ${g.cs.fontFamily}`; k.letterSpacing = g.cs.letterSpacing;
    const wide = k.measureText(text).width; if (wide > 0 && Math.abs(wide - g.dot) > .5) k.scale(g.dot / wide, 1);
    k.fillText(text, 0, g.base);
    const data = k.getImageData(0, 0, m.width, m.height).data, bits = [];
    for (let gy = 0; gy * S < m.height; gy++) for (let gx = 0; gx * S < m.width; gx++) {
      let n = 0, all = 0;
      for (let a = 0; a < S; a += 2) for (let b = 0; b < S; b += 2) { const X = gx * S + a, Y = gy * S + b; if (X < m.width && Y < m.height) { all++; if (data[(Y * m.width + X) * 4 + 3] > 127) n++; } }
      if (n * 2 >= all && n) bits.push({ hx: gx * q, hy: gy * q, x: gx * q, y: gy * q, vx: 0, vy: 0, late: 0, s: Math.random() });
    }
    const right = g.dot;
    if (kind === 'drift') {
      const from = right - g.fs * .8;
      bits.forEach((p) => { const t = (p.hx - from) / (right - from); if (t > 0 && p.s < t ** 2 * .42) { const far = Math.min(1.15, -Math.log(1 - Math.random()) * .42); p.loose = 1; p.hx += g.fs * (.1 + far * .85); p.hy += (Math.random() - .56) * g.fs * (.12 + far * .42); p.ph = Math.random() * 6.28; } });
      // the full stop: squares that stayed together
      const n = Math.round(g.fs * .19 / q), by = g.base - n * q, bx = right + g.fs * .04;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!((i === 0 || i === n - 1) && (j === 0 || j === n - 1))) bits.push({ hx: bx + i * q, hy: by + j * q, x: 0, y: 0, vx: 0, vy: 0, late: 0, s: Math.random() });
      bits.forEach((p) => { p.hx = Math.round(p.hx / q) * q; p.hy = Math.round(p.hy / q) * q; p.x = p.hx; p.y = p.hy; });
    }
    h1.classList.add('is-bits');
    const draw = () => { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.fillStyle = INK; const o = Math.round(PAD * px); for (const p of bits) if (p.late <= 0) x.fillRect(o + Math.round(p.x / q) * S, o + Math.round(p.y / q) * S, S, S); };
    if (calm) { draw(); return; }
    const t00 = performance.now();
    bits.forEach((p) => { const a = Math.random() * 6.28, r = 20 + Math.random() * 70; p.x = p.hx + Math.cos(a) * r; p.y = p.hy + Math.sin(a) * r * .8; p.late = 1; p.at = 250 + p.hx / g.w * 550 + Math.random() * 160; });
    let mx = -999, my = 0, raf = 0, last = 0, seen = true;
    const R = Math.max(26, g.fs * .5);
    const tick = (now) => {
      raf = 0; if (id !== run) return;
      const f = Math.min(2.2, last ? (now - last) / 16.7 : 1), age = now - t00; last = now; let live = false;
      for (const p of bits) {
        if (p.late > 0) { live = true; if (age < p.at) continue; p.late = 0; }
        let tx = p.hx, ty = p.hy;
        if (p.loose) { tx += Math.sin(now / 1900 + p.ph) * q * 1.6; ty += Math.cos(now / 1500 + p.ph * 2) * q * 1.6; live = true; }
        const dx = p.x + q / 2 - mx, dy = p.y + q / 2 - my, d = Math.hypot(dx, dy) || 1;
        if (d < R) { const u = (1 - d / R) * 3.4 * (.5 + p.s) * f; p.vx += dx / d * u; p.vy += dy / d * u; }
        p.vx += (tx - p.x) * .035 * f; p.vy += (ty - p.y) * .035 * f;
        const drag = Math.pow(.8, f); p.vx *= drag; p.vy *= drag; p.x += p.vx * f; p.y += p.vy * f;
        if (Math.abs(p.vx) + Math.abs(p.vy) > .03 || Math.abs(tx - p.x) + Math.abs(ty - p.y) > .3) live = true; else { p.x = tx; p.y = ty; p.vx = p.vy = 0; }
      }
      draw();
      if (live && seen && !document.hidden) raf = requestAnimationFrame(tick); else last = 0;
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const at = (e) => { const b = h1.getBoundingClientRect(), z = zoom(); mx = (e.clientX - b.left) / z; my = (e.clientY - b.top) / z; if (mx > -PAD && mx < g.w + PAD && my > -PAD && my < g.h + PAD) go(); };
    on(document, 'pointermove', (e) => { if (e.pointerType !== 'touch') at(e); }, { passive: true });
    // a finger pushes the squares apart for a moment
    on(h1, 'pointerdown', (e) => { if (e.pointerType === 'touch') { at(e); setTimeout(() => { mx = -999; go(); }, 260); } });
    on(document, 'pointerleave', () => { mx = -999; go(); });
    on(document, 'visibilitychange', () => !document.hidden && go());
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go(); }); eye.observe(h1); const s0 = stop; stop = () => { s0(); eye.disconnect(); cancelAnimationFrame(raf); };
    go();
  }

  // ---- full stop: the guide's head ----
  function head(g, id, on, off) {
    // on the letters' own grid, so it is the same hand
    const q = Math.max(1, Math.round(g.fs / 38 * g.px)) / g.px, w = q * 13, h = q * 11, up = q * 6;
    const [b, x] = button(g, w, h + up, g.dot + g.fs * .085, g.base - h - up), S = Math.round(q * g.px);
    let ex = 0, ey = 0, shut = false, hop = 0, busy = false;
    const draw = () => {
      x.clearRect(0, 0, 999, 999); const oy = 6 - hop;
      HEAD.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') { x.fillStyle = INK; x.fillRect(i * S, (j + oy) * S, S, S); } }));
      x.fillStyle = CREAM; for (const i of [3, 8]) shut ? x.fillRect((i + ex) * S, (6 + oy + ey) * S, 2 * S, S) : x.fillRect((i + ex) * S, (4 + oy + ey) * S, 2 * S, 3 * S);
    };
    draw(); if (calm) return;
    b.style.visibility = 'hidden';
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const jump = async (seq) => { if (busy) return; busy = true; for (const n of seq) { if (id !== run) return; hop = n; draw(); await wait(45); } busy = false; };
    (async () => { await wait(1150); if (id !== run) return; b.style.visibility = ''; await jump([6, 5, 3, 0, 2, 3, 2, 0, 1, 0]); })();
    on(b, 'click', () => jump([-1, 2, 4, 6, 6, 5, 3, 0, 1, 0])); on(b, 'pointerenter', () => jump([1, 2, 3, 2, 0]));
    on(document, 'pointermove', (e) => { const r = b.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, nx = Math.abs(dx) < 14 ? 0 : Math.sign(dx) * (Math.abs(dx) > 160 ? 2 : 1), ny = Math.abs(dy) < 24 ? 0 : Math.sign(dy); if (nx !== ex || ny !== ey) { ex = nx; ey = ny; draw(); } }, { passive: true });
    const t = setInterval(async () => { if (document.hidden) return; shut = true; draw(); await wait(120); shut = false; draw(); }, 3400); off.push(() => clearInterval(t));
  }

  // ---- full stop: squares that turn into things ----
  function shift(g, id, on, off) {
    const q = Math.max(1, Math.round(g.fs / 34 * g.px)) / g.px, w = q * 9, [b, x] = button(g, w, w, g.dot + g.fs * .055, g.base - w), S = Math.round(q * g.px);
    const shapes = Object.fromEntries(Object.entries(PICS).map(([k, m]) => [k, cells(m)])), most = Math.max(...Object.values(shapes).map((s) => s.length));
    // every picture uses the same number of squares; spare ones double up
    const full = (s) => Array.from({ length: most }, (_, i) => s[i % s.length]);
    let bits = full(shapes.dot).map(([i, j]) => ({ i, j })), busy = false, n = 0;
    const draw = () => { x.clearRect(0, 0, 999, 999); x.fillStyle = INK; for (const p of bits) x.fillRect(Math.round(p.i) * S, Math.round(p.j) * S, S, S); };
    const to = (k, ms = 340) => new Promise((done) => {
      // nearest free place, so the squares travel short ways
      const goal = full(shapes[k]).slice(), plan = bits.map((p) => { let best = 0, bd = 1e9; goal.forEach(([i, j], q2) => { const d = (i - p.i) ** 2 + (j - p.j) ** 2; if (d < bd) { bd = d; best = q2; } }); return { a: { ...p }, z: goal.splice(best, 1)[0], d: Math.random() * .35 }; });
      const t0 = performance.now(), f = (now) => { if (id !== run) return done(); const t = Math.min(1, (now - t0) / ms); bits.forEach((p, i) => { const { a, z, d } = plan[i], u = Math.max(0, Math.min(1, (t - d) / .65)), e = 1 - (1 - u) ** 3; p.i = a.i + (z[0] - a.i) * e; p.j = a.j + (z[1] - a.j) * e; }); draw(); t < 1 ? requestAnimationFrame(f) : done(); };
      requestAnimationFrame(f);
    });
    draw(); if (calm) return;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms)), order = ['face', 'arrow', 'heart'];
    const show = async () => { if (busy || document.hidden) return; busy = true; await to(order[n++ % order.length]); await wait(1300); await to('dot'); busy = false; };
    on(b, 'click', show); on(h1, 'pointerenter', show);
    const a = setTimeout(show, 1200), t = setInterval(show, 6500); off.push(() => { clearTimeout(a); clearInterval(t); });
  }

  let size = innerWidth, t = 0;
  addEventListener('resize', () => { if (innerWidth === size) return; size = innerWidth; clearTimeout(t); t = setTimeout(build, 200); });
  // hero-flow.js rewrites the h1 on every language signal, so put ours back only when it did
  let ready = false;
  new MutationObserver(() => { if (ready && !h1.querySelector('.hb-canvas,.hb-stop')) build(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
  document.fonts.load('800 80px "Bricolage Grotesque"').catch(() => {}).then(() => { ready = true; build(); });
})();
