/* About: the showreel under the hello (styles: about-reel.css). Nothing big loads until somebody asks for the film.
   Scrolling on is the skip: the film pauses once most of it has left the screen. When it ends, the cover comes back. */
(() => {
  const reel = document.querySelector('.reel');
  if (!reel) return;
  const cover = reel.querySelector('.reel-cover'), play = reel.querySelector('.reel-play');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let film = null, near = false;

  const roll = () => {
    if (near && !film && !document.hidden && !calm.matches && !navigator.connection?.saveData) cover.play().catch(() => {});
    else cover.pause();
  };
  function stop() {
    if (!film) return;
    const back = reel.contains(document.activeElement);
    if (document.fullscreenElement === film) document.exitFullscreen().catch(() => {});
    film.remove(); film = null;
    reel.classList.remove('is-playing');
    if (back) play.focus({ preventScroll: true });
    roll();
  }
  play.addEventListener('click', () => {
    if (film) return;
    // The click is what allows the browser to start the film with sound.
    film = document.createElement('video');
    film.className = 'reel-film';
    film.src = reel.dataset.film;
    film.poster = cover.poster;
    film.controls = true;
    film.playsInline = true;
    film.setAttribute('aria-label', 'Showreel');
    film.addEventListener('ended', stop);
    film.addEventListener('error', stop);
    reel.append(film);
    reel.classList.add('is-playing');
    roll();
    film.play().catch(() => {});
    film.focus({ preventScroll: true });
  });

  new IntersectionObserver(entries => {
    const { isIntersecting, intersectionRatio } = entries.at(-1);
    near = isIntersecting;
    if (film && intersectionRatio < .3 && document.fullscreenElement !== film && document.pictureInPictureElement !== film) film.pause();
    roll();
  }, { threshold: [0, .3] }).observe(reel);
  document.addEventListener('visibilitychange', roll);
  calm.addEventListener('change', roll);
})();
