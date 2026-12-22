/* Selected work: one stage + iOS-style glass dock (approved November 2026).
   The four .hp-project covers move into one horizontal stage; a frosted dock below
   holds a dot per project, and the current one grows into a black name pill.
   Drag along the dock (or swipe the stage) to move continuously from one project to
   the next. The articles stay in the DOM (hidden) so project-pill.js and the zh
   translation layer keep reading their captions. */
(() => {
  const section = document.querySelector('.hp-work');
  const articles = [...document.querySelectorAll('.hp-work .hp-project')];
  if (!section || articles.length < 2) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = articles.length;
  const nameOf = art => art.querySelector('.hp-caption h3')?.firstChild.textContent.trim() || '';
  const shortName = n => n.replace(/\s+(Design Test|Local Dining)$/i, '').replace(/\s+(设计测试|本地餐饮)$/, '');

  const root = document.createElement('div');
  root.className = 'wd';
  root.innerHTML =
    '<div class="wd-wrap"><div class="wd-stage"><div class="wd-track"></div>' +
    '<button type="button" class="wd-arrow wd-prev" aria-label="Previous project"><svg viewBox=\"0 0 256 256\" aria-hidden=\"true\"><path d=\"M160 208 80 128l80-80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button>' +
    '<button type="button" class="wd-arrow wd-next" aria-label="Next project"><svg viewBox=\"0 0 256 256\" aria-hidden=\"true\"><path d=\"m96 48 80 80-80 80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button></div>' +
    '<div class="wd-dock" role="tablist" aria-label="Choose a project"></div>' +
    '<span class="wd-measure" aria-hidden="true"></span></div>' +
    '<div class="wd-captions"></div>';
  const track = root.querySelector('.wd-track');
  const dock = root.querySelector('.wd-dock');
  const measure = root.querySelector('.wd-measure');
  const captions = root.querySelector('.wd-captions');

  const slides = articles.map(art => {
    const slide = document.createElement('div');
    slide.className = 'wd-slide';
    slide.append(art.querySelector('.hp-cover'));
    track.append(slide);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'wd-slot';
    b.setAttribute('role', 'tab');
    b.innerHTML = '<span class="wd-dot"></span><span class="wd-name"></span><span class="wd-tip" aria-hidden="true"></span>';
    dock.append(b);
    art.classList.add('wd-source');
    return slide;
  });
  const slots = [...dock.children];
  section.querySelector('.hp-heading').after(root);

  // Captions are copies of the (hidden) originals, refreshed when the language changes.
  let caps = [];
  const syncText = () => {
    captions.innerHTML = '';
    caps = articles.map(art => {
      const c = art.querySelector('.hp-caption').cloneNode(true);
      captions.append(c);
      return c;
    });
    slots.forEach((b, k) => {
      const name = nameOf(articles[k]);
      b.querySelector('.wd-name').textContent = shortName(name);
      b.querySelector('.wd-tip').textContent = name;
      b.setAttribute('aria-label', name);
    });
    caps.forEach((c, k) => c.classList.toggle('is-active', k === active));
    measureSlots();
    place(active < 0 ? 0 : active);
  };

  // Each slot morphs between a dot and its name pill by how close pos is to it.
  const DOT = 26;
  let pillW = [];
  function measureSlots() {
    pillW = slots.map(b => { measure.textContent = b.querySelector('.wd-name').textContent; return Math.ceil(measure.offsetWidth); });
  }
  function place(pos) {
    slots.forEach((b, k) => {
      const w = Math.max(0, 1 - Math.abs(pos - k));
      b.style.setProperty('--w', w.toFixed(3));
      b.style.width = `${DOT + ((pillW[k] || DOT) - DOT) * w}px`;
    });
  }

  let active = -1;
  function set(n) {
    if (n === active) return;
    active = n;
    slots.forEach((b, k) => { b.setAttribute('aria-selected', String(k === n)); b.tabIndex = k === n ? 0 : -1; });
    slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== n)));
    caps.forEach((c, k) => c.classList.toggle('is-active', k === n));
  }
  function go(n) {
    n = Math.max(0, Math.min(N - 1, n));
    track.scrollTo({ left: slides[n].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    set(n);
    place(n);
  }

  // Previous / next buttons on the stage edges; they wrap around at the ends.
  root.querySelector('.wd-prev').addEventListener('click', () => go((active - 1 + N) % N));
  root.querySelector('.wd-next').addEventListener('click', () => go((active + 1) % N));

  // Drag along the dock: one project per (dock width / N) of travel.
  let scrub = null;
  const posFrom = e => Math.max(0, Math.min(N - 1, scrub.start + (e.clientX - scrub.x) / (scrub.w / N)));
  dock.addEventListener('pointerdown', e => {
    if (e.button !== undefined && e.button !== 0) return;
    scrub = { x: e.clientX, start: active, w: dock.getBoundingClientRect().width, moved: false };
    dock.setPointerCapture(e.pointerId);
  });
  dock.addEventListener('pointermove', e => {
    if (!scrub) return;
    if (!scrub.moved && Math.abs(e.clientX - scrub.x) > 4) { scrub.moved = true; root.classList.add('is-scrubbing'); }
    if (!scrub.moved) return;
    const pos = posFrom(e);
    place(pos);
    track.scrollLeft = pos * track.clientWidth;
    set(Math.round(pos));
  });
  const end = e => {
    if (!scrub) return;
    const s = scrub;
    if (s.moved) { const n = Math.round(posFrom(e)); scrub = null; root.classList.remove('is-scrubbing'); go(n); return; }
    scrub = null;
    const k = slots.findIndex(b => b.contains(document.elementFromPoint(e.clientX, e.clientY)));
    if (k >= 0) go(k);
  };
  dock.addEventListener('pointerup', end);
  dock.addEventListener('pointercancel', end);
  dock.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(active + (e.key === 'ArrowRight' ? 1 : -1));
      slots[active].focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      const k = slots.indexOf(document.activeElement);
      if (k >= 0) { e.preventDefault(); go(k); }
    }
  });

  // Swipe / trackpad on the stage keeps the dock in step.
  let raf = 0, settle = 0;
  track.addEventListener('scroll', () => {
    if (scrub && scrub.moved) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const pos = track.scrollLeft / track.clientWidth;
      root.classList.add('is-scrolling');
      clearTimeout(settle);
      settle = setTimeout(() => root.classList.remove('is-scrolling'), 120);
      set(Math.round(pos));
      place(pos);
    });
  }, { passive: true });

  // Mouse drag on the stage, so it feels swipeable without a trackpad.
  let drag = null;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false };
  });
  window.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; track.classList.add('is-dragging'); }
    if (drag.moved) track.scrollLeft = drag.left - dx / (document.documentElement.currentCSSZoom || 1);
  });
  window.addEventListener('pointerup', e => {
    if (!drag) return;
    const d = drag;
    drag = null;
    track.classList.remove('is-dragging');
    if (!d.moved) return;
    const dx = e.clientX - d.x;
    go(Math.abs(dx) > track.clientWidth * 0.12 ? active + (dx < 0 ? 1 : -1) : active);
    track.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
  });
  track.addEventListener('dragstart', e => e.preventDefault());

  window.addEventListener('resize', () => { if (active >= 0) { track.scrollLeft = slides[active].offsetLeft; place(active); } });
  new MutationObserver(() => setTimeout(syncText, 80))
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });

  syncText();
  set(0);
  place(0);
  document.fonts?.ready.then(() => { measureSlots(); place(active); });
})();
