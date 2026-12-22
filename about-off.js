/* About > Off the clock. The TV is one canvas with two channels: a K-drama that always
   rolls into the next episode, and bread in the oven (each tap puts one more loaf on the couch). Only draws while on screen. */
(() => {
  const root = document.querySelector('.ab-off');
  if (!root) return;
  const tv = root.querySelector('.off-tv'), canvas = root.querySelector('.off-screen'), ctx = canvas.getContext('2d');
  const things = [...root.querySelectorAll('.off-thing')], hop = root.querySelector('.off-hop');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const W = 640, H = 400, ORANGE = '#ee9a5d';
  const zh = () => document.documentElement.dataset.language === 'zh';
  const TEXT = {
    lines: [['You came.', '你来了。'], ['It’s raining. Of course I came.', '下雨了，我当然会来。']],
    episode: [n => `Episode ${n}`, n => `第 ${n} 集`],
    next: ['Next episode', '下一集'],
    labels: { drama: ['Skip', '跳过'], bread: ['One more', '再来一个'] }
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

  /* ---------- channel 1: one more episode ---------- */
  let d = { t: 0, ep: 1 };
  const SCENE = 7, COUNT = 4;
  const nextEpisode = () => { d.t = 0; d.ep = d.ep >= 16 ? 1 : d.ep + 1; };
  const drops = Array.from({ length: 70 }, (_, i) => ({ x: (i * 97) % 700, y: (i * 151) % 420, s: 420 + (i * 37) % 180 }));
  function drama(dt) {
    d.t += dt; if (d.t > SCENE + COUNT) nextEpisode();
    const t = d.t, zoom = 1 + Math.min(t, SCENE) * .018;
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#20232d'); sky.addColorStop(1, '#3a3d4a');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W / 2, 250); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -250);
    for (const [x, h, w] of [[-10, 150, 110], [118, 205, 90], [430, 180, 96], [540, 230, 120]]) {
      rr(x, 312 - h, w, h + 10, 8, '#2b2e39');
      for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) if ((x + r * 3 + c * 5) % 4 < 2) rr(x + 20 + c * 36, 332 - h + r * 38, 16, 20, 3, '#6b6560');
    }
    ctx.fillStyle = '#262932'; ctx.fillRect(-60, 312, W + 120, 200);
    const glow = ctx.createRadialGradient(410, 118, 6, 410, 118, 210); glow.addColorStop(0, 'rgba(255,212,158,.62)'); glow.addColorStop(1, 'rgba(255,212,158,0)');
    ctx.fillStyle = glow; ctx.fillRect(150, -100, 520, 460);
    rr(407, 118, 6, 200, 3, '#14161b'); rr(392, 104, 36, 18, 9, '#ffe2b8');
    ctx.fillStyle = 'rgba(255,212,158,.13)'; ctx.beginPath(); ctx.ellipse(312, 326, 150, 15, 0, 0, 7); ctx.fill();
    // They step closer under one umbrella.
    const near = Math.min(1, Math.max(0, (t - .4) / 2.6)), ease = near * near * (3 - 2 * near);
    const lx = 268 - (1 - ease) * 64, rx = 340;
    guide(rx, 326, .86, '#121317', { look: -5, eyes: t > 4.6 ? 'shut' : 'open' });
    guide(lx, 326, .86, ORANGE, { look: 5, eyes: t > 4.6 ? 'shut' : 'open', lift: near < 1 ? Math.sin(t * 11) * 4 : 0 });
    ctx.strokeStyle = '#e9e9ec'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(306, 296); ctx.lineTo(306, 190); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(206, 232); ctx.bezierCurveTo(212, 164, 400, 164, 406, 232);
    ctx.quadraticCurveTo(381, 216, 356, 232); ctx.quadraticCurveTo(331, 216, 306, 232); ctx.quadraticCurveTo(281, 216, 256, 232); ctx.quadraticCurveTo(231, 216, 206, 232);
    ctx.fillStyle = '#f3f1ee'; ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(226,232,246,.34)'; ctx.lineWidth = 1.6; ctx.beginPath();
    for (const p of drops) { p.y += p.s * dt; p.x -= p.s * dt * .16; if (p.y > H) { p.y = -20; p.x = (p.x + 733) % 760; } ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 3, p.y + 17); }
    ctx.stroke();
    text(zh() ? TEXT.episode[1](d.ep) : TEXT.episode[0](d.ep), 30, 46, 20, 600);
    if (t < SCENE) {
      const line = t > 1 && t < 3.4 ? TEXT.lines[0] : t > 3.8 ? TEXT.lines[1] : null;
      if (line) { ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 8; text(L(line), W / 2, 374, 24, 600, '#fff', 'center'); ctx.shadowBlur = 0; }
    } else {
      const k = Math.min(1, (t - SCENE) / .35), left = Math.max(1, Math.ceil(COUNT - (t - SCENE)));
      ctx.fillStyle = `rgba(16,17,21,${.62 * k})`; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = k;
      ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.arc(W / 2, 176, 46, 0, 7); ctx.stroke();
      ctx.strokeStyle = ORANGE; ctx.beginPath(); ctx.arc(W / 2, 176, 46, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, (t - SCENE) / COUNT)); ctx.stroke();
      text(String(left), W / 2, 189, 38, 700, '#fff', 'center'); text(L(TEXT.next), W / 2, 270, 26, 600, '#fff', 'center');
      ctx.globalAlpha = 1;
    }
  }

  /* ---------- channel 2: bread in the oven ---------- */
  let b = { t: 0, n: 0 };
  const mix = (a, c, k) => `rgb(${a.map((v, i) => Math.round(v + (c[i] - v) * k)).join()})`;
  function bread(dt) {
    b.t += dt; if (b.t > 7.5) b.t = 0;
    const bake = Math.min(1, b.t / 4.6), k = bake * bake * (3 - 2 * bake), done = Math.max(0, b.t - 4.6);
    ctx.fillStyle = '#2a1d17'; ctx.fillRect(0, 0, W, H);
    const heat = ctx.createRadialGradient(W / 2, 330, 20, W / 2, 300, 380); heat.addColorStop(0, `rgba(245,150,74,${.72 + Math.sin(b.t * 3) * .05})`); heat.addColorStop(1, 'rgba(245,150,74,0)');
    ctx.fillStyle = heat; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#8c5a3a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 306); ctx.lineTo(W, 306); for (let x = 30; x < W; x += 58) { ctx.moveTo(x, 306); ctx.lineTo(x, 316); } ctx.stroke();
    const puff = done > 0 && done < .5 ? Math.sin(done * Math.PI * 2) * .05 : 0;
    ctx.save(); ctx.translate(W / 2, 302); ctx.scale(1 + k * .16 + puff, .62 + k * .5 + puff); ctx.translate(0, -17 * 5);
    loaf(0, 0, 5, mix([246, 224, 190], [214, 137, 70], k), mix([250, 236, 212], [250, 222, 172], k)); ctx.restore();
    if (bake > .55) {
      ctx.strokeStyle = `rgba(255,240,222,${Math.min(.5, (bake - .55) * 1.4)})`; ctx.lineWidth = 7; ctx.lineCap = 'round';
      for (const [x, o] of [[250, 0], [320, 1.4], [390, 2.6]]) { ctx.beginPath(); for (let i = 0; i <= 12; i++) { const y = 84 - i * 5; ctx.lineTo(x + Math.sin(i * .55 + b.t * 3 + o) * 8, y); } ctx.stroke(); }
    }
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
    if (mode === 'drama') d.t = 4.2;
    if (mode === 'bread') b.t = 4.7;
    draw(0);
  }
  function refresh() { if (still.matches) { cancelAnimationFrame(frame); frame = 0; poster(); } else { last = 0; draw(0); run(); } }
  function cheer() { hop.classList.remove('is-hop'); void hop.getBoundingClientRect(); hop.classList.add('is-hop'); }
  function label() { tv.setAttribute('aria-label', L(TEXT.labels[mode])); tv.dataset.cursorLabel = TEXT.labels[mode][0]; tv.dataset.cursorLabelZh = TEXT.labels[mode][1]; }
  function show(next) {
    if (next !== mode) { mode = next; if (mode === 'drama') d.t = 0; if (mode === 'bread') b.t = 0; }
    root.dataset.on = mode;
    things.forEach(x => x.setAttribute('aria-pressed', String(x.dataset.thing === mode)));
    label(); cheer(); refresh();
  }
  const loaves = [...root.querySelectorAll('.off-more')], pile = () => loaves.forEach((x, i) => x.classList.toggle('is-in', i < b.n));
  function more() {
    if (mode === 'drama') { nextEpisode(); cheer(); if (still.matches) poster(); }
    if (mode === 'bread') { b.n = (b.n + 1) % (loaves.length + 1); pile(); cheer(); }
  }
  tv.addEventListener('click', more);
  // Picking the thing that is already on asks for more of it.
  things.forEach(x => x.addEventListener('click', () => x.dataset.thing === mode ? more() : show(x.dataset.thing)));
  label();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; root.classList.toggle('is-live', visible); if (visible) refresh(); }, { threshold: .15 }).observe(root.querySelector('.off-room'));
  document.addEventListener('visibilitychange', () => { last = 0; run(); });
  still.addEventListener('change', refresh);
  addEventListener('resize', () => { if (still.matches || !frame) draw(0); });
  new MutationObserver(() => { label(); if (still.matches) poster(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language'] });
})();
