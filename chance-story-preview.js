(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Loop ring: steps fill clockwise in order, then wrap */
  const ring = document.querySelector('[data-cs-ring]');
  if (ring) {
    const S = [
      { n: 'Analyze', l: 'Analyze', who: 'A score and one top focus, not a wall of results.', img: '/assets/chance/v2/hero-phone.webp', full: true },
      { n: 'Start Today\u2019s Care', l: 'Start care', who: 'One button turns the result into today\u2019s plan.', img: '/assets/chance/preview/s34-summary.webp' },
      { n: 'Routine check-in', l: 'Check in', who: 'Steps built from the analysis. Tick them off.', img: '/assets/chance/preview/s34-routine.webp' },
      { n: 'Skin Diary', l: 'Diary', who: 'Today fills a circle. Tomorrow, the loop starts again.', img: '/assets/chance/preview/diary.webp' },
    ];
    S.forEach(x => x.c = '#111');
    const DUR = 3200;
    const svg = ring.querySelector('svg'), ns = 'http://www.w3.org/2000/svg', cx = 200, cy = 200, R = 160, gap = 6;
    const rad = a => (a - 90) * Math.PI / 180;
    const pt = (r, a) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];
    const arc = (a0, a1) => { const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1); return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };
    const step = 360 / S.length;
    S.forEach((s, i) => {
      const a0 = i * step + gap, a1 = (i + 1) * step - gap;
            const mid = (a0 + a1) / 2, [lx, ly] = pt(R + 34, mid);
      const anchor = Math.abs(lx - cx) < 20 ? 'middle' : lx > cx ? 'start' : 'end';
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('class', 'cs-seg'); g.dataset.i = i; g.style.setProperty('--c', s.c);
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `Step ${i + 1}: ${s.n}`);
      g.innerHTML = `<path class="base" d="${arc(a0, a1)}" stroke-width="6" stroke-linecap="round" fill="none"/>`
        + `<path class="fill" d="${arc(a0, a1)}" stroke="${s.c}" stroke-width="6" stroke-linecap="round" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>`
        + `<text class="lbl" data-en="${s.l}" x="${lx.toFixed(1)}" y="${(ly + 5).toFixed(1)}" text-anchor="${anchor}">${s.l}</text>`
        + `<path d="${arc(a0, a1)}" stroke="transparent" stroke-width="56" fill="none"/>`;
      svg.appendChild(g);
    });
    const back = document.createElementNS(ns, 'g');
    back.innerHTML = `<path class="cs-back" d="M${cx - 4} ${cy - R - 5}L${cx + 2} ${cy - R}L${cx - 4} ${cy - R + 5}"/><text class="cs-back-t" data-en="Tomorrow" x="${cx}" y="${cy - R - 18}" text-anchor="middle">Tomorrow</text>`;
    svg.appendChild(back);
    const segs = [...svg.querySelectorAll('.cs-seg')];
    const localize = () => {
      const zh = document.documentElement.lang.startsWith('zh'), D = window.JAMIE_ZH || {};
      svg.querySelectorAll('text[data-en]').forEach(t => { const e = t.dataset.en; t.textContent = zh && D[e] ? D[e] : e; });
    };
    localize();
    new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    const head = document.createElementNS(ns, 'circle');
    head.setAttribute('r', '7'); head.setAttribute('class', 'cs-head'); head.setAttribute('stroke', '#fff'); head.setAttribute('stroke-width', '3');
    svg.appendChild(head);
    const placeHead = (g, f) => { const p = g.querySelector('.base'), L = p.getTotalLength(), q = p.getPointAtLength(L * f); head.setAttribute('cx', q.x); head.setAttribute('cy', q.y); };
    const phone = document.querySelector('[data-cs-phone]');
    S.forEach((s, i) => {
      let el;
      if (s.img) { el = new Image(); el.src = s.img; el.alt = s.n; el.loading = 'lazy'; if (s.full) el.className = 'full'; }
      else { el = document.createElement('div'); el.className = 'cs-empty'; el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/></svg><span>Back to step 1</span>'; }
      el.dataset.i = i; phone.appendChild(el);
    });
    const C = ring.querySelector('.cs-center');
    let cur = -1, raf = 0, t0 = 0, paused = false, resumeT;
    const setFill = (g, f) => { g.querySelector('.fill').style.strokeDashoffset = String(1 - f); if (g.classList.contains('on')) placeHead(g, f); };
    const show = (i, animate) => {
      cur = i; const s = S[i];
      segs.forEach((g, k) => {
        g.classList.toggle('on', k === i); g.classList.toggle('done', k < i);
        const fl = g.querySelector('.fill'); fl.style.transition = 'none';
        setFill(g, k < i ? 1 : (k === i && !animate ? 1 : 0));
      });
      phone.querySelectorAll('[data-i]').forEach(e => e.classList.toggle('on', +e.dataset.i === i));
      head.setAttribute('fill', s.c);
      C.style.setProperty('--c', s.c); C.classList.add('swap');
      setTimeout(() => {
        C.querySelector('.num span').textContent = `Step ${i + 1} of ${S.length}`;
        C.querySelector('.name').textContent = s.n; C.querySelector('.who').textContent = s.who;
        C.classList.remove('swap');
      }, reduce ? 0 : 180);
      t0 = performance.now();
    };
    const tick = now => {
      if (!paused) {
        const f = Math.min(1, (now - t0) / DUR);
        setFill(segs[cur], f);
        if (f >= 1) show((cur + 1) % S.length, true);
      }
      raf = requestAnimationFrame(tick);
    };
    const jump = i => {
      paused = true; clearTimeout(resumeT); show(i, false);
      resumeT = setTimeout(() => { paused = false; if (cur < S.length) show((cur + 1) % S.length, true); }, 6000);
    };
    segs.forEach(g => {
      g.addEventListener('click', () => jump(+g.dataset.i));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jump(+g.dataset.i); } });
      g.addEventListener('mouseenter', () => jump(+g.dataset.i));
    });
    if (reduce) { show(0, false); }
    else {
      show(0, true);
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { if (!raf) { t0 = performance.now(); raf = requestAnimationFrame(tick); } }
        else { cancelAnimationFrame(raf); raf = 0; }
      }), { threshold: .3 });
      io.observe(ring);
    }
  }

  /* Iteration: hover or tap a step to open it */
  const iter = document.querySelector('[data-cs-iter]');
  if (iter) {
    const steps = [...iter.querySelectorAll('.cs-step')];
    const open = el => steps.forEach(s => { s.classList.toggle('on', s === el); s.setAttribute('aria-expanded', s === el); });
    steps.forEach(s => { s.addEventListener('mouseenter', () => open(s)); s.addEventListener('click', () => open(s)); s.addEventListener('focus', () => open(s)); });
    open(steps[0]);
  }

  /* Outcome carousel */
  const car = document.querySelector('[data-cs-car]');
  if (car) {
    const [prev, next] = document.querySelectorAll('.cs-arrows button');
    const bar = document.querySelector('.cs-prog i');
    const upd = () => {
      const max = car.scrollWidth - car.clientWidth;
      const f = max > 0 ? car.scrollLeft / max : 0, w = car.clientWidth / car.scrollWidth;
      bar.style.width = (w * 100) + '%'; bar.style.transform = `translateX(${f * (1 / w - 1) * 100}%)`;
      prev.disabled = car.scrollLeft < 4; next.disabled = car.scrollLeft > max - 4; car.classList.toggle('at-end', next.disabled);
    };
    const by = dir => car.scrollBy({ left: dir * 360, behavior: reduce ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => by(-1)); next.addEventListener('click', () => by(1));
    car.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }
})();
