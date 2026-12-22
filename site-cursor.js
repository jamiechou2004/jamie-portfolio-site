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
  const hide = () => { root.classList.remove('portfolio-cursor-active'); cur.dataset.pressed = 'false'; if (typeof M !== 'undefined' && M.el) magnet(null, M.tx, M.ty, 1); };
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
    if (magnetOn) magnet(text ? null : target, e.clientX / z, e.clientY / z, z);
    else cur.style.transform = `translate3d(${e.clientX / z}px,${e.clientY / z}px,0) translate(-50%,-50%)`;
    root.classList.add('portfolio-cursor-active');
  };

  /* Magnetic pointer (opt-in: <body data-cursor-magnet>). Near a small clickable thing the dot
     snaps onto it: plain links/icons get a rounded highlight drawn behind them; buttons with their
     own fill lift a little instead. Both lean a few px toward the pointer. */
  const magnetOn = document.body.hasAttribute('data-cursor-magnet');
  const M = { el: null, mode: '', x: 0, y: 0, tx: 0, ty: 0, w: 12, h: 12, r: 6, ox: 0, oy: 0, eased: 0 };
  const lean = new Map();
  const clamp = (v, m) => Math.max(-m, Math.min(m, v));
  const ownFill = el => {
    const cs = getComputedStyle(el);
    const a = (cs.backgroundColor.match(/[\d.]+/g) || [])[3];
    const filled = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent' && (a === undefined || +a > .3);
    return filled || (cs.backdropFilter && cs.backdropFilter !== 'none');
  };
  function magnet(target, px, py, z) {
    let el = target;
    // Only inside opted-in zones ([data-magnet-zone]) and the floating case dock; content controls keep the plain dot.
    if (el && (!el.closest('[data-magnet-zone],.case-dock') || el.closest('[data-cursor-plain],[data-no-magnet],[role="tablist"]') || el.disabled)) el = null;
    let r = el && el.getBoundingClientRect();
    if (r && (r.width > 440 || r.height > 140 || !r.width)) { el = null; r = null; }
    if (el !== M.el) {
      if (M.el) lean.set(M.el, lean.get(M.el) || { x: 0, y: 0, s: 1, tx: 0, ty: 0, ts: 1 });
      M.el = el; M.mode = el ? (ownFill(el) ? 'lift' : 'glow') : '';
      M.eased = performance.now() + 260;
      const was = cur.dataset.magnet;
      cur.dataset.magnet = M.mode || (was === 'glow' ? 'out' : '');
      clearTimeout(M.outT);
      if (cur.dataset.magnet === 'out') M.outT = setTimeout(() => { if (!M.el) cur.dataset.magnet = ''; }, 280);
    }
    if (el) {
      const cx = (r.left + r.width / 2) / z, cy = (r.top + r.height / 2) / z;
      const w = r.width / z, h = r.height / z;
      const ox = clamp((px - cx) * .14, 5), oy = clamp((py - cy) * .2, 4);
      const st = lean.get(el) || { x: 0, y: 0, s: 1 };
      st.tx = ox; st.ty = oy; st.ts = M.mode === 'lift' ? 1.06 : 1; lean.set(el, st);
      const round = Math.abs(w - h) < 4 || parseFloat(getComputedStyle(el).borderTopLeftRadius) >= h / 2 - 1;
      const padX = round ? 8 : 12, padY = round ? 8 : 7;
      M.tx = cx + ox; M.ty = cy + oy;
      M.w = M.mode === 'lift' ? w : w + padX * 2; M.h = M.mode === 'lift' ? h : h + padY * 2;
      M.r = round ? Math.min(M.w, M.h) / 2 : 12;
    } else { M.tx = px; M.ty = py; M.w = 0; M.h = 0; }
    lean.forEach((st, node) => { if (node !== el) { st.tx = 0; st.ty = 0; st.ts = 1; } });
    tick();
  }
  let raf = 0;
  function tick() {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const k = performance.now() < M.eased ? .3 : 1;
      M.x += (M.tx - M.x) * k; M.y += (M.ty - M.y) * k;
      cur.style.transform = `translate3d(${M.x}px,${M.y}px,0) translate(-50%,-50%)`;
      if (M.el && M.mode === 'glow') { cur.style.width = `${M.w}px`; cur.style.height = `${M.h}px`; cur.style.borderRadius = `${M.r}px`; }
      else if (M.el) { cur.style.width = `${M.w}px`; cur.style.height = `${M.h}px`; }
      else if (cur.dataset.hasLabel !== 'true') { cur.style.width = ''; cur.style.height = ''; cur.style.borderRadius = ''; }
      let moving = k < 1 && (Math.abs(M.tx - M.x) > .3 || Math.abs(M.ty - M.y) > .3);
      lean.forEach((st, node) => {
        st.x += (st.tx - st.x) * .22; st.y += (st.ty - st.y) * .22; st.s += (st.ts - st.s) * .22;
        const done = Math.abs(st.tx - st.x) < .05 && Math.abs(st.ty - st.y) < .05 && Math.abs(st.ts - st.s) < .002;
        if (done && !st.tx && !st.ty && st.ts === 1) { node.style.translate = ''; node.style.scale = ''; node.classList.remove('pc-lifted'); lean.delete(node); return; }
        node.style.translate = `${st.x.toFixed(2)}px ${st.y.toFixed(2)}px`;
        node.style.scale = st.s.toFixed(4);
        node.classList.toggle('pc-lifted', st.ts > 1);
        if (!done) moving = true;
      });
      if (moving) tick();
    });
  }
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
