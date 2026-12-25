/* Small geometry kit for the comic world: every builder returns {p, n, i} (positions, normals, indices), y is up. */
export const TAU = Math.PI * 2;

/* ---- column-major 4x4 matrices ---- */
export const M = {
  id: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  mul(a, b) {
    const o = new Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  },
  t: (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1],
  s: (x, y = x, z = x) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1],
  rx(a) { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; },
  ry(a) { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; },
  rz(a) { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; },
  all: (...m) => m.reduce(M.mul),
  persp(fovy, aspect, n, f) { const k = 1 / Math.tan(fovy / 2); return [k / aspect, 0, 0, 0, 0, k, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]; },
  ortho: (w, h, n, f) => [1 / w, 0, 0, 0, 0, 1 / h, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1],
  look(eye, at, up = [0, 1, 0]) {
    const z = norm(sub(eye, at)), x = norm(cross(up, z)), y = cross(z, x);
    return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1];
  },
  // inverse of a rotation + translation
  rigidInv(m) { const r = [m[0], m[4], m[8], 0, m[1], m[5], m[9], 0, m[2], m[6], m[10], 0, 0, 0, 0, 1]; return M.mul(r, M.t(-m[12], -m[13], -m[14])); },
  pt: (m, v, w = 1) => [0, 1, 2, 3].map(r => m[r] * v[0] + m[4 + r] * v[1] + m[8 + r] * v[2] + m[12 + r] * w)
};
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);

const make = () => ({ p: [], n: [], i: [] });
function grid(nu, nv, fn, out = make()) {
  const base = out.p.length / 3;
  for (let v = 0; v <= nv; v++) for (let u = 0; u <= nu; u++) { const [p, n] = fn(u / nu, v / nv); out.p.push(...p); out.n.push(...n); }
  for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++) { const a = base + v * (nu + 1) + u, b = a + nu + 1; out.i.push(a, a + 1, b + 1, a, b + 1, b); }
  return out;
}
export function merge(...gs) {
  const o = make();
  for (const g of gs) { const b = o.p.length / 3; for (const v of g.p) o.p.push(v); for (const v of g.n) o.n.push(v); for (const v of g.i) o.i.push(v + b); }
  return o;
}
export function move(g, m) {
  const o = { p: [], n: [], i: [...g.i] };
  for (let k = 0; k < g.p.length; k += 3) {
    o.p.push(...M.pt(m, g.p.slice(k, k + 3)).slice(0, 3));
    o.n.push(...norm(M.pt(m, g.n.slice(k, k + 3), 0).slice(0, 3)));
  }
  return o;
}
/* box with rounded edges; r = 0 gives a plain one. Centred on the origin. */
export function box(w, h, d, r = 0) {
  const o = make(), H = [w / 2, h / 2, d / 2], n = r ? 5 : 1;
  for (const [a, b, c] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const s of [1, -1]) {
    grid(n, n, (u, v) => {
      const q = [0, 0, 0], e = t => r ? [-1, -1, -.55, .55, 1, 1][Math.round(t * 5)] : t * 2 - 1;
      // rings of vertices sit on the corner arcs, the middle quad stays flat
      const uu = u, vv = v; q[a] = e(uu) * s; q[b] = e(vv); q[c] = s;
      if (!r) return [[q[0] * H[0], q[1] * H[1], q[2] * H[2]], [0, 1, 2].map(k => k === c ? s : 0)];
      const lay = (t, half) => { const i = Math.round(t * 5); return [-half, -half + r * .3, -half + r, half - r, half - r * .3, half][i]; };
      const p = [0, 0, 0]; p[a] = lay(uu, H[a]) * s; p[b] = lay(vv, H[b]); p[c] = s * H[c];
      const inner = p.map((x, k) => Math.max(-H[k] + r, Math.min(H[k] - r, x))), nn = norm(sub(p, inner));
      return [add(inner, nn, r), nn];
    }, o);
  }
  return o;
}
/* soft ellipsoid; p > 2 squares it off; fn may push the unit direction around */
export function ball(rx, ry = rx, rz = rx, p = 2, seg = 28, fn) {
  const at = (u, v) => {
    const a = u * TAU, b = (v - .5) * Math.PI; let d = [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)];
    if (p !== 2) { const k = (Math.abs(d[0]) ** p + Math.abs(d[1]) ** p + Math.abs(d[2]) ** p) ** (-1 / p); d = d.map(x => x * k); }
    if (fn) d = fn(d);
    return [d[0] * rx, d[1] * ry, d[2] * rz];
  };
  return smooth(grid(seg, seg >> 1, (u, v) => [at(u, v), [0, 0, 0]]), seg, seg >> 1);
}
/* normals from the surface itself, welded across the seam */
function smooth(g, nu, nv) {
  const P = k => g.p.slice(k * 3, k * 3 + 3), N = new Array(g.p.length).fill(0);
  for (let t = 0; t < g.i.length; t += 3) { const [a, b, c] = [g.i[t], g.i[t + 1], g.i[t + 2]], n = cross(sub(P(b), P(a)), sub(P(c), P(a))); for (const k of [a, b, c]) for (let e = 0; e < 3; e++) N[k * 3 + e] += n[e]; }
  for (let v = 0; v <= nv; v++) { const a = v * (nu + 1), b = a + nu; for (let e = 0; e < 3; e++) { const s = N[a * 3 + e] + N[b * 3 + e]; N[a * 3 + e] = N[b * 3 + e] = s; } }
  for (const v of [0, nv]) { const s = [0, 0, 0]; for (let u = 0; u <= nu; u++) for (let e = 0; e < 3; e++) s[e] += N[(v * (nu + 1) + u) * 3 + e]; for (let u = 0; u <= nu; u++) for (let e = 0; e < 3; e++) N[(v * (nu + 1) + u) * 3 + e] = s[e]; }
  g.n = []; for (let k = 0; k < N.length; k += 3) g.n.push(...norm(N.slice(k, k + 3)));
  return g;
}
/* turned shape: profile is [[radius, y], ...] from the bottom up; hard = faceted corners */
export function lathe(prof, seg = 28) {
  const o = make();
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, y0] = prof[k], [r1, y1] = prof[k + 1], nr = y1 - y0, ny = r0 - r1, l = Math.hypot(nr, ny) || 1;
    grid(seg, 1, (u, v) => { const a = u * TAU, r = v ? r1 : r0; return [[Math.sin(a) * r, v ? y1 : y0, Math.cos(a) * r], [Math.sin(a) * nr / l, ny / l, Math.cos(a) * nr / l]]; }, o);
  }
  return o;
}
export const cyl = (r, h, seg = 20) => lathe([[0, -h / 2], [r, -h / 2], [r, h / 2], [0, h / 2]], seg);
/* round tube along points; rad may be a function of 0..1; flat squashes the underside */
export function tube(pts, rad, seg = 10, squash = 1) {
  const L = pts.length - 1, f = typeof rad === 'function' ? rad : () => rad, T = pts.map((_, k) => norm(sub(pts[Math.min(L, k + 1)], pts[Math.max(0, k - 1)])));
  let up = Math.abs(T[0][1]) > .9 ? [1, 0, 0] : [0, 1, 0]; const F = T.map(t => { const x = norm(cross(up, t)), y = cross(t, x); up = y; return [x, y]; });
  return smooth(grid(seg, L, (u, v) => { const k = Math.round(v * L), a = u * TAU, r = f(k / L), [x, y] = F[k]; return [add(add(pts[k], x, Math.cos(a) * r), y, Math.sin(a) * r * squash), [0, 0, 0]]; }), seg, L);
}
/* rectangle in the xy plane facing +z */
export const quad = (w, h) => grid(1, 1, (u, v) => [[(u - .5) * w, (v - .5) * h, 0], [0, 0, 1]]);
export const plane = (w, d) => move(quad(w, d), M.rx(-Math.PI / 2));
