/* Guide chat answers (Dec 2026): one place that turns the model's reply into a message for every "Ask" chat
   (homepage, /work, /resume, Gallery). The sentence stays plain text; every page it points to becomes a button
   under it, because visitors didn't notice underlined words were clickable. chat-travel.js plays the page change. */
(() => {
  'use strict';
  const PAGES = { // page: [button EN, button 中文, how a reply names it (used when it forgets to link)]
    chance: ['Chance AI', 'Chance AI', /\bChance AI\b/], shopwise: ['Shopwise', 'Shopwise', /\bShopwise\b/], axel: ['Axel', 'Axel', /\bAxel\b/],
    tiktok: ['TikTok Local Dining', 'TikTok 本地餐饮', /\bTikTok\b/], honda: ['HondaConnect', 'HondaConnect', /\bHondaConnect\b/],
    awakening: ['The Awakening Loop', 'The Awakening Loop', /\bAwakening Loop\b/], moodlog: ['MoodLog', 'MoodLog', /\bMoodLog\b/i],
    roughly: ['Roughly', 'Roughly', /\bRoughly\b(?=[^a-z]*(?:[A-Z(,.]|is\b|$))/], quizlet: ['Quizlet Redesign', 'Quizlet Redesign', /\bQuizlet\b/],
    resume: ['Resume', '简历', /\bR[eé]sum[eé]\b|\brésumé\b|简历/], work: ['All work', '全部作品'], about: ['About Jamie', '关于 Jamie'], lab: ['Gallery', 'Gallery'],
  };
  const MAIL = 'jamiechou0721@outlook.com';
  const PLAIN = { work: ['the Work page', '作品页'], about: ['the About page', '关于页'] }; // for replies that print a file name
  const MAX = 3, ENOUGH = 2;
  // Apple-style chevron, drawn here: SF Symbols themselves may not be used on websites.
  const ARROW = '<svg aria-hidden="true" viewBox="0 0 8 14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M1.3 1.5 6.7 7l-5.4 5.5"/></svg>';
  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  window.chatAnswer = (reply) => {
    const zh = /[\u4e00-\u9fff]/.test(reply) ? 1 : 0;
    const here = location.pathname.replace(/^\/|\.html$|\/$/g, '') || 'home';
    const buttons = new Map();
    const addPage = (page, hash = '') => { if (page !== here && !buttons.has(page)) buttons.set(page, { href: `/${page}${hash}`, label: PAGES[page][zh] }); };
    const addMail = () => buttons.set('mail', { href: `mailto:${MAIL}`, label: zh ? '发邮件给 Jamie' : 'Email Jamie' });

    // Only known pages, Jamie's own mail, LinkedIn and GitHub can become a button. Anything else stays text.
    const link = (label, url) => {
      const m = /^(?:https:\/\/(?:www\.)?jamiezihanzhou\.com)?\/([a-z0-9-]+)(?:\.html)?(#[\w-]+)?$/i.exec(url);
      const page = /^r[eé]sum[eé]$/i.test(label) ? 'resume' : m && m[1].toLowerCase();
      if (page && Object.hasOwn(PAGES, page)) {
        addPage(page, m && m[2]);
        return /\.html\b|^\//i.test(label) ? (PLAIN[page] || PAGES[page])[zh] : label;
      }
      if (url.toLowerCase() === `mailto:${MAIL}`) addMail();
      const ext = /^https:\/\/(?:www\.)?(linkedin|github)\.com\//i.exec(url);
      if (ext) { const name = ext[1].toLowerCase(); buttons.set(name, { href: url, label: name === 'github' ? 'GitHub' : 'LinkedIn', ext: true }); }
      return label;
    };
    const text = reply.replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\[([a-z-]+)\.html\](?!\()/gi, '[$1.html](/$1)')
      .replace(/\[([^\]]{1,80})\]\(([^)\s]{1,200})\)/g, (_, label, url) => link(label, url)).replace(/\bthe the\b/gi, 'the');

    // The reply named a project (or the mail address) without linking it: still offer the way in.
    if (text.includes(MAIL)) addMail();
    Object.keys(PAGES).filter((p) => PAGES[p][2]).map((p) => [p, text.search(PAGES[p][2])]).filter(([, at]) => at >= 0).sort((a, b) => a[1] - b[1])
      .forEach(([p]) => { if (buttons.size < ENOUGH) addPage(p); });
    // Nothing to point at: every answer still ends with a next step. Job questions get the resume and mail.
    if (!buttons.size) {
      if (/\broles?\b|\bhir(?:e|ing)\b|\bfull-time\b|全职|岗位|求职|招聘/i.test(text)) { addPage('resume'); addMail(); } else { addPage('about'); addPage('work'); }
    }

    const html = esc(text).replace(/^\s*[-*]\s+/gm, '• ').replace(/\n/g, '<br>');
    const row = [...buttons.values()].slice(0, MAX)
      .map((b) => `<a class="hf-chat-link" href="${esc(b.href)}"${b.ext ? ' target="_blank" rel="noopener"' : ''}>${b.label}${ARROW}</a>`).join('');
    return row ? `${html}<div class="hf-chat-links">${row}</div>` : html;
  };
})();
