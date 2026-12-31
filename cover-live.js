/* Covers you can play with. The poster shows first; the live scene (assets/covers/<name>.js) loads when the card is close to the screen and fades in over it.
   Without WebGL, with reduced motion or with data saver on, the poster stays. */
(() => {
  'use strict';
  const covers = document.querySelectorAll('[data-cover-live]');
  if (!covers.length || matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData) return;
  const base = new URL('.', document.currentScript.src).href;
  const start = async stage => {
    try {
      const { mount } = await import(`${base}assets/covers/${stage.dataset.coverLive}.js?v=1`);
      await Promise.all([500, 600].map(w => document.fonts.load(`${w} 20px "Slip Mono"`)));
      mount(stage);
    } catch (e) { console.warn('Cover stays a picture:', e); }
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); start(e.target); } }), { rootMargin: '400px' });
  covers.forEach(c => io.observe(c));
})();
