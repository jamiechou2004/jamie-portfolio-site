(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* accordion: one open at a time */
  $$('[data-accordion]').forEach(acc => {
    const items = $$('.cv-acc', acc);
    items.forEach(b => b.addEventListener('click', () => {
      const open = !b.classList.contains('is-open');
      items.forEach(x => { x.classList.remove('is-open'); x.setAttribute('aria-expanded', 'false'); });
      if (open) { b.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
    }));
  });

  /* before / after: scrollable screens, swipe sideways or tap the back one to switch */
  $$('[data-ba]').forEach(ba => {
    const stage = $('.cv-ba-stage', ba), pb = $('.is-before', stage), pa = $('.is-after', stage);
    const set = v => {
      ba.dataset.state = v;
      pb.classList.toggle('is-front', v === 'before'); pa.classList.toggle('is-front', v === 'after');
      $$('.cv-seg button', ba).forEach(b => b.setAttribute('aria-selected', String(b.dataset.v === v)));
      /* black cursor: the front screen scrolls and swipes, the back one switches */
      [pb, pa].forEach(p => {
        const front = p.classList.contains('is-front');
        p.dataset.cursorLabel = front ? 'Scroll' : (p === pb ? 'See Before' : 'See After');
        if (front) p.dataset.cursorIcon = 'scroll'; else delete p.dataset.cursorIcon;
      });
      window.siteCursorRefresh?.();
    };
    set('before');
    const start = () => $$('.cv-ba-img', stage).forEach(p => { const im = $('img', p); p.scrollTop = (+p.dataset.start || 0) * im.offsetHeight; });
    $$('img', stage).forEach(im => im.complete ? start() : im.addEventListener('load', start));
    /* once, when the screen comes into view: scroll it a little and back, so viewers see it moves */
    if (!reduce) {
      let nudged = false;
      new IntersectionObserver(([e], io) => {
        if (!e.isIntersecting || nudged) return;
        nudged = true; io.disconnect();
        const f = $('.is-front', stage), y = f.scrollTop;
        setTimeout(() => {
          f.scrollTo({ top: y + 220, behavior: 'smooth' });
          setTimeout(() => f.scrollTo({ top: y, behavior: 'smooth' }), 900);
        }, 500);
      }, { threshold: .6 }).observe(stage);
    }
    $$('.cv-seg button', ba).forEach(b => b.addEventListener('click', () => set(b.dataset.v)));
    let x0 = null, y0 = 0, moved = false;
    stage.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; moved = false; });
    stage.addEventListener('pointermove', e => {
      if (x0 == null) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) {
        moved = true; stage.classList.add('is-drag');
        const front = $('.is-front', stage); front.style.translate = `${dx * .6}px 0`; front.style.rotate = `${dx * .02}deg`;
      }
    });
    const end = e => {
      if (x0 == null) return;
      const dx = e.clientX - x0; x0 = null; stage.classList.remove('is-drag');
      $$('.cv-ba-img', stage).forEach(p => { p.style.translate = ''; p.style.rotate = ''; });
      if (moved && Math.abs(dx) > 50) set(ba.dataset.state === 'after' ? 'before' : 'after');
      else if (!moved && e.target.closest('.cv-ba-img:not(.is-front)')) set(ba.dataset.state === 'after' ? 'before' : 'after');
    };
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
    stage.addEventListener('pointerleave', e => { if (x0 != null) end(e); });
  });

  /* 3.2 follow-up: tap to send, undo to go back */
  $$('[data-followup]').forEach(fu => {
    const phone = $('.cv-fu-phone', fu), undo = $('.cv-fu-undo', fu);
    const show = ans => {
      fu.classList.toggle('is-answer', ans);
      $$('.cv-info-v', fu).forEach(v => v.classList.toggle('is-on', v.dataset.step === (ans ? 'answer' : 'draft')));
    };
    phone.addEventListener('click', e => {
      if (e.target.closest('.cv-fu-undo')) { show(false); return; }
      if (!fu.classList.contains('is-answer')) show(true);
    });
    /* the site's black cursor carries the hint: 'Tap to send' on the draft;
       once answered it is the plain dot again, slightly bigger over the back button */
    const hint = () => {
      const ans = fu.classList.contains('is-answer');
      if (ans) { delete phone.dataset.cursorLabel; phone.dataset.cursorPlain = ''; }
      else { phone.dataset.cursorLabel = 'Tap to send'; delete phone.dataset.cursorPlain; }
      window.siteCursorRefresh?.();
    };
    hint();
    phone.addEventListener('click', () => setTimeout(hint, 0));
    undo.addEventListener('keydown', e => { if (e.key === 'Enter') show(false); });
  });

  /* 3.3 flow: auto-play, numbered steps to pick a screen; interruption rows show the error, undo returns */
  $$('[data-flow]').forEach(fl => {
    const imgs = $$('.cv-flow-phone > img', fl), steps = $$('.cv-step', fl), errBox = $('.cv-err-screen img', fl);
    let i = 0, timer = null, err = null;
    const go = n => {
      i = (n + imgs.length) % imgs.length;
      imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
      steps.forEach((d, k) => d.classList.toggle('is-on', k === i));
    };
    const stop = () => clearInterval(timer);
    const play = () => { stop(); if (!reduce) timer = setInterval(() => go(i + 1), 2200); };
    const clearErr = () => { if (!err) return; $('small', err).textContent = 'Preview this state'; err.classList.remove('is-on'); err = null; fl.classList.remove('is-err'); };
    new IntersectionObserver(([e]) => (e.isIntersecting && !err ? play() : stop()), { threshold: .35 }).observe(fl);
    steps.forEach(b => b.addEventListener('click', () => { clearErr(); go(+b.dataset.i); play(); }));
    $$('.cv-err', fl).forEach(b => b.addEventListener('click', () => {
      const same = err === b; clearErr();
      if (same) { play(); return; }
      err = b; b.classList.add('is-on'); stop();
      errBox.src = $('img', b).src; fl.classList.add('is-err'); $('small', b).textContent = 'Close preview';
    }));
    $('.cv-flow-phone', fl).addEventListener('click', () => { if (err) { clearErr(); play(); } });
  });

  /* 3.4 carousel synced with A/B/C rows */
  $$('[data-carousel]').forEach(c => {
    const track = $('.cv-car-track', c), rows = $$('.cv-row', c);
    const idx = () => Math.round(track.scrollLeft / track.clientWidth);
    const to = n => track.scrollTo({ left: Math.max(0, Math.min(2, n)) * track.clientWidth, behavior: 'smooth' });
    track.addEventListener('scroll', () => { const k = idx(); rows.forEach((r, j) => r.classList.toggle('is-on', j === k)); }, { passive: true });
    $('.prev', c).addEventListener('click', () => to(idx() - 1));
    $('.next', c).addEventListener('click', () => to(idx() + 1));
    rows.forEach(r => r.addEventListener('click', () => to(+r.dataset.i)));
  });

  /* outcome: one phone scrolls through the result; 1/2/3 pick what to look at */
  $$('[data-outcome]').forEach(o => {
    const img = $('.cv-out-phone img', o), steps = $$('.cv-step', o);
    const ys = [.281, .576, .757];
    let i = 0, timer = null;
    const go = n => {
      i = n % ys.length;
      img.style.transform = `translateY(${-ys[i] * img.offsetHeight}px)`;
      steps.forEach((d, k) => d.classList.toggle('is-on', k === i));
    };
    const play = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(i + 1), 3200); };
    new IntersectionObserver(([e]) => (e.isIntersecting ? (go(i), play()) : clearInterval(timer)), { threshold: .3 }).observe(o);
    steps.forEach(b => b.addEventListener('click', () => { go(+b.dataset.i); play(); }));
  });

  /* reflection: orb morphs into a card */
  const G = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
  const ART = [
    `<svg viewBox="0 0 320 360" preserveAspectRatio="xMaxYMid slice">${G('ga', '#f7dcc4', '#e3895a')}<g fill="url(#ga)"><rect x="70" y="10" width="150" height="150" rx="40" transform="skewX(-18)"/><rect x="250" y="10" width="150" height="150" rx="40" transform="skewX(-18)"/><rect x="130" y="190" width="150" height="150" rx="40" transform="skewX(18)"/><rect x="300" y="190" width="150" height="150" rx="40" transform="skewX(18)"/></g></svg>`,
    `<svg viewBox="0 0 320 360" preserveAspectRatio="xMaxYMid slice">${G('gb', '#fbfbfa', '#a6a5a1')}<g fill="url(#gb)"><circle cx="150" cy="110" r="72"/><path d="M78 196a72 72 0 0 0 144 0z"/><path d="M78 342a72 72 0 0 1 144 0z"/><circle cx="320" cy="40" r="66"/><circle cx="320" cy="200" r="66"/><circle cx="320" cy="350" r="66"/></g></svg>`,
    `<svg viewBox="0 0 320 360" preserveAspectRatio="xMaxYMid slice"><defs><radialGradient id="gc" cx=".62" cy=".5" r=".6"><stop offset="0" stop-color="#9a7fd1"/><stop offset=".55" stop-color="#cdbde8"/><stop offset="1" stop-color="#ece6f2" stop-opacity="0"/></radialGradient><linearGradient id="gc2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9a3e0"/></linearGradient></defs><ellipse cx="230" cy="180" rx="190" ry="120" fill="url(#gc)"/><circle cx="230" cy="180" r="74" fill="url(#gc2)"/><circle cx="230" cy="180" r="36" fill="#a98ad8"/></svg>`,
    `<svg viewBox="0 0 320 360" preserveAspectRatio="xMaxYMid slice">${G('gd', '#e9f1e4', '#3f7a5c')}<g fill="url(#gd)"><rect x="200" y="-30" width="220" height="150" rx="28"/><rect x="140" y="110" width="280" height="130" rx="28" opacity=".85"/><rect x="80" y="230" width="340" height="160" rx="28" opacity=".7"/></g></svg>`,
  ];
  const R = window.CHANCE_REFLECTION || [
  { k: 'Ownership', t: 'An intern can own the whole thing.', b: 'On Skin Care I went from the first data signal to the shipped loop: analysis, Today\u2019s Care, Skin Diary. I shaped the loop with our PM, then kept changing it as the check-in and screen-time numbers came in.' },
  { k: 'Data', t: 'Start from the number, not the screen.', b: 'Skin Care was the most-used feature in Chance, so it became the bet, with daily use and retention as the goal. Every change then had one test: does this bring people back tomorrow?' },
  { k: 'Harness', t: 'Put reins on the AI.', b: 'Raw AI answers were long and unordered, so I fixed the order: care priority, then why, then the next action. I built my prototypes with AI in Codex the same way: the more precisely I wrote down the goal, the order and the spacing, the more the output looked designed.' },
  { k: 'Taste', t: 'Craft is the floor, not the job.', b: 'Chance already had a design system, so layout and spacing were the easy part. The real work was choosing what to build, like turning the last screen into a daily loop, and making it feel worth coming back to.' },
];
  const modal = $('.cv-modal'), card = $('.cv-rcard', modal);
  let fromOrb = null;
  const place = () => { card.style.transform = 'translate(-50%,-50%)'; };
  const flipFrom = orb => {
    const a = orb.getBoundingClientRect();
    card.style.transition = 'none'; card.style.borderRadius = '32px'; place();
    const b = card.getBoundingClientRect();
    const sx = a.width / b.width, sy = a.height / b.height;
    card.style.transform = `translate(${a.left - b.left - b.width / 2}px,${a.top - b.top - b.height / 2}px) scale(${sx},${sy})`;
    card.style.borderRadius = `${a.width / 2 / sx}px / ${a.height / 2 / sy}px`;
    return { a, b };
  };
  const open = orb => {
    const d = R[+orb.dataset.r]; fromOrb = orb;
    const i = +orb.dataset.r; card.dataset.t = i + 1;
    $('.cv-rtag span', card).textContent = d.k; $('h3', card).textContent = d.t; $('.cv-rbody', card).textContent = d.b;
    $('.cv-rnum', card).textContent = `0${i + 1} / 0${R.length}`; $('.cv-rart', card).innerHTML = ART[i];
    modal.hidden = false;
    if (!reduce) { flipFrom(orb); card.offsetWidth; }
    card.style.transition = 'transform .75s cubic-bezier(.34,1.3,.64,1), border-radius .6s cubic-bezier(.22,1,.36,1)';
    requestAnimationFrame(() => { place(); card.style.borderRadius = '32px'; modal.classList.add('is-open'); orb.style.opacity = 0; });
    $('.cv-x', card).focus({ preventScroll: true });
  };
  const close = () => {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    const orb = fromOrb;
    if (orb && !reduce) {
      const a = orb.getBoundingClientRect(), b = card.getBoundingClientRect();
      const sx = a.width / b.width, sy = a.height / b.height;
      card.style.transition = 'transform .5s cubic-bezier(.22,1,.36,1), border-radius .5s';
      card.style.transform = `translate(${a.left - b.left - b.width / 2}px,${a.top - b.top - b.height / 2}px) scale(${sx},${sy})`;
      card.style.borderRadius = `${a.width / 2 / sx}px / ${a.height / 2 / sy}px`;
      setTimeout(() => { modal.hidden = true; orb.style.opacity = ''; orb.focus({ preventScroll: true }); }, 480);
    } else { modal.hidden = true; if (orb) orb.style.opacity = ''; }
  };
  $$('.cv-orb').forEach(o => o.addEventListener('click', () => open(o)));
  $('.cv-x', card).addEventListener('click', close);
  $('.cv-modal-bg', modal).addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  /* delivered cards: tilt with the cursor, springy tap */
  $$('.cv-glass').forEach(c => {
    c.addEventListener('pointermove', e => {
      if (reduce || e.pointerType !== 'mouse') return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      c.style.transform = `rotateX(${(.5 - y) * 6}deg) rotateY(${(x - .5) * 8}deg)`;
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    c.addEventListener('click', () => { c.style.transform = ''; c.classList.remove('is-pop'); void c.offsetWidth; c.classList.add('is-pop'); });
    c.addEventListener('animationend', e => { if (e.target === c) c.classList.remove('is-pop'); });
  });
})();
