/* About portrait: tap to suit up, tap again for the next costume, and after the third Jamie is back in his own shirt.
   The change starts at the emblem: a flash, the costume opens outwards, the cape catches the wind, the mask drops on last. */
(() => {
  'use strict';
  const button = document.querySelector('.ab-portrait-button'); if (!button) return;
  const status = document.querySelector('.ab-portrait-status'), photo = button.querySelector('img');
  const still = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover:hover) and (pointer:fine)');
  const zh = () => document.documentElement.dataset.language === 'zh', L = pair => pair[zh() ? 1 : 0];
  const SUITS = [
    { name: 'design', near: '#fbe0c9', far: '#f7b67f', say: ['Suited up: design hero, with an orange cape.', '换上设计英雄的橙色披风。'] },
    { name: 'bread', near: '#f9e8bd', far: '#f5cb66', say: ['Suited up: bread hero, with baker’s goggles.', '换上面包英雄的护目镜。'] },
    { name: 'drama', near: '#cfe1c8', far: '#94bf86', say: ['Suited up: TV drama hero, in green.', '换上追剧英雄的绿色战衣。'] },
    { name: '', say: ['Back to normal.', '换回日常。'] }
  ];
  const BASE = 'assets/suit/', X = 51.5, Y = 71.6; // the emblem, in % of the photo
  let worn = -1, busy = false, queued = false, loaded = null;

  const stage = document.createElement('span'); stage.className = 'suit-stage'; stage.setAttribute('aria-hidden', 'true'); button.append(stage);
  const pic = (file, cls) => { const i = new Image(); i.alt = ''; i.decoding = 'async'; i.className = cls; i.src = file; return i; };
  const load = () => loaded ||= Promise.all(['jamie', ...SUITS.slice(0, 3).flatMap(s => ['cape', 'suit', 'mask'].map(p => `${s.name}-${p}`))].map(n => pic(`${BASE}${n}.webp`, '').decode().catch(() => {})));

  function dress(suit) {
    const el = document.createElement('span'); el.className = 'suit';
    if (!suit.name) { el.append(pic(photo.currentSrc || photo.src, '')); return el; }
    el.style.setProperty('--near', suit.near); el.style.setProperty('--far', suit.far);
    el.append(pic(`${BASE}${suit.name}-cape.webp`, 'suit-cape'), pic(`${BASE}jamie.webp`, ''), pic(`${BASE}${suit.name}-suit.webp`, ''), pic(`${BASE}${suit.name}-mask.webp`, 'suit-mask'));
    return el;
  }
  // Short speed lines around the figure, only while it changes.
  function rays() {
    let d = ''; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + (i % 3) * .05, r = 60 + (i % 4) * 9, w = .018 + (i % 3) * .008, p = (q, s) => `${51.5 + Math.cos(a + q) * s} ${66 + Math.sin(a + q) * s}`; d += `M${p(0, r)}L${p(-w, 150)}L${p(w, 150)}Z`; }
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'suit-rays'); s.setAttribute('viewBox', '0 0 100 133.7'); s.innerHTML = `<path d="${d}" fill="#fff"/>`; return s;
  }
  async function change() {
    if (busy) { queued = true; return; }
    busy = true; await load();
    worn = (worn + 1) % SUITS.length; const suit = SUITS[worn], el = dress(suit), old = [...stage.children];
    await Promise.all([...el.querySelectorAll('img')].map(i => i.decode().catch(() => {})));
    button.dataset.suit = suit.name || 'none'; status.textContent = L(suit.say); stage.append(el);
    if (!still.matches) {
      const ring = document.createElement('span'); ring.className = 'suit-ring'; const lines = rays(); stage.append(lines, ring);
      const w = button.offsetWidth, spread = 'cubic-bezier(.6,.02,.22,1)', open = r => `circle(${r}px at ${X}% ${Y}%)`;
      button.animate([{ scale: 1 }, { scale: .972, offset: .22 }, { scale: 1.022, offset: .62 }, { scale: 1 }], { duration: 820, easing: 'ease-out' });
      const wipe = el.animate([{ clipPath: open(0) }, { clipPath: open(w * 1.22) }], { duration: 640, delay: 90, easing: spread, fill: 'both' });
      ring.animate([{ width: '0px', height: '0px', borderWidth: `${w * .10}px`, opacity: 1 }, { opacity: 1, offset: .75 }, { width: `${w * 2.5}px`, height: `${w * 2.5}px`, borderWidth: '3px', opacity: .2 }], { duration: 640, delay: 90, easing: spread, fill: 'backwards' });
      lines.animate([{ opacity: 0, transform: 'scale(1.25)' }, { opacity: .85, offset: .35 }, { opacity: 0, transform: 'scale(.98)' }], { duration: 620, delay: 120, easing: 'ease-out' });
      const cape = el.querySelector('.suit-cape'), mask = el.querySelector('.suit-mask');
      if (cape) cape.animate([{ transform: 'scaleX(.5) skewY(7deg)' }, { transform: 'scaleX(1.07) skewY(-4deg)', offset: .55 }, { transform: 'scaleX(.985) skewY(1.6deg)', offset: .8 }, { transform: 'none' }], { duration: 1150, delay: 220, easing: 'cubic-bezier(.25,.7,.3,1)', fill: 'backwards' });
      if (mask) mask.animate([{ opacity: 0, transform: 'translateY(-13%) rotate(-5deg)' }, { opacity: 1, transform: 'translateY(-9%) rotate(-3deg)', offset: .3 }, { opacity: 1, transform: 'translateY(.7%)', offset: .72 }, { opacity: 1, transform: 'none' }], { duration: 430, delay: 640, easing: 'cubic-bezier(.5,0,.4,1)', fill: 'backwards' });
      await wipe.finished; ring.remove(); setTimeout(() => lines.remove(), 60); wipe.cancel();
    }
    old.forEach(x => x.remove()); el.classList.add('is-worn'); if (!suit.name) el.remove();
    setTimeout(() => { busy = false; if (queued) { queued = false; change(); } }, still.matches ? 0 : 280);
  }
  const label = () => button.setAttribute('aria-label', L(['Suit up', '换装'])); label();
  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
  button.addEventListener('click', change);
  for (const e of ['pointerenter', 'focus', 'touchstart']) button.addEventListener(e, load, { once: true, passive: true });

  const level = () => { button.style.removeProperty('--portrait-x'); button.style.removeProperty('--portrait-y'); };
  button.addEventListener('pointermove', e => {
    if (still.matches || !fine.matches || e.pointerType === 'touch') return;
    const r = button.getBoundingClientRect();
    button.style.setProperty('--portrait-x', `${(.5 - (e.clientY - r.top) / r.height) * 5}deg`); button.style.setProperty('--portrait-y', `${((e.clientX - r.left) / r.width - .5) * 7}deg`);
  });
  button.addEventListener('pointerleave', level); button.addEventListener('blur', level); still.addEventListener('change', level);
})();
