/* Gallery wall viewer: opens all images of one piece, Esc / backdrop / button closes. */
(() => {
  const view = document.querySelector('[data-gw-view]');
  if (!view) return;
  const title = view.querySelector('h2'), shots = view.querySelector('.gw-shots'), close = view.querySelector('.gw-close');
  let from = null;

  function open(card) {
    from = card;
    title.textContent = card.querySelector('.gw-name').textContent;
    shots.replaceChildren();
    if (card.dataset.shots) {
      for (const shot of card.dataset.shots.split(' ')) {
        const [name, w, h] = shot.split(':');
        const img = new Image(+w, +h);
        img.src = `assets/gallery-wall/${name}.webp`;
        img.alt = '';
        shots.append(img);
      }
    } else {
      shots.append(card.querySelector('.gw-pump').cloneNode(true));
    }
    view.hidden = false;
    view.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    close.focus({ preventScroll: true });
  }
  function shut() {
    if (view.hidden) return;
    view.hidden = true;
    document.documentElement.style.overflow = '';
    from?.focus({ preventScroll: true });
  }

  document.querySelectorAll('.gw-card').forEach(card => card.addEventListener('click', () => open(card)));
  view.addEventListener('click', e => { if (!e.target.closest('.gw-shots > *')) shut(); });
  document.addEventListener('keydown', e => {
    if (view.hidden) return;
    if (e.key === 'Escape') shut();
    if (e.key === 'Tab') { e.preventDefault(); close.focus(); }
  });
})();
