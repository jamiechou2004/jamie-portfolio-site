/* Homepage line, pixel versions for preview: data-line-pixel on <html>, or ?px=type|i|both|peek */
(() => {
  const line = document.querySelector('.hf-subline');
  if (!line) return;
  const KINDS = ['type', 'i', 'both', 'peek'];
  const asked = document.documentElement.dataset.linePixel || new URLSearchParams(location.search).get('px');
  const kind = KINDS.includes(asked) ? asked : 'both';
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const zh = () => document.documentElement.dataset.language === 'zh';
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let run = 0, stop = () => {};

  // Own lettering, 7 squares to the x-height, drawn on the guide's grid. Last row sits on the baseline.
  const GLYPH = {
    c: '.##### ##.... ##.... ##.... ##.... ##.... .#####',
    l: '## ## ## ## ## ## ## ## ## ##',
    e: '.####. ##..## ##..## ###### ##.... ##.... .#####',
    a: '.####. ....## .##### ##..## ##..## ##..## .#####',
    r: '##.## ####. ##... ##... ##... ##... ##...',
    i: '## ## .. ## ## ## ## ## ## ##',
    n: '#####. ##..## ##..## ##..## ##..## ##..## ##..##',
    t: '.##.. .##.. ##### .##.. .##.. .##.. .##.. .##.. ..###',
    u: '##..## ##..## ##..## ##..## ##..## ##..## .#####',
    v: '##..## ##..## ##..## ##..## ##..## .####. ..##..',
    清: '.#.....#... ..#.####### .......#... #....#####. .#.....#... ....####### ..#..#####. ..#..#...#. .#...#####. .#...#...#. #....#####. #....#..##.',
    晰: '......#....#. ###...#..##.. #.#.####.#... #.#...#..#... #.#..##..#### ###..###.#.#. #.#.#.#..#.#. #.#.#.#..#.#. #.#...#..#.#. ###...#.#..#. ......#.#..#. ......#.#..#.',
    直: '.....#..... ########### .....#..... ..#######.. ..#.....#.. ..#######.. ..#.....#.. ..#######.. ..#.....#.. ..#######.. ........... ###########',
    观: '.....######. ####.#....#. ...#.#.#..#. #..#.#.#..#. .#.#.#.#..#. .##..#.#..#. ..#..#.#..#. ..##...##... .#.#..#.#... .#....#.#..# #....#..#..# ...##...####',
    // o = cream eye, s = scarf, d = scarf in shade
    guide: '....#####.... ..#########.. .###########. .###########. ###oo###oo### ###oo###oo### ###oo###oo### ###oo###oo### .###########. .###########. ..#########.. ...sssssss... ..#dddddss#.. .#######ss##. .##.####ss.#. ....#####.... ....#####.... ...###.###... ...##...##...',
    wink: '....#####.... ..#########.. .###########. .###########. ############# ############# ###oo###oo### ############# .###########. .###########. ..#########.. ...sssssss... ..#dddddss#.. .#######ss##. .##.####ss.#. ....#####.... ....#####.... ...###.###... ...##...##...',
  };
  const INKS = { '#': '', o: '#fffaf0', s: '#f08c3e', d: '#c4622a' };

  const el = (cls, text) => { const s = document.createElement('span'); s.className = cls; if (text) s.textContent = text; return s; };
  const svg = (map, cls, inks) => {
    const rows = map.split(' '), w = rows[0].length, h = rows.length;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    g.setAttribute('class', cls); g.setAttribute('viewBox', `0 0 ${w} ${h}`);
    g.style.cssText = `width:calc(var(--s)*${w});height:calc(var(--s)*${h});--n:${h}`;
    paint(g, rows, inks);
    return g;
  };
  function paint(g, rows, inks) {
    let d = {};
    rows.forEach((r, y) => { for (let x = 0; x < r.length;) { const c = r[x]; let n = 1; while (r[x + n] === c) n++; if (c !== '.') (d[c] ||= []).push(`M${x} ${y}h${n}v1h-${n}z`); x += n; } });
    g.innerHTML = Object.entries(d).map(([c, p]) => `<path d="${p.join('')}"${inks[c] ? ` fill="${inks[c]}"` : ''}/>`).join('');
  }

  const parts = () => zh()
    ? [['为复杂', 0], ['系统', 2], ['，设计', 0], ['清晰', 1], ['、', 0], ['直观', 1], ['的体验。', 0]]
    : [['Designing ', 0], ['clear', 1], [', ', 0], ['intuitive', 1], [' experiences for complex systems.', 0]];

  // One square: a seventh of the x-height of the type beside it, in whole screen pixels.
  function square() {
    const s = getComputedStyle(line), c = document.createElement('canvas').getContext('2d');
    c.font = `600 100px ${s.fontFamily}`;
    const x = c.measureText('x').actualBoundingBoxAscent / 100 || .52, px = devicePixelRatio * (line.currentCSSZoom || 1);
    const one = parseFloat(s.fontSize) * (zh() ? .96 / 12 : x / 7);
    line.style.setProperty('--s', Math.max(1, Math.round(one * px)) / px + 'px');
    // he is drawn on the finer grid of the round avatar below: half a letter square
    line.style.setProperty('--g', Math.max(1, Math.round(parseFloat(s.fontSize) * x / 14 * px)) / px + 'px');
    line.style.setProperty('--gap', zh() ? 'calc(var(--s)*1.5)' : 'var(--s)');
  }

  function word(text, pixels, little) {
    const w = el('lp-word'); w.dataset.t = text;
    let first = true;
    [...text].forEach((ch) => {
      if (little && ch === 'i' && first) { first = false; const g = svg(GLYPH.guide, 'lp-g lp-guide', INKS); if (!pixels) g.style.marginRight = '.06em'; w.append(g); return; }
      if (pixels && GLYPH[ch]) w.append(svg(GLYPH[ch], zh() ? 'lp-g lp-zh' : 'lp-g', INKS)); else w.append(ch);
    });
    return w;
  }

  function build() {
    stop(); stop = () => {};
    const id = ++run, show = document.createElement('span');
    show.setAttribute('aria-hidden', 'true'); line.dataset.pixel = kind;
    line.replaceChildren(el('lp-sr', parts().map((p) => p[0]).join('')), show); square();
    const pixels = kind === 'type' || kind === 'both', words = [];
    parts().forEach(([t, key]) => { if (!key || (key === 2 && kind !== 'peek')) return show.append(t); if (key === 2) { const w = el('lp-word lp-plain', t); words.push(w); return show.append(w); } const w = word(t, pixels, kind === 'i' || kind === 'both'); words.push(w); show.append(w); });
    // Chinese has no i to stand in for, so he waits at the end of the line
    if (zh() && (kind === 'i' || kind === 'both')) { const w = el('lp-word'), g = svg(GLYPH.guide, 'lp-g lp-guide', INKS); w.append(g); words.push(w); show.append(w); }
    [...show.childNodes].forEach((n) => { if (n.nodeType === 3 && /^[,、]/.test(n.data)) { const nb = el('lp-nb', n.data[0]); const p = n.previousSibling; n.data = n.data.slice(1); const box = el('lp-nb'); p.before(box); box.append(p, nb); } });
    const off = [], on = (t, e, f) => { t.addEventListener(e, f); off.push(() => t.removeEventListener(e, f)); };
    stop = () => off.forEach((f) => f());
    on(window, 'resize', square);
    if (kind === 'peek') peek(words, id, on, off); else letters(words, id, on, off);
  }

  function letters(words, id, on, off) {
    const all = words.flatMap((w) => [...w.querySelectorAll('.lp-g')]), guide = all.find((g) => g.classList.contains('lp-guide'));
    if (calm) return;
    const face = (n) => guide && paint(guide, GLYPH[n].split(' '), INKS);
    const hop = async (g, hs = [1, 2, 2, 1, 0]) => { if (g.busy) return; g.busy = true; for (const h of hs) { g.style.setProperty('--hop', h); await wait(55); } g.busy = false; };
    // arrival: every letter climbs onto the baseline in whole squares, then the guide hops
    all.forEach((g) => g.classList.add('is-low'));
    (async () => {
      await wait(250);
      for (const g of all) {
        if (id !== run) return;
        g.classList.remove('is-low');
        (async () => { for (const h of g === guide ? [-4, -1, 3, 5, 6, 5, 3, 0, -1, 0] : [-3, -1, 1, 1, 0]) { g.style.setProperty('--hop', h); await wait(50); } })();
        await wait(55);
      }
    })();
    // letters step up one square around the pointer; the guide jumps when touched
    words.forEach((w) => on(w, 'pointermove', (e) => { const g = [...w.querySelectorAll('.lp-g')].find((k) => { const r = k.getBoundingClientRect(); return e.clientX >= r.left - 1 && e.clientX <= r.right + 1; }); if (g && g !== w.last) { w.last = g; hop(g, g === guide ? [2, 4, 5, 5, 4, 2, 0] : undefined); } }));
    words.forEach((w) => on(w, 'pointerleave', () => { w.last = null; }));
    if (guide) { const t = setInterval(async () => { if (document.hidden) return; face('wink'); await wait(130); face('guide'); }, 3700); off.push(() => clearInterval(t)); }
  }

  // He hides behind the words: up over "intuitive", down when you reach for him, up again over the other one.
  function peek(words, id, on, off) {
    // only behind words on the first row, or his head would cover the row above
    const row = line.getBoundingClientRect().top + parseFloat(getComputedStyle(line).fontSize); words = words.filter((w) => w.getBoundingClientRect().top < row);
    if (words.length > 2) words = words.slice(1);
    const him = words.map((w) => { const h = el('lp-peek'), b = el('lp-him'); b.append(el('lp-lid')); h.append(b); w.prepend(h); return b; });
    const step = async (b, seq) => { for (const y of seq) { if (id !== run) return; b.style.setProperty('--y', y); await wait(45); } };
    const up = (b) => step(b, [20, 12, 5, 0, -2, 0]), down = (b) => step(b, [-1, 4, 12, 20, 28]);
    let at = him.length - 1, busy = false;
    if (calm) { him[at].style.setProperty('--y', 0); return; }
    (async () => { await wait(1000); busy = true; await up(him[at]); busy = false; })();
    const swap = async () => { if (busy) return; busy = true; await down(him[at]); at = (at + 1) % him.length; await wait(260); await up(him[at]); await wait(500); busy = false; };
    words.forEach((w, i) => on(w, 'pointerenter', () => i === at && swap()));
    const t = setInterval(async () => { if (document.hidden) return; him[at].classList.add('is-shut'); await wait(130); him[at].classList.remove('is-shut'); }, 3700); off.push(() => clearInterval(t));
  }

  new MutationObserver(build).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
  matchMedia('(max-width:600px)').addEventListener('change', build);
  build();
})();
