/* "Tap a thought": the guide builds a little tower with his own hands, one block for every thought that has been read.
   He points at the thought under the cursor, and when a card closes he picks up a block, carries it over and sets it down.
   Films are sprite sheets in assets/thought/ (8 frames a row): idle, reach, cheer, build0..3, and tower = the blocks alone. */
(() => {
  'use strict';
  const orbit = document.querySelector('[data-orbit]'), box = orbit?.querySelector('.cv-guide'), canvas = box?.querySelector('canvas'); if (!canvas) return;
  const orbs = [...orbit.querySelectorAll('.cv-orb')], modal = document.querySelector('.cv-modal'), ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const W = 600, H = 400, DIRS = ['lu', 'ld', 'ru', 'rd'], sheets = {}, read = new Set();
  const sheet = name => sheets[name] ||= (() => { const i = new Image(); i.decoding = 'async'; i.src = `assets/thought/${name}.webp`; i.ready = i.decode().then(() => true, () => false); return i; })();
  canvas.width = W; canvas.height = H;
  // Four blocks in all; with three thoughts the first one is already in place.
  let built = 4 - orbs.length, waiting = 0, seen = false, timer = 0, frame = 0, act = 'idle', dir = 0, aim = null, rest = 0;

  const cell = (name, i) => { const im = sheet(name); if (im.complete && im.naturalWidth) ctx.drawImage(im, i % 8 * W, Math.floor(i / 8) * H, W, H, 0, 0, W, H); };
  function paint() {
    ctx.clearRect(0, 0, W, H);
    if (act === 'build') { cell(`build${built}`, frame); return; }
    cell('tower', built); cell(act === 'back' ? 'reach' : act, act === 'reach' || act === 'back' ? dir * 16 + frame : frame);
  }
  const start = (name, at = 0) => { act = name; frame = at; };
  const toward = orb => { const a = orb.getBoundingClientRect(), b = canvas.getBoundingClientRect(); return (a.left + a.width / 2 < b.left + b.width / 2 ? 0 : 2) + (a.top + a.height / 2 < b.top + b.height / 2 ? 0 : 1); };

  function tick() {
    if (act === 'idle') {
      if (waiting) { waiting--; start('build'); }
      else if (aim) { dir = toward(aim); start('reach'); }
      else {
        frame = (frame + 1) % 24;
        // Now and then he points at a thought nobody has opened yet.
        const left = orbs.filter(o => !read.has(o)); if (++rest > 70 && left.length) { rest = 0; dir = toward(left[Math.floor(Math.random() * left.length)]); start('reach'); }
      }
    } else if (act === 'reach') {
      rest++; frame = frame === 15 ? 8 : frame + 1;
      const hold = aim ? !waiting && toward(aim) === dir : rest < 26 && !waiting;
      if (!hold && frame >= 7) { start('back', 7); rest = 0; }
    } else if (act === 'back') { if (--frame <= 0) start('idle'); }
    else if (act === 'build') { if (++frame > 31) { built++; built === 4 ? start('cheer') : start('idle'); rest = 0; } }
    else if (act === 'cheer') { if (++frame > 23) start('idle'); }
    paint();
  }
  function run() {
    clearInterval(timer); timer = 0; if (!seen) return;
    if (still.matches) { built = Math.min(4, built + waiting); waiting = 0; start('idle'); paint(); return; }
    if (!modal || modal.hidden) timer = setInterval(tick, 62);
  }

  new IntersectionObserver(async ([e]) => {
    seen = e.isIntersecting; if (!seen) { run(); return; }
    await Promise.all(['idle', 'tower', 'reach'].map(n => sheet(n).ready)); paint(); run();
    if (built < 4) sheet(`build${built}`);
  }, { rootMargin: '200px' }).observe(orbit);

  orbs.forEach(orb => {
    const on = () => { aim = orb; sheet(`build${Math.min(3, built + waiting)}`); }, off = () => { if (aim === orb) aim = null; };
    orb.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on(); }); orb.addEventListener('pointerleave', off);
    orb.addEventListener('focus', () => { if (orb.matches(':focus-visible')) on(); }); orb.addEventListener('blur', off);
    orb.addEventListener('click', async () => { if (read.has(orb)) return; read.add(orb); const n = built + waiting; if (n > 3) return; await sheet(`build${n}`).ready; waiting++; if (n < 3) sheet(`build${n + 1}`); else sheet('cheer'); if (still.matches) run(); });
  });
  // He waits while a card is open, so the building is never missed.
  if (modal) new MutationObserver(() => { if (modal.hidden) aim = null; run(); }).observe(modal, { attributes: true, attributeFilter: ['hidden'] });
  still.addEventListener('change', run);
})();
