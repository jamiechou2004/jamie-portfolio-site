/* About opening (Dec 2026), black on white: the guide drops in upside down on a line, turns to face you, waves, then
   takes the line in both hands and hauls the sheet up; the page is underneath. Plays once per visit; any click, key or scroll skips ahead.
   Loaded in <head> so the page never flashes first. ?enter=1 replays it. Styles: about-enter.css. */
(() => {
  const root = document.documentElement, KEY = 'jamie-about-enter';
  const force = new URLSearchParams(location.search).has('enter');
  let seen = false, arriving = false;
  try { seen = !!sessionStorage.getItem(KEY); arriving = !!sessionStorage.getItem('hf-arrive'); } catch {}
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash || (!force && (seen || arriving || root.classList.contains('hf-arriving')))) return;
  try { sessionStorage.setItem(KEY, '1'); } catch {}
  root.classList.add('ae-wait');
  const FRAMES = 64, BOX = 240, FPS = 26; // the line meets the feet at (120, 26) of a 240 box
  // Four sheets of 4 x 4 frames, sharp on Retina; phones get the lighter set. A frame holds only the part of the box the guide uses.
  const PER = 16, COLS = 4, xmas = root.classList.contains('xmas'), CELL = xmas ? { x: 37.5 / 240, y: 12 / 240, w: 165 / 240 } : { x: 76 / 440, y: 22 / 440, w: 270 / 440 }; // xmas: with a hat, see xmas.js
  const set = Math.min(innerWidth, innerHeight) < 600 ? 'hang-s' : 'hang', base = new URL(xmas ? 'assets/xmas/' : 'assets/guide/toy/', document.currentScript.src).href;
  const load = n => { const i = new Image(); i.src = `${base}${set}-${n}.webp`; return i.decode().then(() => createImageBitmap(i)); };
  const done = () => { root.classList.remove('ae-wait', 'ae-lift'); };
  const ready = new Promise((ok, no) => { Promise.all([0, 1, 2, 3].map(load)).then(ok, no); setTimeout(no, 2500); });
  const dom = new Promise(ok => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ok, { once: true }) : ok());
  Promise.all([ready, dom]).then(([sheets]) => play(sheets), done);

  function play(sheets) {
    const zh = (() => { try { return localStorage.getItem('jamie-portfolio-language') === 'zh'; } catch { return false; } })();
    const el = document.createElement('div'); el.className = 'ae'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg class="ae-curtain"><path/><path class="ae-hem"/></svg><i class="ae-thread"></i><canvas class="ae-guide"></canvas><p class="ae-word"><span></span></p>';
    const [curtain, hem, thread, guide, word] = [el.querySelector('path'), el.querySelector('.ae-hem'), el.querySelector('.ae-thread'), el.querySelector('.ae-guide'), el.querySelector('.ae-word')];
    word.firstChild.textContent = zh ? '关于我' : 'About me';
    const pen = guide.getContext('2d'), tile = sheets[0].width / COLS;
    let shown = -1;
    document.body.append(el); root.classList.remove('ae-wait');
    const HOLD = 1880, PULL = 2080, END = 2860;
    let start = 0, skip = 0;
    const clamp = v => Math.max(0, Math.min(1, v)), inOut = v => v < .5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2;
    const jump = () => { const t = performance.now() - start + skip; if (start && t < HOLD) skip += HOLD - t; };
    ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(e => addEventListener(e, jump, { passive: true }));
    const frame = now => {
      if (!start) start = now;
      const t = now - start + skip, W = el.clientWidth, H = el.clientHeight, size = Math.min(640, W * 1.25, H * .74), k = size / BOX;
      const rest = H * .43 - 26 * k - size * .22; // where the feet hang
      const s = t / 1000, fall = t < 0 ? 0 : 1 - Math.exp(-7.5 * s) * Math.cos(8 * s); // a quick drop, one small bounce
      const dip = clamp((t - HOLD) / (PULL - HOLD)), up = clamp((t - PULL) / (END - PULL)), haul = inOut(up);
      const foot = -size + (rest + size) * fall + Math.sin(dip * Math.PI / 2) * H * .03 * (1 - up) - haul * (H * .62 + size * 1.7);
      const f = Math.max(0, Math.min(FRAMES - 1, Math.floor(s * FPS)));
      const sway = Math.sin(s * 3.4) * 2.6 * Math.exp(-s * .9);
      const cell = size * CELL.w, px = Math.min(tile, Math.round(cell * (devicePixelRatio || 1) * (+getComputedStyle(root).zoom || 1)));
      if (guide.width !== px) { guide.width = guide.height = px; pen.imageSmoothingQuality = 'high'; shown = -1; }
      if (shown !== f) { const n = f % PER; pen.clearRect(0, 0, px, px); pen.drawImage(sheets[Math.floor(f / PER)], n % COLS * tile, Math.floor(n / COLS) * tile, tile, tile, 0, 0, px, px); shown = f; }
      guide.style.cssText = `width:${cell}px;height:${cell}px;transform:translate(${W / 2 - size / 2 + size * CELL.x}px,${foot - 26 * k + size * CELL.y}px) rotate(${sway}deg)`;
      thread.style.transform = `translateX(${W / 2}px) scaleY(${Math.max(0, foot + 3 * k)})`;
      const w = clamp((t - 560) / 380), e = 1 - (1 - w) ** 3;
      word.style.transform = `translateY(${rest + (xmas ? 152 : 130) * k + H * .03 - haul * H * 1.5}px)`; word.firstChild.style.cssText = `opacity:${e};transform:translateY(${(1 - e) * 14}px)`;
      // the curtain is gathered from its middle, the sides follow
      const mid = H - inOut(clamp(up * 1.18)) * H * 1.5, side = H - inOut(clamp(up * 1.12 - .12)) * H * 1.12;
      curtain.setAttribute('d', `M0 -10H${W}V${side}Q${W / 2} ${2 * mid - side} 0 ${side}Z`); hem.setAttribute('d', up ? `M${W} ${side}Q${W / 2} ${2 * mid - side} 0 ${side}` : '');
      if (up > 0) root.classList.add('ae-lift');
      if (t < END + 60) requestAnimationFrame(frame);
      else { el.remove(); sheets.forEach(b => b.close()); ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(e2 => removeEventListener(e2, jump)); setTimeout(done, 400); }
    };
    requestAnimationFrame(frame);
  }
})();
