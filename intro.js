/* Entry intro (preview). Plays once per tab session; ?intro forces it; click / key skips. */
(function () {
  var root = document.documentElement;
  var force = /[?&]intro\b/.test(location.search);
  var seen = false;
  try { seen = sessionStorage.getItem('jz-intro') === '1'; } catch (e) {}
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ((seen && !force) || reduce || !Element.prototype.animate) { root.classList.remove('intro-pending'); return; }
  try { sessionStorage.setItem('jz-intro', '1'); } catch (e) {}

  var A = 'M 57 9 C 34 8 10 29 9 48 C 8 58 14 64 25 64 L 37 64 C 44 64 47 59 47 51 L 47 43 C 47 33 52 29 61 25 C 65 23 66 19 65 15 C 64 11 62 9 57 9 Z';
  var B = 'M 65 29 C 81 30 92 45 91 60 C 90 80 71 94 49 94 C 38 94 30 90 28 83 C 26 77 30 72 37 72 L 44 72 C 56 72 61 63 61 52 L 61 36 C 61 31 62 29 65 29 Z';
  var wrap = document.createElement('div');
  wrap.className = 'site-intro';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML =
    '<svg viewBox="0 0 100 104">' +
    '<defs><filter id="introGoo" x="-50%" y="-50%" width="200%" height="200%">' +
    '<feGaussianBlur in="SourceGraphic" stdDeviation="0" result="b"/>' +
    '<feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter>' +
    '<linearGradient id="introA" x1=".2" y1="0" x2=".8" y2="1"><stop stop-color="#53565b"/><stop offset=".48" stop-color="#24272b"/><stop offset=".73" stop-color="#414449"/><stop offset="1" stop-color="#181a1e"/></linearGradient>' +
    '<linearGradient id="introB" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#62656a"/><stop offset=".45" stop-color="#303337"/><stop offset="1" stop-color="#1d1f23"/></linearGradient></defs>' +
    '<g class="intro-mark" filter="url(#introGoo)"><g class="intro-a"><path d="' + A + '" fill="url(#introA)"/></g>' +
    '<g class="intro-b"><path d="' + B + '" fill="url(#introB)"/></g></g></svg>';
  document.body.appendChild(wrap);
  root.classList.add('intro-playing');
  root.classList.remove('intro-pending');

  var mark = wrap.querySelector('.intro-mark');
  var a = wrap.querySelector('.intro-a');
  var b = wrap.querySelector('.intro-b');
  var blur = wrap.querySelector('feGaussianBlur');
  var spring = 'cubic-bezier(.65,0,.35,1)';
  var out = 'cubic-bezier(.7,0,.2,1)';
  var T = 3000, anims = [];

  // 0–0.45s: the two halves drift in from opposite corners.
  // 0.35–1.95s: yin-yang swirl — they orbit each other (one and a half turns) while melting together.
  anims.push(mark.animate([
    { transform: 'scale(.55) rotate(-150deg)', opacity: 0, offset: 0 },
    { transform: 'scale(1) rotate(-90deg)', opacity: 1, offset: .15 },
    { transform: 'scale(1) rotate(360deg)', opacity: 1, offset: .65 },
    { transform: 'scale(.94) rotate(360deg)', opacity: 1, offset: .72 },
    { transform: 'scale(1) rotate(360deg)', opacity: 1, offset: .78 },
    { transform: 'scale(1) rotate(360deg)', opacity: 1, offset: 1 }
  ], { duration: T, easing: 'linear', fill: 'forwards' }));
  [[a, -1], [b, 1]].forEach(function (p) {
    var s = p[1];
    anims.push(p[0].animate([
      { transform: 'translate(' + 26 * s + 'px,' + 22 * s + 'px)', offset: 0 },
      { transform: 'translate(' + 10 * s + 'px,' + 9 * s + 'px)', offset: .15, easing: spring },
      { transform: 'translate(' + -3 * s + 'px,' + -2 * s + 'px)', offset: .45, easing: spring },
      { transform: 'translate(0,0)', offset: .65 },
      // 2.35–3s: open — the halves part and swell past the screen edges, revealing the site.
      { transform: 'translate(0,0) scale(1)', offset: .78, easing: out },
      { transform: 'translate(' + 150 * s + 'px,' + 130 * s + 'px) scale(16)', offset: 1 }
    ], { duration: T, fill: 'forwards' }));
  });
  anims.push(wrap.animate([
    { backgroundColor: 'rgba(255,255,255,1)', offset: 0 },
    { backgroundColor: 'rgba(255,255,255,1)', offset: .79 },
    { backgroundColor: 'rgba(255,255,255,0)', offset: .92 }
  ], { duration: T, fill: 'forwards' }));
  anims.push(wrap.querySelector('svg').animate([
    { opacity: 1, offset: 0 }, { opacity: 1, offset: .9 }, { opacity: 0, offset: 1 }
  ], { duration: T, fill: 'forwards' }));

  // Gooey melt: blur peaks mid-swirl so the halves flow into each other, then sharpens back to the logo.
  var t0 = performance.now(), raf;
  function tick(now) {
    var p = (now - t0) / T, s = 0;
    if (p < .65) s = Math.sin(Math.PI * Math.min(1, p / .65)) * 4.2;
    blur.setAttribute('stdDeviation', s.toFixed(2));
    if (p >= .66) { mark.removeAttribute('filter'); return; }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  var done = false;
  function finish() {
    if (done) return; done = true;
    cancelAnimationFrame(raf);
    anims.forEach(function (x) { x.cancel(); });
    wrap.remove();
    root.classList.remove('intro-playing');
  }
  function skip() {
    if (done) return;
    wrap.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).onfinish = finish;
  }
  anims[0].onfinish = finish;
  wrap.addEventListener('click', skip);
  window.addEventListener('keydown', skip, { once: true });
  setTimeout(finish, T + 600);
})();
