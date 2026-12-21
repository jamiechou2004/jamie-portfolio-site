/* Axel story line: a curve through the four step nodes, drawn when it scrolls into view. */
(() => {
  const root = document.querySelector('[data-ax-story]');
  if (!root) return;
  const svg = root.querySelector('.ax-story-svg');
  const line = root.querySelector('.ax-story-line');
  const ghost = root.querySelector('.ax-story-ghost');
  const dot = root.querySelector('.ax-story-dot');
  const nodes = [...root.querySelectorAll('.ax-node')];
  const zoom = () => root.currentCSSZoom || 1;
  function layout() {
    const z = zoom(), box = root.getBoundingClientRect();
    const pts = nodes.map(n => {
      const r = n.getBoundingClientRect();
      return [(r.left + r.width / 2 - box.left) / z, (r.top + r.height / 2 - box.top) / z];
    });
    svg.style.height = Math.max(...pts.map(p => p[1])) + 40 + 'px';
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], k = (x1 - x0) * 0.5;
      d += ` C${x0 + k} ${y0} ${x1 - k} ${y1} ${x1} ${y1}`;
    }
    line.setAttribute('d', d);
    ghost.setAttribute('d', d);
    return d;
  }
  let d = layout();
  addEventListener('resize', () => { d = layout(); });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    d = layout();
    root.classList.add('is-in');
    if (reduce || !dot.animate) { root.classList.add('is-done'); return; }
    dot.style.offsetPath = `path("${d}")`;
    const run = dot.animate(
      [{ offsetDistance: '0%', opacity: 1 }, { offsetDistance: '100%', opacity: 1 }, { offsetDistance: '100%', opacity: 0 }],
      { duration: 2000, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
    );
    run.onfinish = () => root.classList.add('is-done');
  }, { threshold: 0.4 }).observe(root);
})();
