/* The K-drama game. It rains, the wind keeps turning, and the guide holds an umbrella made of the jelly over someone.
   You move the umbrella. Keep them dry until the end of the scene and the rain turns into ginkgo leaves. */
import * as T from 'three';
import { Guide, Spring, ease, clamp, mix, vec } from './guide.js';

const R = 1.95, H = 4.05, PZ = 1.5, LONG = 22, UP = vec(0, 1, 0), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), A = vec(), B = vec();

/* one umbrella: a scalloped dome of jelly, eight ribs, a pole and a hooked handle. Its origin is the hand on the pole. */
export function umbrella(skin, white, black) {
  const g = new T.Group(), top = new T.Group(), N = 14, S = 96, p = [], idx = [], bow = 1.32, rise = .98, dome = (u, a) => { const k = Math.abs(Math.sin(a * 4)), r = R * Math.sin(u * bow) / Math.sin(bow) * (1 - .055 * u * u * k), y = rise * (Math.cos(u * bow) - Math.cos(bow)) / (1 - Math.cos(bow)) + .15 * u * u * u * k - .05 * u * k; return [Math.cos(a) * r, y, Math.sin(a) * r]; };
  for (let i = 0; i <= N; i++) for (let j = 0; j <= S; j++) p.push(...dome(i / N, j / S * Math.PI * 2)); for (let i = 0; i < N; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j, b = a + S + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p, 3)); geo.setIndex(idx); geo.computeVertexNormals(); const cloth = new T.Mesh(geo, skin); cloth.castShadow = true; top.add(cloth);
  const tube = (pts, r, m, to) => { const o = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, r, 8), m); o.castShadow = true; to.add(o); };
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; tube([0, .25, .5, .75, 1].map(u => vec(...dome(u, a)).multiplyScalar(.992)), .020, white, top); const e = dome(1, a), b = new T.Mesh(new T.SphereGeometry(.05, 12, 8), white); b.position.set(...e); top.add(b); }
  const tip = new T.Mesh(new T.SphereGeometry(.09, 16, 12), black); tip.position.y = rise + .07; top.add(tip); top.position.y = H - 1.75 - rise * .4; g.add(top);
  tube([vec(0, -.5, 0), vec(0, .6, 0), vec(0, top.position.y + rise, 0)], .042, black, g); tube([vec(0, -.45, 0), vec(0, -.72, 0), vec(.10, -.90, 0), vec(.27, -.88, 0), vec(.33, -.70, 0)], .065, black, g); g.userData.top = top; return g;
}

export class Drama {
  constructor(scene, guide, parts, mats, skin) {
    this.scene = scene; this.g = guide; this.on = false; const P = (c, r, o) => new T.MeshPhysicalMaterial({ color: c, roughness: r, ...o });
    // someone: same toy family, cream with an orange scarf
    const own = new Map([[mats.ink, P('#f4d6b2', .46, { emissive: '#f0bf92', emissiveIntensity: .16, clearcoat: .3, clearcoatRoughness: .35 })], [mats.acc, P('#f2752a', .24, { clearcoat: 1, clearcoatRoughness: .1 })], [mats.eye, P('#17130f', .3)]]);
    const f = this.f = new Guide(parts, mats); f.root.traverse(o => { if (o.isMesh && own.has(o.material)) o.material = own.get(o.material); }); { const knit = P('#fbf6ec', .8, { emissive: '#fff0dc', emissiveIntensity: .10 }), jeans = P('#4a5160', .7); f.torso.children[0].traverse(o => { if (o.isMesh) o.material = knit; }); for (const l of f.arm) l.mesh.material = knit; for (const l of f.leg) l.mesh.material = jeans; } this.fr = new T.Group(); this.fr.scale.setScalar(.92); this.fr.add(f.root); this.fr.visible = false; scene.add(this.fr);
    const pink = new T.MeshBasicMaterial({ color: '#ff7a55', transparent: true, opacity: 0, depthWrite: false }); this.pink = pink; this.cheek = [0, 1].map(() => { const c = new f.mouth.constructor(pink); c.mesh.position.y = .78; f.head.add(c.mesh); return c; });
    this.u = umbrella(skin, mats.pipe, mats.acc); this.u.visible = false; scene.add(this.u);
    this.loaf = parts.baguette.clone(); this.loaf.visible = false; this.loaf.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(this.loaf);
    // rain, the small splashes, and the leaves at the end
    const many = (geo, mat, n) => { const m = new T.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.visible = false; scene.add(m); return m; };
    this.rm = many(new T.CylinderGeometry(.013, .021, 1, 5), new T.MeshBasicMaterial({ color: '#d3e2f2', transparent: true, opacity: .62 }), 320); this.rain = Array.from({ length: 320 }, () => ({ x: 0, y: -9, z: 0, v: 14 }));
    this.sm = many(new T.SphereGeometry(1, 8, 6), new T.MeshPhysicalMaterial({ color: '#a9c1d4', roughness: .1, transparent: true, opacity: .85 }), 150); this.spl = Array.from({ length: 150 }, () => ({ a: 9 })); this.si = 0;
    const s = new T.Shape(); s.moveTo(0, -.30); s.lineTo(.02, -.02); s.bezierCurveTo(.16, .02, .30, .10, .34, .20); s.bezierCurveTo(.26, .33, .12, .36, .02, .30); s.lineTo(0, .20); s.lineTo(-.02, .30); s.bezierCurveTo(-.12, .36, -.26, .33, -.34, .20); s.bezierCurveTo(-.30, .10, -.16, .02, -.02, -.02); s.lineTo(0, -.30);
    const lg = new T.ShapeGeometry(s, 8), lp = lg.attributes.position; for (let i = 0; i < lp.count; i++) lp.setZ(i, lp.getX(i) ** 2 * .7); lg.computeVertexNormals(); this.lm = many(lg, new T.MeshStandardMaterial({ color: '#ffffff', roughness: .6, side: T.DoubleSide }), 90); this.lm.castShadow = true; this.leaf = Array.from({ length: 90 }, () => ({ y: -9 })); const C = ['#f6b51e', '#fbc940', '#f09a1c', '#f7bd2c'].map(c => new T.Color(c)); for (let i = 0; i < 90; i++) this.lm.setColorAt(i, C[i % 4]);
    this.can = new Spring(1, 260, 9); this.tilt = new Spring(0, 60, 9);
  }
  start(x, half, reach, top = 9.6) { this.top = top;
    this.on = true; this.t = 0; this.end = 0; this.good = false; this.dry = 100; this.half = half; this.reach = reach; this.ux = x; this.uv = 0; this.side = x > 0 ? 1 : -1; this.sd = this.side; this.gx = x; this.wind = 0; this.want = .12; this.nextW = 3.4; this.gust = 0; this.fx = -this.side * (half + 1.6); this.to = 0; this.wait = 0; this.fv = 0; this.run = this.frun = 0; this.fy = 0; this.gy = 0; this.wet = 0; this.sneeze = 0; this.told = false; this.gvx = 0;
    this.fr.visible = this.u.visible = this.rm.visible = this.sm.visible = true; this.lm.visible = this.loaf.visible = false; for (const d of this.rain) { d.y = top + Math.random() * 12; d.x = 99; d.on = false; } for (const l of this.leaf) l.y = -9; this.u.scale.setScalar(.01);
  }
  stop() { this.on = false; for (const m of [this.fr, this.u, this.rm, this.sm, this.lm, this.loaf]) m.visible = false; this.pink.opacity = 0; }
  drip(x, y, z, n = 2, up = 1.8) { for (let i = 0; i < n; i++) { const s = this.spl[this.si = (this.si + 1) % this.spl.length]; Object.assign(s, { a: 0, x, y, z, vx: (Math.random() - .5) * 2.4 + this.wind * 1.2, vy: up * (.4 + Math.random() * .8), vz: (Math.random() - .3) * 1.2, r: .022 + Math.random() * .03 }); } }
  walk(p, run, sp) { const c = Math.cos(run), s = Math.sin(run), st = .44 * sp, up = v => Math.max(0, v) * .32 * sp; p.feet[0].set(-.215, up(s), -c * st); p.feet[1].set(.215, up(-s), c * st); p.toe = [s > 0 ? s * .5 * sp : 0, s < 0 ? -s * .5 * sp : 0]; p.hip = Math.abs(s) * .08 * sp - .04 * sp; return c; }
  /* how much of them the rain can reach: look back up the rain from the head and shoulders */
  open() { let n = 0; for (const dx of [-.80, -.40, 0, .40, .80]) for (const y of [2.25, 1.45]) { const X = this.fx + dx + this.shift(y); if (Math.abs(X - this.cx) > R * .86) n++; } return n / 10; }
  shift(y) { return -this.wind * (this.cy - y); }

  tick(dt, clock, aim, calm) {
    const g = this.g, p = g.pose, f = this.f, q = f.pose, end = this.t > LONG; this.t += dt; const intro = ease(this.t / .7);
    p.squash = q.squash = 1; for (const o of [p, q]) { o.lean = o.fwd = o.twist = o.tilt = o.nod = 0; }
    if (end) this.end += dt; const e = this.end, reach = this.reach;
    // wind: a new direction every few seconds, stronger as the scene goes on
    if (!end && this.t > this.nextW) { const k = clamp(this.t / LONG), big = mix(.45, 1.15, k) * (.65 + Math.random() * .35); this.want = (this.want > 0 ? -1 : 1) * (Math.random() < .28 ? -1 : 1) * big; this.nextW = this.t + mix(3.4, 2.1, k); this.gust = 1; }
    if (end) this.want = 0; this.gust = Math.max(0, this.gust - dt * 1.1); this.wind += (this.want - this.wind) * (1 - Math.exp(-dt * (end ? 1.6 : 2.4)));
    // the umbrella follows the pointer; the wind tugs at it
    const lim = reach + .35, goal = end ? this.fx - this.sd * .50 : aim === null ? this.ux : clamp(aim, -lim, lim), pull = clamp((goal - this.ux) * 70 - this.uv * 14, -60, 60) + this.gust * this.wind * 9; this.uv = clamp(this.uv + pull * dt, -11, 11); this.ux = clamp(this.ux + this.uv * dt, -lim, lim);
    // he runs beside the pole, on whichever side has room
    const room = 1.72; if (!end) { const o = this.fx - this.ux; if (Math.abs(o) > .45) this.side = Math.sign(o); if (this.ux - room * this.side < -reach - .2) this.side = -1; if (this.ux - room * this.side > reach + .2) this.side = 1; } this.sd += (this.side - this.sd) * (1 - Math.exp(-dt * 7)); const gx = this.ux - mix(room, 1.32, ease(e / 1.2)) * this.sd, gv = (gx - this.gx) / dt; this.gx = gx; this.gvx += (gv - this.gvx) * (1 - Math.exp(-dt * 16)); const sp = clamp(Math.abs(this.gvx) / 5.5); this.run += Math.abs(this.gvx) * dt * 2.6; const gz = PZ - mix(.85, .10, ease(e / 1.2));
    this.gy = mix(this.gy, end ? this.sd * .16 : clamp(this.gvx / 7, -1, 1) * .8, 1 - Math.exp(-dt * 10));
    // the umbrella itself
    const tl = this.tilt.to(this.wind * .30 - this.uv * .035 + (end && this.good ? this.sd * .16 * ease(e / 1.4) : 0), dt), can = this.can.to(1, dt), hy = 1.75, bob = Math.abs(Math.sin(this.run)) * .06 * sp; this.u.position.set(this.ux, hy + bob + (1 - intro) * 1.4, mix(-1.7, PZ - .32, intro)); this.u.rotation.set(-.05, clock * .0, tl); const pop = clamp(this.t / .55), sc = pop < 1 ? Math.sin(pop * Math.PI * .5) * (1 + .28 * Math.sin(pop * Math.PI)) : 1; this.u.scale.setScalar(Math.max(.01, sc)); const topg = this.u.userData.top; topg.scale.set(1 / Math.sqrt(can), can, 1 / Math.sqrt(can)); topg.rotation.y = clock * .10 + this.ux * .12; this.cx = this.ux - Math.sin(tl) * 2.0; this.cy = hy + Math.cos(tl) * 2.1;
    // guide
    const c = this.walk(p, this.run, sp), hold = A.set(this.ux - gx, hy + bob, .52); g.root.position.set(gx, 0, gz); g.root.rotation.y = this.gy; const cs = Math.cos(-this.gy), sn = Math.sin(-this.gy), hx = hold.x * cs + hold.z * sn, hz = -hold.x * sn + hold.z * cs, near = this.sd > 0 ? 1 : 0; p.hands[near].set(hx, hold.y, hz); p.hands[1 - near].set((near ? -1 : 1) * .7, .55, .16 - c * .4 * sp * (near ? 1 : -1)); p.fwd = .14 * sp; p.lean = -this.gust * this.wind * .22;
    const see = (this.fx - gx) / 3; p.look = [clamp(see, -1, 1) * .2, .02]; p.turn = clamp(see, -1, 1) * .42 - this.gy * .5; p.face = 'focus'; const bare = this.open(); if (!end) { if (bare > .35) p.face = 'wow'; else if (this.gust < .1 && this.t > 1.5) p.face = 'calm'; }
    // someone, walking and stopping as they like
    if (!end) { const d = this.to - this.fx, v = this.wait > 0 ? 0 : clamp(d * 2.2, -1, 1) * mix(1.8, 3.1, clamp(this.t / LONG)) * (this.t < 2.4 ? 1.9 : 1); this.fv += (v - this.fv) * (1 - Math.exp(-dt * 6)); if (this.wait > 0) this.wait -= dt; else if (Math.abs(d) < .12) { this.wait = .7 + Math.random() * 1.3; let n; do n = (Math.random() * 2 - 1) * Math.min(reach + .3, 5); while (Math.abs(n - this.fx) < Math.min(1.4, reach * .55)); this.to = n; } } else this.fv *= Math.exp(-dt * 7);
    this.fx += this.fv * dt; const fs = clamp(Math.abs(this.fv) / 2.4); this.frun += Math.abs(this.fv) * dt * 2.9; const fc = this.walk(q, this.frun, fs); this.fy = mix(this.fy, end ? (this.good ? -this.sd * .40 : -this.sd * .22) : clamp(this.fv / 2.4, -1, 1) * 1.05, 1 - Math.exp(-dt * 7)); this.fr.position.set(this.fx, 0, PZ + .18); this.fr.rotation.y = this.fy;
    q.hands[0].set(-.62, .52, .22 + fc * .3 * fs); q.hands[1].set(.62, .52, .22 - fc * .3 * fs); q.fwd = .08 * fs; q.look = [0, 0]; q.turn = 0; q.face = 'calm';
    if (!end) {
      if (this.t > 2.4 && bare > .05) { this.dry = Math.max(0, this.dry - bare * dt * 24); this.wet = Math.min(1, this.wet + dt * 3 * bare); } else this.wet = Math.max(0, this.wet - dt * 1.4);
      if (this.wet > .22) { q.face = 'oops'; q.hands[0].set(-.52, 2.30, .52); q.hands[1].set(.52, 2.30, .52); q.hip = -.10; q.tilt = Math.sin(clock * 30) * .03; } else if (!this.fv || fs < .2) { q.look = [clamp((gx - this.fx) / 3, -1, 1) * .2, .05]; q.turn = q.look[0] * 2; q.face = this.t > 4 ? 'happy' : 'calm'; }
    } else {
      if (!this.told) { this.told = true; this.good = this.dry >= 60; this.done?.(this.good); if (this.good) this.lm.visible = true; }
      const s = -this.sd;
      if (this.good) { // the rain stops, they look at each other, and there is bread
        const a = ease((e - 1.5) / .7), b = ease((e - 2.7) / .5); q.look = [s * .10, .05]; q.turn = s * .25; q.face = e > .7 ? 'happy' : 'calm'; q.tilt = -s * .10 * ease((e - .7) / .8); this.pink.opacity = .55 * ease((e - .8) / 1.2);
        const k = s > 0 ? 1 : 0, o = 1 - k; q.hands[k].set((k ? 1 : -1) * mix(.62, .78, a), mix(.52, 1.18, a), mix(.22, .95, a)); q.hands[o].set((o ? 1 : -1) * mix(.62, .22, a), mix(.52, 1.0, a), mix(.22, .98, a)); if (b > 0) { q.squash = 1 + Math.sin(e * 7) * .012; }
        p.face = b > .3 ? 'yay' : a > .2 ? 'wow' : e > .8 ? 'happy' : 'calm'; p.look = [this.sd * .14, a > .2 ? -.05 : .04]; p.turn = this.sd * .14; p.tilt = this.sd * .08 * b; if (b > .3) p.hip = Math.abs(Math.sin(e * 6.5)) * .05;
        this.loaf.visible = a > .02; this.loafK = a;
      } else {         // both soaked: a sneeze, then they laugh about it
        const z = e % 3.1, up = clamp(z / .75), go = z > .78 && z < 1.1; if (e < 3.1) { q.nod = go ? .5 : -.35 * ease(up); q.face = go ? 'oops' : 'wow'; q.squash = go ? .84 : 1 + .06 * ease(up); if (go && !this.sneeze) { this.sneeze = 1; this.drip(this.fx, 1.9, PZ + 1.2, 26, 3.4); f.sq.v = -5; g.sq.v = -3; } p.face = go || z > .78 ? 'wow' : 'calm'; } else { q.face = 'yay'; p.face = 'yay'; q.tilt = Math.sin(e * 9) * .05; p.tilt = -Math.sin(e * 9) * .05; }
        if (Math.random() < dt * 14) this.drip(Math.random() < .5 ? this.fx + Math.random() * 1.6 - .8 : gx + Math.random() * 1.6 - .8, .9 + Math.random(), PZ + .6, 1, .2);
      }
    }
    f.update(dt); g.update(dt); g.root.updateMatrixWorld(true); this.fr.updateMatrixWorld(true); for (const k of [0, 1]) this.cheek[k].set((k ? 1 : -1) * .56 + f.lookx.x, -.36 + f.looky.x, .13, .07);
    if (this.loaf.visible) { f.hand[0].getWorldPosition(A); f.hand[1].getWorldPosition(B); this.loaf.position.lerpVectors(A, B, .5); this.loaf.position.y += .02; this.loaf.position.z += .12; this.loaf.scale.setScalar(.82 * this.loafK); this.loaf.rotation.set(.35, -this.sd * -.35, this.sd * .32); }
    this.weather(dt, clock, end, gx, gz, calm);
  }
  weather(dt, clock, end, gx, gz, calm) {
    const top = this.top, n = Math.min(320, Math.round((this.half * 2 + 6) * 12.5 * Math.sqrt(top / 9) * (calm ? .5 : 1))), W = this.half + 3.5, c = Math.cos(this.u.rotation.z), s = Math.sin(this.u.rotation.z); this.rm.count = n; const fade = end ? 1 - ease(this.end / 1.1) : 1; A.set(this.wind, -1, 0).normalize(); Q.setFromUnitVectors(UP, B.copy(A).negate());
    for (let i = 0; i < n; i++) {
      const d = this.rain[i]; d.y -= d.v * dt; d.x += d.v * this.wind * dt; let hit = d.y < 0;
      if (hit) { if (d.on && Math.random() < .5) this.drip(d.x, .02, d.z, 1, 1.5); }
      else if (d.z > PZ - 1.5) { const rx = d.x - this.ux, ry = d.y - this.u.position.y, lx = rx * c + ry * s, ly = -rx * s + ry * c, k = lx / R; if (Math.abs(k) < 1 && Math.abs(ly - (1.9 + .98 * (1 - k * k))) < d.v * dt * 1.3 + .1) { hit = true; if (d.on && Math.random() < .45) { this.drip(d.x, d.y, d.z, 1, 1.6); this.can.v -= .22; } } else for (const [X, sc] of [[this.fx, .92], [gx, 1]]) if (((d.x - X) / (1.02 * sc)) ** 2 + ((d.y - 1.75 * sc) / (.95 * sc)) ** 2 < 1) { hit = true; if (d.on) this.drip(d.x, d.y, d.z + .3, 2, 1.7); break; } }
      if (hit) { d.y = top + Math.random() * 3; d.x = (Math.random() * 2 - 1) * W - this.wind * 4.5; d.z = i % 5 < 3 ? PZ - 1.1 + Math.random() * 1.9 : -3 + Math.random() * 3; d.v = 13 + Math.random() * 4; d.on = !end; }
      const l = d.on ? .52 * fade : 0, w = d.on ? fade : 0; M.compose(B.set(d.x, d.y + l / 2, d.z), Q, _s.set(w, l, w)); this.rm.setMatrixAt(i, M);
    }
    this.rm.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < this.spl.length; i++) { const d = this.spl[i]; d.a += dt; let r = 0; if (d.a < .55) { d.vy -= 13 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; r = d.r * (1 - d.a / .55) * (d.y > 0 ? 1 : 0); } M.makeScale(r, r, r).setPosition(d.x || 0, d.y || -9, d.z || 0); this.sm.setMatrixAt(i, M); } this.sm.instanceMatrix.needsUpdate = true;
    if (this.lm.visible) { const e = this.end, m = Math.min(90, Math.round(this.half * 9)); this.lm.count = m; for (let i = 0; i < m; i++) { const l = this.leaf[i]; if (l.y < -5) { if (l.born && e > 60) continue; Object.assign(l, { y: this.top + Math.random() * 9 + (l.born ? 0 : .5), x: (Math.random() * 2 - 1) * (this.half + 1), z: -2.6 + Math.random() * 5.6, v: 1.3 + Math.random() * .9, p: Math.random() * 6.3, w: 1 + Math.random() * 1.3, s: .55 + Math.random() * .45, born: 1, lie: 0 }); if (Math.abs(l.z - PZ) < .9 && Math.abs(l.x - this.fx) < 2.6) l.z = -2 + Math.random() * 1.6; } if (l.y > .05) { l.y -= l.v * dt * (e < 2 ? 1.6 : 1); l.x += Math.cos(e * l.w + l.p) * .9 * dt; E.set(-.5 + Math.sin(e * l.w * 1.3 + l.p) * .9, e * l.w * .7 + l.p, Math.sin(e * l.w + l.p) * .8); } else { l.lie += dt; E.set(-Math.PI / 2 + .12, 0, l.p); if (l.lie > 9) l.y = -9; } const k = l.s * (1 - ease((l.lie - 8) / 1)); M.compose(B.set(l.x, l.y, l.z), Q.setFromEuler(E), _s.setScalar(Math.max(.001, k))); this.lm.setMatrixAt(i, M); } this.lm.instanceMatrix.needsUpdate = true; }
  }
}
const _s = vec();
