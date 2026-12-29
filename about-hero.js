/* About hero (Nov 28 2026): hand-drawn marks on the lede + the résumé capsule.
   Tap the capsule and the guide takes you to the résumé (guide-eyes.js). */
(() => {
  'use strict';
  const intro = document.querySelector('.ab-intro');
  if (!intro) return;
  const zh = () => document.documentElement.dataset.language === 'zh';
  const L = (p) => p[zh() ? 1 : 0];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const h1 = intro.querySelector('h1'), lede = intro.querySelector('.ab-lede');
  const cap = intro.querySelector('.ah-cap'), line = cap && cap.querySelector('.ah-line'), text = cap && cap.querySelector('.ah-text');
  const actor = cap && cap.querySelector('.gg-character');
  const fx = window.GalleryGuideEffects || { set(a, s) { a.dataset.state = s; }, gaze() {}, resetGaze() {} };
  const copy = { idle: ['See my résumé', '看看我的简历'], go: ['On my way!', '这就带你去！'], to: ['Taking you to', '小向导带你去'], dest: ['Résumé', '简历'] };
  let busy = false;

  const language = () => {
    h1.innerHTML = zh() ? '你好，<br>我是 Jamie<span class="ah-dot">。</span>' : 'Hello,<br>I’m Jamie<span class="ah-dot">.</span>';
    const complex = `<span class="ah-mark ah-mark-complex">${zh() ? '复杂的系统' : 'complex systems'}<svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M150 8C110 1 40 3 14 18 -4 30 12 50 70 54s118-4 124-22C199 16 160 6 120 7"/></svg></span>`;
    const simple = `<span class="ah-mark ah-mark-simple">${zh() ? '简单好用' : 'feel simple'}<svg viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 9c14-5 25 3 39-1s24-5 38-1 22 3 37-2"/></svg></span>`;
    lede.innerHTML = zh() ? `我是产品设计师，擅长把${complex}变得${simple}。` : `I’m a product designer who makes ${complex} ${simple}.`;
    if (cap && !busy) text.textContent = L(copy.idle);
  };
  new MutationObserver(language).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
  language();
  if (!cap) return;


  cap.addEventListener('pointerenter', () => { if (!busy) fx.set(actor, 'Curious'); });
  cap.addEventListener('pointerleave', () => { if (!busy) { fx.set(actor, 'Waiting'); fx.resetGaze(actor); } });

  cap.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (busy) return;
    busy = true;
    if (reduce.matches) { location.href = cap.href; return; }
    window.guideEyes.go(cap.href, actor);
  });
  addEventListener('guide-eyes-back', () => { busy = false; });
  // eyes follow the pointer around the hero
  intro.addEventListener('pointermove', (e) => { if (!busy) fx.gaze(actor, e.clientX, e.clientY); });
})();
