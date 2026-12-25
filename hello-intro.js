/* Homepage opening (Dec 2026). A sheet of frosted glass floats over the blurred page, "hello" is written on it in one
   stroke, the orange full stop lands, then the glass opens up and the full stop flies into "Hi, I'm Jamie."
   About 3 s, once per visit; a click, key or scroll goes straight to the opening. ?intro=1 replays it.
   Loaded in <head> so the page never shows sharp first. The lettering is our own drawing. Styles: hello-intro.css. */
(() => {
  'use strict';
  const root = document.documentElement, KEY = 'jamie-hello', force = new URLSearchParams(location.search).has('intro');
  let seen = false; try { seen = !!sessionStorage.getItem(KEY) || !!sessionStorage.getItem('hf-arrive'); } catch {}
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash || (seen && !force)) return;
  try { sessionStorage.setItem(KEY, '1'); } catch {}

  /* The word: pen positions, baseline 0, small letters 100 high. A null is a sharp turn of the pen. */
  const PEN = [[-70, -14], [-36, -34], [8, -92], [46, -172], [64, -228], [56, -256], [32, -238], [18, -168], [8, -76], [0, 2], null, [8, -40], [36, -88], [72, -104], [94, -80], [92, -40], [100, -6], [128, -2],
    [164, -30], [196, -66], [202, -96], [180, -108], [152, -84], [144, -42], [162, -6], [198, -2], [238, -38],
    [280, -114], [310, -190], [318, -240], [300, -258], [276, -230], [260, -146], [256, -56], [270, -8], [300, -4], [334, -42],
    [376, -118], [406, -194], [414, -242], [396, -260], [372, -230], [356, -146], [352, -56], [366, -8], [394, -4], [422, -28],
    [450, -72], [494, -106], null, [452, -76], [438, -40], [456, -6], [494, -2], [528, -36], [540, -74], [522, -104], [497, -108], [486, -88], [508, -68], [552, -74], [606, -110]];
  const SLANT = .16, STOP = [634, -9], BOX = { x: -70, y: -262, w: 716, h: 270 }; // STOP: the full stop
  const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const line = (() => {
    const parts = [[]]; for (const p of PEN) p ? parts.at(-1).push(p) : parts.push([parts.at(-1).at(-1)]);
    const raw = [], turns = [], gap = (a, b) => Math.max(.001, Math.hypot(a[0] - b[0], a[1] - b[1]) ** .5), N = 40;
    for (const a of parts) { // centripetal Catmull-Rom through the pen positions
      for (let i = 0; i < a.length - 1; i++) {
        const p = [a[i - 1] || a[i], a[i], a[i + 1], a[i + 2] || a[i + 1]], t = [0]; for (let k = 0; k < 3; k++) t.push(t[k] + gap(p[k], p[k + 1]));
        for (let k = 0; k < N; k++) {
          const u = lerp(t[1], t[2], k / N), mix = (A, B, m, n) => [0, 1].map(j => (A[j] * (n - u) + B[j] * (u - m)) / (n - m));
          const a1 = mix(p[0], p[1], t[0], t[1]), a2 = mix(p[1], p[2], t[1], t[2]), a3 = mix(p[2], p[3], t[2], t[3]);
          raw.push(mix(mix(a1, a2, t[0], t[2]), mix(a2, a3, t[1], t[3]), t[1], t[2]));
        }
      }
      turns.push(raw.length);
    }
    const ends = [0, ...turns.slice(0, -1), raw.length - 1];
    const pts = raw.map((_, i) => { const r = Math.min(22, ...ends.map(e => Math.abs(i - e))); let x = 0, y = 0, w = 0; for (let k = -r; k <= r; k++) { const q = 1 - Math.abs(k) / (r + 1); x += raw[i + k][0] * q; y += raw[i + k][1] * q; w += q; } x /= w; y /= w; return { x: x - y * SLANT, y }; });
    // Pen speed: quick on the long strokes, slower round the tops. Width: a little heavier on the way down.
    let time = 0, width = 16;
    pts.forEach((p, i) => {
      const a = pts[Math.max(0, i - 6)], b = pts[Math.min(pts.length - 1, i + 6)], prev = pts[Math.max(0, i - 1)], d = Math.hypot(p.x - prev.x, p.y - prev.y), s = Math.hypot(b.x - a.x, b.y - a.y);
      const bend = Math.abs(Math.sin((Math.atan2(b.y - p.y, b.x - p.x) - Math.atan2(p.y - a.y, p.x - a.x)) / 2));
      time += d * (1 + Math.min(1.1, bend * 2.4)); width += (14.5 + 7 * Math.max(0, (b.y - a.y) / (s || 1)) - width) * .035; p.t = time; p.w = width;
    });
    pts.forEach(p => { p.t /= time; });
    return pts;
  })();

  const el = document.createElement('div'); el.className = 'hi'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="hi-veil"></div><div class="hi-slab"></div><canvas class="hi-ink"></canvas><i class="hi-dot"></i>';
  const [veil, slab, ink, dot] = el.children;
  root.classList.add('hi-on'); root.append(el); // before <body> exists, so the first thing painted is already behind glass
  const WRITE = 380, WROTE = WRITE + 1550, LAND = WROTE - 40, OPEN = LAND + 620, END = OPEN + 900;
  let W = 0, H = 0, k = 1, ox = 0, oy = 0, pen, done = 1, start = 0, extra = 0, seat = null, state = 0;
  const at = (x, y) => [ox + x * k, oy + y * k];
  const size = () => {
    W = el.clientWidth; H = el.clientHeight; const w = Math.min(900, W * .88, H * 1.3), h = w * (W < 600 ? .66 : .56), dpr = Math.min(devicePixelRatio || 1, 2) * (root.currentCSSZoom || 1);
    el.style.setProperty('--w', `${w}px`); el.style.setProperty('--h', `${h}px`);
    ink.width = Math.round(W * dpr); ink.height = Math.round(H * dpr); pen = ink.getContext('2d'); pen.setTransform(ink.width / W, 0, 0, ink.height / H, 0, 0); pen.lineCap = 'round'; pen.strokeStyle = '#111113';
    k = w * .76 / BOX.w; ox = W / 2 - (BOX.x + BOX.w / 2) * k; oy = H / 2 - (BOX.y + BOX.h / 2) * k; done = 1;
  };
  const write = t => { while (done < line.length && line[done].t <= t) { const a = line[done - 1], b = line[done++]; pen.lineWidth = b.w * k; pen.beginPath(); pen.moveTo(...at(a.x, a.y)); pen.lineTo(...at(b.x, b.y)); pen.stroke(); } };
  // The full stop of "Hi, I'm Jamie.": its centre and size, read from the font itself.
  const findStop = () => {
    const s = document.querySelector('.hf-hello .hf-dot'); if (!s) return null;
    const body = document.body, keep = body.style.transform; body.style.transform = 'none';
    const base = document.createElement('i'); base.style.cssText = 'display:inline-block;width:0;height:0'; s.append(base);
    const z = root.currentCSSZoom || 1, r = s.getBoundingClientRect(), y = base.getBoundingClientRect().bottom, css = getComputedStyle(s), c = document.createElement('canvas').getContext('2d');
    base.remove(); body.style.transform = keep; c.font = `${css.fontWeight} ${parseFloat(css.fontSize)}px ${css.fontFamily}`;
    const m = c.measureText(s.textContent), up = m.actualBoundingBoxAscent, down = m.actualBoundingBoxDescent, l = -m.actualBoundingBoxLeft, g = m.actualBoundingBoxRight;
    return { x: r.left / z + (l + g) / 2, y: y / z - (up - down) / 2, d: up + down };
  };
  const easeOut = t => 1 - (1 - t) ** 4, easeBoth = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
  // Under the glass the page sits a little higher and closer, so the project colours glow through the middle.
  const page = p => { const b = document.body; if (b) { b.style.transformOrigin = `50% ${H / 2}px`; b.style.transform = p < 1 ? `translateY(${(-H * (W < 600 ? .08 : .30) * (1 - p)).toFixed(1)}px) scale(${lerp(1.08, 1, p).toFixed(4)})` : ''; } };
  const skip = () => { const t = performance.now() - start + extra; if (start && t < OPEN) { extra += OPEN - t; } };
  const events = ['pointerdown', 'keydown', 'wheel', 'touchmove']; events.forEach(e => addEventListener(e, skip, { passive: true }));
  const finish = () => { events.forEach(e => removeEventListener(e, skip)); if (document.body) document.body.style.transform = document.body.style.transformOrigin = ''; el.remove(); root.classList.remove('hi-on'); };
  const tick = now => {
    if (!start) start = now;
    const t = now - start + extra, D = 30 * k;
    if (el.clientWidth !== W || el.clientHeight !== H) size();
    write(clamp((t - WRITE) / (WROTE - WRITE)));
    const from = at(STOP[0] - STOP[1] * SLANT, STOP[1]);
    if (t < OPEN) {
      const i = easeOut(clamp(t / 700)); slab.style.transform = `translateY(${(1 - i) * 26}px) scale(${lerp(.965, 1, i)})`; slab.style.opacity = i; page(0);
      const b = clamp((t - LAND) / 460), s = b ? 1 + 2.2 * (b - 1) ** 3 + 1.2 * (b - 1) ** 2 : 0; // pops a touch past its size, then settles
      dot.style.transform = `translate(${from[0]}px,${from[1]}px) scale(${Math.max(0, s) * D / 100})`;
    } else {
      if (!state) { state = 1; write(1); seat = findStop(); }
      const q = clamp((t - OPEN) / (END - OPEN)), g = easeBoth(clamp(q / .82)), out = clamp(q / .34);
      const grow = Math.max(W / slab.offsetWidth, H / slab.offsetHeight) * 1.25;
      slab.style.transform = `scale(${lerp(1, grow, g)})`; slab.style.opacity = 1 - clamp((q - .22) / .5); veil.style.opacity = 1 - clamp((q - .18) / .6);
      ink.style.opacity = 1 - out; ink.style.transform = `scale(${1 + out * .06})`; page(easeOut(clamp(q / .95)));
      if (seat) { const f = easeBoth(clamp(q / .86)); dot.style.transform = `translate(${lerp(from[0], seat.x, f)}px,${lerp(from[1], seat.y, f) - Math.sin(Math.PI * f) * H * .07}px) scale(${lerp(D, seat.d, f) / 100})`; }
      if (q > .88) { root.classList.remove('hi-on'); dot.style.opacity = 1 - clamp((q - .9) / .1); }
    }
    if (t < END) requestAnimationFrame(tick); else finish();
  };
  // The glass is there at once; the writing starts when the page behind it has been laid out.
  const dom = new Promise(ok => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ok, { once: true }) : ok());
  size(); slab.style.opacity = 0;
  dom.then(() => { size(); page(0); requestAnimationFrame(tick); });
})();
