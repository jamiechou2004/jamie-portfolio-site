/* Top nav (Dec 2026): one glass capsule at the top centre. Replaces the left rail on Home, Work, About, Gallery and Resume,
   so the page itself sits in the middle of the screen.
   Pointing at a word opens the capsule downwards and answers it: the projects, who Jamie is, the résumé facts, how to reach him.
   Scrolling down folds it to the guide's face + where you are + contact; scrolling up or pointing at it unfolds it.
   Loaded in <head> so the old rail never flashes. Phones keep the site header. Styles: top-nav.css. */
(() => {
  const root = document.documentElement;
  root.dataset.nav = 'top';
  const BASE = new URL('.', document.currentScript.src).href;

  const icon = (d) => `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICON = { // Phosphor
    mail: 'M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z',
    linkedin: 'M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z',
    github: 'M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z',
  };
  const LINKS = [['work', 'Work', '作品'], ['about', 'About', '关于我'], ['lab', 'Gallery', '探索'], ['resume', 'Resume', '简历']];
  // The unfinished cases (worldcup, deloitte) stay out of menus; their cards are on Home and Work.
  const PROJECTS = [
    ['chance', 'Chance AI', 'Clearer AI answers', '让 AI 的回答更好懂'],
    ['shopwise', 'Shopwise', 'A whole home, within budget', '在预算内布置整个家'],
    ['axel', 'Axel SaaS', 'A restaurant’s day in one place', '餐厅的一天，都在一处'],
    ['tiktok', 'TikTok Local Dining', 'From food video to the place', '从美食视频到店里'],
  ];
  const GALLERY = [['awakening', 'The Awakening Loop'], ['moodlog', 'MoodLog'], ['roughly', 'Roughly'], ['quizlet', 'Quizlet Redesign']];
  // From the résumé on /resume.
  const JOBS = [
    ['Chance AI', 'Product Designer & GTM', '产品设计师 & GTM'],
    ['Deloitte x SCADpro', 'UX Designer', '产品设计师 & 产品策略'],
    ['Ipsos', 'UX Researcher', '用户体验研究员'],
  ];
  const CONTACT = [['mail', 'Email'], ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/jamie-zihan-chou/'], ['github', 'GitHub', 'https://github.com/jamiechou2004']];

  const t = (en, zh) => `<span data-en="${en}" data-zh="${zh}">${en}</span>`;
  const img = (src, w, h) => `<img src="${BASE}assets/nav/${src}.webp" alt="" width="${w}" height="${h}" decoding="async">`;
  const PANES = {
    work: `<div class="tn-cards">${PROJECTS.map(([k, name, en, zh]) => `<a href="/${k}">${img(k, 560, 350)}<b>${name}</b>${t(en, zh)}</a>`).join('')}</div>`,
    about: `<a class="tn-who" href="/about">${img(root.classList.contains('xmas') ? 'peek/jamie-xmas' : 'peek/jamie', 400, 400)}<span class="tn-words"><b>${t('I’m a product designer who makes complex systems feel simple.', '我是产品设计师，擅长把复杂的系统变得简单好用。')}</b>${t('UX Design at SCAD, graduating 2027', 'SCAD 用户体验设计，2027 年毕业')}</span></a>`,
    lab: `<div class="tn-cards">${GALLERY.map(([k, name]) => `<a href="/${k}">${img(`peek/${k}`, 400, 400)}<b>${name}</b></a>`).join('')}</div>`,
    resume: `<a class="tn-cv" href="/resume"><span class="tn-paper">${img('peek/resume-en', 420, 594)}${img('peek/resume-zh', 420, 594)}</span><span class="tn-words"><b>${t('Available June 2027', '2027 年 6 月可入职')}</b>${JOBS.map(([name, en, zh]) => `<span class="tn-job"><i>${name}</i>${t(en, zh)}</span>`).join('')}</span></a>`,
    mail: `<div class="tn-mailpane">${CONTACT.map(([k, name, href]) => (href
      ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${icon(ICON[k])}${name}</a>`
      : `<button type="button" data-contact-open>${icon(ICON[k])}${name}</button>`)).join('')}</div>`,
  };
  const ORDER = Object.keys(PANES);

  const build = () => {
    const file = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
    const here = root.dataset.page || (file === 'index' ? 'home' : file);
    const nav = document.createElement('nav');
    nav.className = 'tn';
    nav.setAttribute('aria-label', 'Primary');
    nav.setAttribute('translate', 'no'); // switches language below, not through i18n.js
    nav.innerHTML = `
      <div class="tn-row">
        <a class="tn-home" href="/" aria-label="Home"${here === 'home' ? ' aria-current="page"' : ''}>${window.guideFace()}</a>
        ${LINKS.map(([k, en, zh]) => `<a class="tn-link" data-pane="${k}" href="/${k}"${k === here ? ' aria-current="page"' : ''}>${t(en, zh)}</a>`).join('')}
        <button class="tn-mail" data-pane="mail" type="button" aria-expanded="false" aria-label="Contact">${icon(ICON.mail)}</button>
      </div>
      <div class="tn-panes">${ORDER.map((k) => `<div class="tn-pane" id="tn-${k}" inert>${PANES[k]}</div>`).join('')}</div>`;
    (document.querySelector('.skip-link') || document.body.firstElementChild).after(nav);

    const row = nav.querySelector('.tn-row');
    const links = [...nav.querySelectorAll('.tn-link')];
    const mail = nav.querySelector('.tn-mail');
    const canHover = matchMedia('(hover: hover) and (min-width: 821px)');
    const pane = (k) => nav.querySelector(`#tn-${k}`);
    let open = '';
    let folded = false;
    let timer = 0;
    let full = 0;

    // Offsets, not client rects: they ignore the page zoom used on large screens.
    const size = () => {
      const spot = links.find((a) => a.matches('.is-spot'));
      const small = spot ? full - links.reduce((sum, a) => sum + (a === spot ? 0 : a.wide), 0) : full;
      const box = open && pane(open);
      nav.style.width = `${box ? Math.max(box.offsetWidth, full) : folded ? small : full}px`;
      nav.style.height = `${row.offsetHeight + (box ? box.offsetHeight : 0)}px`;
    };
    const measure = () => {
      nav.classList.add('is-measuring');
      links.forEach((a) => { a.wide = a.offsetWidth; });
      full = Math.ceil([...row.children].reduce((sum, el) => sum + el.offsetWidth + parseFloat(getComputedStyle(el).marginLeft), 0) + 2 * parseFloat(getComputedStyle(row).paddingLeft));
      links.forEach((a) => a.style.setProperty('--w', `${a.wide}px`));
      size();
      void nav.offsetWidth;
      nav.classList.remove('is-measuring');
    };
    const show = (k) => {
      clearTimeout(timer);
      if (k === here) k = ''; // you are already looking at it
      if (k === open) return;
      if (k && open) nav.style.setProperty('--from', ORDER.indexOf(k) > ORDER.indexOf(open) ? '18px' : '-18px');
      else if (k) nav.style.setProperty('--from', '0px');
      open = k;
      if (k) fold(false);
      nav.classList.toggle('is-open', !!k);
      ORDER.forEach((name) => { pane(name).inert = name !== k; });
      nav.querySelectorAll('[data-pane]').forEach((el) => el.classList.toggle('is-on', el.dataset.pane === k));
      mail.setAttribute('aria-expanded', String(k === 'mail'));
      size();
    };
    const after = (ms, fn) => { clearTimeout(timer); timer = setTimeout(fn, ms); };

    // Folding. On Home nothing is "current", so the fold names the block you are looking at.
    const blocks = here === 'home' ? [['work', document.querySelector('.hr-work')], ['lab', document.querySelector('.hr-gallery')]].filter(([, el]) => el) : [];
    const spy = () => {
      let key = here;
      if (blocks.length) key = (blocks.filter(([, el]) => el.getBoundingClientRect().top < innerHeight * 0.45).pop() || blocks[0])[0];
      links.forEach((a) => a.classList.toggle('is-spot', a.dataset.pane === key));
    };
    const fold = (yes) => {
      folded = yes && links.some((a) => a.matches('.is-spot'));
      nav.classList.toggle('is-folded', folded);
    };
    let last = scrollY;
    addEventListener('scroll', () => {
      const y = scrollY;
      if (Math.abs(y - last) < 6) return;
      const down = y > last;
      last = y;
      if (open && down) show('');
      spy();
      fold(y > 140 && down && !nav.matches(':hover, :focus-within') || folded && down);
      size();
    }, { passive: true });

    nav.addEventListener('pointerover', (event) => {
      if (event.pointerType === 'touch' || !canHover.matches) return;
      clearTimeout(timer);
      if (folded) { fold(false); size(); after(260, () => { const k = nav.querySelector('.tn-row [data-pane]:hover')?.dataset.pane; if (k) show(k); }); return; }
      const trigger = event.target.closest('[data-pane]');
      // A short wait before the first opening, so crossing the capsule doesn't set it off; then words swap at once.
      if (trigger) after(open ? 40 : 90, () => show(trigger.dataset.pane));
      else if (event.target.closest('.tn-home')) after(140, () => show(''));
    });
    nav.addEventListener('pointerleave', (event) => { if (event.pointerType !== 'touch') after(200, () => show('')); });
    // A mouse click on Contact follows a hover that already opened it; touch and keyboard toggle.
    mail.addEventListener('click', (event) => show(open === 'mail' && !(event.detail && canHover.matches) ? '' : 'mail'));
    nav.addEventListener('click', (event) => { if (event.target.closest('[data-contact-open]')) show(''); });
    nav.addEventListener('focusin', (event) => { if (event.target.matches(':focus-visible') && folded) { fold(false); size(); } });
    nav.addEventListener('focusout', (event) => { if (event.relatedTarget && !nav.contains(event.relatedTarget)) show(''); });
    nav.addEventListener('keydown', (event) => {
      const trigger = event.target.closest('.tn-row [data-pane]');
      if (event.key === 'ArrowDown' && trigger) {
        event.preventDefault();
        show(trigger.dataset.pane);
        if (open) pane(open).querySelector('a, button').focus();
      } else if (event.key === 'Escape' && open) {
        const k = open;
        const inside = pane(k).contains(document.activeElement);
        show('');
        if (inside) nav.querySelector(`.tn-row [data-pane="${k}"]`).focus();
      }
    });
    document.addEventListener('pointerdown', (event) => { if (open && !nav.contains(event.target)) show(''); });

    const speak = () => {
      const lang = root.lang.startsWith('zh') ? 'zh' : 'en';
      nav.dataset.lang = lang;
      nav.querySelectorAll('[data-en]').forEach((el) => { el.textContent = el.dataset[lang]; });
      measure();
    };
    spy();
    speak();
    new MutationObserver(speak).observe(root, { attributes: true, attributeFilter: ['lang'] });
    addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
