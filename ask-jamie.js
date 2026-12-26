/* Work page "Ask about Jamie" guide (Dec 2026).
   Same chat as the homepage "Ask me" (Gemini through the site's Cloudflare Worker), opened from a small guide
   next to the "Product design" heading. ?ask=mock shows canned answers for design previews. */
(() => {
  'use strict';
  const root = document.querySelector('.aj');
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const cap = $('.aj-capsule'), talk = $('.aj-talk'), line = $('.aj-line'), text = $('.aj-text'), closeBtn = $('.aj-close');
  const actor = $('.gg-character'), chat = $('.aj-chat'), log = $('.hf-chat-log'), suggestBox = $('.hf-chat-suggest');
  const form = $('.hf-chat-form'), input = $('.hf-chat-input'), sendBtn = $('.hf-chat-send'), status = $('.aj-status');
  const fx = () => window.GalleryGuideEffects || { set(a, s) { a.dataset.state = s; }, gaze() {}, resetGaze() {} };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover)');
  const zh = () => document.documentElement.dataset.language === 'zh';
  const L = (pair) => pair[zh() ? 1 : 0];
  const endpoint = new URLSearchParams(location.search).get('ask') === 'mock' ? 'mock' : (root.dataset.askEndpoint || '');

  const copy = {
    idle: ['Ask about Jamie', '问问 Jamie 的事'],
    hello: ['Ask me anything!', '尽管问我！'],
    answered: [['Here’s what I know.', '我知道的是这些。'], ['Good question!', '好问题！'], ['Found it.', '找到了。']],
    oops: ['Hmm, I got stuck.', '呃，我卡住了。'],
    placeholder: ['Ask about Jamie', '问问 Jamie 的事'],
    send: ['Send', '发送'], close: ['Close', '收起'], open: ['Ask the guide about Jamie', '问问小向导关于 Jamie 的事'],
    suggest: [['Which project should I see first?', '我应该先看哪个项目？'], ['What did Jamie ship at Chance AI?', 'Jamie 在 Chance AI 做了什么？'], ['Is Jamie open to new roles?', 'Jamie 在找工作吗？']],
    err: {
      slow: ['That’s a lot of questions at once. Give me a minute, then ask again.', '问得有点快啦，等一分钟再问我吧。'],
      busy: ['I’m out of breath for now. Try again a bit later, or email Jamie at jamiechou0721@outlook.com.', '我今天有点累了，晚点再来问，或者直接发邮件给 Jamie：jamiechou0721@outlook.com。'],
      net: ['I couldn’t reach my notes. Check your connection and try again.', '我连不上我的笔记了，检查一下网络再试试。'],
    },
  };
  // a page can point the guide at what is being read (see resume.js): its label becomes a question, the chips follow
  let topic = null;
  const asked = new Set();
  const isNew = (p) => !asked.has(p[0]) && !asked.has(p[1]);
  const idle = () => (topic ? topic.suggest.find(isNew) || topic.suggest[0] : copy.idle);
  let open = false, current = copy.idle, busy = false;
  const history = [];
  const mood = (s) => fx().set(actor, s);

  function say(pair, wipe = true) {
    current = pair;
    root.classList.remove('is-typing');
    text.textContent = L(pair);
    if (wipe && !reduce.matches) { line.classList.remove('is-writing'); void line.offsetWidth; line.classList.add('is-writing'); }
  }
  function squash() { if (reduce.matches) return; cap.classList.remove('is-squash'); void cap.offsetWidth; cap.classList.add('is-squash'); }

  function setOpen(next, { focus = true } = {}) {
    if (next === open) return;
    open = next; root.dataset.open = String(open);
    talk.setAttribute('aria-expanded', String(open));
    if (open) {
      chat.hidden = false; chat.classList.remove('is-in'); void chat.offsetWidth; chat.classList.add('is-in');
      squash(); mood('Curious');
      if (!busy) say(history.length ? current : copy.hello);
      renderSuggest();
      if (focus && hover.matches) input.focus({ preventScroll: true });
      status.textContent = L(copy.hello);
    } else {
      chat.hidden = true; mood('Waiting'); fx().resetGaze(actor);
      if (!busy) say(idle(), false);
      if (focus) talk.focus({ preventScroll: true });
    }
  }
  talk.addEventListener('click', () => {
    if (open) return setOpen(false);
    const q = topic && !busy ? L(idle()) : '';
    setOpen(true);
    if (q) ask(q); // the label was a question, so clicking it asks it
  });
  actor.addEventListener('click', () => { if (!open) setOpen(true); else { squash(); mood('Happy'); setTimeout(() => open && mood('Curious'), 900); } });
  closeBtn.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) setOpen(false); });
  document.addEventListener('pointerdown', (e) => { if (open && !root.dataset.stay && !root.contains(e.target)) setOpen(false, { focus: false }); });

  // the guide looks at the pointer while you're near it
  cap.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') fx().gaze(actor, e.clientX, e.clientY); });
  cap.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch' && !open) mood('Happy'); });
  cap.addEventListener('pointerleave', () => { fx().resetGaze(actor); if (!open) mood('Waiting'); });

  function renderSuggest() {
    const list = topic ? topic.suggest.filter(isNew).slice(0, history.length ? 2 : 3) : copy.suggest;
    suggestBox.hidden = busy || !list.length || (!topic && history.length > 0);
    suggestBox.replaceChildren(...list.map((pair) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'hf-chat-chip'; b.textContent = L(pair);
      b.addEventListener('click', () => ask(L(pair)));
      return b;
    }));
  }
  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PAGES = ['chance', 'shopwise', 'axel', 'tiktok', 'honda', 'work', 'about', 'resume', 'lab', 'awakening', 'moodlog'];
  const safeHref = (u) => { const m = /^\/([a-z0-9-]+)(?:\.html)?(#[\w-]+)?$/i.exec(u); return m ? PAGES.includes(m[1]) : false; };
  const safeExt = (u) => /^https:\/\/(www\.)?(jamiezihanzhou\.com|linkedin\.com|github\.com)\//i.test(u) || /^mailto:[^\s"]+$/i.test(u);
  const format = (t) => esc(t.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([a-z-]+)\.html\](?!\()/gi, '[$1](/$1)'))
    .replace(/\[([^\]]{1,80})\]\(([^)\s]{1,200})\)/g, (m, label, href) => {
      const raw = /^r[eé]sum[eé]$/i.test(label) ? '/resume' : href.replace(/&amp;/g, '&');
      if (!safeHref(raw) && !safeExt(raw)) return label;
      const ext = /^https?:/i.test(raw);
      return `<a href="${ext ? raw : raw.replace(/\.html(?=#|$)/i, '')}"${ext ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
    })
    .replace(/^\s*[-*]\s+/gm, '• ')
    .replace(/\n/g, '<br>');
  const addMsg = (role, html) => {
    const el = document.createElement('div');
    el.className = `hf-msg hf-msg-${role}`; el.innerHTML = html;
    log.append(el); log.hidden = false; log.scrollTop = log.scrollHeight;
    return el;
  };
  const mockAnswer = () => new Promise((res) => setTimeout(() => res({ text: zh()
    ? '先看 [Chance AI](/chance)：这是 Jamie 做的消费级 AI 产品，最能体现 Jamie 怎么把 AI 回答变得好懂、能行动。想看系统和流程的话，再看 [Axel](/axel)。'
    : 'Start with [Chance AI](/chance). It’s Jamie’s consumer AI work and shows best how Jamie makes AI answers easy to act on. For systems and workflows, see [Axel](/axel) next.' }), 1100));

  async function send(limit) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), limit);
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-16) }), signal: ctl.signal });
      return await res.json().catch(() => ({ error: 'busy' }));
    } catch { return { error: 'net' }; } finally { clearTimeout(timer); }
  }

  async function ask(q) {
    q = (q || '').trim().slice(0, 500);
    if (!q || busy) return;
    busy = true; input.value = ''; sendBtn.disabled = true; suggestBox.hidden = true;
    addMsg('user', esc(q));
    history.push({ role: 'user', text: q }); asked.add(q);
    const dots = addMsg('wait', '<i></i><i></i><i></i>');
    root.classList.add('is-typing'); mood('Curious');
    let out;
    try {
      if (endpoint === 'mock') out = await mockAnswer(q);
      else if (!endpoint) out = { error: 'busy' };
      else {
        out = await send(12000);
        if (!out.text && out.error !== 'slow') out = await send(25000); // the model now and then stalls or refuses once
      }
    } catch { out = { error: 'net' }; }
    dots.remove();
    busy = false;
    if (out && out.text) {
      history.push({ role: 'model', text: out.text });
      addMsg('bot', format(out.text));
      mood('Happy'); say(copy.answered[history.length % copy.answered.length]);
      if (topic) { renderSuggest(); log.scrollTop = log.scrollHeight; }
    } else {
      history.pop(); asked.delete(q);
      addMsg('error', esc(L(copy.err[out && copy.err[out.error] ? out.error : 'busy'])));
      mood('Waiting'); say(copy.oops);
    }
    sendBtn.disabled = !input.value.trim();
    if (open && hover.matches) input.focus({ preventScroll: true });
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  input.addEventListener('input', () => { sendBtn.disabled = busy || !input.value.trim(); });

  // a one-time hello the first time the heading is on screen; after that only the guide shows (hover reveals the label)
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      setTimeout(() => {
        if (open) return;
        root.dataset.peek = 'true'; mood('Happy'); say(idle());
        setTimeout(() => { delete root.dataset.peek; if (!open) mood('Waiting'); }, 2600);
      }, 900);
    });
    io.observe(root);
  }

  // idle: now and then the floating guide plays with a little block, right where it stands
  if (!reduce.matches) {
    let hovering = false, playTimer = null;
    root.addEventListener('pointerenter', () => { hovering = true; });
    root.addEventListener('pointerleave', () => { hovering = false; });
    const play = () => {
      playTimer = setTimeout(play, 7000 + Math.random() * 5000);
      if (open || busy || hovering || document.hidden || root.dataset.peek) return;
      const r = root.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      root.classList.remove('is-playing'); void root.offsetWidth; root.classList.add('is-playing');
      mood('Happy');
      setTimeout(() => { root.classList.remove('is-playing'); if (!open && !hovering) mood('Waiting'); }, 1900);
    };
    playTimer = setTimeout(play, 5200);
  }

  const language = () => {
    text.textContent = L(current);
    input.placeholder = L(copy.placeholder);
    sendBtn.setAttribute('aria-label', L(copy.send));
    closeBtn.setAttribute('aria-label', L(copy.close));
    talk.setAttribute('aria-label', open ? L(current) : L(copy.open));
    if (!suggestBox.hidden) renderSuggest();
  };
  new MutationObserver(language).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
  language(); renderSuggest();
  root.askGuide = {
    setTopic(next) {
      if (next === topic) return;
      topic = next;
      if (!open && !busy) say(idle());
      if (!busy) renderSuggest();
    },
  };
})();
