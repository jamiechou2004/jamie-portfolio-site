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
    };
    set('before');
    const start = () => $$('.cv-ba-img', stage).forEach(p => { const im = $('img', p); p.scrollTop = (+p.dataset.start || 0) * im.offsetHeight; });
    $$('img', stage).forEach(im => im.complete ? start() : im.addEventListener('load', start));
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
    undo.addEventListener('keydown', e => { if (e.key === 'Enter') show(false); });
  });

  /* 3.3 flow: auto-play steps; interruption rows show the error, undo returns */
  $$('[data-flow]').forEach(fl => {
    const imgs = $$('.cv-flow-phone > img', fl), dots = $$('.cv-dots i', fl);
    const title = $('.cv-step-title', fl), errBox = $('.cv-err-screen img', fl);
    const names = ['Result + follow-up entry', 'Camera or library', 'Focus the composer', 'Select images', 'Preview and send'];
    let i = 0, timer = null, err = null;
    const go = n => {
      i = (n + imgs.length) % imgs.length;
      imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
      dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
      title.textContent = names[i];
    };
    const play = () => { stop(); if (!reduce) timer = setInterval(() => go(i + 1), 1900); };
    const stop = () => clearInterval(timer);
    new IntersectionObserver(([e]) => (e.isIntersecting && !err ? play() : stop()), { threshold: .35 }).observe(fl);
    $$('.cv-err', fl).forEach(b => b.addEventListener('click', () => {
      const same = err === b;
      $$('.cv-err', fl).forEach(x => x.classList.remove('is-on'));
      if (same) { err = null; fl.classList.remove('is-err'); title.textContent = names[i]; play(); return; }
      err = b; b.classList.add('is-on'); stop();
      errBox.src = $('img', b).src; fl.classList.add('is-err');
      title.textContent = $('b', b).textContent + ' · stopped';
    }));
    $('.cv-flow-phone', fl).addEventListener('click', () => {
      if (!err) return;
      err.classList.remove('is-on'); err = null; fl.classList.remove('is-err'); title.textContent = names[i]; play();
    });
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

  /* outcome: one phone scrolls through the result, one callout at a time */
  $$('[data-outcome]').forEach(o => {
    const img = $('.cv-out-phone img', o), call = $('.cv-callout', o), dots = $$('.cv-out-dots i', o);
    const steps = [
      { y: .281, k: 'Understand', t: 'Know my skin at a glance', top: 300 },
      { y: .576, k: 'Act', t: 'Follow today’s routine and check in', top: 420 },
      { y: .757, k: 'Choose', t: 'Find the right product easily', top: 300 },
    ];
    let i = 0, timer = null;
    const go = n => {
      i = n % steps.length; const s = steps[i];
      img.style.transform = `translateY(${-s.y * img.offsetHeight}px)`;
      const sp = $('span', call); sp.style.opacity = 0;
      setTimeout(() => { $('small', call).textContent = s.k; $('b', call).textContent = s.t; sp.style.opacity = 1; }, 300);
      call.style.top = s.top + 'px';
      dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    };
    const start = () => { clearInterval(timer); go(i); if (!reduce) timer = setInterval(() => go(i + 1), 2800); };
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : clearInterval(timer)), { threshold: .3 }).observe(o);
  });

  /* reflection: orb morphs into a card */
  const R = [
    { k: '01 · Modularity', t: 'Small parts. Shared rules. Room to grow.', b: 'Design how response cards share context and combine. A system, not single screens.', s: ['Response', 'Action', 'Follow-up', 'Shared context'] },
    { k: '02 · In-between states', t: 'The in-between states matter, too.', b: 'Waiting and failure are part of the answer. Tell people what is happening, keep their question for retry.', s: ['Waiting', 'Failed', 'Retry', 'Nothing lost'] },
    { k: '03 · User control', t: 'Keep the choice human.', b: 'AI suggests. The system explains its state. The person decides whether to act.', s: ['Suggest', 'Explain', 'Decide', 'Person in control'] },
    { k: '04 · Evidence', t: 'Shipping is only the beginning.', b: 'Shipping does not prove it works. Next: test understanding and continued use.', s: ['Ship', 'Understand', 'Return', 'Real-world signal'] },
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
    $('.cv-rk', card).textContent = d.k; $('h3', card).textContent = d.t; $('.cv-rbody', card).textContent = d.b;
    $('.cv-rsteps', card).innerHTML = d.s.map(x => `<li>${x}</li>`).join('');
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
