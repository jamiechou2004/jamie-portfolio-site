/* Christmas dress-up (Dec 2026): a Santa hat on the logo, the tab icon and the guide. Loaded in <head>, before anything draws.
   It takes itself off after LAST_DAY; ?xmas=1 / ?xmas=0 forces it on or off for one page view. Styles: xmas.css.
   To remove for good: delete this file, xmas.css and assets/xmas, and the two tags in every page's <head>. */
(() => {
  // THE Christmas switch. false turns all of it off at once, on every page: lights, hats, the pixel house before the homepage,
  // the couch guide on the homepage, the About portrait, and the TV and the jelly game on About (about.html takes those two out). Everything waits for html.xmas, which only this file sets.
  const CHRISTMAS = false; // taken down December 29, 2026
  if (!CHRISTMAS) return;
  const LAST_DAY = new Date(2027, 0, 2); // off from January 2, in the visitor's own time zone
  const ask = new URLSearchParams(location.search).get('xmas');
  if (ask === '0' || (ask !== '1' && new Date() >= LAST_DAY)) return;
  const root = document.documentElement;
  root.classList.add('xmas');

  const NS = 'http://www.w3.org/2000/svg';
  // The drawn guides are pictures inside an SVG; the hat is one more picture in the same place.
  // A guide in a hard hat ("still building") keeps it, except the one in the dock, whose hard hat only shows sometimes.
  const dress = () => {
    for (const guide of document.querySelectorAll('svg image[href*="guide/toy/stand.webp"]:not([data-xmas])')) {
      guide.dataset.xmas = '';
      const svg = guide.closest('svg');
      if (svg.querySelector('image[href*="guide/toy/hat.webp"]') && !svg.querySelector('.sd-hat')) continue;
      const hat = document.createElementNS(NS, 'image');
      hat.setAttribute('href', '/assets/xmas/hat.webp?v=1');
      hat.setAttribute('x', Number(guide.getAttribute('x')) + HAT.x);
      hat.setAttribute('y', Number(guide.getAttribute('y')) + HAT.y);
      hat.setAttribute('width', HAT.w); hat.setAttribute('height', HAT.h);
      guide.after(hat);
      svg.style.overflow = 'visible';
    }
    // The big hello: the name wears one too, on the dot of its "i". The word stays whole, so it is still read as one.
    for (const title of document.querySelectorAll(':is(.hf-hello, .ah-hello):not(:has(.xmas-name))')) {
      const text = [...title.childNodes].find(n => n.nodeType === 3 && n.data.includes('Jamie'));
      if (!text) continue;
      const name = document.createElement('span');
      name.className = 'xmas-name';
      name.style.setProperty('font-family', 'inherit', 'important'); // the site forces its text font on every span
      const word = text.splitText(text.data.indexOf('Jamie'));
      word.splitText(5); word.replaceWith(name); name.append(word);
    }
    // One string along the top of the page; phones have a frosted header there, so theirs hangs inside it, behind the logo and buttons.
    for (const top of [document.body, document.querySelector('body > .site-header')]) {
      if (!top || top.querySelector(':scope > .xmas-lights')) continue;
      const lights = document.createElement('div');
      lights.className = 'xmas-lights'; lights.setAttribute('aria-hidden', 'true');
      top.append(lights);
    }
    const icon = document.querySelector('link[rel=icon]:not([data-xmas])');
    if (icon) { icon.dataset.xmas = ''; icon.href = '/assets/xmas/favicon.svg?v=1'; }
  };
  const HAT = { x: 43, y: -25, w: 99, h: 76 }; // where the hat sits in the guide's 160 x 160 box
  dress();
  new MutationObserver(dress).observe(root, { childList: true, subtree: true });
})();
