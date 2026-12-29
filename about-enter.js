/* About opening (Dec 2026), black on white: the guide drops in upside down on a line, looks left and right, waves, then
   shuts its eyes and hauls the sheet up; the page is underneath. Plays once per visit; any click, key or scroll skips ahead.
   Loaded in <head> so the page never flashes first. ?enter=1 replays it. Styles: about-enter.css. */
(() => {
  const root = document.documentElement, KEY = 'jamie-about-enter';
  const force = new URLSearchParams(location.search).has('enter');
  let seen = false, arriving = false;
  try { seen = !!sessionStorage.getItem(KEY); arriving = !!sessionStorage.getItem('hf-arrive'); } catch {}
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash || (!force && (seen || arriving || root.classList.contains('hf-arriving')))) return;
  try { sessionStorage.setItem(KEY, '1'); } catch {}
  root.classList.add('ae-wait');
  const BOX = 240; // the line meets the feet at (120, 26) of a 240 box
  // The pixel guide hanging upside down, 7 poses of 54 x 54 squares side by side; one square = 2.9 of the 240 box
  const POSES = 7, SIDE = 54 * 2.9, src = new URL('assets/guide/pixel/hang.webp', document.currentScript.src).href, sheet = new Image(); sheet.src = src;
  const done = () => { root.classList.remove('ae-wait', 'ae-lift'); };
  const dom = new Promise(ok => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ok, { once: true }) : ok());
  Promise.all([dom, Promise.race([sheet.decode(), new Promise((_, no) => setTimeout(no, 2500))])]).then(play).catch(done);

  function play() {
    const zh = (() => { try { return localStorage.getItem('jamie-portfolio-language') === 'zh'; } catch { return false; } })();
    const el = document.createElement('div'); el.className = 'ae'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg class="ae-curtain"><path/><path class="ae-hem"/></svg><i class="ae-thread"></i><div class="ae-guide"></div><p class="ae-word"><span></span></p>';
    const [curtain, hem, thread, guide, word] = [el.querySelector('path'), el.querySelector('.ae-hem'), el.querySelector('.ae-thread'), el.querySelector('.ae-guide'), el.querySelector('.ae-word')];
    word.firstChild.textContent = zh ? '关于我' : 'About me';
    guide.style.background = `url(${src}) 0 0/${POSES * 100}% 100% no-repeat`; guide.style.imageRendering = 'pixelated';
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
      // falling, a look left and right, two waves, then eyes shut for the pull
      const pose = t < 420 ? 0 : t < 640 ? 1 : t < 900 ? 2 : t < 1160 ? 3 : up > 0 || dip > 0 ? 6 : Math.floor((t - 1160) / 140) % 2 ? 5 : 4;
      const box = SIDE * k, dot = box / 54; // the feet touch the line at square 9 of the picture
      guide.style.width = guide.style.height = `${box}px`; guide.style.backgroundPosition = `${pose / (POSES - 1) * 100}% 0`;
      guide.style.transform = `translate(${W / 2 - box / 2}px,${foot - 9 * dot}px)`;
      thread.style.transform = `translateX(${W / 2}px) scaleY(${Math.max(0, foot + 2 * k)})`;
      const w = clamp((t - 560) / 380), e = 1 - (1 - w) ** 3;
      word.style.transform = `translateY(${rest + 140 * k + H * .03 - haul * H * 1.5}px)`; word.firstChild.style.cssText = `opacity:${e};transform:translateY(${(1 - e) * 14}px)`;
      // the curtain is gathered from its middle, the sides follow
      const mid = H - inOut(clamp(up * 1.18)) * H * 1.5, side = H - inOut(clamp(up * 1.12 - .12)) * H * 1.12;
      curtain.setAttribute('d', `M0 -10H${W}V${side}Q${W / 2} ${2 * mid - side} 0 ${side}Z`); hem.setAttribute('d', up ? `M${W} ${side}Q${W / 2} ${2 * mid - side} 0 ${side}` : '');
      if (up > 0) root.classList.add('ae-lift');
      if (t < END + 60) requestAnimationFrame(frame);
      else { el.remove(); ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(e2 => removeEventListener(e2, jump)); setTimeout(done, 400); }
    };
    requestAnimationFrame(frame);
  }
})();
