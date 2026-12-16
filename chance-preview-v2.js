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

  /* before / after */
  $$('[data-ba]').forEach(ba => {
    const set = v => {
      ba.dataset.state = v;
      $$('.cv-seg button', ba).forEach(b => b.setAttribute('aria-selected', String(b.dataset.v === v)));
    };
    set('before');
    $$('.cv-seg button', ba).forEach(b => b.addEventListener('click', () => set(b.dataset.v)));
    $('.cv-ba-stage', ba).addEventListener('click', () => set(ba.dataset.state === 'after' ? 'before' : 'after'));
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

  /* dock: centered label + segmented line */
  const parts = $$('[data-part]'), segs = $('.cv-dock-segs'), label = $('.cv-dock-label');
  parts.forEach((p, k) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', p.dataset.part);
    b.addEventListener('click', () => jump(p));
    segs.appendChild(b);
  });
  const segBtns = $$('button', segs);
  const subs = $$('[data-sub]');
  const update = () => {
    const y = innerHeight * .4; let cur = 0;
    parts.forEach((p, k) => { if (p.getBoundingClientRect().top < y) cur = k; });
    let text = parts[cur].dataset.part;
    if (parts[cur].id === 'design') {
      subs.forEach(s => { if (s.getBoundingClientRect().top < y) text = 'Design · ' + s.dataset.sub; });
    }
    if (label.textContent !== text) label.textContent = text;
    segBtns.forEach((b, k) => { b.classList.toggle('is-on', k === cur); b.classList.toggle('is-done', k < cur); });
  };
  addEventListener('scroll', update, { passive: true }); update();

  /* return button: glance, then go back */
  const ret = $('.cv-return'); let back = null;
  const jump = el => {
    back = scrollY; ret.hidden = false;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };
  ret.addEventListener('click', () => {
    if (back == null) return;
    scrollTo({ top: back, behavior: reduce ? 'auto' : 'smooth' }); back = null; ret.hidden = true;
  });

  /* section wheel: 3D drum of 3.1–3.4 */
  const zone = $('.cv-wheel-zone'), drum = $('.cv-drum');
  let sel = 1;
  subs.forEach((s, k) => {
    const b = document.createElement('button');
    b.innerHTML = `<small>${s.dataset.sub}</small><span>${s.dataset.subname}</span>`;
    b.addEventListener('click', () => { if (k === sel) { zone.classList.remove('is-open'); jump(s); } else { sel = k; layout(); } });
    drum.appendChild(b);
  });
  const dbtns = $$('button', drum);
  const layout = () => dbtns.forEach((b, k) => {
    const d = k - sel, ad = Math.abs(d);
    const s = [1, .76, .58, .45][Math.min(ad, 3)];
    b.style.transform = `translate(${ad * 26}px, ${-50 + d * 66 - (ad > 1 ? Math.sign(d) * 14 : 0)}px) scale(${s})`;
    b.style.opacity = [1, .6, .28, 0][Math.min(ad, 3)];
    b.style.zIndex = 10 - ad;
    b.tabIndex = ad > 2 ? -1 : 0;
  });
  layout();
  let wheelLock = 0;
  $('.cv-wheel').addEventListener('wheel', e => {
    e.preventDefault(); const now = Date.now(); if (now - wheelLock < 220) return; wheelLock = now;
    sel = Math.max(0, Math.min(dbtns.length - 1, sel + Math.sign(e.deltaY))); layout();
  }, { passive: false });
  $('.cv-wheel-dot').addEventListener('click', () => zone.classList.toggle('is-open'));
  document.addEventListener('click', e => { if (!zone.contains(e.target)) zone.classList.remove('is-open'); });
})();
