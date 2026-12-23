/* About > Off the clock. The TV is one canvas with two channels: a K-drama that always
   rolls into the next episode, and superheroes baking bread (each tap puts one more loaf on the couch). Only draws while on screen. */
(() => {
  const root = document.querySelector('.ab-off');
  if (!root) return;
  const tv = root.querySelector('.off-tv'), canvas = root.querySelector('.off-screen'), ctx = canvas.getContext('2d');
  const things = [...root.querySelectorAll('.off-thing')], hop = root.querySelector('.off-hop');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const W = 640, H = 400, INK = '#2b2c2f', ORANGE = '#ee9a5d';
  const zh = () => document.documentElement.dataset.language === 'zh';
  const TEXT = {
    title: ['Can This Love Be Translated?', '爱情怎么翻译？'],
    episode: [n => `Episode ${n}`, n => `第 ${n} 集`],
    next: ['Next episode', '下一集'],
    labels: { drama: ['Next scene', '下一幕'], bread: ['Next hero', '下一位英雄'] }
  };
  const L = pair => pair[zh() ? 1 : 0];
  const FONT = '"SF Pro Rounded","SF Pro Text",Inter,"PingFang SC","Noto Sans SC",system-ui,sans-serif';
  let mode = 'drama', last = 0, frame = 0, visible = false;

  /* ---------- drawing helpers ---------- */
  const rr = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const text = (s, x, y, size, weight = 600, color = '#fff', align = 'left') => {
    ctx.font = `${weight} ${size}px ${FONT}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.fillText(s, x, y);
  };
  function loaf(x, y, s, crust = '#e2a05f', cut = '#f8dcae') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-26, 14); ctx.bezierCurveTo(-36, -6, -20, -19, 0, -19); ctx.bezierCurveTo(20, -19, 36, -6, 26, 14);
    ctx.quadraticCurveTo(24, 17, 19, 17); ctx.lineTo(-19, 17); ctx.quadraticCurveTo(-24, 17, -26, 14); ctx.fillStyle = crust; ctx.fill();
    ctx.strokeStyle = cut; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const dx of [-13, 0, 13]) { ctx.beginPath(); ctx.moveTo(dx - 3, 2); ctx.lineTo(dx + 4, -9); ctx.stroke(); }
    ctx.restore();
  }
  function guide(x, y, s, body, { eyes = 'open', look = 0, lift = 0 } = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(-20, -9 - (lift > 0 ? lift : 0), 11, 11, 3.5, body); rr(9, -9 - (lift < 0 ? -lift : 0), 11, 11, 3.5, body);
    rr(-32, -70, 64, 64, 17, body);
    if (eyes === 'open') { rr(-13 + look, -48, 6, 12, 3, '#fff'); rr(7 + look, -48, 6, 12, 3, '#fff'); }
    else {
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      for (const ex of [-10, 10]) { ctx.beginPath(); ctx.arc(ex + look, -43, 5, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    }
    ctx.restore();
  }

  /* ---------- channel 1: a tiny homage to "Can This Love Be Translated?" ----------
     Three scenes (seaside crossing, aurora, observatory), then the next episode rolls. All drawn here. */
  const DUR = [5.6, 6.2, 6.8], COUNT = 4, EPISODES = 12;
  const d = { ep: 1, s: 0, t: 0 };
  const clamp = v => Math.max(0, Math.min(1, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  const pop = v => { v = clamp(v); return v === 0 ? 0 : 1 + 2.2 * (v - 1) ** 3 + 1.2 * (v - 1) ** 2; };
  function nextScene() { d.t = 0; if (++d.s > DUR.length) { d.s = 0; d.ep = d.ep % EPISODES + 1; } mood(); }
  // The guide reacts to the punchline, not before it.
  function mood() { const m = d.s === 1 && d.t > 3.2 ? '2' : d.s > 2 || (d.s === 2 && d.t > 3) ? '3' : '1'; if (root.dataset.scene !== m) root.dataset.scene = m; }

  function heart(x, y, s, fill) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 15);
    ctx.bezierCurveTo(-26, -3, -17, -20, -7, -17); ctx.quadraticCurveTo(-1, -15, 0, -9); ctx.quadraticCurveTo(1, -15, 7, -17); ctx.bezierCurveTo(17, -20, 26, -3, 0, 15);
    ctx.fillStyle = fill; ctx.fill(); ctx.restore();
  }
  // A line in a language nobody on this screen can read.
  function squiggle(cx, cy, k, seed = 0) {
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
    const n = Math.round(40 * clamp(k)); for (let i = 0; i <= n; i++) { const x = -38 + i * 1.9; ctx.lineTo(cx + x, cy + Math.sin(i * .62 + seed) * (6 + 4 * Math.sin(i * .21 + seed))); } if (n) ctx.stroke();
  }
  function bubble(x, y, k, tail, w, h, inside) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(pop(k), pop(k)); rr(-w / 2, -h - 14, w, h, 22, '#fff');
    ctx.beginPath(); ctx.moveTo(-10 + tail, -16); ctx.lineTo(10 + tail, -16); ctx.lineTo(tail * 1.7, 0); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
    inside(0, -h / 2 - 14); ctx.restore();
  }
  // The star wears a star; the interpreter wears his headset.
  function star(x, y, s, o) {
    guide(x, y, s, ORANGE, o); ctx.save(); ctx.translate(x + 21 * s, y - 60 * s - (o.up || 0)); ctx.scale(s, s); ctx.rotate(.2);
    ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 5.5 : 12, a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fillStyle = '#fff3d6'; ctx.strokeStyle = '#fff3d6'; ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.fill(); ctx.stroke(); ctx.restore();
  }
  function interpreter(x, y, s, o) {
    guide(x, y, s, '#17181c', o); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = '#eceef2'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-34, -44); ctx.bezierCurveTo(-34, -86, 34, -86, 34, -44); ctx.stroke();
    rr(-40, -50, 11, 22, 5.5, '#eceef2'); rr(29, -50, 11, 22, 5.5, '#eceef2');
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-35, -30); ctx.quadraticCurveTo(-34, -18, -18, -18); ctx.stroke(); ctx.restore();
  }
  function phone(x, y, k, t) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(pop(k), pop(k)); rr(-15, -50, 30, 50, 7, '#0d0e11'); rr(-11.5, -46, 23, 42, 4, '#f7f7f8');
    for (let i = 0; i < 3; i++) { ctx.globalAlpha = .35 + .65 * Math.max(0, Math.sin(t * 7 - i * .9)); ctx.beginPath(); ctx.arc(-6 + i * 6, -25, 2.2, 0, 7); ctx.fillStyle = ORANGE; ctx.fill(); }
    ctx.restore();
  }
  const sky = (...stops) => { const g = ctx.createLinearGradient(0, 0, 0, H); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };

  // 1. Seaside crossing: whatever was said, the train was louder.
  function crossing(t) {
    sky('#8fc3dc', '#cfe5ea', '#f6e7cf');
    ctx.fillStyle = '#fff6df'; ctx.beginPath(); ctx.arc(498, 92, 30, 0, 7); ctx.fill();
    ctx.fillStyle = '#7fa9b8'; ctx.beginPath(); ctx.moveTo(20, 176); ctx.bezierCurveTo(60, 138, 96, 130, 130, 146); ctx.bezierCurveTo(156, 150, 178, 164, 196, 176); ctx.fill();
    ctx.fillStyle = '#5a9fb9'; ctx.fillRect(0, 175, W, 62);
    for (let i = 0; i < 16; i++) { ctx.globalAlpha = .35 + .3 * Math.sin(t * 2 + i * 1.7); rr((i * 83) % 640, 184 + (i * 17) % 42, 34, 3, 1.5, '#fff'); } ctx.globalAlpha = 1;
    ctx.fillStyle = '#d9d2c5'; ctx.fillRect(0, 234, W, 166);
    ctx.fillStyle = '#8d8f94'; ctx.beginPath(); ctx.moveTo(278, 234); ctx.lineTo(392, 234); ctx.lineTo(520, 400); ctx.lineTo(120, 400); ctx.fill();
    star(338, 262, .66, { look: -4, eyes: t > 4.4 ? 'shut' : 'open' });
    bubble(382, 208, Math.min((t - .5) * 3, (1.95 - t) * 6), -14, 104, 52, (x, y) => squiggle(x, y, (t - .7) * 1.6));
    ctx.fillStyle = '#5f6166'; ctx.fillRect(0, 270, W, 4); ctx.fillRect(0, 284, W, 4);
    // Train
    const x = 760 - (t - 1.5) * 640;
    if (x > -900 && x < 760) for (let c = 0; c < 2; c++) {
      const cx = x + c * 392; rr(cx, 150, 384, 128, 16, '#2f7a55'); ctx.fillStyle = '#f3e6c4'; ctx.fillRect(cx, 170, 384, 52);
      for (let w = 0; w < 6; w++) rr(cx + 18 + w * 60, 176, 46, 40, 6, '#3d5560'); rr(cx + 30, 270, 70, 14, 6, '#2b2c2f'); rr(cx + 284, 270, 70, 14, 6, '#2b2c2f');
    }
    // Signal and bar
    rr(94, 142, 9, 190, 3, '#2b2c2f'); ctx.save(); ctx.translate(98, 140); for (const a of [.6, -.6]) { ctx.save(); ctx.rotate(a); rr(-42, -6, 84, 12, 3, '#f6c945'); rr(-20, -6, 13, 12, 0, '#2b2c2f'); rr(8, -6, 13, 12, 0, '#2b2c2f'); ctx.restore(); } ctx.restore();
    const ring = t > .5 && t < 3.7, on = Math.floor(t * 4) % 2; rr(66, 184, 64, 26, 13, '#2b2c2f');
    ctx.beginPath(); ctx.arc(82, 197, 8, 0, 7); ctx.fillStyle = ring && on ? '#ff5b4a' : '#6b3631'; ctx.fill(); ctx.beginPath(); ctx.arc(114, 197, 8, 0, 7); ctx.fillStyle = ring && !on ? '#ff5b4a' : '#6b3631'; ctx.fill();
    const lift = ease((.9 - t) * 1.6) + ease((t - 3.7) * 1.5); ctx.save(); ctx.translate(98, 296); ctx.rotate(-lift * 1.25); for (let i = 0; i < 5; i++) rr(i * 50, -5, 50, 10, 0, i % 2 ? '#2b2c2f' : '#f6c945'); ctx.restore();
    interpreter(214, 344, 1.04, { look: 6, eyes: 'open' });
    bubble(262, 266, (t - 3.9) * 3, -16, 62, 56, (x, y) => text('?', x, y + 13, 38, 700, INK, 'center'));
  }

  // 2. Aurora: the app hears a confession and hands over bread.
  const flakes = Array.from({ length: 34 }, (_, i) => ({ x: (i * 131) % 640, y: (i * 89) % 400, r: 1.2 + i % 3 * .7 }));
  function aurora(t) {
    sky('#0d1530', '#16264a', '#2a4a66');
    for (let i = 0; i < 46; i++) { ctx.globalAlpha = .3 + .5 * Math.abs(Math.sin(t * .8 + i)); ctx.fillStyle = '#fff'; ctx.fillRect((i * 149) % 640, (i * 67) % 210, 2, 2); } ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'lighter';
    [[92, '90,240,170', 122, 0], [68, '96,205,235', 96, 2.1], [116, '176,120,240', 78, 4]].forEach(([y, c, h, o]) => {
      for (let x = -8; x < W; x += 8) {
        const yy = y + Math.sin(x * .009 + t * .55 + o) * 30 + Math.sin(x * .021 - t * .4 + o) * 12, hh = h * (.75 + .25 * Math.sin(x * .03 + t * 1.3 + o));
        const g = ctx.createLinearGradient(0, yy - hh * .35, 0, yy + hh); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(.3, `rgba(${c},.42)`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.fillRect(x, yy - hh * .35, 8, hh * 1.35);
      }
    });
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#1b2c4a'; ctx.beginPath(); ctx.moveTo(0, 300); [[70, 226], [120, 262], [196, 196], [270, 270], [348, 232], [420, 276], [520, 190], [590, 250], [640, 222], [640, 320], [0, 320]].forEach(p => ctx.lineTo(...p)); ctx.fill();
    ctx.fillStyle = '#dbe7f2'; ctx.beginPath(); ctx.moveTo(0, 296); ctx.quadraticCurveTo(320, 268, 640, 296); ctx.lineTo(640, 400); ctx.lineTo(0, 400); ctx.fill();
    for (const [x, s] of [[44, 1], [92, .72], [588, .95]]) { ctx.fillStyle = '#173042'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x, 214 + (1 - s) * 96 + i * 24 * s); ctx.lineTo(x - (18 + i * 7) * s, 262 + (1 - s) * 60 + i * 26 * s); ctx.lineTo(x + (18 + i * 7) * s, 262 + (1 - s) * 60 + i * 26 * s); ctx.fill(); } }
    const got = t > 3;
    star(248, 332, 1.05, { look: got ? 0 : 5, eyes: 'open' }); interpreter(402, 332, 1.05, { look: got ? 0 : -5, eyes: got ? 'shut' : 'open' });
    bubble(216, 244, Math.min((t - .5) * 3, (6 - t) * 5), 12, 118, 56, (x, y) => squiggle(x, y, (t - .7) * 1.3, 2));
    phone(326, 330, (t - 1.5) * 3, t);
    bubble(436, 236, (t - 2.8) * 3, -12, 102, 74, (x, y) => loaf(x, y + 3, 1.12));
    for (const p of flakes) { const y = (p.y + t * 26) % 400; ctx.beginPath(); ctx.arc(p.x + Math.sin(t + p.y) * 8, y, p.r, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); }
  }

  // 3. Observatory: same words, right translation.
  function observatory(t) {
    sky('#0b0f26', '#1c2250', '#4a3f74');
    for (let i = 0; i < 90; i++) { ctx.globalAlpha = .35 + .6 * Math.abs(Math.sin(t * .9 + i * 1.3)); ctx.beginPath(); ctx.arc((i * 173) % 640, (i * 59) % 290, .8 + i % 4 * .5, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.globalAlpha = 1;
    for (const [s, x, y] of [[.9, 250, 40], [3.9, 610, 26], [5, 470, 60]]) { const k = (t - s) / .8; if (k > 0 && k < 1) { const px = x - k * 190, py = y + k * 84, g = ctx.createLinearGradient(px, py, px + 70, py - 31); g.addColorStop(0, `rgba(255,255,255,${1 - k})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.strokeStyle = g; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 70, py - 31); ctx.stroke(); } }
    ctx.fillStyle = '#15183a'; ctx.beginPath(); ctx.moveTo(0, 322); ctx.quadraticCurveTo(170, 282, 330, 314); ctx.quadraticCurveTo(480, 350, 640, 300); ctx.lineTo(640, 400); ctx.lineTo(0, 400); ctx.fill();
    ctx.save(); ctx.translate(528, 262); ctx.rotate(-.72); rr(22, -9, 74, 18, 5, '#aeb4cf'); ctx.restore();
    ctx.fillStyle = '#d9dcec'; ctx.beginPath(); ctx.arc(528, 270, 58, Math.PI, 0); ctx.fill(); rr(474, 270, 108, 62, 4, '#b9bed8'); rr(516, 296, 24, 36, 5, '#ffd89a');
    ctx.fillStyle = '#15183a'; ctx.save(); ctx.translate(528, 270); ctx.rotate(-.72); rr(14, -8, 48, 16, 3, '#2a2f5c'); ctx.restore();
    const lean = ease((t - 3.9) / 1.2), got = t > 3;
    star(226 + lean * 27, 340, 1.05, { look: 5, eyes: lean > .5 ? 'shut' : 'open' }); interpreter(376 - lean * 50, 340, 1.05, { look: -5, eyes: lean > .5 ? 'shut' : 'open' });
    const away = (4.1 - t) * 4;
    bubble(196, 252, Math.min((t - .4) * 3, away), 12, 118, 56, (x, y) => squiggle(x, y, (t - .6) * 1.3, 2));
    phone(301, 338, Math.min((t - 1.3) * 3, away), t);
    bubble(410, 244, Math.min((t - 2.6) * 3, away), -12, 90, 74, (x, y) => heart(x, y + 1, 1.5 + Math.sin(t * 8) * .08, ORANGE));
    if (lean > .6) for (let i = 0; i < 4; i++) { const k = ((t - 4.6) * .5 - i * .22); if (k > 0 && k < 1) { ctx.globalAlpha = 1 - k; heart(290 + Math.sin(k * 6 + i * 2) * 26, 242 - k * 150, .7 + (i % 2) * .35, ORANGE); ctx.globalAlpha = 1; } }
  }

  const SCENES = [crossing, aurora, observatory];
  // Subtitles: [scene, from, to, line]
  const LINES = [
    [0, .6, 1.7, ['(says something)', '（说了一句话）']], [0, 1.7, 3.8, ['(train noise)', '（电车声）']], [0, 4, 5.5, ['Sorry, what?', '你刚刚说什么？']],
    [1, .7, 2.6, ['(says it again)', '（又说了一遍）']], [1, 3, 6, ['Translation: “I like bread.”', '翻译：“我喜欢面包。”']],
    [2, .6, 2.4, ['(one more time)', '（最后一遍）']], [2, 2.8, 5, ['Translation: “I like you.”', '翻译：“我喜欢你。”']]
  ];
  function drama(dt) {
    d.t += dt; if (d.t > (DUR[d.s] ?? COUNT)) nextScene(); mood();
    const ending = d.s === DUR.length, t = d.t, s = ending ? 2 : d.s, small = canvas.clientWidth < 420 ? 1.3 : 1;
    ctx.save(); const z = 1 + (ending ? 1 : t / DUR[s]) * .035; ctx.translate(W / 2, H * .62); ctx.scale(z, z); ctx.translate(-W / 2, -H * .62); SCENES[s](ending ? DUR[2] : t); ctx.restore();
    const shade = ctx.createLinearGradient(0, 290, 0, H); shade.addColorStop(0, 'rgba(8,9,14,0)'); shade.addColorStop(1, 'rgba(8,9,14,.55)'); ctx.fillStyle = shade; ctx.fillRect(0, 290, W, 110);
    if (!ending) {
      const line = LINES.find(l => l[0] === s && t >= l[1] && t < l[2]);
      ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 8;
      text(L(TEXT.title), 26, 26 + 16 * small, 18 * small, 600); ctx.globalAlpha = .82; text(L(TEXT.episode)(d.ep), W - 26, 26 + 16 * small, 18 * small, 500, '#fff', 'right'); ctx.globalAlpha = 1;
      if (line) text(L(line[3]), W / 2, 382, 23 * small, 600, '#fff', 'center');
      ctx.shadowBlur = 0;
      const dip = Math.max(1 - t / .35, 1 - (DUR[s] - t) / .35, 0); if (dip > 0 && !(s === 2 && t > 3) && !still.matches) { ctx.fillStyle = `rgba(10,11,16,${dip})`; ctx.fillRect(0, 0, W, H); }
    } else {
      const k = Math.min(1, t / .35), left = Math.max(1, Math.ceil(COUNT - t));
      ctx.fillStyle = `rgba(12,13,20,${.84 * k})`; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = k;
      ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.arc(W / 2, 176, 46, 0, 7); ctx.stroke();
      ctx.strokeStyle = ORANGE; ctx.beginPath(); ctx.arc(W / 2, 176, 46, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, t / COUNT)); ctx.stroke();
      text(String(left), W / 2, 189, 38, 700, '#fff', 'center'); text(L(TEXT.next), W / 2, 270, 26 * small, 600, '#fff', 'center'); ctx.globalAlpha = 1;
    }
  }

  /* ---------- channel 2: superheroes bake bread ----------
     Our own heroes, not anyone's costume: the Human Toaster, the Dough Slinger, Captain Crust. */
  const b = { s: 0, t: 0, n: 0 }, HERO = 6.4;
  const mix = (a, c, k) => `rgb(${a.map((v, i) => Math.round(v + (c[i] - v) * k)).join()})`;
  function nextHero() { b.t = 0; b.s = (b.s + 1) % HEROES.length; }

  // Five kinds, k = 0 raw dough … 1 golden. (x, y) is the middle of the base.
  function bake(kind, x, y, s, k = 1, turn = 0) {
    const crust = mix([244, 226, 196], [216, 140, 72], k), dark = mix([226, 203, 168], [184, 106, 50], k), cut = mix([252, 242, 224], [250, 224, 176], k);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (.9 + k * .1), s * (.72 + k * .28)); ctx.translate(0, -20); ctx.rotate(turn); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (kind === 'loaf') loaf(0, 2, 1.05, crust, cut);
    if (kind === 'baguette') { rr(-52, -10, 104, 28, 14, crust); ctx.strokeStyle = cut; ctx.lineWidth = 5; ctx.beginPath(); for (const dx of [-34, -12, 10, 32]) { ctx.moveTo(dx - 4, 9); ctx.lineTo(dx + 5, -2); } ctx.stroke(); }
    if (kind === 'bun') {
      ctx.beginPath(); ctx.moveTo(-32, 12); ctx.bezierCurveTo(-34, -28, 34, -28, 32, 12); ctx.quadraticCurveTo(32, 19, 25, 19); ctx.lineTo(-25, 19); ctx.quadraticCurveTo(-32, 19, -32, 12); ctx.fillStyle = crust; ctx.fill();
      ctx.save(); ctx.clip(); ctx.strokeStyle = cut; ctx.lineWidth = 3; ctx.beginPath(); for (let i = -3; i < 4; i++) { ctx.moveTo(i * 15 - 18, 8); ctx.lineTo(i * 15 + 12, -26); ctx.moveTo(i * 15 + 18, 8); ctx.lineTo(i * 15 - 12, -26); } ctx.stroke(); ctx.restore(); rr(-32, 9, 64, 10, 5, dark);
    }
    if (kind === 'toast') {
      ctx.beginPath(); ctx.moveTo(-24, 14); ctx.lineTo(-24, -8); ctx.bezierCurveTo(-42, -14, -32, -34, -16, -33); ctx.lineTo(16, -33); ctx.bezierCurveTo(32, -34, 42, -14, 24, -8); ctx.lineTo(24, 14); ctx.quadraticCurveTo(24, 19, 18, 19); ctx.lineTo(-18, 19); ctx.quadraticCurveTo(-24, 19, -24, 14);
      ctx.fillStyle = cut; ctx.fill(); ctx.strokeStyle = dark; ctx.lineWidth = 5; ctx.stroke();
    }
    if (kind === 'croissant') {
      ctx.strokeStyle = dark; ctx.lineWidth = 2.5;
      for (const [cx, cy, r, w, h] of [[-37, 11, -.75, 13, 9], [37, 11, .75, 13, 9], [-22, 2, -.42, 15, 15], [22, 2, .42, 15, 15], [0, -2, 0, 16, 19]]) { ctx.beginPath(); ctx.ellipse(cx, cy, w, h, r, 0, 7); ctx.fillStyle = crust; ctx.fill(); ctx.stroke(); }
    }
    ctx.restore();
  }
  const KINDS = ['croissant', 'loaf', 'toast', 'baguette', 'bun'];
  function steam(x, y, k, t) {
    if (k <= 0) return; ctx.strokeStyle = `rgba(255,244,230,${.5 * clamp(k)})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (const o of [-9, 9]) { ctx.beginPath(); for (let i = 0; i <= 9; i++) ctx.lineTo(x + o + Math.sin(i * .7 + t * 4 + o) * 4, y - i * 3.6); ctx.stroke(); }
  }
  // A smooth teardrop of fire wrapped around whoever is flying: three licks that sway out of step.
  function flame(x, y, w, h, t, color) {
    ctx.fillStyle = color;
    for (const [dx, tall, wide, o] of [[-.27, .74, .5, 0], [.27, .7, .5, 2.1], [0, 1, .74, 4]]) {
      const cx = x + dx * w, top = y - h * tall * (.9 + .1 * Math.sin(t * 12 + o)), tip = cx + Math.sin(t * 9 + o) * w * .07, half = wide * w / 2;
      ctx.beginPath(); ctx.moveTo(tip, top); ctx.bezierCurveTo(tip + half * .25, top + h * .3, cx + half, y - h * .3, cx + half, y);
      ctx.bezierCurveTo(cx + half, y + half * .9, cx - half, y + half * .9, cx - half, y); ctx.bezierCurveTo(cx - half, y - h * .34, tip - half * .35, top + h * .34, tip, top); ctx.fill();
    }
  }
  function cape(x, y, s, t, color, wind = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-26, -60); ctx.lineTo(26, -60);
    ctx.bezierCurveTo(20, -30, 10, -14, -8 - 20 * wind, 2 + Math.sin(t * 6) * 4); ctx.quadraticCurveTo(-34 * wind - 14, -8 + Math.sin(t * 6 + 1) * 5, -48 * wind - 18, 2 + Math.sin(t * 6 + 2) * 6); ctx.bezierCurveTo(-46, -20, -40, -44, -26, -60); ctx.fillStyle = color; ctx.fill(); ctx.restore();
  }
  function mask(x, y, s, color) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-32, -54, 64, 23, 5, color); ctx.beginPath(); ctx.moveTo(-31, -46); ctx.lineTo(-46, -54); ctx.lineTo(-43, -38); ctx.closePath(); ctx.fill(); rr(-14, -49, 9, 13, 4.5, '#fff'); rr(8, -49, 9, 13, 4.5, '#fff'); ctx.restore(); }
  function skyline(color, base, lit) {
    [[-20, 150, 92], [80, 214, 74], [162, 118, 86], [256, 176, 70], [334, 236, 82], [424, 140, 90], [520, 200, 76], [602, 150, 70]].forEach(([x, h, w], n) => {
      rr(x, base - h, w, h + 10, 6, color); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) if ((n + r * 2 + c) % 3 === 0) rr(x + 16 + c * 28, base - h + 18 + r * 32, 13, 17, 3, lit);
    });
  }

  // 1. The Human Toaster flies over the dough and it is done.
  function toaster(t) {
    sky('#1b1424', '#3b2030', '#7a3b2c'); skyline('#2b1a2a', 306, 'rgba(255,190,120,.5)');
    rr(-10, 304, 660, 110, 0, '#4a2a26'); rr(-10, 300, 660, 12, 6, '#c08a5c');
    const fly = clamp((t - .7) / 2.6), back = ease((t - 3.5) / .9), hx = -90 + fly * 820, hy = 176 + Math.sin(fly * Math.PI * 3) * 22;
    KINDS.forEach((kind, i) => {
      const x = 92 + i * 114, k = ease((hx - x + 34) / 90), puff = Math.sin(clamp((hx - x) / 160) * Math.PI) * .22;
      bake(kind, x, 301 - puff * 60, 1.05 + puff, k); steam(x, 240, (hx - x - 60) / 120 * (1 - clamp((t - 5) / 1)), t);
    });
    const hero = (x, y, r) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); flame(0, -36, 112, 122, t, '#f2683a'); flame(0, -34, 86, 88, t + 2, '#ffc15a'); guide(0, 0, 1, '#d9552c', { look: 3 }); ctx.restore(); };
    if (fly > 0 && fly < 1) {
      for (let i = 9; i > 0; i--) { ctx.globalAlpha = .5 - i * .045; ctx.beginPath(); ctx.arc(hx - 24 - i * 17, hy - 34 + Math.sin(t * 16 + i) * 7, 30 - i * 2.5, 0, 7); ctx.fillStyle = i % 2 ? '#ffb347' : '#f2683a'; ctx.fill(); } ctx.globalAlpha = 1;
      hero(hx, hy, .5);
    }
    if (back > 0) hero(320, -60 + back * 238 + Math.sin(t * 3) * 5, 0);
  }

  // 2. The Dough Slinger hangs upside down and yanks breads out of the oven, one stretchy string each.
  function slinger(t) {
    sky('#f4b98a', '#f7d2a6', '#fbe9cd'); skyline('#e2a57c', 330, 'rgba(255,246,226,.75)'); rr(-10, 326, 660, 90, 0, '#a86a4a');
    rr(26, 176, 164, 158, 16, '#3a3c42'); rr(40, 214, 136, 104, 10, '#5b2a18'); const heat = ctx.createRadialGradient(108, 300, 8, 108, 280, 96); heat.addColorStop(0, '#ffa04d'); heat.addColorStop(1, 'rgba(255,160,77,0)'); ctx.fillStyle = heat; ctx.fillRect(40, 214, 136, 104);
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(58 + i * 26, 195, 6, 0, 7); ctx.fillStyle = i === 3 ? ORANGE : '#777b84'; ctx.fill(); }
    const drop = pop(t / .9), hx = 322 + Math.sin(t * 1.7) * 16, hy = -90 + drop * 246;
    const string = (x0, y0, x1, y1, sag) => { ctx.lineCap = 'round'; for (const [w, c] of [[8, '#e9cfa2'], [4.5, '#fff4dc']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1); ctx.stroke(); } };
    string(330, -10, hx, hy - 36, 0);
    const spots = [[470, 312], [556, 312], [514, 312], [492, 280], [540, 278]], order = ['loaf', 'bun', 'croissant', 'toast', 'baguette'];
    let look = 0;
    spots.forEach(([bx, by], i) => {
      const s = 1.05 + i * .82, shoot = clamp((t - s) / .22), pull = clamp((t - s - .22) / .62);
      const ox = 72 + (i % 3) * 36, oy = 306, e = ease(pull), px = ox + (bx - ox) * e, py = oy + (by - oy) * e - Math.sin(e * Math.PI) * 170;
      bake(order[i], px, py, 1, 1, pull < 1 ? e * Math.PI * 2 : 0);
      if (shoot > 0 && pull < .55) { look = -6; string(hx - 14, hy + 8, hx - 14 + (px - hx + 14) * shoot, hy + 8 + (py - 20 - hy - 8) * shoot, pull ? 6 : 22); }
    });
    ctx.fillStyle = '#c98a55'; ctx.beginPath(); ctx.moveTo(424, 298); ctx.lineTo(604, 298); ctx.lineTo(586, 352); ctx.lineTo(442, 352); ctx.fill(); rr(418, 290, 192, 14, 7, '#dfa56f');
    ctx.strokeStyle = '#b37545'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i < 6; i++) { ctx.moveTo(452 + i * 26, 312); ctx.lineTo(456 + i * 23, 342); } ctx.stroke();
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.PI + Math.sin(t * 1.7) * .1); ctx.translate(0, 46); guide(0, 0, 1.4, '#26282c'); mask(0, 0, 1.4, ORANGE); ctx.restore();
  }

  // 3. Captain Crust raises the rolling pin; lightning does the rest, all at once.
  function captain(t) {
    const hit = t > 2.3, flash = hit ? Math.max(0, 1 - (t - 2.3) / .45) : 0;
    sky('#1c2337', '#34405e', '#66789a');
    for (const [x, y, s] of [[90, 62, 1], [250, 40, 1.25], [430, 56, 1.1], [580, 74, .95]]) { ctx.fillStyle = '#4a5676'; ctx.beginPath(); const o = Math.sin(t * .6 + x) * 8; ctx.arc(x + o - 44 * s, y + 8, 28 * s, 0, 7); ctx.arc(x + o, y - 6, 40 * s, 0, 7); ctx.arc(x + o + 46 * s, y + 8, 30 * s, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#28324c'; ctx.beginPath(); ctx.moveTo(0, 332); ctx.quadraticCurveTo(160, 306, 240, 288); ctx.quadraticCurveTo(320, 262, 400, 288); ctx.quadraticCurveTo(480, 306, 640, 332); ctx.lineTo(640, 400); ctx.lineTo(0, 400); ctx.fill();
    const k = hit ? ease((t - 2.3) / .5) : 0, j = hit ? Math.abs(Math.sin(clamp((t - 2.3) / 1.1) * Math.PI)) * 46 : 0;
    [['toast', 44, 338], ['croissant', 126, 328], ['bun', 206, 312], ['loaf', 436, 312], ['baguette', 526, 330], ['toast', 610, 342]].forEach(([kind, x, y], i) => { bake(kind, x, y - j * (.7 + (i % 3) * .3), .94, k, hit ? Math.sin(clamp((t - 2.3) / 1.1) * Math.PI) * (i % 2 ? .3 : -.3) : 0); steam(x, y - 60, (t - 3.6) * (5.8 - t), t); });
    const rise = ease((t - 1) / .6) * (1 - ease((t - 4.6) / .6)), hy = 282;
    cape(326, hy, 1.4, t, '#d9623c', 1.25); guide(320, hy, 1.4, '#26282c', { eyes: hit && t > 3.1 ? 'shut' : 'open' });
    ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.arc(300, hy - 104, 15, 0, 7); ctx.arc(320, hy - 113, 18, 0, 7); ctx.arc(340, hy - 104, 15, 0, 7); ctx.fill(); rr(293, hy - 106, 54, 18, 5, '#fff3d6');
    ctx.save(); ctx.translate(369, hy - 42 - rise * 34); ctx.rotate(.95 - rise * .8); rr(-6, -76, 12, 96, 6, '#8b5a37'); rr(-13, -62, 26, 62, 10, '#e4b57e'); rr(-9, 4, 18, 16, 7, '#26282c'); ctx.restore();
    if (hit && t < 2.85) { const f = Math.floor(t * 18) % 2; ctx.strokeStyle = '#fff6cf'; ctx.lineJoin = 'round'; ctx.lineWidth = 9 - f * 3; ctx.beginPath(); [[388 + f * 14, -10], [352, 52], [396 - f * 8, 74], [380, 128]].forEach(p => ctx.lineTo(...p)); ctx.stroke(); }
    if (flash) { ctx.fillStyle = `rgba(255,250,226,${flash * .7})`; ctx.fillRect(-20, -20, W + 40, H + 40); }
  }

  const HEROES = [
    { draw: toaster, name: ['The Human Toaster', '人形烤面包机'], lines: [[.5, 3.3, ['Toast on.', '开烤。']], [3.9, 6.1, ['Medium brown. You’re welcome.', '五分焦，不客气。']]] },
    { draw: slinger, name: ['The Dough Slinger', '面团飞侠'], lines: [[.8, 3.2, ['Dough you trust me?', '面团的事，交给我。']], [4.4, 6.1, ['Never drops a bun.', '一个都没掉。']]] },
    { draw: captain, name: ['Captain Crust', '脆皮队长'], lines: [[.7, 2.2, ['Rise, bread. Rise!', '面包们，起！']], [3.5, 6.1, ['Extra crispy.', '特别脆。']]] }
  ];
  function bread(dt) {
    b.t += dt; if (b.t > HERO) nextHero();
    const h = HEROES[b.s], t = b.t, small = canvas.clientWidth < 420 ? 1.3 : 1;
    h.draw(t);
    const shade = ctx.createLinearGradient(0, 300, 0, H); shade.addColorStop(0, 'rgba(20,10,8,0)'); shade.addColorStop(1, 'rgba(20,10,8,.62)'); ctx.fillStyle = shade; ctx.fillRect(0, 300, W, 100);
    const cap = ctx.createLinearGradient(0, 0, 0, 90); cap.addColorStop(0, 'rgba(40,16,8,.42)'); cap.addColorStop(1, 'rgba(40,16,8,0)'); ctx.fillStyle = cap; ctx.fillRect(0, 0, W, 90);
    ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 8; text(L(h.name), 26, 26 + 16 * small, 18 * small, 600);
    const line = h.lines.find(l => t >= l[0] && t < l[1]); if (line) text(L(line[2]), W / 2, 382, 23 * small, 600, '#fff', 'center'); ctx.shadowBlur = 0;
    const dip = Math.max(1 - t / .3, 1 - (HERO - t) / .3, 0); if (dip > 0 && !still.matches) { ctx.fillStyle = `rgba(20,12,10,${dip})`; ctx.fillRect(0, 0, W, H); }
  }

  /* ---------- loop ---------- */
  const channels = { drama, bread };
  function size() {
    const w = canvas.clientWidth; if (!w) return;
    const px = Math.round(w * Math.min(2, devicePixelRatio || 1) * (+getComputedStyle(document.documentElement).zoom || 1));
    if (canvas.width !== px) { canvas.width = px; canvas.height = Math.round(px * H / W); }
  }
  function draw(dt) { size(); ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0); channels[mode](dt); }
  function tick(now) { frame = 0; const dt = Math.min(.04, (now - (last || now)) / 1000); last = now; draw(dt); run(); }
  function run() { if (visible && !document.hidden && !still.matches && !frame) frame = requestAnimationFrame(tick); }
  // Reduced motion: one telling frame per channel.
  function poster() {
    if (mode === 'drama') d.t = d.s < DUR.length ? 3.7 : 1.5;
    if (mode === 'bread') b.t = [4.6, 5.2, 5.2][b.s];
    draw(0);
  }
  function refresh() { if (still.matches) { cancelAnimationFrame(frame); frame = 0; poster(); } else { last = 0; draw(0); run(); } }
  function cheer() { hop.classList.remove('is-hop'); void hop.getBoundingClientRect(); hop.classList.add('is-hop'); }
  function label() { tv.setAttribute('aria-label', L(TEXT.labels[mode])); tv.dataset.cursorLabel = TEXT.labels[mode][0]; tv.dataset.cursorLabelZh = TEXT.labels[mode][1]; }
  function show(next) {
    if (next !== mode) { mode = next; if (mode === 'drama') { d.s = 0; d.t = 0; } if (mode === 'bread') { b.s = 0; b.t = 0; } }
    root.dataset.on = mode; mood();
    things.forEach(x => x.setAttribute('aria-pressed', String(x.dataset.thing === mode)));
    label(); cheer(); refresh();
  }
  const loaves = [...root.querySelectorAll('.off-more')], pile = () => loaves.forEach((x, i) => x.classList.toggle('is-in', i < b.n));
  function more() {
    if (mode === 'drama') { nextScene(); cheer(); if (still.matches) poster(); }
    if (mode === 'bread') { b.n = (b.n + 1) % (loaves.length + 1); nextHero(); pile(); cheer(); if (still.matches) poster(); }
  }
  tv.addEventListener('click', more);
  // Picking the thing that is already on asks for more of it.
  things.forEach(x => x.addEventListener('click', () => x.dataset.thing === mode ? more() : show(x.dataset.thing)));
  label(); mood();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; root.classList.toggle('is-live', visible); if (visible) refresh(); }, { threshold: .15 }).observe(root.querySelector('.off-room'));
  document.addEventListener('visibilitychange', () => { last = 0; run(); });
  still.addEventListener('change', refresh);
  addEventListener('resize', () => { if (still.matches || !frame) draw(0); });
  new MutationObserver(() => { label(); if (still.matches) poster(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
})();
