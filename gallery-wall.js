/* Gallery wall viewer: opens all images (or the film) of one piece, Esc / backdrop / button closes. */
(() => {
  const view = document.querySelector('[data-gw-view]');
  if (!view) return;
  const title = view.querySelector('h2'), shots = view.querySelector('.gw-shots'), close = view.querySelector('.gw-close');
  let from = null;

  function open(card) {
    from = card;
    title.textContent = card.querySelector('.gw-name').textContent;
    shots.replaceChildren();
    // A book opens like the printed piece: cover alone, then facing pages, then the back cover.
    const book = 'book' in card.dataset;
    view.classList.toggle('gw-view--book', book);
    let spread = null;
    if (card.dataset.film) {
      // The click is what allows the browser to start the film with sound.
      const film = document.createElement('video');
      film.src = `assets/gallery-wall/${card.dataset.film}.mp4`;
      film.controls = true;
      film.playsInline = true;
      film.setAttribute('aria-label', title.textContent);
      shots.append(film);
      film.play().catch(() => {});
    } else if (card.dataset.shots) {
      for (const shot of card.dataset.shots.split(' ')) {
        const [name, w, h] = shot.split(':');
        const img = new Image(+w, +h);
        img.src = `assets/gallery-wall/${name}.webp`;
        img.alt = '';
        if (book) {
          if (!spread || spread.dataset.full) {
            spread = document.createElement('div');
            spread.className = 'gw-spread';
            shots.append(spread);
          }
          spread.append(img);
          if (shots.children.length === 1 || spread.children.length === 2) spread.dataset.full = '1';
        } else {
          shots.append(img);
        }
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
    shots.querySelector('video')?.pause();
    document.documentElement.style.overflow = '';
    from?.focus({ preventScroll: true });
  }

  // Card covers that move: only while on screen, never with reduced motion.
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const seen = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && !still.matches) target.play().catch(() => {});
    else target.pause();
  }));
  document.querySelectorAll('.gw-card video').forEach(cover => seen.observe(cover));

  document.querySelectorAll('.gw-card').forEach(card => card.addEventListener('click', () => open(card)));
  view.addEventListener('click', e => { if (!e.target.closest('.gw-shots > *')) shut(); });
  document.addEventListener('keydown', e => {
    if (view.hidden) return;
    if (e.key === 'Escape') shut();
    if (e.key === 'Tab') {
      const film = shots.querySelector('video');
      e.preventDefault();
      (film && document.activeElement === close ? film : close).focus();
    }
  });
})();
