/* Homepage opening: two eyes on black look around, "Jamie Zhou" is written either side of them, they blink,
   then grow into two windows with the page inside and the visitor passes through. About 3 s, drawn in code
   from the first seconds of the showreel film, so it stays sharp at any size.
   Loaded in <head> right after xmas.js, before anything draws: it waits for the Christmas opening to end (html.xmas gone).
   Once per tab session. Not shown when the visitor comes from another page of this site, follows a #link, or prefers reduced motion.
   A click, key or scroll goes straight to the way in. ?eyes=1 shows it again, ?eyes=0 never.
   To remove for good: delete this file and its tag in index.html. */
(() => {
  'use strict';
  const html = document.documentElement, KEY = 'eye-intro', ask = new URLSearchParams(location.search).get('eyes');
  let seen = false; try { seen = !!sessionStorage.getItem(KEY); } catch {}
  let inside = false; try { inside = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch {}
  if (ask === '0' || matchMedia('(prefers-reduced-motion: reduce)').matches || html.classList.contains('xmas-door')) return;
  if (ask !== '1' && (html.classList.contains('xmas') || seen || inside || location.hash)) return;
  try { sessionStorage.setItem(KEY, '1'); } catch {}

  // The name as outlines (Bricolage Grotesque 600, 66 px, baseline 0), so it never waits for a font.
  const JAMIE = ['M1.65 0.49 0.65 -7.22Q1.36 -7.08 2.06 -7.03Q2.75 -6.99 3.03 -6.99Q5.69 -6.99 7.18 -7.87Q8.67 -8.76 9.26 -10.69Q9.85 -12.63 9.85 -15.75V-43.56H18.23V-15.57Q18.23 -10.24 16.76 -6.63Q15.28 -3.03 12.2 -1.2Q9.11 0.63 4.25 0.63Q3.58 0.63 3.01 0.59Q2.44 0.55 1.65 0.49Z', 'M31.21 0.89Q28.47 0.89 26.18 -0.11Q23.89 -1.12 22.51 -3.23Q21.12 -5.34 21.12 -8.66Q21.12 -11.62 22.25 -13.56Q23.37 -15.5 25.43 -16.72Q27.48 -17.94 30.22 -18.65Q32.95 -19.36 36.15 -19.86Q39.23 -20.39 40.86 -20.75Q42.5 -21.11 43.13 -21.72Q43.76 -22.34 43.76 -23.49Q43.76 -25.88 42.1 -27.27Q40.44 -28.67 37.54 -28.67Q35.77 -28.67 34.07 -28.03Q32.37 -27.38 31.21 -25.9Q30.04 -24.42 29.83 -21.9L22.32 -23.21Q22.62 -26.56 23.99 -28.89Q25.35 -31.21 27.51 -32.64Q29.66 -34.08 32.3 -34.73Q34.94 -35.38 37.76 -35.38Q42.41 -35.38 45.55 -33.72Q48.7 -32.07 50.32 -28.77Q51.94 -25.46 51.94 -20.48V-14.1Q51.95 -11.8 51.99 -9.42Q52.03 -7.04 52.1 -4.67Q52.17 -2.31 52.26 0H44.82Q44.8 -2.37 44.78 -4.82Q44.77 -7.28 44.78 -9.94H44.09Q43.51 -6.95 41.79 -4.48Q40.06 -2.01 37.39 -0.56Q34.71 0.89 31.21 0.89ZM34.34 -5.42Q35.82 -5.42 37.35 -5.99Q38.88 -6.56 40.23 -7.72Q41.58 -8.89 42.54 -10.69Q43.49 -12.5 43.81 -14.93L43.8 -18.06L45.49 -18.18Q44.67 -17.24 43.16 -16.71Q41.66 -16.19 39.84 -15.89Q38.02 -15.59 36.19 -15.25Q34.35 -14.92 32.82 -14.33Q31.28 -13.73 30.35 -12.7Q29.41 -11.66 29.41 -9.85Q29.41 -7.76 30.77 -6.59Q32.13 -5.42 34.34 -5.42Z', 'M56.18 0V-18.94L56.14 -34.47H63.29L62.9 -21H63.71Q64.33 -26.05 65.74 -29.21Q67.15 -32.37 69.42 -33.87Q71.68 -35.38 74.8 -35.38Q78.1 -35.38 80.16 -33.74Q82.23 -32.11 83.22 -28.93Q84.21 -25.75 84.15 -21.03H84.9Q85.49 -26.03 86.98 -29.19Q88.48 -32.35 90.86 -33.86Q93.23 -35.38 96.43 -35.38Q99.15 -35.38 101.18 -34.34Q103.2 -33.31 104.57 -31.26Q105.95 -29.2 106.62 -26.11Q107.3 -23.01 107.3 -18.9V0H98.92V-17.95Q98.92 -21.35 98.36 -23.58Q97.79 -25.81 96.62 -26.9Q95.45 -27.98 93.62 -27.98Q91.3 -27.98 89.57 -26.21Q87.84 -24.44 86.85 -21.15Q85.87 -17.87 85.8 -13.25V0H77.62V-18.01Q77.62 -21.4 77.04 -23.6Q76.45 -25.8 75.27 -26.89Q74.09 -27.98 72.27 -27.98Q70 -27.98 68.29 -26.29Q66.58 -24.6 65.58 -21.3Q64.59 -17.99 64.53 -13.2V0Z', 'M111.42 0V-34.47H119.76V0ZM115.57 -38.6Q113.06 -38.6 111.75 -39.67Q110.43 -40.74 110.43 -42.75Q110.43 -44.81 111.75 -45.86Q113.08 -46.92 115.57 -46.92Q118.11 -46.92 119.42 -45.85Q120.74 -44.78 120.74 -42.74Q120.74 -40.76 119.42 -39.68Q118.1 -38.6 115.57 -38.6Z', 'M140.18 0.89Q135.79 0.89 132.58 -0.39Q129.37 -1.68 127.25 -4.03Q125.12 -6.38 124.08 -9.59Q123.04 -12.8 123.04 -16.66Q123.04 -20.54 124.07 -23.94Q125.1 -27.33 127.16 -29.9Q129.22 -32.47 132.32 -33.92Q135.43 -35.38 139.57 -35.38Q143.52 -35.38 146.5 -34.03Q149.49 -32.69 151.43 -30.17Q153.36 -27.65 154.16 -24.12Q154.96 -20.59 154.53 -16.2L128.3 -15.87V-20.77L148.76 -21.07L146.85 -18.27Q147.16 -21.63 146.36 -23.94Q145.57 -26.25 143.86 -27.45Q142.15 -28.65 139.59 -28.65Q136.81 -28.65 134.91 -27.22Q133.01 -25.78 132.06 -23.16Q131.12 -20.54 131.12 -16.95Q131.12 -11.19 133.48 -8.34Q135.84 -5.48 140.26 -5.48Q142.3 -5.48 143.68 -6.05Q145.06 -6.61 145.92 -7.57Q146.78 -8.52 147.19 -9.73Q147.59 -10.93 147.66 -12.2L155.21 -11.3Q155.07 -8.83 154.14 -6.64Q153.21 -4.45 151.39 -2.76Q149.56 -1.07 146.79 -0.09Q144.01 0.89 140.18 0.89Z'], ZHOU = ['M1.78 0V-7.44L24.26 -35.97V-36.38H2.23V-43.56H33.87V-35.86L11.58 -7.57V-7.18H34.45V0Z', 'M37.43 0V-18.4L37.4 -46.02H45.82V-36.43Q45.82 -35.13 45.68 -33.23Q45.54 -31.33 45.29 -29.16Q45.05 -27 44.78 -24.83Q44.51 -22.66 44.28 -20.8H45.16Q45.85 -25.79 47.36 -29.02Q48.87 -32.25 51.35 -33.81Q53.84 -35.38 57.33 -35.38Q63.07 -35.38 65.88 -31.29Q68.68 -27.21 68.68 -19V0H60.31V-18.28Q60.31 -23.37 58.87 -25.72Q57.42 -28.08 54.42 -28.08Q51.74 -28.08 49.84 -26.28Q47.94 -24.49 46.89 -21.09Q45.85 -17.68 45.77 -12.82V0Z', 'M88.47 0.89Q83.53 0.89 79.69 -1.14Q75.85 -3.17 73.67 -7.21Q71.49 -11.25 71.49 -17.26Q71.49 -23.39 73.73 -27.4Q75.96 -31.41 79.8 -33.39Q83.63 -35.38 88.44 -35.38Q93.4 -35.38 97.22 -33.34Q101.05 -31.3 103.23 -27.27Q105.41 -23.23 105.41 -17.17Q105.41 -11.01 103.18 -7Q100.96 -2.99 97.12 -1.05Q93.28 0.89 88.47 0.89ZM88.67 -5.5Q91.31 -5.5 93.16 -6.81Q95.01 -8.12 95.99 -10.65Q96.98 -13.18 96.98 -16.74Q96.98 -20.5 95.94 -23.15Q94.9 -25.8 92.96 -27.25Q91.01 -28.69 88.25 -28.69Q85.65 -28.69 83.79 -27.37Q81.92 -26.04 80.93 -23.5Q79.93 -20.96 79.93 -17.36Q79.93 -11.74 82.25 -8.62Q84.57 -5.5 88.67 -5.5Z', 'M119.79 0.89Q113.91 0.89 111.06 -3.23Q108.21 -7.35 108.21 -15.86V-34.47H116.59V-16.27Q116.59 -11.05 118.03 -8.71Q119.48 -6.38 122.54 -6.38Q124.44 -6.38 125.93 -7.31Q127.41 -8.24 128.49 -10.07Q129.56 -11.91 130.14 -14.63Q130.71 -17.36 130.77 -20.99V-34.47H139.11V-15.69L139.14 0H131.96L132.33 -12.9H131.58Q130.93 -8.08 129.46 -5.04Q127.98 -1.99 125.6 -0.55Q123.21 0.89 119.79 0.89Z'];
  const JAMIE_W = 156.95, jamie = JAMIE.map(d => new Path2D(d)), zhou = ZHOU.map(d => new Path2D(d));

  // Drawing units are those of the 1920 px film.
  const EYE = { w: 26, h: 46, gap: 58 }, SIDE = 32, BASE = 22; // gap: eye centre to eye centre; SIDE: eye to name
  const OPEN = 1.7, WINDOW = 2.25, THROUGH = 2.4, END = 3.1; // seconds: eyes grow, become windows, the visitor goes through
  const BLINK = .16, BLINKS = [1.16, 1.4];

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), part = (t, a, b) => clamp((t - a) / (b - a)), lerp = (a, b, u) => a + (b - a) * u;
  const both = u => u < .5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2, out = u => 1 - (1 - u) ** 4;
  const lid = (t, at) => { const u = (t - at) / BLINK; return u > 0 && u < 1 ? Math.abs(u * 2 - 1) : 1; }; // 1 open, 0 shut

  const cover = document.createElement('canvas'), g = cover.getContext('2d');
  cover.setAttribute('aria-hidden', 'true');
  // polish.css scales the whole site on wide windows; this undoes it here, so one unit is one screen pixel.
  cover.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;display:block;background:#000;cursor:default;touch-action:none;zoom:calc(1 / var(--z, 1))';
  const bar = document.createElement('meta'); bar.name = 'theme-color'; bar.content = '#000000'; // the phone's own bars go black too
  document.head.prepend(bar); html.append(cover);

  let W = 0, H = 0, unit = 1, big = 1, huge = 1;
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cover.width = Math.round(W * dpr); cover.height = Math.round(H * dpr); cover.style.width = `${W}px`; cover.style.height = `${H}px`;
    unit = Math.min(W * .66 / 450, Math.max(.9, W / 1920));
    big = Math.min(W * .35 / EYE.w, H * .9 / EYE.h) / unit; huge = Math.hypot(W, H) * .68 / EYE.w / unit;
    g.setTransform(cover.width / W, 0, 0, cover.height / H, 0, 0);
  }

  function draw(t, open) {
    const grow = both(part(t, OPEN, WINDOW)), drift = part(t, WINDOW - .1, END), pass = part(t, THROUGH, END) ** 1.8;
    const s = big ** grow * lerp(1, 1.06, drift) * (huge / big) ** pass * unit; // even steps of zoom, like a camera moving in
    const look = 14 * both(part(t, .45, .55)) - 28 * both(part(t, .7, .82)) + 14 * both(part(t, .95, 1.05));
    const w = EYE.w * s, tall = EYE.h * s, h = Math.max(w * .14, tall * open), wide = big * unit * EYE.w;
    const gap = lerp(lerp(EYE.gap * s, w + Math.min(W * .08, wide * .34) * s / (big * unit), grow), w * .55, both(part(pass, 0, .9))), cx = W / 2 + look * unit;
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff';
    const edge = gap / 2 + w / 2 + (SIDE + (W < 900 ? JAMIE_W * grow : 0)) * unit, // on phones the name leaves the screen whole
      letters = Math.floor(part(t, .55, .85) * 5.01), more = Math.floor(part(t, .9, 1.12) * 4.01);
    const name = (paths, x) => { g.save(); g.translate(x, H / 2 + BASE * unit); g.scale(unit, unit); paths.forEach(p => g.fill(p)); g.restore(); };
    if (edge < W) { name(jamie.slice(5 - letters), W / 2 - edge - JAMIE_W * unit); name(zhou.slice(0, more), W / 2 + edge); }
    if (open <= 0) return;
    g.beginPath(); for (const side of [-1, 1]) g.roundRect(cx + side * gap / 2 - w / 2, H / 2 - h / 2, w, h, Math.min(w, h) / 2);
    const clear = part(t, WINDOW - .22, WINDOW + .08); // the white of the eyes turns into the page
    if (clear) { g.globalCompositeOperation = 'destination-out'; g.fill(); g.globalCompositeOperation = 'source-over'; cover.style.background = 'none'; }
    if (clear < 1) { g.globalAlpha = 1 - clear; g.fill(); g.globalAlpha = 1; }
  }

  // The page comes forward a little as the visitor goes in, and settles at its real size.
  let main = null;
  const settle = t => { if (t < OPEN || !(main ||= document.getElementById('main-content'))) return; main.style.transformOrigin = `50% ${scrollY + H / 2}px`; main.style.scale = lerp(.9, 1, out(part(t, WINDOW - .15, END))).toFixed(4); };

  // The way in opens once the page behind has its text and type; until then the eyes keep blinking. Never longer than 4 s.
  let ready = false; const wait = ms => new Promise(ok => setTimeout(ok, ms));
  const page = new Promise(ok => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ok, { once: true }) : ok()).then(() => document.fonts?.ready);
  Promise.race([page, wait(4000)]).then(() => { ready = true; });

  let t = 0, idle = 0, last = 0, raf = 0;
  const skip = e => { if (e.cancelable && (e.type === 'wheel' || e.type === 'touchmove')) e.preventDefault(); t = Math.max(t, OPEN); };
  const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
  function finish() { cancelAnimationFrame(raf); events.forEach(e => removeEventListener(e, skip)); removeEventListener('resize', size); cover.remove(); bar.remove(); if (main) main.style.scale = main.style.transformOrigin = ''; }
  function frame(now) {
    raf = requestAnimationFrame(frame); const step = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
    let open = out(part(t, .12, .3)); for (const b of BLINKS) open = Math.min(open, lid(t, b));
    if (t >= OPEN && !ready) { t = OPEN; idle += step; open = lid(idle % 1.5, .9); } // still loading
    else if (idle && lid(idle % 1.5, .9) < 1) { idle += step; open = lid(idle % 1.5, .9); } // let a blink finish first
    else t += step;
    if (t >= END) return finish();
    draw(t, t < .12 ? 0 : open); settle(t);
  }
  size(); addEventListener('resize', size); events.forEach(e => addEventListener(e, skip, { passive: false }));
  raf = requestAnimationFrame(frame);
})();
