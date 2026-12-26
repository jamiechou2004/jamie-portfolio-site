/* About > Off the clock. A block of jelly sits on the page with the guide inside. Poke it: he bursts out, lands on the page,
   and catches falling bread on his big head while your pointer steers him. Real-time 3D (three.js). */
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { Jelly } from './soft.js';
import { Lens, tactile } from './craft.js';
import { Gate } from './gate.js';
import { Cursor } from './cursor.js';
import { Story } from './story.js';
import { World, flood } from './world.js';
import { Guide, Spring, ease, clamp, mix, vec } from './guide.js';

const BASE = new URL('.', import.meta.url).href, still = matchMedia('(prefers-reduced-motion: reduce)');
const stage = document.querySelector('.jt-stage'), zh = () => document.documentElement.dataset.language === 'zh', L = p => p[zh() ? 1 : 0];
const SAY = { poke: ['Poke the jelly', '戳一下果冻'], move: ['Move to catch the bread', '左右移动，用头接面包'], again: ['Again', '再来一次'], back: ['Send him back into the jelly', '让他回到果冻里'], bread: ['Bread', '顶面包'], tale: ['Monster', '怪兽'], pick: ['Pick one', '选一个'], telling: ['A short story. Left and right arrow keys move him, Space throws bread.', '一个小故事。左右方向键移动，空格扔面包。'],
  one: ['It was a quiet evening.', '那天晚上，街上很安静。'], two: ['Someone had to do something.', '总得有人站出来。'], how: ['Click to throw when it opens its mouth. Move out of the way.', '它一张嘴就点一下，扔面包。左右躲开。'], howT: ['Tap to throw when it opens its mouth. Slide to dodge.', '它一张嘴就点一下，扔面包。滑动躲开。'], turn: ['Wait. It is not angry. It is hungry.', '等等。它不是生气，是饿了。'], feed: ['Feed it.', '喂它。'], asked: ['Nobody had ever asked.', '从来没有人问过它。'], end: ['The end', '完'], play: ['Catching bread. Left and right arrow keys move him.', '正在接面包，用左右方向键移动他。'] };
const KINDS = ['batard', 'croissant', 'bun', 'toast', 'baguette'], TALL = { batard: .56, croissant: .52, bun: .58, toast: .30, baguette: .42 }, WIDE = { batard: 1, croissant: .85, bun: .56, toast: .7, baguette: 1.4 };
const HOME = vec(0, 0, -1.7), PZ = 1.5, SKY = 36, room = document.createElement('div'); room.className = 'jt-room';
let floor0, world, wash, full = false, inWorld = false, blend = 0, asp = 1, pad = 1.35, page = {}, wide = {}, box = null, camA, camB, side = 0, quake = 0, before = null;

let R, scene, cam, sun, jelly, jm, guide, parts, blob, W = 1, H = 1, reach = 4, viewH = 7.4, visible = false, raf = 0, last = 0, clock = 0, slow = 0, frames = [];
let mode = 'in', t = 0, px = 0, py = 0, hover = false, keys = 0, x = 0, vx = 0, y = 0, z = 0, yaw = 0, run = 0, stack = [], loose = [], drops = [], next = 0, theta = 0, om = 0, count = 0, fall = null, camY = 0, idle = 0, spawned = 0, burst = 0, burst2 = 0, hop = 0, hv = 0, ui = {}, zoom = 1.04, tale, gate, cur, lens, ao = 0, cap = '', touch = false, toys = [], pickAt = -1, last2 = 'game', solid = 1, solidV = 0;
const acc = new Spring(0, 90, 14);

/* ---------- set-up ---------- */
async function boot() {
  R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); R.setClearColor('#ffffff'); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.transmissionResolutionScale = .7;
  scene = new T.Scene(); cam = new T.PerspectiveCamera(26, 1, .5, 400); camA = cam.clone(); camB = cam.clone(); const pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(studio(.55), .02).texture; scene.environmentIntensity = 1;
  sun = new T.DirectionalLight('#fff6ea', 2.1); sun.position.set(-5, 13, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 7; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 11, bottom: -5, near: 1, far: 36 }); scene.add(sun);
  const rim = new T.DirectionalLight('#ffd9b4', 1.6); rim.position.set(6, 5, -7); scene.add(rim);
  floor0 = new T.Mesh(new T.PlaneGeometry(80, 40), new T.ShadowMaterial({ opacity: .17, color: '#2a1408' })); floor0.rotation.x = -Math.PI / 2; floor0.receiveShadow = true; scene.add(floor0);
  const gl = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(BASE + 'parts.glb'); parts = {}; const P = (c, r, o = {}) => new T.MeshPhysicalMaterial({ color: c, roughness: r, ...o });
  const mats = { ink: P('#0c0c0e', .40, { clearcoat: .35, clearcoatRoughness: .3 }), acc: P('#070708', .18, { clearcoat: 1, clearcoatRoughness: .08 }), pipe: P('#ffffff', .45), eye: P('#ffffff', .35, { emissive: '#ffffff', emissiveIntensity: .25 }) }, crust = P('#ffffff', .52, { vertexColors: true, clearcoat: .22, clearcoatRoughness: .45 });
  for (const o of [...gl.scene.children]) { parts[o.name] = o; o.traverse(m => { if (m.isMesh) m.material = KINDS.includes(o.name) ? crust : mats[m.material.name] || mats.ink; }); }
  tactile(crust, 'crust', 9, .020, .16, .2); mats.suit = tactile(P('#0e0e11', .58, { sheen: .5, sheenRoughness: .45, sheenColor: '#4a4f63' }), 'weave', 26, .010, .10, .2); tactile(mats.ink, 'clay', 30, .0022, .05, .06);
  lens = new Lens(R); guide = new Guide(parts, mats); for (const l of [...guide.arm, ...guide.leg]) l.mesh.material = mats.suit; guide.torso.children[0].traverse(o => { if (o.isMesh && o.material === mats.ink) o.material = mats.suit; }); scene.add(guide.root);
  jelly = new Jelly(); jm = new T.Mesh(jelly.geometry, new T.MeshPhysicalMaterial({ color: '#ffffff', transmission: 1, thickness: 1.25, ior: 1.16, roughness: .03, attenuationColor: '#ff8a2a', attenuationDistance: 1.5, clearcoat: 1, clearcoatRoughness: .04, specularIntensity: 1, envMap: pm.fromScene(studio(1.05), .02).texture, side: T.FrontSide })); jm.position.copy(HOME); scene.add(jm);
  // thicker through the middle and towards the foot, thin and light at the rim
  jm.material.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHigh;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHigh = position.y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHigh;').replace('#include <transmission_fragment>', T.ShaderChunk.transmission_fragment.replace('material.thickness = thickness;', 'material.thickness = thickness * mix(.62, 1.0, smoothstep(.0, .95, abs(dot(normal, normalize(vViewPosition))))) * mix(1.75, .62, smoothstep(.0, 3.7, vHigh));')); };
  { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 20, 128, 128, 128); r.addColorStop(0, 'rgba(255,138,48,.62)'); r.addColorStop(.55, 'rgba(255,150,70,.30)'); r.addColorStop(1, 'rgba(255,170,100,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; blob = new T.Mesh(new T.PlaneGeometry(7.2, 6), new T.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false })); blob.rotation.x = -Math.PI / 2; blob.position.set(.35, .004, HOME.z + .35); scene.add(blob); }
  const goo = new T.MeshPhysicalMaterial({ color: '#ffa24d', roughness: .08, clearcoat: 1, transparent: true, opacity: .88 }), ballG = new T.SphereGeometry(1, 20, 14); for (let i = 0; i < 46; i++) { const m = new T.Mesh(ballG, goo); m.visible = false; m.castShadow = true; scene.add(m); drops.push({ m, on: false }); }
  { const say = k => { cap = k; ui.cap.classList.toggle('is-on', !!k); ui.cap.classList.toggle('is-end', k === 'end'); if (k) { ui.cap.textContent = L(SAY[k === 'how' && touch ? 'howT' : k]); ui.live.textContent = ui.cap.textContent; } }; tale = new Story(scene, guide, parts, mats, { say, look: n => world.set(n), quake: q => { quake = Math.max(quake, q); }, flick: n => { world.flick = n; }, count: n => { ui.n.textContent = n; ui.n.classList.remove('is-pop'); void ui.n.offsetWidth; ui.n.classList.add('is-pop'); }, dust: (...a) => world.dust(...a) }); }
  for (const [n, rot, s2] of [['baguette', .85, 1], ['croissant', .2, 1.25]]) { const o = new T.Object3D().add(parts[n].clone()), w = new T.Group(); o.children[0].rotation.set(.2, 0, rot); w.add(o); w.visible = false; scene.add(w); toys.push({ m: w, s: s2, k: 0 }); }
  world = new World(scene, parts, KINDS); wash = flood(); scene.add(wash);
  gate = new Gate(scene, parts); gate.light(sun, scene); blob.material.opacity = .5;
  buildUi(); room.prepend(R.domElement); R.domElement.className = 'jt-gl'; R.domElement.setAttribute('aria-hidden', 'true'); fit(); toJelly(); for (let i = 0; i < 20; i++) tick(1 / 60); draw(); await warm();
  new ResizeObserver(() => { if (!visible) return; fit(); if (!raf) draw(); }).observe(room); document.addEventListener('visibilitychange', wake);
  R.domElement.addEventListener('webglcontextlost', () => { visible = false; stage.classList.remove('is-live'); booted = null; });
}
/* a small photo studio for the reflections: soft boxes above, at the sides and behind, nothing straight ahead */
function studio(k0) {
  const s = new T.Scene(); s.background = new T.Color(k0, k0 * .97, k0 * .94); const box = (x, y, z, w, h, k, c = '#ffffff') => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(-3.2, 7, 4.2, 4.2, 2.6, 9); box(7, 4, 1.5, 1.3, 5, 5, '#fff1e0'); box(-8, 1, -1, 1.6, 6, 3.2); box(2, 3, -8, 9, 3, 3.4, '#ffe6cc'); box(0, -7, 0, 14, 14, .5, '#ffd9b8'); return s;
}
/* compile the town and the flood ahead of time, so the first jump does not stutter */
async function warm() {
  const wait = () => new Promise(r => setTimeout(r, 0)), show = [() => world.root, () => wash, () => tale.fr, () => tale.o.root, () => gate.root];
  await wait();
  const was = show.map(f => f().visible); for (const f of show) f().visible = true; R.setRenderTarget(lens.a); const job = R.compileAsync ? R.compileAsync(scene, cam) : Promise.resolve(); R.setRenderTarget(null); show.forEach((f, i) => { f().visible = was[i]; }); await job.catch(() => {});
  // then draw each part once, small and out of sight, so nothing is left to prepare when he jumps
  for (const k of [0, 1]) { await wait(); const on = [world.root, tale.fr, tale.o.root, wash, gate.root].map(o => [o, o.visible]); world.root.visible = tale.fr.visible = tale.o.root.visible = true; gate.root.visible = false; wash.visible = !!k; const hid = tale.all().filter(o => !o.visible); if (k) for (const o of hid) o.visible = true; lens.rehearse(scene, cam); for (const o of hid) o.visible = false; for (const [o, v] of on) o.visible = v; }
  await wait(); if (!gate.ready) gate.photo(R, scene, world, sun); if (!inWorld) world.root.visible = false; if (!raf) draw();
}
function fit() {
  W = room.clientWidth; H = room.clientHeight; if (!W || !H) return; const dpr = Math.min(2, devicePixelRatio || 1, Math.sqrt(1.9e6 / (W * H))) * [1, .82, .70, .55][slow]; R.setPixelRatio(dpr); R.setSize(W, H, false);
  if (!full) { const a = W / H, v = Math.max(8.3, 7.8 / a); page = { asp: a, viewH: v, pad: 1.35 + Math.max(0, v - 9) * .34, reach: Math.min(6.2, v * a / 2 * .90 - 1.35) }; } else { const a = W / H, v = Math.max(8.6, 7.8 / a); wide = { asp: a, viewH: v, pad: 1.45 + Math.max(0, v - 9) * .24, reach: Math.min(6.2, v * a / 2 * .92 - 1.35) }; } frame(inWorld ? wide : page);
}
function frame(f) { asp = f.asp; viewH = f.viewH; pad = f.pad; reach = f.reach; }
/* the small stage on the page grows into the whole window, without the picture moving a pixel */
function open() {
  if (full) return; before = [...document.body.children].filter(e => !e.inert && !/SCRIPT|STYLE/.test(e.tagName)); full = true; room.classList.add('is-full'); room.setAttribute('role', 'dialog'); room.setAttribute('aria-modal', 'true'); document.body.append(room); document.documentElement.classList.add('jt-lock'); measure(); clip(true); for (const e of before) e.inert = true; fit(); draw(); void room.offsetWidth; room.classList.add('is-moving'); clip(false); ui.hit.focus({ preventScroll: true });
}
function measure() { const a = stage.getBoundingClientRect(), f = room.getBoundingClientRect(), k = room.clientWidth / f.width; box = { x: (a.left - f.left) * k, y: (a.top - f.top) * k, w: a.width * k, h: a.height * k }; }
function shut() { if (!full) return; full = false; room.classList.remove('is-full', 'is-moving'); room.removeAttribute('role'); room.removeAttribute('aria-modal'); R.domElement.style.clipPath = ''; for (const e of before) e.inert = false; stage.append(room); document.documentElement.classList.remove('jt-lock'); blend = 0; camA.clearViewOffset(); fit(); draw(); visible = false; stage.classList.remove('is-live'); left?.(); }
function cross(on) { inWorld = on; world.root.visible = on; gate.root.visible = !on; floor0.visible = false; if (on) gate.glow.intensity = 0; else measure(); frame(on ? wide : page); room.classList.toggle('is-world', on); if (!on) gate.light(sun, scene); for (const d of drops) { d.on = false; d.m.visible = false; } }
function buildUi() {
  stage.append(room); room.insertAdjacentHTML('beforeend', '<button class="jt-hit" type="button"></button><output class="jt-n" aria-live="off"></output><p class="jt-hint"></p><p class="jt-cap"></p><button class="jt-pick" type="button" hidden></button><button class="jt-pick" type="button" hidden></button><div class="jt-end"><button class="jt-again" type="button" hidden></button><button class="jt-other" type="button" hidden></button></div><button class="jt-back" type="button" hidden><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128 50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z"/></svg></button><p class="jt-live" role="status"></p>');
  for (const k of ['hit', 'n', 'hint', 'cap', 'again', 'other', 'back', 'live']) ui[k] = room.querySelector('.jt-' + k); ui.pick = [...room.querySelectorAll('.jt-pick')];
  ui.pick.forEach((b, i) => { b.addEventListener('click', () => walk(i)); for (const n of ['pointerenter', 'focus']) b.addEventListener(n, () => { pickAt = i; }); b.addEventListener('pointerleave', () => { pickAt = -1; }); });
  cur = new Cursor(room, still);
  const at = e => { const r = room.getBoundingClientRect(); touch = e.pointerType === 'touch'; px = (e.clientX - r.left) / r.width * 2 - 1; py = 1 - (e.clientY - r.top) / r.height * 2; keys = 0; };
  room.addEventListener('pointermove', e => { at(e); cur.move(e); hover = true; idle = 0; }); room.addEventListener('pointerleave', e => { cur.leave(); if (e.pointerType === 'mouse' || mode === 'in') hover = false; }); room.addEventListener('pointerdown', e => { at(e); cur.press(e); hover = true; idle = 0; });
  ui.hit.addEventListener('click', () => { if (mode === 'in') { hint(false); open(); go('charge'); } else if (mode === 'swim' || mode === 'sky' || mode === 'shake') arrive(); else if (mode === 'tale') tale.click(); }); ui.again.addEventListener('click', () => begin(last2)); ui.other.addEventListener('click', () => walk(last2 === 'game' ? 1 : 0)); ui.back.addEventListener('click', home);
  room.addEventListener('keydown', e => { if (e.key === 'Escape' && mode !== 'in') { e.preventDefault(); home(); } if (e.key === 'Tab' && full) { const l = [...room.querySelectorAll('button:not([hidden])')].filter(b => b !== ui.hit || l0(b)), i = l.indexOf(document.activeElement); e.preventDefault(); l[(i + (e.shiftKey ? -1 : 1) + l.length) % l.length]?.focus(); } if (mode !== 'game' && mode !== 'tale') return; if (mode === 'tale' && e.key === ' ') { e.preventDefault(); if (!e.repeat) tale.click(); } if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { keys = e.key === 'ArrowLeft' ? -1 : 1; e.preventDefault(); idle = 0; } }); room.addEventListener('keyup', e => { if (e.key.startsWith('Arrow') && keys) keys = .0001; });
  new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language', 'lang'] }); words();
}
const l0 = () => mode === 'game' || mode === 'tale';
function words() { if (mode === 'in') ui.hit.dataset.cursorLabel = L(SAY.poke); else delete ui.hit.dataset.cursorLabel; ui.hit.setAttribute('aria-label', L(mode === 'in' ? SAY.poke : last2 === 'tale' ? SAY.telling : SAY.play)); ui.again.textContent = L(SAY.again); ui.other.textContent = L(last2 === 'game' ? SAY.tale : SAY.bread); ui.pick[0].textContent = L(SAY.bread); ui.pick[1].textContent = L(SAY.tale); ui.back.setAttribute('aria-label', L(SAY.back)); ui.hint.textContent = L(mode === 'in' ? SAY.poke : mode === 'hub' ? SAY.pick : SAY.move); if (cap && tale?.on) ui.cap.textContent = L(SAY[cap === 'how' && touch ? 'howT' : cap]); }
function hint(on) { ui.hint.classList.toggle('is-on', on); }

/* ---------- what happens when ---------- */
function go(m) { mode = m; t = 0; stage.dataset.mode = room.dataset.mode = m; words(); }
function toJelly() { go('in'); x = vx = 0; y = .62; z = HOME.z; yaw = 0; run = 0; guide.spin.rotation.set(0, 0, 0); tidy(); hint(true); }
function home() { if (!full || mode === 'leave' || mode === 'drop' || mode === 'charge' || mode === 'burst') return; if (tale.on) { x = tale.gx; z = PZ; tale.stop(); } letGo(0); if (fall) { scene.remove(fall.m); fall = null; } tidy(); hint(false); from = [x, y, z]; burst = 0; go('leave'); }
let from = [0, 0, 0];
function tidy() { ui.back.hidden = ui.again.hidden = ui.other.hidden = true; for (const b of ui.pick) b.hidden = true; ui.n.classList.remove('is-on'); pickAt = -1; }
const clip = on => { R.domElement.style.clipPath = on ? `inset(${box.y}px ${W - box.x - box.w}px ${H - box.y - box.h}px ${box.x}px round 32px)` : full ? 'inset(0px 0px 0px 0px round 0px)' : ''; };
function arrive() { if (!inWorld) cross(true); clip(false); y = 0; x = 0; z = PZ; vx = 0; yaw = 0; blend = 1; wash.visible = false; wash.material.uniforms.cover.value = wash.material.uniforms.hole.value = 0; guide.spin.rotation.set(0, 0, 0); if (world.born < 0) world.full(); camY = 0; go('hub'); idle = 0; world.hub = 1; world.focus = 0; ui.back.hidden = false; for (const b of ui.pick) b.hidden = false; hint(true); if (ui.hit.matches(':focus-visible')) ui.pick[0].focus({ preventScroll: true }); }
function walk(i) { if (tale.on) { x = tale.gx; z = PZ; tale.stop(); } letGo(0); tidy(); ui.back.hidden = false; hint(false); last2 = i ? 'tale' : 'game'; side = i ? 1 : -1; from = [x, world.focus, world.hub]; world.set(i ? 'dusk' : 'day'); ui.hit.focus({ preventScroll: true }); go('walk'); }
function begin(k) { if (tale.on) { x = tale.gx; tale.stop(); } letGo(0); tidy(); last2 = k; keys = 0; world.set(k === 'tale' ? 'dusk' : 'day'); if (k === 'game') startGame(); else startTale(); ui.hit.focus({ preventScroll: true }); }
function startTale() { idle = 0; go('tale'); tale.start(x, viewH * asp / 2, reach, midY() + viewH / 2 + 1.2); ui.back.hidden = false; ui.n.textContent = '0'; hint(false); }
function startGame() { count = 0; theta = om = 0; next = .35; spawned = 0; idle = 0; ui.again.hidden = true; ui.back.hidden = false; ui.n.textContent = '0'; ui.n.classList.add('is-on'); go('game'); hint(true); }
function splash(n, X, Y, Z, up = 6, wide = 3) { for (const d of drops) { if (!n) break; if (d.on) continue; n--; const a = Math.random() * 6.283, s = .3 + Math.random() * .7; Object.assign(d, { on: true, r: .06 + Math.random() ** 2 * .17, x: X + Math.cos(a) * .7 * s, y: Y, z: Z + Math.sin(a) * .5 * s, vx: Math.cos(a) * wide * s, vy: up * (.5 + Math.random() * .7), vz: Math.sin(a) * wide * .7 * s + .8, age: 0, flat: 0 }); d.m.visible = true; } }
function letGo(push) { for (const s of stack) { const m = s.m, p = m.position; loose.push({ m, k: s.k, vx: push * (3 + Math.random() * 2.5) + vx * .5, vy: 1 + Math.random() * 3, vz: 1 + Math.random() * 1.5, sx: Math.random() * 6 - 3, sz: -push * (3 + Math.random() * 5), age: 0, y0: p.y }); } stack = []; }

function drop() { world.smoke(true); const k = KINDS[(spawned * 3 + Math.floor(Math.random() * 2)) % 5], m = new T.Object3D().add(parts[k].clone()); m.traverse(o => { if (o.isMesh) o.castShadow = true; }); const near = spawned ? 1 : .4; const X = clamp(x + (Math.random() * 2 - 1) * mix(2.4, 5.5, clamp(spawned / 12)) * near, -reach, reach); spawned++; m.rotation.y = Math.random() * .8 - .4; scene.add(m); fall = { m, k, x: X, y: Math.min(midY() + viewH * zoom / 2 + .7, topY() + 13.5), vy: 0, w: Math.random() * 2 - 1 }; m.position.set(X, fall.y, PZ); }
const topY = () => stack.reduce((a, s) => a + s.h, 0);

/* ---------- one step of the world ---------- */
const HX = new T.Matrix4(), tmp = vec(), Q = new T.Quaternion();
function tick(dt) {
  cur?.tick(dt);
  t += dt; clock += dt; idle += dt; const g = guide, p = g.pose, calm = still.matches, balls = [], half = viewH * zoom * asp / 2, mouseX = clamp(px * half * .92, -reach, reach); jelly.press = 0; p.squash = 1; p.lean = p.fwd = p.twist = p.tilt = p.nod = 0; p.toe = [0, 0];
  const hands = (ax, ay, az, bx, by, bz) => { p.hands[0].set(ax, ay, az); p.hands[1].set(bx, by, bz); }, feet = (ax, ay, az, bx, by, bz) => { p.feet[0].set(ax, ay, az); p.feet[1].set(bx, by, bz); };
  const eyes = (a, b, k = 1) => { p.look[0] = clamp(a, -1, 1) * .20 * k; p.look[1] = clamp(b, -1, 1) * .14 * k; p.turn = clamp(a, -1, 1) * .42 * k; p.nod += -clamp(b, -1, 1) * .16 * k; };

  if (mode === 'in') {        // floating in there, watching the pointer, one hand on the wall when you come close
    const s = Math.sin(clock * 1.5), far = hover ? 1 : 0, sx = px * half, sy = py * viewH * zoom / 2 + midY(); y = .62 + (calm ? 0 : s * .09); x = 0; z = HOME.z; p.hip = 0; feet(-.24, -.02 + s * .05, .06, .26, .02 - s * .05, .0); p.toe = [.25 + s * .1, .3 - s * .1];
    const knock = (clock % 5.2), kn = !hover && knock < 1.3 ? Math.max(0, Math.sin(knock * 14.5)) : 0, near = hover && Math.abs(sx) < 3.4 && sy < 5.2;
    hands(-.86 - s * .05, .62 + s * .08, .3, .86 + s * .05, .62 - s * .08, .3); p.face = 'calm'; eyes(hover ? sx / 3 : Math.sin(clock * .5) * .5, hover ? (sy - 2.4) / 3 : 0);
    if (near) { const k = sx > 0 ? 1 : 0; p.hands[k].set(clamp(sx, -1.7, 1.7) + (k ? .25 : -.25), clamp(sy - y, .5, 2.2), 1.15); p.face = 'happy'; p.tilt = -sx * .03; }
    else if (kn || (!hover && knock < 1.3)) { p.hands[1].set(.82, 1.35, 1.0 + kn * .55); p.face = 'wow'; }
    for (const k of [0, 1]) { const h = g.sh[k].p; balls.push({ x: h.x, y: h.y + y, z: h.z + .42, r: .44 }); }
    if (near && !calm) { tmp.set(sx, sy, 2.9); balls.push({ x: sx * .96, y: sy, z: 2.35, r: .62 }); }   // your fingertip
  }
  if (mode === 'charge') {    // gathers himself; the jelly sinks with him
    const u = ease(t / .42); y = mix(.62, .10, u); p.hip = -.20 * u; p.squash = 1 - .20 * u; p.fwd = .16 * u; hands(-.95, .28, -.35, .95, .28, -.35); feet(-.36, 0, .05, .36, 0, .05); p.face = 'focus'; eyes(0, .9 * u); jelly.press = .24 * u; if (t > (calm ? .12 : .52)) { burst = 0; from = [0, y, z]; hv = 15.6; jelly.sv = -3.2; go('burst'); hint(false); if (calm) { cross(true); world.set('day', true); world.full(); arrive(); } }
  }
  const U = wash.material.uniforms, aim = (X, Y, Z) => { U.at.value.copy(tmp.set(X, Y, Z).project(cam)); }, float = (k = 1) => { const a = clock * 3.1; hands(-1.15 - Math.sin(a) * .12 * k, 1.15 + Math.cos(a * .8) * .22 * k, .35, 1.15 + Math.cos(a) * .12 * k, 1.35 + Math.sin(a * .9) * .22 * k, .25); feet(-.34, -.05 + Math.sin(a) * .13 * k, .1, .36, .0 - Math.sin(a) * .13 * k, -.12); p.toe = [.5, .3]; };
  if (mode === 'burst') {     // up through the skin and out of the page; the jelly comes after him and floods the picture
    y = .1 + 13.5 * (1 - Math.exp(-1.75 * t)); x = 0; z = mix(HOME.z, PZ, ease((t - .20) / .24)); p.hip = .06; const up = t < .30, tuck = ease((t - .24) / .12) * (1 - ease((t - .74) / .18)); p.squash = up ? 1.26 : 1.03; p.face = up ? 'yay' : 'wow'; hands(mix(-.92, -.42, tuck), mix(2.35, .62, tuck), .5 * tuck, mix(.92, .42, tuck), mix(2.35, .62, tuck), .5 * tuck); feet(-.16, -.22 + .55 * tuck, .42 * tuck, .16, -.30 + .55 * tuck, .42 * tuck); p.toe = [.7 - tuck, .7 - tuck]; p.fwd = .45 * tuck; if (t > .80) float();
    guide.spin.rotation.x = Math.PI * 2 * ease((t - .20) / .74); blend = ease((t - .06) / .62);
    if (!burst) { balls.push({ x: 0, y: y + 1.75, z: 0, r: 1.12 }); if (y + 2.8 > 5.6) { burst = 1; splash(30, 0, 4.4, HOME.z, 9, 4.6); jelly.kick(0, 3.9, 0, 1.5, 0, 9, 0); } }
    if (t > .30) { wash.visible = true; U.hole.value = 0; U.cover.value = ease((t - .30) / .72) ** 1.35; aim(0, 3.6, HOME.z); } if (t > 1.08) { cross(true); world.fold(); world.set('day', true); world.focus = 0; world.hub = 1; y = SKY; blend = 1; guide.spin.rotation.x = 0; from = [0, 0, 0]; go('swim'); }
  }
  if (mode === 'swim') {      // inside: slow, weightless, his things drifting past
    const u = t / 1.05; y = SKY + Math.sin(u * Math.PI) * .35; x = 0; z = PZ; U.cover.value = 1; U.hole.value = 0; p.squash = 1 + Math.sin(clock * 5) * .02; float(1.3); p.tilt = Math.sin(clock * 2.4) * .16; p.lean = Math.sin(clock * 1.7) * .14; p.face = t < .55 ? 'wow' : 'happy'; eyes(Math.sin(t * 5.2), .35 - t * .5); guide.spin.rotation.z = Math.sin(t * 2.6) * .22; if (t > 1.05) go('sky');
  }
  if (mode === 'sky') {       // out on the other side: a long drop over the town, arms wide; you can steer him
    const T1 = 2.35, u = clamp(t / T1); guide.spin.rotation.z *= Math.exp(-dt * 5); U.hole.value = ease(t / .85) ** 1.5; aim(x, y + 1.5, z); if (t > .9) wash.visible = false; y = SKY * (1 - (.30 * u + .70 * u * u)); vx += (((hover ? clamp(px) * 0 + clamp(px, -1, 1) * Math.min(2.4, reach) : Math.sin(t * 2) * .5) * (1 - ease((u - .7) / .25)) - x) * 26 - vx * 9) * dt; x += vx * dt; const flat = ease((t - .25) / .45) * (1 - ease((u - .80) / .16)), a = clock * 17;
    guide.spin.rotation.x = .62 * flat; p.lean = -vx * .05; yaw = vx * .06; hands(-1.50, 1.62 + Math.sin(a) * .05, .05 - flat * .25, 1.50, 1.62 + Math.cos(a) * .05, .05 - flat * .25); feet(-.46, .10 * flat + Math.sin(a) * .04, -.42 * flat, .46, .10 * flat + Math.cos(a) * .04, -.42 * flat); p.toe = [.8 * flat, .8 * flat]; p.nod = -.45 * flat; p.squash = 1 + .07 * flat; p.face = t < .5 ? 'wow' : 'yay'; if (flat < .5 && u > .8) { hands(-1.45, 1.75, .1, 1.45, 1.75, .1); p.squash = 1.10; }
    if (u >= 1) { y = 0; vx = 0; yaw = 0; guide.spin.rotation.set(0, 0, 0); wash.visible = false; g.sq.x = .62; g.sq.v = -2.4; quake = 1; world.grow(); world.dust(x, .15, z + .3, 9, 5.2); splash(12, x, .2, z, 3, 4.2); go('shake'); }
  }
  if (mode === 'shake') {     // superhero landing, then a very undignified shake
    const kneel = 1 - ease((t - .34) / .24), a = t > .72 && t < 1.42 && !calm ? 1 : 0, s = Math.sin(t * 46) * a * Math.sin((t - .72) / .7 * Math.PI), wave = ease((t - 1.55) / .2); y = 0; p.hip = -.24 * kneel; p.fwd = .40 * kneel; p.face = kneel > .5 ? 'focus' : a ? 'focus' : 'happy';
    hands(mix(-.72, -1.42, kneel), mix(.5, 1.2, kneel), -.1, mix(.72, .48, kneel), mix(.5, .14, kneel), mix(.16, .75, kneel)); feet(-.215 - .3 * kneel, 0, -.12 * kneel, .215 + .22 * kneel, 0, .22 * kneel); p.twist = s * .55; p.turn = -s * .7; p.tilt = s * .22; if (a) { p.hands[0].x -= .5 * Math.abs(s); p.hands[1].x += .5 * Math.abs(s); p.hands[0].y += .3; p.hands[1].y += .3; if (Math.random() < dt * 22) splash(1, x, 1.9, z, 3, 4.4); }
    if (wave && t < 2.5) { p.hands[1].set(1.42 + Math.sin(t * 15) * .20, 1.95, .2); p.tilt = .10; p.face = 'yay'; } x += (0 - x) * (1 - Math.exp(-dt * 2.2)); if (t > 2.1) arrive();
  }
  world.hot = mode === 'hub' ? (pickAt < 0 && hover && Math.abs(px) > .16 ? (px > 0 ? 1 : 0) : pickAt) : -1;
  if (mode === 'hub') {       // the town is up; he waits in the middle and points at whatever you look at
    const a = world.hot, w = -x * 9 - vx * 6; vx += w * dt; x += vx * dt; y = 0; z = PZ; const sp = clamp(Math.abs(vx) / 3); run += Math.abs(vx) * dt * 2.7; const s = Math.sin(run), c = Math.cos(run); feet(-.215, Math.max(0, s) * .3 * sp, -c * .4 * sp, .215, Math.max(0, -s) * .3 * sp, c * .4 * sp); p.hip = Math.abs(s) * .08 * sp + (sp < .1 ? Math.sin(clock * 3) * .015 : 0); yaw = mix(yaw, a < 0 ? 0 : (a ? .45 : -.45), 1 - Math.exp(-dt * 7));
    hands(-.72, .55, .2, .72, .55, .2); p.face = a < 0 ? 'calm' : 'yay'; if (a >= 0) { const d = a ? 1 : -1; eyes(d, .1); p.hands[a].set(d * 1.34, 1.30 + Math.sin(clock * 7) * .07, -.1); p.tilt = -d * .08; p.hip += Math.abs(Math.sin(clock * 6)) * .05; } else { eyes(Math.sin(clock * 1.1) * .9, .25); if (t < .9 && !calm) { p.face = 'wow'; p.nod = -.15; } } if (idle > 90) home();
    if (t > 6) hint(false); ui.pick.forEach((b, i) => { tmp.copy(world.sets[i].position); tmp.y = 1.6; tmp.project(cam); b.style.left = (tmp.x * 50 + 50) + '%'; b.style.top = (50 - tmp.y * 50) + '%'; });
  }
  if (mode === 'walk') {      // off he runs; the town slides past until he is standing in the scene
    const T1 = calm ? .02 : from[1] * side < 0 ? 1.75 : 1.35, u = ease(t / T1), v = Math.sin(clamp(t / T1) * Math.PI); world.focus = mix(from[1], side, u); world.hub = mix(from[2], 0, u); x = mix(from[0], 0, u) + side * v * Math.min(1.3, reach * .4); y = 0; z = PZ; const sp = clamp(v * 1.5); run += dt * 17 * sp; const s = Math.sin(run), c = Math.cos(run); feet(-.215, Math.max(0, s) * .42 * sp, -c * .50 * sp, .215, Math.max(0, -s) * .42 * sp, c * .50 * sp); p.toe = [s > 0 ? s * .6 * sp : 0, s < 0 ? -s * .6 * sp : 0]; p.hip = Math.abs(s) * .11 * sp; p.fwd = .24 * sp; yaw = mix(yaw, side * 1.15 * sp, 1 - Math.exp(-dt * 12)); hands(-.66, .62, .16 + c * .46 * sp, .66, .62, .16 - c * .46 * sp); p.face = 'happy'; eyes(0, .1); if (Math.random() < dt * 9 * sp) world.dust(x - side * .4, .08, z, 1, .8);
    if (t >= T1) { yaw = 0; vx = 0; begin(last2); }
  }
  if (mode === 'leave') {     // the jelly wells up around him and closes
    p.face = 'yay'; if (t < .16) { p.hip = -.2; p.squash = .84; hands(-.9, .3, -.3, .9, .3, -.3); } else { y = 7 * (t - .16) * (1.5 - (t - .16)); z = PZ; hands(-.9, 2.3, .1, .9, 2.3, .1); feet(-.2, -.1, -.1, .2, -.1, -.1); p.squash = 1.08; } yaw *= Math.exp(-dt * 9); wash.visible = true; U.hole.value = 0; U.cover.value = ease((t - .08) / .62) ** 1.3; aim(x, y + 1.2, z);
    if (t > .74 || calm) { cross(false); solid = 1; solidV = 0; blend = 0; camY = 0; zoom = 1.04; from = [0, 7.2, 0]; x = 0; vx = 0; y = 8; z = HOME.z; burst = burst2 = 0; go('drop'); }
  }
  if (mode === 'drop') {      // and back on the page: head over heels into the block he came from
    const u = clamp((t - .30) / .62); x = 0; z = HOME.z; yaw = 0; y = mix(8, 1.0, u * u); p.squash = 1.08; p.face = 'yay'; hands(-.9, 2.3, .1, .9, 2.3, .1); feet(-.2, -.1, -.1, .2, -.1, -.1); if (!calm) guide.spin.rotation.x = -Math.PI * 2 * ease(u); wash.visible = t < .85; U.cover.value = 1; U.hole.value = ease(t / .80) ** 1.4; aim(0, 2, HOME.z); if (u > .66 && !burst) { burst = 1; jelly.kick(0, 3.9, 0, 1.6, 0, -11, 0); jelly.sv += 2.6; splash(16, 0, 4.0, HOME.z, 5, 4); }
    if (t > .80 && !burst2) { burst2 = 1; clip(true); } if ((u >= 1 && t > 1.36) || calm) { wash.visible = false; const f = full; toJelly(); if (f) shut(); y = 1.0; }
  }
  toys.forEach((o, i) => { const on = mode === 'swim' || (mode === 'burst' && t > .62); o.k += ((on ? 1 : 0) - o.k) * (1 - Math.exp(-dt * (on ? 7 : 5))); o.m.visible = o.k > .03; if (!o.m.visible) return; const d = i ? 1 : -1, q = mode === 'swim' ? t : mode === 'sky' ? t + 1.05 : t - 1.08; o.m.position.set(d * Math.min(3.6, reach + .5), (inWorld ? SKY : 9) + 1.3 + d * .9 - d * q * 1.1, PZ - .2); o.m.scale.setScalar(o.s * o.k * 1.05); o.m.rotation.set(clock * .7 * d, clock * .9, clock * .6 * d); });
  if (mode === 'tale') {
    vx = 0; tale.tick(dt, clock, keys ? (Math.abs(keys) < .01 ? null : tale.gx + keys * 2.4) : hover ? clamp(px * half, -reach, reach) : null, calm); x = tale.gx; z = PZ; if (tale.act === 'fight' && !tale.fed) ui.n.classList.add('is-on'); if (tale.act === 'close') ui.n.classList.remove('is-on'); if (idle > 90) home();
    if (tale.act === 'close' && tale.t > 8.6 && ui.again.hidden) { ui.again.hidden = ui.other.hidden = false; ui.again.focus({ preventScroll: true }); }
  } else if (inWorld) tale.tease(dt, clock, world.sets[1], world.hot === 1, mode === 'hub' && world.pops[0].k > .5 ? world.hub : 0); else if (!tale.on && mode !== 'in') tale.o.root.visible = false;
  if (mode === 'game' || mode === 'over') {
    const play = mode === 'game', want = play ? (keys ? x + keys * 2.2 : hover ? mouseX : 0) : x, ax = clamp((want - x) * 46 - vx * 9.5, -46, 46) * (Math.abs(keys) < .01 && keys ? 0 : 1); vx = clamp(vx + ax * dt, -10, 10); if (keys && Math.abs(keys) < .01) vx *= Math.exp(-dt * 12); if (!play) vx *= Math.exp(-dt * 9); x = clamp(x + vx * dt, -reach, reach); z = PZ; y = 0;
    const sp = clamp(Math.abs(vx) / 6), dir = Math.sign(vx) || 1; run += Math.abs(vx) * dt * 2.7 + dt * .001; const c = Math.cos(run), s = Math.sin(run); yaw = mix(yaw, clamp(vx / 7, -1, 1) * .95, 1 - Math.exp(-dt * 11));
    const stp = .46 * sp, fy = v => Math.max(0, v) * .34 * sp; feet(-.215, fy(s), -c * stp, .215, fy(-s), c * stp); p.toe = [s > 0 ? s * .55 * sp : -.1 * sp, s < 0 ? -s * .55 * sp : -.1 * sp]; p.hip = Math.abs(s) * .09 * sp - .05 * sp + (sp < .1 ? Math.sin(clock * 3) * .012 : 0); p.fwd = .20 * sp; const lean = acc.to(clamp(ax / 46, -1, 1), dt); p.lean = -lean * .10;
    const n = stack.length, bal = clamp(n / 2); hands(mix(-.66 , -1.34, bal), mix(.55 + .2 * sp, 1.12, bal) + theta * 1.1 * bal, mix(.16 + c * .42 * sp, .1, bal), mix(.66, 1.34, bal), mix(.55 + .2 * sp, 1.12, bal) - theta * 1.1 * bal, mix(.16 - c * .42 * sp, .1, bal));
    p.face = n > 5 || Math.abs(theta) > .16 ? 'wow' : n && hop > .01 ? 'yay' : n > 2 ? 'focus' : 'calm'; if (fall) eyes((fall.x - x) / 3 - yaw * .8, (fall.y - 3) / 4); else eyes(0, n ? .8 : .2, .7);
    // the pile leans against every start and stop, more the taller it is
    if (n) { const bias = stack.reduce((q, o) => q + o.dx, 0) / n, soft = 1 / (1 + n * .30); om += ((-ax * .062 - vx * .005) * Math.min(3, .4 + n * .30) + bias * .55 + Math.sin(clock * 1.7) * n * .035 - theta * (30 * soft - n * .36) - om * (3.6 * soft + 1.1)) * dt; theta += om * dt; }
    else { theta *= .9; om = 0; }
    p.tilt = -theta * .5; const lim = .40;
    if (play && Math.abs(theta) > lim) { const d = theta > 0 ? 1 : -1; letGo(d); if (fall) { loose.push({ m: fall.m, k: fall.k, vx: 0, vy: fall.vy, vz: 3.2, sx: 1, sz: 1, age: 0 }); fall = null; } go('over'); hint(false); ui.live.textContent = String(count); g.sq.v = -4; }
    if (mode === 'game') {
      if (!fall && (next -= dt) < 0) drop(); if (t > 4.5) hint(false); if (idle > 60) home();
      if (fall) {
        const G = mix(7, 12, clamp(spawned / 16)), f = fall; f.vy = Math.max(-mix(5.4, 8.6, clamp(spawned / 18)), f.vy - G * dt); f.y += f.vy * dt; f.m.position.set(f.x, f.y, PZ); f.m.rotation.z = Math.sin(clock * 3 + f.w * 9) * .22; const top = 2.76 + topY(), dx = f.x - tipX();
        if (f.y < top && f.y > top - .9 && Math.abs(dx) < .78 + WIDE[f.k] * .22) { stack.push({ m: f.m, k: f.k, h: TALL[f.k] * .92, dx: clamp(dx, -.55, .55) * .55, ry: f.m.rotation.y, sq: .55, sv: 0 }); om += dx * .25; count++; ui.n.textContent = count; ui.n.classList.remove('is-pop'); void ui.n.offsetWidth; ui.n.classList.add('is-pop'); g.sq.v = -2.6; for (const o of stack) o.sv -= 3; hop = .5; fall = null; next = mix(.55, .18, clamp(spawned / 14)); }
        else if (f.y < .3) { loose.push({ m: f.m, k: f.k, vx: (Math.random() - .5) * 2, vy: -f.vy * .34, vz: .6, sx: 2, sz: Math.random() * 4 - 2, age: 0 }); fall = null; next = .3; }
      }
      hop = Math.max(0, hop - dt);
    } else { p.face = t < .9 ? 'wow' : 'oops'; eyes(loose.length ? clamp((loose[loose.length - 1].m.position.x - x) / 3, -1, 1) : 0, -.8); hands(-.5, 1.62, .86, .5, 1.62, .86); if (t > .9) hands(-.62, .5, .3, .62, .5, .3); if (t > 1.5 && ui.again.hidden) { ui.again.hidden = ui.other.hidden = false; ui.again.focus({ preventScroll: true }); } if (t > 90) home(); }
  }
  if (mode === 'in' || mode === 'charge' || mode === 'burst') yaw *= Math.exp(-dt * 6);
  if (!tale.on) { g.root.position.set(x, y, z); g.root.rotation.y = yaw; g.update(dt); g.root.updateMatrixWorld(true); } else yaw = tale.gy;
  { const w = 1; solidV += ((w - solid) * (w ? 190 : 260) - solidV * (w ? 15 : 30)) * dt; solid = Math.max(0, solid + solidV * dt); jm.visible = blob.visible = !inWorld && solid > .02; jm.scale.setScalar(Math.max(.01, solid)); }   // the block of jelly becomes the umbrella, and comes back

  // the pile, bent like a fishing rod
  if (stack.length) { g.crown(HX); const o = vec().setFromMatrixPosition(HX), dirA = -g.head.rotation.z * .0; let X = o.x, Y = o.y - .02, a = dirA; stack.forEach((s, i) => { s.sv += ((1 - s.sq) * 300 - s.sv * 14) * dt; s.sq += s.sv * dt; a = theta * (i + 1) / stack.length * 1.6; const w = 1 / Math.sqrt(s.sq); s.m.scale.set(w, s.sq, w); s.m.position.set(X + s.dx, Y, z); s.m.rotation.set(0, s.ry + yaw * .5, -a); X += Math.sin(a) * s.h; Y += Math.cos(a) * s.h * s.sq; }); }
  for (const o of loose) { o.age += dt; const m = o.m, q = m.position; o.vy -= 20 * dt; q.x += o.vx * dt; q.y += o.vy * dt; q.z += o.vz * dt; m.rotation.z += o.sz * dt; m.rotation.x += o.sx * dt; if (Math.abs(q.x) > reach + .5 && q.x * o.vx > 0) o.vx *= -.35; const e = ((q.x - HOME.x) / 2.5) ** 2 + ((q.y - 1.9) / 2.1) ** 2 + ((q.z - HOME.z) / 2.15) ** 2; if (e < 1) { const nx = q.x / 2.5, ny = (q.y - 1.9) / 2.1, l = Math.hypot(nx, ny) || 1; jelly.kick(q.x, q.y, 1, .9, -nx / l * 6, -ny / l * 6, -4); o.vx += nx / l * 4; o.vy = Math.abs(o.vy) * .5 + 2.5; o.vz = Math.abs(o.vz) + 2.6; } if (q.y < .08) { q.y = .08; o.vy = Math.abs(o.vy) > 1.2 ? -o.vy * .38 : 0; o.vx *= .72; o.vz *= .6; o.sz *= .55; o.sx *= .4; const r = Math.round(m.rotation.x / Math.PI) * Math.PI; m.rotation.x += (r - m.rotation.x) * .3; m.rotation.z += (Math.round(m.rotation.z / Math.PI) * Math.PI - m.rotation.z) * .25; } const s = 1 - ease((o.age - 2.6) / .4); m.scale.setScalar(Math.max(.001, s)); if (s <= 0) scene.remove(m); } loose = loose.filter(o => o.age < 3);
  for (const d of drops) if (d.on) { d.age += dt; if (!d.flat) { d.vy -= 22 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const st = clamp(Math.abs(d.vy) * .035, 0, .5); d.m.scale.set(d.r * (1 - st * .4), d.r * (1 + st), d.r * (1 - st * .4)); if (d.y < d.r * .4 && d.vy < 0) { d.flat = d.age; d.y = 0; } } else { const k = d.age - d.flat, w = d.r * mix(1, 1.9, ease(k / .12)) * (1 - ease((k - .7) / .7)), h = d.r * mix(.8, .28, ease(k / .12)) * (1 - ease((k - .7) / .7)); d.m.scale.set(w + 1e-4, h + 1e-4, w + 1e-4); if (k > 1.4) { d.on = false; d.m.visible = false; } } d.m.position.set(d.x, Math.max(.01, d.y), d.z); }
  zoom += ((mode === 'in' || mode === 'charge' ? 1.04 : clamp((topY() + 6.2) / (viewH - pad + 1.35), 1, 1.75)) - zoom) * (1 - Math.exp(-dt * (mode === 'over' ? 1.1 : mode === 'in' || topY() ? 2.6 : 6)));
  if (!inWorld) jelly.step(dt, balls); blob.scale.setScalar(Math.max(.01, solid * (1 + jelly.squash * .5)));
  camY += (Math.max(0, topY() + 6.2 - viewH * 1.75) - camY) * (1 - Math.exp(-dt * 2.4));
  if (mode === 'burst' || mode === 'swim' || mode === 'sky') camY = Math.max(0, y + 1.45 - (viewH / 2 - pad) - (mode === 'sky' ? 1.1 * ease(t / 1.2) : 0)); quake = Math.max(0, quake - dt * 2.6);
  if (room.classList.contains('is-night') !== (inWorld && world.now.grey > .5)) room.classList.toggle('is-night');
  if (inWorld) { world.rush(dt, y + 1.4, viewH * asp / 2, viewH, mode === 'sky' ? ease((t - .5) / .4) * (1 - ease((t - 1.95) / .3)) : 0); world.tick(dt, clock, viewH * asp / 2, calm); const n = world.now; sun.color.copy(n.sun); sun.intensity = n.si; scene.environmentIntensity = n.env; }
  if (!inWorld) gate.tick(dt, clock, mode === 'in' && hover, mode === 'charge' ? .30 * ease(t / .5) : mode === 'burst' ? mix(.30, 1, ease(t / .55)) : mode === 'drop' ? 1 - ease((t - .5) / .8) : 0, px, py, calm);
  cur?.set(mode, { hot: world.hot, tale, over: hover });
  wash.material.depthTest = mode !== 'leave' && mode !== 'drop'; U.t.value = clock; U.asp.value = W / H; wash.position.set(0, y + 1.4, z - 1.35); wash.scale.setScalar(60);
}
const tipX = () => stack.reduce((X, s, i) => X + Math.sin(theta * (i + 1) / stack.length * 1.6) * s.h, x);
const midY = () => viewH * zoom / 2 - pad + camY;   // the floor stays put while the view zooms
/* two cameras: the one on the page and the one in the town; the jump blends one into the other */
const NOSHOT = { z: 1, x: 0, y: 0 };
function pose(c, f, pitch, sway) { const sh = c === camB && tale?.on ? tale.cam : NOSHOT, zz = zoom * sh.z, D = f.viewH * zz / 2 / Math.tan(13 * Math.PI / 180), cy = f.viewH * zz / 2 - mix(1.1, f.pad, clamp((sh.z - .5) * 2)) + camY + sh.y; c.fov = 26; c.aspect = f.asp; c.position.set(sway + sh.x, cy + D * pitch, D * Math.sqrt(1 - pitch * pitch)); c.lookAt(sh.x, cy, 0); if (c === camA && full) c.setViewOffset(box.w, box.h, -box.x, -box.y, W, H); else c.updateProjectionMatrix(); }
function draw() {
  const sway = hover && !still.matches ? px : 0; pose(camA, page, .17, sway * .25); if (full) pose(camB, wide.viewH ? wide : page, .075, sway * .55); const b = full ? blend : 0; cam.position.copy(camA.position); cam.quaternion.copy(camA.quaternion); cam.projectionMatrix.copy(camA.projectionMatrix); if (b > 0) { cam.position.lerp(camB.position, b); cam.quaternion.slerp(camB.quaternion, b); for (let i = 0; i < 16; i++) cam.projectionMatrix.elements[i] = mix(camA.projectionMatrix.elements[i], camB.projectionMatrix.elements[i], b); }
  if (quake > 0 && !still.matches) { const q = quake * quake * .16; cam.position.y += Math.sin(clock * 61) * q; cam.position.x += Math.sin(clock * 47) * q * .5; } cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(true); { if (!inWorld) { const a = full ? 1 - blend : 1, o = gate.u.off.value; if (full) { const cx = (box.x + box.w / 2) / W * 2 - 1, cy = 1 - (box.y + box.h / 2) / H * 2; o.set(cx * a, cy * a, mix(W / box.w, 1, 1 - a), mix(H / box.h, 1, 1 - a)); gate.u.asp.value = mix(W / H, box.w / box.h, a); } else { o.set(0, 0, 1, 1); gate.u.asp.value = W / H; } gate.u.px.value = R.domElement.height / 330; } ao += ((wash.visible ? 0 : 1) - ao) * .12; lens.render(scene, cam, ao, cam.position.z - (inWorld ? PZ - .5 : HOME.z)); }
}
/* a machine that cannot keep up gets a lighter picture, one step at a time; if that does not help, the browser itself is
   holding the frame rate down (battery saver), and most of the picture comes back */
let settled = false, first = 0, skip = 0;
function level(n) { slow = n; const size = n > 1 ? 1024 : 2048; if (sun.shadow.mapSize.x !== size) { sun.shadow.mapSize.set(size, size); sun.shadow.map?.dispose(); sun.shadow.map = null; } lens.plain = n > 1; lens.flat = n > 2; for (const f of tale.o.furs) { f.userData.n ||= f.count; f.count = n > 2 ? Math.ceil(f.userData.n / 2) : f.userData.n; } fit(); }
function loop(now) { raf = 0; if (!visible || document.hidden) return; const raw = (now - last) / 1000, rest = mode === 'in' && !hover; if (raw < (rest ? .026 : .0095)) { raf = requestAnimationFrame(loop); return; } last = now; if (raw < .5 && (!rest || raw > .045)) { frames.push(raw); if (frames.length > 28) { const a = frames.sort((p, c) => p - c)[14]; frames = []; if (skip) skip--; else if (a > .0225 && slow < 3 && !settled) { if (!slow) first = a; level(slow + 1); skip = 1; } else if (slow === 3 && !settled) { settled = true; if (a > first * .85) level(1); } } } let dt = Math.min(.05, raw || .016); while (dt > 0) { const h = Math.min(dt, 1 / 60); tick(h); dt -= h; if (dt < 1e-4) break; } draw(); raf = requestAnimationFrame(loop); }
function wake() { if (visible && !document.hidden && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
export const debug = { boot: async () => { await (booted ||= boot()); visible = true; stage.classList.add('is-live'); }, level, gl: () => R.getContext(), slow: () => slow, lens: () => lens, sun: () => sun, R: () => R, open, arrive, walk, begin, home, world: () => world, tick, draw, go, get s() { return { mode, t, x, count, theta, n: stack.length, fall, y, d: tale }; }, point(a, b) { px = a; py = b; hover = true; idle = 0; }, reach: () => reach, U: () => wash.material.uniforms, half: () => viewH * zoom * asp / 2, stop() { visible = false; }, tris: () => R.info.render };
/* The page itself never runs any of this: door.js shows a picture and calls enter() when the jelly is poked. */
let booted = null, left = null;
export async function enter(done) {
  if (visible) return; left = done; await (booted ||= boot().catch(err => { booted = null; throw err; })); visible = true; fit(); toJelly(); tick(1 / 60); draw(); stage.classList.add('is-live'); wake(); await new Promise(r => setTimeout(r, still.matches ? 0 : 180)); hint(false); open(); go('charge');
}
