/* The guide's face (Dec 2026): his head in the 3D look, with the two white eyes from the showreel. It is the home button in every nav.
   Anything marked .gf-look has eyes that follow the pointer (data-reach = how far they may travel, in the picture's own units), blink,
   and look around on their own when there is no pointer. The portrait on /about uses the same eyes for Jamie and the guide on his shoulder.
   Loaded in <head> before top-nav.js / site-dock.js, which ask for window.guideFace(). Styles: guide-face.css. */
(() => {
  const BASE = new URL('.', document.currentScript.src).href;
  const EYES = ['M219.8 262.1L219.7 253.4L218.6 244.5L215.6 236.6L210.8 231.5L205.4 229.3L199.9 228.8L194.5 229.0L188.8 231.0L183.4 236.1L179.6 244.1L177.7 253.2L177.1 262.1L177.1 271.1L178.6 280.2L182.3 288.1L187.7 293.1L193.5 295.0L199.1 295.3L204.6 294.8L210.2 292.7L215.1 287.6L218.2 279.8L219.5 270.9Z', 'M302.9 262.1L302.3 253.2L300.4 244.1L296.6 236.1L291.2 231.0L285.5 229.0L280.1 228.8L274.6 229.3L269.2 231.5L264.4 236.6L261.4 244.5L260.3 253.4L260.2 262.1L260.5 270.9L261.8 279.8L264.9 287.6L269.8 292.7L275.4 294.8L280.9 295.3L286.5 295.0L292.3 293.1L297.7 288.1L301.4 280.2L302.9 271.1Z'];
  const HAPPY = ['M178 274Q199 236 220 274', 'M260 274Q281 236 302 274'];
  const looks = new Set();

  // The Santa hat is a second picture on the same grid; guide-face.css picks one through html.xmas.
  window.guideFace = () => `<svg class="gf gf-look" data-reach="17 11" viewBox="115 148 250 220" aria-hidden="true"><image class="gf-head" href="${BASE}assets/me/face.webp" x="115" y="148" width="250" height="220"/><image class="gf-hat" href="${BASE}assets/me/face-xmas.webp" x="115" y="68" width="280" height="300"/><g class="gf-eyes" fill="#fff">${EYES.map((d) => `<path d="${d}"/>`).join('')}</g><g class="gf-happy" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round">${HAPPY.map((d) => `<path d="${d}"/>`).join('')}</g></svg>`;

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const aim = (look, x, y) => { // x and y from -1 to 1
    const [w, h] = look.dataset.reach.split(' ');
    const eyes = look.querySelector('.gf-eyes');
    eyes.style.transform = `translate(${(x * w).toFixed(1)}px,${(y * h).toFixed(1)}px)`;
  };
  let pointer = 0; // when it last moved
  let frame = 0;
  addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || calm.matches) return;
    pointer = performance.now();
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      looks.forEach((look) => {
        const box = look.querySelector('.gf-eyes').getBoundingClientRect();
        if (!box.width) return;
        const dx = event.clientX - box.left - box.width / 2;
        const dy = event.clientY - box.top - box.height / 2;
        const far = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, far / (90 + box.width));
        aim(look, dx / far * pull, dy / far * pull);
      });
    });
  }, { passive: true });

  const live = (look) => {
    looks.add(look);
    const wait = () => 2600 + Math.random() * 3200;
    const tick = () => {
      if (!look.isConnected) { looks.delete(look); return; }
      if (!calm.matches && !document.hidden) {
        look.classList.add('is-blink');
        setTimeout(() => look.classList.remove('is-blink'), 130);
        if (performance.now() - pointer > 4000) setTimeout(() => aim(look, Math.random() * 1.8 - 0.9, Math.random() * 1.1 - 0.4), 90);
      }
      setTimeout(tick, wait());
    };
    setTimeout(tick, wait());
  };
  const start = () => {
    document.querySelectorAll('.brand-mark').forEach((mark) => { mark.innerHTML = window.guideFace(); mark.classList.add('has-face'); });
    document.querySelectorAll('.gf-look').forEach(live);
    // the navs add theirs right after this
    new MutationObserver((changes) => changes.forEach((change) => change.addedNodes.forEach((node) => {
      if (node.nodeType === 1) node.querySelectorAll('.gf-look').forEach((look) => looks.has(look) || live(look));
    }))).observe(document.body, { childList: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
