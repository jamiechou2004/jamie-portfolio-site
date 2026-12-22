/* Numbered steps light up the matching part of the error card; plays until someone picks. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-parts]').forEach(box => {
    const steps = [...box.querySelectorAll('.cv-step')], parts = [...box.querySelectorAll('[data-p]')];
    let i = 0, timer = 0, auto = !reduce;
    const show = n => {
      i = n;
      steps.forEach((s, k) => { s.classList.toggle('is-on', k === n); s.setAttribute('aria-pressed', String(k === n)); });
      parts.forEach(p => p.classList.toggle('is-lit', +p.dataset.p === n));
    };
    steps.forEach((s, k) => s.addEventListener('click', () => { auto = false; clearInterval(timer); show(k); }));
    new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting && auto) timer = setInterval(() => show((i + 1) % steps.length), 2600);
    }, { threshold: .4 }).observe(box);
    show(0);
  });
})();
