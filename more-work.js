/* "More work" row at the end of a case page (Dec 2026).
   jon.design "Work featured in" pattern on a white site: dark cards in a horizontal row,
   the active card turns white and shows a small ↗. The guide peeks over the active card
   and says one line about it; it starts on the project it recommends next.
   Mount: <section class="mw" data-more-work="chance" data-mw-serif></section> */
(() => {
  'use strict';
  const P = {
    chance: { name: 'Chance AI', href: '/chance', logo: '/assets/logos/chance.png', img: '/assets/chance/cover/poster.png?v=3',
      meta: ['Consumer AI', 'Interaction design'], metaZh: ['消费级 AI', '交互设计'],
      title: 'Making AI answers easier to understand, act on, and continue.', titleZh: '让 AI 的回答更好懂、能行动、能接着用。',
      say: 'AI answers that tell you what to do next.', sayZh: '让 AI 回答直接告诉你下一步做什么。' },
    shopwise: { name: 'Shopwise', href: '/shopwise', logo: '/assets/shopwise/logo.webp', img: '/assets/shopwise/how-it-works-poster.webp?v=2',
      meta: ['Consumer app', 'AI-assisted shopping'], metaZh: ['消费级 App', 'AI 辅助购物'],
      title: 'Helping people furnish a whole home within budget, from room plan to delivery.', titleZh: '帮人在预算内布置整个家，从房间规划到送货上门。',
      say: 'AI that helps you furnish a home on budget.', sayZh: '用 AI 在预算内布置整个家。' },
    axel: { name: 'Axel', href: '/axel', logo: '/assets/logos/axel-mark.png', img: '/assets/axel/cover/poster.jpg?v=3',
      meta: ['B2B SaaS', 'Systems design'], metaZh: ['B2B SaaS', '系统设计'],
      title: 'Bringing restaurant orders, priorities, and daily decisions into one workspace.', titleZh: '把餐厅的订单、优先级和日常决策放进一个工作台。',
      say: 'A busy restaurant, run from one screen.', sayZh: '一块屏幕管好一家忙碌的餐厅。' },
    tiktok: { name: 'TikTok Design Test', href: '/tiktok', logo: '/assets/tiktok-test/web/tt-icon.png', img: '/assets/tiktok-test/cover/poster.jpg?v=2',
      meta: ['Design challenge', 'Research to validation'], metaZh: ['设计挑战', '从研究到验证'],
      title: 'A place page that keeps the restaurant decision inside TikTok.', titleZh: '一个让人在 TikTok 里就决定去哪吃的地点页。',
      say: 'From a food video to “let’s go there”.', sayZh: '从一条美食视频到「就去这家」。' },
    honda: { name: 'HondaConnect', href: '/honda', icon: 'gauge', img: '/assets/honda/cover/poster.jpg', wip: true,
      meta: ['Automotive HMI', 'Team project'], metaZh: ['车载 HMI', '团队项目'],
      title: 'A motorcycle HMI and companion app concept for riders.', titleZh: '为骑手设计的摩托车 HMI 和配套 App 概念。',
      say: 'Still building this one. Want an early look?', sayZh: '这个还在做，想先偷看一眼吗？' },
    deloitte: { name: 'Deloitte x SCADpro', href: '/deloitte', logo: '/assets/logos/deloitte.png', img: '/assets/deloitte/2026-09-11/instagram.png', wip: true,
      meta: ['Campaign strategy', 'Public health'], metaZh: ['传播策略', '公共健康'],
      title: 'V-safe campaign strategy and public health communication.', titleZh: 'V-safe 推广策略与公共健康传播。',
      say: 'Still building this one. Want an early look?', sayZh: '这个还在做，想先偷看一眼吗？' },
  };
  const ORDER = ['chance', 'shopwise', 'axel', 'tiktok', 'honda', 'deloitte'];
  const NEXT = { chance: 'shopwise', shopwise: 'axel', axel: 'tiktok', tiktok: 'chance', honda: 'chance', deloitte: 'chance' };
  const ICON = {
    gauge: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z"/></svg>',
    arrow: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"/></svg>',
    prev: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>',
    next: '<svg viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>',
  };
  const T = {
    eyebrow: ['More work', '更多作品'], head: ['Pick your next one.', '挑下一个看看。'],
    all: ['All work', '全部作品'], top: ['Back to top', '回到顶部'], wip: ['Still building', '还在做'],
    lead: ['I’d open this next', '我推荐接着看这个'], prev: ['Previous', '上一个'], nextBtn: ['Next', '下一个'],
  };
  const zh = () => document.documentElement.dataset.language === 'zh' || /^zh/.test(document.documentElement.lang);
  const t = k => T[k][zh() ? 1 : 0];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function card(id, rec) {
    const p = P[id], z = zh();
    const logo = p.logo ? `<img src="${p.logo}" alt="" width="32" height="32" loading="lazy">` : `<span class="mw-ic">${ICON[p.icon]}</span>`;
    const meta = (p.wip ? [`<em>${t('wip')}</em>`] : []).concat((z ? p.metaZh : p.meta).map(esc)).map(m => `<span>${m}</span>`).join('');
    return `<a class="mw-card${rec ? ' is-rec' : ''}" href="${p.href}" data-id="${id}">
      <span class="mw-top"><span class="mw-logo">${logo}</span><b>${esc(p.name)}</b><span class="mw-go" aria-hidden="true">${ICON.arrow}</span></span>
      <span class="mw-img"><img src="${p.img}" alt="" loading="lazy" decoding="async"></span>
      <span class="mw-meta">${meta}</span>
      <span class="mw-title">${esc(z ? p.titleZh : p.title)}</span>
    </a>`;
  }

  const GUIDE = `<svg viewBox="0 0 82 66" aria-hidden="true"><rect x="0" y="0" width="82" height="82" rx="21" fill="#25282C"/>
    <g class="mw-eyes"><rect x="23" y="20" width="9" height="15" rx="4.5" fill="#fff"/><rect x="50" y="20" width="9" height="15" rx="4.5" fill="#fff"/></g>
    <path d="M36 46c2.6 3 7.4 3 10 0" stroke="#fff" stroke-width="3.4" stroke-linecap="round" fill="none"/></svg>`;

  function mount(root) {
    const here = root.dataset.moreWork, recId = root.dataset.recommend || NEXT[here] || 'chance';
    const ids = [recId, ...ORDER.filter(id => id !== here && id !== recId)];
    const serif = root.hasAttribute('data-mw-serif') ? ' class="serif"' : '';
    root.setAttribute('translate', 'no');
    root.innerHTML = `<div class="mw-in">
      <header class="mw-head">
        <div><p class="mw-eyebrow">${t('eyebrow')}</p><h2${serif}>${t('head')}</h2></div>
        <div class="mw-nav"><a class="mw-all" href="/work">${t('all')}</a>
          <button type="button" class="mw-arrow" data-dir="-1" aria-label="${t('prev')}">${ICON.prev}</button>
          <button type="button" class="mw-arrow" data-dir="1" aria-label="${t('nextBtn')}">${ICON.next}</button></div>
      </header>
      <div class="mw-row">
        <div class="mw-guide" aria-hidden="true"><div class="mw-say"><small></small><span></span></div><div class="mw-body">${GUIDE}</div></div>
        <div class="mw-hands" aria-hidden="true"><i></i><i></i></div>
        ${ids.map(id => card(id, id === recId)).join('')}
      </div>
      <a class="mw-top-link" href="#">${t('top')}</a>
    </div>`;
    wire(root, recId);
  }

  function wire(root, recId) {
    const row = root.querySelector('.mw-row'), guide = root.querySelector('.mw-guide'), hands = root.querySelector('.mw-hands');
    const say = guide.querySelector('.mw-say'), sayLead = say.querySelector('small'), sayText = say.querySelector('span');
    const cards = [...row.querySelectorAll('.mw-card')];
    const [prev, next] = root.querySelectorAll('.mw-arrow');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = matchMedia('(hover: none)').matches;
    let active = null, timer = 0, typeT = 0;

    const place = c => {
      const x = c.offsetLeft + 24, y = c.offsetTop;
      guide.style.transform = hands.style.transform = `translate(${x}px, ${y}px)`;
    };
    // keep the bubble on screen: near the right edge it opens to the left of the guide
    const flip = () => {
      if (!active) return;
      say.classList.remove('is-flip');
      const r = say.getBoundingClientRect();
      if (r.right > Math.min(innerWidth, row.getBoundingClientRect().right) - 12) say.classList.add('is-flip');
    };
    const speak = c => {
      const p = P[c.dataset.id], rec = c.dataset.id === recId;
      sayLead.textContent = rec ? t('lead') : '';
      sayLead.hidden = !rec;
      sayText.textContent = zh() ? p.sayZh : p.say;
      say.classList.remove('is-in'); clearTimeout(typeT); flip();
      if (reduce) { say.classList.add('is-in'); return; }
      say.classList.add('is-typing');
      typeT = setTimeout(() => { say.classList.remove('is-typing'); say.classList.add('is-in'); }, 520);
    };
    const activate = (c, instant) => {
      if (!c || c === active) return;
      const first = !active;
      if (active) active.classList.remove('is-active');
      active = c; c.classList.add('is-active');
      clearTimeout(timer);
      if (first || instant || reduce) { place(c); speak(c); return; }
      // duck behind the old card, hop over, pop up behind the new one
      root.classList.add('is-ducking');
      timer = setTimeout(() => {
        root.classList.add('is-jump'); place(c); void guide.offsetWidth; root.classList.remove('is-jump');
        root.classList.remove('is-ducking'); speak(c);
      }, 230);
    };

    const rec = cards[0];
    activate(rec, true);
    if (!touch) {
      cards.forEach(c => c.addEventListener('pointerenter', () => activate(c)));
    }
    cards.forEach(c => c.addEventListener('focus', () => activate(c)));

    // phones: the card snapped at the start of the row is the active one
    const pick = () => {
      const start = row.getBoundingClientRect().left + parseFloat(getComputedStyle(row).scrollPaddingLeft || 0);
      let best = cards[0], d = 1e9;
      cards.forEach(c => { const dd = Math.abs(c.getBoundingClientRect().left - start); if (dd < d) { d = dd; best = c; } });
      return best;
    };
    let st = 0;
    const sync = () => {
      prev.disabled = row.scrollLeft < 4;
      next.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 4;
    };
    // after a swipe or an arrow click, the guide follows if its card left the view
    const inView = c => { const r = c.getBoundingClientRect(), v = row.getBoundingClientRect(); return r.left >= v.left - 2 && r.right <= Math.min(v.right, innerWidth) + 2; };
    row.addEventListener('scroll', () => {
      sync();
      clearTimeout(st); st = setTimeout(() => { if (touch || !inView(active)) activate(pick()); else flip(); }, 140);
    }, { passive: true });
    const step = () => cards[0].getBoundingClientRect().width + 20;
    [prev, next].forEach(b => b.addEventListener('click', () => row.scrollBy({ left: step() * +b.dataset.dir })));
    root.querySelector('.mw-top-link').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    if (root._ac) root._ac.abort();
    root._ac = new AbortController();
    addEventListener('resize', () => { sync(); if (active) place(active); }, { signal: root._ac.signal });
    sync();

  }

  const boot = () => {
    const roots = [...document.querySelectorAll('[data-more-work]')];
    roots.forEach(mount);
    // language ball: re-render in the other language, keep the same scroll spot
    let lang = document.documentElement.dataset.language;
    new MutationObserver(() => {
      if (document.documentElement.dataset.language === lang) return;
      lang = document.documentElement.dataset.language;
      roots.forEach(root => { const left = root.querySelector('.mw-row').scrollLeft; mount(root); root.querySelector('.mw-row').scrollLeft = left; });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language', 'lang'] });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
