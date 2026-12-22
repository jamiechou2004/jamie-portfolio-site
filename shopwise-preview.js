/* Shopwise preview (Story v2): accordion, 4.1 steps, AI recordings, watches, live prototype. */
(() => {
  const page = document.querySelector('main');
  if (!page) return;
  document.documentElement.classList.add('js-sw'); // live reveals (4.5) start closed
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
    /* Taps inside the prototype must never move the portfolio page.
       The app calls scrollIntoView / focus, which also scroll every parent window. */
    let lockY = null, lockUntil = 0;
    const lock = () => { lockY = scrollY; lockUntil = performance.now() + 900; };
    const unlock = () => { lockUntil = 0; };
    addEventListener('scroll', () => {
      if (lockY !== null && performance.now() < lockUntil && Math.abs(scrollY - lockY) > 1) scrollTo(0, lockY);
    }, { passive: true });
    ['wheel', 'touchmove', 'keydown'].forEach(t => addEventListener(t, unlock, { passive: true }));
    const contain = () => {
      try {
        const W = frame.contentWindow, D = W.document, EP = W.Element.prototype;
        if (!EP.__swContained) {
          EP.__swContained = true;
          EP.scrollIntoView = function (o) {
            const end = o && typeof o === 'object' && o.block === 'end';
            const behavior = (o && typeof o === 'object' && o.behavior) || 'auto';
            const r = this.getBoundingClientRect();
            for (let p = this.parentElement; p && p !== D.body && p !== D.documentElement; p = p.parentElement) {
              const oy = W.getComputedStyle(p).overflowY;
              if (/(auto|scroll)/.test(oy) && p.scrollHeight > p.clientHeight) {
                const pr = p.getBoundingClientRect();
                const y = p.scrollTop + (end ? r.bottom - pr.bottom : r.top - pr.top);
                p.scrollTo({ top: Math.max(0, Math.min(y, p.scrollHeight - p.clientHeight)), behavior });
                return;
              }
            }
            /* Nothing to scroll: the content already fits. Never scroll the app's own window here:
               iOS Safari accepts a negative offset in an iframe and pushes the whole screen down. */
          };
          const f = W.HTMLElement.prototype.focus;
          W.HTMLElement.prototype.focus = function (o) { return f.call(this, Object.assign({}, o, { preventScroll: true })); };
        }
        /* The app fills its window exactly, so the window itself must always sit at 0
           (iOS also shifts it when the keyboard opens for the chat field). */
        const home = () => { if (W.scrollY && D.documentElement.scrollHeight <= W.innerHeight + 1) W.scrollTo(0, 0); };
        W.addEventListener('scroll', home, { passive: true });
        D.addEventListener('focusout', () => setTimeout(home, 60), true);
        D.addEventListener('pointerdown', lock, true);
        D.addEventListener('keydown', lock, true);
        D.addEventListener('touchmove', unlock, { passive: true, capture: true });
      } catch (e) {}
    };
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
        frame.addEventListener('load', () => { sync(); try { frame.contentWindow.addEventListener('hashchange', sync); } catch (e) {} contain(); });
      }
      frame.src = `${APP}?flow=${name}&t=${Date.now()}#${f.hash}`;
      openFull.href = `${APP}#${f.hash}`;
      fit();
    };
    btns.forEach(b => b.addEventListener('click', () => {
      lock();
      flow = b.dataset.flow;
      btns.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      start(flow);
    }));
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); if (!frame) start(flow); } }, { rootMargin: '400px 0px' });
    io.observe(tryEl);
  }
})();

/* Research flip card: click / Enter / Space turns it over */
(() => {
  const card = document.querySelector('[data-flip]');
  if (!card) return;
  const dots = [...document.querySelectorAll('.sw2-flip-dots i')];
  const faces = [...card.querySelectorAll('.sw2-face')];
  const set = flipped => {
    card.classList.toggle('is-flipped', flipped);
    dots.forEach((d, i) => d.classList.toggle('is-on', i === (flipped ? 1 : 0)));
    faces.forEach((f, i) => f.setAttribute('aria-hidden', String(i !== (flipped ? 1 : 0))));
    card.setAttribute('aria-label', flipped ? 'Who I talked to. Showing the interior designer. Flip to see IKEA store staff.' : 'Who I talked to. Showing IKEA store staff. Flip to see the interior designer.');
    card.dataset.cursorLabel = flipped ? 'Flip back' : 'Flip it';
    window.siteCursorRefresh?.();
  };
  set(false);
  card.addEventListener('click', () => set(!card.classList.contains('is-flipped')));
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); } });
})();

/* Reflection: orb morphs into a tinted card (same template as /chance) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!$('.cv-modal')) return;
  /* reflection: orb morphs into a card */
  const G = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
  const ART = [
    `<svg viewBox="0 0 320 360" preserveAspectRatio="xMaxYMid slice">${G('ga', '#f7dcc4', '#e3895a')}<g fill="url(#ga)"><rect x="70" y="10" width="150" height="150" rx="40" transform="skewX(-18)"/><rect x="250" y="10" width="150" height="150" rx="40" transform="skewX(-18)"/><rect x="130" y="190" width="150" height="150" rx="40" transform="skewX(18)"/><rect x="300" y="190" width="150" height="150" rx="40" transform="skewX(18)"/></g></svg>`,
    `<svg viewBox="0 0 320 360" preserveAspectRatio="xMaxYMid slice">${G('gb', '#fbfbfa', '#a6a5a1')}<g fill="url(#gb)"><circle cx="150" cy="110" r="72"/><path d="M78 196a72 72 0 0 0 144 0z"/><path d="M78 342a72 72 0 0 1 144 0z"/><circle cx="320" cy="40" r="66"/><circle cx="320" cy="200" r="66"/><circle cx="320" cy="350" r="66"/></g></svg>`,
    `<svg viewBox="0 0 320 360" preserveAspectRatio="xMaxYMid slice"><defs><radialGradient id="gc" cx=".62" cy=".5" r=".6"><stop offset="0" stop-color="#9a7fd1"/><stop offset=".55" stop-color="#cdbde8"/><stop offset="1" stop-color="#ece6f2" stop-opacity="0"/></radialGradient><linearGradient id="gc2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9a3e0"/></linearGradient></defs><ellipse cx="230" cy="180" rx="190" ry="120" fill="url(#gc)"/><circle cx="230" cy="180" r="74" fill="url(#gc2)"/><circle cx="230" cy="180" r="36" fill="#a98ad8"/></svg>`,
    `<svg viewBox="0 0 320 360" preserveAspectRatio="xMaxYMid slice">${G('gd', '#e9f1e4', '#3f7a5c')}<g fill="url(#gd)"><rect x="200" y="-30" width="220" height="150" rx="28"/><rect x="140" y="110" width="280" height="130" rx="28" opacity=".85"/><rect x="80" y="230" width="340" height="160" rx="28" opacity=".7"/></g></svg>`,
  ];
  const R = [
    { k: 'Boundaries', t: 'Decide where AI stops.', b: 'Most of the work was choosing what the assistant must not do: guess sizes, hide doubt, or spend money.', a: 0, c: 1 },
    { k: 'Trust', t: 'Uncertainty can build trust.', b: 'Marking an estimate and making it editable felt more trustworthy than a confident wrong answer.', a: 1, c: 2 },
    { k: 'Next', t: 'Build it for real.', b: 'A coded React prototype for all five flows, and replace beyond the lamp.', a: 3, c: 4 },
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
    const i = +orb.dataset.r; card.dataset.t = d.c;
    $('.cv-rtag span', card).textContent = d.k; $('h3', card).textContent = d.t; $('.cv-rbody', card).textContent = d.b;
    $('.cv-rnum', card).textContent = `0${i + 1} / 03`; $('.cv-rart', card).innerHTML = ART[d.a];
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

})();

/* 4.2 IA map: pick a place (black), its screens drop out of the terracotta dot; the phone shows the screen */
(() => {
  const ia = document.querySelector('[data-ia]');
  if (!ia) return;
  const cols = [...ia.querySelectorAll('.ia-col')];
  const row = ia.querySelector('.ia-row'), runner = ia.querySelector('.ia-runner') || document.createElement('i');
  const img = ia.querySelector('.ia-phone img');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = -1, timer = 0, auto = !reduce, swapT = 0;
  const show = src => {
    if (img.getAttribute('src') === src) return;
    clearTimeout(swapT); img.classList.add('is-fading');
    swapT = setTimeout(() => { img.src = src; img.onload = () => img.classList.remove('is-fading'); }, reduce ? 0 : 180);
  };
  const placeStem = i => {
    const c = cols[i], n = c.querySelector('.ia-node'), ks = c.querySelector('.ia-kids');
    const nr = n.getBoundingClientRect(), kr = ks.getBoundingClientRect();
    const z = (document.body.currentCSSZoom || 1);
    ks.style.setProperty('--x', `${(nr.left + nr.width / 2 - kr.left) / z}px`);
  };
  const kidsOf = c => [...c.querySelectorAll('.ia-kid')];
  const briefs = new Map(cols.map(c => [c, c.querySelector('.ia-brief')]));
  const mob = matchMedia('(max-width: 900px)');
  const tip = (c, k) => {
    const r = k.parentElement;
    if (!mob.matches) return [k.offsetLeft + k.offsetWidth / 2, 14, 0, -1];
    const right = c.matches('[data-k="plan"],[data-k="orders"]');
    return [right ? r.clientWidth : 0, k.offsetTop + k.offsetHeight / 2, right ? 1 : -1, 0];
  };
  const hop = (c, k, jump) => {
    const sp = c.querySelector('.ia-sprite'); if (!sp) return;
    const [x, y, ax, ay] = tip(c, k);
    const fx = parseFloat(sp.dataset.x ?? x), fy = parseFloat(sp.dataset.y ?? y);
    sp.dataset.x = x; sp.dataset.y = y;
    const end = `translate(${x}px,${y}px)`;
    if (reduce || !jump || Math.hypot(fx - x, fy - y) < 1) { sp.style.transform = end; return; }
    const d = Math.hypot(x - fx, y - fy), h = Math.min(26, 10 + d / 8);
    const P = (t, s) => `translate(${fx + (x - fx) * t + ax * h * s}px,${fy + (y - fy) * t + ay * h * s}px)`;
    sp.animate([
      { transform: P(0, 0) + ' scale(1.15,.85)' },
      { transform: P(.2, .7) + ' scale(.9,1.12)', offset: .2 },
      { transform: P(.5, 1) + ' scale(1)', offset: .5 },
      { transform: P(1, 0) + ' scale(1.25,.8)', offset: .82 },
      { transform: end }
    ], { duration: 560, easing: 'cubic-bezier(.3,.7,.4,1)' });
    sp.style.transform = end;
  };
  const pickKid = (c, k, jump = true) => {
    kidsOf(c).forEach(x => x.classList.toggle('is-on', x === k));
    show(k.dataset.img); hop(c, k, jump);
    const b = briefs.get(c);
    if (b && b.textContent !== k.dataset.brief) { b.classList.add('is-fading'); setTimeout(() => { b.textContent = k.dataset.brief || ''; b.classList.remove('is-fading'); }, reduce ? 0 : 150); }
  };
  const activate = i => {
    cur = i;
    cols.forEach((c, j) => { c.classList.toggle('is-on', j === i); c.querySelector('.ia-node').setAttribute('aria-expanded', String(j === i)); });
    placeStem(i);
    // runner travels along the line (line spans the 1st to last column centre)
    runner.style.left = `${i / (cols.length - 1) * 100}%`;
    const c = cols[i];
    kid = 0;
    requestAnimationFrame(() => pickKid(c, kidsOf(c)[0], false));
  };
  let kid = 0;
  const step = () => {
    const ks = kidsOf(cols[cur]);
    if (kid < ks.length - 1) { kid++; pickKid(cols[cur], ks[kid]); }
    else activate((cur + 1) % cols.length);
  };
  const stop = () => { auto = false; clearInterval(timer); };
  cols.forEach((c, i) => {
    c.querySelector('.ia-node').addEventListener('click', () => { stop(); activate(i); });
    kidsOf(c).forEach(k => {
      k.addEventListener('click', () => { stop(); pickKid(c, k); });
      k.addEventListener('mouseenter', () => { if (cur === i && !k.classList.contains('is-on')) { stop(); pickKid(c, k); } });
    });
  });
  activate(0);
  const refit = () => { placeStem(cur); const c = cols[cur]; const k = c && c.querySelector('.ia-kid.is-on'); if (k) hop(c, k, false); };
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-language-switch]')) setTimeout(refit, 140); });
  addEventListener('resize', () => { placeStem(cur); const c = cols[cur]; const k = c && c.querySelector('.ia-kid.is-on'); if (k) hop(c, k, false); });
  new IntersectionObserver(([e]) => {
    clearInterval(timer);
    if (e.isIntersecting && auto) timer = setInterval(step, 2200);
  }, { threshold: .5 }).observe(ia);
})();

/* Outcome: flip cards (front = need, back = how + evidence) */
(function(){
  document.querySelectorAll('[data-oc-flip]').forEach(function(card){
    var front=card.querySelector('.oc-face-front'), back=card.querySelector('.oc-face-back');
    function toggle(){
      var f=card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', f?'true':'false');
      back.setAttribute('aria-hidden', f?'false':'true');
      front.setAttribute('aria-hidden', f?'true':'false');
      card.dataset.cursorLabel = f ? 'Flip back' : 'Flip it';
      window.siteCursorRefresh && window.siteCursorRefresh();
    }
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); toggle(); } });
  });
})();

/* IA: arch spans from the first to the last sub-page */
(function(){
  var rows=[].slice.call(document.querySelectorAll('.ia-kid-row')); if(!rows.length) return;
  function fit(){ rows.forEach(function(r){ var k=r.querySelectorAll('.ia-kid'); if(!k.length) return;
    var a=k[0], b=k[k.length-1];
    r.style.setProperty('--l', (a.offsetLeft+a.offsetWidth/2-1)+'px');
    r.style.setProperty('--r', (r.clientWidth-(b.offsetLeft+b.offsetWidth/2)-1)+'px');
    r.style.setProperty('--b', (r.clientHeight-(b.offsetTop+b.offsetHeight/2)-1)+'px'); }); }
  fit(); addEventListener('resize',fit); addEventListener('load',fit);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fit);
  document.addEventListener('click',function(){ setTimeout(fit,20); setTimeout(fit,120); });
})();

/* 4.3 fixes: segmented capsule switches one panel */
document.querySelectorAll('.tf-seg').forEach(seg => {
  const tabs = [...seg.querySelectorAll('[role="tab"]')];
  const thumb = seg.querySelector('.tf-seg-thumb');
  const zoom = () => (document.documentElement.currentCSSZoom || 1);
  const place = t => {
    const z = zoom(), sr = seg.getBoundingClientRect(), r = t.getBoundingClientRect();
    thumb.style.setProperty('--tx', (r.left - sr.left) / z - seg.clientLeft + 'px');
    thumb.style.setProperty('--tw', r.width / z + 'px');
  };
  const pick = (i, focus) => {
    tabs.forEach((t, j) => {
      const on = j === i;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      const p = document.getElementById(t.getAttribute('aria-controls'));
      p.hidden = !on; p.classList.toggle('is-on', on);
    });
    place(tabs[i]); if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(i));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault(); pick((i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length, true);
      }
    });
  });
  const refit = () => place(tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0]);
  addEventListener('resize', refit);
  document.addEventListener('click', e => { if (e.target.closest('[data-language-toggle]')) setTimeout(refit, 120); });
  if (document.fonts) document.fonts.ready.then(refit);
  refit();
});
