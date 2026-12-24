/* The line under the hello, with the guide acting on it (Dec 2026).
   html[data-line] picks the version:
     tidy: the letters start as a heap; the guide somersaults in and they fall into order. Knock them about and he tidies up.
     wipe: the line starts fogged; he wipes it clean and switches "intuitive" on. Hover "clear" to breathe on it, press "intuitive" to switch it.
     toy:  "clear" and "intuitive" are glossy toy letters in his own material. Flick them, press them; he hops across them.
   There is only one guide: he leaves his capsule for this and goes back in afterwards. */
(() => {
  'use strict';
  const kind = document.documentElement.dataset.line, root = document.querySelector('.hf');
  if (!root || !['tidy', 'wipe', 'toy'].includes(kind)) return;
  const intro = root.querySelector('.hf-intro'), line = root.querySelector('.hf-subline'), actor = root.querySelector('.gg-character');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zh = () => document.documentElement.dataset.language === 'zh';
  const zoom = () => document.documentElement.currentCSSZoom || 1;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + Math.random() * (b - a);
  const TEXT = { en: [['Designing', 0], ['clear', 1, ','], ['intuitive', 2], ['experiences', 0], ['for', 0], ['complex', 0], ['systems.', 0]],
    zh: [['为复杂系统，', 0], ['设计', 0], ['清晰', 1, '、'], ['直观', 2], ['的体验。', 0]] };
  const FILE = { 清: 'qing', 晰: 'xi', 直: 'zhi', 观: 'guan' };
  const WIDE = { c: .55, l: .23, e: .60, a: .60, r: .47, i: .25, n: .60, t: .50, u: .60, v: .60 };
  let chars = [], words = {}, rows = [];

  /* ---- the words ---- */
  const build = () => {
    const parts = TEXT[zh() ? 'zh' : 'en'], gap = zh() ? '' : ' ';
    line.className = `hf-subline lx lx-${kind}`;
    line.replaceChildren();
    const sr = document.createElement('span'); sr.className = 'lx-sr'; sr.textContent = parts.map(p => p[0] + (p[2] || '')).join(gap);
    const show = document.createElement('span'); show.setAttribute('aria-hidden', 'true');
    chars = []; words = {};
    parts.forEach(([word, key, tail], n) => {
      const w = document.createElement('span'); w.className = 'lx-w';
      const k = key ? document.createElement('span') : w; if (key) { k.className = 'lx-w lx-key'; w.append(k); words[key] = k; }
      const add = (ch, box, toy, i) => {
        const c = document.createElement('span'); c.className = 'lx-c'; c.style.setProperty('--i', i);
        const o = { el: c, ch, key, x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, loose: false, fog: 0, want: 0, turn: 0, spin: 0, sq: 1, vsq: 0 };
        if (toy) { const i = document.createElement('i'); i.style.backgroundImage = `url(assets/guide/line/${FILE[ch] || ch}.webp)`; c.style.setProperty('--a', `${WIDE[ch] || 1.06}em`); c.append(i); o.pic = i; } else c.textContent = ch;
        box.append(c); chars.push(o);
      };
      [...word].forEach((ch, i) => add(ch, k, key && kind === 'toy', i));
      if (tail) add(tail, w, false, 0);
      show.append(w); if (n < parts.length - 1) show.append(gap || document.createElement('wbr'));
    });
    line.append(sr, show);
    if (kind === 'wipe') { words[2].classList.add('lx-on-off'); const r = document.createElement('span'); r.className = 'lx-rays'; r.innerHTML = '<i></i><i></i><i></i>'; words[2].append(r); }
    measure();
  };
  // Where each letter lives, in layout px from the intro's corner.
  const local = el => { const a = el.getBoundingClientRect(), b = intro.getBoundingClientRect(), z = zoom(); return { x: (a.left - b.left) / z, y: (a.top - b.top) / z, w: a.width / z, h: a.height / z }; };
  const measure = () => {
    chars.forEach(c => { c.el.style.transform = 'none'; });
    rows = [];
    chars.forEach(c => {
      const b = local(c.el); c.hx = b.x + b.w / 2; c.w = b.w; c.base = c.pic ? b.y + b.h : b.y + b.h * .80;
      let row = rows.find(r => Math.abs(r.base - c.base) < 18);
      if (!row) rows.push(row = { base: c.base, list: [] });
      row.list.push(c); c.row = row;
    });
    rows.forEach(r => { r.base = Math.max(...r.list.map(c => c.base)); r.l = Math.min(...r.list.map(c => c.hx - c.w / 2)); r.r = Math.max(...r.list.map(c => c.hx + c.w / 2)); });
    chars.forEach(paint);
  };
  const paint = c => {
    const moving = c.x || c.y || c.r;
    c.el.style.transform = moving ? `translate(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px) rotate(${c.r.toFixed(1)}deg)` : 'none';
    if (kind === 'wipe') { c.el.style.filter = c.fog > .02 ? `blur(${(c.fog * 5.5).toFixed(1)}px)` : ''; c.el.style.opacity = c.fog > .02 ? (1 - c.fog * .45).toFixed(2) : ''; }
    if (c.pic) {
      const f = ((Math.round((c.turn - 12) / 15) % 24) + 24) % 24;
      c.pic.style.backgroundPosition = `${f % 6 * 20}% ${Math.floor(f / 6) * 100 / 3}%`;
      c.pic.style.transform = c.sq === 1 ? '' : `scale(${(2 - c.sq).toFixed(3)},${c.sq.toFixed(3)})`;
    }
  };

  /* ---- the guide ---- */
  const CLIP = { idle: [0, 12, 12], blink: [12, 3, 14], run: [15, 8, 18], flip: [23, 12, 24], wipe: [35, 8, 20], press: [43, 8, 14], wave: [51, 12, 14], jump: [63, 6, 14] };
  const g = document.createElement('div'); g.className = 'lx-guide'; g.setAttribute('aria-hidden', 'true'); intro.append(g);
  const me = { x: 0, y: 0, s: 1, dir: 1, clip: 'idle', t0: 0, len: 0, out: false, move: null };
  let job = 0;
  const box = () => intro.clientWidth < 600 ? 88 : kind === 'toy' ? 96 : 104;
  const den = () => { const b = local(actor.querySelector('.gg-body')); return { x: b.x + b.w / 2, y: b.y + b.h * .81875, s: b.w / box() }; };
  const play = (clip, len = 0) => { me.clip = clip; me.t0 = performance.now(); me.len = len; }; // len: play once over len ms, else loop
  const go = (x, y, ms, { arc = 0, s = 1, ease = t => t } = {}) => new Promise(done => { if (me.move) me.move.done(); me.move = { x0: me.x, y0: me.y, s0: me.s, x, y, s, ms, arc, ease, t0: performance.now(), done }; wake(); });
  const io = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
  const out = () => { if (me.out) return; const d = den(); Object.assign(me, d, { out: true, dir: 1 }); g.style.setProperty('--lx-box', `${box()}px`); g.classList.add('is-out'); root.classList.add('lx-away'); wake(); };
  const inside = () => { me.out = false; me.move = null; g.classList.remove('is-out'); root.classList.remove('lx-away'); };
  const face = x => { me.dir = x < me.x - 2 ? -1 : 1; };
  const runTo = (x, y = me.y, v = 460) => { face(x); play('run'); return go(x, y, clamp(Math.abs(x - me.x) / v * 1000, 120, 1300)); };
  const hop = (x, y, ms = 420, arc = 34) => { face(x); play('jump', ms + 60); return go(x, y, ms, { arc, ease: t => t }); };
  const flip = (x, y, ms = 620, arc = 44) => { face(x); play('flip', ms + 40); return go(x, y, ms, { arc, ease: t => t }); };
  const home = async mine => { const d = den(); face(d.x); play('flip', 560); await go(d.x, d.y, 540, { arc: 40, s: d.s }); if (mine === job) inside(); };
  // One performance at a time. A step that finds a newer job simply stops.
  const act = async fn => { const mine = ++job, on = () => mine === job; out(); try { await fn(on); } finally { if (on()) await home(mine); } };
  const free = () => root.dataset.step === 'idle';

  /* ---- one loop for letters and guide; it sleeps when nothing moves ---- */
  let raf = 0, last = 0;
  const wake = () => { if (!raf && !still) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const tick = now => {
    const dt = Math.min(.034, (now - last) / 1000) || .016; last = now; let busy = false;
    for (const c of chars) if (step(c, dt)) { busy = true; paint(c); }
    if (me.out) {
      watch(); busy = true; const m = me.move;
      if (m) { const t = clamp((now - m.t0) / m.ms, 0, 1), e = m.ease(t); me.x = m.x0 + (m.x - m.x0) * e; me.y = m.y0 + (m.y - m.y0) * e - m.arc * 4 * t * (1 - t); me.s = m.s0 + (m.s - m.s0) * e; if (t === 1) { me.move = null; m.done(); } }
      const [from, n, fps] = CLIP[me.clip], a = now - me.t0;
      const f = from + (me.len ? Math.min(n - 1, Math.floor(a / me.len * n)) : Math.floor(a / 1000 * fps) % n), b = box();
      g.style.backgroundPosition = `${f % 12 * 100 / 11}% ${Math.floor(f / 12) * 20}%`;
      g.style.transform = `translate(${(me.x - b / 2).toFixed(1)}px,${(me.y - b * .81875).toFixed(1)}px) scale(${(me.s * me.dir).toFixed(3)},${me.s.toFixed(3)})`;
    }
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  // Letter physics. Loose letters fall and lie on the baseline; the others spring to where they belong.
  const step = (c, dt) => {
    if (c.fog !== c.want) { c.fog += clamp(c.want - c.fog, -dt * 5, dt * 3); if (Math.abs(c.fog - c.want) < .02) c.fog = c.want; if (!c.x && !c.y) return true; }
    if (c.loose) {
      c.vy += 1500 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt;
      if (c.y > c.floor) { c.y = c.floor; if (c.vy > 90) { c.vy *= -.38; c.vx *= .6; c.vr *= .5; } else { c.vy = 0; c.vx *= .7; c.vr *= .6; } }
      return Math.abs(c.vx) + Math.abs(c.vy) + Math.abs(c.vr) > 2;
    }
    const spring = (p, v, k, d, to = 0) => { v += ((to - p) * k - v * d) * dt; return [p + v * dt, v]; };
    if (!c.x && !c.y && !c.r && !c.vx && !c.vy && !c.vr && c.sq === 1 && !c.vsq && !c.turn && !c.spin) return false;
    if (c.pic) { // toys: gravity and a bounce, a spin that winds down to face front, a firm press
      if (c.y < 0 || c.vy) { c.vy += 1700 * dt; c.y += c.vy * dt; if (c.y >= 0) { c.y = 0; if (c.vy > 120) { c.vsq -= c.vy / 55; c.vy *= -.32; } else c.vy = 0; } }
      const to = Math.round(c.turn / 360) * 360, near = Math.abs(c.spin) < 260;
      [c.turn, c.spin] = near ? spring(c.turn, c.spin, 60, 9, to) : [c.turn + c.spin * dt, c.spin * (1 - 1.5 * dt)];
      if (near && Math.abs(c.turn - to) < 1 && Math.abs(c.spin) < 6) c.turn = c.spin = 0;
      [c.sq, c.vsq] = spring(c.sq, c.vsq, 620, 24, c.down ? .8 : 1); if (!c.down && Math.abs(c.sq - 1) < .004 && Math.abs(c.vsq) < .05) { c.sq = 1; c.vsq = 0; }
      return true;
    }
    [c.x, c.vx] = spring(c.x, c.vx, 210, 21); [c.y, c.vy] = spring(c.y, c.vy, 210, 19); [c.r, c.vr] = spring(c.r, c.vr, 190, 18);
    if (Math.abs(c.x) + Math.abs(c.y) + Math.abs(c.r) < .25 && Math.abs(c.vx) + Math.abs(c.vy) + Math.abs(c.vr) < 6) c.x = c.y = c.r = c.vx = c.vy = c.vr = 0;
    return true;
  };

  /* ---- pointer, in the same layout px ---- */
  const at = e => { const b = intro.getBoundingClientRect(), z = zoom(); return { x: (e.clientX - b.left) / z, y: (e.clientY - b.top) / z }; };
  let prev = null, quiet = 0;
  const later = (fn, ms) => { clearTimeout(quiet); quiet = setTimeout(fn, ms); };
  const near = (p, d) => chars.filter(c => Math.hypot(c.hx + c.x - p.x, (c.base + c.y - 9 - p.y) * 1.2) < d);

  const V = {
    tidy: {
      ready() { // a heap in the middle of every row
        rows.forEach(r => { const mid = (r.l + r.r) / 2; r.list.forEach(c => { c.loose = true; c.floor = rnd(-3, 5); c.x = (mid - c.hx) * rnd(.45, .8) + rnd(-26, 26); c.y = -rnd(0, 20); c.r = rnd(-150, 150); c.vx = c.vy = c.vr = 0; paint(c); }); });
        wake();
      },
      async intro(on) {
        for (const r of rows) {
          if (!on()) return;
          await flip((r.l + r.r) / 2, r.base + 5, 640, 40); if (!on()) return;
          r.list.forEach((c, i) => { c.vy = -rnd(150, 330); c.vx = (c.hx - (r.l + r.r) / 2) * 1.2; c.vr = rnd(-300, 300); setTimeout(() => { c.loose = false; }, 130 + i * 13); });
          wake(); play('idle'); await wait(260);
        }
        await wait(330); if (!on()) return;
        await runTo(rows.at(-1).r - 8, undefined, 620); if (!on()) return; me.dir = 1; play('wave', 850); await wait(860);
      },
      knock(p, vx, d) {
        const hit = near(p, d); if (!hit.length) return;
        hit.forEach(c => { c.loose = true; c.floor = rnd(-2, 5); c.vx = clamp(vx * .35, -260, 260) + rnd(-50, 50); c.vy = -rnd(120, 260); c.vr = rnd(-420, 420); });
        wake(); later(() => V.clean(), 650);
      },
      clean() {
        if (!chars.some(c => c.loose)) return;
        if (!free()) { chars.forEach(c => { c.loose = false; }); wake(); return; }
        act(async on => {
          for (const r of rows) {
            const mess = r.list.filter(c => c.loose); if (!mess.length) continue;
            const l = Math.min(...mess.map(c => c.hx)), e = Math.max(...mess.map(c => c.hx));
            await flip(clamp(l - 24, 6, 1e4), r.base + 5, 520, 40); if (!on()) return;
            const run = runTo(e + 22, undefined, 330); sweep = r; await run; sweep = null; if (!on()) return;
            r.list.forEach(c => { c.loose = false; }); wake();
          }
          play('jump', 420); await wait(420);
        });
      },
      move(p, vx) { if (Math.abs(vx) > 40) V.knock(p, vx, 24); },
      tap(p) { V.knock(p, 0, 52); },
    },
    wipe: {
      ready() { chars.forEach(c => { c.fog = c.want = 1; paint(c); }); },
      async pass(on) { // glove first: he stands a little behind what he is cleaning
        for (const r of rows) {
          if (!r.list.some(c => c.want > 0) && words[2].classList.contains('is-on')) continue;
          const y = r.base + 7, reach = box() * .28;
          await flip(r.l - reach + 4, y, 560, 40); if (!on()) return;
          me.dir = 1; const sw = r.list.find(c => c.key === 2), off = !words[2].classList.contains('is-on');
          sweep = r;
          const slide = async x => { play('wipe'); await go(x, y, Math.max(120, Math.abs(x - me.x) / 330 * 1000)); };
          if (sw && off) { await slide(sw.hx - reach + 8); if (!on()) return; play('press', 520); await wait(300); if (!on()) return; words[2].classList.add('is-on'); chars.forEach(c => { if (c.key === 2) c.want = 0; }); await wait(420); if (!on()) return; }
          await slide(r.r - reach + 6); sweep = null; if (!on()) return;
          r.list.forEach(c => { c.want = 0; }); wake();
        }
        play('wave', 800); await wait(810);
      },
      intro(on) { return V.pass(on); },
      clean() { if (chars.some(c => c.want > 0) || !words[2].classList.contains('is-on')) { if (free()) act(V.pass); else { chars.forEach(c => { c.want = 0; }); words[2].classList.add('is-on'); wake(); } } },
      enter(key) { if (key === 1 && !me.out) { chars.forEach(c => { if (c.key === 1 && c.fog < .1) c.want = .9; }); wake(); later(V.clean, 1300); } },
      move(p) { const hit = near(p, 20).filter(c => c.fog > .35 || (c.want && c.fog === c.want)); if (hit.length && !me.out) { hit.forEach(c => { c.want = 0; }); wake(); later(V.clean, 1300); } },
      tap(p, key) {
        if (key === 2) { words[2].classList.toggle('is-on'); later(V.clean, 900); return; }
        if (me.out) return;
        chars.forEach(c => { c.want = 1; }); wake(); later(V.clean, 1500);
      },
    },
    toy: {
      ready() { chars.forEach(c => { if (c.pic) { c.y = -.01; c.pic.style.opacity = 0; } }); },
      async intro(on) {
        const toys = chars.filter(c => c.pic);
        toys.forEach((c, i) => setTimeout(() => { c.pic.style.opacity = ''; c.y = -46; c.vy = 60; c.turn = -200; c.spin = 420; wake(); }, i * 55));
        await wait(420); if (!on()) return;
        await V.walk(on, [1, 2]);
      },
      async walk(on, keys) {
        for (const k of keys) {
          const list = chars.filter(c => c.key === k && c.pic), n = list.length, picks = n < 3 ? list : n < 7 ? [list[0], list[2], list[4]] : [list[0], list[2], list[5], list[8]];
          for (const c of picks) {
            const top = c.base - (zh() ? .86 : 'lit'.includes(c.ch) ? .7 : .52) * parseFloat(getComputedStyle(c.el).fontSize);
            await hop(c.hx, top + 2, c === picks[0] ? 480 : 300, c === picks[0] ? 40 : 20); if (!on()) return;
            c.vsq = -7; c.spin += me.dir * 40; wake(); await wait(50); if (!on()) return;
          }
        }
        me.dir = 1; play('wave', 760); await wait(780);
      },
      move(p, vx) { near(p, 26).forEach(c => { if (c.pic && Math.abs(vx) > 60) { c.spin = clamp(c.spin + vx * .5, -900, 900); if (!c.y) { c.y = -.01; c.vy = -110; } wake(); } }); },
      down(p) { const c = near(p, 34).filter(c => c.pic).sort((a, b) => Math.abs(a.hx - p.x) - Math.abs(b.hx - p.x))[0]; if (c) { c.down = true; c.sq = .99; wake(); } return !!c; },
      up() { chars.forEach(c => { if (c.down) { c.down = false; c.y = -.01; c.vy = -330; c.spin = 620; wake(); later(() => { if (free() && !me.out) act(on => V.walk(on, [c.key])); }, 1100); } }); },
    },
  }[kind];

  // While he crosses a row, letters fall into place (or come clean) as he reaches them.
  let sweep = null;
  const watch = () => { if (sweep) { const x = me.x + (kind === 'wipe' ? box() * .28 : 4); sweep.list.forEach(c => { if (c.hx < x) { if (c.loose) { c.loose = false; c.vy = -160; } if (kind === 'wipe') c.want = 0; } }); } };

  line.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const p = at(e), t = performance.now(); if (prev && V.move) V.move(p, (p.x - prev.x) / Math.max(8, t - prev.t) * 1000); prev = { ...p, t }; });
  line.addEventListener('pointerleave', () => { prev = null; });
  line.addEventListener('pointerover', e => { if (e.pointerType !== 'touch' && V.enter) { const k = e.target.closest('.lx-key'); if (k && !k.contains(e.relatedTarget)) V.enter(k === words[1] ? 1 : 2); } });
  line.addEventListener('click', e => { const k = e.target.closest('.lx-key'); if (V.tap) V.tap(at(e), k ? (k === words[1] ? 1 : 2) : 0); });
  if (V.down) { line.addEventListener('pointerdown', e => V.down(at(e))); addEventListener('pointerup', V.up); addEventListener('pointercancel', () => { chars.forEach(c => { c.down = false; }); wake(); }); }
  // Talking to him in the capsule always wins: he goes straight back in.
  new MutationObserver(() => { if (!free() && me.out) { sweep = null; const mine = ++job; chars.forEach(c => { c.loose = false; c.want = 0; }); if (words[2]) words[2].classList.add('is-on'); home(mine); } }).observe(root, { attributes: true, attributeFilter: ['data-step'] });
  new MutationObserver(() => { job++; sweep = null; inside(); clearTimeout(quiet); build(); if (kind === 'wipe') words[2].classList.add('is-on'); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
  let wide = innerWidth; addEventListener('resize', () => { if (innerWidth === wide) return; wide = innerWidth; job++; sweep = null; inside(); chars.forEach(c => { Object.assign(c, { x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, loose: false }); }); measure(); });

  build();
  if (still) { if (kind === 'wipe') words[2].classList.add('is-on'); return; }
  V.ready();
  window.lineReplay = () => { build(); V.ready(); if (words[2]) words[2].classList.remove('is-on'); act(V.intro); };
  const img = new Image(); img.src = 'assets/guide/line/moves.webp';
  Promise.all([img.decode().catch(() => {}), document.fonts.ready, wait(700)]).then(() => { measure(); if (free()) act(V.intro); else { chars.forEach(c => { c.loose = false; c.want = 0; if (c.pic) c.pic.style.opacity = ''; }); if (words[2]) words[2].classList.add('is-on'); wake(); } });
})();
