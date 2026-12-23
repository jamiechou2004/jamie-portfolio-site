/* Homepage "whole system": the rail follows the page, the guide rides along on it, videos play only on screen. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const io = new IntersectionObserver((entries) => entries.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting && !reduce) v.play().catch(() => {}); else v.pause();
  }), { rootMargin: '80px' });
  document.querySelectorAll('[data-hs-video]').forEach((v) => io.observe(v));

  const nav = document.querySelector('.hs-nav'), guide = document.querySelector('.hs-guide');
  if (!nav) return;
  const places = [...document.querySelectorAll('[data-key]')].map((el) => ({ el, link: nav.querySelector(`[data-go="${el.dataset.key}"]`) })).filter((p) => p.link);
  let on = null, at = 0, hop = null, chosen = null;

  // Tiles that share a row take turns: the reading line moves left to right while the row passes.
  const find = () => {
    const mid = innerHeight * .5;
    if (places[0].el.getBoundingClientRect().top > innerHeight * .62) return null;
    const hit = places.filter(({ el }) => { const r = el.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
    if (!hit.length) return on;
    const r = hit[0].el.getBoundingClientRect();
    if (chosen && hit.some((p) => p.el === chosen)) return hit.find((p) => p.el === chosen);
    return hit[Math.min(hit.length - 1, Math.floor((mid - r.top) / r.height * hit.length))];
  };
  const land = () => {
    nav.classList.add('is-measuring');
    const y = on.link.offsetTop + Math.min(0, (on.link.offsetHeight - 43) / 2) + (on.link.classList.contains('hs-head') ? 0 : 2);
    nav.classList.remove('is-measuring');
    if (hop) hop.cancel();
    const from = at; at = y;
    guide.style.setProperty('--gy', `${y}px`);
    nav.scrollTo({ top: Math.max(0, y - nav.clientHeight + 90), behavior: reduce ? 'auto' : 'smooth' });
    if (reduce) return;
    const fresh = !guide.classList.contains('is-up');
    hop = guide.animate(fresh
      ? [{ transform: `translateY(${y}px) scale(.2)` }, { transform: `translateY(${y - 6}px) scale(1.08)`, offset: .6 }, { transform: `translateY(${y}px)` }]
      : [{ transform: `translateY(${from}px)` }, { transform: `translateY(${from}px) scale(1.12,.84)`, offset: .18 }, { transform: `translate(-16px,${(from + y) / 2}px) rotate(${y > from ? -12 : 12}deg)`, offset: .55 }, { transform: `translateY(${y}px) scale(1.12,.86)`, offset: .82 }, { transform: `translateY(${y}px)` }],
    { duration: 460, easing: 'cubic-bezier(.4,.1,.3,1)' });
  };
  const update = () => {
    const next = find();
    if (next === on) return;
    on?.link.classList.remove('is-on'); on?.link.removeAttribute('aria-current');
    on = next;
    if (!on) { guide.classList.remove('is-up'); return; }
    on.link.classList.add('is-on'); on.link.setAttribute('aria-current', 'location');
    land(); guide.classList.add('is-up');
  };
  let raf = 0;
  const queue = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
  addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue);
  update();

  for (const type of ['wheel', 'touchmove', 'keydown']) addEventListener(type, () => { chosen = null; }, { passive: true });

  // A first click brings the project into view; clicking the one already in view opens it.
  nav.addEventListener('click', (e) => {
    const a = e.target.closest('li a'); if (!a) return;
    const tile = document.getElementById(`p-${a.dataset.go}`);
    if (e.metaKey || e.ctrlKey || e.shiftKey || (a.classList.contains('is-on') && tile.href)) return;
    e.preventDefault(); chosen = tile; queue();
    tile.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: tile.offsetHeight > innerHeight * .7 ? 'center' : 'nearest' });
  });
})();
