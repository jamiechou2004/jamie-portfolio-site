/* Page to page, seen through the eyes of the homepage opening (eye-intro.js): the page shrinks into two eyes,
   they blink once, and grow into the next page. About 0.8 s plus loading; the eyes keep blinking if a page is slow.
   Loaded in <head> right after eye-intro.js (or first, on pages without it), so its click handler runs before the plain fade in portfolio-2027.js.
   Not for: new-tab clicks, #links, downloads, browser back/forward, reduced motion, a first visit to About (it has its own opening),
   and links that already have a transition of their own (the guide's "Let's go", chat answers).
   ONLY_PROJECTS: true plays it only when a project is opened; every other click keeps today's behaviour. ?turn=projects / ?turn=all tries either, for this tab.
   To remove for good: delete this file and its tag in every page. */
(() => {
  'use strict';
  let ONLY_PROJECTS = false;
  const PROJECTS = ['chance', 'shopwise', 'axel', 'tiktok', 'honda', 'quizlet', 'roughly', 'moodlog', 'awakening'];
  const PAGES = ['', 'index', 'work', 'about', 'lab', 'resume', ...PROJECTS];
  const KEY = 'page-eyes', TURN = 'page-eyes-turn', html = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  const store = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch {} }, del(k) { try { sessionStorage.removeItem(k); } catch {} } };
  const ask = new URLSearchParams(location.search).get('turn'); if (ask) store.set(TURN, ask);
  if (store.get(TURN)) ONLY_PROJECTS = store.get(TURN) === 'projects';

  const CLOSE = .32, BLINK = .17, OPEN = .4, SLOW = 1.5; // seconds; SLOW: longest wait for a page to be ready
  const clamp = v => Math.min(1, Math.max(0, v)), lerp = (a, b, u) => a + (b - a) * u;
  const nameOf = url => url.pathname.replace(/^\//, '').replace(/\.html$/, '');

  function eyes() {
    const cover = document.createElement('canvas'), g = cover.getContext('2d');
    cover.setAttribute('aria-hidden', 'true'); cover.dataset.pageEyes = '';
    // polish.css scales the whole site on wide windows; this undoes it here, so one unit is one screen pixel.
    cover.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;display:block;cursor:default;touch-action:none;zoom:calc(1 / var(--z, 1))';
    let W, H, w0, w1, last = null;
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cover.width = Math.round(W * dpr); cover.height = Math.round(H * dpr); cover.style.width = `${W}px`; cover.style.height = `${H}px`;
      w0 = Math.max(30, Math.min(52, W * .036)); w1 = Math.hypot(W, H) * 1.36 * .52; // eye width: at rest, and when the page fills the screen
      g.setTransform(cover.width / W, 0, 0, cover.height / H, 0, 0);
      if (last) draw(...last); // resizing wipes a canvas
    };
    // wide: 0 eyes at rest, 1 the whole page. lid: 1 open, 0 shut.
    const draw = (wide, lid) => {
      last = [wide, lid];
      const w = w0 * (w1 / w0) ** wide, h = Math.max(w * .14, w * 46 / 26 * lid), gap = w * lerp(58 / 26, .55, clamp(wide * 1.15)), white = 1 - clamp(wide / .3);
      g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      g.beginPath(); for (const side of [-1, 1]) g.roundRect(W / 2 + side * gap / 2 - w / 2, H / 2 - h / 2, w, h, w / 2 > h / 2 ? h / 2 : w / 2);
      if (white < 1) { g.globalCompositeOperation = 'destination-out'; g.fill(); g.globalCompositeOperation = 'source-over'; }
      if (white) { g.globalAlpha = white; g.fillStyle = '#fff'; g.fill(); g.globalAlpha = 1; }
    };
    size(); return { cover, draw, size };
  }
  const play = (seconds, step, done) => { let from = 0; const tick = now => { from ||= now; const u = clamp((now - from) / 1000 / seconds); step(u); if (u < 1) requestAnimationFrame(tick); else done?.(); }; requestAnimationFrame(tick); };
  const lidAt = u => u > 0 && u < 1 ? Math.abs(u * 2 - 1) : 1;

  // Arriving: the same two eyes blink, then open onto this page.
  const sent = Number(store.get(KEY)) || 0; store.del(KEY);
  if (sent && Date.now() - sent < 10000 && !still.matches) {
    const { cover, draw, size } = eyes(); draw(0, 1); html.append(cover); addEventListener('resize', size);
    const page = new Promise(ok => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ok, { once: true }) : ok()).then(() => document.fonts?.ready);
    let ready = false; page.then(() => { ready = true; }); setTimeout(() => { ready = true; }, SLOW * 1000);
    const open = () => play(OPEN, u => draw(1 - (1 - u) ** 2.2, 1), () => { removeEventListener('resize', size); cover.remove(); });
    const blink = () => play(BLINK, u => draw(0, lidAt(u)), () => ready ? open() : play(.35, () => draw(0, 1), () => ready ? open() : blink()));
    blink();
  }

  // Leaving: this page shrinks into the eyes. The next page is already being fetched from the moment the link is pointed at.
  const next = e => {
    const link = e.target instanceof Element && e.target.closest('a[href]');
    if (!link || link.target === '_blank' || link.hasAttribute('download') || still.matches) return null;
    const url = new URL(link.href, location.href), to = nameOf(url);
    if (url.origin !== location.origin || !PAGES.includes(to) || url.hash || url.pathname === location.pathname) return null;
    if (ONLY_PROJECTS && !PROJECTS.includes(to)) return null;
    if (to === 'about' && !store.get('jamie-about-enter')) return null;
    return url;
  };
  const fetched = new Set();
  const warm = e => { const url = next(e); if (!url || fetched.has(url.pathname)) return; fetched.add(url.pathname); const l = document.createElement('link'); l.rel = 'prefetch'; l.href = url.href; document.head.append(l); };
  document.addEventListener('pointerover', warm, { passive: true }); document.addEventListener('pointerdown', warm, { passive: true });
  let going = null;
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = next(e); if (!url) return;
    e.preventDefault(); if (going) return;
    const { cover, draw } = eyes(); going = cover; draw(1, 1); html.append(cover);
    play(CLOSE, u => draw(1 - (u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2), 1), () => {
      store.set(KEY, String(Date.now())); location.assign(url.href);
      const wait = () => { if (going === cover) play(.7, () => draw(0, 1), () => play(BLINK, u => draw(0, lidAt(u)), wait)); }; wait(); // a slow connection: keep blinking here until the next page answers
    });
  });
  // Coming back with the browser's back button can bring this page back exactly as it was left.
  addEventListener('pageshow', e => { if (e.persisted) { going?.remove(); going = null; store.del(KEY); } });
})();
