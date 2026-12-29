/* Site dock (Dec 2026): bottom glass navigation that replaces the left rail outside case pages.
   The guide pops up from behind it and introduces whatever you point at.
   Case pages keep their section dock; there this one folds down to "Work" beside it and unfolds into the full dock,
   so every other project is one move away from inside a case.
   Included on every page except Deloitte (unfinished) and the legacy pages, which keep the old rail.
   Loaded in <head> so the old rail never flashes. Styles: site-dock.css. */
(() => {
  const root = document.documentElement;
  const DEMO = 'jamie-nav-demo';
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* works without storage */ } },
  };
  // <html data-page="…"> names the page for the preview that shows the dock outside the site.
  root.dataset.nav = 'dock';
  const BASE = new URL('.', document.currentScript.src).href;

  const ICON = {
    caret: '<path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/>',
    mail: '<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',
    linkedin: '<path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z"/>',
    github: '<path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z"/>',
  };
  const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${ICON[name]}</svg>`;
  const LINKS = [['work', 'Work', '作品'], ['about', 'About', '关于我'], ['lab', 'Gallery', '探索'], ['resume', 'Resume', '简历']];
  // Not in the menu while still being built (Jamie, 2026-12-26); their cards stay on Home and Work. Remove an entry here to list it again.
  const HIDDEN = ['worldcup', 'deloitte'];
  // key, name, still being built
  const PROJECTS = [
    ['chance', 'Chance AI'], ['shopwise', 'Shopwise'], ['axel', 'Axel SaaS'],
    ['tiktok', 'TikTok Local Dining'], ['worldcup', 'Player match', true], ['deloitte', 'Deloitte x SCADpro', true],
  ].filter(([key]) => !HIDDEN.includes(key));
  const CONTACT = [
    ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/jamie-zihan-chou/'],
    ['github', 'GitHub', 'https://github.com/jamiechou2004'],
    ['mail', 'Email', 'mailto:jamiechou0721@outlook.com'],
  ];
  // What the guide says about each thing. The logo carries no word, so he is the one who says it is home.
  const SAY = {
    home: ['Back home', '回到首页'],
    others: ['Other projects are here', '其他项目都在这里'],
    reading: ['You’re reading this one', '正在看这一个'],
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
    worldcup: ['Still tuning the prompts', 'prompt 还在调'],
    deloitte: ['Still building this one', '这个还在做'],
  };
  const GUIDE = `<svg viewBox="4 1 32 36" aria-hidden="true"><g transform="translate(-6.4 -6.2) scale(.33)"><image href="${BASE}assets/guide/pixel/stand.webp" width="160" height="160"/><g class="sd-eyes"><path d="M59.26 47.41h5.926v2.963h2.963v2.963h2.963v14.81h-2.963v2.963h-2.963v2.963h-5.926v-2.963h-2.963v-2.963h-2.963v-14.81h2.963v-2.963h2.963z" fill="#fffaf0"/><path d="M97.78 47.41h5.926v2.963h2.963v2.963h2.963v14.81h-2.963v2.963h-2.963v2.963h-5.926v-2.963h-2.963v-2.963h-2.963v-14.81h2.963v-2.963h2.963z" fill="#fffaf0"/></g><g class="sd-hat"><image href="${BASE}assets/guide/pixel/hat.webp" width="160" height="160"/></g></g></svg>`;
  const build = () => {
    const body = document.body;
    const file = root.dataset.page || location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
    const here = body.dataset.pageView === 'lab-project' ? 'lab' : file === 'index' ? 'home' : file;
    const inCase = body.hasAttribute('data-case-dock');
    const link = ([key, en]) => `
      <a class="sd-link" data-say="${key}" href="/${key}"${key === here ? ' aria-current="page"' : ''}${key === 'work' ? ' data-panel="work"' : ''}>
        <span class="sd-grow"><span data-key="${key}">${en}</span>${key === 'work' ? icon('caret', 'sd-caret') : ''}</span></a>`;
    const card = ([key, name, soon]) => {
      const inner = `<img src="${BASE}assets/nav/${key}.webp" alt="" width="560" height="350" decoding="async">${name}`;
      return soon ? `<span class="sd-card" data-say="${key}" aria-disabled="true">${inner}</span>` : `<a class="sd-card" data-say="${key}" href="/${key}"${key === here ? ' aria-current="page"' : ''}>${inner}</a>`;
    };

    const wrap = document.createElement('nav');
    wrap.className = inCase ? 'sd-wrap is-case' : 'sd-wrap';
    wrap.setAttribute('aria-label', 'Primary');
    wrap.setAttribute('translate', 'no'); // labels switch language below, not through i18n.js
    wrap.innerHTML = `
      <div class="sd-peek" aria-hidden="true"><div class="sd-peek__at"><div class="sd-peek__up">${GUIDE}</div><div class="sd-say"></div></div></div>
      <div class="site-dock">
        <div class="sd-row">
          <a class="sd-home" data-say="home" href="/" aria-label="Home"${here === 'home' ? ' aria-current="page"' : ''}><img src="${BASE}assets/identity/r2-ribbon.svg" alt="" width="29" height="30"></a>
          ${LINKS.map(link).join('')}
          <button class="sd-mail" data-say="mail" type="button" data-panel="mail" aria-expanded="false" aria-label="Contact">${icon('mail')}</button>
        </div>
        <div class="sd-panel"><div class="sd-clip">
          <div class="sd-pane sd-work" data-pane="work"><div class="sd-grid">${PROJECTS.map(card).join('')}</div></div>
          <div class="sd-pane sd-mailpane" data-pane="mail">${CONTACT.map(([key, name, href]) => `<a href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${icon(key)}${name}</a>`).join('')}</div>
        </div></div>
      </div>`;
    (document.querySelector('.skip-link') || body.firstElementChild).after(wrap);

    const dock = wrap.querySelector('.site-dock');
    const row = wrap.querySelector('.sd-row');
    const mail = wrap.querySelector('.sd-mail');
    const peek = wrap.querySelector('.sd-peek');
    const say = wrap.querySelector('.sd-say');
    const grow = [...wrap.querySelectorAll('.sd-grow')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = matchMedia('(hover: hover) and (min-width: 821px)');
    const work = wrap.querySelector('.sd-link[data-panel=work]');
    let closed = 0;
    let openPane = '';
    let timer = 0;
    let talking = null;

    const paneWidth = () => (openPane === 'work' ? Math.max(660, closed) : closed);
    const setWidth = () => {
      if (talking) place(talking);
      if (inCase) return;
      wrap.style.setProperty('--sd-w', `${paneWidth()}px`);
      root.style.setProperty('--sd-wpx', `${paneWidth() / 2}px`);
    };
    const measure = () => {
      if (inCase) {
        closed = work.offsetWidth;
        root.style.setProperty('--sd-fold', `${closed}px`);
        return;
      }
      closed = Math.ceil([...row.children].reduce((sum, el) => sum + el.offsetWidth + parseFloat(getComputedStyle(el).marginLeft), 0)
        + 2 * parseFloat(getComputedStyle(row).paddingLeft));
      setWidth();
    };

    // The guide. x is measured from the dock's centre, so it stays right while the dock changes width.
    // Offsets, not client rects: they ignore the page zoom used on large screens.
    // How far the unfolded dock reaches out to the left of the word Work, so the word stays under the pointer.
    const shift = () => Math.round((wrap.querySelector('.sd-work').offsetWidth - closed - 382) / 2);
    const spot = (el) => {
      const pane = el.closest('.sd-work');
      const middle = el.offsetLeft + el.offsetWidth / 2;
      if (pane) return middle - pane.offsetWidth / 2;
      if (!inCase) return middle - row.offsetWidth / 2;
      // A folded dock is still moving when he pops up, so aim for where the word ends up.
      if (!openPane) return 0;
      const half = wrap.querySelector('.sd-work').offsetWidth / 2;
      if (el === mail) return half - 6 - el.offsetWidth / 2;
      if (el.matches('.sd-home')) return middle - half;
      return shift() + middle - work.offsetLeft - half;
    };
    const line = (el) => {
      const key = el.dataset.say;
      if (key === 'home' && here === 'home') return 'here';
      if (key === here && inCase) return 'reading';
      return key === 'work' && inCase ? 'others' : key;
    };
    const place = (el) => {
      const x = spot(el);
      peek.firstElementChild.style.setProperty('--x', `${x}px`);
      peek.classList.toggle('is-left', x > 60);
    };
    const talk = (el) => {
      if (el === talking) return;
      talking = el;
      peek.classList.toggle('is-up', !!el);
      if (!el) return;
      place(el);
      peek.classList.toggle('has-hat', el.dataset.say === 'deloitte');
      say.textContent = SAY[line(el)][root.lang.startsWith('zh') ? 1 : 0];
    };

    const open = (name) => {
      clearTimeout(timer);
      if (name === openPane) return;
      openPane = name;
      if (name && inCase) document.querySelector('.case-dock.is-open .case-dock__current')?.click();
      mail.setAttribute('aria-expanded', String(name === 'mail'));
      wrap.classList.toggle('is-work', name === 'work');
      dock.classList.toggle('is-open', !!name);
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
      else if (!inCase && event.target.closest('.sd-link, .sd-home')) after(140, () => open(''));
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
    // No hover on touch: in a case the first tap on Work unfolds the projects, the next one goes to /work.
    if (inCase) work.addEventListener('click', (event) => {
      if (canHover.matches || openPane === 'work') return;
      event.preventDefault();
      stopDemo();
      talk(null);
      open('work');
    });
    mail.addEventListener('click', (event) => {
      stopDemo();
      // A mouse click follows a hover that already opened it, so only touch and keyboard toggle.
      const mouse = event.detail > 0 && canHover.matches;
      open(openPane === 'mail' && !mouse ? '' : 'mail');
    });
    wrap.addEventListener('focusin', (event) => {
      if (!event.target.matches(':focus-visible')) return;
      stopDemo();
      if (event.target.dataset.panel === 'work' && canHover.matches) open('work');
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

    // The About opening already shows the guide; opening Work over the headline right after it would be one move too many.
    if (reduced || document.documentElement.matches('.ae-wait, .ae-lift')) return;
    const current = inCase ? work : wrap.querySelector('[aria-current]');
    if (!inCase && !store.get(DEMO) && here !== 'work' && canHover.matches) {
      // First visit: Work opens once by itself and closes again, to show that it can. Skipped on /work, which lists the projects.
      demo = setTimeout(async () => {
        await Promise.all([...wrap.querySelectorAll('.sd-card img')].map((img) => img.decode().catch(() => {})));
        if (!demo || document.hidden || openPane) return;
        store.set(DEMO, '1');
        open('work');
        talk(wrap.querySelector('.sd-card'));
        demo = setTimeout(close, 2200);
      }, 1800);
    } else if (current && (canHover.matches || here !== 'home')) { // on a phone's homepage he would cover the project switcher
      // Every later page: the guide looks out over the current spot for a moment, then ducks away.
      demo = setTimeout(() => { talk(current); demo = setTimeout(() => talk(null), inCase ? 2600 : 1900); }, 700);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
