/* Guide chat links travel (Dec 2026): a page link inside an "Ask" chat answer plays the homepage "Let's go"
   transition — the chat card lifts and grows into the next page while the guide hops on and rides along.
   Used by the homepage "Ask me" chat and the /work "Ask about Jamie" chat. hf-arrive.js plays the arrival. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const zh = () => document.documentElement.dataset.language === 'zh';
  const NAMES = { chance: ['Chance AI', 'Chance AI'], shopwise: ['Shopwise', 'Shopwise'], axel: ['Axel', 'Axel'], tiktok: ['TikTok Local Dining', 'TikTok 本地餐饮'],
    honda: ['HondaConnect', 'HondaConnect'], deloitte: ['Deloitte × SCADpro', 'Deloitte × SCADpro'], work: ['Work', '作品'], about: ['About', '关于我'],
    lab: ['Gallery', 'Gallery'], awakening: ['Awakening', 'Awakening'], moodlog: ['Moodlog', 'Moodlog'], roughly: ['Roughly', 'Roughly'], quizlet: ['Quizlet Redesign', 'Quizlet Redesign'] };
  let going = false;

  document.addEventListener('click', (e) => {
    const a = e.target instanceof Element && e.target.closest('.hf-chat .hf-msg-bot a[href^="/"]');
    if (!a || going || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduce.matches) return;
    const m = /^\/([a-z0-9-]+)/i.exec(a.getAttribute('href'));
    const name = m && NAMES[m[1].toLowerCase()];
    if (!name) return;
    const chat = a.closest('.hf-chat'), owner = chat.closest('.aj, .hf') || document;
    const actor = owner.querySelector('.gg-character');
    if (!actor) return;
    e.preventDefault(); e.stopPropagation(); going = true;
    go(a.href, chat, actor, name[zh() ? 1 : 0]);
  }, true); // capture: runs before the site's generic page-leave handler

  function go(href, chat, actor, title) {
    // the site zooms on very wide windows (polish.css): convert to CSS px inside the zoomed page
    const z = document.documentElement.currentCSSZoom || 1;
    const box = (el) => { const b = el.getBoundingClientRect(); return { left: b.left / z, top: b.top / z, right: b.right / z, width: b.width / z, height: b.height / z }; };
    const W = innerWidth / z, H = innerHeight / z, r = box(chat), av = box(actor.closest('.aj-avatar, .hf-avatar') || actor);
    const ov = document.createElement('div');
    ov.className = 'hf-travel hf-travel-d';
    ov.innerHTML = '<div class="hf-travel-veil"></div><div class="hf-sheet"></div><div class="hf-travel-label"><span></span><strong></strong><span class="hf-travel-dots"><i></i><i></i><i></i></span></div>';
    ov.querySelector('.hf-travel-label span').textContent = zh() ? '小向导带你去' : 'Taking you to';
    ov.querySelector('.hf-travel-label strong').textContent = title;
    const sheet = ov.querySelector('.hf-sheet'), label = ov.querySelector('.hf-travel-label');
    Object.assign(sheet.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    const copy = chat.cloneNode(true); copy.removeAttribute('id'); copy.classList.remove('is-in');
    Object.assign(copy.style, { position: 'static', width: '100%', height: '100%', margin: '0', boxShadow: 'none', border: '0', animation: 'none' });
    copy.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    copy.querySelectorAll('label, .aj-sr, .hf-sr').forEach((n) => n.remove()); // screen-reader labels lose their hiding rule outside the page
    // keep the chat's own sizing rules (the /work chat uses smaller type than the homepage one)
    let holder = copy;
    if (chat.closest('.aj')) { holder = document.createElement('div'); holder.className = 'aj'; holder.style.cssText = 'display:block;width:100%;height:100%'; holder.append(copy); }
    sheet.append(holder);
    const g = actor.cloneNode(true); g.tabIndex = -1; g.setAttribute('aria-hidden', 'true'); g.dataset.state = 'Happy'; g.className = 'gg-character hf-travel-guide';
    g.style.cssText = ''; // drop the small-avatar placement; the overlay positions it
    ov.append(g); document.body.append(ov);
    actor.style.visibility = 'hidden'; chat.style.visibility = 'hidden';
    ov.querySelector('.hf-travel-veil').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'forwards' });
    const size = 160, s0 = av.width / size * 1.25, s1 = .7;
    const pos = (x, y, sc, extra = '') => `translate(${x - size / 2}px, ${y - size / 2}px) scale(${sc}) ${extra}`;
    const sx = av.left + av.width / 2, sy = av.top + av.height / 2;
    const perch = { x: Math.min(r.right - 70, W - 60), y: r.top - 36 };
    g.animate([
      { transform: pos(sx, sy, s0) },
      { transform: pos((sx + perch.x) / 2, Math.min(sy, perch.y) - 90, s1 * .8, 'rotate(8deg)'), offset: .5 },
      { transform: pos(perch.x, perch.y, s1, 'scale(1.12,.86)'), offset: .85 },
      { transform: pos(perch.x, perch.y, s1) },
    ], { duration: 650, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards' }).finished.then(() => {
      sheet.animate([{ transform: 'none' }, { transform: 'translateY(6px) scale(.99)' }, { transform: 'none' }], { duration: 260 });
      setTimeout(() => {
        const sc = Math.max(W / r.width, H / r.height) * 1.05;
        sheet.animate([{ transform: 'none', borderRadius: '28px' }, { transform: `translate(${W / 2 - r.left - r.width / 2}px, ${H / 2 - r.top - r.height / 2}px) scale(${sc})`, borderRadius: '0px' }],
          { duration: 750, easing: 'cubic-bezier(.7,0,.25,1)', fill: 'forwards' });
        holder.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
        g.animate([{ transform: pos(perch.x, perch.y, s1) }, { transform: pos(W / 2, H / 2 - 120, 1, 'rotate(-6deg)'), offset: .6 }, { transform: pos(W / 2, H / 2 - 90, 1) }],
          { duration: 750, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards' });
        setTimeout(() => { label.style.top = `${H / 2 - 10}px`; label.classList.add('is-on'); g.dataset.state = 'Guiding'; }, 650);
        try { sessionStorage.setItem('hf-arrive', String(Date.now())); } catch {}
        setTimeout(() => { location.href = href; }, 1600);
      }, 240);
    }).catch(() => { location.href = href; });
    addEventListener('pageshow', (ev) => { if (ev.persisted) { ov.remove(); actor.style.visibility = ''; chat.style.visibility = ''; going = false; } }, { once: true });
  }
})();
