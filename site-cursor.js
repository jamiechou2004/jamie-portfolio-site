/* Site-wide black cursor (standalone; same behaviour as portfolio-2027.js).
   Any element with data-cursor-label turns the dot into a black pill with that text. */
(() => {
  if (document.querySelector('[data-portfolio-cursor]')) return;
  const root = document.documentElement;
  const cur = document.createElement('div');
  cur.className = 'portfolio-cursor';
  cur.dataset.portfolioCursor = '';
  cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<span></span>';
  document.body.append(cur);
  const label = cur.firstChild;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let last = null;
  const hide = () => { root.classList.remove('portfolio-cursor-active'); cur.dataset.pressed = 'false'; };
  const update = e => {
    if (e) last = e;
    e = last;
    if (!e) return;
    const el = e.target;
    if (!fine.matches || e.pointerType === 'touch' || !(el instanceof Element)) { hide(); return; }
    const labelled = el.closest('[data-cursor-label]');
    const text = labelled ? labelled.dataset.cursorLabel : '';
    const icon = labelled ? labelled.dataset.cursorIcon || '' : '';
    let target = el.closest("a,button,[role='button'],[role='tab'],summary,label");
    if (target && target.hasAttribute('data-cursor-plain')) target = null;
    if (label.dataset.text !== text + icon) {
      label.dataset.text = text + icon;
      label.textContent = text;
      if (icon === 'scroll') label.insertAdjacentHTML('beforeend', '<i class="pc-scroll" aria-hidden="true"><b></b></i>');
      cur.style.width = text ? `${Math.max(172, label.scrollWidth + 44)}px` : '';
    }
    cur.dataset.hasLabel = String(Boolean(text));
    cur.dataset.interactive = String(Boolean(target || text));
    const z = root.currentCSSZoom || 1;
    cur.style.transform = `translate3d(${e.clientX / z}px,${e.clientY / z}px,0) translate(-50%,-50%)`;
    root.classList.add('portfolio-cursor-active');
  };
  window.siteCursorRefresh = () => update();
  addEventListener('pointermove', update, { passive: true });
  addEventListener('pointerover', update, { passive: true });
  addEventListener('pointerdown', e => { update(e); cur.dataset.pressed = 'true'; });
  addEventListener('pointerup', e => { cur.dataset.pressed = 'false'; update(e); });
  addEventListener('pointercancel', hide);
  addEventListener('blur', hide);
  root.addEventListener('pointerleave', hide);
  document.addEventListener('keydown', e => { if (e.key === 'Tab') hide(); });
  document.addEventListener('visibilitychange', hide);
})();
