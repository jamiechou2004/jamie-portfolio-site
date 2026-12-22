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

/* Why it changed: Before/After drives the live prototype (today's page vs the half sheet). */
(() => {
  const ba = document.querySelector('[data-tk-ba]'); if (!ba) return;
  const live = ba.querySelector('.tk-live');
  const go = (scr) => { const b = live.querySelector(`.kp-seg [data-go="${scr}"]`); if (b) b.click(); };
  const set = (v) => {
    ba.dataset.state = v;
    ba.querySelectorAll('.cv-seg button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.v === v)));
    go(v === 'after' ? 'half' : 'today');
  };
  ba.querySelectorAll('.cv-seg button').forEach(b => b.addEventListener('click', () => set(b.dataset.v)));
  requestAnimationFrame(() => set('before'));
})();
