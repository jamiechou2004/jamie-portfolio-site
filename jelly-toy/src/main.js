/* About > Off the clock. A block of jelly sits on the page with the guide inside. Poke it: he bursts out, lands on the page,
   and catches falling bread on his big head while your pointer steers him. Real-time 3D (three.js). */
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { Jelly } from './soft.js';
import { Drama, umbrella } from './drama.js';
import { Guide, Spring, ease, clamp, mix, vec } from './guide.js';

const BASE = new URL('.', import.meta.url).href, still = matchMedia('(prefers-reduced-motion: reduce)');
const stage = document.querySelector('.jt-stage'), zh = () => document.documentElement.dataset.language === 'zh', L = p => p[zh() ? 1 : 0];
const SAY = { poke: ['Poke the jelly', '戳一下果冻'], move: ['Move to catch the bread', '左右移动，用头接面包'], again: ['Again', '再来一次'], back: ['Send him back into the jelly', '让他回到果冻里'], dry: ['The wind keeps turning. Keep them dry.', '风一直在变，别让 TA 淋湿'], bread: ['Bread', '顶面包'], rain: ['K-drama', '韩剧'], pick: ['Pick one', '选一个'], good: ['To be continued', '未完待续'], bad: ['Soaked', '淋透了'], raining: ['Holding the umbrella. Left and right arrow keys move it.', '正在撑伞，用左右方向键移动伞。'], play: ['Catching bread. Left and right arrow keys move him.', '正在接面包，用左右方向键移动他。'] };
const KINDS = ['batard', 'croissant', 'bun', 'toast', 'baguette'], TALL = { batard: .56, croissant: .52, bun: .58, toast: .30, baguette: .42 }, WIDE = { batard: 1, croissant: .85, bun: .56, toast: .7, baguette: 1.4 };
const HOME = vec(0, 0, -1.7), PZ = 1.5;

let R, scene, cam, sun, jelly, jm, guide, parts, blob, W = 1, H = 1, reach = 4, viewH = 7.4, visible = false, raf = 0, last = 0, clock = 0, slow = 0, frames = [];
let mode = 'in', t = 0, px = 0, py = 0, hover = false, keys = 0, x = 0, vx = 0, y = 0, z = 0, yaw = 0, run = 0, stack = [], loose = [], drops = [], next = 0, theta = 0, om = 0, count = 0, fall = null, camY = 0, idle = 0, spawned = 0, burst = 0, hop = 0, hv = 0, ui = {}, zoom = .8, drama, toys = [], pickAt = -1, last2 = 'game', solid = 1, solidV = 0;
const acc = new Spring(0, 90, 14);

/* ---------- set-up ---------- */
async function boot() {
  R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); R.setClearColor('#ffffff'); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.transmissionResolutionScale = .7;
  scene = new T.Scene(); cam = new T.PerspectiveCamera(26, 1, .5, 80); const pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(studio(.55), .02).texture; scene.environmentIntensity = 1;
  sun = new T.DirectionalLight('#fff6ea', 2.1); sun.position.set(-5, 13, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 7; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 11, bottom: -5, near: 1, far: 36 }); scene.add(sun);
  const rim = new T.DirectionalLight('#ffd9b4', 1.6); rim.position.set(6, 5, -7); scene.add(rim);
  const floor = new T.Mesh(new T.PlaneGeometry(80, 40), new T.ShadowMaterial({ opacity: .17, color: '#2a1408' })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const gl = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(BASE + 'parts.glb'); parts = {}; const P = (c, r, o = {}) => new T.MeshPhysicalMaterial({ color: c, roughness: r, ...o });
  const mats = { ink: P('#0c0c0e', .40, { clearcoat: .35, clearcoatRoughness: .3 }), acc: P('#070708', .18, { clearcoat: 1, clearcoatRoughness: .08 }), pipe: P('#ffffff', .45), eye: P('#ffffff', .35, { emissive: '#ffffff', emissiveIntensity: .25 }) }, crust = P('#ffffff', .52, { vertexColors: true, clearcoat: .22, clearcoatRoughness: .45 });
  for (const o of [...gl.scene.children]) { parts[o.name] = o; o.traverse(m => { if (m.isMesh) m.material = KINDS.includes(o.name) ? crust : mats[m.material.name] || mats.ink; }); }
  guide = new Guide(parts, mats); scene.add(guide.root);
  jelly = new Jelly(); jm = new T.Mesh(jelly.geometry, new T.MeshPhysicalMaterial({ color: '#ffffff', transmission: 1, thickness: 1.25, ior: 1.16, roughness: .03, attenuationColor: '#ff8a2a', attenuationDistance: 1.5, clearcoat: 1, clearcoatRoughness: .04, specularIntensity: 1, envMap: pm.fromScene(studio(1.05), .02).texture, side: T.FrontSide })); jm.position.copy(HOME); scene.add(jm);
  // thicker through the middle and towards the foot, thin and light at the rim
  jm.material.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHigh;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHigh = position.y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHigh;').replace('#include <transmission_fragment>', T.ShaderChunk.transmission_fragment.replace('material.thickness = thickness;', 'material.thickness = thickness * mix(.62, 1.0, smoothstep(.0, .95, abs(dot(normal, normalize(vViewPosition))))) * mix(1.75, .62, smoothstep(.0, 3.7, vHigh));')); };
  { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 20, 128, 128, 128); r.addColorStop(0, 'rgba(255,138,48,.62)'); r.addColorStop(.55, 'rgba(255,150,70,.30)'); r.addColorStop(1, 'rgba(255,170,100,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; blob = new T.Mesh(new T.PlaneGeometry(7.2, 6), new T.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false })); blob.rotation.x = -Math.PI / 2; blob.position.set(.35, .004, HOME.z + .35); scene.add(blob); }
  const goo = new T.MeshPhysicalMaterial({ color: '#ffa24d', roughness: .08, clearcoat: 1, transparent: true, opacity: .88 }), ballG = new T.SphereGeometry(1, 20, 14); for (let i = 0; i < 46; i++) { const m = new T.Mesh(ballG, goo); m.visible = false; m.castShadow = true; scene.add(m); drops.push({ m, on: false }); }
  { const skin = jm.material.clone(); skin.onBeforeCompile = () => {}; skin.customProgramCacheKey = () => 'brolly'; Object.assign(skin, { thickness: .62, attenuationDistance: 1.05, roughness: .06, side: T.DoubleSide }); drama = new Drama(scene, guide, parts, mats, skin); const bag = new T.Object3D().add(parts.baguette.clone()), um = umbrella(skin, mats.pipe, mats.acc); bag.children[0].rotation.set(.2, 0, .85); um.children[0].userData.toy = true; for (const [o, s, y] of [[bag, 1, 1.05], [um, .74, 1.0]]) { o.traverse(m => { if (m.isMesh) m.castShadow = true; }); const w = new T.Group(); w.add(o); w.visible = false; scene.add(w); toys.push({ m: w, s, y, k: 0 }); } }
  buildUi(); stage.prepend(R.domElement); R.domElement.className = 'jt-gl'; R.domElement.setAttribute('aria-hidden', 'true'); fit(); toJelly(); for (let i = 0; i < 20; i++) tick(1 / 60); draw(); stage.classList.add('is-ready');
  new ResizeObserver(() => { fit(); if (!raf) draw(); }).observe(stage); new IntersectionObserver(e => { visible = e[0].isIntersecting; wake(); }, { rootMargin: '40px' }).observe(stage); document.addEventListener('visibilitychange', wake);
  R.domElement.addEventListener('webglcontextlost', () => { visible = false; stage.classList.remove('is-ready'); });
}
/* a small photo studio for the reflections: soft boxes above, at the sides and behind, nothing straight ahead */
function studio(k0) {
  const s = new T.Scene(); s.background = new T.Color(k0, k0 * .97, k0 * .94); const box = (x, y, z, w, h, k, c = '#ffffff') => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(-3.2, 7, 4.2, 4.2, 2.6, 9); box(7, 4, 1.5, 1.3, 5, 5, '#fff1e0'); box(-8, 1, -1, 1.6, 6, 3.2); box(2, 3, -8, 9, 3, 3.4, '#ffe6cc'); box(0, -7, 0, 14, 14, .5, '#ffd9b8'); return s;
}
function fit() {
  W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return; R.setPixelRatio(Math.min(2, devicePixelRatio || 1) * (1 - slow * .22)); R.setSize(W, H, false); cam.aspect = W / H; viewH = Math.max(8.3, 7.8 / cam.aspect); cam.updateProjectionMatrix(); reach = Math.min(6.2, viewH * cam.aspect / 2 * .90 - 1.35);
}
function buildUi() {
  stage.insertAdjacentHTML('beforeend', '<button class="jt-hit" type="button"></button><output class="jt-n" aria-live="off"></output><p class="jt-hint"></p><button class="jt-pick" type="button" hidden></button><button class="jt-pick" type="button" hidden></button><div class="jt-end"><button class="jt-again" type="button" hidden></button><button class="jt-other" type="button" hidden></button></div><button class="jt-back" type="button" hidden><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128 50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z"/></svg></button><p class="jt-live" role="status"></p>');
  for (const k of ['hit', 'n', 'hint', 'again', 'other', 'back', 'live']) ui[k] = stage.querySelector('.jt-' + k); ui.pick = [...stage.querySelectorAll('.jt-pick')];
  ui.pick.forEach((b, i) => { b.addEventListener('click', () => play(i ? 'rain' : 'game')); for (const n of ['pointerenter', 'focus']) b.addEventListener(n, () => { pickAt = i; }); b.addEventListener('pointerleave', () => { pickAt = -1; }); });
  const at = e => { const r = stage.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * 2 - 1; py = 1 - (e.clientY - r.top) / r.height * 2; keys = 0; };
  stage.addEventListener('pointermove', e => { at(e); hover = true; idle = 0; }); stage.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' || mode === 'in') hover = false; }); stage.addEventListener('pointerdown', e => { at(e); hover = true; idle = 0; });
  ui.hit.addEventListener('click', () => { if (mode === 'in') go('charge'); }); ui.again.addEventListener('click', () => play(last2)); ui.other.addEventListener('click', () => play(last2 === 'game' ? 'rain' : 'game')); ui.back.addEventListener('click', home);
  stage.addEventListener('keydown', e => { if (e.key === 'Escape' && mode !== 'in') home(); if (mode !== 'game' && mode !== 'rain') return; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { keys = e.key === 'ArrowLeft' ? -1 : 1; e.preventDefault(); idle = 0; } }); stage.addEventListener('keyup', e => { if (e.key.startsWith('Arrow') && keys) keys = .0001; });
  new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['data-language', 'lang'] }); words();
}
function words() { ui.hit.setAttribute('aria-label', L(mode === 'in' ? SAY.poke : last2 === 'rain' ? SAY.raining : SAY.play)); ui.again.textContent = L(SAY.again); ui.other.textContent = L(last2 === 'game' ? SAY.rain : SAY.bread); ui.pick[0].textContent = L(SAY.bread); ui.pick[1].textContent = L(SAY.rain); ui.back.setAttribute('aria-label', L(SAY.back)); ui.hint.textContent = L(mode === 'in' ? SAY.poke : mode === 'pick' ? SAY.pick : mode === 'rain' ? SAY.dry : mode === 'end' ? (drama.good ? SAY.good : SAY.bad) : SAY.move); }
function hint(on) { ui.hint.classList.toggle('is-on', on); }

/* ---------- what happens when ---------- */
function go(m) { mode = m; t = 0; stage.dataset.mode = m; words(); }
function toJelly() { go('in'); x = vx = 0; y = .62; z = HOME.z; yaw = 0; run = 0; guide.spin.rotation.set(0, 0, 0); tidy(); hint(true); }
function home() { if (mode === 'in' || mode === 'dive') return; letGo(0); if (fall) { scene.remove(fall.m); fall = null; } if (drama.on) { x = drama.gx; z = PZ - .85; drama.stop(); } tidy(); hint(false); from = [x, y, z]; go('dive'); ui.hit.focus({ preventScroll: true }); }
let from = [0, 0, 0];
function tidy() { ui.back.hidden = ui.again.hidden = ui.other.hidden = true; for (const b of ui.pick) b.hidden = true; ui.n.classList.remove('is-on'); pickAt = -1; }
function pick() { go('pick'); idle = 0; ui.back.hidden = false; const at = Math.min(3.9, reach + .25) / (viewH * cam.aspect / 2) * 54; ui.pick.forEach((b, i) => { b.hidden = false; b.style.left = 50 + (i ? at : -at) + '%'; }); hint(false); if (ui.hit.matches(':focus-visible')) ui.pick[0].focus({ preventScroll: true }); }
function play(k) { const had = drama.on; if (had) { x = drama.gx; drama.stop(); } tidy(); last2 = k; keys = 0; if (k === 'game') startGame(); else startRain(); ui.hit.focus({ preventScroll: true }); }
function startRain() { idle = 0; letGo(0); splash(14, 0, 2.6, HOME.z, 6, 4); drama.start(x, viewH * cam.aspect / 2, reach); ui.back.hidden = false; ui.n.textContent = '100%'; ui.n.classList.add('is-on'); go('rain'); hint(true); }
function startGame() { count = 0; theta = om = 0; next = .35; spawned = 0; idle = 0; ui.again.hidden = true; ui.back.hidden = false; ui.n.textContent = '0'; ui.n.classList.add('is-on'); go('game'); hint(true); }
function splash(n, X, Y, Z, up = 6, wide = 3) { for (const d of drops) { if (!n) break; if (d.on) continue; n--; const a = Math.random() * 6.283, s = .3 + Math.random() * .7; Object.assign(d, { on: true, r: .06 + Math.random() ** 2 * .17, x: X + Math.cos(a) * .7 * s, y: Y, z: Z + Math.sin(a) * .5 * s, vx: Math.cos(a) * wide * s, vy: up * (.5 + Math.random() * .7), vz: Math.sin(a) * wide * .7 * s + .8, age: 0, flat: 0 }); d.m.visible = true; } }
function letGo(push) { for (const s of stack) { const m = s.m, p = m.position; loose.push({ m, k: s.k, vx: push * (3 + Math.random() * 2.5) + vx * .5, vy: 1 + Math.random() * 3, vz: 1 + Math.random() * 1.5, sx: Math.random() * 6 - 3, sz: -push * (3 + Math.random() * 5), age: 0, y0: p.y }); } stack = []; }

function drop() { const k = KINDS[(spawned * 3 + Math.floor(Math.random() * 2)) % 5], m = new T.Object3D().add(parts[k].clone()); m.traverse(o => { if (o.isMesh) o.castShadow = true; }); const near = spawned ? 1 : .4; const X = clamp(x + (Math.random() * 2 - 1) * mix(2.4, 5.5, clamp(spawned / 12)) * near, -reach, reach); spawned++; m.rotation.y = Math.random() * .8 - .4; scene.add(m); fall = { m, k, x: X, y: camY + viewH * zoom + .6, vy: 0, w: Math.random() * 2 - 1 }; m.position.set(X, fall.y, PZ); }
const topY = () => stack.reduce((a, s) => a + s.h, 0);

/* ---------- one step of the world ---------- */
const HX = new T.Matrix4(), tmp = vec(), Q = new T.Quaternion();
function tick(dt) {
  t += dt; clock += dt; idle += dt; const g = guide, p = g.pose, calm = still.matches, balls = [], half = viewH * zoom * cam.aspect / 2, mouseX = clamp(px * half * .92, -reach, reach); jelly.press = 0; p.squash = 1; p.lean = p.fwd = p.twist = p.tilt = p.nod = 0; p.toe = [0, 0];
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
    const u = ease(t / .42); y = mix(.62, .10, u); p.hip = -.20 * u; p.squash = 1 - .20 * u; p.fwd = .16 * u; hands(-.95, .28, -.35, .95, .28, -.35); feet(-.36, 0, .05, .36, 0, .05); p.face = 'focus'; eyes(0, .9 * u); jelly.press = .24 * u; if (t > (calm ? .12 : .52)) { burst = 0; from = [0, y, z]; hv = 15.6; jelly.sv = -3.2; go('burst'); hint(false); if (calm) { x = 2.2; y = 0; z = PZ; go('shake'); } }
  }
  if (mode === 'burst') {     // up through the skin, a somersault, down onto the page
    const G = 25, T1 = 1.32, u = t / T1, land = clamp(Math.min(2.6, reach)); const tx = Math.min(2.7, reach); hv -= G * dt; y = from[1] + 15.6 * t - G / 2 * t * t + ease(u) * .0; x = tx * ease((t - .20) / (T1 - .28)); z = mix(HOME.z, PZ, ease((t - .22) / (T1 - .36))); p.hip = .06; 
    const up = t < .30, tuck = ease((t - .26) / .14) * (1 - ease((t - .80) / .18)); p.squash = up ? 1.24 : 1.04; p.face = up ? 'yay' : t > .85 ? 'happy' : 'wow'; hands(mix(-.92, -.42, tuck), mix(2.35, .62, tuck), .5 * tuck, mix(.92, .42, tuck), mix(2.35, .62, tuck), .5 * tuck); feet(-.16, -.22 + .55 * tuck, .42 * tuck, .16, -.30 + .55 * tuck, .42 * tuck); p.toe = [.7 - tuck, .7 - tuck]; p.fwd = .45 * tuck; if (t > .86) { hands(-1.45, 1.55, .1, 1.45, 1.55, .1); feet(-.40, -.02, .1, .40, -.02, .1); p.toe = [0, 0]; }
    guide.spin.rotation.x = Math.PI * 2 * ease((t - .24) / .68);
    if (!burst) { balls.push({ x: 0, y: y + 1.75, z: 0, r: 1.12 }); if (y + 2.8 > 5.6) { burst = 1; splash(26, 0, 4.4, HOME.z, 7, 4.2); jelly.kick(0, 3.9, 0, 1.5, 0, 9, 0); } }
    if (t > .5 && y <= 0) { y = 0; x = tx; z = PZ; guide.spin.rotation.x = 0; g.sq.x = .72; g.sq.v = -1.5; splash(9, x, .15, z, 2.4, 3.4); jelly.kick(1.5, 1.5, 1.5, 1.6, 0, -2.4, 0); go('shake'); }
  }
  if (mode === 'shake') {     // superhero landing, then a very undignified shake
    const kneel = 1 - ease((t - .34) / .24), a = t > .72 && t < 1.42 && !calm ? 1 : 0, s = Math.sin(t * 46) * a * Math.sin((t - .72) / .7 * Math.PI), wave = ease((t - 1.55) / .2); y = 0; p.hip = -.24 * kneel; p.fwd = .40 * kneel; p.face = kneel > .5 ? 'focus' : a ? 'focus' : 'happy';
    hands(mix(-.72, -1.42, kneel), mix(.5, 1.2, kneel), -.1, mix(.72, .48, kneel), mix(.5, .14, kneel), mix(.16, .75, kneel)); feet(-.215 - .3 * kneel, 0, -.12 * kneel, .215 + .22 * kneel, 0, .22 * kneel); p.twist = s * .55; p.turn = -s * .7; p.tilt = s * .22; if (a) { p.hands[0].x -= .5 * Math.abs(s); p.hands[1].x += .5 * Math.abs(s); p.hands[0].y += .3; p.hands[1].y += .3; if (Math.random() < dt * 22) splash(1, x, 1.9, z, 3, 4.4); }
    if (wave && t < 2.5) { p.hands[1].set(1.42 + Math.sin(t * 15) * .20, 1.95, .2); p.tilt = .10; p.face = 'yay'; } if (t > (calm ? .5 : 2.35)) pick();
  }
  const spot = Math.min(3.9, reach + .25);
  if (mode === 'pick') { z = PZ;     // two things followed him out of the jelly; he waits between them, all ears
    const a = pickAt < 0 && hover && Math.abs(px * half) > 1.4 && py < .3 ? (px > 0 ? 1 : 0) : pickAt, w = -x * 9 - vx * 6; vx += w * dt; x += vx * dt; const sp = clamp(Math.abs(vx) / 3); run += Math.abs(vx) * dt * 2.7; const s = Math.sin(run), c = Math.cos(run); feet(-.215, Math.max(0, s) * .3 * sp, -c * .4 * sp, .215, Math.max(0, -s) * .3 * sp, c * .4 * sp); p.hip = Math.abs(s) * .08 * sp + (sp < .1 ? Math.sin(clock * 3) * .015 : 0); yaw = mix(yaw, clamp(vx / 4, -1, 1) * .7, 1 - Math.exp(-dt * 9));
    hands(-.72, .55, .2, .72, .55, .2); p.face = a < 0 ? 'calm' : 'yay'; if (a >= 0) { const d = a ? 1 : -1; eyes(d, -.1); p.hands[a].set(d * 1.38, 1.02 + Math.sin(clock * 7) * .06, .42); p.tilt = -d * .08; } else eyes(Math.sin(clock * 1.1) * .9, 0); if (idle > 22) home();
  }
  toys.forEach((o, i) => { const on = mode === 'pick' && t > i * .16 ? 1 : 0; o.k += ((on ? 1 : 0) - o.k) * (1 - Math.exp(-dt * (on ? 6 : 14))); o.m.visible = o.k > .02; if (!o.m.visible) return; const d = i ? 1 : -1, u = clamp((t - i * .16) / .62), hop2 = on ? Math.sin(u * Math.PI) * 3.0 : 0, big = pickAt === i ? 1.14 : 1; o.g = mix(o.g || 1, big, 1 - Math.exp(-dt * 14)); o.m.position.set(mix(0, d * spot, on ? ease(u) : 1), o.y + hop2 + (calm ? 0 : Math.sin(clock * 2.2 + i * 2) * .07), mix(HOME.z, 1.2, ease(u))); o.m.scale.setScalar((cam.aspect < 1 ? .84 : 1) * o.s * o.g * o.k); o.m.rotation.y = i ? clock * .5 : Math.sin(clock * .9) * .28; });
  if (mode === 'rain' || mode === 'end') {
    vx = 0; drama.tick(dt, clock, keys ? (Math.abs(keys) < .01 ? null : drama.ux + keys * 2.4) : hover ? clamp(px * half, -reach - .35, reach + .35) : null, calm); const n = Math.round(drama.dry) + '%'; if (mode === 'rain') { if (ui.n.textContent !== n) ui.n.textContent = n; if (t > 6) hint(false); if (idle > 16) home(); else if (drama.end > 0) go('end'); }
    else { if (t > 3.3 && ui.again.hidden) { words(); hint(false); ui.live.textContent = L(drama.good ? SAY.good : SAY.bad) + ', ' + n; ui.again.hidden = ui.other.hidden = false; ui.again.focus({ preventScroll: true }); } if (idle > 40) home(); }
    x = drama.gx; z = PZ - .85;
  }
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
      if (!fall && (next -= dt) < 0) drop(); if (t > 4.5) hint(false); if (idle > 16) home();
      if (fall) {
        const G = mix(7, 12, clamp(spawned / 16)), f = fall; f.vy = Math.max(-mix(5.4, 8.6, clamp(spawned / 18)), f.vy - G * dt); f.y += f.vy * dt; f.m.position.set(f.x, f.y, PZ); f.m.rotation.z = Math.sin(clock * 3 + f.w * 9) * .22; const top = 2.76 + topY(), dx = f.x - tipX();
        if (f.y < top && f.y > top - .9 && Math.abs(dx) < .78 + WIDE[f.k] * .22) { stack.push({ m: f.m, k: f.k, h: TALL[f.k] * .92, dx: clamp(dx, -.55, .55) * .55, ry: f.m.rotation.y, sq: .55, sv: 0 }); om += dx * .25; count++; ui.n.textContent = count; ui.n.classList.remove('is-pop'); void ui.n.offsetWidth; ui.n.classList.add('is-pop'); g.sq.v = -2.6; for (const o of stack) o.sv -= 3; hop = .5; fall = null; next = mix(.55, .18, clamp(spawned / 14)); }
        else if (f.y < .3) { loose.push({ m: f.m, k: f.k, vx: (Math.random() - .5) * 2, vy: -f.vy * .34, vz: .6, sx: 2, sz: Math.random() * 4 - 2, age: 0 }); fall = null; next = .3; }
      }
      hop = Math.max(0, hop - dt);
    } else { p.face = t < .9 ? 'wow' : 'oops'; eyes(loose.length ? clamp((loose[loose.length - 1].m.position.x - x) / 3, -1, 1) : 0, -.8); hands(-.5, 1.62, .86, .5, 1.62, .86); if (t > .9) hands(-.62, .5, .3, .62, .5, .3); if (t > 1.5 && ui.again.hidden) { ui.again.hidden = ui.other.hidden = false; ui.again.focus({ preventScroll: true }); } if (t > 14) home(); }
  }
  if (mode === 'dive') {      // a run-up and a belly flop back into the jelly
    const T1 = .95, u = clamp((t - .18) / T1); if (t < .18) { p.hip = -.18; p.squash = .84; p.face = 'happy'; hands(-.9, .3, -.3, .9, .3, -.3); } else { x = mix(from[0], 0, u); z = mix(from[2], HOME.z, u); y = mix(from[1], 1.0, u) + 4 * u * (1 - u) * 3.6; yaw *= .9; p.squash = 1.08; p.face = 'yay'; hands(-.9, 2.3, .1, .9, 2.3, .1); feet(-.2, -.1, -.1, .2, -.1, -.1); if (!calm) guide.spin.rotation.x = -Math.PI * 2 * ease(u); if (u > .80 && !burst) { burst = 1; jelly.kick(0, 3.9, 0, 1.6, 0, -11, 0); jelly.sv += 2.6; splash(16, 0, 4.0, HOME.z, 5, 4); } } if (t < .1) burst = 0; if (u >= 1 || calm) { toJelly(); y = 1.0; }
  }
  if (mode === 'in' || mode === 'charge' || mode === 'burst') yaw *= Math.exp(-dt * 6);
  if (!drama.on) { g.root.position.set(x, y, z); g.root.rotation.y = yaw; g.update(dt); g.root.updateMatrixWorld(true); } else yaw = drama.gy;
  { const w = drama.on ? 0 : 1; solidV += ((w - solid) * (w ? 190 : 260) - solidV * (w ? 15 : 30)) * dt; solid = Math.max(0, solid + solidV * dt); jm.visible = blob.visible = solid > .02; jm.scale.setScalar(Math.max(.01, solid)); }   // the block of jelly becomes the umbrella, and comes back

  // the pile, bent like a fishing rod
  if (stack.length) { g.crown(HX); const o = vec().setFromMatrixPosition(HX), dirA = -g.head.rotation.z * .0; let X = o.x, Y = o.y - .02, a = dirA; stack.forEach((s, i) => { s.sv += ((1 - s.sq) * 300 - s.sv * 14) * dt; s.sq += s.sv * dt; a = theta * (i + 1) / stack.length * 1.6; const w = 1 / Math.sqrt(s.sq); s.m.scale.set(w, s.sq, w); s.m.position.set(X + s.dx, Y, z); s.m.rotation.set(0, s.ry + yaw * .5, -a); X += Math.sin(a) * s.h; Y += Math.cos(a) * s.h * s.sq; }); }
  for (const o of loose) { o.age += dt; const m = o.m, q = m.position; o.vy -= 20 * dt; q.x += o.vx * dt; q.y += o.vy * dt; q.z += o.vz * dt; m.rotation.z += o.sz * dt; m.rotation.x += o.sx * dt; if (Math.abs(q.x) > reach + .5 && q.x * o.vx > 0) o.vx *= -.35; const e = ((q.x - HOME.x) / 2.5) ** 2 + ((q.y - 1.9) / 2.1) ** 2 + ((q.z - HOME.z) / 2.15) ** 2; if (e < 1) { const nx = q.x / 2.5, ny = (q.y - 1.9) / 2.1, l = Math.hypot(nx, ny) || 1; jelly.kick(q.x, q.y, 1, .9, -nx / l * 6, -ny / l * 6, -4); o.vx += nx / l * 4; o.vy = Math.abs(o.vy) * .5 + 2.5; o.vz = Math.abs(o.vz) + 2.6; } if (q.y < .08) { q.y = .08; o.vy = Math.abs(o.vy) > 1.2 ? -o.vy * .38 : 0; o.vx *= .72; o.vz *= .6; o.sz *= .55; o.sx *= .4; const r = Math.round(m.rotation.x / Math.PI) * Math.PI; m.rotation.x += (r - m.rotation.x) * .3; m.rotation.z += (Math.round(m.rotation.z / Math.PI) * Math.PI - m.rotation.z) * .25; } const s = 1 - ease((o.age - 2.6) / .4); m.scale.setScalar(Math.max(.001, s)); if (s <= 0) scene.remove(m); } loose = loose.filter(o => o.age < 3);
  for (const d of drops) if (d.on) { d.age += dt; if (!d.flat) { d.vy -= 22 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const st = clamp(Math.abs(d.vy) * .035, 0, .5); d.m.scale.set(d.r * (1 - st * .4), d.r * (1 + st), d.r * (1 - st * .4)); if (d.y < d.r * .4 && d.vy < 0) { d.flat = d.age; d.y = 0; } } else { const k = d.age - d.flat, w = d.r * mix(1, 1.9, ease(k / .12)) * (1 - ease((k - .7) / .7)), h = d.r * mix(.8, .28, ease(k / .12)) * (1 - ease((k - .7) / .7)); d.m.scale.set(w + 1e-4, h + 1e-4, w + 1e-4); if (k > 1.4) { d.on = false; d.m.visible = false; } } d.m.position.set(d.x, Math.max(.01, d.y), d.z); }
  zoom += ((mode === 'in' ? .8 : clamp((topY() + 6.2) / viewH, 1, 1.75)) - zoom) * (1 - Math.exp(-dt * (mode === 'over' ? 1.1 : mode === 'in' || topY() ? 2.6 : 6)));
  jelly.step(dt, balls); blob.scale.setScalar(Math.max(.01, solid * (1 + jelly.squash * .5)));
  camY += (Math.max(0, topY() + 6.2 - viewH * 1.75, mode === 'burst' || mode === 'dive' ? y + 4.6 - viewH : 0) - camY) * (1 - Math.exp(-dt * 2.4));
}
const tipX = () => stack.reduce((X, s, i) => X + Math.sin(theta * (i + 1) / stack.length * 1.6) * s.h, x);
const midY = () => viewH * zoom / 2 - 1.35 + camY;   // the floor stays put while the view zooms
function draw() { const D = viewH * zoom / 2 / Math.tan(cam.fov * Math.PI / 360), cy = midY(); cam.position.set(px * (hover && !still.matches ? .25 : 0), cy + D * .17, D * .985); cam.lookAt(0, cy, 0); R.render(scene, cam); }
function loop(now) { raf = 0; if (!visible || document.hidden) return; const raw = (now - last) / 1000; last = now; if (raw < .5) { frames.push(raw); if (frames.length > 50) { const a = frames.reduce((p, c) => p + c) / frames.length; frames = []; if (a > .028 && slow < 2) { slow++; if (slow === 2) { sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; } fit(); } } } let dt = Math.min(.05, raw || .016); while (dt > 0) { const h = Math.min(dt, 1 / 60); tick(h); dt -= h; if (dt < 1e-4) break; } draw(); raf = requestAnimationFrame(loop); }
function wake() { if (visible && !document.hidden && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
export const debug = { tick, draw, go, get s() { return { mode, t, x, count, theta, n: stack.length, fall, y, d: drama }; }, point(a, b) { px = a; py = b; hover = true; idle = 0; }, reach: () => reach, half: () => viewH * zoom * cam.aspect / 2, stop() { visible = false; }, tris: () => R.info.render };
if (stage) { const near = new IntersectionObserver(e => { if (e[0].isIntersecting) { near.disconnect(); boot().catch(err => { console.warn('jelly', err); stage.classList.add('is-flat'); }); } }, { rootMargin: '900px' }); near.observe(stage); }
