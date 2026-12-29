/* Homepage line, preview of five emphasis styles: ?mark=tone|type|focus|weight|dot */
(() => {
  const line = document.querySelector('.hf-subline'), hello = document.querySelector('#home-title');
  if (!line) return;
  const MARKS = ['tone', 'type', 'focus', 'weight', 'dot'];
  const asked = document.documentElement.dataset.lineMark || new URLSearchParams(location.search).get('mark');
  const mark = MARKS.includes(asked) ? asked : 'dot';
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const zh = () => document.documentElement.dataset.language === 'zh';
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let run = 0, stop = () => {};

  // [text, stressed, inked in "tone"]
  const parts = () => zh()
    ? [['为复杂系统，', 0, 0], ['设计', 0, 1], ['清晰', 1, 1], ['、', 0, 1], ['直观', 1, 1], ['的体验', 0, 1], ['。', 0, 1]]
    : [['Designing ', 0, 1], ['clear', 1, 1], [', ', 0, 1], ['intuitive', 1, 1], [' experiences ', 0, 1], ['for ', 0, 0], ['complex ', 0, 0], ['systems.', 0, 0]];

  const el = (cls, text) => { const s = document.createElement('span'); s.className = cls; if (text) s.textContent = text; return s; };

  function build() {
    stop(); stop = () => {};
    const id = ++run, list = parts(), show = document.createElement('span');
    show.setAttribute('aria-hidden', 'true');
    line.dataset.mark = mark; line.classList.remove('is-in', 'is-wait');
    // Everything is spoken in one go; the pieces below are only for the eye.
    line.replaceChildren(el('lm-sr', list.map((p) => p[0]).join('')), show);
    ({ tone, type: tone, focus, weight, dot })[mark](list, show, id);
    // punctuation never starts a line
    [...show.children].forEach((n) => {
      if (!/^[,、。]/.test(n.textContent) || !n.previousSibling) return;
      const nb = el('lm-nb'); n.previousSibling.before(nb); nb.append(nb.nextSibling, n);
    });
  }

  function tone(list, show) {
    list.forEach(([t, key, ink]) => show.append(el((key ? 'lm-key ' : '') + (ink ? 'lm-ink' : ''), t)));
  }

  function focus(list, show) {
    let o = 0;
    list.forEach(([t, key]) => {
      // keep a trailing space outside the inline-block, so the line can still wrap there
      const lead = t.match(/^ */)[0], tail = t.match(/ *$/)[0], w = el('lm-w' + (key ? ' lm-key' : ''), t.trim());
      w.style.setProperty('--o', key ? 8 + (o += 1) * 1.5 : o += 1);
      show.append(lead, w, tail);
    });
    if (!calm) line.classList.add('is-in');
  }

  function weight(list, show, id) {
    const cells = [];
    list.forEach(([t, key]) => t.split(/( )/).forEach((bit) => {
      if (bit === ' ') return show.append(' ');
      if (!bit) return;
      const w = el('lm-w' + (key ? ' lm-key' : ''));
      [...bit].forEach((ch) => { const c = el('lm-c', ch); w.append(c); cells.push({ c, key, v: 0 }); });
      show.append(w);
    }));
    const measure = () => {
      cells.forEach(({ c }) => { c.style.width = ''; });
      const ws = cells.map(({ c }) => c.getBoundingClientRect().width);
      const z = line.currentCSSZoom || 1;
      cells.forEach(({ c }, i) => { c.style.width = ws[i] / z + 'px'; });
      const box = line.getBoundingClientRect();
      cells.forEach((k) => { const r = k.c.getBoundingClientRect(); k.x = r.left + r.width / 2 - box.left; k.y = r.top + r.height / 2 - box.top; });
    };
    measure(); document.fonts?.ready.then(() => id === run && measure());
    let px = -999, py = 0, raf = 0;
    const paint = () => {
      raf = 0; let moving = false;
      cells.forEach((k) => {
        const d = Math.hypot(k.x - px, (k.y - py) * 1.6), to = Math.max(0, 1 - d / 95), near = to * to * (3 - 2 * to);
        k.v += (near - k.v) * .22;
        if (Math.abs(near - k.v) > .004) moving = true; else k.v = near;
        const base = k.key ? 600 : 400;
        k.c.style.fontWeight = Math.round(base + (740 - base) * k.v);
        k.c.style.color = k.key ? '' : `color-mix(in srgb,#1d1d1f ${Math.round(k.v * 100)}%,#6e7178)`;
      });
      if (moving) raf = requestAnimationFrame(paint);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const move = (e) => { if (e.pointerType === 'touch') return; sweeping = false; const b = line.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; go(); };
    let sweeping = !calm;
    const zone = line.parentElement;
    if (!calm) { zone.addEventListener('pointermove', move); zone.addEventListener('pointerleave', leave); }
    function leave() { px = -999; go(); }
    window.addEventListener('resize', measure);
    // one pass on arrival shows what the line does, also where there is no pointer
    (async () => {
      await wait(900);
      const wide = Math.max(...cells.map((k) => k.x)) + 120, rows = [...new Set(cells.map((k) => Math.round(k.y)))].sort((a, b) => a - b);
      for (const y of rows) for (let t0 = performance.now(), p = 0; p < 1 && sweeping && id === run;) {
        p = (performance.now() - t0) / 1300; px = -110 + p * (wide + 110); py = y; go();
        await new Promise(requestAnimationFrame);
      }
      if (sweeping && id === run) leave();
    })();
    stop = () => { cancelAnimationFrame(raf); zone.removeEventListener('pointermove', move); zone.removeEventListener('pointerleave', leave); window.removeEventListener('resize', measure); };
  }

  // Where the dot of an "i" sits in this font, read from its pixels (in em from the baseline).
  function iDot(host) {
    const s = getComputedStyle(host), c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
    c.width = 200; c.height = 260; x.font = `${s.fontWeight} 200px ${s.fontFamily}`; x.fillText('i', 40, 220);
    const d = x.getImageData(0, 0, 200, 260).data, row = (y) => { let a = -1, b = -1; for (let i = 0; i < 200; i++) if (d[(y * 200 + i) * 4 + 3] > 127) { if (a < 0) a = i; b = i; } return a < 0 ? null : [a, b]; };
    let y = 0; while (y < 260 && !row(y)) y++;
    const top = y; let l = 200, r = 0;
    while (y < 260 && row(y)) { const [a, b] = row(y); l = Math.min(l, a); r = Math.max(r, b); y++; }
    if (y >= 215) return { x: .13, y: .68, d: .15 };
    return { x: ((l + r + 1) / 2 - 40) / 200, y: (220 - (top + y) / 2) / 200, d: (y - top) / 200 };
  }

  function dot(list, show, id) {
    const keys = [];
    let seat, stopMark;
    list.forEach(([t, key]) => {
      const s = el(key ? 'lm-key' : '', '');
      if (key && !zh() && t[0] === 'i') { seat = el('lm-i', 'ı'); s.append(seat, t.slice(1)); }
      else if (zh() && t === '。') { s.textContent = t; s.className = 'lm-stop'; stopMark = s; }
      else s.textContent = t;
      if (key) keys.push(s);
      show.append(s);
    });
    const ball = el('lm-dot'); line.parentElement.append(ball);
    const box = () => line.parentElement.getBoundingClientRect(), zoom = () => line.currentCSSZoom || 1;
    const rel = (r) => { const b = box(), z = zoom(); return { x: (r.left - b.left) / z, y: (r.top - b.top) / z, w: r.width / z, h: r.height / z }; };
    const home = () => {
      const fs = parseFloat(getComputedStyle(line).fontSize);
      if (stopMark) { const r = rel(stopMark.getBoundingClientRect()); return { x: r.x + fs * .24, y: r.y + r.h * .68, d: fs * .26 }; }
      const m = iDot(seat), base = document.createElement('span');
      base.style.cssText = 'display:inline-block;width:0;height:0'; seat.prepend(base);
      const b = rel(base.getBoundingClientRect()); base.remove();
      const d = m.d * fs * 1.75;                       // a touch larger than the real dot, so the colour reads
      return { x: b.x + m.x * fs, y: b.y - m.y * fs - (d - m.d * fs) * .42, d };
    };
    const put = (p, sx = 1, sy = 1) => { ball.style.transform = `translate(${p.x - p.d / 2}px,${p.y - p.d / 2}px) scale(${sx},${sy})`; ball.style.width = ball.style.height = p.d + 'px'; };
    const settle = () => { if (id === run && !busy) put(home()); };
    let busy = false;
    const hop = (a, b, lift, ms) => new Promise((done) => {
      const t0 = performance.now();
      const f = (now) => {
        if (id !== run) return done();
        const t = Math.min(1, (now - t0) / ms), y = a.y + (b.y - a.y) * t - lift * 4 * t * (1 - t);
        const air = Math.sin(Math.PI * t) * .14;
        put({ x: a.x + (b.x - a.x) * t, y, d: a.d + (b.d - a.d) * t }, 1 - air, 1 + air);
        t < 1 ? requestAnimationFrame(f) : done();
      };
      requestAnimationFrame(f);
    });
    const land = async (p) => { for (const [x, y] of [[1.35, .7], [.92, 1.1], [1, 1]]) { if (id !== run) return; put({ ...p, y: p.y + p.d * (1 - y) / 2 }, x, y); await wait(55); } };
    async function play() {
      if (busy || calm || id !== run) return;
      busy = true;
      const h = home(), from = rel(hello.querySelector('.hf-dot').getBoundingClientRect()), src = document.createRange();
      src.selectNodeContents(hello.querySelector('.hf-dot'));
      const top = rel(keys[0].getBoundingClientRect()), fs = parseFloat(getComputedStyle(line).fontSize);
      const start = { x: from.x + from.w / 2, y: from.y + from.h * .78, d: from.w * .72 };   // leaves at the size of the full stop, shrinks on the way
      const mid = { x: top.x + top.w / 2, y: top.y + top.h * .5 - fs * .42, d: h.d };
      ball.style.visibility = 'visible'; line.classList.add('is-wait');
      await hop(start, mid, fs * 1.1, 620); keys[0].style.color = 'var(--text-strong,#1d1d1f)'; await land(mid);
      await hop(mid, h, fs * .9, 480); line.classList.remove('is-wait'); keys[0].style.color = ''; await land(h);
      busy = false; settle();
    }
    if (calm) settle();
    else { ball.style.visibility = 'hidden'; line.classList.add('is-wait'); Promise.all([document.fonts?.ready, wait(900)]).then(play); }
    const again = () => play();
    hello.addEventListener('pointerenter', again); keys.forEach((k) => k.addEventListener('pointerenter', again));
    window.addEventListener('resize', settle);
    stop = () => { ball.remove(); hello.removeEventListener('pointerenter', again); window.removeEventListener('resize', settle); };
  }

  // hero-flow.js rewrites the line on a language change; ours follows right after it.
  new MutationObserver(build).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
  build();
  window.lineMarkReplay = build;
})();
