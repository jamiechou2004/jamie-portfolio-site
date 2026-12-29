/* About — experience badges: tilt toward the pointer, flip on click, logos from assets/logos/. */
(() => {
  const cards = [...document.querySelectorAll('.xp-card')];
  if (!cards.length) return;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Logos ---------- */
  // Drop official logo files into assets/logos/ as <org>.svg or <org>.png (org = data-org on the card).
  // Until a file exists, the tile keeps its engraved initial.
  cards.forEach((card) => {
    const tile = card.querySelector('.xp-tile');
    const org = card.dataset.org;
    if (!tile || !org) return;
    const tryLoad = (exts) => {
      if (!exts.length) return;
      const img = new Image();
      img.alt = '';
      img.decoding = 'async';
      img.onload = () => {
        tile.textContent = '';
        tile.append(img);
        tile.classList.add('has-logo');
        // Wordmarks (wide logos) get a wider window instead of shrinking to a sliver.
        if (img.naturalWidth / img.naturalHeight > 1.6) tile.classList.add('is-wide');
      };
      img.onerror = () => tryLoad(exts.slice(1));
      img.src = `assets/logos/${org}.${exts[0]}`;
    };
    tryLoad(['svg', 'png', 'webp']);
  });

  /* ---------- Sound: a metal card flipping ---------- */
  // Synthesized with Web Audio (no file): a short brushed "swish" plus inharmonic metallic partials.
  // Opening is brighter; closing is lower and softer.
  let audio;
  const clink = (open) => {
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      const t = audio.currentTime + 0.01;
      const out = audio.createGain();
      out.gain.value = open ? 0.22 : 0.15;
      out.connect(audio.destination);

      const len = Math.floor(audio.sampleRate * 0.16);
      const buf = audio.createBuffer(1, len, audio.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const noise = audio.createBufferSource();
      noise.buffer = buf;
      const bp = audio.createBiquadFilter();
      bp.type = 'bandpass'; bp.Q.value = 1.4;
      bp.frequency.setValueAtTime(open ? 1800 : 4200, t);
      bp.frequency.exponentialRampToValueAtTime(open ? 5200 : 1500, t + 0.14);
      const ng = audio.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.exponentialRampToValueAtTime(0.35, t + 0.03);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      noise.connect(bp).connect(ng).connect(out);
      noise.start(t); noise.stop(t + 0.17);

      const hit = t + (open ? 0.13 : 0.11);
      const base = open ? 1320 : 880;
      [1, 2.76, 5.4, 8.93].forEach((ratio, i) => {
        const osc = audio.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = base * ratio;
        const g = audio.createGain();
        const peak = [0.5, 0.28, 0.16, 0.08][i];
        const decay = (open ? 0.55 : 0.4) / (1 + i * 0.7);
        g.gain.setValueAtTime(0.0001, hit);
        g.gain.exponentialRampToValueAtTime(peak, hit + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, hit + decay);
        osc.connect(g).connect(out);
        osc.start(hit); osc.stop(hit + decay + 0.02);
      });
    } catch (_) { /* audio unavailable: stay silent */ }
  };

  /* ---------- Flip ---------- */
  const setFlipped = (card, flipped, silent = false) => {
    if (!silent && card.classList.contains('is-flipped') !== flipped) clink(flipped);
    card.classList.toggle('is-flipped', flipped);
    const front = card.querySelector('.xp-front');
    const back = card.querySelector('.xp-back');
    front.setAttribute('aria-expanded', String(flipped));
    front.tabIndex = flipped ? -1 : 0;
    back.toggleAttribute('inert', !flipped);
    back.setAttribute('aria-hidden', String(!flipped));
  };

  cards.forEach((card, i) => {
    setFlipped(card, false, true);
    const inner = card.querySelector('.xp-inner');

    card.querySelector('.xp-front').addEventListener('click', () => {
      cards.forEach((c) => { if (c !== card && c.classList.contains('is-flipped')) setFlipped(c, false, true); });
      setFlipped(card, true);
      setTimeout(() => card.querySelector('.xp-back a, .xp-close')?.focus({ preventScroll: true }), 360);
    });
    card.querySelector('.xp-close').addEventListener('click', () => {
      setFlipped(card, false);
      setTimeout(() => card.querySelector('.xp-front').focus({ preventScroll: true }), 200);
    });

    /* ---------- Tilt + light ---------- */
    if (finePointer && !reduceMotion) {
      card.addEventListener('pointermove', (e) => {
        const r = inner.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.classList.add('is-tilting');
        const dir = card.classList.contains('is-flipped') ? -1 : 1;
        card.style.setProperty('--ry', `${((x - 0.5) * 16 * dir).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${((0.5 - y) * 12).toFixed(2)}deg`);
        card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('is-tilting');
        ['--rx', '--ry', '--mx', '--my'].forEach((p) => card.style.removeProperty(p));
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = cards.find((c) => c.classList.contains('is-flipped'));
    if (!open) return;
    setFlipped(open, false);
    setTimeout(() => open.querySelector('.xp-front').focus({ preventScroll: true }), 200);
  });
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.xp-card')) return;
    cards.forEach((c) => { if (c.classList.contains('is-flipped')) setFlipped(c, false); });
  });
})();

/* How I work: one active row at a time. Pointer hover / keyboard focus on desktop; the row nearest the middle of the screen on touch.
   The guide acts each line out once in a rendered film strip (assets/guide/pixel/how-*.webp, 40 frames, 8 per row) and holds the last pose. */
(() => {
  const list = document.querySelector('.how-list'), rows = [...document.querySelectorAll('.how-list li')];
  if (!rows.length) return;
  const FRAMES = 40, COLS = 8, LINES = 5, FPS = 24, still = matchMedia('(prefers-reduced-motion: reduce)');
  const clips = new Map(rows.map((r) => [r, { el: r.querySelector('.how-art'), ready: null }]));
  let on = null, raf = 0;
  const load = (clip) => clip.ready ||= new Promise((done) => {
    const src = `assets/${document.documentElement.classList.contains('xmas') ? 'xmas/how-' : 'guide/pixel/how-'}${clip.el.dataset.clip}.webp`, img = new Image();
    img.src = src; img.decode().catch(() => {}).then(() => { clip.el.style.backgroundImage = `url(${src})`; done(); });
  });
  const frame = (el, i) => { el.style.backgroundPosition = `${i % COLS / (COLS - 1) * 100}% ${Math.floor(i / COLS) / (LINES - 1) * 100}%`; };
  function play(row) {
    cancelAnimationFrame(raf);
    const clip = clips.get(row); let start = 0;
    frame(clip.el, still.matches ? FRAMES - 1 : 0);
    load(clip).then(() => {
      if (on !== row || still.matches) return;
      const step = (now) => { start ||= now; const i = Math.min(FRAMES - 1, Math.floor((now - start) / 1000 * FPS)); frame(clip.el, i); if (i < FRAMES - 1 && on === row) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    });
  }
  const set = (row) => { if (row === on) return; on = row; rows.forEach((r) => r.classList.toggle('is-on', r === row)); if (row) play(row); };
  const leave = (row) => { if (on === row) set(null); };
  if (matchMedia('(hover: hover)').matches) {
    rows.forEach((r) => { r.addEventListener('mouseenter', () => set(r)); r.addEventListener('mouseleave', () => leave(r)); });
  } else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) set(e.target); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    rows.forEach((r) => io.observe(r));
  }
  rows.forEach((r) => { r.addEventListener('focus', () => set(r)); r.addEventListener('blur', () => leave(r)); });
  // fetch the strips when the section comes near
  if ('IntersectionObserver' in window) { const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); clips.forEach(load); } }, { rootMargin: '600px 0px' }); near.observe(list); }
})();
