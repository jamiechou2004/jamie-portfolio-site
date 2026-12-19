(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Loop ring */
  const ring = document.querySelector('[data-cs-ring]');
  if (ring) {
    const S = [
      { n: 'Analyze', c: '#e08a5a', b: '#fbe6d8', who: 'A score and one top focus, not a wall of results.', img: '/assets/chance/v2/hero-phone.webp', full: true },
      { n: 'Start Today\u2019s Care', c: '#1d1d1f', b: '#ececee', who: 'One button turns the result into today\u2019s plan.', img: '/assets/chance/v2/s34-summary.webp' },
      { n: 'Routine check-in', c: '#3f7a5c', b: '#dcebe2', who: 'Steps built from the analysis. Tick them off.', img: '/assets/chance/v2/s34-routine.webp' },
      { n: 'Skin Diary', c: '#a98ad8', b: '#ece4f7', who: 'Each day fills a circle. The record shows change by area.', img: '/assets/chance/v2/crop-routine.webp' },
      { n: 'Come back tomorrow', c: '#b8b8bc', b: '#f1f1f2', who: 'Reminders by the team.', img: null, other: true },
    ];
    const svg = ring.querySelector('svg'), ns = 'http://www.w3.org/2000/svg', cx = 200, cy = 200, R = 176, Rb = 150, gap = 7;
    const pt = (r, a) => [cx + r * Math.cos((a - 90) * Math.PI / 180), cy + r * Math.sin((a - 90) * Math.PI / 180)];
    const arc = (r, a0, a1) => { const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1); return `M${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`; };
    const step = 360 / S.length;
    S.forEach((s, i) => {
      const a0 = i * step + gap, a1 = (i + 1) * step - gap;
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('class', 'cs-seg' + (s.other ? ' other' : '')); g.dataset.i = i;
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', s.n);
      g.innerHTML = `<path class="band" d="${arc(Rb, a0 + 3, a1 - 3)}" stroke="${s.b}" stroke-width="34" stroke-linecap="round" fill="none"/><path class="arc" d="${arc(R, a0, a1)}" stroke="${s.c}" stroke-width="6" stroke-linecap="round" fill="none"/><path d="${arc(R, a0, a1)}" stroke="transparent" stroke-width="60" fill="none"/>`;
      svg.appendChild(g);
    });
    const phone = document.querySelector('[data-cs-phone]');
    S.forEach((s, i) => {
      let el;
      if (s.img) { el = new Image(); el.src = s.img; el.alt = s.n; el.loading = 'lazy'; if (s.full) el.className = 'full'; }
      else { el = document.createElement('div'); el.className = 'cs-empty'; el.textContent = 'Not my design'; }
      el.dataset.i = i; phone.appendChild(el);
    });
    const C = ring.querySelector('.cs-center');
    let cur = -1, timer;
    const show = i => {
      if (i === cur) return; cur = i; const s = S[i];
      svg.querySelectorAll('.cs-seg').forEach(g => g.classList.toggle('on', +g.dataset.i === i));
      phone.querySelectorAll('[data-i]').forEach(e => e.classList.toggle('on', +e.dataset.i === i));
      C.style.setProperty('--c', s.c);
      C.querySelector('.num span').textContent = `0${i + 1} / 0${S.length}`;
      C.querySelector('.name').textContent = s.n; C.querySelector('.who').textContent = s.who;
    };
    const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => show((cur + 1) % S.length), 2800); };
    svg.querySelectorAll('.cs-seg').forEach(g => {
      const go = () => { clearInterval(timer); show(+g.dataset.i); };
      g.addEventListener('mouseenter', go); g.addEventListener('click', go); g.addEventListener('focus', go);
    });
    svg.addEventListener('mouseleave', auto);
    show(0); auto();
  }

  /* Iteration timeline dashed connectors */
  const iter = document.querySelector('[data-cs-iter]');
  if (iter) {
    const lines = iter.querySelector('.cs-lines');
    const draw = () => {
      const z = iter.currentCSSZoom || 1;
      const box = iter.getBoundingClientRect();
      const steps = [...iter.querySelectorAll('.cs-step')];
      let d = '';
      for (let i = 0; i < steps.length - 1; i++) {
        const a = steps[i].getBoundingClientRect(), b = steps[i + 1].getBoundingClientRect();
        const right = b.left > a.left;
        const x0 = ((right ? a.right : a.left) - box.left) / z, y0 = (a.top + 56 - box.top) / z;
        const x1 = (b.left + b.width / 2 - box.left) / z, y1 = (b.top - box.top) / z - 6;
        d += `M${x0} ${y0}H${x1 + (right ? -14 : 14)}Q${x1} ${y0} ${x1} ${y0 + 14}V${y1}`;
      }
      lines.innerHTML = `<path d="${d}" fill="none" stroke="#9fc3ad" stroke-width="1.4" stroke-dasharray="4 5"/>`;
    };
    draw(); addEventListener('resize', draw); addEventListener('load', draw);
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
      prev.disabled = car.scrollLeft < 4; next.disabled = car.scrollLeft > max - 4;
    };
    const by = dir => car.scrollBy({ left: dir * 318, behavior: reduce ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => by(-1)); next.addEventListener('click', () => by(1));
    car.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }
})();
