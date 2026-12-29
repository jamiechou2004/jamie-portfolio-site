/* Top nav (Dec 2026): one glass capsule at the top centre. Replaces the left rail on Home, Work, About, Gallery and Resume,
   so the page itself sits in the middle of the screen.
   One black shape is the whole feedback: it rests on the page you are on (on Home there is none), glides to whatever you point at,
   and turns the words white exactly where it passes. It is a second, white-on-black copy of the row (.tn-ink), clipped to that shape.
   Pointing at a word also opens the capsule downwards and answers it: the projects, who Jamie is, the résumé facts, how to reach him.
   Scrolling down folds it to logo + where you are; scrolling up or pointing at it unfolds it.
   Loaded in <head> so the old rail never flashes. Phones keep the site header. Styles: top-nav.css. */
(() => {
  const root = document.documentElement;
  // The left rail is kept (Jamie, 2026-12-29): open any main page with ?nav=rail to use it for this tab, ?nav=top to come back.
  const ask = new URLSearchParams(location.search).get('nav');
  let old = ask === 'rail';
  try {
    if (ask) sessionStorage.setItem('nav', ask);
    old = sessionStorage.getItem('nav') === 'rail';
  } catch (_) { /* works without storage, one page at a time */ }
  if (old) return;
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
    about: `<a class="tn-who" href="/about"><span class="tn-me"></span><span class="tn-words"><b>${t('I’m a product designer who makes complex systems feel simple.', '我是产品设计师，擅长把复杂的系统变得简单好用。')}</b>${t('UX Design at SCAD, graduating 2027', 'SCAD 用户体验设计，2027 年毕业')}</span></a>`,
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
        <a class="tn-home" href="/" aria-label="Home"${here === 'home' ? ' aria-current="page"' : ''}><img src="${BASE}assets/identity/r2-ribbon.svg" alt="" width="29" height="30"></a>
        ${LINKS.map(([k, en, zh]) => `<a class="tn-link" data-pane="${k}" href="/${k}"${k === here ? ' aria-current="page"' : ''}>${t(en, zh)}</a>`).join('')}
        <button class="tn-link tn-mail" data-pane="mail" type="button" aria-expanded="false">${t('Contact', '联系')}</button>
      </div>
      <div class="tn-ink" aria-hidden="true"></div>
      <div class="tn-panes">${ORDER.map((k) => `<div class="tn-pane" id="tn-${k}" inert>${PANES[k]}</div>`).join('')}</div>`;
    (document.querySelector('.skip-link') || document.body.firstElementChild).after(nav);

    const row = nav.querySelector('.tn-row');
    // The copy only shows; it takes no pointer, no focus, and no hooks.
    const ink = nav.querySelector('.tn-ink');
    ink.append(...[...row.children].map((el) => {
      const copy = document.createElement('span');
      copy.className = el.className;
      if (!el.matches('.tn-home')) copy.innerHTML = el.innerHTML;
      return copy;
    }));
    const inkLinks = [...ink.querySelectorAll('.tn-link')];
    const links = [...row.querySelectorAll('.tn-link')];
    const mail = nav.querySelector('.tn-mail');
    const canHover = matchMedia('(hover: hover) and (min-width: 821px)');
    const pane = (k) => nav.querySelector(`#tn-${k}`);
    let open = '';
    let folded = false;
    let timer = 0;
    let full = 0;
    let aim = ''; // the trigger under the pointer or the keyboard focus

    // Offsets, not client rects: they ignore the page zoom used on large screens.
    // Where the black shape goes. The row's final widths are known, so it moves with the fold instead of after it.
    const slide = () => {
      const spot = links.find((a) => a.matches('.is-spot'))?.dataset.pane;
      const rest = links.some((a) => a.dataset.pane === here) ? here : folded && spot ? spot : '';
      const to = aim || open || rest;
      let x = parseFloat(getComputedStyle(row).paddingLeft) + row.firstElementChild.offsetWidth;
      let w = 0;
      for (const a of links) {
        const wide = folded && !a.matches('.is-spot') ? 0 : a.wide;
        if (a.dataset.pane === to && wide) { w = wide; break; }
        x += wide;
      }
      ink.classList.toggle('is-away', !w);
      if (!w) { nav.dataset.shape = ''; return; } // Home: it fades out where it was
      // Coming from nowhere it appears in place; only between words does it glide.
      if (nav.dataset.shape !== 'on') { ink.style.transition = 'opacity .16s'; requestAnimationFrame(() => requestAnimationFrame(() => { ink.style.transition = ''; })); }
      const total = folded ? full - links.reduce((sum, a) => sum + (a.matches('.is-spot') ? 0 : a.wide), 0) : full;
      nav.dataset.shape = 'on';
      ink.style.clipPath = `inset(6px ${total - x - w}px 6px ${x}px round 22px)`;
    };
    const size = () => {
      const spot = links.find((a) => a.matches('.is-spot'));
      const small = spot ? full - links.reduce((sum, a) => sum + (a === spot ? 0 : a.wide), 0) : full;
      const box = open && pane(open);
      nav.style.width = `${box ? Math.max(box.offsetWidth, full) : folded ? small : full}px`;
      nav.style.height = `${row.offsetHeight + (box ? box.offsetHeight : 0)}px`;
      slide();
    };
    const measure = () => {
      nav.classList.add('is-measuring');
      links.forEach((a) => { a.wide = a.offsetWidth; });
      full = Math.ceil([...row.children].reduce((sum, el) => sum + el.offsetWidth + parseFloat(getComputedStyle(el).marginLeft), 0) + 2 * parseFloat(getComputedStyle(row).paddingLeft));
      [...links, ...inkLinks].forEach((a, i) => a.style.setProperty('--w', `${links[i % links.length].wide}px`));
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
      links.forEach((a, i) => [a, inkLinks[i]].forEach((el) => el.classList.toggle('is-spot', a.dataset.pane === key)));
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
      fold(y > 140 && down && !nav.matches(':hover') && !nav.querySelector(':focus-visible') || folded && down);
      size();
    }, { passive: true });

    // Unfolding slides other words under a pointer that hasn't moved. Until it settles nothing opens and nothing can be clicked;
    // after that the first real move counts.
    let still = 0;
    const point = (event) => {
      if (event.pointerType === 'touch' || !canHover.matches) return;
      if (folded) {
        still = performance.now() + 450;
        aim = '';
        fold(false);
        size();
        return;
      }
      if (performance.now() < still) return;
      if (event.type === 'pointermove') {
        if (!still) return;
        still = 0;
      } else if (still) return;
      clearTimeout(timer);
      const trigger = event.target.closest('.tn-row [data-pane]');
      aim = trigger ? trigger.dataset.pane : event.target.closest('.tn-panes') ? open : '';
      slide();
      // A short wait before the first opening, so crossing the capsule doesn't set it off; then words swap at once.
      if (trigger) after(open ? 40 : 90, () => show(trigger.dataset.pane));
      else if (event.target.closest('.tn-home')) after(140, () => show(''));
    };
    nav.addEventListener('pointerover', point);
    nav.addEventListener('pointermove', point);
    nav.addEventListener('click', (event) => { if (event.detail && performance.now() < still) { event.preventDefault(); event.stopPropagation(); } }, true);
    nav.addEventListener('pointerleave', (event) => { if (event.pointerType === 'touch') return; aim = ''; still = 0; after(200, () => { show(''); slide(); }); });
    // A mouse click on Contact follows a hover that already opened it; touch and keyboard toggle.
    mail.addEventListener('click', (event) => show(open === 'mail' && !(event.detail && canHover.matches) ? '' : 'mail'));
    nav.addEventListener('click', (event) => { if (event.target.closest('[data-contact-open]')) show(''); });
    nav.addEventListener('focusin', (event) => {
      if (!event.target.matches(':focus-visible')) return;
      if (folded) fold(false);
      aim = event.target.closest('.tn-row [data-pane]')?.dataset.pane || open;
      size();
    });
    nav.addEventListener('focusout', (event) => { if (nav.contains(event.relatedTarget)) return; aim = ''; if (event.relatedTarget) show(''); slide(); });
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
