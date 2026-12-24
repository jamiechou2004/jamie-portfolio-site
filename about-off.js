/* About > Off the clock. The TV is one canvas with three channels: TV dramas that always
   roll into the next show, superheroes baking bread (each tap puts one more loaf on the couch), and The Snack
   League, whose last hero somersaults out of the screen and onto the couch. Only draws while on screen. */
(() => {
  const root = document.querySelector('.ab-off');
  if (!root) return;
  const tv = root.querySelector('.off-tv'), canvas = root.querySelector('.off-screen'), ctx = canvas.getContext('2d');
  const things = [...root.querySelectorAll('.off-thing')], hop = root.querySelector('.off-hop');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const W = 640, H = 400, INK = '#2b2c2f', ORANGE = '#ee9a5d';
  const zh = () => document.documentElement.dataset.language === 'zh';
  const TEXT = {
    next: ['Up next', '接下来'],
    labels: { drama: ['Next show', '换一部'], bread: ['Next hero', '下一位英雄'], film: ['Play it again', '再看一遍'] }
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
  // The guide's body is a rendered picture (160 units square, feet at 131); the face is drawn on top.
  const sprites = {};
  function sprite(name) {
    if (!sprites[name]) { const i = sprites[name] = new Image(); i.onload = () => { if (still.matches) refresh(); }; i.src = `assets/guide/toy/${name}.webp`; }
    return sprites[name];
  }
  function guide(x, y, s, body, { eyes = 'open', look = 0, lift = 0 } = {}) {
    const pic = sprite(body);
    ctx.save(); ctx.translate(x, y - Math.abs(lift) * .4 * s); ctx.rotate(lift * .008); ctx.scale(s, s);
    if (pic.complete && pic.naturalWidth) ctx.drawImage(pic, -62.4, -102.2, 124.8, 124.8);
    if (eyes === 'open') { rr(-16.5 + look, -63, 10, 16, 5, '#fff'); rr(6.5 + look, -63, 10, 16, 5, '#fff'); }
    else {
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
      for (const ex of [-11.5, 11.5]) { ctx.beginPath(); ctx.arc(ex + look, -51, 5.5, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    }
    ctx.restore();
  }

  /* ---------- channel 1: TV dramas ----------
     Four short shows: a tiny homage to "Can This Love Be Translated?" and three of our own (a detective story, a palace
     drama, a space comedy). Each plays through and rolls into the next; a tap changes the channel. All drawn here. */
  const COUNT = 4, ZAP = .32, d = { show: 0, s: 0, t: 0, zap: 0 };
  const clamp = v => Math.max(0, Math.min(1, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  const pop = v => { v = clamp(v); return v === 0 ? 0 : 1 + 2.2 * (v - 1) ** 3 + 1.2 * (v - 1) ** 2; };
  function nextShow() { d.show = (d.show + 1) % SHOWS.length; d.s = d.t = 0; d.zap = still.matches ? 0 : ZAP; mood(); }
  // The guide on the couch reacts to the punchline, not before it. The end card keeps the last face.
  function mood() {
    const show = SHOWS[d.show], end = d.s >= show.scenes.length, r = show.scenes[end ? d.s - 1 : d.s].react, m = r && (end || d.t > r[0]) ? String(r[1]) : '1';
    if (root.dataset.scene !== m) root.dataset.scene = m;
  }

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
    guide(x, y, s, 'star', o); ctx.save(); ctx.translate(x + 23 * s, y - 74 * s - (o.up || 0)); ctx.scale(s, s); ctx.rotate(.2);
    ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 5.5 : 12, a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fillStyle = '#fff3d6'; ctx.strokeStyle = '#fff3d6'; ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.fill(); ctx.stroke(); ctx.restore();
  }
  function interpreter(x, y, s, o) {
    guide(x, y, s, 'stand', o); ctx.save(); ctx.translate(x, y - 11 * s); ctx.scale(s, s);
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

  // ---- The Last Croissant: a detective who should have looked in a mirror first ----
  function fedora(x, y, s, r = 0) {
    ctx.save(); ctx.translate(x, y - 74 * s); ctx.rotate(r); ctx.scale(s, s);
    ctx.fillStyle = '#8a5f3c'; ctx.beginPath(); ctx.moveTo(-27, 0); ctx.bezierCurveTo(-28, -30, -18, -37, -6, -31); ctx.quadraticCurveTo(0, -28, 6, -31); ctx.bezierCurveTo(18, -37, 28, -30, 27, 0); ctx.closePath(); ctx.fill();
    rr(-27.5, -9, 55, 9, 2, '#3a2a20'); ctx.beginPath(); ctx.ellipse(0, 1, 47, 8.5, 0, 0, 7); ctx.fillStyle = '#9c6d46'; ctx.fill(); ctx.restore();
  }
  function lens(x, y, s, r = .5) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); rr(-4, 18, 8, 30, 4, '#3a2a20'); ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fillStyle = 'rgba(214,236,244,.55)'; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = '#e8b764'; ctx.stroke(); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(0, 0, 11, 3.5, 4.6); ctx.stroke(); ctx.restore();
  }
  const crumb = (x, y, r) => { ctx.beginPath(); ctx.ellipse(x, y, r * 1.25, r, .4, 0, 7); ctx.fillStyle = '#c98443'; ctx.fill(); };
  function parlour() {
    sky('#d8b98c', '#e7cfa6'); ctx.fillStyle = '#c7a474'; for (let x = 20; x < W; x += 64) ctx.fillRect(x, 0, 3, 292);
    rr(-10, 286, 660, 120, 0, '#7a4e34'); rr(-10, 282, 660, 10, 0, '#5f3b27'); ctx.fillStyle = 'rgba(0,0,0,.10)'; for (let i = 0; i < 4; i++) ctx.fillRect(0, 312 + i * 24, W, 2);
  }
  function suspects(t) {
    parlour(); ctx.save(); ctx.translate(146, 22); rr(60, 44, 128, 150, 8, '#5f3b27'); rr(68, 52, 112, 134, 4, '#26344f'); ctx.fillStyle = '#f6e7b8'; ctx.beginPath(); ctx.arc(146, 88, 15, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(190,215,240,.5)'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < 16; i++) { const y = 56 + (i * 37 + t * 190) % 112; ctx.moveTo(74 + i * 6.8, y); ctx.lineTo(72 + i * 6.8, y + 12); } ctx.stroke(); rr(121, 52, 6, 134, 0, '#5f3b27'); rr(68, 116, 112, 6, 0, '#5f3b27'); ctx.restore();
    const worry = k => t > 2.8 ? Math.sin(t * 17 + k) * 1.2 : 0, dart = t > 2.8 ? Math.sign(Math.sin(t * 3)) * 4 : -4;
    [['light', 392, 0], ['fire', 480, 2], ['star', 568, 4]].forEach(([b2, x, k]) => {
      guide(x + worry(k), 326, 1, b2, { look: dart }); if (t > 3) { const q = (t * .9 + k * .3) % 1; ctx.globalAlpha = 1 - q; ctx.fillStyle = '#8cc4e6'; ctx.beginPath(); ctx.arc(x + 33, 262 + q * 22, 4, 0, 7); ctx.moveTo(x + 29.5, 260 + q * 22); ctx.lineTo(x + 33, 250 + q * 22); ctx.lineTo(x + 36.5, 260 + q * 22); ctx.fill(); ctx.globalAlpha = 1; }
    });
    // the scene of the crime
    rr(257, 300, 12, 48, 3, '#6d432b'); rr(238, 344, 50, 7, 3.5, '#6d432b'); rr(216, 292, 94, 12, 6, '#8f5c3b'); ctx.beginPath(); ctx.ellipse(263, 289, 38, 8, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.ellipse(263, 288, 25, 4.5, 0, 0, 7); ctx.fillStyle = '#e8e4dc'; ctx.fill(); for (const [a, b2, r] of [[250, 287, 2.4], [262, 289, 1.8], [275, 287, 2.2]]) crumb(a, b2, r);
    ctx.save(); ctx.globalAlpha = .34 + .16 * Math.sin(t * 5); bake('croissant', 263, 286, .84); ctx.restore(); // the ghost of a croissant
    const walk = ease(t / 1.1), x = -50 + walk * 188, bob = walk < 1 ? Math.abs(Math.sin(t * 11)) * 5 : 0; guide(x, 344 - bob, 1.3, 'roll', { look: t > 2.8 ? 6 : 3 }); fedora(x, 344 - bob, 1.3, .04); lens(x + 56, 288 - bob, 1.05, .35);
  }
  const TRAIL = Array.from({ length: 13 }, (_, i) => [96 + i * 25, 340 + Math.sin(i * 1.7) * 7, 3.2 + i % 3]);
  function mirror(t) {
    parlour(); const k = ease((t - .2) / 2.6), x = 60 + k * 318, bob = k > 0 && k < 1 ? Math.abs(Math.sin(t * 10)) * 5 : 0, seen = t > 3.1;
    // a tall mirror, and the culprit in it
    ctx.save(); rr(478, 96, 128, 226, 60, '#e0ac58'); ctx.beginPath(); ctx.roundRect(488, 106, 108, 206, 50); ctx.fillStyle = '#d5e6ea'; ctx.fill(); ctx.clip();
    ctx.fillStyle = '#b98b64'; ctx.fillRect(480, 284, 130, 40); const me = 592 - ease((t - 1.9) / 1) * 50; guide(me, 306, 1.02, 'stand', { look: -3 }); fedora(me, 306, 1.02, -.04);
    for (const [a, b2, r] of [[-15, -38, 2.6], [-4, -34, 3.2], [8, -37, 2.4], [16, -42, 2.8], [2, -28, 2]]) crumb(me + a, 306 + b2, r);
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(500, 190); ctx.lineTo(546, 118); ctx.moveTo(506, 214); ctx.lineTo(520, 192); ctx.stroke(); ctx.restore();
    for (const [a, b2, r] of TRAIL) if (a > x + 8) crumb(a, b2, r);
    const back = seen ? Math.max(0, 1 - (t - 3.1) * 3) * 6 : 0; guide(x - back, 344 - bob - back, 1.3, 'roll', { look: 6 }); fedora(x - back, 344 - bob - back * 2.4, 1.3, .05); lens(x + 56, 296 - bob, 1.05, .35);
    for (const [a, b2, r] of [[14, -40, 2.8], [24, -37, 3.2], [31, -43, 2.4]]) crumb(x - back + a * 1.3, 344 - bob - back + b2 * 1.3, r);
    if (seen) bubble(x - 26, 224, (t - 3.2) * 4, 12, 62, 54, (a, b2) => text('!', a, b2 + 13, 38, 800, INK, 'center'));
  }

  // ---- His Majesty Is Napping: a palace drama with very low stakes ----
  function crown(x, y, s, r = 0, t = 0) {
    ctx.save(); ctx.translate(x, y - 80 * s); ctx.rotate(r); ctx.scale(s, s); rr(-20, -14, 40, 17, 5, '#2a2024'); rr(-37, -21, 74, 9, 3, '#e8b54c');
    for (const sx of [-32, -21, 21, 32]) { ctx.strokeStyle = '#e8b54c'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(sx, -13); ctx.lineTo(sx + Math.sin(t * 3 + sx) * 1.5, 6); ctx.stroke(); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(sx + Math.sin(t * 3 + sx) * (.5 + i * .5), -8 + i * 7, 2.6, 0, 7); ctx.fillStyle = i % 2 ? '#d9432f' : '#f7e3b0'; ctx.fill(); } } ctx.restore();
  }
  function cap(x, y, s, r = 0) { ctx.save(); ctx.translate(x, y - 78 * s); ctx.rotate(r); ctx.scale(s, s); rr(-58, -7, 116, 6, 3, '#3a2b33'); rr(-25, -13, 50, 16, 6, '#4a3741'); rr(-17, -26, 34, 18, 7, '#4a3741'); ctx.beginPath(); ctx.arc(0, -5, 4, 0, 7); ctx.fillStyle = '#e8b54c'; ctx.fill(); ctx.restore(); }
  function palace(t) {
    sky('#a8362a', '#c4483a'); const g = ctx.createRadialGradient(320, 150, 20, 320, 150, 250); g.addColorStop(0, 'rgba(255,214,130,.55)'); g.addColorStop(1, 'rgba(255,214,130,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    rr(196, 60, 248, 202, 14, '#e8b54c'); rr(206, 70, 228, 192, 8, '#f3d38c'); ctx.strokeStyle = '#dba541'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (const [x, y, s] of [[246, 118, .9], [394, 118, .9], [320, 98, 1]]) { ctx.beginPath(); ctx.arc(x - 15 * s, y, 11 * s, Math.PI, 0); ctx.arc(x + 7 * s, y - 2, 13 * s, Math.PI, 0); ctx.moveTo(x - 28 * s, y + 8); ctx.lineTo(x + 24 * s, y + 8); ctx.stroke(); }
    for (const x of [44, 132, 474, 562]) { rr(x, -10, 36, 306, 4, '#7d2119'); rr(x + 6, -10, 7, 306, 3, 'rgba(255,255,255,.12)'); rr(x - 6, 280, 48, 18, 5, '#e8b54c'); }
    for (const x of [106, 534]) { const sw = Math.sin(t * 1.4 + x) * 3; ctx.strokeStyle = '#e8b54c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + sw, 62); ctx.stroke(); ctx.beginPath(); ctx.ellipse(x + sw, 84, 21, 24, 0, 0, 7); ctx.fillStyle = '#f07a45'; ctx.fill(); rr(x + sw - 11, 57, 22, 6, 2, '#e8b54c'); rr(x + sw - 11, 105, 22, 6, 2, '#e8b54c'); }
    rr(-10, 294, 660, 120, 0, '#5d1e18'); rr(170, 270, 300, 30, 6, '#8d3527'); rr(140, 290, 360, 26, 6, '#7a2a20'); ctx.fillStyle = '#d9a03c'; ctx.beginPath(); ctx.moveTo(272, 270); ctx.lineTo(368, 270); ctx.lineTo(430, 400); ctx.lineTo(210, 400); ctx.fill(); ctx.fillStyle = '#c4483a'; ctx.beginPath(); ctx.moveTo(280, 270); ctx.lineTo(360, 270); ctx.lineTo(416, 400); ctx.lineTo(224, 400); ctx.fill();
  }
  function throne() { rr(248, 124, 144, 150, 26, '#b87a24'); rr(260, 136, 120, 138, 18, '#d9432f'); rr(238, 222, 26, 54, 9, '#c98c2f'); rr(376, 222, 26, 54, 9, '#c98c2f'); }
  function zzz(x, y, t) { for (let i = 0; i < 3; i++) { const k = (t * .4 + i / 3) % 1; ctx.globalAlpha = Math.sin(k * Math.PI); text('z', x + k * 34 + Math.sin(k * 7) * 5, y - k * 66, 17 + k * 17, 800, '#fff', 'center'); } ctx.globalAlpha = 1; }
  function court(t) {
    palace(t); throne(); const br = Math.sin(t * 2.2); guide(320, 268 + br * 1.4, 1.12, 'star', { eyes: 'shut' }); crown(320, 269 + br * 1.4, 1.12, .12 + br * .02, t); zzz(368, 172, t);
    const plea = t > .8 && t < 3.2, bow = plea ? Math.abs(Math.sin((t - .8) * 4)) : 0;
    [[146, 'stand', 1], [494, 'light', -1]].forEach(([x, b2, dir], i) => { const l = bow * dir * 16, y = 348; guide(x, y, 1.16, b2, { look: 6 * dir, lift: l, eyes: t > 3.4 ? 'open' : bow > .6 ? 'shut' : 'open' }); cap(x + l * .5, y - Math.abs(l) * .5, 1.16, l * .009); });
    bubble(196, 232, Math.min((t - .9) * 4, (3.3 - t) * 5), -12, 66, 54, (x, y) => text('!!', x, y + 13, 36, 800, INK, 'center'));
  }
  function breakfast(t) {
    palace(t); throne(); const up = t > 2.5, j = up && t < 4.4 ? Math.abs(Math.sin((t - 2.5) * 6)) * 26 : 0, half = t > .5;
    guide(320, 268 - j, 1.12, up ? 'star' : 'star', { eyes: half ? 'open' : 'shut', look: up ? -4 : 0 }); if (half && !up) { ctx.fillStyle = '#f79a58'; ctx.fillRect(298, 195, 45, 9); } crown(320, 268 - j * 1.45, 1.12, up ? Math.sin(t * 12) * .05 * (j > 0 ? 1 : 0) : .1, t);
    guide(494, 348, 1.16, 'light', { look: -6 }); cap(494, 348, 1.16);
    const inn = ease((t - .9) / 1.1), x = -60 + inn * 200; guide(x, 348, 1.16, 'roll', { look: 6 }); cap(x, 348, 1.16);
    // breakfast: a steamer of buns
    ctx.save(); ctx.translate(x + 62, 302); rr(-34, -8, 68, 26, 7, '#c98f52'); rr(-37, -10, 74, 8, 4, '#e2b06f'); for (const dx of [-17, 2, 20]) { ctx.beginPath(); ctx.arc(dx, -13, 12, Math.PI, 0); ctx.fillStyle = '#fff6e6'; ctx.fill(); } ctx.restore(); steam(x + 62, 278, 1, t);
    if (up) bubble(384, 172, (t - 2.6) * 4, -12, 66, 54, (a, b2) => heart(a, b2 + 1, 1.15, ORANGE));
  }

  // ---- Lost Near Saturn: two pilots, no map ----
  function space(t, sp = 8) { sky('#0c1030', '#1d1f55', '#43357a'); for (let i = 0; i < 80; i++) { ctx.globalAlpha = .3 + .6 * Math.abs(Math.sin(t * .9 + i * 1.3)); ctx.beginPath(); ctx.arc(((i * 173 - t * sp * (1 + i % 3)) % 660 + 660) % 660 - 10, (i * 59) % 390, .9 + i % 4 * .5, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.globalAlpha = 1; }
  function saturn(x, y, r, front) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-.3); const ring2 = (a, b2) => { ctx.lineWidth = r * .24; ctx.strokeStyle = '#f7d7a1'; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.75, r * .46, 0, a, b2); ctx.stroke(); ctx.lineWidth = r * .07; ctx.strokeStyle = '#d49a63'; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.58, r * .40, 0, a, b2); ctx.stroke(); };
    ring2(Math.PI, Math.PI * 2); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = '#eea764'; ctx.fill(); ctx.clip(); for (const [dy, h, c] of [[-.62, .2, '#f6c084'], [-.1, .26, '#e2904d'], [.42, .16, '#f6c084']]) { ctx.fillStyle = c; ctx.fillRect(-r, dy * r, r * 2, h * r); } ctx.restore(); ring2(0, Math.PI); ctx.restore(); if (front) front();
  }
  const helmet = (x, y, s) => { ctx.save(); ctx.translate(x, y - 45 * s); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, -4, 48, 0, 7); ctx.fillStyle = 'rgba(200,226,255,.16)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#eef3fb'; ctx.stroke(); ctx.lineCap = 'round'; ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.arc(0, -4, 38, 3.6, 4.4); ctx.stroke(); ctx.restore(); };
  function cockpit(t) {
    space(t, 16); saturn(470 - t * 26, 116, 54);
    ctx.fillStyle = '#dfe4ef'; ctx.beginPath(); ctx.rect(-10, -10, 660, 420); ctx.roundRect(38, 34, 564, 238, 104); ctx.fill('evenodd'); ctx.lineWidth = 8; ctx.strokeStyle = '#b7bfd2'; ctx.beginPath(); ctx.roundRect(38, 34, 564, 238, 104); ctx.stroke();
    const shake = Math.sin(t * 9) * 1.2; guide(226, 342 + shake, 1.35, 'light', { look: t > 2.8 ? 6 : 5 }); helmet(226, 342 + shake, 1.35); guide(414, 342 - shake, 1.35, 'stand', { look: t > 3 && t < 4.4 ? 0 : -5, eyes: t > 4.4 ? 'shut' : 'open' }); helmet(414, 342 - shake, 1.35);
    ctx.fillStyle = '#8b95b0'; ctx.beginPath(); ctx.moveTo(-10, 330); ctx.quadraticCurveTo(320, 288, 650, 330); ctx.lineTo(650, 410); ctx.lineTo(-10, 410); ctx.fill(); ctx.fillStyle = '#a7b0c8'; ctx.beginPath(); ctx.moveTo(-10, 330); ctx.quadraticCurveTo(320, 288, 650, 330); ctx.lineTo(650, 338); ctx.quadraticCurveTo(320, 297, -10, 338); ctx.fill();
    for (let i = 0; i < 9; i++) { const on = Math.sin(t * 4 + i * 2.1) > 0; ctx.beginPath(); ctx.arc(70 + i * 62.5, 341 - Math.sin(i / 8 * Math.PI) * 18, 6, 0, 7); ctx.fillStyle = on ? ['#ffb35c', '#7fe0b0', '#ff7a5c'][i % 3] : '#6b7490'; ctx.fill(); }
    rr(286, 256, 68, 50, 9, '#2a3050'); text('?', 320, 292 + Math.sin(t * 5) * 1.5, 30, 800, '#7fe0b0', 'center');
  }
  function ship(x, y, r, t) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(r); const f2 = 20 + Math.sin(t * 40) * 6; ctx.fillStyle = '#ffb35c'; ctx.beginPath(); ctx.moveTo(-74, -8); ctx.lineTo(-92 - f2, 4); ctx.lineTo(-74, 16); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -8, 50, Math.PI, 0); ctx.fillStyle = 'rgba(190,220,255,.35)'; ctx.fill(); ctx.save(); ctx.beginPath(); ctx.rect(-60, -80, 120, 76); ctx.clip(); guide(-21, 8, .56, 'light', { look: 6 }); guide(21, 8, .56, 'stand', { look: 6 }); ctx.restore(); ctx.lineWidth = 4; ctx.strokeStyle = '#eef3fb'; ctx.beginPath(); ctx.arc(0, -8, 50, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 4, 80, 20, 0, 0, 7); ctx.fillStyle = '#eef1f8'; ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 9, 80, 15, 0, 0, Math.PI); ctx.fillStyle = '#c3cadb'; ctx.fill(); for (const dx of [-44, -15, 15, 44]) { ctx.beginPath(); ctx.arc(dx, 6, 5, 0, 7); ctx.fillStyle = ORANGE; ctx.fill(); } ctx.restore();
  }
  function directions(t) {
    space(t, 5); const tell = t > 2.5, off = ease((t - 4.1) / 1.1), nod = tell ? Math.sin(t * 6) * 2 : 0;
    saturn(452, 200 + nod, 88, () => { ctx.fillStyle = '#3a2430'; const wide = t > 4.3; for (const dx of [-26, 14]) rr(452 + dx - (tell && !wide ? 5 : 0), 172 + nod, 12, wide ? 22 : 18, 6, '#3a2430'); ctx.strokeStyle = '#3a2430'; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.beginPath(); if (wide) ctx.arc(452, 210 + nod, 6, 0, 7); else ctx.arc(452, 200 + nod, 10, .3, Math.PI - .3); ctx.stroke(); });
    const x = -110 + ease(t / 1.4) * 266 + off * 620, y = 236 + Math.sin(t * 2.4) * 6 - off * 175; ship(x, y, off * -.22, t);
    bubble(196, 158, Math.min((t - 1.2) * 4, (2.6 - t) * 5), -14, 66, 54, (a, b2) => text('?', a, b2 + 13, 36, 800, INK, 'center'));
    bubble(392, 116, Math.min((t - 2.6) * 4, (4.4 - t) * 5), 14, 96, 54, (a, b2) => { ctx.strokeStyle = ORANGE; ctx.lineWidth = 7; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(a + 26, b2); ctx.lineTo(a - 24, b2); ctx.moveTo(a - 10, b2 - 14); ctx.lineTo(a - 24, b2); ctx.lineTo(a - 10, b2 + 14); ctx.stroke(); });
  }

  /* The four shows. Each scene: what to draw, how long, when the couch reacts ([time, face]: 2 laughs, 3 cries), and its subtitles. */
  const SHOWS = [
    { title: ['Can This Love Be Translated?', '爱情怎么翻译？'], sad: true, scenes: [
      { draw: crossing, dur: 5.6, lines: [[.6, 1.7, ['(says something)', '（说了一句话）']], [1.7, 3.8, ['(train noise)', '（电车声）']], [4, 5.5, ['Sorry, what?', '你刚刚说什么？']]] },
      { draw: aurora, dur: 6.2, react: [3.2, 2], lines: [[.7, 2.6, ['(says it again)', '（又说了一遍）']], [3, 6, ['Translation: “I like bread.”', '翻译：“我喜欢面包。”']]] },
      { draw: observatory, dur: 6.8, react: [3, 3], lines: [[.6, 2.4, ['(one more time)', '（最后一遍）']], [2.8, 5, ['Translation: “I like you.”', '翻译：“我喜欢你。”']]] }] },
    { title: ['The Last Croissant', '最后一个可颂'], scenes: [
      { draw: suspects, dur: 5.6, lines: [[.8, 2.7, ['Someone ate the last croissant.', '有人吃了最后一个可颂。']], [2.9, 5.4, ['Everyone here is a suspect.', '在场的每个人都有嫌疑。']]] },
      { draw: mirror, dur: 6, react: [3.3, 2], lines: [[.5, 2.9, ['The crumbs lead to…', '碎屑一路通向……']], [3.2, 5.8, ['…me?', '……我？']]] }] },
    { title: ['His Majesty Is Napping', '皇上在午睡'], scenes: [
      { draw: court, dur: 5.6, react: [3.5, 2], lines: [[.8, 3.1, ['Your Majesty, it’s urgent!', '皇上，大事不好了！']], [3.4, 5.4, ['(snoring)', '（呼噜声）']]] },
      { draw: breakfast, dur: 5.8, react: [2.6, 2], lines: [[.4, 1.2, ['…What is it?', '……何事？']], [1.5, 5.6, ['Breakfast is getting cold.', '早膳要凉了。']]] }] },
    { title: ['Lost Near Saturn', '迷路在土星边'], scenes: [
      { draw: cockpit, dur: 5.6, lines: [[.6, 2.6, ['Captain, are we lost?', '船长，我们迷路了吗？']], [2.9, 5.4, ['No. We’re exploring.', '没有，我们在探索。']]] },
      { draw: directions, dur: 6, react: [4.3, 2], lines: [[.8, 2.4, ['Excuse me, which way is home?', '请问，回家往哪边走？']], [2.7, 4.1, ['Left.', '左边。']], [4.5, 5.9, ['…The other left.', '……另一个左边。']]] }] }
  ];
  function drama(dt) {
    let show = SHOWS[d.show], end = show.scenes.length; d.t += dt; d.zap = Math.max(0, d.zap - dt);
    if (d.t > (show.scenes[d.s]?.dur ?? COUNT)) { d.t = 0; if (++d.s > end) nextShow(); } mood();
    show = SHOWS[d.show]; end = show.scenes.length;
    const ending = d.s === end, scene = show.scenes[ending ? end - 1 : d.s], t = d.t, small = canvas.clientWidth < 420 ? 1.3 : 1;
    ctx.save(); const z = 1 + (ending ? 1 : t / scene.dur) * .035; ctx.translate(W / 2, H * .62); ctx.scale(z, z); ctx.translate(-W / 2, -H * .62); scene.draw(ending ? scene.dur : t); ctx.restore();
    const shade = ctx.createLinearGradient(0, 290, 0, H); shade.addColorStop(0, 'rgba(8,9,14,0)'); shade.addColorStop(1, 'rgba(8,9,14,.62)'); ctx.fillStyle = shade; ctx.fillRect(0, 290, W, 110);
    const top = ctx.createLinearGradient(0, 0, 0, 84); top.addColorStop(0, 'rgba(8,9,14,.42)'); top.addColorStop(1, 'rgba(8,9,14,0)'); ctx.fillStyle = top; ctx.fillRect(0, 0, W, 84);
    if (!ending) {
      const line = scene.lines.find(l => t >= l[0] && t < l[1]);
      ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 8;
      text(L(show.title), 26, 26 + 16 * small, 18 * small, 600); ctx.globalAlpha = .82; text(`${d.show + 1} / ${SHOWS.length}`, W - 26, 26 + 16 * small, 18 * small, 500, '#fff', 'right'); ctx.globalAlpha = 1;
      if (line) text(L(line[2]), W / 2, 382, 23 * small, 600, '#fff', 'center');
      ctx.shadowBlur = 0;
      const dip = Math.max(d.s ? 1 - t / .35 : 0, d.s < end - 1 ? 1 - (scene.dur - t) / .35 : 0); if (dip > 0 && !still.matches) { ctx.fillStyle = `rgba(10,11,16,${dip})`; ctx.fillRect(0, 0, W, H); }
    } else {
      const k = Math.min(1, t / .35), left = Math.max(1, Math.ceil(COUNT - t));
      ctx.fillStyle = `rgba(12,13,20,${.84 * k})`; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = k;
      ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.arc(W / 2, 156, 46, 0, 7); ctx.stroke();
      ctx.strokeStyle = ORANGE; ctx.beginPath(); ctx.arc(W / 2, 156, 46, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, t / COUNT)); ctx.stroke();
      text(String(left), W / 2, 169, 38, 700, '#fff', 'center'); ctx.globalAlpha = .7 * k; text(L(TEXT.next), W / 2, 246, 17 * small, 500, '#fff', 'center'); ctx.globalAlpha = k; text(L(SHOWS[(d.show + 1) % SHOWS.length].title), W / 2, 282, 26 * small, 600, '#fff', 'center'); ctx.globalAlpha = 1;
    }
    if (d.zap > 0) zap(d.zap / ZAP);
  }
  // Changing channel: the picture folds into a bright line for a blink.
  function zap(k) {
    const open = ease(1 - k), h = H * open; ctx.fillStyle = '#08090d'; ctx.fillRect(0, 0, W, (H - h) / 2); ctx.fillRect(0, (H + h) / 2, W, (H - h) / 2);
    ctx.fillStyle = `rgba(255,255,255,${.9 * k})`; ctx.fillRect(0, (H - h) / 2, W, Math.max(3, h)); 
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
  function mask(x, y, s, color) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-33.5, -67, 67, 24, 6, color); ctx.beginPath(); ctx.moveTo(-32, -58); ctx.lineTo(-47, -66); ctx.lineTo(-44, -50); ctx.closePath(); ctx.fill(); rr(-16.5, -63, 10, 16, 5, '#fff'); rr(6.5, -63, 10, 16, 5, '#fff'); ctx.restore(); }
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
    const hero = (x, y, r) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); flame(0, -36, 112, 122, t, '#f2683a'); flame(0, -34, 86, 88, t + 2, '#ffc15a'); guide(0, 0, 1, 'fire', { look: 3 }); ctx.restore(); };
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
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.PI + Math.sin(t * 1.7) * .1); ctx.translate(0, 46); guide(0, 0, 1.4, 'stand'); mask(0, 0, 1.4, '#6f9468'); ctx.restore();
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
    cape(326, hy, 1.4, t, '#d9623c', 1.25); guide(320, hy, 1.4, rise > .5 ? 'cheer' : 'roll', { eyes: hit && t > 3.1 ? 'shut' : 'open' });
    ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.arc(300, hy - 122, 15, 0, 7); ctx.arc(320, hy - 131, 18, 0, 7); ctx.arc(340, hy - 122, 15, 0, 7); ctx.fill(); rr(293, hy - 124, 54, 18, 5, '#fff3d6');
    ctx.save(); ctx.translate(370 + rise * 11, hy - 42 - rise * 39); ctx.rotate(.95 - rise * .75); rr(-6, -86, 12, 96, 6, '#8b5a37'); rr(-13, -72, 26, 62, 10, '#e4b57e'); rr(-9, -7, 18, 15, 7, '#e8894a'); ctx.restore();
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

  /* ---------- channel 3: The Snack League ----------
     An original superhero-team comedy. Monday, a giant alarm clock, rises over the city; the snacks arrive one by one,
     line up, and take turns at it; the guide somersaults onto the snooze button, bounces clean out of the TV and lands on
     the couch. The guide is a rendered film strip (hero-a/-b.webp, 99 frames of a 300-unit square, 10 per row, feet at
     50% / 75%): 0-11 ready (loops), 12-17 wind up, 18-23 take off, 24-35 somersault, 36-50 hero landing, 51-62 hop and
     sit, 63-86 swinging its legs (loops), 87-98 up again. The others are single pictures: name, name-go, name-yay. */
  const f = { t: 0, out: false, back: false }, TEAM = 2, FIGHT = 5.5, DIVE = 7.7, LEAP = 8.45, HOME = 13, FILM = 15.2;
  const CREW = [['pickle', 96, 2.2, ['Pickle', '酸黄瓜'], '#a9c79f'], ['toast', 226, 2.7, ['Toast', '吐司'], '#f3c98d'], ['boba', 548, 3.2, ['Boba', '珍珠奶茶'], '#e4bf9b']];
  const REEL = ['hero-a', 'hero-b', 'pickle', 'toast', 'boba', 'pickle-go', 'toast-go', 'boba-go', 'pickle-yay', 'toast-yay', 'boba-yay', 'slice', 'clock-mad', 'clock-oops', 'clock-sleep'];
  const CLOCK = { x: 462, y: 332, s: 1.5 }, BELL = { x: 462, y: 104, s: 1.2 }, SPOT = { x: 312, y: 324, s: 1.06 }; // the clock, its button, where the guide comes home to
  const strip = i => { const a = i < 50, pic = sprite(a ? 'hero-a' : 'hero-b'), n = a ? i : i - 50; return pic.complete && pic.naturalWidth ? [pic, n % 10 * pic.naturalWidth / 10, Math.floor(n / 10) * pic.naturalWidth / 10, pic.naturalWidth / 10] : null; };
  function heroAt(i, x, y, s, flip = 1) { const c = strip(Math.round(i)); if (!c) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s); ctx.drawImage(c[0], c[1], c[2], c[3], c[3], -150, -225, 300, 300); ctx.restore(); }
  function slam(str, x, y, px, k, color, align = 'left', track = 0) {
    if (k <= 0 || !str) return;
    k = Math.min(1, k); const z = 1 + (1 - ease(k)) * .12; ctx.save(); ctx.globalAlpha = Math.min(1, k * 2.5); ctx.translate(x, y); ctx.scale(z, z); 
    if ('letterSpacing' in ctx) ctx.letterSpacing = track + 'px';
    text(str, 0, 0, px, 900, color, align); if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; ctx.restore();
  }
  function night(t, near, moonY, moonR) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b0b0d'); g.addColorStop(1, '#3a3a3e'); ctx.fillStyle = g; ctx.fillRect(-10, -10, W + 20, H + 20);
    ctx.fillStyle = '#fff'; for (let i = 0; i < 34; i++) { ctx.globalAlpha = .2 + .5 * Math.abs(Math.sin(i * 7.3 + t * (1 + i % 3))); ctx.fillRect(i * 83 % W, i * 47 % 190, i % 7 ? 1.6 : 2.6, i % 7 ? 1.6 : 2.6); } ctx.globalAlpha = 1;
    for (const [seed, base, col, win, sp] of [[3, 250, '#26262a', 'rgba(255,255,255,.14)', 5], [8, 300, '#161618', 'rgba(255,255,255,.34)', 13]]) for (let i = -1; i < 12; i++) {
      const w = 66, x = i * w - t * sp % w, id = i + Math.floor(t * sp / w), h = 40 + ((id * seed * 37 % 97) + 97) % 97; ctx.fillStyle = col; ctx.fillRect(x, base - h + 60, w - 6, 260);
      ctx.fillStyle = win; for (let a = 0; a < 3; a++) for (let b2 = 0; b2 < 5; b2++) if ((id * 5 + a * 3 + b2 * 7 + seed) % 4 === 0) ctx.fillRect(x + 10 + a * 16, base - h + 74 + b2 * 20, 7, 10);
    }
    // a full moon right behind the guide, so black reads on black
    if (moonR > 0) { ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.beginPath(); ctx.arc(near, moonY, moonR * 1.18, 0, 7); ctx.fill(); ctx.fillStyle = '#f6f5f2'; ctx.beginPath(); ctx.arc(near, moonY, moonR, 0, 7); ctx.fill(); }
  }
  function dust(x, y, k) { if (k <= 0 || k >= 1) return; ctx.fillStyle = `rgba(255,255,255,${.5 * (1 - k)})`; for (const dir of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x + dir * (34 + k * (40 + i * 22)), y - 4 - i * 5 * k, (13 - i * 2.5) * (1 - k * .5), 0, 7); ctx.fill(); } }
  // how squashed something is, k seconds after it lands
  const mochi = k => k < 0 ? 1.05 : 1 - .16 * Math.exp(-k * 9) * Math.cos(k * 20);
  // a single picture, feet at (x, y)
  function cast(name, x, y, k = 1, { turn = 0, sx = 1, sy = 1, up = 0 } = {}) {
    const pic = sprite(name); if (!pic.complete || !pic.naturalWidth) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * sx, k * sy); if (turn) { ctx.translate(0, -52); ctx.rotate(turn); ctx.translate(0, 52); } ctx.drawImage(pic, -120, -190 - up, 240, 240); ctx.restore();
  }
  function roof(y = 318) { rr(-20, y, W + 40, 130, 0, '#000'); rr(-20, y - 4, W + 40, 6, 3, '#6b6b70'); }
  // comic impact: short rays that shoot outwards
  function hit(x, y, k, size = 1) {
    if (k <= 0 || k >= 1) return; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.globalAlpha = 1 - k * k;
    for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + .3, r = (26 + 74 * ease(k)) * size * (i % 2 ? 1 : .8), l = 30 * (1 - k) * size; ctx.lineWidth = 6 * (1 - k) + 1; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * (r + l), y + Math.sin(a) * (r + l)); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
  function streaks(t, dir, a) { // speed lines
    ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineWidth = 2.5;
    for (let i = 0; i < 13; i++) { const v = (t * (2.2 + i % 3 * .5) + i * .377) % 1, x = dir > 0 ? v * (W + 240) - 200 : W - v * (W + 240) + 40; ctx.globalAlpha = a * (.18 + .3 * (i % 3) / 2); ctx.beginPath(); ctx.moveTo(x, 34 + i * 21.5); ctx.lineTo(x + 70 + i % 4 * 28, 34 + i * 21.5); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
  const HITS = [FIGHT + .5, FIGHT + 1.05, FIGHT + 1.5, FIGHT + 1.66, FIGHT + 1.82]; // pickle, toast, three pearls
  function monday(t, mood, x, y, k) { // the clock flinches at every hit and rattles while it is angry
    let push = 0; for (const h of HITS) if (t > h) push += Math.exp(-(t - h) * 9) * (h === HITS[0] ? 26 : 14);
    const ring = mood === 'clock-mad' ? Math.sin(t * 55) * 1.6 : 0; cast(mood, x + push + ring, y, k, { turn: push * .006 + ring * .004 });
  }
  function assemble(t, n) {
    const close = ease((t - 4.15) / 1.2), pan = (t - 3.7) * 9 * clamp((t - 3.7) / .4); // the camera moves in and drifts past the team
    ctx.save(); ctx.translate(W / 2, 300); ctx.scale(1 + close * .1, 1 + close * .1); ctx.translate(-W / 2, -300);
    night(t + pan * .12, 392 - pan * .3, 226, 116 * ease((t - 3.3) / .4)); roof();
    CREW.forEach(([name, x0, at, label2, tint], i) => {
      const k = t - at, x = x0 - pan * (i === 2 ? 1.1 : .7); if (k < -.4) return;
      const sq = mochi(k); let dx = 0, dy = 0, turn = 0;
      if (i === 0 && k < 0) { dy = -((k / .3) ** 2) * 380; streakDown(x, 318 + dy); } // drops from the sky
      if (i === 1 && k < .3) { const u = clamp((k + .4) / .7); dy = 170 * (1 - u) - 4 * u * (1 - u) * 230; turn = -(1 - u) * 6.283; } // pops up like toast
      if (i === 2 && k < .12) { const u = clamp((k + .4) / .52); dx = (1 - ease(u)) * 330; turn = -.2 * (1 - u); } // skids in from the side
      const s2 = i === 1 ? mochi(k - .3) : sq; cast(name, x + dx, 322 + dy, 1.12, { turn, sx: 1 / Math.sqrt(s2), sy: s2 });
      dust(x, 322, (k - (i === 1 ? .3 : 0)) / .5);
      if (k > .3) { ctx.globalAlpha = clamp((k - .3) * 6); text(label2[n], x, 366, 22, 800, tint, 'center'); ctx.globalAlpha = 1; }
    });
    const k = t - 3.7; if (k > -.32) { const x = 392 - pan * .3, y = 322 - (k < 0 ? (k / .3) ** 2 * 380 : 0); if (k < 0) streakDown(x, y); heroAt(k < 0 ? 35 : k < .55 ? 36 + k * 26 : (k * 12) % 12, x, y, 1.36); dust(x, 322, k / .5); hit(x, 318, k / .35, .8); if (k > .2) { ctx.globalAlpha = clamp((k - .2) * 6); text(L(['And me', '还有我']), x, 366, 22, 800, '#fff', 'center'); ctx.globalAlpha = 1; } }
    ctx.restore();
    slam(L(['The Snack League', '零食联盟']), W / 2, n ? 92 : 82, n ? 76 : 62, (t - 4.25) / .2, '#fff', 'center', n ? 8 : -1);
  }
  function streakDown(x, y) { ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; for (const o of [-34, 0, 34]) { ctx.beginPath(); ctx.moveTo(x + o, y - 150); ctx.lineTo(x + o, y - 235); ctx.stroke(); } }
  function fight(t) {
    const u = t - FIGHT, near = clamp((t - DIVE + .15) / .3); ctx.save(); const z = 1 + .06 * ease(near); ctx.translate(CLOCK.x, 220); ctx.scale(z, z); ctx.translate(-CLOCK.x, -220);
    night(t * 6, CLOCK.x, 214, 0); streaks(t, -1, clamp(u * 5)); roof();
    monday(t, 'clock-mad', CLOCK.x + (1 - ease(u / .3)) * 260, CLOCK.y, CLOCK.s);
    // pickle flies in head first, bounces off and stands up on the left
    if (u < .5) cast('pickle-go', -90 + 440 * (u / .5) ** 1.3, 250, 1.15); else { const k = clamp((u - .5) / .5); cast(k < 1 ? 'pickle-go' : 'pickle', 350 - 286 * k, 322 - 4 * k * (1 - k) * 120 - 72 * (1 - k), 1.1, { turn: k < 1 ? -k * 6.283 : 0 }); }
    // toast throws a slice, boba shoots pearls
    if (u > .3) { const k = clamp((u - .3) / .25); cast('toast-go', -80 + 238 * ease(k), 324, 1.1, { turn: u > .8 ? Math.max(0, .16 - (u - .8) * .6) : 0 }); }
    if (u > .82 && u < 1.32) { const k = (u - .82) / .23, pic = sprite('slice'), back = k > 1, x = back ? 385 - (k - 1) * 190 : 205 + 180 * k, y = back ? 200 - (k - 1) * 170 : 240 - 40 * k; if (pic.naturalWidth) { ctx.save(); ctx.translate(x, y); ctx.rotate(u * 22); ctx.drawImage(pic, -32, -32, 64, 64); ctx.restore(); } }
    if (u > .9) { const k = clamp((u - .9) / .25); cast('boba-go', -80 + 332 * ease(k), 326, 1.1); }
    for (const h of HITS.slice(2)) { const k = (t - h + .2) / .2; if (k > 0 && k < 1) { ctx.fillStyle = '#3a2a26'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(312 + 88 * k, 250 - 34 * k, 10, 0, 7); ctx.fill(); ctx.stroke(); } }
    for (const [i, h] of HITS.entries()) hit(i ? 398 : 385, i > 1 ? 214 : 205, (t - h) / .3, i ? .7 : 1.1);
    // the guide: runs up and somersaults onto the button
    const k = (t - DIVE) / (LEAP - DIVE); if (k > 0) { const e = clamp(k), x = 90 + (BELL.x - 90) * e, top = 40, h = 4 * e * (1 - e); heroAt(e < .2 ? 18 + 5.9 * e / .2 : 24 + 11.4 * (e - .2) / .8, x, 318 + (BELL.y - 318) * e + h * (top - (318 + BELL.y) / 2), BELL.s); }
    ctx.restore();
  }
  function snoozed(t, n, live) {
    const u = t - LEAP, asleep = u > .9; night(9 + t, CLOCK.x, 208, 158 * ease((u - .2) / .5)); roof();
    const sq = 1 - .2 * Math.exp(-u * 6) * Math.cos(u * 16), doze = asleep ? Math.sin(t * 2) : 0; cast(asleep ? 'clock-sleep' : 'clock-oops', CLOCK.x, CLOCK.y, CLOCK.s, { sx: 1 / Math.sqrt(sq) - doze * .008, sy: sq + doze * .012 });
    hit(BELL.x, BELL.y, u / .45, 1.6);
    if (asleep) for (let i = 0; i < 3; i++) { const k = (t * .45 + i / 3) % 1; ctx.globalAlpha = Math.sin(k * Math.PI); text('z', 584 + k * 26 + Math.sin(k * 6) * 4, 92 - k * 58, 18 + k * 16, 800, '#fff', 'center'); } ctx.globalAlpha = 1;
    ['pickle', 'toast', 'boba'].forEach((name, i) => { const k = t * 2.2 + i * .33, up = asleep && u < 3.4 ? Math.abs(Math.sin(k * Math.PI)) * 22 : 0; cast(asleep ? name + '-yay' : name, 54 + i * 84, 324 - up, 1); });
    slam(L(['Five more', '再睡']), 28, n ? 86 : 78, n ? 56 : 46, (u - 1.1) / .2, '#fff'); slam(L(['minutes.', '五分钟。']), 28, n ? 152 : 128, n ? 56 : 46, (u - 1.25) / .2, '#fff');
    const home = t - HOME - 1.15; if (home > 0 || !live) heroAt(!live ? 0 : home < .5 ? 36 + home * 28 : (home * 12) % 12, SPOT.x, SPOT.y, SPOT.s);
  }
  function film(dt) {
    f.t += dt; if (f.t > FILM) { f.t = 0; f.out = f.back = false; }
    const t = f.t, n = zh() ? 1 : 0, live = !still.matches;
    if (live && !f.out && t >= LEAP && t < HOME - 1) { f.out = true; jumpOut(); }
    if (f.out && !f.back && t >= HOME) { f.back = true; jumpBack(); }
    const hits = [.95, 2.2, 3, 3.2, 3.7, 4.25, ...HITS, LEAP], kick = live ? Math.max(0, ...hits.map(h => t > h ? 1 - (t - h) / .24 : 0)) : 0;
    ctx.save(); ctx.translate(Math.sin(t * 90) * kick * 5, Math.cos(t * 70) * kick * 6);
    if (t < TEAM) { // Monday rises over the rooftops
      const up = pop((t - .25) / .75), z = 1 + .05 * clamp(t / TEAM); ctx.save(); ctx.translate(W / 2, 200); ctx.scale(z, z); ctx.translate(-W / 2, -200);
      night(t, W / 2, 222, 132 * ease(t / .4)); monday(0, 'clock-mad', W / 2 + (t > .95 ? Math.sin(t * 60) * 2.4 : 0), 372 + (1 - up) * 330, 1.62); roof(326); ctx.restore();
      slam(L(['Monday.', '星期一。']), 26, 62, n ? 52 : 46, (t - .95) / .16, '#fff');
    } else if (t < FIGHT) assemble(t, n); else if (t < LEAP) fight(t); else snoozed(t, n, live);
    ctx.restore();
    const cut = Math.max(0, ...[TEAM, FIGHT, LEAP].map(c => t > c ? 1 - (t - c) / .16 : 0)); if (cut > 0 && live) { ctx.fillStyle = `rgba(255,255,255,${cut * .85})`; ctx.fillRect(0, 0, W, H); }
    const dip = Math.max(1 - t / .3, 1 - (FILM - t) / .3, 0); if (dip > 0 && live) { ctx.fillStyle = `rgba(6,7,14,${dip})`; ctx.fillRect(0, 0, W, H); }
  }

  /* The jump itself happens in the page: bounce off the snooze button, one full somersault over the gap, a three-point landing
     on the couch, then it hops round and sits. One clock drives the frame, the place and the size. */
  const room = root.querySelector('.off-room'), bezel = root.querySelector('.off-bezel'), flyer = root.querySelector('.off-hero'), says = root.querySelector('.off-hero-say'), couch = root.querySelector('.off-couch');
  const reel = root.querySelector('.off-hero-pic'), rc = reel.getContext('2d'); let flight = 0, spot = null;
  function stopJump() { cancelAnimationFrame(flight); flight = 0; flyer.hidden = true; delete root.dataset.landed; }
  function spots() {
    const zoom = +getComputedStyle(document.documentElement).zoom || 1, o = room.getBoundingClientRect(), c = couch.getBoundingClientRect(), v = canvas.getBoundingClientRect(), k = c.width / 460, q = v.width / W, size = 300 * 1.5625 * k;
    flyer.style.width = flyer.style.height = size / zoom + 'px'; const px = Math.round(Math.min(440, size * Math.min(2, devicePixelRatio || 1))); if (reel.width !== px) reel.width = reel.height = px;
    const at = (x, y) => [(x - o.left - size / 2) / zoom, (y - o.top - size * .75) / zoom];
    spot = { tv: at(v.left + BELL.x * q, v.top + BELL.y * q), tvScale: BELL.s * q / (1.5625 * k), home: at(v.left + SPOT.x * q, v.top + SPOT.y * q), homeScale: SPOT.s * q / (1.5625 * k), seat: at(c.left + 140 * k, c.top + 236 * k), unit: size / zoom };
  }
  function show3(i, p, s, flip = 1) {
    const c = strip(i = Math.max(0, Math.min(98, Math.round(i)))); if (!c) return;
    rc.clearRect(0, 0, reel.width, reel.width); rc.drawImage(c[0], c[1], c[2], c[3], c[3], 0, 0, reel.width, reel.width);
    flyer.style.transform = `translate(${p[0]}px,${p[1]}px) scale(${s})`; reel.style.transform = flip < 0 ? 'scaleX(-1)' : '';
  }
  // Over the gap: an arc that rises above both ends, slow at the top.
  function arc(a, b, k) { const top = Math.min(a[1], b[1]) - spot.unit * .12, x = a[0] + (b[0] - a[0]) * k, h = 4 * k * (1 - k); return [x, a[1] + (b[1] - a[1]) * k + h * (top - (a[1] + b[1]) / 2)]; }
  function play(step) { let start = 0; const go = now => { if (!start) start = now; if (mode !== 'film' || !step((now - start) / 1000)) { return; } flight = requestAnimationFrame(go); }; flight = requestAnimationFrame(go); }
  const jolt = (el, frames, ms = 620) => el.animate(frames, { duration: ms, easing: 'ease-out' });
  const give = r => jolt(bezel, [{ transform: 'none' }, { transform: `translateX(${7 * r}px) rotate(${.7 * r}deg)` }, { transform: `translateX(${-4 * r}px) rotate(${-.4 * r}deg)` }, { transform: `translateX(${2 * r}px)` }, { transform: 'none' }]);
  function plop() { jolt(couch, [{ transform: 'none' }, { transform: 'scale(1.012,.965)' }, { transform: 'scale(.997,1.01)' }, { transform: 'none' }], 420); cheer(); }
  const PUSH = .16, AIR = .72, LAND = 1.12;
  function jumpOut() {
    stopJump(); spots(); flyer.hidden = false; show3(18, spot.tv, spot.tvScale); let off = false, down = false, sat = false;
    play(t => {
      const { tv: a, tvScale: z, seat } = spot;
      if (t < PUSH) { show3(18 + 3 * t / PUSH, a, z); return true; }
      if (!off) { off = true; give(-1); }
      if (t < PUSH + AIR) { const k = (t - PUSH) / AIR; show3(k < .22 ? 21 + 2.9 * k / .22 : 24 + 11.4 * (k - .22) / .78, arc(a, seat, k), z + (1 - z) * k); return true; }
      if (!down) { down = true; root.dataset.landed = 'true'; plop(); }
      const u = t - PUSH - AIR; if (!sat && u > .9) { sat = true; plop(); }
      show3(u < LAND ? 36 + 26 * u / LAND : 63 + (u - LAND) * 14 % 24, seat, 1); return true;
    });
  }
  function jumpBack() {
    if (!flight) return; cancelAnimationFrame(flight); spots(); delete root.dataset.landed; let gone = false;
    play(t => {
      const { home, homeScale, seat } = spot;
      if (t < .46) { show3(87 + 11 * t / .46, seat, 1, -1); return true; }
      if (!gone) { gone = true; plop(); }
      const k = (t - .46) / .69; if (k < 1) { show3(k < .22 ? 18 + 5.9 * k / .22 : 24 + 11.4 * (k - .22) / .78, arc(seat, home, k), 1 + (homeScale - 1) * k, -1); return true; }
      flyer.hidden = true; flight = 0; give(.7); return false;
    });
  }

  /* ---------- loop ---------- */
  const channels = { drama, bread, film };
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
    if (mode === 'drama') d.t = 3.7;
    if (mode === 'bread') b.t = [4.6, 5.2, 5.2][b.s];
    if (mode === 'film') f.t = 5.2;
    draw(0);
  }
  function refresh() { if (still.matches) { cancelAnimationFrame(frame); frame = 0; poster(); } else { last = 0; draw(0); run(); } }
  function cheer() { hop.classList.remove('is-hop'); void hop.getBoundingClientRect(); hop.classList.add('is-hop'); }
  function label() { tv.setAttribute('aria-label', L(TEXT.labels[mode])); tv.dataset.cursorLabel = TEXT.labels[mode][0]; tv.dataset.cursorLabelZh = TEXT.labels[mode][1]; }
  function show(next) {
    if (next !== mode) { mode = next; if (mode === 'drama') { d.show = d.s = d.t = 0; } if (mode === 'bread') { b.s = 0; b.t = 0; } stopJump(); if (mode === 'film') { f.t = 0; f.out = f.back = false; REEL.forEach(sprite); } }
    root.dataset.on = mode; mood();
    things.forEach(x => x.setAttribute('aria-pressed', String(x.dataset.thing === mode)));
    label(); cheer(); refresh();
  }
  const loaves = [...root.querySelectorAll('.off-more')], pile = () => loaves.forEach((x, i) => x.classList.toggle('is-in', i < b.n));
  function more() {
    if (mode === 'drama') { nextShow(); cheer(); if (still.matches) poster(); }
    if (mode === 'bread') { b.n = (b.n + 1) % (loaves.length + 1); nextHero(); pile(); cheer(); if (still.matches) poster(); }
    if (mode === 'film') { stopJump(); f.t = 0; f.out = f.back = false; if (still.matches) poster(); }
  }
  tv.addEventListener('click', more);
  // Picking the thing that is already on asks for more of it.
  things.forEach(x => x.addEventListener('click', () => x.dataset.thing === mode ? more() : show(x.dataset.thing)));
  label(); mood();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; root.classList.toggle('is-live', visible); if (visible) refresh(); else if (mode === 'film') { stopJump(); f.t = 0; f.out = f.back = false; } }, { threshold: .15 }).observe(root.querySelector('.off-room'));
  document.addEventListener('visibilitychange', () => { last = 0; run(); });
  still.addEventListener('change', refresh);
  addEventListener('resize', () => { if (mode === 'film' && f.out) { stopJump(); f.t = 0; f.out = f.back = false; } if (still.matches || !frame) draw(0); });
  new MutationObserver(() => { label(); says.textContent = zh() ? '怎么样？' : 'How was that?'; if (still.matches) poster(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
})();
