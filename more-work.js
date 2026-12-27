/* "More work" at the end of a case page (Dec 2026, v2).
   Sits in the page footer next to "Back to top". Left: the other projects gathered as a small
   stack of white cards. Hover (or tap) spreads them out, with a small caption under the one you
   point at. Click a card and it grows into a large preview with a "View case study" button.
   The guide peeks over the stack and recommends one.
   Mount: <section class="mw" data-more-work="chance"></section> */
(() => {
  'use strict';
  const P = {
    chance: { name: 'Chance AI', href: '/chance', logo: '/assets/logos/chance.png', img: '/assets/chance/cover/poster.png?v=3', video: '/assets/chance/cover/chance-cover.mp4?v=3',
      meta: ['Consumer AI', 'Interaction design'], metaZh: ['消费级 AI', '交互设计'],
      title: 'Making AI answers easier to understand, act on, and continue.', titleZh: '让 AI 的回答更好懂、能行动、能接着用。',
      say: 'AI answers that tell you what to do next.', sayZh: '让 AI 回答直接告诉你下一步做什么。' },
    worldcup: { name: 'World Cup photos', short: 'World Cup', href: '/worldcup', logo: '/assets/logos/chance.png', img: '/assets/nav/worldcup.webp?v=2',
      meta: ['Prompt design', 'Consumer AI'], metaZh: ['Prompt 设计', '消费级 AI'],
      title: 'How do you make an AI photo still look like you?', titleZh: '怎么让 AI 照片还像你自己？',
      say: 'An AI photo that still looks like you.', sayZh: '还像你自己的 AI 照片。' },
    shopwise: { name: 'Shopwise', href: '/shopwise', logo: '/assets/shopwise/logo.webp', img: '/assets/shopwise/how-it-works-poster.webp?v=2', video: '/assets/shopwise/how-it-works.mp4?v=2',
      meta: ['Consumer app', 'AI-assisted shopping'], metaZh: ['消费级 App', 'AI 辅助购物'],
      title: 'Helping people furnish a whole home within budget, from room plan to delivery.', titleZh: '帮人在预算内布置整个家，从房间规划到送货上门。',
      say: 'AI that helps you furnish a home on budget.', sayZh: '用 AI 在预算内布置整个家。' },
    axel: { name: 'Axel', href: '/axel', logo: '/assets/logos/axel-mark.png', img: '/assets/axel/cover/poster.jpg?v=3', video: '/assets/axel/cover/axel-cover.mp4?v=3',
      meta: ['B2B SaaS', 'Systems design'], metaZh: ['B2B SaaS', '系统设计'],
      title: 'Bringing restaurant orders, priorities, and daily decisions into one workspace.', titleZh: '把餐厅的订单、优先级和日常决策放进一个工作台。',
      say: 'A busy restaurant, run from one screen.', sayZh: '一块屏幕管好一家忙碌的餐厅。' },
    tiktok: { name: 'TikTok Local Dining', short: 'TikTok', href: '/tiktok', logo: '/assets/tiktok-test/web/tt-icon.png', img: '/assets/tiktok-test/cover/poster.jpg?v=2', video: '/assets/tiktok-test/cover/tiktok-cover.mp4?v=2',
      meta: ['Design challenge', 'Research to validation'], metaZh: ['设计挑战', '从研究到验证'],
      title: 'A place page that keeps the restaurant decision inside TikTok.', titleZh: '一个让人在 TikTok 里就决定去哪吃的地点页。',
      say: 'From a food video to “let’s go there”.', sayZh: '从一条美食视频到「就去这家」。' },
    honda: { name: 'HondaConnect', href: '/honda', logo: '/assets/logos/honda.png', img: '/assets/honda/cover/poster.jpg?v=2', video: '/assets/honda/cover/honda-cover.mp4?v=2', fit: 'contain',
      meta: ['Automotive HMI', 'Team project'], metaZh: ['车载 HMI', '团队项目'],
      title: 'A motorcycle HMI and companion app concept for riders.', titleZh: '为骑手设计的摩托车 HMI 和配套 App 概念。',
      say: 'Still building this one. Coming soon.', sayZh: '这个还在做，很快就来。' },
    deloitte: { name: 'Deloitte x SCADpro', short: 'Deloitte', href: '/deloitte', logo: '/assets/logos/deloitte.png', img: '/assets/deloitte/2026-09-11/instagram.png', wip: true,
      meta: ['Campaign strategy', 'Public health'], metaZh: ['传播策略', '公共健康'],
      title: 'V-safe campaign strategy and public health communication.', titleZh: 'V-safe 推广策略与公共健康传播。',
      say: 'Still building this one. Coming soon.', sayZh: '这个还在做，很快就来。' },
  };
  const SPARK = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.4L20.5 10.6l-6.3 2.2L12 19.2l-2.2-6.4L3.5 10.6l6.3-2.2z"/></svg>';
  const PIN = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
  const ART = {
    chance: `<span class="g g1"><b>Your skin today</b><i class="bar" style="--w:78%"></i><i class="bar" style="--w:54%"></i><span class="chip">${SPARK}Next step</span></span><span class="orb"></span>`,
    worldcup: `<img class="wc1" src="/assets/worldcup/fan-0618.webp" alt=""><img class="wc2" src="/assets/worldcup/fan-real-0618.webp" alt="">`,
    shopwise: `<span class="g g1"><small>Living room</small><b>$2,180 <em>of $3,000</em></b><i class="track"><i style="--w:72%"></i></i></span><span class="g g2"><i class="sw"></i><i class="sw"></i><i class="sw"></i></span>`,
    axel: `<span class="g g1"><span class="row"><i class="dot o"></i><b>1 delivery at risk</b></span><span class="row dim"><i class="dot k"></i><i class="bar" style="--w:70%"></i></span><span class="row dim"><i class="dot k"></i><i class="bar" style="--w:52%"></i></span></span><span class="chip">${SPARK}Ask for help</span>`,
    tiktok: `<span class="g g1"><span class="row"><span class="pin">${PIN}</span><b>Good Harvest</b></span><i class="bar" style="--w:62%"></i><span class="cta">Guide me there</span></span>`,
    honda: `<span class="dial"><b>45</b><small>mph</small></span><span class="g g1"><small>Ride invite</small><b>Erin J. +2</b></span>`,
    deloitte: `<span class="g g1"><small>v-safe</small><b>Sign up in<br>3 minutes</b><i class="bar" style="--w:70%"></i></span><span class="leaf"></span>`,
  };
  const PLUS = '<span class="mw-plus"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></span>';
  const ORDER = ['chance', 'worldcup', 'shopwise', 'axel', 'tiktok'];
  const NEXT = { chance: 'worldcup', worldcup: 'shopwise', shopwise: 'axel', axel: 'tiktok', tiktok: 'chance', honda: 'chance', deloitte: 'chance' };
  const TILT = [-4, 3.5, -2, 5, -3.5];
  const T = {
    eyebrow: ['More work.', '更多作品。'], top: ['Back to top', '回到顶部'], wip: ['Still building', '还在做'],
    lead: ['I’d open this next', '我推荐接着看这个'], open: ['View case study', '查看案例'], close: ['Close', '关闭'],
  };
  const zh = () => document.documentElement.dataset.language === 'zh' || /^zh/.test(document.documentElement.lang);
  const t = k => T[k][zh() ? 1 : 0];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9M8.75 4.25 12.5 8l-3.75 3.75" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const UP = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 12.5v-9M4.25 7.25 8 3.5l3.75 3.75" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const GUIDE = `<svg viewBox="0 0 82 66" aria-hidden="true"><g transform="translate(-36.2 -20.6) scale(.965)"><image href="assets/guide/toy/stand.webp" x="0" y="0" width="160" height="160"/>
    <g class="mw-eyes"><rect x="59" y="50.5" width="13" height="20" rx="6.5" fill="#fff"/><rect x="88" y="50.5" width="13" height="20" rx="6.5" fill="#fff"/></g>
    <path d="M73.5 75c2 3.4 11 3.4 13 0" stroke="#fff" stroke-width="3.2" stroke-linecap="round" fill="none"/></g></svg>`;
  const metaOf = p => (p.wip ? [`<em>${t('wip')}</em>`] : []).concat((zh() ? p.metaZh : p.meta).map(esc)).map(m => `<span>${m}</span>`).join('');

  function mount(root) {
    const here = root.dataset.moreWork, recId = root.dataset.recommend || NEXT[here] || 'chance';
    const ids = [recId, ...ORDER.filter(id => id !== here && id !== recId)];
    root.setAttribute('translate', 'no');
    root.innerHTML = `<div class="mw-in">
      <div class="mw-left">
        <h2 class="mw-title">${t('eyebrow')}</h2>
        <div class="mw-deck" style="--n:${ids.length}">
          <div class="mw-guide" aria-hidden="true"><div class="mw-body">${GUIDE}</div><div class="mw-say"><small>${t('lead')}</small><span>${esc(zh() ? P[recId].sayZh : P[recId].say)}</span></div></div>
          ${ids.map((id, i) => { const p = P[id]; return `<button type="button" class="mw-card${p.wip ? ' is-wip' : ''}" data-id="${id}"${p.wip ? ` aria-disabled="true" data-cursor-label="${t('wip')}"` : ''} style="--i:${i};--col:${i % 2};--row:${Math.floor(i / 2)};--r:${TILT[i % TILT.length]}deg;z-index:${ids.length - i + 1}" aria-label="${esc(p.name)}">
            <span class="mw-name"><img src="${p.logo}" alt="" width="22" height="22">${esc(p.short || p.name)}</span>
            <span class="mw-img mw-art art-${id}" aria-hidden="true"><span class="mw-art-in">${ART[id]}</span>${p.wip ? `<span class="mw-wip">${t('wip')}</span>` : ''}${p.wip ? '' : PLUS}</span>
          </button>`; }).join('')}
          <div class="mw-hands" aria-hidden="true"><i></i><i></i></div>
        </div>
      </div>
      <a class="mw-top" href="#"><span class="mw-top-icon">${UP}</span><span>${t('top')}</span></a>
    </div>`;
    wire(root, recId);
  }

  function wire(root, recId) {
    const deck = root.querySelector('.mw-deck'), cards = [...deck.querySelectorAll('.mw-card')];
    const guide = deck.querySelector('.mw-guide'), hands = deck.querySelector('.mw-hands');
    const say = deck.querySelector('.mw-say'), lead = say.querySelector('small'), line = say.querySelector('span');
    const touch = matchMedia('(hover: none)').matches, narrow = matchMedia('(max-width: 700px)');
    let on = null, t1 = 0, t2 = 0;
    const hot = c => cards.forEach(x => x.classList.toggle('is-hot', x === c));
    // where card c sits once the stack is spread out
    const spot = c => {
      const i = +c.style.getPropertyValue('--i'), w = c.offsetWidth, g = parseFloat(getComputedStyle(root).getPropertyValue('--gap')) || 16;
      if (narrow.matches) return [(i % 2) * (w + g), Math.floor(i / 2) * (c.offsetHeight + g), i % 2 === 1];
      return [i * (w + g), -8, i >= cards.length - 2];
    };
    const place = c => {
      const [x, y, flip] = spot(c), z = +c.style.zIndex;
      guide.style.transform = hands.style.transform = `translate(${x}px, ${y}px)`;
      guide.style.zIndex = z - 1; hands.style.zIndex = z + 1;
      say.classList.toggle('is-flip', flip);
      lead.hidden = c.dataset.id !== recId;
      if (!lead.hidden) window.guideVoice?.say('next');
      line.textContent = zh() ? P[c.dataset.id].sayZh : P[c.dataset.id].say;
    };
    // the guide only comes up behind the card you point at, and ducks away when you leave
    const show = c => {
      clearTimeout(t1); clearTimeout(t2);
      if (on === c) return;
      const was = on; on = c;
      if (!was || reduce()) { root.classList.add('mw-jump'); place(c); void guide.offsetWidth; root.classList.remove('mw-jump'); root.classList.add('mw-guide-on'); return; }
      root.classList.remove('mw-guide-on');
      t1 = setTimeout(() => { root.classList.add('mw-jump'); place(c); void guide.offsetWidth; root.classList.remove('mw-jump'); root.classList.add('mw-guide-on'); }, 200);
    };
    const hide = () => { clearTimeout(t1); clearTimeout(t2); on = null; root.classList.remove('mw-guide-on'); };
    const open = v => { deck.classList.toggle('is-open', v); if (!v) { hot(null); hide(); } };
    if (!touch) {
      deck.addEventListener('pointerenter', () => open(true));
      deck.addEventListener('pointerleave', () => open(false));
      cards.forEach(c => c.addEventListener('pointerenter', () => { hot(c); clearTimeout(t2); t2 = setTimeout(() => show(c), 120); }));
      deck.addEventListener('focusin', () => deck.classList.add('is-open'));
    }
    deck.addEventListener('focusout', e => { if (!deck.contains(e.relatedTarget) && !deck.matches(':hover')) open(false); });
    cards.forEach(c => {
      if (!touch) c.addEventListener('focus', () => { hot(c); show(c); });
      c.addEventListener('click', () => {
        // phones: first tap spreads the stack (the guide pops up on the card it recommends), the next tap opens a card
        if (touch && !deck.classList.contains('is-open')) { open(true); setTimeout(() => show(cards[0]), 450); return; }
        if (c.classList.contains('is-wip')) return; // unfinished projects can't be opened yet
        grow(c);
      });
    });
    if (touch) document.addEventListener('click', e => { if (!deck.contains(e.target) && !e.target.closest('.mw-layer')) open(false); }, { capture: true });
    root.querySelector('.mw-top').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: reduce() ? 'auto' : 'smooth' }); });
  }

  // the card grows from where it sits into a large preview
  function grow(card) {
    const p = P[card.dataset.id], from = card.querySelector('.mw-img').getBoundingClientRect();
    const layer = document.createElement('div');
    layer.className = 'mw-layer'; layer.setAttribute('translate', 'no');
    layer.innerHTML = `<div class="mw-scrim"></div>
      <article class="mw-big" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">
        <button type="button" class="mw-x" aria-label="${t('close')}">${X}</button>
        <div class="mw-big-media">${p.video ? `<video src="${p.video}" poster="${p.img}" muted playsinline autoplay loop preload="metadata"></video>` : `<img src="${p.img}" alt="">`}</div>
        <div class="mw-big-text">
          <p class="mw-big-name"><img src="${p.logo}" alt="" width="28" height="28"><b>${esc(p.name)}</b></p>
          <h3>${esc(zh() ? p.titleZh : p.title)}</h3>
          <p class="mw-big-meta">${metaOf(p)}</p>
          <a class="mw-pill" href="${p.href}"><span>${t('open')}</span>${ARROW}</a>
        </div>
      </article>`;
    document.body.append(layer);
    document.documentElement.classList.add('mw-lock');
    const big = layer.querySelector('.mw-big'), media = layer.querySelector('.mw-big-media');
    const flip = (a, b) => { const box = big.getBoundingClientRect(); return { o: `${b.left - box.left}px ${b.top - box.top}px`, tf: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})` }; };
    if (!reduce()) {
      const f = flip(from, media.getBoundingClientRect());
      big.animate([{ transformOrigin: f.o, transform: f.tf, borderRadius: '60px' }, { transformOrigin: f.o, transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.22,1,.36,1)' });
      layer.querySelector('.mw-big-text').animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 0, transform: 'translateY(12px)', offset: .4 }, { opacity: 1, transform: 'none' }], { duration: 640, easing: 'ease-out' });
      layer.querySelector('.mw-x').animate([{ opacity: 0 }, { opacity: 0, offset: .5 }, { opacity: 1 }], { duration: 600 });
    }
    card.classList.add('is-lifted');
    requestAnimationFrame(() => layer.classList.add('is-in'));
    const close = () => {
      if (layer.dataset.closing) return; layer.dataset.closing = '1';
      layer.classList.remove('is-in');
      const done = () => { layer.remove(); card.classList.remove('is-lifted'); document.documentElement.classList.remove('mw-lock'); card.focus({ preventScroll: true }); removeEventListener('keydown', key); };
      if (reduce()) return done();
      const f = flip(card.querySelector('.mw-img').getBoundingClientRect(), media.getBoundingClientRect());
      layer.querySelector('.mw-big-text').style.opacity = 0; layer.querySelector('.mw-x').style.opacity = 0;
      big.animate([{ transformOrigin: f.o, transform: 'none' }, { transformOrigin: f.o, transform: f.tf }], { duration: 400, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).onfinish = done;
    };
    const key = e => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', key);
    layer.querySelector('.mw-scrim').addEventListener('click', close);
    layer.querySelector('.mw-x').addEventListener('click', close);
    layer.querySelector('.mw-pill').focus({ preventScroll: true });
  }

  const boot = () => {
    const roots = [...document.querySelectorAll('[data-more-work]')];
    roots.forEach(mount);
    let lang = document.documentElement.dataset.language;
    new MutationObserver(() => {
      if (document.documentElement.dataset.language === lang) return;
      lang = document.documentElement.dataset.language; roots.forEach(mount);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language', 'lang'] });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
