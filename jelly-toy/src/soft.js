/* The jelly: a closed skin of points on springs. Anything that touches it dents it, and the dent travels. */
import { BufferGeometry, BufferAttribute, DynamicDrawUsage } from 'three';

const NU = 72, NV = 40;
export class Jelly {
  constructor() {
    const N = this.n = NU * (NV - 1) + 2, rest = this.rest = new Float32Array(N * 3), idx = [];
    this.d = new Float32Array(N * 3); this.v = new Float32Array(N * 3); this.pin = new Float32Array(N); this.nb = new Int32Array(N * 4);
    const id = (u, v) => v === 0 ? 0 : v === NV ? N - 1 : 1 + (v - 1) * NU + ((u + NU) % NU);
    for (let v = 0; v <= NV; v++) for (let u = 0; u < NU; u++) {
      const a = u / NU * Math.PI * 2, b = (v / NV - .5) * Math.PI, p = 2.8; let x = Math.sin(a) * Math.cos(b), y = Math.sin(b), z = Math.cos(a) * Math.cos(b);
      const k = (Math.abs(x) ** p + Math.abs(y) ** p + Math.abs(z) ** p) ** (-1 / p); x *= k; y *= k; z *= k; const w = 1 - .12 * y, i = id(u, v);
      rest.set([x * w * 2.35, 1.93 + y * (y > 0 ? 2.0 : 1.9), z * w * 2.0], i * 3); this.pin[i] = Math.min(1, Math.max(0, (rest[i * 3 + 1] - .05) / .8));
      this.nb.set([id(u - 1, v), id(u + 1, v), id(u, Math.max(0, v - 1)), id(u, Math.min(NV, v + 1))], i * 4);
      if (v < NV) { const A = id(u, v), B = id(u + 1, v), C = id(u + 1, v + 1), D = id(u, v + 1); if (v > 0) idx.push(A, B, C); if (v < NV - 1) idx.push(A, C, D); }
    }
    const g = this.geometry = new BufferGeometry(); this.pos = new Float32Array(rest);
    g.setAttribute('position', new BufferAttribute(this.pos, 3).setUsage(DynamicDrawUsage)); g.setIndex(idx); g.computeVertexNormals(); g.computeBoundingSphere(); g.boundingSphere.radius *= 2;
    this.squash = 0; this.sv = 0; this.press = 0; this.energy = 0;
  }
  /* balls: [{x, y, z, r, max}] in the jelly's own space; max = how far they may drag the skin */
  step(dt, balls = []) {
    const { d, v, rest, nb, pin, n } = this, S = 4, h = Math.min(dt, .034) / S;
    for (let s = 0; s < S; s++) {
      this.sv += ((this.press - this.squash) * 190 - this.sv * 7.5) * h; this.squash += this.sv * h;
      for (let i = 0; i < n; i++) {
        const a = nb[i * 4] * 3, b = nb[i * 4 + 1] * 3, c = nb[i * 4 + 2] * 3, e = nb[i * 4 + 3] * 3, j = i * 3, q = pin[i];
        for (let k = 0; k < 3; k++) { const x = d[j + k]; v[j + k] += ((d[a + k] + d[b + k] + d[c + k] + d[e + k] - 4 * x) * 420 - x * 75 - v[j + k] * 3.6) * h; }
        v[j] *= q ** .1; v[j + 1] *= q ** .1; v[j + 2] *= q ** .1;
      }
      for (let j = 0; j < n * 3; j++) d[j] += v[j] * h;
      for (const o of balls) for (let i = 0; i < n; i++) {
        const j = i * 3, px = rest[j] + d[j] - o.x, py = rest[j + 1] + d[j + 1] - o.y, pz = rest[j + 2] + d[j + 2] - o.z, l2 = px * px + py * py + pz * pz; if (l2 > o.r * o.r) continue;
        const l = Math.sqrt(l2) || 1, m = (o.r - l) / l * pin[i]; d[j] += px * m; d[j + 1] += py * m; d[j + 2] += pz * m; v[j] *= .5; v[j + 1] *= .5; v[j + 2] *= .5;
      }
    }
    const sy = 1 - this.squash, sx = 1 / Math.sqrt(sy); let en = 0;
    for (let j = 0; j < n * 3; j += 3) { this.pos[j] = (rest[j] + d[j]) * sx; this.pos[j + 1] = Math.max(.01, (rest[j + 1] + d[j + 1]) * sy); this.pos[j + 2] = (rest[j + 2] + d[j + 2]) * sx; en += Math.abs(v[j]) + Math.abs(v[j + 1]); }
    this.energy = en / n; this.geometry.attributes.position.needsUpdate = true; this.geometry.computeVertexNormals();
  }
  kick(x, y, z, r, fx, fy, fz) { for (let i = 0; i < this.n; i++) { const j = i * 3, q = Math.exp(-((this.rest[j] - x) ** 2 + (this.rest[j + 1] - y) ** 2 + (this.rest[j + 2] - z) ** 2) / (r * r)) * this.pin[i]; this.v[j] += fx * q; this.v[j + 1] += fy * q; this.v[j + 2] += fz * q; } }
}
