/* About > Off the clock. Two blocks of jelly on a white page; press one and it swells over the screen
   and lets you into a first-person comic: a TV drama at a seaside crossing, or a loaf to share fairly. */
import { Ink } from './gl.js';
import { M, mix } from './geo.js';
import { loadGuide, face, FACES, room, crossing, bread, LOAVES, samples } from './scenes.js';

const BASE = new URL('.', import.meta.url).href, still = matchMedia('(prefers-reduced-motion: reduce)');
const zh = () => document.documentElement.dataset.language === 'zh', L = p => p[zh() ? 1 : 0];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = v => (v = clamp(v), v * v * (3 - 2 * v)), pop = v => (v = clamp(v), v === 0 ? 0 : 1 + 2.7 * (v - 1) ** 3 + 1.7 * (v - 1) ** 2);
const TINT = [1, .60, .26];
const SAY = {
  worlds: { drama: ['TV drama comic', '电视剧漫画'], bread: ['Bread comic', '面包漫画'] },
  back: ['Back to the page', '回到页面'],
  hints: {
    room: ['Press to jump into the TV', '按一下，跳进电视'], wait: ['Wait for the train', '等火车过去'], shout: ['Hold to shout', '按住，大声喊'],
    cut: ['Slice it in half. The right side is theirs', '一刀切两半，右边归对面']
  },
  hey: ['Heeey!', '喂——！'], what: ['Sorry, what?', '你说什么？'], shout: ['I LIKE YOU!!', '我喜欢你！！'], reply: ['…I like bread, too!', '……我也喜欢面包！'], half: ['Half for me?', '分我一半？'],
  perfect: ['PERFECT!', '完美！'], close: ['Close enough!', '差不多！'], more: ['More for me!', '我的更多！'], less: ['Hey!!', '喂！！'],
  dramaEnd: ['To be continued', '未完待续'], breadEnd: [n => `Off by ${n}% on average`, n => `平均差 ${n}%`],
  toBread: ['Go share some bread', '一起去分面包'], toDrama: ['Back to the TV', '回去看剧'], again: ['Again', '再来一次']
};

const root = document.querySelector('.ab-off'), stage = root?.querySelector('.cw-stage');
const doors = stage ? [...stage.querySelectorAll('.cw-door')] : [];
let ink, W = {}, canvas, live = false;

/* ---------- jelly physics: one spring for the squash, one for the lean, a ripple that dies away ---------- */
const jellies = doors.map((el, k) => ({ el, kind: el.dataset.world, sq: 1, v: 0, aim: 1, lean: 0, lv: 0, la: 0, amp: 0, t: k * 3, tex: null, tint: TINT, ptr: [0, 0], next: .5 + k }));
function tickJelly(j, dt) {
  for (let n = 0; n < 3; n++) { const h = dt / 3; j.v += ((j.aim - j.sq) * 210 - j.v * 8.5) * h; j.sq += j.v * h; j.lv += ((j.la - j.lean) * 150 - j.lv * 7) * h; j.lean += j.lv * h; }
  j.amp *= Math.exp(-dt * 3.2); j.t += dt;
}
const shapeOf = (j, box, k) => ({ x: box.x * k, y: canvas.height - box.y * k, r: box.r * k, open: 0, sx: 1 / Math.sqrt(j.sq), sy: j.sq, lean: j.lean, amp: j.amp, t: j.t, tint: j.tint, ptr: j.ptr, fit: [1, 1] });
/* where a door sits, measured inside another box, in that box's own css pixels (the site zooms on wide screens) */
function boxOf(el, host) { const a = el.getBoundingClientRect(), b = host.getBoundingClientRect(), z = b.width / host.clientWidth || 1; return { x: (a.left + a.width / 2 - b.left) / z, y: (a.top + a.height / 2 - b.top) / z, r: a.width / 2 / z }; }

/* ---------- framing ---------- */
const base = {};
function frame(s, name, aspect, mx = 0, my = 0) {
  const b = base[name], need = { room: 1.25, x: 1.0, bread: 1.22 }[name] / 1; const tall = 2 * Math.atan(Math.tan(b.fov / 2) * Math.max(1, need / aspect));
  s.cam.fov = Math.min(tall, 1.5); s.cam.eye = [b.eye[0] + mx * .16, b.eye[1] - my * .08, b.eye[2]]; s.cam.at = [b.at[0] + mx * .75, b.at[1] - my * .35, b.at[2]];
}

/* ---------- on the page ---------- */
let small = 0, pageLast = 0, pageClock = 0, visible = false, raf = 0, turn = 0;
function paintSmall(which, boil) {
  const r = jellies[0].box.r, px = Math.min(2, devicePixelRatio || 1) * 1.5, n = Math.round(r * 2 * px / 8) * 8;
  if (which === 0) { tvPicture(boil, 420, 242); frame(W.room, 'room', 1.02); W.room.cam.fov = 1.12; W.room.step(pageClock); jellies.find(j => j.kind === 'drama').tex = ink.draw('small0', W.room, n, n, px * .74, boil); }
  else { W.bread.friend.pose = 'give'; frame(W.bread, 'bread', 1); W.bread.cam.fov = 1.0; W.bread.knife.show = 0; W.bread.step(pageClock); jellies.find(j => j.kind === 'bread').tex = ink.draw('small1', W.bread, n, n, px * .74, boil); }
}
function tvPicture(boil, w = 1040, h = 600) { const x = W.x, keep = { ...x.cam }; frame(x, 'x', w / h); x.step(pageClock); W.room.screen.tex = ink.draw('tv', x, w, h, w / 700, boil); Object.assign(x.cam, keep); }
function fitStage() {
  const k = Math.min(2, devicePixelRatio || 1); canvas.width = Math.round(canvas.clientWidth * k); canvas.height = Math.round(canvas.clientHeight * k);
  jellies.forEach(j => { j.box = boxOf(j.el.querySelector('.cw-jelly'), canvas); });
}
function paintPage() { const k = canvas.width / canvas.clientWidth; ink.begin(); for (const j of jellies) if (j.tex) ink.show(j.tex, shapeOf(j, j.box, k)); }
function pageLoop(now) {
  raf = 0; if (!visible || live) return; const dt = Math.min(.05, (now - pageLast) / 1000 || 0); pageLast = now; pageClock += dt;
  for (const j of jellies) { j.next -= dt; if (j.next < 0) { j.next = 3.4 + Math.random() * 2; j.v += .55; j.amp = Math.max(j.amp, .012); } tickJelly(j, dt); }
  small += dt; if (small > .085) { small = 0; paintSmall(turn ^= 1, Math.floor(pageClock * 6)); }
  paintPage(); raf = requestAnimationFrame(pageLoop);
}
const wake = () => { if (visible && !live && !raf) { if (still.matches) { paintSmall(0, 1); paintSmall(1, 1); paintPage(); } else { pageLast = performance.now(); raf = requestAnimationFrame(pageLoop); } } };

/* ---------- the world: one full-screen dialog ---------- */
let ui, X2, w = 0, h = 0, dpr = 1, ss = 2, slow = 0, S = null, clock = 0, mx = 0, my = 0, tx = 0, ty = 0, down = false, lastFrame = 0, opener = null, move = null;
function buildUi() {
  ui = document.createElement('div'); ui.className = 'cw'; ui.setAttribute('role', 'dialog'); ui.setAttribute('aria-modal', 'true'); ui.hidden = true; ui.dataset.languageSwitch = '';
  ui.innerHTML = `<canvas class="cw-letters" aria-hidden="true"></canvas><button class="cw-hit" type="button" data-cursor-plain></button>
<button class="cw-back" type="button"><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128 50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z"/></svg></button>
<p class="cw-hint" aria-live="polite"></p><div class="cw-end" hidden><div class="cw-end-t" role="heading" aria-level="2"></div><div><button type="button" class="cw-go"></button><button type="button" class="cw-again"></button></div></div>`;
  document.body.append(ui); X2 = ui.querySelector('.cw-letters').getContext('2d');
  const hit = ui.querySelector('.cw-hit'), at = e => { const r = hit.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width) * 2 - 1; ty = ((e.clientY - r.top) / r.height) * 2 - 1; };
  hit.addEventListener('pointermove', e => { at(e); S?.move?.(); });
  hit.addEventListener('pointerdown', e => { if (e.button) return; at(e); try { hit.setPointerCapture(e.pointerId); } catch {} press(true); });
  for (const n of ['pointerup', 'pointercancel']) hit.addEventListener(n, e => { if (n === 'pointerup') at(e); press(false, n === 'pointercancel'); });
  hit.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('keydown', e => {
    if (!live) return;
    if (e.key === 'Escape') { e.preventDefault(); leave(); return; }
    if (e.key === 'Tab') { const f = [...ui.querySelectorAll('button')].filter(b => b.offsetParent); const i = f.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1); e.preventDefault(); f[(i + f.length) % f.length].focus(); return; }
    if (document.activeElement !== hit) return;
    if ((e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) press(true, false, true); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); tx = clamp(tx + (e.key === 'ArrowLeft' ? -.02 : .02), -1, 1); }
  });
  ui.addEventListener('keyup', e => { if (down && (e.key === ' ' || e.key === 'Enter')) press(false, false, true); });
  addEventListener('blur', () => { if (down) press(false, true); });
  ui.querySelector('.cw-back').addEventListener('click', leave);
  ui.querySelector('.cw-go').addEventListener('click', () => S.go?.()); ui.querySelector('.cw-again').addEventListener('click', () => S.again?.());
}
function press(on, cancel = false, key = false) { if (move || !S) return; if (on === down) return; down = on; if (on) S.down?.(key); else if (cancel) S.cancel?.(); else S.up?.(key); }
let hintNow = null;
function hint(name) { if (name === hintNow) return; hintNow = name; const el = ui.querySelector('.cw-hint'); if (name) el.textContent = L(SAY.hints[name]); el.classList.toggle('is-on', Boolean(name)); if (name) ui.querySelector('.cw-hit').setAttribute('aria-label', L(SAY.hints[name])); }
function endCard(title, go, again) {
  const el = ui.querySelector('.cw-end'); if (!title) { if (!el.hidden) ui.querySelector('.cw-hit').focus({ preventScroll: true }); el.hidden = true; return; } el.hidden = false; hint(null);
  el.querySelector('.cw-end-t').textContent = title; el.querySelector('.cw-go').textContent = L(go); el.querySelector('.cw-again').textContent = L(again); el.querySelector('.cw-go').focus({ preventScroll: true });
}
function fitWorld() {
  w = ui.clientWidth; h = ui.clientHeight; dpr = Math.min(2, devicePixelRatio || 1); ss = Math.min(Math.max(1.6, dpr), Math.sqrt(4.6e6 / (w * h))) * (1 - slow * .22);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const c = X2.canvas; c.width = canvas.width; c.height = canvas.height;
}
async function enter(j) {
  if (live || !ink) return; live = true; cancelAnimationFrame(raf); raf = 0; opener = j; if (!ui) buildUi();
  document.fonts?.load('40px CwLetter').catch(() => {}); document.fonts?.load('40px CwLetterZh', '喜').catch(() => {});
  const lock = innerWidth - document.documentElement.clientWidth; document.documentElement.style.overflow = 'hidden'; if (lock > 0) document.body.style.paddingRight = lock + 'px';
  ui.hidden = false; ui.setAttribute('aria-label', L(SAY.worlds[j.kind])); ui.querySelector('.cw-back').setAttribute('aria-label', L(SAY.back)); endCard(null); hintNow = null; ui.querySelector('.cw-hint').classList.remove('is-on');
  for (const el of document.body.children) if (el !== ui && !el.matches('.portfolio-cursor,script')) { if (!el.inert) { el.inert = true; el.dataset.cwInert = ''; } }
  const boxes = jellies.map(k => boxOf(k.el.querySelector('.cw-jelly'), ui)); jellies.forEach((k, i) => { k.big = boxes[i]; });
  ui.prepend(canvas); fitWorld(); down = false; tx = ty = mx = my = 0; S = (j.kind === 'drama' ? sofaScene : breadScene)(); ui.querySelector('.cw-hit').focus({ preventScroll: true });
  move = { dir: 1, t: 0 }; j.aim = 1; lastFrame = performance.now(); requestAnimationFrame(worldLoop);
}
function leave() { if (!live || (move && move.dir < 0)) return; endCard(null); hint(null); ui.classList.remove('is-in'); X2.clearRect(0, 0, X2.canvas.width, X2.canvas.height); jellies.forEach(k => { k.big = boxOf(k.el.querySelector('.cw-jelly'), ui); }); move = { dir: -1, t: move ? 1 - Math.min(1, move.t) : 0 }; }
function gone() {
  live = false; move = null; S = null; ui.hidden = true; document.documentElement.style.overflow = ''; document.body.style.paddingRight = '';
  for (const el of document.querySelectorAll('[data-cw-inert]')) { el.inert = false; delete el.dataset.cwInert; }
  W.x.color = W.bread.color = 0; resetX(); resetBread(); stage.prepend(canvas); fitStage(); opener.v = -3.2; opener.amp = .05; paintSmall(0, 1); paintSmall(1, 1); paintPage(); opener.el.focus({ preventScroll: true }); wake();
}
let fast = [];
function worldLoop(now) {
  if (!live) return; const raw = (now - lastFrame) / 1000, dt = Math.min(.05, raw || 0); lastFrame = now; clock += dt; pageClock += dt;
  if (!move && raw > 0) { fast.push(raw); if (fast.length > 40) { const avg = fast.reduce((a, b) => a + b) / fast.length; fast = []; if (avg > .03 && slow < 2) { slow++; fitWorld(); } } }
  mx += (tx - mx) * Math.min(1, dt * 7); my += (ty - my) * Math.min(1, dt * 7);
  const boil = still.matches ? 1 : Math.floor(clock * 7); S.tick(dt);
  if (!live) return; const s = S.scene; s.cell = w < 700 ? 4.2 : 5;
  const tex = ink.draw('world', s, Math.round(w * ss), Math.round(h * ss), ss * (w < 700 ? .72 : 1), boil); ink.begin();
  if (move) {
    move.t += dt / (still.matches ? .25 : move.dir > 0 ? .95 : .7); const u = clamp(move.t), e = move.dir > 0 ? u : 1 - u; for (const j of jellies) tickJelly(j, dt);
    const o = opener, rest = jellies.find(j => j !== o), k = dpr; if (rest.tex && e < .6) ink.show(rest.tex, shapeOf(rest, rest.big, k));
    // gulp: it sinks, then swells past the edges with a wobble running round the rim
    const grow = still.matches ? ease(e) : Math.pow(clamp((e - .16) / .84), 2.1), dip = still.matches ? 0 : Math.sin(clamp(e / .22) * Math.PI) * .16, big = Math.hypot(w, h) * .80;
    const g = shapeOf(o, o.big, k); g.r = (o.big.r + (big - o.big.r) * grow) * k; g.x += (w / 2 * k - g.x) * ease(grow * 1.6); g.y += (h / 2 * k - g.y) * ease(grow * 1.6);
    g.sy = (1 - dip) * (1 + (o.sq - 1) * (1 - grow)); g.sx = 1 / Math.sqrt(g.sy); g.amp = still.matches ? 0 : .055 * Math.sin(clamp(grow * 1.4) * Math.PI); g.open = clamp(grow * 1.15, 0, .999); g.fit = w > h ? [h / w, 1] : [1, w / h];
    if (u >= 1 && move.dir > 0) g.open = 1; ink.show(tex, g);
    if (u >= 1) { if (move.dir < 0) { gone(); return; } move = null; ui.classList.add('is-in'); S.start?.(); }
  } else ink.show(tex, { x: 0, y: 0, r: 1, open: 1, sx: 1, sy: 1, lean: 0, amp: 0, t: 0, tint: TINT, fit: [1, 1] });
  X2.setTransform(dpr, 0, 0, dpr, 0, 0); X2.clearRect(0, 0, w, h); if (!move) S.letters?.(boil);
  requestAnimationFrame(worldLoop);
}

/* ---------- lettering ---------- */
const FONT = () => zh() ? 'CwLetterZh,"PingFang SC",sans-serif' : 'CwLetter,"Arial Black",sans-serif';
const rnd = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
const on = (s, p) => { const c = M.pt(s.vp, p); return [(c[0] / c[3] * .5 + .5) * w, (.5 - c[1] / c[3] * .5) * h]; };
const unit = () => Math.min(w * 1.25, h) / 100;
/* fat outlined letters, each one set by hand: a little up, a little turned */
function sfx(str, x, y, size, { rot = 0, fill = '#0e0e10', edge = '#fff', jit = 1, boil = 0, font = FONT(), gap = .02, maxW = 0, thick = .2 } = {}) {
  const c = X2; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px ${font}`; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  const chars = [...str], ws = chars.map(q => c.measureText(q).width + size * gap), tot = ws.reduce((a, b) => a + b, 0); if (maxW && tot > maxW) { const k = maxW / tot; c.scale(k, k); }
  for (const pass of [0, 1]) { let px = -tot / 2; chars.forEach((q, i) => { c.save(); c.translate(px + ws[i] / 2, size * .36 + (rnd(i + 3) - .5) * size * .14 * jit + (rnd(i * 7 + boil) - .5) * size * .02); c.rotate((rnd(i * 3 + 1) - .5) * .16 * jit); if (!pass) { c.strokeStyle = edge; c.lineWidth = size * thick; c.strokeText(q, -ws[i] / 2, 0); } else { c.fillStyle = fill; c.fillText(q, -ws[i] / 2, 0); if (q > '\u2e80' && q < '\u3040' || q > '\u4dff') { c.strokeStyle = fill; c.lineWidth = size * .035; c.strokeText(q, -ws[i] / 2, 0); } } c.restore(); px += ws[i]; }); }
  c.restore();
}
/* a round speech bubble with a tail pointing at (tx, ty) */
function bubble(str, x, y, size, tipX, tipY, k = 1, boil = 0) {
  if (k <= 0) return; const c = X2; c.save(); c.font = `${size}px ${FONT()}`; const tw = c.measureText(str).width, rx = tw / 2 + size * 1.0, ry = size * 1.25; x = clamp(x, rx + 10, w - rx - 10);
  c.translate(x, y); c.scale(k, k); const d = Math.hypot(tipX - x, tipY - y) || 1, ex = (tipX - x) / d, ey = (tipY - y) / d, a = Math.atan2(ey / ry, ex / rx), half = size * .42 / Math.hypot(rx * Math.sin(a), ry * Math.cos(a)) + .02;
  const rim = q => { const p = 2.5, cx = Math.cos(q), cy = Math.sin(q), f = (Math.abs(cx) ** p + Math.abs(cy) ** p) ** (-1 / p); return [cx * f * rx, cy * f * ry]; }, root = rim(a), reach = Math.min(size * 1.7, Math.max(size * .8, d - Math.hypot(...root)));
  c.beginPath(); for (let i = 0; i <= 60; i++) { const q = rim(a + half + (Math.PI * 2 - half * 2) * i / 60), wob = 1 + (rnd(Math.floor(i / 6) + boil) - .5) * .012 * Math.sin(i / 60 * Math.PI); c.lineTo(q[0] * wob, q[1] * wob); }
  c.lineTo(root[0] + ex * reach, root[1] + ey * reach); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.lineWidth = Math.max(2, size * .1); c.strokeStyle = '#0e0e10'; c.lineJoin = 'round'; c.stroke(); c.restore();
  sfx(str, x, y, size * k, { edge: '#fff', jit: .5, boil, thick: .01 });
}
/* spiky shouting bubble */
function burst(x, y, rx, ry, boil, fill = '#fff', n = 22) {
  const c = X2; c.save(); c.translate(x, y); c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2 - Math.PI / 2, out = i % 2 === 0, k = out ? 1.10 + rnd(i * 5 + boil * 3) * .26 : .86; c.lineTo(Math.cos(a) * rx * k, Math.sin(a) * ry * k); } c.closePath(); c.fillStyle = fill; c.fill(); c.lineWidth = Math.max(2.5, ry * .035); c.lineJoin = 'miter'; c.strokeStyle = '#0e0e10'; c.stroke(); c.restore();
}
const flash = (color, a = 1) => { X2.globalAlpha = a; X2.fillStyle = color; X2.fillRect(0, 0, w, h); X2.globalAlpha = 1; };

/* ================= the couch ================= */
function sofaScene() {
  const s = W.room; let t = 0, dive = -1, tv = 0; s.lines = 0;
  return {
    scene: s, start() { hint('room'); }, down() { if (dive < 0) { dive = 0; hint(null); } },
    tick(dt) {
      t += dt; tv -= dt; if (tv <= 0) { tv = .12; tvPicture(Math.floor(clock * 7), 1040, 600); }
      frame(s, 'room', w / h, mx, my); let press = 0;
      if (dive >= 0) {
        dive += dt / (still.matches ? .3 : 1.15); press = Math.sin(clamp(dive / .2) * Math.PI); const u = clamp((dive - .16) / .84), e = still.matches ? 0 : u * u * u;
        const v = s.tv, half = Math.tan(s.cam.fov / 2), d = Math.min(v.h / 2 / half, v.w / 2 / (half * w / h)) * .98; s.cam.eye = mix(s.cam.eye, [0, v.y, v.z + d], e); s.cam.at = mix(s.cam.at, [0, v.y, v.z], Math.min(1, e * 1.6)); s.lines = still.matches ? 0 : ease(u * 1.4) * .9; s.linesAt = [.5, .5];
        if (dive >= 1) { s.lines = 0; S = crossScene(true); S.start(); return; }
      }
      s.step(clock, press);
    },
    letters() { if (dive > .86 && !still.matches) flash('#fff', ease((dive - .86) / .14)); }
  };
}

/* ================= the crossing ================= */
const LOOP = { clear: 4.6, bell: 1.5, train: 2.5 };
function resetX() { const x = W.x; Object.assign(x, { handsUp: 0, bar: 0, train: -1, ring: false, color: 0, impact: false, lines: 0 }); Object.assign(x.friend, { pose: 'idle', face: 'calm', sq: 1, y: 0, tilt: 0, nod: 0 }); x.step(clock); }
function crossScene(fromTv) {
  const s = W.x, f = s.friend; resetX(); let phase = 'train', p = .12, charge = 0, holding = false, smash = null, lost = null, ask = 0, win = -1, tried = 0, hop = 0, hi = 0, white = fromTv ? 1 : 0, sqv = 0, ended = false; const full = () => L(SAY.shout);
  const kick = v => { sqv += v; };
  function release() { if (!holding) return; holding = false; if (win >= 0) return; hint(phase === 'train' ? 'wait' : 'shout'); if (charge > .10) { lost = { t: 0, str: [...full()].slice(0, Math.max(1, Math.ceil(charge * [...full()].length))).join(''), c: charge }; ask = 0; tried++; } charge = 0; }
  const api = {
    scene: s, start() { hint('wait'); },
    down() { if (win >= 0) return; holding = true; charge = 0; lost = null; ask = 0; hint(null); }, up: release, cancel: release,
    go() { endCard(null); S = breadScene(); S.start(); }, again() { endCard(null); S = crossScene(false); S.start(); },
    tick(dt) {
      frame(s, 'x', w / h, mx, my); white = Math.max(0, white - dt * 2.6); hi += dt;
      // bell, train, clear, bell …
      if (win < 0) {
        p += dt / LOOP[phase]; if (p >= 1) { p = 0; phase = phase === 'clear' ? 'bell' : phase === 'bell' ? 'train' : 'clear'; if (phase === 'clear') { hi = 0; if (!tried) hint('shout'); } if (phase === 'train') hint('wait'); if (phase === 'clear' && tried) hint('shout'); }
        s.ring = phase !== 'clear'; s.train = phase === 'train' ? p : -1;
        const blocked = phase === 'train' && p > .16 && p < .84;
        if (blocked && holding && charge > .06) { smash = { t: 0, str: [...full()].slice(0, Math.ceil(charge * [...full()].length)) }; holding = false; charge = 0; tried++; hint('wait'); }
        if (holding && !blocked) { charge += dt / 1.65; if (charge >= 1) { win = 0; holding = false; hint(null); s.train = -1; s.ring = false; } }
        if (lost) { lost.t += dt; if (lost.t > .62) { if (!ask) { ask = .001; kick(2.2); } } } if (smash) { smash.t += dt; if (smash.t > 1.4) { smash = null; ask = .001; } } if (ask) { ask += dt; if (ask > 2.2) { ask = 0; lost = null; } }
        if (ask) { f.pose = 'ear'; f.face = 'huh'; f.tilt = -.16; } else if (holding && charge > .1) { f.pose = 'idle'; f.face = 'shock'; f.tilt = 0; } else if (phase === 'clear' && hi < 1.5) { f.pose = 'up'; f.face = 'talk'; f.tilt = Math.sin(clock * 9) * .08; hop = Math.abs(Math.sin(clock * 7)) * .16; } else { f.pose = 'idle'; f.face = 'calm'; f.tilt = 0; }
        if (!(phase === 'clear' && hi < 1.5)) hop *= .8; f.y = still.matches ? 0 : hop;
        s.lines = holding && !still.matches ? charge * .42 : 0; const q = on(s.vp ? s : { vp: M.id() }, s.mouth); s.linesAt = [q[0] / w, 1 - q[1] / h];
        s.impact = false;
      } else {
        const was = win; win += dt; const hit = still.matches ? .1 : 1.0;
        s.lines = win < .9 && !still.matches ? .7 : 0; f.pose = win < hit ? 'idle' : win < 1.95 ? 'up' : win < 2.75 ? 'land' : 'shy'; f.face = win < 2 ? 'shock' : 'love';
        if (was < hit && win >= hit) kick(5.5); f.y = win > hit && win < 2 && !still.matches ? Math.abs(Math.sin((win - hit) * 9)) * .5 * (2 - win) : 0; f.tilt = win > 2 ? Math.sin(clock * 3) * .06 : 0; f.nod = win > 2 ? .10 : 0;
        const c = on(s, s.mouth); s.wave = [c[0] / w, 1 - c[1] / h]; s.color = win > 1.75 ? (still.matches ? 9 : Math.pow(win - 1.75, 1.7) * 1.3) : 0; s.bar = ease((win - 2.3) / 1.0);
        if (win > 5 && !ended) { ended = true; endCard(L(SAY.dramaEnd), SAY.toBread, SAY.again); }
      }
      sqv += ((1 - f.sq) * 190 - sqv * 9) * dt; f.sq = clamp(f.sq + sqv * dt, .7, 1.35); if (still.matches) f.sq = 1;
      const want = holding ? 1 : 0; s.handsUp += (want - s.handsUp) * Math.min(1, dt * 11); s.handSpread = clamp(Math.tan(s.cam.fov / 2) * w / h * 1.5 - .16, .42, 1.0); s.step(clock);
      if (holding && charge > .3 && !still.matches) { const k = charge * .012; s.cam.at = [s.cam.at[0] + (Math.random() - .5) * k * 8, s.cam.at[1] + (Math.random() - .5) * k * 8, s.cam.at[2]]; }
    },
    letters(boil) {
      const u = unit(), jp = 'CwLetter,sans-serif', m = on(s, [s.mouth[0], s.mouth[1] + f.y, s.mouth[2]]), head = on(s, [.1, 3.9, -12]);
      if (phase === 'bell' && win < 0) { const at = on(s, [-3.05, 3.4, -6.2]); [0, 1].forEach(k => { const q = (p * 4 + k * .5) % 1; if (q < .7) sfx('カン', clamp(at[0], u * 14, w) + (k ? 11 : -9) * u, at[1] - (k ? 4 : 12) * u - q * 3 * u, 6 * u, { rot: k ? .14 : -.16, boil, font: jp }); }); }
      if (phase === 'train' && win < 0 && p > .1 && p < .92) { const q = (p - .1) / .82; sfx('ガタン', w * (-.1 + q * 1.1), h * .30, 17 * u, { rot: -.09, boil, font: jp }); sfx('ゴトン', w * (-.35 + q * 1.15), h * .52, 14 * u, { rot: -.05, boil, font: jp, fill: '#fff', edge: '#0e0e10' }); }
      if (win < 0 && phase === 'clear' && hi < 1.5 && !ask && !holding) bubble(L(SAY.hey), head[0] + 26 * u, head[1] - 5 * u, 4.6 * u, head[0] + 10 * u, head[1] + 6 * u, pop(hi / .3), boil);
      if (ask) bubble(L(SAY.what), head[0] + 26 * u, head[1] - 5 * u, 4.4 * u, head[0] + 10 * u, head[1] + 6 * u, pop(ask / .25), boil);
      const cy = h * .80, chars = [...full()];
      if (holding && charge > .02) { const n = Math.max(1, Math.ceil(charge * chars.length)), str = chars.slice(0, n).join('').trimEnd(), sz = (5 + charge * 8) * u, sh = charge * u * .8; X2.font = `${sz}px ${FONT()}`; const tw = Math.min(X2.measureText(str).width, w * .72), x = w / 2 + (Math.random() - .5) * sh, y = cy + (Math.random() - .5) * sh; burst(x, y, Math.min(tw / 2 + sz * 1.5, w * .49), sz * 1.45, boil); sfx(str, x, y, sz, { boil, maxW: w * .72, thick: .01 }); }
      if (lost && lost.t < .62) { const q = lost.t / .62, sz = (5 + lost.c * 5) * u * (1 - q * .7); sfx(lost.str, w / 2 + (m[0] - w / 2) * q * .55, cy + (m[1] - cy) * q * .6 + q * q * 14 * u, sz, { boil, rot: q * .5 }); }
      if (smash) smash.str.forEach((c, i) => { const q = smash.t, vx = (rnd(i + 1) + .4) * 95 * u, vy = -(rnd(i + 9) * 70 + 20) * u; sfx(c, w / 2 + (i - smash.str.length / 2) * 6 * u + vx * q, cy + vy * q + 95 * u * q * q, 9 * u, { rot: q * (3 + rnd(i) * 6), boil }); });
      if (win >= 0) {
        if (win < .62 && !still.matches) { flash('#0e0e10'); const c = X2; c.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { const a = i / 70 * Math.PI * 2 + rnd(i + boil) * .06, r0 = (.62 + rnd(i * 3 + boil) * .25) * Math.hypot(w, h) / 2, r1 = Math.hypot(w, h), d = .006 + rnd(i) * .018; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * r0, h / 2 + Math.sin(a) * r0); c.lineTo(w / 2 + Math.cos(a - d) * r1, h / 2 + Math.sin(a - d) * r1); c.lineTo(w / 2 + Math.cos(a + d) * r1, h / 2 + Math.sin(a + d) * r1); c.fill(); } sfx(full(), w / 2, h / 2, 34 * u * pop(win / .16), { rot: -.07, fill: '#fff', edge: '#0e0e10', boil, maxW: w * .86, jit: 1.4 }); }
        else if (win < 1.0 && !still.matches) { const q = ease((win - .62) / .38); sfx(full(), w / 2 + (m[0] - w / 2) * q, h / 2 + (m[1] - h / 2) * q, 34 * u * (1 - q * .94), { rot: -.07 + q * .4, boil, maxW: w * .86 * (1 - q * .94), jit: 1.4 }); }
        else if (win < 1.9) sfx('!?', head[0] + 25 * u, head[1] + 2 * u, 11 * u * pop((win - 1) / .2), { rot: .14, boil });
        if (win > 2.9) bubble(L(SAY.reply), head[0] + 30 * u, head[1] - 5 * u, 4.6 * u, head[0] + 10 * u, head[1] + 6 * u, pop((win - 2.9) / .3), boil);
      }
      if (white > 0) flash('#fff', white);
    }
  };
  return api;
}

/* ================= the bread table ================= */
const POINTS = LOAVES.map(samples);
function resetBread() { const b = W.bread; Object.assign(b, { kind: 0, cut: null, gap: 0, share: 0, drop: 0, away: 0, color: 0, impact: false }); Object.assign(b.knife, { x: .9, y: 1.2, saw: 0, show: 1, a: 0 }); Object.assign(b.friend, { pose: 'give', face: 'calm', sq: 1, tilt: 0 }); b.step(clock); }
function breadScene() {
  const s = W.bread, f = s.friend; resetBread(); let phase = 'drop', t = 0, round = 0, right = 50, from = null, line = { x: .4, a: 0 }, sqv = 0, results = [], aim = .4, said = 0; const next = p => { phase = p; t = 0; };
  s.drop = 5; const miss = () => Math.abs(right - 50), verdict = () => miss() < 1.5 ? 'perfect' : miss() < 6 ? 'close' : right > 50 ? 'more' : 'less';
  // where the pointer touches the board
  function ground(px, py) { const c = s.cam, z = M.look(c.eye, c.at, [0, 1, 0]), th = Math.tan(c.fov / 2), v = [px * th * w / h, -py * th, -1], d = [0, 1, 2].map(k => z[k * 4] * v[0] + z[k * 4 + 1] * v[1] + z[k * 4 + 2] * v[2]), k = (s.y0 + .3 - c.eye[1]) / d[1]; return [c.eye[0] + d[0] * k, c.eye[2] + d[2] * k - s.board.z]; }
  function chop(a, b) {
    let dx = b[0] - a[0], dz = b[1] - a[1]; if (Math.hypot(dx, dz) < .35) { dx = 0; dz = 1; } if (dz < 0) { dx = -dx; dz = -dz; } const ang = clamp(Math.atan2(dx, dz), -.9, .9), n = [Math.cos(ang), -Math.sin(ang)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) < .35 ? [aim, 0] : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let d = n[0] * q[0] + n[1] * q[1];
    let A = 0, B = 0, ca = [0, 0], cb = [0, 0]; const pts = POINTS[s.kind], run = d => { A = B = 0; ca = [0, 0]; cb = [0, 0]; for (const [x, z, m] of pts) if (n[0] * x + n[1] * z > d) { B += m; cb[0] += x * m; cb[1] += z * m; } else { A += m; ca[0] += x * m; ca[1] += z * m; } };
    run(d); if (A / (A + B) < .02 || B / (A + B) < .02) return false;
    right = B / (A + B) * 100; line = { x: d * n[0], z: d * n[1], a: ang }; s.pending = { nx: n[0], nz: n[1], x: d * n[0], z: d * n[1], cL: ca.map(v => v / A), cR: cb.map(v => v / B) }; return true;
  }
  const api = {
    scene: s, start() { hint('cut'); },
    down(key) { if (phase !== 'aim') return; const g = ground(tx, ty); from = key ? null : g; if (key && chop([aim, 0], [aim, 0])) next('chop'); },
    up(key) { if (phase !== 'aim' || key || !from) return; const g = ground(tx, ty); if (chop(from, g)) next('chop'); from = null; }, cancel() { from = null; },
    go() { endCard(null); S = sofaScene(); S.start(); }, again() { endCard(null); S = breadScene(); S.start(); },
    tick(dt) {
      t += dt; frame(s, 'bread', w / h, phase === 'aim' || phase === 'chop' ? mx * .3 : mx * .6, my * .5); const k = s.knife; if (s.color && phase !== 'end') { s.color = phase === 'react' || phase === 'share' ? s.color + dt * 1.6 : 0; }
      if (phase === 'drop') { const u = clamp(t / .38); s.drop = (1 - u * u) * 4.5; f.face = 'happy'; k.y += (1.5 - k.y) * Math.min(1, dt * 6); if (u >= 1) { s.drop = 0; sqv += 3; next('aim'); f.face = 'calm'; } }
      if (phase === 'aim') { const g = ground(mx, my); aim = clamp(g[0], -1.7, 1.7); let a = 0; if (from) { const q = ground(tx, ty), dx = q[0] - from[0], dz = q[1] - from[1]; if (Math.hypot(dx, dz) > .35) a = clamp(Math.atan2(dz < 0 ? -dx : dx, Math.abs(dz)), -.9, .9); } k.x = aim; k.z = s.board.z; k.a += (a - k.a) * Math.min(1, dt * 12); k.y += ((from ? .85 : 1.0) + Math.sin(clock * 3) * .03 - k.y) * Math.min(1, dt * 10); f.tilt = clamp(aim * .08, -.12, .12); f.face = from ? 'shock' : 'calm'; }
      if (phase === 'chop') { hint(null); const u = clamp(t / .42); k.x += (line.x - k.x) * Math.min(1, dt * 20); k.z += (s.board.z + line.z - k.z) * Math.min(1, dt * 20); k.a = line.a; k.saw = Math.sin(u * Math.PI * 3) * (1 - u); k.y = .95 * (1 - u * u) - .02; if (u >= 1) { s.cut = s.pending; k.saw = 0; next('split'); sqv += 2; } }
      s.impact = phase === 'split' && t < .10 && !still.matches;
      if (phase === 'split') { s.gap = pop(t / .3) * .36; k.y = clamp((t - .1) * 6, 0, 2.6); k.x += dt * clamp((t - .15) * 14, 0, 8); if (t > .5) k.show = 0; f.face = verdict() === 'less' ? 'pout' : verdict() === 'more' ? 'happy' : 'love'; if (verdict() === 'perfect' && t > .35 && !s.color) { s.color = .02; const c = on(s, [0, s.y0 + .4, s.board.z]); s.wave = [c[0] / w, 1 - c[1] / h]; } if (s.color) s.color += dt * 1.6; if (t > 1.25) next('share'); }
      if (phase === 'share') { s.share = ease(t / .6); s.away = s.share; if (t > .6 && !said) { said = 1; sqv += verdict() === 'less' ? -2.5 : 4; } if (t > .75) next('react'); }
      if (phase === 'react') { const v = verdict(); f.y = .78 + (v === 'less' || still.matches ? 0 : Math.abs(Math.sin(t * 8)) * .16 * clamp(1.3 - t)); f.tilt = v === 'less' ? Math.sin(t * 22) * .05 : Math.sin(t * 6) * .07; if (t > 1.15) { results.push(miss()); said = 0; f.y = .78; if (++round < LOAVES.length) { s.kind = round; Object.assign(s, { cut: null, gap: 0, share: 0, away: 0, drop: 5, color: 0 }); Object.assign(k, { show: 1, y: 2.4, x: 1.6, saw: 0 }); next('drop'); } else { next('end'); s.color = 9; f.face = 'love'; const n = results.reduce((a, b) => a + b) / results.length; endCard(L(SAY.breadEnd)(n < 10 ? n.toFixed(1) : Math.round(n)), SAY.toDrama, SAY.again); } } }
      sqv += ((1 - f.sq) * 190 - sqv * 9) * dt; f.sq = still.matches ? 1 : clamp(f.sq + sqv * dt, .7, 1.35); s.step(clock);
    },
    letters(boil) {
      const u = unit(), c = X2, head = on(s, [f.x, 3.7, f.z]);
      if (phase === 'aim' && t < 2.1 && round === 0) bubble(L(SAY.half), head[0] - 24 * u, head[1] + 4 * u, 4.4 * u, head[0] - 6 * u, head[1] + 12 * u, pop(t / .3), boil);
      if (phase === 'aim') { const a = -s.knife.a, n = 9, z0 = -.95, z1 = .95; c.save(); c.lineCap = 'round'; for (const [lw, col] of [[1.5 * u, '#fff'], [.75 * u, '#0e0e10']]) { c.lineWidth = lw; c.strokeStyle = col; for (let i = 0; i < n; i++) { const q0 = z0 + (z1 - z0) * i / n, q1 = q0 + (z1 - z0) / n * .5, P = q => { const sn = Math.sin(s.knife.a), cs = Math.cos(s.knife.a); return on(s, [aim + sn * q, s.y0 + .82 * Math.sqrt(Math.max(0, 1 - q * q * .95)), s.board.z + cs * q]); }, A = P(q0), B = P(q1); c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); } } c.restore(); }
      if (phase === 'split' || phase === 'share') {
        if (phase === 'split' && t < .10 && !still.matches) { const p = q => on(s, [line.x + Math.sin(line.a) * q, s.y0 + .4, s.board.z + line.z + Math.cos(line.a) * q]), A = p(-4), B = p(2.3), nx = -(B[1] - A[1]), ny = B[0] - A[0], l = Math.hypot(nx, ny), k = 1.8 * u / l, mxp = (A[0] + B[0]) / 2, myp = (A[1] + B[1]) / 2; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(...A); c.lineTo(mxp + nx * k, myp + ny * k); c.lineTo(...B); c.lineTo(mxp - nx * k, myp - ny * k); c.fill(); }
        else {
          if (phase === 'split' && t < .75) sfx('ザクッ', w * .5, h * .80, 15 * u * pop((t - .1) / .15), { rot: -.12, boil, font: 'CwLetter,sans-serif' });
          const g = s.cut, q = s.share, sh = [[g.cL, -1, [-2.78, -.92 - s.board.z]], [g.cR, 1, [2.75, -2.75 - s.board.z]]]; let r = Math.round(right); sh.forEach(([cen, sg, to]) => { const x = cen[0] + g.nx * sg * s.gap, z = cen[1] + g.nz * sg * s.gap, p = on(s, [x + (to[0] - x) * q, s.y0 + 1.15 + Math.sin(q * Math.PI) * 1.1, s.board.z + z + (to[1] - z) * q]); sfx(String(sg > 0 ? r : 100 - r), clamp(p[0], 9 * u, w - 9 * u), p[1], 10.5 * u * pop((phase === 'split' ? t - .25 : 1) / .25), { rot: sg * .06, boil, font: 'CwLetter,sans-serif', jit: .6 }); });
        }
      }
      if (phase === 'react') { const v = verdict(); if (v === 'perfect') sfx(L(SAY.perfect), w / 2, h * .74, 20 * u * pop(t / .2), { rot: -.07, boil, maxW: w * .86 }); else bubble(L(SAY[v]), head[0] - 24 * u, head[1] + 4 * u, 4.6 * u, head[0] - 6 * u, head[1] + 12 * u, pop(t / .25), boil); }
    }
  };
  return api;
}

/* ---------- start-up: only when the section is getting close ---------- */
async function boot() {
  canvas = document.createElement('canvas'); canvas.className = 'cw-gl'; canvas.setAttribute('aria-hidden', 'true');
  ink = new Ink(canvas); const g = await loadGuide(ink, BASE), faces = {}; for (const k of FACES) faces[k] = ink.texture(face(k));
  W = { room: room(ink, g), x: crossing(ink, g, faces), bread: bread(ink, g, faces) }; for (const k of ['room', 'x', 'bread']) base[k] = { ...W[k].cam }; 
  stage.prepend(canvas); fitStage(); resetX(); resetBread(); paintSmall(0, 1); paintSmall(1, 1); paintPage(); stage.classList.add('is-ready');
  canvas.addEventListener('webglcontextlost', () => { if (live) gone(); stage.classList.remove('is-ready'); ink = null; visible = false; });
  new IntersectionObserver(e => { visible = Boolean(ink) && e[0].isIntersecting; wake(); }, { rootMargin: '60px' }).observe(stage);
  addEventListener('resize', () => { if (ink && live) fitWorld(); });
  // the stage also changes size without a window resize (the left rail folds)
  new ResizeObserver(() => { if (!ink || live) return; fitStage(); paintSmall(0, 1); paintSmall(1, 1); paintPage(); }).observe(stage);
  for (const j of jellies) {
    const el = j.el; el.disabled = false;
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), u = (e.clientX - r.left) / r.width * 2 - 1; j.ptr = [u, 0]; j.la = u * .10; });
    el.addEventListener('pointerenter', () => { j.v += 2.4; j.amp = .03; j.aim = 1.04; }); el.addEventListener('pointerleave', () => { j.aim = 1; j.la = 0; j.ptr = [0, 0]; });
    el.addEventListener('pointerdown', () => { j.aim = .84; }); el.addEventListener('pointerup', () => { j.aim = 1; }); el.addEventListener('click', () => enter(j));
  }
}
if (stage) { const io = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; io.disconnect(); boot().catch(err => { console.warn('comic world:', err.message); canvas?.remove(); ink = null; }); }, { rootMargin: '900px' }); io.observe(stage); }
export const debug = { enter: k => enter(jellies.find(j => j.kind === k)), leave, get S() { return S; }, get W() { return W; } };
