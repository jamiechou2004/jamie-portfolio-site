/* The guide takes you there (Dec 2026). Played only when he is the one who sends you: a page button in an "Ask" chat answer (chat-travel.js),
   "Let's go" on the homepage (hero-flow.js) and the capsule on About (about-hero.js). Ordinary links never play it.
   The view dives into the guide: his black fills the screen, his two eyes come to the middle, the name of the place is written either side of them,
   they blink, and grow into two windows with the next page inside. Same drawing as the homepage opening, eye-intro.js.
   Loaded in <head> of every page he can lead to, before anything draws: this file is both the leaving and the arriving half.
   guideEyes.go(href, character) leaves; sessionStorage 'hf-arrive' ("time unit") tells the next page to finish it (about-enter.js reads it too, to skip its own opening). */
(() => {
  'use strict';
  const KEY = 'hf-arrive', still = matchMedia('(prefers-reduced-motion: reduce)');
  // What is written left and right of the eyes, [English, Chinese].
  const NAMES = {
    chance: ['Chance|AI'], shopwise: ['Shop|wise'], axel: ['Axel|SaaS'], tiktok: ['Tik|Tok'], honda: ['Honda|Connect'],
    work: ['My|work', '我的|作品'], about: ['About|me', '关于|我'], lab: ['My|Gallery', '逛逛|Gallery'], resume: ['My|résumé', '我的|简历'],
    awakening: ['Awake|ning'], moodlog: ['Mood|log'], roughly: ['Rough|ly'], quizlet: ['Quiz|let'],
  };
  const FONT = '600 66px "Bricolage Grotesque","PingFang SC","Noto Sans SC",system-ui,sans-serif';
  const EYE = { w: 26, h: 46, gap: 58 }, SIDE = 32, BASE = 22; // the film's units, for 66 px type; gap: eye centre to eye centre
  const DIVE = .55, WRITE = .38, SHUT = 1.2, BLINK = .18, OPEN = .55, SLOW = 4; // seconds; SLOW: longest wait for the next page
  const clamp = v => Math.min(1, Math.max(0, v)), part = (t, a, b) => clamp((t - a) / (b - a)), lerp = (a, b, u) => a + (b - a) * u;
  const both = u => u < .5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2, lidAt = u => u > 0 && u < 1 ? Math.abs(u * 2 - 1) : 1;

  function sheet() {
    const cover = document.createElement('canvas'), g = cover.getContext('2d'), s = { cover, g, W: 0, H: 0, redraw: null };
    cover.setAttribute('aria-hidden', 'true'); cover.dataset.guideEyes = '';
    // polish.css scales the whole site on wide windows; this undoes it here, so one unit is one screen pixel.
    cover.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;display:block;cursor:default;touch-action:none;zoom:calc(1 / var(--z, 1))';
    s.size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2); s.W = innerWidth; s.H = innerHeight;
      cover.width = Math.round(s.W * dpr); cover.height = Math.round(s.H * dpr); cover.style.width = `${s.W}px`; cover.style.height = `${s.H}px`;
      g.setTransform(cover.width / s.W, 0, 0, cover.height / s.H, 0, 0); s.redraw?.(); // resizing wipes a canvas
    };
    s.eyes = (x, y, w, h, gap) => { g.beginPath(); for (const side of [-1, 1]) g.roundRect(x + side * gap / 2 - w / 2, y - h / 2, w, h, Math.min(w, h) / 2); };
    s.size(); document.documentElement.append(cover); addEventListener('resize', s.size);
    s.remove = () => { removeEventListener('resize', s.size); cover.remove(); };
    return s;
  }
  // step(seconds) runs every frame until it returns true
  const run = step => { let t = 0, last = 0; const frame = now => { t += last ? Math.min(.05, (now - last) / 1000) : 0; last = now; if (!step(t)) requestAnimationFrame(frame); }; requestAnimationFrame(frame); };

  /* ---- Leaving ---- */
  let going = null;
  const splitName = (url, zh) => { if (url.origin !== location.origin) return ['', '']; const n = NAMES[url.pathname.replace(/^\//, '').replace(/\.html$/, '')]; return n ? (zh && n[1] || n[0]).split('|') : ['', '']; };
  function go(href, character, words) {
    const url = new URL(href, location.href);
    if (still.matches) { location.href = url.href; return; }
    if (going) return;
    const away = url.origin !== location.origin; // nobody opens the eyes on the other side: the name stays until that page shows
    const [left, right] = words || splitName(url, document.documentElement.dataset.language === 'zh');
    if (!away) { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = url.href; document.head.append(l); }
    const box = character.getBoundingClientRect(), s = going = sheet(), { g } = s, k = box.width / 160; // his box is 160 units wide, his eyes sit around (80, 60.5)
    s.away = away;
    const letters = [Array.from(left), Array.from(right)];
    let u = 1;
    const paint = t => {
      const { W, H } = s, dive = both(part(t, 0, DIVE)), x0 = box.left + 80 * k, y0 = box.top + 60.5 * k;
      g.font = FONT; const wl = g.measureText(left).width, wr = g.measureText(right).width;
      u = Math.min(Math.max(1, W / 1440) * 1.25, W * .84 / (EYE.gap + EYE.w + 2 * SIDE + wl + wr));
      // The whole name sits in the middle while it is read; the eyes move to the middle of the screen while they are shut.
      const mid = W / 2 + (away || t < SHUT + BLINK / 2 ? (wl - wr) / 2 * u : 0);
      const far = Math.hypot(Math.max(x0, W - x0), Math.max(y0, H - y0)) + 4;
      g.clearRect(0, 0, W, H); g.fillStyle = '#000'; g.beginPath(); g.arc(x0, y0, lerp(27 * k, far, dive), 0, 7); g.fill();
      const open = t < SHUT ? 1 : lidAt((t - SHUT) / BLINK % (away ? 9 : 5)); // still here: keep blinking
      const look = (-9 * both(part(t, DIVE, DIVE + .12)) + 18 * both(part(t, DIVE + .24, DIVE + .38)) - 9 * both(part(t, DIVE + .48, DIVE + .58))) * u; // reads the name
      const w = lerp(13 * k, EYE.w * u, dive), h = lerp(20 * k, EYE.h * u, dive);
      const x = lerp(x0, mid, dive), y = lerp(y0, H / 2, dive);
      g.fillStyle = '#fff'; s.eyes(x + look, y, w, Math.max(w * .14, h * open), lerp(29 * k, EYE.gap * u, dive)); g.fill();
      if (!away && t > SHUT + BLINK / 2) return; // the name goes with the blink
      const from = DIVE - .12, count = a => Math.round(part(t, from, from + WRITE) * a.length), edge = EYE.gap / 2 + EYE.w / 2 + SIDE;
      g.save(); g.translate(mid, H / 2 + BASE * u); g.scale(u, u); g.font = FONT;
      g.textAlign = 'right'; const l = letters[0].slice(letters[0].length - count(letters[0])).join(''); if (l) g.fillText(l, -edge, 0);
      g.textAlign = 'left'; const r = letters[1].slice(0, count(letters[1])).join(''); if (r) g.fillText(r, edge, 0);
      g.restore();
    };
    let sent = false, now = 0; s.redraw = () => paint(now);
    document.fonts?.load(FONT, left + right).catch(() => {});
    run(t => {
      if (going !== s) return true;
      paint(now = t);
      if (!sent && t >= SHUT + BLINK) { sent = true; if (!away) try { sessionStorage.setItem(KEY, `${Date.now()} ${u.toFixed(4)}`); } catch {} location.href = url.href; }
    });
  }
  // The browser's back button can bring this page back exactly as it was left.
  addEventListener('pageshow', e => { if (!e.persisted || !going) return; going.remove(); going = null; try { sessionStorage.removeItem(KEY); } catch {} dispatchEvent(new Event('guide-eyes-back')); });
  window.guideEyes = { go };

  /* ---- Arriving ---- */
  let note = ''; try { note = sessionStorage.getItem(KEY) || ''; sessionStorage.removeItem(KEY); } catch {}
  const [time, unit] = note.split(' ').map(Number);
  if (!time || !unit || Date.now() - time > 11000 || still.matches) return;
  const s = sheet(), { g } = s;
  const paint = (wide, open) => { // wide: 0 the eyes at rest, 1 the whole page
    const { W, H } = s, w0 = EYE.w * unit, w = w0 * (Math.hypot(W, H) * .71 / w0) ** wide, white = 1 - clamp(wide / .3);
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    s.eyes(W / 2, H / 2, w, Math.max(w * .14, w * EYE.h / EYE.w * open), w * lerp(EYE.gap / EYE.w, .55, clamp(wide * 1.15)));
    if (white < 1) { g.globalCompositeOperation = 'destination-out'; g.fill(); g.globalCompositeOperation = 'source-over'; }
    if (white) { g.globalAlpha = white; g.fillStyle = '#fff'; g.fill(); g.globalAlpha = 1; }
  };
  let ready = false, opened = -1, state = [0, 1]; s.redraw = () => paint(...state); s.redraw();
  const page = new Promise(ok => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ok, { once: true }) : ok()).then(() => document.fonts?.ready);
  Promise.race([page, new Promise(ok => setTimeout(ok, SLOW * 1000))]).then(() => { ready = true; });
  run(t => {
    const lid = opened < 0 ? lidAt((t % 1.1 - .8) / BLINK) : 1; // a slow page: he keeps blinking
    if (opened < 0 && ready && lid === 1) opened = t;
    const p = opened < 0 ? 0 : part(t, opened, opened + OPEN);
    state = [p < .5 ? 2 * p * p * .9 + p * .1 : 1 - (2 - 2 * p) ** 2 / 2 * .9 - (1 - p) * .1, lid]; s.redraw();
    if (p >= 1) { s.remove(); return true; }
  });
})();
