/* Shopwise preview (Story v2): accordion, 4.1 steps, AI recordings, watches, live prototype. */
(() => {
  const page = document.querySelector('main');
  if (!page) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* accordion: one open at a time, whole card clickable */
  $$('[data-accordion]').forEach(acc => {
    const items = $$('.cv-acc', acc);
    items.forEach(b => b.addEventListener('click', () => {
      const open = !b.classList.contains('is-open');
      items.forEach(x => { x.classList.remove('is-open'); x.setAttribute('aria-expanded', 'false'); });
      if (open) { b.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
    }));
  });

  /* 4.1: numbered steps pick the screen; plays through on its own until someone picks */
  $$('[data-how]').forEach(how => {
    const imgs = $$('.cv-screen img', how), steps = $$('.cv-step', how);
    let i = 0, timer = 0, auto = !reduce;
    const show = n => {
      i = n;
      imgs.forEach((im, k) => im.classList.toggle('is-on', k === n));
      steps.forEach((s, k) => { s.classList.toggle('is-on', k === n); s.setAttribute('aria-pressed', String(k === n)); });
    };
    steps.forEach((s, k) => s.addEventListener('click', () => { auto = false; clearInterval(timer); show(k); }));
    new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting && auto) timer = setInterval(() => show((i + 1) % imgs.length), 3200);
    }, { threshold: .4 }).observe(how);
    show(0);
  });

  /* AI screen recordings play only while on screen */
  const recs = $$('video.sw-rec');
  if (recs.length && !reduce) {
    const vio = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.preload = 'auto'; e.target.play().catch(() => {}); } else e.target.pause();
    }), { threshold: 0.35 });
    recs.forEach(v => vio.observe(v));
  }

  // Apple Watch: three live screens from the same delivery
  page.querySelectorAll('.sw-watch').forEach(w => {
    const views = [...w.querySelectorAll('.sw-w-view')];
    let resetT = 0;
    const go = name => {
      views.forEach(v => v.classList.toggle('is-on', v.dataset.view === name));
      clearTimeout(resetT);
      if (name !== 'ask') resetT = setTimeout(() => go('ask'), name === 'call' || name === 'rate' ? 6000 : 2600);
    };
    w.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
    const stars = [...w.querySelectorAll('[data-star]')];
    stars.forEach(b => b.addEventListener('click', () => {
      const n = +b.dataset.star;
      stars.forEach(s => s.classList.toggle('is-lit', +s.dataset.star <= n));
      clearTimeout(resetT);
      resetT = setTimeout(() => { go('thanks'); stars.forEach(s => s.classList.remove('is-lit')); }, 500);
    }));
    stars.forEach(b => b.addEventListener('mouseenter', () => stars.forEach(s => s.classList.toggle('is-lit', +s.dataset.star <= +b.dataset.star))));
    const bar = w.querySelector('[data-progress]'), eta = w.querySelector('[data-eta]'), clock = w.querySelector('[data-clock]');
    if (bar && eta) {
      let m = 25, tick = 0;
      const step = () => {
        m = m <= 1 ? 25 : m - 1;
        eta.textContent = m;
        bar.style.setProperty('--p', `${Math.round(30 + (25 - m) / 24 * 66)}%`);
        const t = 40 + (25 - m); if (clock) clock.textContent = t < 60 ? `9:${t}` : `10:${String(t - 60).padStart(2, '0')}`;
      };
      bar.style.setProperty('--p', '30%');
      const vis = new IntersectionObserver(es => es.forEach(e => {
        clearInterval(tick);
        if (e.isIntersecting && !matchMedia('(prefers-reduced-motion: reduce)').matches) tick = setInterval(step, 1200);
      }));
      vis.observe(w);
    }
  });

  /* 4.4 Try it: the real coded app, seeded per start point (same-origin localStorage) */
  const KEY = 'shopwise-prototype-v1';
  const ANSWERS = { goal: 'home', floorPlan: false, rooms: [{ name: 'Bedrooms', count: 1 }, { name: 'Living rooms', count: 1 }, { name: 'Bathrooms', count: 1 }], size: '800–1,199', planRooms: 'living-bedroom', planRoomsCustom: '', furniture: 'fresh', keeping: [], livingWith: ['Just me'], everyDay: ['Work from home', 'Hosting', 'Storage'], style: 'warm', budget: 3000, location: 'New York, NY', timing: 'two-weeks', timingNote: '' };
  const PROFILE = { signUpMethod: 'apple', name: 'Alex', homeType: 'apartment', onboardedAt: '2026-10-18T10:00:00.000Z' };
  const plan = lampId => ({ status: 'ready', lampId, stepsDone: 10, answers: ANSWERS, updatedAt: '2026-10-18T10:00:00.000Z' });
  const ORDER = { id: 'SW-10482', lines: [
    { id: 'linen-sofa', name: 'Linen sofa', price: 700, image: './img/sofa.png' },
    { id: 'coffee-table', name: 'Coffee table', price: 150, image: './img/table.png' },
    { id: 'mini-globe', name: 'Mini globe lamp', price: 80, image: './img/lamp-mini-room.png' },
    { id: 'queen-bed', name: 'Queen bed', price: 900, image: './img/bed.png' },
    { id: 'wardrobe', name: 'Wardrobe', price: 300, image: './img/wardrobe.png' },
    { id: 'desk', name: 'Desk', price: 200, image: './img/desk.png' },
    { id: 'desk-chair', name: 'Desk chair', price: 150, image: './img/chair.png' }
  ], total: 2807, slot: 'thu', status: 'buying' };
  const FLOWS = {
    onboarding: { seed: {}, hash: '/' },
    design: { seed: { profile: PROFILE }, hash: '/setup/1' },
    change: { seed: { profile: PROFILE, plan: plan('shade-floor') }, hash: '/plan' },
    checkout: { seed: { profile: PROFILE, plan: plan('mini-globe') }, hash: '/checkout' },
    delivery: { seed: { profile: PROFILE, plan: plan('mini-globe'), order: ORDER }, hash: '/notify' },
    ai: { seed: { profile: PROFILE, plan: plan('shade-floor') }, hash: '/ai/plan' }
  };
  const APP = '/shopwise-app/';
  const tryEl = $('[data-try]');
  if (tryEl) {
    const phone = $('.sw-iphone-screen', tryEl);
    const openFull = $('#sw2-open-full');
    const btns = $$('[data-flow]', tryEl);
    let frame = null, flow = 'design';
    const fit = () => { if (frame) frame.style.transform = `scale(${phone.clientWidth / 402})`; };
    addEventListener('resize', fit);
    const LIGHT = [/^\/$/, /^\/style\//, /^\/setup\/generating/, /^\/plan$/, /^\/plan\/lamp(\/replace|\/try\/.*)?$/, /^\/notify$/, /^\/check-in$/];
    const start = name => {
      const f = FLOWS[name];
      try { localStorage.setItem(KEY, JSON.stringify(f.seed)); } catch (e) {}
      if (!frame) {
        frame = document.createElement('iframe');
        frame.title = 'Shopwise customer app, live prototype';
        phone.prepend(frame);
        const sync = () => {
          try {
            const path = frame.contentWindow.location.hash.replace(/^#/, '') || '/';
            phone.classList.toggle('is-light', LIGHT.some(r => r.test(path)));
            phone.classList.toggle('no-status', path === '/notify');
          } catch (e) {}
        };
        frame.addEventListener('load', () => { sync(); try { frame.contentWindow.addEventListener('hashchange', sync); } catch (e) {} });
      }
      frame.src = `${APP}?flow=${name}&t=${Date.now()}#${f.hash}`;
      openFull.href = `${APP}#${f.hash}`;
      fit();
    };
    btns.forEach(b => b.addEventListener('click', () => {
      flow = b.dataset.flow;
      btns.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      start(flow);
    }));
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); if (!frame) start(flow); } }, { rootMargin: '400px 0px' });
    io.observe(tryEl);
  }
})();
