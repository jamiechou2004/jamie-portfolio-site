/* About > How I build. Draws one dot per real commit (ai-build-data.js), one column per build day.
   The guide perches on the chosen day's stack and reads out that day's commit. */
(() => {
  'use strict';
  const data = window.AI_BUILD;
  const root = document.querySelector('.ab-ai');
  if (!data || !root) return;
  const NS = 'http://www.w3.org/2000/svg';
  const rows = data.rows;
  const PER_ROW = 3;
  const track = root.querySelector('.ai-track');
  const scroller = root.querySelector('.ai-scroll');
  const svg = root.querySelector('.ai-dots');
  const ticks = root.querySelector('.ai-ticks');
  const walker = root.querySelector('.ai-walker');
  const bubble = root.querySelector('.ai-bubble');
  const when = root.querySelector('.ai-when');
  const msg = root.querySelector('.ai-msg');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zh = () => document.documentElement.dataset.language === 'zh';
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  for (const [k, v] of Object.entries({ commits: data.commits, days: data.days, claude: data.claude })) {
    const el = root.querySelector(`[data-ai="${k}"]`);
    if (el) el.textContent = v;
  }

  let pitch = 22, step = 6, padTop = 150, svgH = 0, current = rows.length - 1, cols = [];
  const maxCount = Math.max(...rows.map(r => r[1] + r[2]));

  function build() {
    const width = scroller.clientWidth - parseFloat(getComputedStyle(scroller).paddingLeft) * 2 - 24;
    const fits = width / rows.length >= 17;
    pitch = fits ? width / rows.length : 22;
    scroller.classList.toggle('is-fit', fits);
    step = (pitch - 4) / PER_ROW;
    svgH = Math.ceil(maxCount / PER_ROW) * step;
    padTop = parseFloat(getComputedStyle(track).paddingTop);
    const W = pitch * rows.length;
    track.style.width = W + 24 + 'px';
    svg.setAttribute('width', W);
    svg.setAttribute('height', svgH);
    svg.setAttribute('viewBox', `0 0 ${W} ${svgH}`);
    svg.textContent = '';
    cols = rows.map((r, i) => {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'c');
      const hit = document.createElementNS(NS, 'rect');
      hit.setAttribute('class', 'hit');
      hit.setAttribute('x', i * pitch); hit.setAttribute('y', 0);
      hit.setAttribute('width', pitch); hit.setAttribute('height', svgH);
      g.appendChild(hit);
      const n = r[1] + r[2];
      for (let j = 0; j < n; j++) {
        const c = document.createElementNS(NS, 'circle');
        const row = Math.floor(j / PER_ROW), col = j % PER_ROW;
        c.setAttribute('cx', i * pitch + 2 + step * (col + .5));
        c.setAttribute('cy', svgH - step * (row + .5));
        c.setAttribute('r', step * .36);
        if (j >= r[1]) c.setAttribute('class', 'a');
        g.appendChild(c);
      }
      svg.appendChild(g);
      return g;
    });
    ticks.textContent = '';
    let last = '';
    rows.forEach((r, i) => {
      const m = r[0].slice(0, 7);
      if (m === last) return;
      last = m;
      const s = document.createElement('span');
      s.style.left = i * pitch + 2 + 'px';
      s.textContent = zh() ? `${+r[0].slice(5, 7)} 月` : MONTHS[+r[0].slice(5, 7) - 1];
      ticks.appendChild(s);
    });
    place(current, false);
  }

  function label(i) {
    const [d, h, a, s] = rows[i];
    const n = h + a, m = +d.slice(5, 7), day = +d.slice(8, 10);
    when.textContent = zh() ? `${m} 月 ${day} 日 · ${n} 次提交` : `${MONTHS[m - 1]} ${day} · ${n} commit${n > 1 ? 's' : ''}`;
    msg.textContent = s;
  }

  function place(i, animate = true) {
    const prev = current;
    current = i;
    const n = rows[i][1] + rows[i][2];
    const x = i * pitch + pitch / 2;
    const y = padTop + svgH - Math.ceil(n / PER_ROW) * step - 2;
    const dist = Math.abs(i - prev);
    label(i);
    // Keep the bubble inside the track.
    const bw = bubble.offsetWidth, W = pitch * rows.length + 24;
    const bx = Math.min(Math.max(-bw / 2, -x), W - x - bw);
    bubble.style.setProperty('--bx', bx + 'px');
    walker.classList.toggle('look-l', i < prev);
    walker.classList.toggle('look-r', i > prev);
    if (!animate || reduce || dist === 0) {
      walker.style.transitionDuration = '0s';
      walker.style.transform = `translate(${x}px, ${y}px)`;
      return;
    }
    walker.style.transitionDuration = Math.min(.25 + dist * .03, 1.1) + 's';
    walker.classList.remove('is-landed');
    walker.classList.add('is-walking');
    walker.style.transform = `translate(${x}px, ${y}px)`;
  }
  walker.addEventListener('transitionend', e => {
    if (e.target !== walker) return;
    walker.classList.remove('is-walking');
    void walker.offsetWidth;
    walker.classList.add('is-landed');
  });

  function colAt(clientX) {
    const x = clientX - svg.getBoundingClientRect().left;
    return Math.max(0, Math.min(rows.length - 1, Math.floor(x / pitch)));
  }
  function focus(i) {
    svg.classList.add('is-focus');
    cols.forEach((g, k) => g.classList.toggle('on', k === i));
  }
  let pending = 0;
  svg.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const i = colAt(e.clientX);
    focus(i);
    if (i === current) return;
    clearTimeout(pending);
    pending = setTimeout(() => place(i), 40);
  });
  svg.addEventListener('pointerleave', () => { svg.classList.remove('is-focus'); });
  svg.addEventListener('click', e => { const i = colAt(e.clientX); focus(i); place(i); });

  // Keyboard: arrows walk day by day.
  svg.setAttribute('tabindex', '0');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `${data.commits} commits over ${data.days} build days; ${data.claude} made with Claude Code. Use arrow keys to step through days.`);
  svg.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const i = Math.max(0, Math.min(rows.length - 1, current + (e.key === 'ArrowRight' ? 1 : -1)));
    focus(i); place(i);
  });
  svg.addEventListener('blur', () => svg.classList.remove('is-focus'));

  // First view: the guide starts on day one and walks to today.
  let seen = false;
  const start = () => {
    if (seen) return;
    seen = true;
    if (reduce) return;
    place(0, false);
    void walker.offsetWidth;
    setTimeout(() => place(rows.length - 1), 350);
  };
  build();
  const atEnd = () => { scroller.scrollLeft = scroller.scrollWidth; };
  atEnd();
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { start(); io.disconnect(); } }, { threshold: .5 });
    io.observe(track);
  }
  let rt = 0;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { build(); atEnd(); }, 120); });
  new MutationObserver(() => { build(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
})();
