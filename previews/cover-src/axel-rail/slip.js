// One order slip: a strip of thermal paper as a particle sheet.
// Units: 1 = 10 cm. x along the rail, y up, z towards the viewer.
export const NX = 6, NY = 26, W = 0.8;
const G = 42;
export class Slip {
  constructor(len, seed) {
    this.len = len; this.seed = seed; this.n = NX * NY;
    this.p = new Float32Array(this.n * 3); this.q = new Float32Array(this.n * 3);
    this.dx = W / (NX - 1); this.dy = len / (NY - 1);
    this.x = 0; this.vx = 0; this.slot = 0; this.pinned = true; this.grab = null; this.lift = 0; this.age = 0;
    this.curl = 1.5 + 1.5 * ((seed * 0.618) % 1);           // memory of the roll it was printed from
    this.lean = (((seed * 0.377) % 1) - 0.5) * 0.05;          // nobody hangs a slip perfectly straight
  }
  place(x) {
    this.x = x; this.vx = 0; this.pinned = true;
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const k = (j * NX + i) * 3, t = j / (NY - 1);
      this.p[k] = x + (i / (NX - 1) - 0.5) * W + this.lean * t; this.p[k + 1] = -j * this.dy; this.p[k + 2] = 0.05 * t + 0.16 * t * t * t;
    }
    this.q.set(this.p);
  }
  step(h, t, wind) {
    const { p, q, n } = this, damp = Math.exp(-h * 0.9);
    // air: paper is all surface, so moving face-on costs far more than moving edge-on
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const a = (j * NX + i) * 3;
      if (this.pinned && j < 2) continue;
      const i0 = Math.max(0, i - 1), i1 = Math.min(NX - 1, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(NY - 1, j + 1);
      const u0 = (j * NX + i0) * 3, u1 = (j * NX + i1) * 3, v0 = (j0 * NX + i) * 3, v1 = (j1 * NX + i) * 3;
      const ux = p[u1] - p[u0], uy = p[u1 + 1] - p[u0 + 1], uz = p[u1 + 2] - p[u0 + 2], wx = p[v0] - p[v1], wy = p[v0 + 1] - p[v1 + 1], wz = p[v0 + 2] - p[v1 + 2];
      let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
      let vx = (p[a] - q[a]) / h, vy = (p[a + 1] - q[a + 1]) / h, vz = (p[a + 2] - q[a + 2]) / h;
      const w = wind(p[a], p[a + 1], t, this.seed), rx = w[0] - vx, ry = w[1] - vy, rz = w[2] - vz;
      const vn = rx * nx + ry * ny + rz * nz, k = Math.min(0.9, h * (this.pinned ? 5.5 : 9));
      vx = (vx + nx * vn * k + rx * k * 0.06) * damp; vy = (vy + ny * vn * k + ry * k * 0.06 - G * h) * damp; vz = (vz + nz * vn * k) * damp;
      q[a] = p[a]; q[a + 1] = p[a + 1]; q[a + 2] = p[a + 2];
      p[a] += vx * h; p[a + 1] += vy * h; p[a + 2] += vz * h;
    }
    for (let it = 0; it < 7; it++) { this.hold(); this.lengths(); if (it % 2 === 0) this.bend(); }
    this.hold();
    for (let k = 2; k < n * 3; k += 3) if (p[k] < -0.27) { p[k] = -0.27; }
  }
  hold() {
    const p = this.p;
    if (this.pinned) for (let j = 0; j < 2; j++) for (let i = 0; i < NX; i++) {
      const k = (j * NX + i) * 3; p[k] = this.x + (i / (NX - 1) - 0.5) * W; p[k + 1] = -j * this.dy; p[k + 2] = this.lift * j * 0.02;
    }
    const g = this.grab;
    if (g) for (const [k, w, ox, oy] of g.pts) {
      const s = w * 0.5; p[k] += (g.x + ox - p[k]) * s; p[k + 1] += (g.y + oy - p[k + 1]) * s; p[k + 2] += (g.z - p[k + 2]) * s;
    }
  }
  link(a, b, r, s) {
    const p = this.p, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], d = Math.hypot(x, y, z) || 1e-6, f = (d - r) / d * 0.5 * s;
    p[a] += x * f; p[a + 1] += y * f; p[a + 2] += z * f; p[b] -= x * f; p[b + 1] -= y * f; p[b + 2] -= z * f;
  }
  lengths() {
    const { dx, dy } = this, dg = Math.hypot(dx, dy);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const a = (j * NX + i) * 3;
      if (i < NX - 1) this.link(a, a + 3, dx, 1);
      if (j < NY - 1) { this.link(a, a + NX * 3, dy, 1); if (i < NX - 1) { this.link(a, a + NX * 3 + 3, dg, 0.8); this.link(a + 3, a + NX * 3, dg, 0.8); } }
    }
    // whole-length ties, so a tug travels at once instead of stretching like rubber
    for (let i = 0; i < NX; i++) for (let j = 0; j + 6 < NY; j += 3) { const a = (j * NX + i) * 3, b = a + 18 * NX, p = this.p; if (Math.hypot(p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]) > dy * 6) this.link(a, b, dy * 6, 1); }
  }
  // Signed bending: each point wants to sit a set distance off the line between its neighbours, so the curl has a side.
  bend() {
    const { p, dy } = this;
    for (let j = 1; j < NY - 1; j++) {
      const l = (j * NX) * 3, r = l + (NX - 1) * 3, up = l - NX * 3, dn = l + NX * 3;
      const ux = p[r] - p[l], uy = p[r + 1] - p[l + 1], uz = p[r + 2] - p[l + 2], wx = p[up] - p[dn], wy = p[up + 1] - p[dn + 1], wz = p[up + 2] - p[dn + 2];
      let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const m = Math.hypot(nx, ny, nz) || 1; nx /= m; ny /= m; nz /= m;
      const t = j / (NY - 1), h = -this.curl * (0.1 + 16 * Math.max(0, t - 0.45) ** 2 * (1 + t)) * dy * dy * 0.5, s = 0.3;
      for (let i = 0; i < NX; i++) {
        const b = l + i * 3, a = b - NX * 3, c = b + NX * 3;
        const ex = (p[a] + p[c]) * 0.5 + nx * h - p[b], ey = (p[a + 1] + p[c + 1]) * 0.5 + ny * h - p[b + 1], ez = (p[a + 2] + p[c + 2]) * 0.5 + nz * h - p[b + 2];
        p[b] += ex * s; p[b + 1] += ey * s; p[b + 2] += ez * s;
        const f = s * 0.5; p[a] -= ex * f; p[a + 1] -= ey * f; p[a + 2] -= ez * f; p[c] -= ex * f; p[c + 1] -= ey * f; p[c + 2] -= ez * f;
      }
    }
    for (let j = 0; j < NY; j++) for (let i = 1; i < NX - 1; i++) {
      const b = (j * NX + i) * 3, a = b - 3, c = b + 3, s = 0.3;
      for (let d = 0; d < 3; d++) { const e = (p[a + d] + p[c + d]) * 0.5 - p[b + d]; p[b + d] += e * s; p[a + d] -= e * s * 0.5; p[c + d] -= e * s * 0.5; }
    }
  }
  take(x, y, z) {
    const p = this.p, pts = [];
    for (let k = 0; k < this.n * 3; k += 3) { const d = Math.hypot(p[k] - x, p[k + 1] - y); if (d < 0.2) pts.push([k, 1 - d / 0.24, p[k] - x, p[k + 1] - y]); }
    this.grab = { x, y, z, pts };
  }
  low() { let y = -9; for (let k = 1; k < this.n * 3; k += 3) y = Math.max(y, this.p[k]); return y; }
}
