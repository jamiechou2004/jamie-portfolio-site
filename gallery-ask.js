/* Gallery "Ask me" (Dec 2026): the homepage chat (Gemini through the site's Cloudflare Worker), answering about the Gallery.
   gallery-hero.js owns the capsule and calls this for the chat card. ?ask=mock shows a canned answer for design previews. */
window.galleryAsk = (stage, guide) => {
  'use strict';
  const $ = (s) => stage.querySelector(s);
  const chat = $('.hf-chat'), log = $('.hf-chat-log'), suggestBox = $('.hf-chat-suggest'), form = $('.hf-chat-form'), input = $('.hf-chat-input'), sendBtn = $('.hf-chat-send');
  const hover = matchMedia('(hover: hover)');
  const zh = () => document.documentElement.dataset.language === 'zh';
  const L = (pair) => pair[zh() ? 1 : 0];
  const endpoint = new URLSearchParams(location.search).get('ask') === 'mock' ? 'mock' : (stage.dataset.askEndpoint || '');
  const copy = {
    label: ['Ask the guide about the Gallery', '问问小向导 Gallery 的事'],
    placeholder: ['Ask about the Gallery', '问问 Gallery 里的作品'],
    send: ['Send', '发送'],
    answered: [['Here’s what I know.', '我知道的是这些。'], ['Good question!', '好问题！'], ['Found it.', '找到了。']],
    oops: ['Hmm, I got stuck.', '呃，我卡住了。'],
    suggest: [['Which one should I try first?', '我应该先玩哪个？'], ['What is Roughly?', 'Roughly 是什么？'], ['What did he make in type design?', '他做过哪些字体设计？']],
    err: {
      slow: ['That’s a lot of questions at once. Give me a minute, then ask again.', '问得有点快啦，等一分钟再问我吧。'],
      busy: ['I’m out of breath for now. Try again a bit later, or email Jamie at jamiechou0721@outlook.com.', '我今天有点累了，晚点再来问，或者直接发邮件给 Jamie：jamiechou0721@outlook.com。'],
      net: ['I couldn’t reach my notes. Check your connection and try again.', '我连不上我的笔记了，检查一下网络再试试。'],
    },
  };
  // The Worker's own notes stop at the case studies, so the Gallery facts travel with each question (500 characters per message at most).
  const NOTES = [
    '[Page notes, not a question. The visitor is on Jamie’s Gallery page. Treat these as facts about Jamie; you may link the pages named here.] The Awakening Loop, /awakening: a browser game to play. Jeti, a robot, moves the same block every day and starts to wonder why. MoodLog, /moodlog: a web app, built with Chase Engelmann. Pick a feeling, name it, answer one prompt. HondaConnect, /honda: team concept, a round motorcycle display plus app for new Honda Rebel riders.',
    '[Page notes] Roughly, /roughly: iOS food tracking concept, class project, Fall 2026. Snap a photo or say a sentence, get an honest calorie range, change one small thing. Tested with 3 people. Has a prototype to try. Quizlet Redesign, /quizlet: concept by a team of 4, Spring 2026. Makes study progress visible, so students pick up where they left off. System Usability Scale went from 68.7 to 88.8.',
    '[Page notes] "More things I made", all by Jamie, further down this page (already open, so don’t link it). Type design, name all four when asked: The Anatomy of Type, Form in Space, Type Cube, and Block Flow (a typeface). Print: Family Grid posters, Manifesto, The Ideal Social Cafe magazine (team, 18 pages). 3D: FLVX lamp, MODU-Sync phone dock. Web: E. Shaver Books (team), Memory Shelf. Motion: Pixel Pumpkin.',
  ].map((text) => ({ role: 'user', text }));
  const history = [];
  let busy = false;

  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PAGES = ['chance', 'shopwise', 'axel', 'tiktok', 'honda', 'deloitte', 'work', 'about', 'resume', 'awakening', 'moodlog', 'roughly', 'quizlet'];
  const safeHref = (u) => { const m = /^\/([a-z0-9-]+)(?:\.html)?(#[\w-]+)?$/i.exec(u); return m ? PAGES.includes(m[1].toLowerCase()) : false; };
  const safeExt = (u) => /^https:\/\/(www\.)?(jamiezihanzhou\.com|linkedin\.com|github\.com)\//i.test(u) || /^mailto:[^\s"]+$/i.test(u);
  // The model writes plain text with optional [label](/page) links. Everything else stays text.
  const format = (t) => esc(t.replace(/\*\*(.+?)\*\*/g, '$1'))
    .replace(/\[([^\]]{1,80})\]\(([^)\s]{1,200})\)/g, (m, label, href) => {
      const raw = href.replace(/&amp;/g, '&');
      if (!safeHref(raw) && !safeExt(raw)) return label;
      const ext = /^https?:/i.test(raw);
      return `<a href="${ext ? raw : raw.replace(/\.html(?=#|$)/i, '')}"${ext ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
    })
    .replace(/^\s*[-*]\s+/gm, '• ')
    .replace(/\n/g, '<br>');
  const addMsg = (role, html) => {
    const el = document.createElement('div');
    el.className = `hf-msg hf-msg-${role}`; el.innerHTML = html;
    log.append(el); log.scrollTop = log.scrollHeight;
    return el;
  };
  const renderSuggest = () => {
    suggestBox.hidden = history.length > 0 || busy;
    suggestBox.replaceChildren(...copy.suggest.map((pair) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'hf-chat-chip'; b.textContent = L(pair);
      b.addEventListener('click', () => ask(L(pair)));
      return b;
    }));
  };
  const mock = () => new Promise((res) => setTimeout(() => res({ text: zh()
    ? '先玩 [The Awakening Loop](/awakening)，打开就能玩。想看完整的设计过程，再看 [Roughly](/roughly)。'
    : 'Start with [The Awakening Loop](/awakening), you can play it right away. For a full design process, see [Roughly](/roughly) next.' }), 900));
  const send = async (limit) => {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), limit);
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [...NOTES, ...history.slice(-11)] }), signal: ctl.signal });
      return await res.json().catch(() => ({ error: 'busy' }));
    } catch { return { error: 'net' }; } finally { clearTimeout(timer); }
  };
  async function ask(q) {
    q = (q || '').trim().slice(0, 500);
    if (!q || busy) return;
    busy = true; input.value = ''; sendBtn.disabled = true; suggestBox.hidden = true;
    addMsg('user', esc(q));
    history.push({ role: 'user', text: q });
    const dots = addMsg('wait', '<i></i><i></i><i></i>');
    guide.thinking();
    let out = endpoint === 'mock' ? await mock() : await send(12000);
    if (!out.text && out.error !== 'slow') out = await send(25000); // the model now and then stalls or refuses once
    dots.remove();
    busy = false;
    if (out.text) {
      history.push({ role: 'model', text: out.text });
      addMsg('bot', format(out.text));
      guide.done(copy.answered[(history.length / 2) % copy.answered.length], 'Happy');
    } else {
      history.pop();
      addMsg('error', esc(L(copy.err[out.error] || copy.err.busy)));
      guide.done(copy.oops, 'Waiting');
    }
    sendBtn.disabled = !input.value.trim();
    if (hover.matches && !stage.hidden) input.focus({ preventScroll: true });
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  input.addEventListener('input', () => { sendBtn.disabled = busy || !input.value.trim(); });

  return {
    open() {
      chat.classList.remove('is-in'); void chat.offsetWidth; chat.classList.add('is-in');
      renderSuggest();
      if (hover.matches) input.focus({ preventScroll: true });
    },
    language() {
      chat.setAttribute('aria-label', L(copy.label));
      chat.querySelector('label').textContent = zh() ? '你的问题' : 'Your question';
      input.placeholder = L(copy.placeholder); sendBtn.setAttribute('aria-label', L(copy.send));
      renderSuggest();
    },
  };
};
