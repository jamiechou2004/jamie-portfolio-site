/* TikTok preview: the four "What I delivered" screens light up one by one as you scroll. */
(() => {
  const el = document.querySelector('[data-tk-play]'); if (!el) return;
  const items = [...el.querySelectorAll('li')];
  const set = (p) => items.forEach((li, i) => li.classList.toggle('is-on', p >= (i + 0.5) / items.length - 0.08));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { set(1); return; }
  let raf = 0;
  const tick = () => { raf = 0; const r = el.getBoundingClientRect(), vh = innerHeight; set(Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.62)))); };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
  addEventListener('resize', tick);
  tick();
})();
