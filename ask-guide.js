/* Work page: a small guide stands on each project cover. Tap it to ask about that project.
   Answers come from the same Gemini proxy as the homepage "Ask me" (ask-worker/). */
(() => {
  'use strict';
  const cards = [...document.querySelectorAll('.wk-grid .hp-project')];
  if (!cards.length) return;
  const params = new URLSearchParams(location.search);
  const ENDPOINT = params.get('ask') === 'mock' ? 'mock' : 'https://ask-jamie.jamiezhou0721.workers.dev';
  const fx = window.GalleryGuideEffects || { set(a, s) { a.dataset.state = s; }, gaze() {}, resetGaze() {}, tap() {} };
  const zh = () => document.documentElement.dataset.language === 'zh';
  const L = (p) => p[zh() ? 1 : 0];
  const hover = matchMedia('(hover: hover)');

  const P = {
    chance: { name: 'Chance AI', ask: [['What did he ship here?', '他在这里做了什么？'], ['What was the hardest part?', '最难的部分是什么？']] },
    shopwise: { name: 'Shopwise', ask: [['Where does the AI stop?', 'AI 在哪里停下来？'], ['What did testing change?', '测试改变了什么？']] },
    axel: { name: 'Axel', ask: [['What did the research find?', '调研发现了什么？'], ['What was his role?', '他负责什么？']] },
    tiktok: { name: 'TikTok Design Test', ask: [['What problem does it solve?', '它解决了什么问题？'], ['How was it validated?', '怎么验证的？']] },
    honda: { name: 'HondaConnect', ask: [['What is Pack Mode?', 'Pack Mode 是什么？'], ['What did Jamie work on?', 'Jamie 负责哪部分？']] },
    deloitte: { name: 'Deloitte × SCADpro', ask: [['What was the brief?', '项目的需求是什么？'], ['What did Jamie design?', 'Jamie 设计了什么？']] },
  };
  const copy = {
    tip: ['Ask me', '问问我'],
    placeholder: ['Ask about this project', '问问这个项目'],
    send: ['Send', '发送'],
    err: {
      slow: ['That’s a lot of questions at once. Give me a minute.', '问得有点快啦，等一分钟再问我吧。'],
      busy: ['I’m out of breath for now. Try again later, or email Jamie at jamiechou0721@outlook.com.', '我有点累了，晚点再来问，或者直接发邮件给 Jamie：jamiechou0721@outlook.com。'],
      net: ['I couldn’t reach my notes. Check your connection and try again.', '我连不上我的笔记了，检查一下网络再试试。'],
    },
  };
  const ICON_CHAT = '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128ZM84,116a12,12,0,1,0,12,12A12,12,0,0,0,84,116Zm88,0a12,12,0,1,0,12,12A12,12,0,0,0,172,116Zm60,12A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z"/></svg>';
  const ICON_UP = '<svg aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';
  const GUIDE = '<span class="gg-character" data-state="Waiting" aria-hidden="true"><span class="gg-shadow"></span><span class="gg-body"></span><span class="gg-eye gg-left"></span><span class="gg-eye gg-right"></span><span class="gg-foot gg-foot-left"></span><span class="gg-foot gg-foot-right"></span><span class="gg-smile"></span><img class="gg-curious" src="assets/guide/curious.svg" width="160" height="160" alt=""><span class="gg-hand"></span><span class="gg-spark s1"></span><span class="gg-spark s2"></span><span class="gg-spark s3"></span><img class="gg-brows" src="assets/guide/brows.svg" width="50" height="14" alt=""></span>';

  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PAGES = ['chance', 'shopwise', 'axel', 'tiktok', 'honda', 'deloitte', 'work', 'about', 'lab', 'awakening', 'moodlog'];
  const okHref = (u) => { const m = /^\/([a-z0-9-]+)(\.html)?(#[\w-]+)?$/i.exec(u); return m ? PAGES.includes(m[1]) : /^https:\/\/(www\.)?(jamiezihanzhou\.com|linkedin\.com|github\.com)\//i.test(u) || /^mailto:[^\s"]+$/i.test(u); };
  const format = (t) => esc(t.replace(/\*\*(.+?)\*\*/g, '$1'))
    .replace(/\[([^\]]{1,80})\]\(([^)\s]{1,200})\)/g, (m, label, href) => {
      const raw = href.replace(/&amp;/g, '&');
      if (!okHref(raw)) return label;
      return `<a href="${raw}"${/^https?:/i.test(raw) ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
    })
    .replace(/^\s*[-*]\s+/gm, '• ').replace(/\n+/g, '<br>');

  let openOne = null;
  const closeAll = () => { if (openOne) openOne.close(); };

  cards.forEach((card) => {
    const href = card.querySelector('.hp-cover')?.getAttribute('href') || '';
    const slug = (/\/?([a-z0-9-]+)(\.html)?$/i.exec(href) || [])[1];
    const p = P[slug];
    if (!p) return;
    const box = document.createElement('div');
    box.className = 'ag'; box.dataset.open = 'false';
    box.innerHTML = `<button type="button" class="ag-btn" aria-expanded="false"><span class="ag-bob">${GUIDE}</span></button><span class="ag-tip" aria-hidden="true">${ICON_CHAT}<span></span></span>
      <div class="ag-pop" role="dialog" hidden><div class="ag-log" role="log" aria-live="polite"></div><div class="ag-chips"></div>
      <form class="ag-form" autocomplete="off"><label class="ag-sr"></label><input class="ag-input" type="text" maxlength="500" enterkeyhint="send"><button class="ag-send" type="submit" disabled>${ICON_UP}</button></form></div>`;
    card.append(box);
    const btn = box.querySelector('.ag-btn'), actor = box.querySelector('.gg-character'), tip = box.querySelector('.ag-tip span');
    const pop = box.querySelector('.ag-pop'), log = box.querySelector('.ag-log'), chips = box.querySelector('.ag-chips');
    const form = box.querySelector('.ag-form'), input = box.querySelector('.ag-input'), send = box.querySelector('.ag-send'), label = box.querySelector('.ag-sr');
    const history = [];
    let busy = false;
    const id = `ag-in-${slug}`; input.id = id; label.htmlFor = id;

    const lang = () => {
      tip.textContent = `${L(copy.tip)} · ${p.name}`;
      btn.setAttribute('aria-label', zh() ? `问问小向导关于 ${p.name}` : `Ask the guide about ${p.name}`);
      pop.setAttribute('aria-label', btn.getAttribute('aria-label'));
      input.placeholder = L(copy.placeholder); send.setAttribute('aria-label', L(copy.send));
      chips.replaceChildren(...p.ask.map((pair) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'ag-chip'; b.textContent = L(pair);
        b.addEventListener('click', () => ask(L(pair))); return b;
      }));
      chips.hidden = history.length > 0;
    };
    const api = {
      open() {
        if (openOne && openOne !== api) openOne.close();
        openOne = api; pop.hidden = false; box.dataset.open = 'true'; btn.setAttribute('aria-expanded', 'true');
        card.style.zIndex = '20'; fx.set(actor, 'Responding'); fx.tap(actor);
        if (hover.matches) input.focus({ preventScroll: true });
      },
      close() {
        pop.hidden = true; box.dataset.open = 'false'; btn.setAttribute('aria-expanded', 'false');
        card.style.zIndex = ''; fx.set(actor, 'Waiting'); fx.resetGaze(actor);
        if (openOne === api) openOne = null;
      },
    };
    const add = (cls, html) => { const el = document.createElement('div'); el.className = `ag-msg ${cls}`; el.innerHTML = html; log.append(el); log.scrollTop = log.scrollHeight; return el; };
    async function ask(q) {
      q = (q || '').trim().slice(0, 500);
      if (!q || busy) return;
      busy = true; input.value = ''; send.disabled = true; chips.hidden = true;
      add('ag-user', esc(q));
      // The first question carries which card the visitor is looking at, so "here" and "this" make sense.
      history.push({ role: 'user', text: history.length ? q : `(I'm looking at the ${p.name} case study card on the Work page.) ${q}` });
      const dots = add('ag-wait', '<i></i><i></i><i></i>');
      fx.set(actor, 'Curious');
      let out;
      try {
        if (ENDPOINT === 'mock') out = await new Promise((r) => setTimeout(() => r({ text: zh() ? `这是 ${p.name} 的示例回答。看看 [案例](/${slug})。` : `This is a sample answer about ${p.name}. See the [case study](/${slug}).` }), 900));
        else {
          const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 25000);
          const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-16) }), signal: ctl.signal });
          clearTimeout(timer);
          out = await res.json().catch(() => ({ error: 'busy' }));
        }
      } catch { out = { error: 'net' }; }
      dots.remove();
      if (out && out.text) { history.push({ role: 'model', text: out.text }); add('ag-bot', format(out.text)); fx.set(actor, 'Happy'); }
      else { history.pop(); add('ag-error', esc(L(copy.err[out && copy.err[out.error] ? out.error : 'busy']))); fx.set(actor, 'Waiting'); }
      busy = false; send.disabled = !input.value.trim();
      if (hover.matches) input.focus({ preventScroll: true });
    }

    btn.addEventListener('click', (e) => { e.stopPropagation(); if (box.dataset.open === 'true') api.close(); else api.open(); });
    pop.addEventListener('click', (e) => e.stopPropagation());
    form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
    input.addEventListener('input', () => { send.disabled = busy || !input.value.trim(); });
    // The guide looks at the pointer while it moves over this card.
    card.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch' && box.dataset.open !== 'true') fx.gaze(actor, e.clientX, e.clientY); });
    card.addEventListener('pointerleave', () => { if (box.dataset.open !== 'true') fx.resetGaze(actor); });
    btn.addEventListener('pointerenter', () => { if (box.dataset.open !== 'true') fx.set(actor, 'Curious'); });
    btn.addEventListener('pointerleave', () => { if (box.dataset.open !== 'true') fx.set(actor, 'Waiting'); });
    new MutationObserver(lang).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
    lang();
  });
  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openOne) { const b = openOne; b.close(); } });
})();
