/* Axel cover: the order rail over the pass. The late slip moves itself to the front. Slide a slip along, or pull it off when it's done. */
import * as T from 'three';
import { Slip, NX, NY, W } from './slip.js';
import { ORDERS, print, lengthOf, paperGrain } from './print.js';
import { sound } from './sound.js';
const PITCH = 0.93, COUNT = 6, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function studio(renderer) {                     // what the metal sees: a dim room with long soft lights
  const s = new T.Scene(), box = (x, y, z, w, h, c, i) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.background = new T.Color('#9a9ea6').multiplyScalar(0.75); box(0, 7, 3, 16, 3, '#ffffff', 5); box(-8, 2, 5, 3, 7, '#dfe9ff', 3); box(8, 1, 5, 2, 6, '#ffe9d6', 2.2); box(0, -6, 4, 18, 4, '#5b5f68', 0.6); box(0, 1.2, 9, 18, 0.9, '#34373d', 0.5);
  const g = new T.PMREMGenerator(renderer), t = g.fromScene(s, 0.02).texture; g.dispose(); return t;
}
function brushed() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#8a8a8a'; g.fillRect(0, 0, 1024, 128);
  for (let i = 0; i < 1500; i++) { const v = 90 + Math.random() * 110 | 0; g.fillStyle = `rgba(${v},${v},${v},.28)`; g.fillRect(Math.random() * 1024 - 200, Math.random() * 128, 120 + Math.random() * 500, 0.6 + Math.random() * 0.8); }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.rotation = Math.PI / 2; t.repeat.set(0.16, 3.5); t.anisotropy = 8; return t;
}
export function mount(stage, opts = {}) {
  const canvas = document.createElement('canvas'); canvas.className = 'cl-canvas'; canvas.setAttribute('aria-hidden', 'true');
  const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: !!opts.keep });
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.0; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(20, 1.6, 1, 60); S.environment = studio(R); S.environmentIntensity = 0.55;
  // wall
  const wallTex = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 320; const g = c.getContext('2d'); g.fillStyle = '#e4eaf4'; g.fillRect(0, 0, 512, 320); const b = (x, y, r, col) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, col.slice(0, 7) + '00'); g.fillStyle = q; g.fillRect(0, 0, 512, 320); }; b(90, 40, 300, '#f6f9fe'); b(440, 290, 300, '#d3dff3'); b(60, 300, 220, '#e6e6f4'); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
  const wall = new T.Mesh(new T.PlaneGeometry(16, 10), new T.MeshStandardMaterial({ map: wallTex, roughness: 0.95, envMapIntensity: 0.5, dithering: true })); wall.position.set(0, -1.4, -0.3); wall.receiveShadow = true; S.add(wall);
  // rail: an extruded aluminium channel, rounded top, a lip that grips
  { const s = new T.Shape(); s.moveTo(-0.2, 0.17); s.lineTo(0.02, 0.17); s.quadraticCurveTo(0.14, 0.17, 0.15, 0.06); s.lineTo(0.155, -0.045); s.quadraticCurveTo(0.155, -0.085, 0.115, -0.085); s.quadraticCurveTo(0.085, -0.085, 0.08, -0.05); s.lineTo(0.02, 0.0); s.lineTo(-0.2, 0.0); s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: 14, bevelEnabled: false, curveSegments: 14 }); g.rotateY(-Math.PI / 2); g.translate(7, 0, 0);
    // after the turn: shape x points to +z
    const p = g.attributes.position; if (p.getZ(0) > 0) { g.scale(1, 1, -1); const ix = g.index; if (ix) ix.array.reverse(); else for (const n of Object.keys(g.attributes)) { const a = g.attributes[n], z = a.itemSize; for (let i = 0; i < a.count; i += 3) for (let k = 0; k < z; k++) { const t = a.array[i * z + k]; a.array[i * z + k] = a.array[(i + 2) * z + k]; a.array[(i + 2) * z + k] = t; } } g.computeVertexNormals(); }
    const b = brushed(), m = new T.MeshStandardMaterial({ color: '#dcdde0', metalness: 1, roughness: 0.36, roughnessMap: b, bumpMap: b, bumpScale: 0.15, envMapIntensity: 1.9 }), rail = new T.Mesh(g, m); rail.castShadow = rail.receiveShadow = true; S.add(rail); }
  // light: one large soft window up left, a weak wide one to ground everything
  const panes = [[0, 0], [-1, 0.5], [0.9, 0.7], [-0.5, -0.9], [0.8, -0.7]].map(([a, b]) => { const l = new T.DirectionalLight('#fff1e0', 0.6); l.position.set(-4.4 + a * 1.25, 3.9 + b * 1.05, 6.4 + a * 0.4); l.target.position.set(0, -1, 0); return l; });   // five panes of one window: shadows are crisp where paper touches the wall and melt as it lifts away
  const wide = new T.DirectionalLight('#dfe8ff', 0.75); wide.position.set(1.5, 7, 5); wide.target.position.set(0, -1.2, 0);
  for (const [l, r, z] of [...panes.map((l) => [l, 6, 1024]), [wide, 9, 512]]) { l.castShadow = true; l.shadow.mapSize.set(z, z); l.shadow.radius = r; const c = l.shadow.camera; c.left = -3.4; c.right = 3.4; c.top = 2.6; c.bottom = -2.6; c.near = 1; c.far = 18; l.shadow.bias = -0.0006; l.shadow.normalBias = 0.02; S.add(l, l.target); }
  S.add(new T.HemisphereLight('#f3f7ff', '#c9cfdc', 1.0));

  const grain = new T.CanvasTexture(paperGrain()); grain.wrapS = grain.wrapT = T.RepeatWrapping; grain.repeat.set(1.5, 3);
  const slips = []; let next = 0, number = 0;
  function make(o) {
    const s = new Slip(lengthOf(o), o.no * 7.31), geo = new T.PlaneGeometry(1, 1, NX - 1, NY - 1); geo.attributes.position.usage = T.DynamicDrawUsage;
    const map = new T.CanvasTexture(print(o)); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 16;
    const mat = new T.MeshStandardMaterial({ map, side: T.DoubleSide, roughness: 0.72, bumpMap: grain, bumpScale: 0.12, alphaTest: 0.5, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.03, envMapIntensity: 0.7 }); mat.shadowSide = T.DoubleSide;
    mat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n if(!gl_FrontFacing){ float k=dot(diffuseColor.rgb,vec3(.333)); diffuseColor.rgb=mix(vec3(.93,.925,.91),diffuseColor.rgb,.12); }'); };  // the print barely shows through from behind
    s.mesh = new T.Mesh(geo, mat); s.mesh.frustumCulled = false; s.mesh.castShadow = s.mesh.receiveShadow = true; s.mesh.userData.s = s; s.o = o; S.add(s.mesh); return s;
  }
  const drop = (s) => { S.remove(s.mesh); s.mesh.geometry.dispose(); s.mesh.material.map.dispose(); s.mesh.material.dispose(); const i = slips.indexOf(s); if (i >= 0) slips.splice(i, 1); };
  const slotX = (i) => (i - (COUNT - 1) / 2) * PITCH + 0.24;
  const order = () => slips.filter((s) => s.pinned).sort((a, b) => a.slot - b.slot);
  const settle = () => order().forEach((s, i) => { s.slot = i; });
  function add(o, i, x) { const s = make(o); s.slot = i; s.place(x); slips.push(s); return s; }
  ORDERS.slice(0, COUNT).forEach((o, i) => add(o, i, slotX(i))); next = COUNT; number = 1461;
  let toFront = opts.settled ? 0.01 : 1.5;               // the one thing Axel does: the late order goes first
  const promote = () => { const s = order().find((s) => s.o.late); if (!s || s.slot === 1 || s === held) return; s.slot = 0.5; settle(); s.hero = 1; };
  function refill() { if (order().length >= COUNT) return; const b = ORDERS[next++ % ORDERS.length], o = { ...b }; if (next > ORDERS.length) o.no = number++; const s = add(o, 99, slotX(COUNT) + 0.6); settle(); if (o.late) toFront = 1.4; return s; }

  // pointer
  const ray = new T.Raycaster(), m2 = new T.Vector2(), hit = new T.Vector3(), plane = new T.Plane(new T.Vector3(0, 0, 1), 0);
  const ptr = { x: 99, y: 99, vx: 0, vy: 0, t: 0, on: false }; let held = null, moved = 0, down = null, zoom = 1;
  const at = (e, z = 0) => { const r = canvas.getBoundingClientRect(); m2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(m2, cam); plane.constant = -z; ray.ray.intersectPlane(plane, hit); return hit; };
  const over = (e) => { at(e); for (const s of slips) s.mesh.geometry.computeBoundingSphere(); const h = ray.intersectObjects(slips.map((s) => s.mesh), false)[0]; return h && h.object.userData.s ? h : null; };
  function move(e) {
    const p = at(e, held ? held.grab.z : 0), now = performance.now(), dt = Math.max(8, now - ptr.t) / 1000;
    if (ptr.on) { ptr.vx = ptr.vx * 0.5 + clamp((p.x - ptr.x) / dt, -14, 14) * 0.5; ptr.vy = ptr.vy * 0.5 + clamp((p.y - ptr.y) / dt, -14, 14) * 0.5; }
    ptr.x = p.x; ptr.y = p.y; ptr.t = now; ptr.on = true;
    if (down) { moved = Math.max(moved, Math.hypot(e.clientX - down.x, e.clientY - down.y)); if (held) { held.grab.x = p.x; held.grab.y = p.y; } }
    else if (e.pointerType === 'mouse') stage.style.cursor = over(e) ? 'grab' : '';
    wake();
  }
  function press(e) {
    if (e.button) return; const h = over(e); down = { x: e.clientX, y: e.clientY }; moved = 0; if (!h) return;
    held = h.object.userData.s; const p = h.point; held.take(p.x, p.y, p.z + 0.32); held.from = held.x - p.x; held.pull = p.y; sound.arm(); sound.paper(0.35);
    try { stage.setPointerCapture(e.pointerId); } catch {} stage.style.cursor = 'grabbing'; wake();
  }
  function let_go() {
    down = null; if (!held) return; const s = held; held = null; s.grab = null; stage.style.cursor = '';
    if (s.pinned) { settle(); } else { sound.paper(0.5); s.falling = 1; }
  }
  const leave = () => { ptr.on = false; ptr.x = 99; };
  stage.addEventListener('pointermove', move); stage.addEventListener('pointerdown', press); stage.addEventListener('pointerup', let_go); stage.addEventListener('pointercancel', let_go); stage.addEventListener('pointerleave', () => { leave(); }); stage.addEventListener('dragstart', (e) => e.preventDefault());
  stage.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } moved = 0; }, true);

  const wv = [0, 0, 0];
  const wind = (x, y, t, seed) => {
    const b = opts.still ? 0 : 0.34 * Math.sin(t * 0.9 + x * 0.8 + seed) + 0.22 * Math.sin(t * 2.1 - x * 1.7); wv[0] = b * 0.2; wv[1] = 0; wv[2] = b;
    if (ptr.on && !held) { const d2 = (x - ptr.x) ** 2 + (y - ptr.y) ** 2, f = Math.exp(-d2 / 0.22), sp = Math.hypot(ptr.vx, ptr.vy); wv[0] += ptr.vx * f * 0.55; wv[1] += ptr.vy * f * 0.25; wv[2] -= f * Math.min(7, sp * 0.8); }
    return wv;
  };
  let refillAt = 0;
  function sim(h, t) {
    const live = order();
    if (held && held.pinned) {
      const g = held.grab, want = g.x + held.from, d = want - held.x; held.vx = clamp(d * 16, -16, 16); held.x += held.vx * h;
      const i = clamp(Math.round((held.x - 0.24) / PITCH + (COUNT - 1) / 2), 0, live.length - 1);
      if (i !== held.slot) { const was = held.slot; for (const s of live) if (s !== held) { if (was < s.slot && s.slot <= i) s.slot--; else if (i <= s.slot && s.slot < was) s.slot++; } held.slot = i; sound.tick(); }
      // the grip gives when the pull is longer than the paper
      if (held.pull - g.y > 0.62) { held.pinned = false; held.lift = 0; held.free = 0; sound.snap(); settle(); refillAt = t + 0.9; }
    }
    for (const s of slips) {
      if (s.pinned && s !== held) { const d = slotX(s.slot) - s.x; s.vx += (d * 46 - s.vx * 11.5) * h; s.x += s.vx * h; }
      const front = s === held || Math.abs(s.vx) > 1.6 && s.hero ? 1 : 0; s.lift += (front - s.lift) * Math.min(1, h * 9);
      if (s.hero && Math.abs(s.vx) < 0.1 && Math.abs(slotX(s.slot) - s.x) < 0.02) s.hero = 0;
      s.step(h, t, wind);
      if (s.lift > 0.02 && s !== held) for (let k = 2 + NX * 6; k < s.n * 3; k += 3) { const w = Math.min(1, (k / 3 / NX | 0) / 8) * 0.26 * s.lift; if (s.p[k] < w) s.p[k] += (w - s.p[k]) * 0.12; }
    }
    // bodies in the way get brushed aside, not passed through
    for (const a of slips) if (a.lift > 0.3 || !a.pinned) for (const b of slips) if (a !== b && b.pinned && b.lift < 0.3 && Math.abs(a.x - b.x) < W * 1.6) for (let k = NX * 9 + 2; k < b.n * 3; k += 3) { const z = 0.02 + a.lift * 0.05; if (b.p[k] > z) b.p[k] += (z - b.p[k]) * 0.05; }
    for (const s of [...slips]) if (s.falling && s.low() < -3.6) drop(s);
    if (refillAt && t > refillAt) { refillAt = 0; refill(); if (order().length < COUNT) refillAt = t + 0.5; }
    ptr.vx *= Math.exp(-h * 9); ptr.vy *= Math.exp(-h * 9);
  }
  function draw() {
    for (const s of slips) { s.mesh.geometry.attributes.position.array.set(s.p); s.mesh.geometry.attributes.position.needsUpdate = true; s.mesh.geometry.computeVertexNormals(); }
    R.render(S, cam);
  }
  function size() {
    const r = stage.getBoundingClientRect(), w = stage.clientWidth || r.width, h = stage.clientHeight || r.height; if (!w || !h) return; R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setSize(w, h, false); cam.aspect = w / h;
    const tall = Math.max(2.16, 2.9 / cam.aspect), dist = tall / 2 / Math.tan(cam.fov * Math.PI / 360); cam.position.set(0.55, 0.36 - tall / 2 - 0.12, dist); cam.lookAt(0, 0.36 - tall / 2, 0); cam.updateProjectionMatrix(); draw();
  }
  let raf = 0, last = 0, acc = 0, time = 0, seen = false; const H = 1 / 240;
  function advance(dt) { acc += dt; while (acc >= H) { time += H; sim(H, time); acc -= H; if (toFront && (toFront -= H) <= 0) { toFront = 0; promote(); } } }
  function frame(now) { raf = 0; if (!seen) return; const dt = Math.min(0.034, (now - last) / 1000 || 0.016); last = now; advance(dt); draw(); raf = requestAnimationFrame(frame); }
  function wake() { if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  for (let i = 0; i < 260; i++) for (const s of slips) s.step(H, i * H, wind);
  stage.prepend(canvas); new ResizeObserver(size).observe(stage); size();
  if (!opts.manual) { new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting && !document.hidden; wake(); }, { threshold: 0.15 }).observe(stage); document.addEventListener('visibilitychange', () => { const r = stage.getBoundingClientRect(); seen = !document.hidden && r.bottom > 0 && r.top < innerHeight; wake(); }); }
  requestAnimationFrame(() => stage.classList.add('is-live'));
  return { advance, draw, slips, order, slotX, canvas, get time() { return time; } };
}
