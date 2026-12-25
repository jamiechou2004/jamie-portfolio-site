/* The three places in the comic: the couch, the seaside crossing (inside the TV), and the bread table.
   Each returns {items, cam, sun, ...} plus handles for the things that move. */
import { M, box, ball, lathe, cyl, tube, quad, plane, merge, move, TAU } from './geo.js';

const { t: T, s: S, rx: RX, ry: RY, rz: RZ, all } = M;
const C = { ink: [.09, .09, .10], hair: [.36, .20, .15], coral: [.96, .42, .30], white: [1, 1, 1], paper: [.99, .97, .93], cream: [1, .92, .78], orange: [.94, .52, .27], red: [.90, .26, .20], yellow: [.99, .80, .20], blue: [.24, .58, .82], teal: [.30, .66, .66], green: [.45, .72, .42], leaf: [.30, .60, .36], wood: [.86, .64, .42], wood2: [.70, .47, .30], grey: [.74, .76, .80], road: [.80, .80, .83], sand: [.96, .88, .72], peach: [1, .84, .70], crust: [.86, .52, .24], steel: [.88, .91, .95] };

/* ---- the guide's meshes, exported from the Blender character ---- */
export async function loadGuide(ink, base) {
  const [idx, buf] = await Promise.all([fetch(base + 'guide.json').then(r => r.json()), fetch(base + 'guide.bin').then(r => r.arrayBuffer())]), out = {};
  for (const pose in idx) {
    out[pose] = {};
    for (const mat in idx[pose]) {
      const [n, c, a, b, d] = idx[pose][mat];
      out[pose][mat] = ink.mesh({ p: Array.from(new Int16Array(buf, a, n * 3), v => v / 8000), n: Array.from(new Int8Array(buf, b, n * 3), v => v / 127), i: new Uint16Array(buf, d, c) });
    }
  }
  return out;
}
/* ---- faces: red = ink, green = coral (cheeks, tongue), blue = white ---- */
export const FACES = ['calm', 'huh', 'shock', 'love', 'pout', 'happy', 'talk'];
export function face(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), cx = 256, ey = 278, ex = 98, INK = '#f00', CORAL = '#0f0', WHITE = '#00f';
  x.fillStyle = '#000'; x.fillRect(0, 0, 512, 512); x.lineCap = x.lineJoin = 'round';
  const oval = (px, py, rx, ry, col, rot = 0) => { x.fillStyle = col; x.beginPath(); x.ellipse(px, py, rx, ry, rot, 0, TAU); x.fill(); };
  const line = (w, ...p) => { x.strokeStyle = INK; x.lineWidth = w; x.beginPath(); x.moveTo(p[0], p[1]); for (let k = 2; k < p.length; k += 4) x.quadraticCurveTo(p[k], p[k + 1], p[k + 2], p[k + 3]); x.stroke(); };
  const eye = (s, h = 58) => { oval(cx + s * ex, ey, 39, h, INK); oval(cx + s * ex - 11, ey - h * .38, 14, 17, WHITE); };
  const brow = (s, lift, tilt) => line(17, cx + s * (ex + 34), 190 - lift + tilt, cx + s * ex, 172 - lift, cx + s * (ex - 28), 190 - lift - tilt);
  const cheeks = () => { for (const s of [-1, 1]) oval(cx + s * 178, 356, 34, 21, CORAL); };
  // an open mouth with a tongue; (w, h) is its size, (px, py) the middle of its top edge
  const open = (px, py, w, h) => { const shape = () => { x.beginPath(); x.moveTo(px - w, py); x.quadraticCurveTo(px, py + 10, px + w, py); x.bezierCurveTo(px + w, py + h * 1.3, px - w, py + h * 1.3, px - w, py); x.closePath(); }; x.save(); shape(); x.fillStyle = INK; x.fill(); x.clip(); oval(px, py + h * 1.02, w * .72, h * .42, CORAL); x.restore(); shape(); x.strokeStyle = INK; x.lineWidth = 9; x.stroke(); };
  cheeks();
  if (kind === 'calm') { eye(-1); eye(1); brow(-1, 0, 4); brow(1, 0, 4); line(13, cx - 30, 366, cx, 392, cx + 34, 360); }
  if (kind === 'talk') { eye(-1); eye(1); brow(-1, 16, 0); brow(1, 16, 0); open(cx, 358, 46, 62); }
  if (kind === 'huh') { eye(-1, 46); eye(1, 58); brow(-1, -14, -12); brow(1, 26, 6); line(13, cx - 34, 382, cx - 14, 362, cx, 376, cx + 14, 392, cx + 34, 370); }
  if (kind === 'shock') { for (const s of [-1, 1]) { oval(cx + s * ex, ey, 56, 70, INK); oval(cx + s * ex, ey, 44, 58, WHITE); oval(cx + s * ex, ey, 13, 15, INK); brow(s, 40, 2); } oval(cx, 408, 34, 46, INK); oval(cx, 432, 21, 16, CORAL); }
  if (kind === 'love' || kind === 'happy') { for (const s of [-1, 1]) { line(21, cx + s * ex - 44, ey + 20, cx + s * ex, ey - 60, cx + s * ex + 44, ey + 20); brow(s, 16, 2); } open(cx, 346, kind === 'love' ? 66 : 56, kind === 'love' ? 92 : 76); }
  if (kind === 'pout') { for (const s of [-1, 1]) { eye(s, 44); brow(s, -22, -18); } line(14, cx - 34, 388, cx, 352, cx + 34, 388); }
  return x.getImageData(0, 0, 512, 512);
}

let ids = 0; const nextId = () => { ids = (ids + 1) % 58; return .02 + ids * .0166; };
function kit(ink) {
  const items = [], cache = new Map();
  const put = (g, m, c, t, o = {}) => { let mesh = g.vao ? g : cache.get(g); if (!mesh) cache.set(g, mesh = ink.mesh(g)); const it = { g: mesh, m, m0: m, c, t, id: o.id ?? nextId(), ...o }; items.push(it); return it; };
  return { items, put };
}
/* The friend: a small body from Blender under a very big head, with a swoop of hair and a star clip. */
const BIG = 1.36;   // head size next to the body
function actor(ink, put, guide, faces) {
  const skull = (k = 1, p = 2.36) => ball(1.11 * k, .92 * k, .96 * k, p, 44, d => [d[0] * (1 - .085 * d[1]), d[1], d[2] * (1 - .06 * d[1])]);
  const head = put(ink.mesh(skull()), M.id(), C.peach, 1, { pat: 1, tex: faces.calm }), extra = [], on = (g, c, m, o) => extra.push([put(g, M.id(), c, 1, o), m]);
  // hair: a cap that sits up and back so its rim becomes the hairline, a fringe swept to one side, one lock that never lies flat
  const lock = (pts, w, flat = .6) => tube(pts, u => w * Math.pow(Math.sin(Math.PI * Math.min(.9995, .16 + u * .84)), .75), 14, flat);
  on(merge(move(skull(1.04, 2.2), T(0, .17, -.21)), move(ball(.25, .22, .22, 2, 18), T(-1.08, .02, -.30)), move(ball(.25, .22, .22, 2, 18), T(1.08, .02, -.30))), C.hair, M.id(), { id: .63, pat: 12 });
  on(merge(lock([[.62, .84, .42], [.20, .82, .74], [-.30, .66, .90], [-.78, .36, .82]], .23), lock([[.50, .86, .44], [.62, .72, .70], [.86, .46, .70]], .19)), C.hair, M.id(), { id: .63, pat: 12 });
  on(merge(lock([[-.05, .86, -.1], [.02, 1.22, -.08], [.24, 1.46, -.02], [.62, 1.50, .04]], .17, 1), lock([[-.12, .86, -.1], [-.22, 1.12, -.08], [-.46, 1.24, -.04]], .11, 1)), C.hair, M.id(), { id: .63, pat: 12 });
  const star = []; for (let k = 0; k < 5; k++) star.push(move(ball(.085, .20, .075, 2, 12), all(RZ(k * TAU / 5), T(0, .15, 0)))); on(merge(...star), C.yellow, all(T(.80, .60, .70), RY(.72), RX(-.42), RZ(.2)), { id: .61, pat: 12 });
  const idB = nextId(), idA = nextId(), body = {}, look = { ink: C.coral, acc: C.white, pipe: C.coral };
  for (const pose of ['idle', 'up', 'ear', 'shy', 'land', 'give']) body[pose] = Object.entries(guide[pose]).map(([k, g]) => put(g, M.id(), look[k], 1, { id: k === 'ink' ? idB : idA, off: pose !== 'idle' }));
  const a = { pose: 'idle', face: 'calm', x: 0, y: 0, z: 0, s: 1, yaw: 0, sq: 1, tilt: 0, nod: 0,
    place() {
      const m = all(T(a.x, a.y - (a.pose === 'land' ? .24 * a.s : 0), a.z), RY(a.yaw), S(a.s / Math.sqrt(a.sq), a.s * a.sq, a.s / Math.sqrt(a.sq)));
      for (const p in body) for (const it of body[p]) { it.off = p !== a.pose; it.m = m; }
      head.m = all(m, T(0, 1.0, 0), RZ(a.tilt), RX(a.nod), T(0, .80 * BIG - .02, 0), S(BIG)); for (const [it, m] of extra) it.m = M.mul(head.m, m); head.tex = faces[a.face];
    } };
  a.place(); return a;
}

/* ================= 1. the couch, seen from the couch ================= */
export function room(ink, guide) {
  const { items, put } = kit(ink), b = (w, h, d, r) => box(w, h, d, r);
  put(plane(24, 16), T(0, 0, -5), C.wood, .97, { pat: 2 });
  put(quad(24, 9), T(0, 4.5, -8.4), C.cream, 1);
  put(b(24, .34, .12), T(0, .17, -8.33), C.white, 1);
  put(cyl(3.5, .05, 48), T(-.2, .03, -4.6), C.orange, .62); put(cyl(3.1, .06, 48), T(-.2, .035, -4.6), C.paper, 1);
  // TV and its low cabinet
  put(b(6.6, .9, 1.1, .08), T(0, .62, -7.3), C.wood2, .60); for (const x of [-2.9, 2.9]) put(b(.12, .3, .8), T(x, .12, -7.3), C.ink, .04);
  for (const x of [-1.1, 1.1]) put(b(.02, .8, .02), T(x, .62, -6.74), C.ink, .04); for (const x of [-1.3, .9]) put(ball(.05), T(x, .66, -6.72), C.white, 1);
  const tw = 5.2, th = 3.0, ty = 2.78, tz = -7.1;
  put(b(tw + .16, th + .18, .16, .05), T(0, ty, tz), C.ink, .04, { gloss: 1 }); put(b(1.5, .06, .6), T(0, 1.1, tz), C.ink, .04); put(b(.5, .24, .14), T(0, 1.2, tz), C.ink, .04);
  const screen = put(quad(tw, th), T(0, ty + .015, tz + .1), C.white, 1, { pat: 6, size: [tw, th], flat: true });
  // window with the evening outside, curtain, plant, lamp, shelf
  put(quad(2.6, 3.4), T(-5.6, 3.9, -8.36), [.62, .84, .95], .72, { flat: true }); for (const [x, y, w, h] of [[-5.6, 5.65, 2.9, .14], [-5.6, 2.16, 3.1, .2], [-6.95, 3.9, .14, 3.4], [-4.25, 3.9, .14, 3.4], [-5.6, 3.9, .08, 3.4], [-5.6, 4.0, 2.6, .08]]) put(b(w, h, .16), T(x, y, -8.32), C.white, 1);
  put(ball(.62), T(-5.1, 4.9, -8.6), C.paper, 1, { flat: true });
  for (let k = 0; k < 5; k++) put(tube([[-4.0 + k * .21, 9, -8.05], [-4.0 + k * .22, 5, -8.05], [-4.04 + k * .25, 1.0, -8.02]], u => .13 + .03 * u, 10), M.id(), C.orange, 1, { id: .5 + (k % 2) * .02 });
  put(lathe([[0, 0], [.42, 0], [.55, .9], [.5, .95], [0, .9]]), T(-4.5, 0, -6.6), C.paper, 1);
  for (let k = 0; k < 9; k++) { const a = k * 2.4, l = 1 + (k % 3) * .35; const g = ball(.21, .62 * l, .05, 2, 14); put(g, all(T(-4.5, .95, -6.6), RY(a), RX(.45 + (k % 4) * .16), T(0, .72 * l, 0)), C.leaf, .5, { pat: 0 }); }
  put(lathe([[0, 0], [.5, 0], [.5, .06], [.05, .1], [.05, 3.6]]), T(4.7, 0, -7), C.ink, .04); put(lathe([[.72, 0], [.45, .95]], 32), T(4.7, 3.4, -7), C.cream, 1); 
  put(b(2.4, .1, .6), T(6.6, 3.5, -8.1), C.wood2, .5); let bx = 5.6; for (const [w, h, c, t] of [[.2, .9, C.red, .4], [.26, .75, C.blue, .05], [.16, .95, C.paper, 1], [.3, .8, C.yellow, .75], [.2, .7, C.ink, .05]]) { put(b(w, h, .5), T(bx += w / 2, 3.55 + h / 2, -8.1), c, t); bx += w / 2 + .02; } put(ball(.28, .3, .28), T(7.4, 3.85, -8.05), C.orange, .6);
  // coffee table under the feet: popcorn, mug
  put(b(4.4, .16, 1.7, .06), T(.1, .86, -3.55), C.wood2, .97, { pat: 2 }); for (const x of [-1.9, 2.1]) for (const z of [-4.2, -2.9]) put(b(.12, .8, .12), T(x, .4, z), C.wood2, .5);
  put(lathe([[0, 0], [.3, 0], [.52, .42], [.48, .42]], 26), T(1.98, .94, -3.9), C.red, .4); { let g = []; for (let k = 0; k < 26; k++) { const a = k * 2.4, r = .1 * Math.sqrt(k); g.push(move(ball(.12, .11, .12, 2, 9), T(Math.cos(a) * r * .82, .5 - r * r * .9 + (k % 3) * .04, Math.sin(a) * r * .82))); } put(merge(...g), T(1.98, .94, -3.9), C.cream, 1); }
  put(lathe([[0, 0], [.2, 0], [.22, .4], [.17, .4], [.17, .06], [0, .06]], 20), T(-1.8, .94, -3.9), C.blue, 1); put(tube([[-.2, .32, 0], [-.36, .3, 0], [-.36, .12, 0], [-.2, .1, 0]], .035, 8), T(-1.8, .94, -3.9), C.blue, 1);
  // me: two legs up on the table, a remote in one hand and a slice in the other
  const part = (pose, m, id) => Object.entries(guide[pose]).map(([k, g]) => put(g, m, k === 'pipe' ? C.white : C.ink, k === 'pipe' ? 1 : .04, { gloss: 1.3, id: id + (k === 'acc' ? .004 : k === 'pipe' ? .008 : 0) }));
  const legs = [-1, 1].map(s => part('leg', all(T(s * .42, 1.24, -3.05), RY(-s * .10), RZ(-s * .2), S(.62)), s < 0 ? .91 : .93));
  const arm = (pose, s, x, y, z, rx, rz, ry) => ({ parts: part(pose, M.id(), s < 0 ? .95 : .97), base: [x, y, z, rx, rz, ry] });
  const L = arm('fist', -1, -.62, 1.98, -1.72, -1.05, -.30, 0), Rr = arm('fist', 1, .66, 1.94, -1.72, -1.05, .30, 0);
  const slice = [put(move(b(.62, .62, .12, .05), M.id()), M.id(), C.crust, .5), put(b(.52, .52, .14, .04), M.id(), C.cream, 1)], remote = [put(b(.15, .54, .08, .03), M.id(), C.paper, 1)]; for (let k = 0; k < 4; k++) remote.push(put(b(.05, .03, .1), M.id(), k ? C.ink : C.red, k ? .04 : .3));
  const poseArm = (A, dy, dx) => { const [x, y, z, rx, rz] = A.base, m = all(T(x + dx, y + dy, z), RZ(rz), RX(rx), S(.40)); A.parts.forEach(p => { p.m = m; }); return m; };
  const s = { items, sun: [-.55, 1, .75], focus: [0, 1.5, -5], reach: 8, cell: 5, screen, tv: { w: tw, h: th, y: ty + .015, z: tz + .1 },
    cam: { eye: [0, 2.62, 0], at: [0, 2.2, -7], fov: .9 },
    step(t, click = 0) {
      const mL = poseArm(L, Math.sin(t * 1.6) * .012, 0), mR = poseArm(Rr, Math.sin(t * 1.6 + .6) * .012 - click * .03, 0);
      slice[0].m = all(mL, T(.05, .52, -.05), RY(.15), S(1.5)); slice[1].m = slice[0].m;
      remote[0].m = all(mR, T(-.05, .50, .02), S(1.7)); remote.slice(1).forEach((r, k) => { r.m = all(remote[0].m, T(k ? (k - 2) * .04 : 0, k ? .06 : .18, k ? .0 : .0)); });
      legs.forEach((p, k) => p.forEach(o => { o.m = M.mul(T(0, 0, 0), all(T(0, Math.max(0, Math.sin(t * 5 + k)) * .0, 0), o.m0)); }));
    } };
  s.step(0); return s;
}

/* ================= 2. the crossing by the sea ================= */
export function crossing(ink, guide, faces) {
  const { items, put } = kit(ink), b = (w, h, d, r) => box(w, h, d, r);
  put(ball(300, 300, 300, 2, 24), M.id(), C.blue, 1, { pat: 4, flat: true, id: 0 });
  put(plane(600, 300), T(0, -2.2, -168), C.blue, .8, { pat: 3, flat: true, id: .995 });
  // cumulus: piles of white balls, the ink pass draws the billows
  const cloud = (x, y, z, s, seed, n = 13, tall = 1) => { const g = []; for (let k = 0; k < n; k++) { const a = Math.sin(seed + k * 12.9) * .5 + .5, c = Math.sin(seed * 3 + k * 7.7) * .5 + .5, lev = k / n; const r = (.98 - lev * .34) * (.62 + .55 * c); g.push(move(ball(r, r * .9, r * .8, 2, 18), T((a - .5) * 6.4 * Math.sqrt(1.06 - lev), Math.pow(lev, .8) * 3.3 * tall + r * .2, (c - .5) * 1.6 + lev * .8))); } g.push(move(ball(3.4, 1.7 * tall, .5, 2.4, 20), T(0, 1.1 * tall, .2))); put(merge(...g), all(T(x, y, z), S(s)), C.white, 1, { pat: 12 }); };
  cloud(-46, -4, -150, 11.5, 1.3, 52, 1.35); cloud(-6, -4, -172, 6, 4.1, 26, .55); cloud(66, -4, -160, 9.5, 2.2, 40, .95); cloud(116, -4, -165, 10, 5.2, 30, .8);
  put(ball(26, 9, 8, 2.2, 28), T(24, -3, -140), C.leaf, .62); put(ball(12, 5, 6, 2, 20), T(44, -3, -136), C.leaf, .62);
  put(lathe([[0, 0], [.9, 0], [.6, 4.6], [.95, 4.7], [.95, 5], [.5, 5.1], [.5, 6.1], [0, 6.9]], 14), T(30, 5.2, -138), C.white, 1);
  // ground, road down to the sea, white lines
  put(plane(120, 40), T(0, -.02, -1), C.sand, .95); put(plane(4.6, 40), T(0, 0, -1), C.road, .97, { pat: 5 });
  for (const x of [-2.1, 2.1]) put(plane(.13, 40), T(x, .012, -1), C.white, 1); put(plane(120, 3.2), T(0, .006, -18.4), C.road, .97, { pat: 5 });
  for (const z of [-5.0]) put(plane(4, .3), T(0, .014, z), C.white, 1);
  // guard rail and sea wall
  put(b(120, .3, .08, .02), T(0, .78, -20.4), C.white, 1); put(b(120, .1, .06), T(0, .42, -20.4), C.white, 1); for (let x = -36; x <= 36; x += 3) put(cyl(.07, 1, 8), T(x + 1.5, .5, -20.36), C.white, 1, { id: .33 });
  // rails: two tracks of steel on a ballast bed
  put(b(120, .1, 3.4), T(0, .0, -8.4), C.grey, .72, { pat: 5 }); put(b(4.6, .14, 3.5), T(0, .0, -8.4), C.wood2, .9, { pat: 2 });
  for (const z of [-7.7, -9.1]) put(b(120, .14, .11), T(0, .1, z), C.steel, 1); for (let x = -30; x <= 30; x += .9) if (Math.abs(x) > 2.4) put(b(.3, .08, 2.6), T(x, .06, -8.4), C.wood2, .5, { id: .41 });
  // the crossing signs, near left and far right, with lights and arms
  const arms = [], lamps = [];
  const sign = (x, z, dir, s = 1) => {
    const at = m => all(T(x, 0, z), S(s), m); put(cyl(.075, 4.3, 12), at(T(0, 2.15, 0)), C.ink, .04); put(b(.5, .9, .4, .04), at(T(0, .45, 0)), C.yellow, 1);
    for (const a of [-.72, .72]) put(b(1.9, .27, .05), at(all(T(0, 3.95, .1), RZ(a))), C.yellow, 1, { pat: 7, id: .55 + a * .01 });
    put(b(1.25, .44, .12, .04), at(T(0, 2.95, .1)), C.ink, .04); for (const k of [-1, 1]) { put(cyl(.2, .1, 20), at(all(T(k * .36, 2.95, .18), RX(Math.PI / 2))), C.ink, .04); lamps.push(put(cyl(.145, .12, 18), at(all(T(k * .36, 2.95, .2), RX(Math.PI / 2))), C.red, .25, { flat: true, k })); }
    put(ball(.14, .16, .14), at(T(0, 4.42, 0)), C.ink, .04);
    arms.push({ dir, at, it: put(b(4.5, .14, .07), M.id(), C.yellow, 1, { pat: 7 }), x: dir * 2.3 });
  };
  sign(-3.05, -6.2, 1, .92); sign(2.75, -11.0, -1, .92);
  // poles and wires: nothing says "Japanese seaside town" faster
  const wire = (x0, y0, z0, x1, y1, z1, sag) => { const p = []; for (let k = 0; k <= 12; k++) { const u = k / 12; p.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * sag, z0 + (z1 - z0) * u]); } put(tube(p, .022, 5), M.id(), C.ink, .04, { id: .02, noShadow: true }); };
  const poles = [[-5.4, 3], [-5.8, -13.4], [-22, -14.2], [15, -14.2], [34, -14.6]]; for (const [x, z] of poles) { put(cyl(.13, 9, 12), T(x, 4.5, z), C.grey, .82); put(b(2, .12, .12), T(x, 8.2, z), C.grey, .5); put(b(1.5, .12, .12), T(x, 7.5, z), C.grey, .5); put(cyl(.26, .8, 12), T(x + .32, 6.6, z), C.grey, .7); }
  for (const dx of [-.85, .85]) { wire(-5.4 + dx, 8.3, 3, -5.8 + dx, 8.3, -13.4, .7); wire(-5.8 + dx, 8.3, -13.4, 15 + dx, 8.3, -14.2, 1.2); wire(-22 + dx, 8.3, -14.2, -5.8 + dx, 8.3, -13.4, .9); wire(15 + dx, 8.3, -14.2, 34 + dx, 8.3, -14.6, 1); }
  wire(-5.8, 7.5, -13.4, 15, 7.5, -14.2, 1.3);
  // vending machine, round mirror, bushes
  { const x = 4.5, z = -5.2, m = a => all(T(x, 0, z), RY(-.42), a); put(b(1.5, 2.8, 1, .06), m(T(0, 1.4, 0)), C.red, .34); put(b(1.24, 1.25, .06), m(T(0, 1.95, .5)), C.white, 1); for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) put(cyl(.075, .27, 9), m(T(-.46 + k * .23, 1.56 + r * .4, .54)), [C.blue, C.orange, C.green, C.white, C.yellow][(k + r) % 5], [.1, .6, .4, 1, .8][(k * 2 + r) % 5], { id: .3 + ((k + r) % 2) * .05 }); put(b(.9, .3, .05), m(T(0, .5, .5)), C.ink, .04); put(b(.26, .4, .06), m(T(.42, 1.05, .5)), C.white, 1); }
  put(cyl(.06, 3.4, 10), T(5.6, 1.7, -12.2), C.orange, .5); put(cyl(.62, .08, 28), all(T(5.6, 3.5, -12.1), RY(-.4), RX(Math.PI / 2 - .12)), C.orange, .5); put(cyl(.5, .1, 28), all(T(5.6, 3.5, -12.08), RY(-.4), RX(Math.PI / 2 - .12)), C.steel, 1);
  for (const [x, z, s] of [[-7.6, -4.4, 1.1], [-9.4, -5.6, 1.5], [-6.3, -12.8, .8], [7.4, -6.4, 1.2], [9.2, -5.4, 1.6], [8.6, -12.6, 1.1], [-10.6, -12.4, 1.3]]) { const g = []; for (let k = 0; k < 7; k++) g.push(move(ball(.62, .56, .6, 2, 12), T(Math.cos(k * 2.4) * .7, .35 + (k % 3) * .32, Math.sin(k * 2.4) * .45))); put(merge(...g), all(T(x, 0, z), S(s)), C.leaf, .58, { pat: 12 }); }
  // a street lamp cat? no: just two gulls
  const gulls = [0, 1, 2].map(() => put(merge(tube([[-1, .22, 0], [-.5, .34, 0], [0, 0, 0], [.5, .34, 0], [1, .22, 0]], u => .02 + .07 * Math.sin(u * Math.PI), 6)), M.id(), C.white, .04, { flat: true }));
  // the train: open windows, so the far side flickers through
  const car = [], cw = 13.4; const tr = (g, m, c, t, o) => car.push({ it: null, g, m, c, t, o });
  tr(b(cw, 1.5, 2.3, .1), T(0, 1.35, 0), C.green, .40); tr(b(cw, .22, 2.34), T(0, 1.62, 0), C.cream, 1); tr(b(cw, .75, 2.3, .14), T(0, 3.62, 0), C.cream, 1); tr(b(cw - .6, .3, 1.7, .1), T(0, 4.05, 0), C.grey, .7); tr(b(cw - 1, .5, 1.9), T(0, .45, 0), C.ink, .04);
  const pil = []; for (let k = 0; k <= 8; k++) pil.push(move(b(k % 4 ? .28 : .9, 1.3, 2.26), T(-cw / 2 + .45 + k * (cw - .9) / 8, 2.7, 0))); tr(merge(...pil), M.id(), C.green, .40);
  const wh = []; for (const x of [-4.9, -3.9, 3.9, 4.9]) for (const z of [-.7, .7]) wh.push(move(cyl(.36, .16, 18), all(T(x, .4, z), RX(Math.PI / 2)))); tr(merge(...wh), M.id(), C.ink, .04);
  for (const o of car) o.g = ink.mesh(o.g);
  const cars = [0, 1, 2].map(() => car.map((o, k) => Object.assign(put(o.g, o.m, o.c, o.t, { id: .70 + k * .008 }), { local: o.m })));
  const friend = actor(ink, put, guide, faces); Object.assign(friend, { x: .1, z: -12, s: 1.25 }); friend.place();
  // my hands, cupped round my mouth
  const hands = [-1, 1].map(s => Object.entries(guide.open).map(([k, g]) => put(g, M.id(), k === 'pipe' ? C.white : C.ink, k === 'pipe' ? 1 : .04, { gloss: 1.2, id: s < 0 ? .95 : .97, noShadow: true })));
  const s = { items, sun: [-.6, 1, .55], focus: [0, 1, -9], reach: 12, cell: 5, friend, handsUp: 0, bar: 0, train: -1, ring: false, mouth: [.1, 1.95, -11],
    cam: { eye: [0, 2.15, 0], at: [0, 2.05, -10], fov: .78 },
    step(t) {
      s.time = t;
      for (const a of arms) { const up = s.bar * 1.32; a.it.m = a.at(all(T(0, 1.12, .12), RZ(a.dir * up), T(a.x, 0, 0))); }
      lamps.forEach(l => { const on = s.ring && (Math.floor(t * 3.2) % 2 ? 1 : -1) === l.k; l.t = on ? 1 : .3; l.c = on ? [1, .45, .35] : [.45, .12, .12]; });
      cars.forEach((c, k) => { const x = -58 + s.train * 116 + (k - 1) * (cw + .5); for (const o of c) { o.off = s.train < 0 || s.train > 1; o.m = M.mul(T(x, Math.sin(t * 31 + k) * .02, -8.4), o.local); } });
      gulls.forEach((g, k) => { const a = t * .16 + k * 2.1; g.m = all(T(10 + Math.sin(a) * 13 + k * 3, 9.5 + k * 1.4 + Math.sin(t + k) * .4, -46 + Math.cos(a) * 6), RY(Math.sin(a) * .6), S(.95 + .1 * Math.sin(t * 5 + k), 1 + .8 * Math.sin(t * 5 + k), 1)); });
      const u = s.handsUp, sway = Math.sin(t * 9) * .006 * u, e = s.cam.eye;
      hands.forEach((ps, k) => { const sd = k ? 1 : -1, wd = s.handSpread || .86; const m = all(T(e[0] + sd * wd, e[1] - 1.5 + u * 1.02 + sway, e[2] - 1.5), RZ(sd * -.30), RY(sd * -.75), RX(.12), S(.40), RX(.25)); ps.forEach(p => { p.m = m; p.off = u < .02; }); });
      friend.place();
    } };
  s.step(0); return s;
}

/* ================= 3. the bread table ================= */
/* A loaf is a list of soft blobs along a line; the same list builds the mesh and weighs the two halves. */
export const LOAVES = [
  { name: 'batard', line: u => [-1.35 + 2.7 * u, 0, Math.sin(u * 3) * .10 - .05], r: u => .60 * Math.pow(Math.sin(Math.PI * Math.pow(u, .62)), .62) + .02, score: 4 },
  { name: 'croissant', line: u => { const a = -1.35 + 2.7 * u; return [Math.sin(a) * 1.22 * (1 + .12 * u), 0, .42 - Math.cos(a) * .86]; }, r: u => (.50 * Math.pow(Math.sin(Math.PI * Math.min(1, u * .94 + .05)), .8) + .05) * (1 + .14 * (((u * 7.5) % 1) - .5)), score: 0 },
  { name: 'turtle', turtle: true }
];
const HSQ = .72;
export function samples(L) {
  const out = [], put = (x, z, w) => out.push([x, z, w]);
  if (L.turtle) { for (const [x, z, rx, rz, h] of TURTLE) for (let a = -10; a <= 10; a++) for (let c = -10; c <= 10; c++) { const u = a / 10.5, v = c / 10.5, k = 1 - u * u - v * v; if (k > 0) put(x + u * rx, z + v * rz, Math.sqrt(k) * h * rx * rz); } return out; }
  for (let k = 0; k < 160; k++) { const u = (k + .5) / 160, p = L.line(u), q = L.line(u + .004), dx = q[0] - p[0], dz = q[2] - p[2], l = Math.hypot(dx, dz) || 1, r = L.r(u); for (let c = -7; c <= 7; c++) { const v = c / 7.5; put(p[0] - dz / l * v * r, p[2] + dx / l * v * r, Math.sqrt(1 - v * v) * r * r * l); } }
  return out;
}
const TURTLE = [[.22, 0, .86, .74, .56], [-.92, .02, .40, .36, .34], [-.30, .66, .25, .24, .2], [.72, .66, .25, .24, .2], [-.30, -.64, .25, .24, .2], [.72, -.64, .25, .24, .2], [1.12, 0, .2, .13, .14]];
const BLOBS = new Float32Array(TURTLE.flatMap(([x, z, rx, rz, h]) => [x, h * .55, z, rx, h, rz]));
export function bread(ink, guide, faces) {
  const { items, put } = kit(ink), b = (w, h, d, r) => box(w, h, d, r), top = 1.4;
  // kitchen behind: tiles, shelf, oven window, pans
  put(quad(30, 12), T(0, 5, -8), C.cream, 1, { pat: 11 }); put(b(30, .14, .9), T(0, 5.15, -7.6), C.wood2, .5, { noShadow: true });
  let x = -5.8; for (const [r, h, c, t] of [[.36, .8, C.paper, 1], [.3, 1.05, C.orange, .55], [.42, .6, C.blue, .05], [.3, .9, C.paper, 1]]) { put(lathe([[0, 0], [r, 0], [r, h], [r * .8, h + .08], [r * .8, h + .16], [0, h + .18]], 18), T(x += r, 5.22, -7.6), c, t, { noShadow: true }); x += r + .14; }
  x = 3.1; for (let k = 0; k < 4; k++) { put(tube([[0, 0, -.3], [0, .02, .3]], .24, 12, .9), all(T(x + k * .62, 5.45, -7.6), RY(.2 * (k % 2))), C.crust, .5); }
  put(quad(3.1, 2.9), T(-4.6, 3.15, -7.9), [.60, .84, .95], .74, { flat: true }); for (const [px, py, w, h] of [[-4.6, 4.65, 3.4, .16], [-4.6, 1.66, 3.5, .2], [-6.2, 3.15, .16, 3], [-3.0, 3.15, .16, 3], [-4.6, 3.15, .09, 3], [-4.6, 3.3, 3.1, .09]]) put(b(w, h, .18), T(px, py, -7.84), C.white, 1);
  put(b(3.2, 3.4, 1.4, .08), T(4.6, 2, -7.4), C.grey, .82); put(b(2.4, 1.5, .1, .05), T(4.6, 2.3, -6.68), C.ink, .04, { gloss: 1 }); put(b(2.4, .12, .16, .04), T(4.6, 3.32, -6.62), C.steel, 1); for (let k = 0; k < 4; k++) put(cyl(.13, .14, 14), all(T(3.75 + k * .56, 3.56, -6.68), RX(Math.PI / 2)), C.ink, .04);
  // table and what is on it
  put(b(16, .3, 6.4, .06), T(0, top - .15, -1.2), C.wood, .98, { pat: 2 });
  put(plane(4.9, 2.7), all(T(0, top + .006, -1.72), RY(.04)), C.orange, .7, { pat: 10 });
  put(b(3.7, .16, 1.95, .07), all(T(0, top + .09, -1.72), RY(.02)), [.98, .87, .70], 1, { pat: 0 }); put(cyl(.1, .17, 16), all(T(1.62, top + .1, -2.44)), C.ink, .04);
  const plate = (px, pz, r) => put(lathe([[0, 0], [r * .6, 0], [r, .1], [r * .97, .12], [r * .6, .03], [0, .03]], 40), T(px, top + .02, pz), C.white, 1);
  plate(-2.78, -.92, .82); plate(2.75, -2.75, .86);
  put(lathe([[0, 0], [.3, 0], [.3, .5], [.24, .58], [.24, .62], [0, .62]], 22), T(-2.6, top, -2.9), C.red, .42); put(lathe([[0, 0], [.29, 0], [.29, .16], [0, .16]], 22), T(-2.6, top + .6, -2.9), C.white, 1); put(b(.42, .26, .02), T(-2.6, top + .28, -2.585), C.white, 1);
  put(lathe([[0, 0], [.4, 0], [.44, .06], [0, .06]], 26), T(-3.75, top, -2.5), C.white, 1); put(b(.5, .24, .3, .04), all(T(-3.75, top + .18, -2.5), RY(.4)), C.yellow, 1);
  put(lathe([[0, 0], [.24, 0], [.27, .5], [.2, .5]], 20), T(3.95, top, -1.6), C.blue, 1); put(tube([[.24, .4, 0], [.42, .38, 0], [.42, .16, 0], [.25, .12, 0]], .04, 8), T(3.95, top, -1.6), C.blue, 1);
  const friend = actor(ink, put, guide, faces); Object.assign(friend, { x: -.1, y: .78, z: -4.9, s: .76, pose: 'give', nod: -.10 }); friend.place();
  // loaves: whole, or drawn twice with the cut plane
  const y0 = top + .17, loaves = LOAVES.map(L => {
    let g; const deco = [];
    if (L.turtle) {
      g = TURTLE.map(([px, pz, rx, rz, h]) => move(ball(rx, h, rz, 2, 30), T(px, h * .55, pz)));
      const line = (f, n = 16) => deco.push(tube(Array.from({ length: n + 1 }, (_, k) => f(k / n)), .022, 6));
      const on = (u, v) => { const k = Math.max(0, 1 - u * u - v * v); return [.22 + u * .88, .56 * .55 + Math.sqrt(k) * .575, v * .76]; };
      for (const o of [-.5, 0, .5]) { const w = Math.sqrt(1 - o * o) * .93; line(q => on(o + (q - .5) * .28, (q * 2 - 1) * w * .97)); line(q => on((q * 2 - 1) * w * .97, o - (q - .5) * .28)); }
      for (const z of [-.16, .16]) deco.push(move(ball(.045, .06, .045, 2, 10), T(-1.18, .40, z)));
    } else {
      const N = 56, pts = [], sm = u => L.r(Math.min(1, Math.max(0, u)));
      for (let k = 0; k <= N; k++) { const p = L.line(k / N); pts.push([p[0], sm(k / N) * HSQ * .9, p[2]]); }
      g = [tube(pts, sm, 26, HSQ)];
      for (let k = 0; k < L.score; k++) { const c = .20 + k * .175, p = []; for (let q = 0; q <= 10; q++) { const v = q / 5 - 1, u = c + v * .055, r = sm(u), a = v * .62, P = L.line(u); p.push([P[0], r * HSQ * .9 + Math.cos(a) * r * HSQ * 1.03, P[2] + Math.sin(a) * r]); } deco.push(tube(p, u => .02 + .066 * Math.sin(u * Math.PI), 8, .6)); }
    }
    const mesh = ink.mesh(merge(...g)), dm = deco.length ? ink.mesh(merge(...deco)) : null, id = nextId(), id2 = nextId();
    return [0, 1].map(() => [put(mesh, M.id(), L.turtle ? [.93, .72, .38] : C.crust, L.turtle ? .78 : .62, { pat: 8, id: .80, off: true, blobs: L.turtle ? BLOBS : null }), ...(dm ? [put(dm, M.id(), L.turtle ? C.crust : C.cream, L.turtle ? .04 : 1, { id: .84, off: true, deco: true })] : [])]);
  });
  // knife in my right hand; my left hand steadies the board
  const kn = [put(move(merge(b(.05, .44, 2.3)), T(0, .22, -1.25)), M.id(), C.steel, 1, { id: .88 }), put(move(b(.13, .28, .8, .05), T(0, .2, .32)), M.id(), C.ink, .04, { id: .90, gloss: 1 })]; { const tt = []; for (let k = 0; k < 18; k++) tt.push(move(b(.054, .085, .085), all(T(0, 0, -.18 - k * .118), RX(.785)))); kn.push(put(merge(...tt), M.id(), C.steel, 1, { id: .88 })); }
  const hand = side => Object.entries(guide[side > 0 ? 'fist' : 'open']).map(([k, g]) => put(g, M.id(), k === 'pipe' ? C.white : C.ink, k === 'pipe' ? 1 : .04, { gloss: 1.2, id: side > 0 ? .95 : .97 }));
  const right = hand(1), left = hand(-1);
  const s = { items, sun: [-.62, 1, .35], focus: [0, 1.4, -2.4], reach: 6, cell: 5, friend, kind: 0, cut: null, gap: 0, share: 0, drop: 0, away: 0, top, y0, board: { z: -1.72 }, knife: { x: .5, z: -1.72, a: 0, y: 1.25, saw: 0, show: 1 },
    cam: { eye: [0, 4.15, 2.35], at: [0, 1.95, -2.75], fov: .84 },
    step(t) {
      const c = s.cut;
      loaves.forEach((two, k) => two.forEach((parts, h) => parts.forEach(p => {
        p.off = k !== s.kind || (!c && h === 1); if (p.off) return; const yy = y0 + s.drop;
        if (!c) { p.cut = null; p.m = T(0, yy, s.board.z); return; }
        const sg = h ? 1 : -1, q = s.share, to = h ? [2.75, -2.75] : [-2.78, -.92], cen = h ? c.cR : c.cL, gp = s.gap;   // cen: middle of this half, in the loaf's own space
        const from = [cen[0] + c.nx * sg * gp, cen[1] + c.nz * sg * gp + s.board.z], turn = sg * Math.min(1, gp * 1.5) * .55 * (1 - q * .2);
        const px = from[0] + (to[0] - from[0]) * q, pz = from[1] + (to[1] - from[1]) * q, sz = 1 - q * .22;
        p.m = all(T(px, yy + Math.sin(q * Math.PI) * 1.1 - q * .10, pz), RY(turn), S(sz), T(-cen[0], 0, -cen[1])); p.cut = [c.nx * sg, c.nz * sg, (c.nx * c.x + c.nz * c.z) * sg, 1]; p.at = [px, yy + .9, pz];
      })));
      const k = s.knife, m = all(T(k.x, y0 + k.y, k.z), RY(k.a), RX(-.19 - k.saw * .06), T(0, 0, 1.0 + k.saw * .34)); kn.forEach(p => { p.m = m; p.off = !k.show; });
      const hm = all(m, T(0, .22, .40), RY(.34), RX(-.92), S(.46)); right.forEach(p => { p.m = all(hm, RZ(0)); p.off = !k.show; });
      left.forEach(p => { p.m = all(T(-1.98 - (k.show ? 0 : .3), top + .34 - s.away * 1.6, -.72 + Math.sin(t * 1.4) * .01 + s.away * 1.4), RY(-.62), RX(-1.5), RZ(.1), S(.52)); });
      friend.place();
    } };
  s.step(0); return s;
}
