/* Drawn guides (pictures inside an SVG) breathe too, and hop when you point at or tap them.
   Each one gets a wrapper of its own, so the drawing's placement is never touched. Styles: guide-pixel.css. */
(() => {
  const wrap = scope => {
    for (const image of scope.querySelectorAll('svg image[href*="guide/pixel/"]')) {
      const g = image.parentNode;
      if (image.closest('.toy-live, .off-couch, .sd-guide') || g.localName !== 'g') continue;
      const live = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      live.setAttribute('class', 'toy-live'); live.style.setProperty('--d', (-Math.random() * 2.4).toFixed(2) + 's');
      live.append(...g.childNodes); g.append(live);
      const poke = () => { live.classList.remove('is-poked'); void live.getBoundingClientRect(); live.classList.add('is-poked'); };
      const area = live.ownerSVGElement; area.addEventListener('pointerenter', poke); area.addEventListener('pointerdown', poke);
      live.addEventListener('animationend', e => { if (e.animationName === 'toy-hop') live.classList.remove('is-poked'); });
    }
  };
  const start = () => { wrap(document); setTimeout(() => wrap(document), 1200); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
