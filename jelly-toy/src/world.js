/* The world on the other side of the jelly: a small toy town. A bakery on one side, a street from a K-drama on the other,
   jelly hills behind. Everything springs out of the ground when the guide lands. */
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { tactile, foliage } from './craft.js';
import { ease, clamp, mix, vec } from './guide.js';

const C = c => new T.Color(c), E = new T.Euler(), Q = new T.Quaternion(), M = new T.Matrix4(), S = vec(), P = vec();
/* how the light looks: day, rainy evening, golden hour */
const LOOK = {
  day: { top: '#6fbdea', mid: '#c4e6f4', low: '#fff0da', sun: '#fff1da', si: 2.0, env: .62, lamp: 0, grey: 0 },
  dusk: { top: '#262c54', mid: '#5c5f95', low: '#e79a7d', sun: '#93a7ea', si: 1.05, env: .60, lamp: 1, grey: 1 },
  night: { top: '#12163a', mid: '#333a72', low: '#8b6c9f', sun: '#93a4ff', si: 1.05, env: .50, lamp: 0, grey: 1 },
  gold: { top: '#7fb6dc', mid: '#ffd9a6', low: '#fff1d6', sun: '#ffdca8', si: 2.0, env: .74, lamp: .35, grey: 0 },
};
for (const k in LOOK) for (const n of ['top', 'mid', 'low', 'sun']) LOOK[k][n] = C(LOOK[k][n]);

/* collects simple shapes and turns them into one mesh per material */
class Kit {
  constructor(mats) { this.m = mats; this.g = new Map(); }
  add(mat, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) { const g = geo.index ? geo.toNonIndexed() : geo.clone(); for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal') g.deleteAttribute(n); g.applyMatrix4(M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(sx, sy, sz))); if (!this.g.has(mat)) this.g.set(mat, []); this.g.get(mat).push(g); return this; }
  box(mat, w, h, d, x, y, z, r = .06, rx = 0, ry = 0, rz = 0) { return this.add(mat, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), x, y, z, rx, ry, rz); }
  rod(mat, r, h, x, y, z, rx = 0, rz = 0, r2 = r) { return this.add(mat, new T.CylinderGeometry(r2, r, h, 20), x, y, z, rx, 0, rz); }
  ball(mat, r, x, y, z, sy = 1) { return this.add(mat, new T.SphereGeometry(r, r > 4 ? 90 : 26, r > 4 ? 60 : 18), x, y, z, 0, 0, 0, 1, sy, 1); }
  tube(mat, pts, r) { return this.add(mat, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => vec(...p))), 30, r, 10)); }
  build(cast = true) { const o = new T.Group(); for (const [m, l] of this.g) { const mesh = new T.Mesh(mergeGeometries(l), this.m[m]); mesh.castShadow = cast && !/glow|pane|flat/.test(m); mesh.receiveShadow = !/glow|flat/.test(m); o.add(mesh); } return o; }
}

export class World {
  constructor(scene, parts, kinds) {
    const w = this.root = new T.Group(); w.visible = false; scene.add(w); this.pops = []; this.now = { top: C('#fff'), mid: C('#fff'), low: C('#fff'), sun: C('#fff'), si: 1, env: 1, lamp: 0, grey: 0 }; this.set('day', true); this.focus = 0; this.gap = 4.6; this.hot = -1; this.born = 0; this.puffT = 0; this.flap = 0; this.hub = 1; this.jolt = 0;
    const m = (c, r = .7, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: r, ...o }), g = (c) => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .25, roughness: .6 });
    const mats = this.mats = { wall: m('#fff4e2', .8), white: m('#ffffff', .6), orange: m('#f47a2b', .5), wood: m('#9a5a30', .65), dark: m('#2b2c33', .5), stone: m('#d9cbb8', .9), roof: m('#d9602a', .7), blush: m('#f6c9a8', .8), slate: m('#7d8aa5', .8), sand: m('#ecd3ae', .85), leaf: m('#f8b92e', .75), leaf2: m('#f39a25', .75), hill: m('#fb8a3c', .45), hill2: m('#fdab5c', .5), hill3: m('#fbc78d', .6), glow: g('#ffd187'), pane: g('#ffe2ae'), flat: m('#ffffff', .95), cloud: m('#ffffff', 1, { emissive: '#ffffff', emissiveIntensity: .32 }), storm: m('#8b95ad', 1, { emissive: '#8b95ad', emissiveIntensity: .22 }), wet: new T.MeshPhysicalMaterial({ color: '#9fb0cf', roughness: .08, clearcoat: 1, transparent: true, opacity: 0, depthWrite: false }), glass: new T.MeshPhysicalMaterial({ color: '#dff1f7', roughness: .05, transparent: true, opacity: .32, depthWrite: false }) };
    for (const [n, k, a, b, c, d] of [['wall', 'brick', 3.4, .030, .16, .1], ['blush', 'clay', 9, .03, .10, .2], ['sand', 'brick', 3.0, .034, .20, .1], ['slate', 'brick', 3.2, .034, .18, .1], ['wood', 'wood', 4, .025, .30, .2], ['orange', 'clay', 14, .010, .08, .2], ['white', 'clay', 14, .010, .05, .2], ['stone', 'clay', 7, .05, .16, .2], ['hill', 'clay', 1.4, .30, .22, .1], ['hill2', 'clay', 1.0, .35, .20, .1], ['hill3', 'clay', .8, .4, .16, .1], ['cloud', 'clay', 2.4, .10, .02, 0], ['dark', 'clay', 20, .008, .1, .2]]) tactile(mats[n], k, a, b, c, d);
    // sky
    this.sky = new T.Mesh(new T.SphereGeometry(300, 32, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, uniforms: { a: { value: this.now.top }, b: { value: this.now.mid }, c: { value: this.now.low }, s: { value: 1 } }, vertexShader: 'varying vec4 p;void main(){p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p;}', fragmentShader: 'uniform vec3 a,b,c;uniform float s;varying vec4 p;void main(){float y=p.y/p.w*.5+.5;vec3 k=mix(c,b,smoothstep(.30,.62,y));k=mix(k,a,smoothstep(.55,1.12,y));gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}' })); this.sky.renderOrder = -10; this.sky.frustumCulled = false; w.add(this.sky);
    // ground, plaza, hills
    this.far = new T.Group(); w.add(this.far); const ground = new T.Mesh(new T.CircleGeometry(120, 64), this.gm = tactile(m('#f6e3c6', .95), 'clay', 3.2, .05, .14, .1)); ground.rotation.x = -Math.PI / 2; ground.position.y = -.02; ground.receiveShadow = true; w.add(ground);
    const pl = new T.Mesh(new T.CircleGeometry(1, 72), tactile(m('#f3d7b0', .9), 'tile', 8.2, .0016, .12, .15)); pl.rotation.x = -Math.PI / 2; pl.scale.set(7.4, 4.6, 1); pl.position.set(0, .002, .4); pl.receiveShadow = true; this.plaza = pl; w.add(pl);
    for (const [k, x, y, z, r, sy] of [['hill3', -30, -4, -58, 20, .85], ['hill3', 8, -5, -62, 25, .72], ['hill3', 42, -4, -58, 19, .8], ['hill2', -15, -3, -42, 13, .85], ['hill2', 20, -3.5, -44, 15, .80], ['hill2', 46, -3, -42, 12, .8], ['hill2', -44, -3, -42, 13, .8], ['hill', -27, -2.4, -31, 8, .9], ['hill', 5, -3.4, -33, 9, .74], ['hill', 32, -2.4, -31, 8.5, .86]]) { const h = new Kit(mats).ball(k, r, 0, 0, 0, sy).build(false); h.position.set(x, y, z); this.far.add(h); this.pop(h, .16 + Math.abs(x) * .008, y); }
    // little trees, all over
    const lm = new T.MeshStandardMaterial({ color: '#ffffff', roughness: .62, side: T.DoubleSide }), tone = { leaf: ['#ffc02e', '#f8a91c', '#ffd45a', '#eb9a1a'], leaf2: ['#f58a1f', '#ee7414', '#ffa63d', '#e0660f'] }; mats.leaf.color.set('#b9780f'); mats.leaf2.color.set('#a84d0c');
    const tree = (x, z, s, k) => { const b = [[0, 2.12, 0, .95], [-.62, 1.72, .15, .68], [.62, 1.80, .1, .66], [.15, 2.80, .05, .55]], q = new Kit(mats).tube('wood', [[0, 0, 0], [.04, .7, 0], [-.03, 1.4, .02], [0, 2.1, 0]], .12).tube('wood', [[0, 1.0, 0], [-.25, 1.35, .08], [-.6, 1.7, .15]], .06).tube('wood', [[0, 1.1, 0], [.28, 1.45, .06], [.6, 1.8, .1]], .06).ball('wood', .20, 0, .02, 0, .5); for (const [X, Y, Z, r] of b) q.ball(k, r * .86, X, Y, Z, .92); const t = q.build(); t.add(foliage(b, 620, lm, tone[k])); t.position.set(x, 0, z); t.scale.setScalar(s); t.rotation.y = x; return t; };
    for (const [x, z, s, i] of [[-13, -13, 1.35, 0], [-9.4, -15, 1.2, 1], [-1.2, -15, 1.3, 0], [1.6, -12.5, 1.0, 1], [9.2, -15, 1.3, 0], [13.5, -13, 1.2, 1], [-18, -11, 1.4, 1], [18.5, -12, 1.4, 0], [24, -14, 1.3, 1], [-24, -14, 1.3, 0]]) { const t = tree(x, z, s, i ? 'leaf2' : 'leaf'); this.far.add(t); this.pop(t, .10 + Math.abs(x) * .02); }
    this.sets = [this.bakery(mats, parts, kinds), this.street(mats, tree)]; for (const s of this.sets) w.add(s);
    // clouds: some on the way down, some over the town
    this.clouds = []; const cg = (k, s) => { const o = new Kit(mats).ball(k, 1.0, 0, 0, 0, .78).ball(k, .72, -1.02, -.14, .1, .78).ball(k, .80, .98, -.10, 0, .78).ball(k, .50, 1.72, -.24, .1, .8).ball(k, .46, -1.72, -.28, 0, .8).ball(k, .62, .35, .42, -.1, .9).build(false); o.scale.setScalar(s); return o; };
    for (const [x, y, z, s] of [[-9, 10.5, -30, 1.7], [12, 12.2, -34, 2.1], [1, 14.5, -40, 1.5], [-22, 13, -36, 2], [26, 10, -32, 1.8], [-5.2, 13, -7, 1.2], [5.6, 16, -9, 1.6], [-6.4, 19.5, -8, 1.8], [2.2, 22, -12, 1.4], [6.8, 24.5, -6, 1.2], [-3.4, 27, -9, 1.7], [4.4, 30.5, -10, 1.8], [-7.2, 32, -8, 1.3], [.5, 35.5, -12, 2.0], [-2.6, 17.4, 4.2, .62], [3.0, 25.6, 4.4, .7]]) { const c = cg('cloud', s); c.position.set(x, y, z); w.add(c); this.clouds.push({ m: c, x, z, d: .12 + Math.random() * .2 }); }
    // air rushing past on the way down
    this.air = new T.InstancedMesh(new T.CylinderGeometry(.018, .018, 1, 5), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .75 }), 18); this.air.frustumCulled = false; this.air.visible = false; w.add(this.air); this.ad = Array.from({ length: 18 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (.24 + Math.random() * .8), y: Math.random(), z: Math.random() * 5 - 3, v: .9 + Math.random() * .8, l: 1 + Math.random() * 1.8 }));
    // birds on the bakery roof
    this.birds = [0, 1, 2, 3, 4].map(i => { const b = new Kit(mats).ball('white', .15, 0, 0, 0, .82).ball('white', .10, .13, .11, 0).add('orange', new T.ConeGeometry(.035, .10, 8), .25, .11, 0, 0, 0, -Math.PI / 2).build(), wg = [-1, 1].map(k => { const o = new T.Mesh(new T.SphereGeometry(.13, 12, 8), mats.white); o.scale.set(.8, .16, 1.2); o.geometry.translate(0, 0, k * .09); b.add(o); return o; }); this.sets[0].add(b); return { b, wg, x: [-2.3, -1.75, 1.3, 1.8, 2.35][i], y: 4.02, z: .75, s: i % 2 ? 1 : -1, up: 9, d: Math.random() * .25 }; });
    // smoke from the chimney, dust where he lands
    const soft = new T.MeshStandardMaterial({ color: '#fff6ea', roughness: 1, transparent: true, opacity: .78, depthWrite: false }); soft.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a *= smoothstep(.05, .95, abs(dot(normal, normalize(vViewPosition))));\n#include <opaque_fragment>'); };
    this.puff = Array.from({ length: 16 }, () => { const o = new T.Mesh(new T.SphereGeometry(1, 20, 14), soft); o.visible = false; w.add(o); return { o, a: 9 }; });
  }
  pop(o, wait, y = 0) { this.pops.push({ o, wait, y: o.position.y, sx: o.scale.x, k: 1, v: 0, low: y }); }
  bakery(m, parts, kinds) {
    const g = new T.Group(), k = new Kit(m); k.box('wall', 5.6, 3.7, 2.7, 0, 1.85, 0, .16).box('stone', 5.75, .34, 2.85, 0, .17, 0, .08).box('blush', 5.9, .26, 3.0, 0, 3.78, 0, .1);
    k.box('wood', 3.1, 1.92, .16, -.95, 1.50, 1.34, .08).box('pane', 2.86, 1.68, .10, -.95, 1.50, 1.40, .05); for (const y of [.98, 1.62]) k.box('wood', 2.84, .06, .40, -.95, y, 1.58, .03);
    k.box('orange', 1.22, 2.24, .16, 1.72, 1.28, 1.34, .1).add('pane', new T.CylinderGeometry(.34, .34, .1, 32), 1.72, 1.72, 1.42, Math.PI / 2).ball('white', .07, 2.14, 1.18, 1.48).box('stone', 1.6, .16, .6, 1.72, .08, 1.75, .06);
    for (let i = 0; i < 10; i++) { const x = -2.565 + i * .57, c = i % 2 ? 'white' : 'orange'; k.box(c, .575, .07, 1.05, x, 2.94, 1.72, .03, .42).add(c, new T.CylinderGeometry(.2875, .2875, .07, 22), x, 2.70, 2.23, Math.PI / 2 - .05); }
    k.box('blush', .66, 1.3, .66, 1.75, 4.4, -.3, .08).box('stone', .82, .2, .82, 1.75, 5.05, -.3, .07); k.box('wood', 1.0, .5, .7, -3.35, .28, 1.75, .06).box('wood', .06, 1.0, .06, 3.28, .5, 1.95, .02).box('dark', .78, .62, .07, 3.28, 1.0, 1.98, .04).tube('white', [[3.05, .92, 2.03], [3.2, 1.12, 2.03], [3.36, 1.12, 2.03], [3.5, .92, 2.03]], .02);
    const b = k.build(); g.add(b); this.aw = b; const put = (n, x, y, z, s, rx = 0, ry = 0, rz = 0) => { const o = parts[n].clone(); o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.set(rx, ry, rz); g.add(o); return o; };
    this.loaves = [['batard', -1.9, 1.02, 1.62, .34], ['croissant', -.98, 1.02, 1.62, .36], ['bun', -.05, 1.02, 1.62, .40], ['toast', -1.85, 1.66, 1.62, .38], ['bun', -.98, 1.66, 1.62, .38], ['croissant', -.06, 1.66, 1.62, .34]].map(a => { const o = put(...a); o.userData.y = a[2]; return o; });
    for (let i = 0; i < 3; i++) this.pop(put('baguette', -3.58 + i * .24, .92, 1.75, .42, 0, 0, 1.30 + i * .14), .2 + i * .05); this.sign = put('croissant', -.6, 4.12, .4, 1.45, .18, 0, .0); g.traverse(o => { if (o.isMesh && !o.material.name) o.receiveShadow = o.receiveShadow; }); this.pop(b, .02); for (const o of [...this.loaves]) this.pop(o, .30 + Math.random() * .15); this.pop(this.sign, .36); return g;
  }
  street(m, tree) {
    const g = new T.Group(), back = new Kit(m), lit = (x, y, z, k) => { back.box('white', .50, .64, .10, x, y, z, .03).box(k ? 'pane' : 'dark', .38, .52, .07, x, y, z + .035, .02).box('white', .38, .035, .05, x, y + .02, z + .07, .01).box('white', .035, .52, .05, x, y, z + .07, .01).box('stone', .60, .07, .20, x, y - .36, z + .05, .02); };
    [['slate', -4.5, 2.6, 4.6, -3.6], ['blush', -1.7, 2.5, 3.5, -3.3], ['sand', 1.1, 2.6, 5.2, -3.8], ['slate', 3.9, 2.5, 3.9, -3.4]].forEach(([c, x, w, h, z], n) => {
      const f = z + .80; back.box(c, w, h, 1.6, x, h / 2, z, .05).box('stone', w + .10, .26, 1.72, x, .13, z, .04).box('white', w + .20, .13, 1.80, x, h + .02, z, .04).box('white', w + .08, .10, 1.68, x, h - .22, z, .03); for (const d of [-1, 1]) back.box('stone', .16, h - .3, .06, x + d * (w / 2 - .10), h / 2, f + .01, .02);
      for (let i = 0; i < 3; i++) for (let j = 0; j < Math.floor(h / 1.05) - 1; j++) lit(x + (i - 1) * .70, 1.62 + j * .98, f, (i * 5 + j * 3 + n) % 4);
      back.box('wood', .56, .98, .10, x + (n % 2 ? .62 : -.62), .60, f, .04).ball('white', .035, x + (n % 2 ? .44 : -.44), .58, f + .07).box('orange', .82, .06, .40, x + (n % 2 ? .62 : -.62), 1.17, f + .16, .02, .25);
      if (n === 0) back.rod('stone', .34, .62, x + .5, h + .58, z).add('dark', new T.ConeGeometry(.42, .28, 28), x + .5, h + 1.03, z).rod('dark', .025, .5, x + .28, h + .2, z).rod('dark', .025, .5, x + .72, h + .2, z); if (n === 1) back.box('blush', .34, .7, .34, x - .6, h + .4, z, .04).box('stone', .44, .10, .44, x - .6, h + .76, z, .03); if (n === 2) { back.rod('dark', .02, 1.1, x - .5, h + .6, z); for (const q of [.55, .78, 1.0]) back.rod('dark', .014, .44, x - .5, h + q, z, 0, Math.PI / 2); back.box('stone', .7, .42, .5, x + .55, h + .28, z, .05); } if (n === 3) back.box('stone', .46, .34, .30, x + .72, 2.12, f + .14, .04).add('dark', new T.TorusGeometry(.11, .015, 8, 24), x + .72, 2.12, f + .30); });
    const b = back.build(); g.add(b); this.pop(b, .06);
    const s = new Kit(m); const X = -1.35; s.box('dark', .10, 2.7, .10, -3.0, 1.35, -.7, .03).box('dark', .10, 2.7, .10, -.55, 1.35, -.7, .03).box('orange', 2.95, .16, 1.35, -1.78, 2.74, -.45, .07).box('glass', 2.36, 1.7, .05, -1.78, 1.55, -.74, .02).box('wood', 1.9, .12, .50, -1.78, .62, -.42, .05).box('dark', .10, .6, .4, -2.5, .3, -.42, .02).box('dark', .10, .6, .4, -1.06, .3, -.42, .02); s.rod('dark', .045, 2.5, .22, 1.25, -.3).add('orange', new T.CylinderGeometry(.34, .34, .08, 32), .22, 2.55, -.26, Math.PI / 2).add('white', new T.CylinderGeometry(.24, .24, .09, 32), .22, 2.55, -.255, Math.PI / 2);
    const stop = s.build(); stop.position.x = X; g.add(stop); this.pop(stop, .16);
    const l = new Kit(m).rod('dark', .16, .24, 2.35, .12, -.2, 0, 0, .12).tube('dark', [[2.35, .1, -.2], [2.35, 2.6, -.2], [2.32, 3.75, -.2], [2.0, 4.12, -.2], [1.62, 4.0, -.2]], .06).add('dark', new T.ConeGeometry(.34, .30, 24, 1, true), 1.6, 3.90, -.2).build(), bulb = new T.Mesh(new T.SphereGeometry(.19, 20, 14), new T.MeshBasicMaterial({ color: '#ffe6b0' })); bulb.position.set(1.6, 3.76, -.2); l.add(bulb); l.position.x = -6.55; g.add(l); this.lampO = l; this.bulb = bulb; this.pop(l, .24); this.lamp = new T.PointLight('#ffc67a', 0, 14, 1.4); this.lamp.position.set(-4.95, 3.5, .5); g.add(this.lamp);
    { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'), r = q.createRadialGradient(64, 64, 2, 64, 64, 64); r.addColorStop(0, 'rgba(255,214,140,.95)'); r.addColorStop(.35, 'rgba(255,196,110,.32)'); r.addColorStop(1, 'rgba(255,180,90,0)'); q.fillStyle = r; q.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; this.halo = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0 })); this.halo.scale.setScalar(4.2); this.halo.position.copy(bulb.position); this.halo.position.x -= 6.55; g.add(this.halo); }
    for (const [x, z, q, i] of [[6.3, -1.6, 1.12, 0], [-6.6, -1.7, 1.05, 1]]) { const t = tree(x, z, q, i ? 'leaf2' : 'leaf'); g.add(t); this.pop(t, .30 + i * .1); }
    const wl = new Kit(m); for (let i = 0; i < 7; i++) wl.box('flat', .62, .02, 2.1, -3.1 + i * 1.04, .012, 2.0, .008); const z = wl.build(false); g.add(z); this.cross = z; this.pop(z, .12); for (const [x, y, a, c] of [[-2.6, 3.2, .9, .34], [1.7, .75, 1.1, .3], [3.6, 2.9, .8, .3], [-4.4, 1.2, .7, .26]]) { const p = new T.Mesh(new T.CircleGeometry(1, 40), m.wet); p.rotation.x = -Math.PI / 2; p.scale.set(a, c, 1); p.position.set(x, .016, y); g.add(p); } return g;
  }
  set(name, hard) { this.look = LOOK[name]; if (hard) this.lerp(1); }
  lerp(k) { const n = this.now, l = this.look; for (const c of ['top', 'mid', 'low', 'sun']) n[c].lerp(l[c], k); for (const c of ['si', 'env', 'lamp', 'grey']) n[c] += (l[c] - n[c]) * k; }
  /* k: how fast he is falling, 0 to 1 */
  rush(dt, y, half, tall, k) { this.air.visible = k > .02; if (!this.air.visible) return; this.ad.forEach((d, i) => { d.y = (d.y + d.v * dt * 1.5) % 1; const f = Math.sin(d.y * Math.PI) * k; M.makeScale(f, d.l * f + .001, f).setPosition(d.x * half, y + (d.y - .5) * tall * 1.3, d.z); this.air.setMatrixAt(i, M); }); this.air.instanceMatrix.needsUpdate = true; }
  /* everything folds away, so it can spring up when he lands */
  fold() { for (const p of this.pops) { p.k = 0; p.v = 0; } this.born = -1; for (const b of this.birds) { b.up = 9; } }
  grow() { this.born = 0; for (const b of this.birds) b.up = -b.d - .35; }
  full() { for (const p of this.pops) { p.k = 1; p.v = 0; } this.born = 9; }
  dust(x, y, z, n, sp) { for (const p of this.puff) { if (!n) break; if (p.a < 1.1) continue; n--; const a = n * 1.7 + Math.random(); Object.assign(p, { a: 0, x, y, z, vx: Math.cos(a) * sp, vy: .5 + Math.random() * .7, vz: Math.sin(a) * sp * .5, r: .20 + Math.random() * .20, up: 0 }); } }
  smoke(big) { const s = this.sets[0], p = this.puff.find(p => p.a > 1.1); if (p) Object.assign(p, { a: 0, x: s.position.x + 1.75 * s.scale.x, y: 5.25 * s.scale.x, z: s.position.z - .3, vx: .3, vy: big ? 2.6 : 1.1, vz: 0, r: big ? .42 : .26, up: 1 }); if (big) this.jolt = 1; }
  tick(dt, clock, half, calm) {
    if (!this.root.visible) return; this.lerp(1 - Math.exp(-dt * 1.7)); const n = this.now, m = this.mats; this.sky.position.y = 0;
    if (this.born >= 0 && this.born < 3) { this.born += dt; for (const p of this.pops) if (this.born > p.wait) { p.v += ((1 - p.k) * 210 - p.v * 13) * dt; p.k += p.v * dt; } }
    for (const p of this.pops) { const k = Math.max(.001, p.k); p.o.scale.set(p.sx * mix(k, 1, .35) * (k < .02 ? 0.001 : 1), p.sx * k, p.sx * mix(k, 1, .35) * (k < .02 ? .001 : 1)); p.o.visible = p.k > .01; }
    // where things stand: both places in view while you choose, one of them alone while you play
    const wide = clamp((half - 3.6) / 3.4), near = mix(half * .57, 4.75, wide), G = mix(17, near, this.hub), sc = mix(1, mix(.46, .86, wide), this.hub), z = mix(-4.2, mix(-6.2, -4.6, wide), this.hub); this.gap = G; this.sc = sc; this.sets.forEach((s, i) => { s.position.set((i ? 1 : -1) * G - this.focus * G, 0, z); s.scale.setScalar(sc); }); this.far.position.x = -this.focus * 3.2; this.plaza.position.x = -this.focus * G * .55; this.plaza.material.opacity = 1; this.cross.visible = this.cross.visible && this.hub < .6;
    const h = i => this.hot === i && !calm ? 1 : 0; this.aw.rotation.z = Math.sin(clock * 13) * .012 * h(0); this.loaves.forEach((o, i) => { o.position.y = o.userData.y + Math.abs(Math.sin(clock * 6.5 + i * .8)) * .16 * h(0); }); this.sign.rotation.z = Math.sin(clock * (h(0) ? 7 : 1.4)) * (h(0) ? .10 : .03);
    this.jolt *= Math.exp(-dt * 7); this.aw.position.y = -this.jolt * .08; this.puffT -= dt; if (this.puffT < 0 && this.born > .8 && this.hub > .5) { this.puffT = h(0) ? .45 : 1.5; this.smoke(false); }
    // lamps, wet ground, colours of the evening
    const fl = (h(1) || this.flick > 0) && Math.sin(clock * 23) + Math.sin(clock * 37) > .2 ? 1 : h(1) * .4, lamp = this.flick > 0 ? fl : Math.max(n.lamp, fl * .8); this.flick = Math.max(0, (this.flick || 0) - dt); this.lamp.intensity = lamp * 13; this.halo.material.opacity = lamp * .9 * clamp(this.pops.length ? 1 : 0); this.bulb.material.color.setRGB(1, .86 + lamp * .1, .62 + lamp * .1); m.glow.emissiveIntensity = .2 + n.lamp * .9; m.pane.emissiveIntensity = .16 + n.lamp * .95; m.wet.opacity = n.grey * .62; m.cloud.emissiveIntensity = .32 * (1 - n.grey * .75); m.cloud.color.setScalar(1 - n.grey * .35); this.gm.color.setRGB(mix(.80, .46, n.grey), mix(.57, .44, n.grey), mix(.34, .56, n.grey));
    for (const c of this.clouds) { c.m.position.x = c.x + Math.sin(clock * c.d + c.x) * .8 - (c.m.position.y < 15.5 && c.z < -25 ? this.focus * 1.6 : 0); }
    for (const b of this.birds) { b.up += dt; const a = b.up; if (a < 0) { b.b.position.set(b.x, b.y - 4 * (1 - Math.min(1, this.pops[0].k)), b.z); b.b.visible = this.pops[10] && this.born > .25; b.b.rotation.set(0, b.s > 0 ? 0 : Math.PI, 0); b.wg.forEach(w => { w.rotation.x = 0; }); } else if (a < 3.2) { b.b.visible = true; b.b.position.set(b.x + b.s * a * a * .9 + b.s * a, b.y + a * 2.6, b.z + a * .8); const f = Math.sin(a * 26) * .9; b.wg[0].rotation.x = f; b.wg[1].rotation.x = -f; } else b.b.visible = false; }
    for (const p of this.puff) { p.a += dt; const k = p.a / 1.1; p.o.visible = k < 1; if (k >= 1) continue; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (!p.up) { p.vx *= Math.exp(-dt * 3); p.vz *= Math.exp(-dt * 3); } p.o.position.set(p.x, p.y, p.z); p.o.scale.setScalar(p.r * (.5 + 1.1 * ease(k * 1.6)) * (1 - ease((k - .5) / .5)) + .001); }
  }
}

/* the inside of the jelly: an orange flood that opens from one point, fills the picture, and opens again on the other side */
export function flood() {
  const u = { cover: { value: 0 }, hole: { value: 0 }, at: { value: new T.Vector2() }, asp: { value: 1 }, t: { value: 0 } };
  const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: 'varying vec4 k;void main(){k=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=k;}', fragmentShader: `uniform float cover,hole,asp,t;uniform vec2 at;varying vec4 k;
    float edge(vec2 p,float r,float g){float a=atan(p.y,p.x);float w=.050*sin(a*3.+t*3.1+g)+.034*sin(a*5.-t*4.3)+.020*sin(a*9.+t*6.);return length(p)-r*(1.+w*1.6);}
    void main(){vec2 v=k.xy/k.w;vec2 p=(v-at)*vec2(asp,1.);float R=sqrt(asp*asp+1.)*2.3;float d=edge(p,cover*R,0.),h=edge(p,hole*R,2.);float px=.006;float a=(1.-smoothstep(-px,px,d));if(hole>0.)a*=smoothstep(-px,px,h);if(a<.003)discard;
      vec2 q=v*vec2(asp,1.);float y=v.y*.5+.5;vec3 c=mix(vec3(1.,.30,.055),vec3(1.,.55,.17),smoothstep(0.,1.,y));
      float s=sin(q.x*2.1+sin(q.y*2.6-t*1.1)*1.2+t*.7)*sin(q.y*1.7+sin(q.x*1.9+t*.9)*1.1);c+=vec3(.0,.10,.05)*s;c+=vec3(.05,.22,.12)*(1.-smoothstep(0.,1.1,length(q-vec2(-.35*asp,.55))));
      for(int i=0;i<16;i++){float f=float(i);float r=.018+.040*fract(f*.37);vec2 b=vec2((fract(f*.618)*2.-1.)*asp+sin(t*1.6+f)*.05,fract(f*.271+t*(.22+.25*fract(f*.53)))*2.6-1.3);float l=length(q-b)/r;c+=vec3(.10,.30,.20)*((1.-smoothstep(.86,1.,l))*.35+(1.-smoothstep(0.,.16,abs(l-.88)))*.6)+vec3(.5)*(1.-smoothstep(0.,.26,length((q-b)/r-vec2(-.35,.38))));}
      float e=min(-d,hole>0.?h:9.);c=mix(c,vec3(1.,.66,.28),(1.-smoothstep(0.,.16,e))*.75);c+=vec3(.55,.5,.42)*(1.-smoothstep(.012,.030,abs(e-.045)));gl_FragColor=vec4(c,a*mix(.90,1.,smoothstep(.0,.09,e)));
      #include <colorspace_fragment>
    }` })); m.renderOrder = 6; m.frustumCulled = false; m.visible = false; return m;
}
