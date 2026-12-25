/* The guide: rigid toy parts from Blender, arms and legs drawn live as soft tubes, a face that lives on the head's surface.
   Set a pose (hands, feet, lean, face) and the springs do the rest: hands trail, the head arrives late. */
import { BufferGeometry, BufferAttribute, DynamicDrawUsage, Group, Mesh, Object3D, Quaternion, Vector3, Matrix4 } from 'three';

const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), UP = V(0, 1, 0);
export class Spring { constructor(x = 0, k = 200, c = 18) { this.x = x; this.v = 0; this.k = k; this.c = c; } to(t, dt) { const n = 3, h = dt / n; for (let i = 0; i < n; i++) { this.v += ((t - this.x) * this.k - this.v * this.c) * h; this.x += this.v * h; } return this.x; } }
class Spring3 { constructor(k, c) { this.a = [0, 1, 2].map(() => new Spring(0, k, c)); this.p = V(); } to(t, dt) { this.p.set(this.a[0].to(t.x, dt), this.a[1].to(t.y, dt), this.a[2].to(t.z, dt)); return this.p; } set(t) { ['x', 'y', 'z'].forEach((k, i) => { this.a[i].x = t[k]; this.a[i].v = 0; }); } }

class Limb {   // a tube through three points, redrawn every frame
  constructor(mat, r) {
    this.S = 14; this.R = 14; this.r = r; const n = (this.S + 1) * this.R, idx = []; this.p = new Float32Array(n * 3); this.q = new Float32Array(n * 3);
    for (let i = 0; i < this.S; i++) for (let j = 0; j < this.R; j++) { const a = i * this.R + j, b = i * this.R + (j + 1) % this.R; idx.push(a, b + this.R, b, a, a + this.R, b + this.R); }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(this.p, 3).setUsage(DynamicDrawUsage)); g.setAttribute('normal', new BufferAttribute(this.q, 3).setUsage(DynamicDrawUsage)); g.setIndex(idx);
    this.mesh = new Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.castShadow = true;
  }
  set(a, m, b) {
    const t = V(), n = V(), s = V(), c = V(), ref = Math.abs(b.y - a.y) > .9 * a.distanceTo(b) ? V(0, 0, 1) : V(0, 0, 1);
    for (let i = 0; i <= this.S; i++) {
      const u = i / this.S, w = 1 - u, k0 = w * w, k1 = 2 * u * w, k2 = u * u; c.set(0, 0, 0).addScaledVector(a, k0).addScaledVector(m, k1).addScaledVector(b, k2);
      t.set(0, 0, 0).addScaledVector(a, -2 * w).addScaledVector(m, 2 - 4 * u).addScaledVector(b, 2 * u).normalize(); n.crossVectors(t, ref); if (n.lengthSq() < .01) n.crossVectors(t, V(1, 0, 0)); n.normalize(); s.crossVectors(n, t);
      for (let j = 0; j < this.R; j++) { const g = j / this.R * Math.PI * 2, x = Math.cos(g), y = Math.sin(g), o = (i * this.R + j) * 3; for (const [k, ax] of [[0, 'x'], [1, 'y'], [2, 'z']]) { const d = n[ax] * x + s[ax] * y; this.q[o + k] = d; this.p[o + k] = c[ax] + d * this.r; } }
    }
    this.mesh.geometry.attributes.position.needsUpdate = this.mesh.geometry.attributes.normal.needsUpdate = true;
  }
}
/* a point on the head: az to the side, el up; the same formula Blender used */
const P = 2.36; export const surf = (az, el, out) => { let x = Math.sin(az) * Math.cos(el), y = Math.sin(el), z = Math.cos(az) * Math.cos(el); const k = (Math.abs(x) ** P + Math.abs(y) ** P + Math.abs(z) ** P) ** (-1 / P); x *= k; y *= k; z *= k; return out.set(x * (1 - .085 * y) * 1.11, y * .92, z * (1 - .06 * y) * .96); };
class Decal {  // one soft shape on the head: an eye, a closed eye or a mouth, depending on width, height and bend
  constructor(mat) { const M = this.M = 14, idx = []; this.p = new Float32Array((M + 1) ** 2 * 3); for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j; idx.push(a, a + 1, a + M + 2, a, a + M + 2, a + M + 1); } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(this.p, 3).setUsage(DynamicDrawUsage)); g.setIndex(idx); this.mesh = new Mesh(g, mat); this.mesh.frustumCulled = false; }
  set(az, el, w, h, bend = 0, tilt = 0) {
    const M = this.M, q = V(), ct = Math.cos(tilt), st = Math.sin(tilt); let o = 0;
    for (let i = 0; i <= M; i++) for (let j = 0; j <= M; j++) { const v = i / M * 2 - 1, u = j / M * 2 - 1, r = Math.max(Math.abs(u), Math.abs(v)), k = r ? r / (Math.abs(u) ** 2.7 + Math.abs(v) ** 2.7) ** (1 / 2.7) : 0, x = u * k, y = v * k, a = x * w, b = y * h + bend * (1 - x * x); surf(az + a * ct - b * st, el + a * st + b * ct, q); const l = 1 + (.018 * (1 - r ** 6) - .004) / q.length(); this.p[o++] = q.x * l; this.p[o++] = q.y * l; this.p[o++] = q.z * l; }
    this.mesh.geometry.attributes.position.needsUpdate = true; this.mesh.geometry.computeVertexNormals();
  }
}
/* eye width, height, bend; mouth width, height, bend; then how far the eyes slant, how much brow shows, how the brow slants, how high it sits */
export const FACE = { brave: [.165, .185, 0, .10, .020, .035, .30, 1, .42, -.05], scared: [.15, .27, 0, .15, .045, .05, -.10, .9, -.42, .10], hurt: [.17, .040, -.07, .11, .030, .07, .22, .9, .25, -.06], soft: [.165, .27, 0, .11, .020, -.045, -.06, .9, -.34, .04], strain: [.18, .050, .10, .12, .060, 0, .12, .8, .30, -.05], calm: [.165, .30, 0, .13, .022, -.055, 0, 0, 0, 0], happy: [.20, .055, .17, .17, .05, -.09, 0, .0, -.1, .1], wow: [.185, .36, 0, .10, .13, 0, 0, .85, -.08, .13], focus: [.165, .20, 0, .08, .022, .0, .12, .9, .26, -.05], oops: [.12, .16, 0, .12, .024, .06, -.1, .8, -.40, .02], yay: [.20, .055, .17, .19, .15, -.10, 0, .7, -.12, .15] };

export class Guide {
  constructor(parts, mats) {
    this.root = new Group(); this.spin = new Group(); this.body = new Group(); this.root.add(this.spin); this.spin.add(this.body); this.spin.position.y = 1.2; this.body.position.y = -1.2;
    const add = (n, to = this.body) => { const m = new Object3D(); m.add(parts[n].clone()); m.traverse(o => { if (o.isMesh) o.castShadow = true; }); to.add(m); return m; };
    this.torso = new Object3D(); this.body.add(this.torso); add('torso', this.torso); this.neck = new Object3D(); this.neck.position.y = .34; this.torso.add(this.neck); const sc = add('scarf', this.neck); sc.position.y = .05;
    this.head = new Object3D(); this.neck.add(this.head); const hd = add('head', this.head); hd.position.y = .78;
    this.hand = [0, 1].map(k => { const h = add('hand'); if (!k) h.scale.x = -1; return h; }); this.boot = [0, 1].map(() => add('boot'));
    this.arm = [0, 1].map(() => new Limb(mats.ink, .128)); this.leg = [0, 1].map(() => new Limb(mats.ink, .165)); for (const l of [...this.arm, ...this.leg]) this.body.add(l.mesh);
    this.eye = [0, 1].map(() => new Decal(mats.eye)); this.mouth = new Decal(mats.eye); this.brow = [0, 1].map(() => new Decal(mats.eye)); for (const e of [...this.eye, ...this.brow, this.mouth]) { e.mesh.position.y = .78; this.head.add(e.mesh); }
    this.sh = [new Spring3(260, 17), new Spring3(260, 17)]; this.hx = new Spring(0, 130, 11); this.hz = new Spring(0, 130, 11); this.hy = new Spring(0, 150, 16); this.sq = new Spring(1, 320, 13); this.lookx = new Spring(0, 160, 22); this.looky = new Spring(0, 160, 22); this.f = FACE.calm.slice(); this.blink = 2; this.bt = 0;
    this.pose = { hands: [V(-.70, .5, .16), V(.70, .5, .16)], feet: [V(-.215, 0, 0), V(.215, 0, 0)], toe: [0, 0], hip: 0, lean: 0, fwd: 0, twist: 0, nod: 0, tilt: 0, turn: 0, face: 'calm', look: [0, 0], squash: 1 }; this.pose.hands.forEach((h, i) => this.sh[i].set(h));
  }
  update(dt) {
    const p = this.pose, q = this.sq.to(p.squash, dt), w = 1 / Math.sqrt(Math.max(.4, q)); this.root.scale.set(w, q, w);
    this.torso.position.set(0, .70 + p.hip, 0); this.torso.rotation.set(p.fwd, p.twist, p.lean, 'YXZ');
    this.head.rotation.set(this.hx.to(p.nod - p.fwd * .8, dt), this.hy.to(p.turn, dt), this.hz.to(p.tilt - p.lean * .7, dt), 'YXZ'); this.torso.updateMatrix();
    for (const k of [0, 1]) {
      const s = k ? 1 : -1, sh = V(s * .26, .20, 0).applyMatrix4(this.torso.matrix), h = this.sh[k].to(p.hands[k], dt), d = sh.distanceTo(h), mid = sh.clone().lerp(h, .5), bend = Math.max(.05, .62 - d * .42); mid.add(V(s * bend * .9, -bend * .35, -bend * .35));
      this.arm[k].set(sh, mid, h); const dir = mid.clone().sub(h).normalize(); this.hand[k].position.copy(h); this.hand[k].quaternion.setFromUnitVectors(UP, dir);
      const hp = V(s * .18, -.20, 0).applyMatrix4(this.torso.matrix), f = p.feet[k], an = V(0, .24, 0).applyAxisAngle(V(1, 0, 0), p.toe[k]).add(f), kn = hp.clone().lerp(an, .5).add(V(s * .03, 0, Math.max(0, .62 - hp.distanceTo(an)) * .5)); this.leg[k].set(hp, kn, an); this.boot[k].position.copy(f); this.boot[k].rotation.x = p.toe[k];
    }
    // face
    this.blink -= dt; if (this.blink < 0) { this.blink = 1.6 + Math.random() * 3; this.bt = .13; } this.bt = Math.max(0, this.bt - dt); const F = FACE[p.face], e = 1 - Math.exp(-dt * 26); for (let i = 0; i < 10; i++) this.f[i] += (F[i] - this.f[i]) * e;
    const lx = this.lookx.to(p.look[0], dt), ly = this.looky.to(p.look[1], dt), b = this.bt > 0 && this.f[2] < .05 ? .12 : 1, [ew, eh, eb, mw, mh, mb, es, bw, bs, by] = this.f;
    this.eye[0].set(-.335 + lx, -.07 + ly, ew, eh * b, eb, -es); this.eye[1].set(.335 + lx, -.07 + ly, ew, eh * b, eb, es); for (const k of [0, 1]) { const s = k ? 1 : -1; this.brow[k].mesh.visible = bw > .05; this.brow[k].set(s * .345 + lx, .37 + by + ly * .8 + (b < 1 ? -.03 : 0), .155 * bw, .026 * bw, .035, s * bs); } this.mouth.set(lx, -.47 + ly, mw, mh, mb);
  }
  /* where the top of the head is, in the world, with its tilt */
  crown(out = new Matrix4()) { this.root.updateWorldMatrix(true, true); return out.copy(this.head.matrixWorld).multiply(new Matrix4().makeTranslation(0, 1.66, 0)); }
}
export const ease = v => (v = Math.min(1, Math.max(0, v)), v * v * (3 - 2 * v)), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, vec = V;
