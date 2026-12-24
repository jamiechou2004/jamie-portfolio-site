/* Homepage opening (Dec 2026). Black screen, his face, a wind-up, and the glove hits the glass from the inside: the
   screen cracks, bursts towards you, and the homepage is behind it. The guide tumbles out and drops into his capsule.
   About 2.4 s, once per visit; a click, key or scroll goes straight to the hit. ?intro=1 replays it.
   Loaded in <head> so the page never flashes first. Film: assets/guide/smash (26 frames). Styles: smash-intro.css. */
(() => {
  'use strict';
  const root = document.documentElement, KEY = 'jamie-smash', force = new URLSearchParams(location.search).has('intro');
  let seen = false; try { seen = !!sessionStorage.getItem(KEY) || !!sessionStorage.getItem('hf-arrive'); } catch {}
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash || (seen && !force)) return;
  try { sessionStorage.setItem(KEY, '1'); } catch {}
  root.classList.add('si-wait', 'si-on', 'si-away');
  const base = new URL('assets/guide/', document.currentScript.src).href, phone = Math.min(innerWidth, innerHeight) < 600;
  // when each film frame appears, in ms
  const AT = [0, 240, 275, 310, 345, 430, 500, 560, 600, 640, 680, 715, 750, 785, 820, 880, 960, 1030, 1075, 1105, 1130, 1155, 1180, 1200, 1218, 1236];
  const HIT = AT.at(-1), BURST = HIT + 210, FLY = 920, END = BURST + FLY, SKIP_TO = AT[21];
  const load = src => { const i = new Image(); i.src = src; return i.decode().then(() => i); };
  const clean = () => root.classList.remove('si-wait', 'si-on', 'si-away');
  const film = Promise.all(AT.map((_, i) => load(`${base}smash/${phone ? 's' : 'l'}${String(i).padStart(2, '0')}.webp`)));
  const art = new Promise((ok, no) => { Promise.all([film, load(`${base}line/moves.webp`)]).then(r => ok(r[0]), no); setTimeout(no, 3000); });
  const dom = new Promise(ok => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ok, { once: true }) : ok());
  Promise.all([art, dom]).then(([f]) => play(f)).catch(clean);

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, outCubic = t => 1 - (1 - t) ** 3;

  function play(frames) {
    const el = document.createElement('div'); el.className = 'si'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<canvas></canvas><i class="si-guide"></i><canvas></canvas>';
    const [flat, deep] = el.querySelectorAll('canvas'), man = el.querySelector('i');
    const dpr = Math.min(devicePixelRatio || 1, 2); let W = 0, H = 0;
    root.append(el);
    W = el.clientWidth; H = el.clientHeight; // the glass keeps the size it had when it was hit
    for (const c of [flat, deep]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const pen = flat.getContext('2d'); pen.imageSmoothingQuality = 'high';
    const glass = shatter(deep, W, H, dpr);
    const zoom = root.currentCSSZoom || 1, spot = document.querySelector('.hf-avatar .gg-body').getBoundingClientRect(), page = document.body;
    const seat = { left: spot.left / zoom, top: spot.top / zoom, width: spot.width / zoom, height: spot.height / zoom };
    // A tall screen shows all of him; whatever the shape, the glove ends up covering everything.
    const wide = Math.max(W, H) * 1.02, small = W < H ? Math.min(wide, W / .72) : wide;
    const draw = (c, i) => { const z = clamp((i - 18) / 7), s = lerp(small, wide, z * z); c.fillStyle = '#000'; c.fillRect(0, 0, flat.width, flat.height); c.drawImage(frames[i], (W - s) / 2 * dpr, (H - s) / 2 * dpr, s * dpr, s * dpr);
      const foot = (H + s) / 2 * dpr; if (i < 12 && foot < flat.height) { const g = c.createLinearGradient(0, foot - s * dpr * .24, 0, foot); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, foot - s * dpr * .24, flat.width, s * dpr * .25); } };
    let start = 0, extra = 0, shown = -1, state = 0;
    const skip = () => { const t = performance.now() - start + extra; if (start && t < SKIP_TO) extra += SKIP_TO - t; };
    const events = ['pointerdown', 'keydown', 'wheel', 'touchmove']; events.forEach(e => addEventListener(e, skip, { passive: true }));
    const finish = () => { events.forEach(e => removeEventListener(e, skip)); page.style.transform = page.style.transformOrigin = page.style.willChange = ''; el.remove(); clean(); glass.free(); };
    const tick = now => {
      if (!start) start = now;
      const t = now - start + extra;
      if (t < HIT) { let i = AT.length - 1; while (AT[i] > t) i--; if (i !== shown) { draw(pen, i); shown = i; } root.classList.remove('si-wait'); }
      else if (!state) { state = 1; draw(pen, AT.length - 1); glass.texture(flat); flat.style.display = 'none'; root.classList.remove('si-wait'); }
      if (state) {
        const h = t - HIT, b = t - BURST, k = Math.exp(-h / 90) * Math.min(W, H) * .022; // the hit shakes the whole frame
        deep.style.transform = b < 0 ? `translate(${(Math.sin(h * .21) * k).toFixed(1)}px,${(Math.cos(h * .27) * k).toFixed(1)}px) scale(1.03)` : 'scale(1.03)';
        glass.draw(clamp(h / 130), Math.max(0, b) / 1000, clamp((840 - b) / 200));
        if (b >= 0) {
          if (state === 1) { state = 2; page.style.transformOrigin = `50% ${H / 2}px`; page.style.willChange = 'transform'; man.style.visibility = 'visible'; }
          const p = clamp(b / 700); page.style.transform = p < 1 ? `scale(${lerp(.86, 1, 1 - (1 - p) ** 4).toFixed(4)})` : '';
          guide(clamp(b / 860));
          if (state === 2 && b > 870) { state = 3; man.style.visibility = 'hidden'; root.classList.remove('si-away'); }
        }
      }
      if (t < END) requestAnimationFrame(tick); else finish();
    };
    // He comes through the hole behind the pieces, somersaults and lands in the white circle.
    const guide = p => {
      const box = 104, s1 = seat.width / box, big = Math.min(3.4, Math.min(W, H) / 170), x1 = seat.left + seat.width / 2, y1 = seat.top + seat.height * .81875;
      const q = clamp((p - .12) / .88), e = q * q * (3 - 2 * q), x = lerp(W / 2, x1, e), y = lerp(H / 2 + big * 40, y1, e) - Math.sin(Math.PI * q) * H * .16, s = lerp(big * lerp(.55, 1, clamp(p / .14)), s1, outCubic(q) * .55 + e * .45);
      const f = p < .12 ? 63 + 2 : p < .9 ? 23 + 2 + Math.floor((p - .12) / .78 * 18) % 9 : 23 + 11;
      man.style.backgroundPosition = `${f % 12 * 100 / 11}% ${Math.floor(f / 12) * 20}%`;
      man.style.transform = `translate(${x - box / 2}px,${y - box * .81875}px) scale(${x1 < W / 2 ? -s : s},${s})`;
    };
    draw(pen, 0); requestAnimationFrame(tick);
  }

  /* The glass: pieces cut along rings and spokes around the hit, moved entirely on the GPU. */
  function shatter(canvas, W, H, dpr) {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) throw new Error('no webgl2');
    let seed = 7; const rnd = (a = 0, b = 1) => { seed = seed * 16807 % 2147483647; return a + (b - a) * seed / 2147483647; };
    const A = W / H, far = Math.hypot(A, 1) * 1.04, data = []; // screen units: y -1..1, x -A..A
    const spokes = 13, ang = Array.from({ length: spokes }, (_, i) => (i + rnd(-.42, .42)) / spokes * Math.PI * 2);
    const piece = poly => {
      const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cy = poly.reduce((s, p) => s + p[1], 0) / poly.length;
      if (poly.every(p => Math.abs(p[0]) > A * 1.02 || Math.abs(p[1]) > 1.02) && Math.hypot(cx, cy) > far) return;
      const r = [rnd(), rnd(), rnd(), rnd()], T = .02;
      const v = (x, y, z, nx, ny, nz, e, side) => data.push(x - cx, y - cy, z, nx, ny, nz, cx, cy, e, side, ...r);
      poly.forEach((a, i) => {
        const b = poly[(i + 1) % poly.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l;
        for (const [z, n] of [[0, 1], [-T, -1]]) { v(cx, cy, z, 0, 0, n, 1, 0); v(a[0], a[1], z, 0, 0, n, 0, 0); v(b[0], b[1], z, 0, 0, n, 0, 0); }
        v(a[0], a[1], 0, nx, ny, 0, 1, 1); v(b[0], b[1], 0, nx, ny, 0, 1, 1); v(b[0], b[1], -T, nx, ny, 0, 1, 1);
        v(a[0], a[1], 0, nx, ny, 0, 1, 1); v(b[0], b[1], -T, nx, ny, 0, 1, 1); v(a[0], a[1], -T, nx, ny, 0, 1, 1);
      });
    };
    // Real glass: long cracks run out from the hit, and every wedge breaks across on its own, so nothing lines up into rings.
    const on = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
    ang.forEach((a, i) => {
      const b = i + 1 < spokes ? ang[i + 1] : ang[0] + Math.PI * 2; let ra = rnd(.05, .16), rb = rnd(.05, .16);
      piece([[0, 0], on(a, ra), on(b, rb)]);
      while (Math.min(ra, rb) < far * 1.15) {
        const na = ra + (.1 + ra * .55) * rnd(.35, 1.75), nb = rb + (.1 + rb * .55) * rnd(.35, 1.75), q = [on(a, ra), on(a, na), on(b, nb), on(b, rb)];
        if (rnd() < .45) piece(q); else if (na - ra > nb - rb) { const m = lerp(ra, na, rnd(.3, .7)); piece([q[0], on(a, m), q[3]]); piece([on(a, m), q[1], q[2], q[3]]); }
        else { const m = lerp(rb, nb, rnd(.3, .7)); piece([q[0], on(b, m), q[3]]); piece([q[0], q[1], q[2], on(b, m)]); }
        ra = na; rb = nb;
      }
    });
    const VS = `#version 300 es
    in vec3 p; in vec3 n; in vec2 c; in vec2 es; in vec4 r; uniform float A, t; out vec2 uv; out vec3 N, V; out float e, side, d;
    mat3 rot(vec3 a, float g){ a = normalize(a); float s = sin(g), c = cos(g), o = 1. - c;
      return mat3(o*a.x*a.x+c, o*a.x*a.y+a.z*s, o*a.z*a.x-a.y*s, o*a.x*a.y-a.z*s, o*a.y*a.y+c, o*a.y*a.z+a.x*s, o*a.z*a.x+a.y*s, o*a.y*a.z-a.x*s, o*a.z*a.z+c); }
    void main(){
      float L = length(c); d = length(c + p.xy); e = es.x; side = es.y;
      float g = max(0., t - L * .055 - r.w * .03), near = exp(-L * 1.1);
      vec2 dir = L > .001 ? c / L : vec2(r.x - .5, r.y - .5);
      mat3 R = rot(vec3(-dir.y + (r.x - .5) * .9, dir.x + (r.y - .5) * .9, (r.z - .5) * 1.2), g * mix(2.2, 9., r.z * .5 + near * .5));
      float push = 1. - exp(-g * 3.4);
      vec3 w = vec3(c, 0.) + R * p + vec3(dir * (push * mix(.35, 1.5, near * .7 + r.x * .3) + g * g * 2.6), push * mix(.5, 2.3, near * .6 + r.y * .4) + g * .5);
      w.y -= 1.2 * g * g;
      N = R * n; V = vec3(0., 0., 3.) - w; uv = vec2((c.x + p.x) / A, c.y + p.y) * .5 + .5;
      float z = 3. - w.z; gl_Position = vec4(w.x * 3. / A, w.y * 3., (z - 1.2) * .4 , z); }`;
    const FS = `#version 300 es
    precision highp float; in vec2 uv; in vec3 N, V; in float e, side, d; uniform sampler2D img; uniform float crack, t, alpha, far; out vec4 o;
    void main(){
      vec3 n = normalize(N), v = normalize(V); vec3 k = reflect(-v, n);
      float fre = pow(1. - abs(dot(n, v)), 3.), go = smoothstep(0., .12, t);
      float s1 = pow(max(0., dot(k, normalize(vec3(-.45, .7, .55)))), 26.), s2 = pow(max(0., dot(k, normalize(vec3(.8, .15, .5)))), 60.);
      vec3 col = mix(texture(img, uv).rgb, vec3(.028, .029, .033), go * .45) + go * (s1 * vec3(.95, .97, 1.) + s2 * .8 + fre * .5);
      if (side > .5) col = mix(vec3(.10, .11, .13), vec3(.93, .96, 1.), pow(max(0., dot(n, normalize(vec3(-.35, .9, .3)))), 1.6)) * go;
      else { float w = fwidth(e), line = 1. - smoothstep(w * .6, w * 2.2, e), on = step(d, crack * far) ; col = mix(col, vec3(.93, .96, 1.), line * on * mix(1., .75, go)); 
        col += on * (1. - go) * .22 * exp(-d * 5.); }
      o = vec4(col, 1.) * alpha; }`;
    const pr = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(pr, s); }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    let off = 0; for (const [name, size] of [['p', 3], ['n', 3], ['c', 2], ['es', 2], ['r', 4]]) { const l = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 56, off); off += size * 4; }
    const U = n => gl.getUniformLocation(pr, n), u = { crack: U('crack'), t: U('t'), alpha: U('alpha') };
    gl.uniform1f(U('A'), A); gl.uniform1f(U('far'), far); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.viewport(0, 0, canvas.width, canvas.height);
    const count = data.length / 14;
    return {
      texture(src) { gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); },
      draw(crack, t, alpha) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform1f(u.crack, crack); gl.uniform1f(u.t, t); gl.uniform1f(u.alpha, alpha); gl.drawArrays(gl.TRIANGLES, 0, count); },
      free() { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); },
    };
  }
})();
