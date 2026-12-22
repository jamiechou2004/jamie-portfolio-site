/* Site dock (Dec 2026): bottom glass navigation that replaces the left rail outside case pages.
   Opt-in while Jamie tries it: add ?nav=guide, ?nav=pocket or ?nav=draw to any page to turn it on
   in this browser, ?nav=old to go back. Loaded in <head> so the old rail never flashes. Styles: site-dock.css. */
(() => {
  const root = document.documentElement;
  const KEY = 'jamie-nav';
  const DEMO = 'jamie-nav-demo';
  const STYLES = ['guide', 'pocket', 'draw'];
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* works without storage */ } },
  };
  const asked = new URLSearchParams(location.search).get('nav');
  const known = STYLES.includes(asked) || asked === 'old';
  if (known) store.set(KEY, asked);
  // data-dock-style / data-page on <html> preset both, for the comparison page that shows the dock outside the site.
  const style = root.dataset.dockStyle || (known ? asked : store.get(KEY));
  if (!STYLES.includes(style)) return;
  root.dataset.nav = 'dock';
  root.dataset.dockStyle = style;
  const BASE = new URL('.', document.currentScript.src).href;

  const ICON = {
    caret: '<path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/>',
    mail: '<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',
    linkedin: '<path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z"/>',
    github: '<path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z"/>',
  };
  const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${ICON[name]}</svg>`;
  const LINKS = [['home', 'Home', '首页'], ['work', 'Work', '作品'], ['about', 'About', '关于我'], ['lab', 'Gallery', '探索'], ['resume', 'Resume', '简历']];
  // key, full name, short name for small cards, still being built
  const PROJECTS = [
    ['chance', 'Chance AI', 'Chance AI'], ['shopwise', 'Shopwise', 'Shopwise'], ['axel', 'Axel SaaS', 'Axel'],
    ['tiktok', 'TikTok Local Dining', 'TikTok'], ['honda', 'HondaConnect', 'HondaConnect'], ['deloitte', 'Deloitte x SCADpro', 'Deloitte', true],
  ];
  const CONTACT = [
    ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/jamie-zihan-chou/'],
    ['github', 'GitHub', 'https://github.com/jamiechou2004'],
    ['mail', 'Email', 'mailto:jamiechou0721@outlook.com'],
  ];
  // What the guide says about each thing (guide style only)
  const SAY = {
    home: ['Back to the start', '回到首页'],
    here: ['You’re home', '你就在首页'],
    work: ['Pick a project', '挑一个项目看看'],
    about: ['The person behind it', '认识一下 Jamie'],
    lab: ['Small experiments', '一些小实验'],
    resume: ['One page, quick read', '一页就能看完'],
    mail: ['Say hi', '打个招呼'],
    chance: ['Clearer AI answers', '让 AI 的回答更好懂'],
    shopwise: ['A whole home, within budget', '在预算内布置整个家'],
    axel: ['A restaurant’s day in one place', '餐厅的一天，都在一处'],
    tiktok: ['From food video to the place', '从美食视频到店里'],
    honda: ['For riders, on the bike', '给骑行的人'],
    deloitte: ['Still building this one', '这个还在做'],
  };
  const GUIDE = '<svg viewBox="4 1 32 36" aria-hidden="true"><rect x="13" y="32" width="5" height="5" rx="1.6" fill="#262728"/><rect x="22" y="32" width="5" height="5" rx="1.6" fill="#262728"/><rect x="7" y="11" width="26" height="24" rx="7" fill="#2a2b2c"/><g class="sd-eyes"><rect x="14" y="21" width="2.6" height="5" rx="1.3" fill="#fff"/><rect x="23.4" y="21" width="2.6" height="5" rx="1.3" fill="#fff"/></g><g class="sd-hat"><path d="M9 14C9 3 31 3 31 14Z" fill="#ee9a5d"/><rect x="5" y="12.5" width="30" height="4" rx="2" fill="#e3874a"/></g></svg>';
  const RING = '<svg class="sd-ink sd-ring" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M58 3.5C30 .5 3 6 2 18.5 1.5 30 27 34.5 52 34 79 33.5 98.5 28 98 17 97.5 6 72 1.5 40 4.5"/></svg>';
  const WAVE = '<svg class="sd-ink sd-wave" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M1 5C14 1.5 24 1.5 36 4.5S60 7 72 4 90 2.5 99 3.5"/></svg>';

  const build = () => {
    const body = document.body;
    const file = root.dataset.page || location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
    const here = body.dataset.pageView === 'lab-project' ? 'lab' : file === 'index' ? 'home' : file;
    const ink = style === 'draw';
    const cover = (key) => `<img src="${BASE}assets/nav/${key}.webp" alt="" width="560" height="350" decoding="async">`;

    const link = ([key, en]) => `
      <a class="sd-link${key === 'home' ? ' sd-home' : ''}" data-say="${key}" href="/${key === 'home' ? '' : key}"${key === here ? ' aria-current="page"' : ''}${key === 'work' ? ' data-panel="work"' : ''}>
        ${key === 'home' ? `<img class="sd-logo" src="${BASE}assets/identity/r2-ribbon.svg" alt="" width="29" height="30">` : ''}<span class="sd-grow"><span data-key="${key}">${en}</span>${key === 'work' ? icon('caret', 'sd-caret') : ''}</span>${ink ? RING + WAVE : ''}</a>`;
    const card = ([key, name, , soon]) => {
      const inner = `${cover(key)}<span class="sd-name">${name}${ink && !soon ? WAVE : ''}</span>`;
      return soon ? `<span class="sd-card" data-say="${key}" aria-disabled="true">${inner}</span>` : `<a class="sd-card" data-say="${key}" href="/${key}">${inner}</a>`;
    };
    // --o and --d spread the fan on wide screens; --c and --r place the 3 x 2 grid on phones
    const pocketCard = ([key, name, short, soon], i) => {
      const o = i - 2.5;
      const vars = `--i:${i};--o:${o};--d:${(o * o).toFixed(2)};--c:${(i % 3) - 1};--r:${i < 3 ? 1 : 0}`;
      const inner = `${cover(key)}<span>${short}</span>`;
      return soon ? `<span class="sd-pcard" style="${vars}" aria-disabled="true">${inner}</span>` : `<a class="sd-pcard" style="${vars}" href="/${key}" aria-label="${name}">${inner}</a>`;
    };

    const wrap = document.createElement('nav');
    wrap.className = 'sd-wrap';
    wrap.setAttribute('aria-label', 'Primary');
    wrap.setAttribute('translate', 'no'); // labels switch language below, not through i18n.js
    wrap.innerHTML = `
      ${style === 'guide' ? `<div class="sd-peek" aria-hidden="true"><div class="sd-peek__at"><div class="sd-peek__up">${GUIDE}</div><div class="sd-say"></div></div></div>` : ''}
      <div class="site-dock">
        <div class="sd-row">
          ${LINKS.map(link).join('')}
          <button class="sd-mail" data-say="mail" type="button" data-panel="mail" aria-expanded="false" aria-label="Contact">${icon('mail')}</button>
        </div>
        <div class="sd-panel"><div class="sd-clip">
          ${style === 'pocket' ? '' : `<div class="sd-pane sd-work" data-pane="work"><div class="sd-grid">${PROJECTS.map(card).join('')}</div></div>`}
          <div class="sd-pane sd-mailpane" data-pane="mail">${CONTACT.map(([key, name, href]) => `<a href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${icon(key)}${name}</a>`).join('')}</div>
        </div></div>
      </div>
      ${style === 'pocket' ? `<div class="sd-pocket">${PROJECTS.map(pocketCard).join('')}</div>` : ''}`;
    (document.querySelector('.skip-link') || body.firstElementChild).after(wrap);
    // Phones have no room for logo + "Home" in the dock: the word stays there, the logo moves to the top-left corner.
    const mark = document.createElement('a');
    mark.className = 'sd-mark';
    mark.href = '/';
    mark.setAttribute('aria-label', 'Jamie Zhou home');
    mark.innerHTML = `<img src="${BASE}assets/identity/r2-ribbon.svg" alt="" width="32" height="33">`;
    wrap.after(mark);

    const dock = wrap.querySelector('.site-dock');
    const row = wrap.querySelector('.sd-row');
    const mail = wrap.querySelector('.sd-mail');
    const pocket = wrap.querySelector('.sd-pocket');
    const peek = wrap.querySelector('.sd-peek');
    const say = wrap.querySelector('.sd-say');
    const grow = [...wrap.querySelectorAll('.sd-grow')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = matchMedia('(hover: hover) and (min-width: 821px)');
    let closed = 0;
    let openPane = '';
    let timer = 0;
    let talking = null;

    const paneWidth = () => (openPane === 'work' && !pocket ? Math.max(660, closed) : closed);
    const setWidth = () => {
      wrap.style.setProperty('--sd-w', `${paneWidth()}px`);
      root.style.setProperty('--sd-wpx', `${paneWidth() / 2}px`);
    };
    const measure = () => {
      closed = Math.ceil([...row.children].reduce((sum, el) => sum + el.offsetWidth + parseFloat(getComputedStyle(el).marginLeft), 0)
        + 2 * parseFloat(getComputedStyle(row).paddingLeft));
      setWidth();
    };

    // The guide. x is measured from the dock's centre, so it stays right while the dock changes width.
    // Offsets, not client rects: they ignore the page zoom used on large screens.
    const talk = (el) => {
      if (!peek || el === talking) return;
      talking = el;
      peek.classList.toggle('is-up', !!el);
      if (!el) return;
      const pane = el.closest('.sd-work');
      const x = el.offsetLeft + el.offsetWidth / 2 - (pane ? pane.offsetWidth : row.offsetWidth) / 2;
      peek.firstElementChild.style.setProperty('--x', `${x}px`);
      peek.classList.toggle('is-left', x > 60);
      peek.classList.toggle('has-hat', el.dataset.say === 'deloitte');
      say.textContent = SAY[el.dataset.say === here && here === 'home' ? 'here' : el.dataset.say][root.lang.startsWith('zh') ? 1 : 0];
    };

    const open = (name) => {
      clearTimeout(timer);
      if (name === openPane) return;
      openPane = name;
      mail.setAttribute('aria-expanded', String(name === 'mail'));
      wrap.classList.toggle('is-work', name === 'work');
      dock.classList.toggle('is-open', !!name && !(pocket && name === 'work'));
      if (name) dock.querySelectorAll('.sd-pane').forEach((pane) => pane.classList.toggle('is-current', pane.dataset.pane === name));
      setWidth();
    };
    const close = () => { talk(null); open(''); };
    const after = (ms, fn) => { clearTimeout(timer); timer = setTimeout(fn, ms); };

    // Hover opens Work and Contact; clicking Work still goes to /work, so nobody has to discover the panel.
    let demo = 0;
    const stopDemo = () => { clearTimeout(demo); demo = 0; };
    wrap.addEventListener('pointerover', (event) => {
      if (event.pointerType === 'touch' || !canHover.matches) return;
      stopDemo();
      clearTimeout(timer);
      const trigger = event.target.closest('[data-panel]');
      if (trigger) open(trigger.dataset.panel);
      else if (event.target.closest('.sd-pocket')) open('work');
      else if (event.target.closest('.sd-link')) after(140, () => open(''));
      const el = event.target.closest('[data-say]');
      if (el) talk(el);
    });
    wrap.addEventListener('pointerleave', (event) => { if (event.pointerType !== 'touch') after(220, close); });
    if (!reduced) row.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      grow.forEach((el) => {
        const box = el.parentElement.getBoundingClientRect();
        const near = Math.max(0, 1 - Math.abs(event.clientX - (box.left + box.width / 2)) / (box.width * 1.3));
        el.style.setProperty('--s', (1 + 0.14 * near).toFixed(3));
      });
    });
    row.addEventListener('pointerleave', () => grow.forEach((el) => el.style.removeProperty('--s')));
    mail.addEventListener('click', (event) => {
      stopDemo();
      // A mouse click follows a hover that already opened it, so only touch and keyboard toggle.
      const mouse = event.detail > 0 && canHover.matches;
      open(openPane === 'mail' && !mouse ? '' : 'mail');
    });
    // Touch: the first tap on the pocket fans the cards out, the next one opens a project.
    pocket?.addEventListener('click', (event) => {
      if (openPane === 'work') return;
      event.preventDefault();
      event.stopPropagation();
      stopDemo();
      open('work');
    }, true);
    wrap.addEventListener('focusin', (event) => {
      if (!event.target.matches(':focus-visible')) return;
      stopDemo();
      if ((event.target.dataset.panel === 'work' && canHover.matches) || event.target.closest('.sd-pocket')) open('work');
      const el = event.target.closest('[data-say]');
      if (el) talk(el);
    });
    wrap.addEventListener('focusout', (event) => { if (event.relatedTarget && !wrap.contains(event.relatedTarget)) close(); });
    document.addEventListener('pointerdown', (event) => { if (openPane && !wrap.contains(event.target)) { stopDemo(); close(); } });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { stopDemo(); close(); } });

    const speak = () => {
      const zh = root.lang.startsWith('zh');
      LINKS.forEach(([key, en, cn]) => { wrap.querySelector(`[data-key="${key}"]`).textContent = zh ? cn : en; });
      measure();
    };
    speak();
    new MutationObserver(speak).observe(root, { attributes: true, attributeFilter: ['lang'] });
    addEventListener('resize', measure);
    document.fonts?.ready.then(measure);

    if (reduced) return;
    const current = wrap.querySelector('.sd-link[aria-current]');
    if (!store.get(DEMO) && here !== 'work' && (canHover.matches || pocket)) {
      // First visit: Work opens once by itself and closes again, to show that it can. Skipped on /work, which lists the projects.
      demo = setTimeout(async () => {
        await Promise.all([...wrap.querySelectorAll('.sd-card img, .sd-pcard img')].map((img) => img.decode().catch(() => {})));
        if (!demo || document.hidden || openPane) return;
        store.set(DEMO, '1');
        open('work');
        talk(wrap.querySelector('.sd-card'));
        demo = setTimeout(close, 2200);
      }, 1800);
    } else if (peek && current && here !== 'home') {
      // Every later page: the guide looks out over the current word for a moment, then ducks away.
      demo = setTimeout(() => { talk(current); demo = setTimeout(() => talk(null), 1900); }, 700);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
