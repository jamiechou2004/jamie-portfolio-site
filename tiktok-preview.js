/* TikTok preview: the "What I delivered" story plays like a video progress bar as you scroll. */
(() => {
  const el = document.querySelector('[data-tk-play]'); if (!el) return;
  const fill = el.querySelector('.tk-fill'), items = [...el.querySelectorAll('li')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const track = el.querySelector('.tk-track'), thumb = el.querySelector('.tk-thumb');
  const place = () => { track.style.top = (thumb.offsetTop + thumb.offsetHeight + (innerWidth < 600 ? 16 : 24)) + 'px'; };
  place(); addEventListener('resize', place); addEventListener('load', place);
  const set = (p) => {
    fill.style.width = (p * 100) + '%';
    items.forEach((li, i) => li.classList.toggle('is-on', p >= (i + 0.5) / items.length - 0.08));
  };
  if (reduce) { set(1); return; }
  let raf = 0;
  const tick = () => {
    raf = 0;
    const r = el.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.62)));
    set(p);
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
  addEventListener('resize', tick);
  tick();
})();
