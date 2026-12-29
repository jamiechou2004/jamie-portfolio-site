/* About opening (Dec 2026), black on white: the guide drops in upside down on a line, looks left and right, blinks, then
   ducks and hauls the sheet up; the page is underneath. Plays once per visit; any click, key or scroll skips ahead.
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
  // The flat guide, drawn in code and hung upside down: dark square, two feet on the line, white eyes and a smile.
  const GUIDE = '<svg viewBox="0 0 240 240" style="display:block;width:100%;height:100%;overflow:visible"><g class="ae-body"><rect x="96" y="25" width="15" height="15" rx="4.5" fill="#262728"/><rect x="129" y="25" width="15" height="15" rx="4.5" fill="#262728"/>'
    + '<rect x="75" y="34" width="90" height="90" rx="23" fill="#292a2b"/><g class="ae-face"><g class="ae-eyes" fill="#fff"><rect x="103" y="78" width="8" height="17" rx="4"/><rect x="129" y="78" width="8" height="17" rx="4"/></g><path d="M112 66c3-4 13-4 16 0" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round"/></g></g></svg>';
  const done = () => { root.classList.remove('ae-wait', 'ae-lift'); };
  const dom = new Promise(ok => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ok, { once: true }) : ok());
  dom.then(play).catch(done);

  function play() {
    const zh = (() => { try { return localStorage.getItem('jamie-portfolio-language') === 'zh'; } catch { return false; } })();
    const el = document.createElement('div'); el.className = 'ae'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg class="ae-curtain"><path/><path class="ae-hem"/></svg><i class="ae-thread"></i><div class="ae-guide">' + GUIDE + '</div><p class="ae-word"><span></span></p>';
    const [curtain, hem, thread, guide, word] = [el.querySelector('path'), el.querySelector('.ae-hem'), el.querySelector('.ae-thread'), el.querySelector('.ae-guide'), el.querySelector('.ae-word')];
    word.firstChild.textContent = zh ? '关于我' : 'About me';
    const body = guide.querySelector('.ae-body'), face = guide.querySelector('.ae-face'), eyes = guide.querySelector('.ae-eyes');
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
      const sway = Math.sin(s * 3.4) * 2.6 * Math.exp(-s * .9);
      // it stretches on the way down, looks left, looks right, blinks, then ducks before the pull
      const ease = v => v * v * (3 - 2 * v), at = (from, to) => ease(clamp((t - from) / (to - from)));
      const look = -9 * at(620, 780) + 18 * at(1060, 1220) - 9 * at(1460, 1600), blink = [460, 1620].some(b => t > b && t < b + 110) ? .12 : 1;
      const tall = 1 + .1 * Math.exp(-6 * s) * Math.cos(16 * s) - .1 * Math.sin(dip * Math.PI / 2) * (1 - up) + .08 * Math.sin(up * Math.PI);
      body.setAttribute('transform', `translate(120 26) scale(${(1 / tall).toFixed(4)} ${tall.toFixed(4)}) translate(-120 -26)`);
      face.setAttribute('transform', `translate(${look.toFixed(2)} 0)`); eyes.setAttribute('transform', `translate(0 86.5) scale(1 ${up > 0 ? .3 : blink}) translate(0 -86.5)`);
      guide.style.cssText = `width:${size}px;height:${size}px;transform:translate(${W / 2 - size / 2}px,${foot - 26 * k}px) rotate(${sway}deg)`;
      thread.style.transform = `translateX(${W / 2}px) scaleY(${Math.max(0, foot + 9 * k)})`;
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
