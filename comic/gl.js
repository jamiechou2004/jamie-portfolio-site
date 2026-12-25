/* The drawing machine for the comic world, plain WebGL2, no library.
   1. "plates": the 3D scene goes into colour + tone and normal + object id
   2. "ink":    outlines from edges, screentone dots for greys, solid black; or flat anime colour where the colour wave has passed
   3. "jelly":  the inked picture shown through a wobbly block of jelly that can grow until it is the whole screen */
import { M, norm, sub, cross, quad } from './geo.js';

const V_PLATE = `#version 300 es
precision highp float; in vec3 aP, aN; uniform highp mat4 uVP, uM, uSM; out vec3 vW, vN, vO; out vec4 vS;
void main(){ vec4 w = uM * vec4(aP,1.); vW = w.xyz; vO = aP; vN = mat3(uM) * aN; vS = uSM * w; gl_Position = uVP * w; }`;

const F_PLATE = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vW, vN, vO; in vec4 vS;
layout(location=0) out vec4 oTone; layout(location=1) out vec4 oGeo;
uniform vec3 uCam, uSun, uCol, uCol2; uniform float uTone, uId, uGloss, uTime, uFlat, uAlpha; uniform int uPat;
uniform vec4 uCut; uniform vec3 uCamO, uBlob[14]; uniform float uBlobs; uniform mat4 uM; uniform sampler2DShadow uShadow; uniform sampler2D uTex; uniform vec2 uRes;
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec3 N = normalize(vN), W = vW, E = normalize(uCam - W); float tone = uTone, id = uId, raw = 0.; vec3 col = uCol;
  bool cap = false;
  if (uCut.w > .5) {                       // a loaf cut by an upright plane: keep one side, close the hole with crumb
    vec3 pn = vec3(uCut.x, 0., uCut.y); if (dot(vO, pn) < uCut.z) discard;      // the plane lives in the loaf's own space
    vec3 ray = normalize(vO - uCamO), O = uCamO + ray * (uCut.z - dot(uCamO, pn)) / dot(ray, pn); bool open = !gl_FrontFacing;
    // crust of one blob seen from inside its neighbour is crumb too
    if (!open && uBlobs > .5 && dot(uCamO, pn) < uCut.z) for (int k=0;k<7;k++) { vec3 q = (O - uBlob[k*2]) / uBlob[k*2+1]; if (dot(q,q) < .985) open = true; }
    if (open) { cap = true;
      W = (uM * vec4(O,1.)).xyz; N = -normalize(mat3(uM) * pn); 
      // depth stays that of the far crust, so nearer crust still covers the crumb
      col = vec3(1.,.93,.78); tone = 1.; id = uId + .02;
      vec2 q = vec2(dot(O.xz, vec2(-pn.z, pn.x)), O.y) * 13.; float bub = smoothstep(.70,.74, n2(q));
      tone -= bub*.5; col = mix(col, vec3(.90,.74,.50), bub);
    }
  }
  if (!cap && uFlat < .5 && dot(N,E) < 0. && uCut.w < .5) N = -N;
  float l = dot(N, uSun);
  float sh = 1.;
  if (uFlat < .5) { vec3 s = vS.xyz / vS.w * .5 + .5; if (all(greaterThan(s, vec3(0.))) && all(lessThan(s, vec3(1.)))) {
    float a = 0.; for (int k=0;k<4;k++) a += texture(uShadow, vec3(s.xy + vec2(k&1, k>>1)/1536. - .0003, s.z - .0022)); sh = a*.25; } }
  float lit = smoothstep(.02,.08,l) * smoothstep(.3,.7,sh); if (uFlat > .5 || cap) lit = 1.;

  if (uPat == 1) {                          // face drawn on the head: az/el of the surface direction
    vec3 d = normalize(vO); float az = atan(d.x, d.z), el = asin(d.y); vec2 uv = vec2(az/1.9+.5, (el+.95)/1.7);
    if (d.z > 0. && uv.x > 0. && uv.x < 1. && uv.y > 0. && uv.y < 1.) { vec4 f = texture(uTex, vec2(uv.x, 1.-uv.y)); tone = mix(tone, .02, f.r); col = mix(col, vec3(1.,.42,.36), f.g*.75); tone = mix(tone, min(tone,.62), f.g); col = mix(col, vec3(.09,.09,.1), f.r); tone = mix(tone, 1., f.b); col = mix(col, vec3(1.), f.b); }
  } else if (uPat == 2) {                   // wood: long grain
    float g = n2(vec2(W.x*.7 + 3., W.z*16.)), k = smoothstep(.72,.78,g) ; tone -= k*.42; col *= 1.-k*.16;
    float b = abs(fract(W.z*.9)-.5); if (b < .012) { tone = .05; col *= .5; }
  } else if (uPat == 3) {                   // sea: brush dashes that thin out towards the horizon
    float far = -W.z; vec2 q = vec2(W.x*.16 + uTime*.12, W.z*1.1); float r = floor(q.y); q.x += h1(r)*9.;
    float w = n2(vec2(q.x*2.2, r*3.1)); float dash = smoothstep(.62,.66,w) * step(abs(fract(q.y)-.5), .22);
    tone = mix(.80,.60, smoothstep(24.,80.,far)); col = mix(vec3(.23,.66,.80), vec3(.12,.47,.70), smoothstep(24.,110.,far));
    if (dash > .5 && far < 95.) { tone = 1.; col = vec3(1.); }
  } else if (uPat == 4) {                   // sky: tone from the top down
    float e = normalize(W - uCam).y; tone = mix(1., .50, smoothstep(.10,.62,e)); col = mix(vec3(.80,.93,.98), vec3(.25,.62,.90), smoothstep(-.02,.6,e));
  } else if (uPat == 5) {                   // asphalt: scattered grit
    float k = step(.965, h2(floor(W.xz*13.))) * step(.5, n2(W.xz*.8)); tone -= k*.8; col *= 1.-k*.3;
  } else if (uPat == 6) {                   // the TV picture, already inked
    vec3 t = texture(uTex, vec2(vO.x/uRes.x+.5, vO.y/uRes.y+.5)).rgb; tone = 1.; col = t; raw = 1.;
  } else if (uPat == 7) {                   // hazard stripes along local x
    if (fract(vO.x*1.05) < .5) { tone = .03; col = uCol2; }
  } else if (uPat == 8) {                   // crust: darker on top, flour freckles
    float up = smoothstep(.25,.95,N.y); tone = mix(uTone+.18, uTone-.10, up*lit); col = mix(vec3(.96,.74,.44), uCol, up);
    float k = step(.955, h2(floor(vO.xz*46.))) * step(.52, n2(vO.xz*5.)); if (up > .3 && k > .5) { tone = 1.; col = vec3(1.,.95,.86); }
  } else if (uPat == 9) {                   // grass and leaves: short strokes
    float k = smoothstep(.70,.74, n2(vec2(W.x*7.+W.z*3., W.y*3.+W.z*6.))); tone = max(tone - k*.5, .3); col *= 1.-k*.22;
  } else if (uPat == 10) {                  // checked cloth
    vec2 c = step(.5, fract(W.xz*1.6)); float k = (c.x + c.y)*.5; tone = mix(1.,.45,k); col = mix(vec3(1.), uCol, k*.8);
  } else if (uPat == 11) {                  // tiles
    vec2 c = abs(fract(vec2(W.x, W.y)*1.15)-.5); if (max(c.x,c.y) > .485) { tone = .55; col *= .86; }
  }
  if (raw < .5) {
    float core = smoothstep(-.35,-.6,l);
    if (tone > .13) tone *= mix(.56 - .14*core, 1., lit);
    col *= mix(vec3(.70,.72,.86), vec3(1.), lit);
    if (uGloss > 0.) {                      // window-shaped shine: what makes the black gloves read as glossy toys
      vec3 R = reflect(-E, N); float s = dot(R, normalize(uSun + vec3(0.,.35,.25))); float k = smoothstep(.0,.012, s - (1.-.055*uGloss));
      float rim = smoothstep(.70,.74, 1.-dot(N,E)) * smoothstep(-.1,.25,l) * .0; tone = mix(tone, 1., max(k,rim)); col = mix(col, vec3(1.), max(k,rim));
    }
  }
  oTone = vec4(col, clamp(tone, 0., 1.)); oGeo = vec4(N.xy*.5+.5, id, raw > .5 ? 1. : cap ? .93 : (N.z*.5+.5)*.9);
}`;

const V_FULL = `#version 300 es
in vec2 aP; out vec2 vU; void main(){ vU = aP*.5+.5; gl_Position = vec4(aP,0.,1.); }`;

const F_INK = `#version 300 es
precision highp float; in vec2 vU; out vec4 o;
uniform sampler2D uT, uG, uD; uniform vec2 uRes, uNF, uWave; uniform float uPx, uBoil, uColor, uLines, uImpact, uCell; uniform vec2 uLinesAt;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float z(vec2 u){ float d = texture(uD,u).r*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x)); }
vec3 nrm(vec4 g){ return vec3(g.xy*2.-1., g.a/.9*2.-1.); }
void main(){
  vec2 px = uPx/uRes, u = vU;
  // the hand is never quite still: the drawing shifts a hair, a few times a second
  vec2 wob = vec2(n2(vU*uRes/uPx/26. + uBoil*17.), n2(vU*uRes/uPx/26. + 40. + uBoil*31.)) - .5; u += wob*px*1.7;
  vec4 t = texture(uT,u), g = texture(uG,u); float d0 = z(u); vec3 n0 = nrm(g); bool raw = g.a > .97;
  float w = mix(1.25, .62, smoothstep(9., 60., d0)) * (.72 + .6*n2(vU*uRes/uPx/70.)); float sil = 0., inn = 0.;
  for (int k=0;k<4;k++) {
    vec2 o1 = k==0?vec2(1,0):k==1?vec2(0,1):k==2?vec2(.7,.7):vec2(.7,-.7);
    vec2 a = o1*px*w*1.15; vec4 ga = texture(uG,u+a), gb = texture(uG,u-a);
    if (abs(ga.b-gb.b) > .003) sil = 1.;
    vec2 b = o1*px*w*.7; float da = z(u+b), db = z(u-b); vec4 gc = texture(uG,u+b), gd = texture(uG,u-b);
    if (abs(da+db-2.*d0)/d0 > .016) inn = 1.;
    if (gc.a < .97 && gd.a < .97 && dot(nrm(gc),nrm(gd)) < (t.a < .13 ? .74 : .52)) inn = 1.;
  }
  if (abs(g.b-.995) < .003 || g.b < .003 || g.a > .91) inn = 0.;   // open sea and sky carry no inner lines
  float tone = t.a, line = max(sil, inn); vec3 ink = vec3(.055,.055,.065);
  // screentone: 45 degree dots, bigger = darker
  vec2 c = mat2(.7071,-.7071,.7071,.7071) * (vU*uRes/uPx) / uCell; float dk = 1.-tone, r = length(fract(c)-.5);
  float aa = .75/uCell/uPx; float R = sqrt(dk*.92/3.1416); float dots = dk < .09 ? 0. : 1.-smoothstep(R-aa, R+aa, r);
  float v = tone < .13 ? 0. : 1.-dots;
  // on black, lines turn white so gloves and shoes keep their shape
  float lineV = (tone < .13 && inn > .5 && sil < .5) ? 1. : 0.;
  vec3 bw = mix(ink, vec3(1.), v); bw = mix(bw, mix(ink, vec3(.93), lineV), line);
  vec3 cel = t.rgb; float sat = tone < .13 ? 0. : dots*.07; cel = mix(cel - sat, mix(vec3(.10,.08,.12), vec3(.55), lineV), line*(lineV > .5 ? .8 : 1.));
  vec2 q = (vU-uWave)*uRes/min(uRes.x,uRes.y); float ring = length(q) + (n2(q*5.+uBoil)-.5)*.10; float on = uColor > 0. ? step(ring, uColor) : 0.;
  float edge = uColor > 0. ? smoothstep(.022,.0,abs(ring-uColor)) : 0.;
  vec3 res = mix(bw, cel, on); res = mix(res, vec3(1.), edge);
  if (raw) res = t.rgb;
  // focus lines
  if (uLines > 0.) { vec2 s = (vU-uLinesAt)*uRes/min(uRes.x,uRes.y); float a = atan(s.y,s.x)/6.28318*150., len = length(s); float id = floor(a);
    float k = h(vec2(id, floor(uBoil*97.))); float wd = (len - (1.05 - uLines*.75) - k*.55)*.5; if (k > .42 && abs(fract(a)-.5) < wd) res = ink; }
  if (uImpact > .5) res = vec3(1.) - bw;
  o = vec4(res,1.);
}`;

const F_JELLY = `#version 300 es
precision highp float; in vec2 vU; out vec4 o;
uniform sampler2D uI; uniform vec2 uRes, uC, uSq, uFit, uPtr; uniform float uR, uOpen, uAmp, uT, uLean, uDim; uniform vec3 uTint;
const float Q = 2.75;
float shape(vec2 p, out vec2 g){
  p.x -= uLean*(p.y+1.)*(p.y+1.)*.25; p.y = (p.y+1.)/uSq.y-1.; p.x /= uSq.x; p.x *= 1.+.13*p.y*(1.-uOpen);
  float a = atan(p.y,p.x); float rp = 1. + uAmp*(sin(a*3.+uT*7.)*.6 + sin(a*5.-uT*9.)*.4) + .006*sin(a*4.+uT*1.7);
  vec2 q = abs(p)/rp; g = normalize(sign(p)*pow(q+1e-4, vec2(Q-1.))); return pow(pow(q.x,Q)+pow(q.y,Q), 1./Q);
}
vec3 pic(vec2 u){ return texture(uI, clamp(u,.002,.998)).rgb; }
void main(){
  if (uOpen >= 1.) { o = vec4(pic(vU),1.); return; }
  vec2 fr = vU*uRes, p = (fr-uC)/uR, g; float f = shape(p,g), aa = fwidth(f)*1.1;
  float inside = 1.-smoothstep(1.-aa, 1., f); float soft = 1.-uOpen;
  // on the page: a small contact shadow and warm light that has passed through the jelly
  vec2 s = (p - vec2(.05,-1.0))/vec2(1.12*uSq.x,.15); float sd = length(s); float sh = pow(max(0.,1.-sd),1.6)*.34; vec2 s2 = (p-vec2(.34,-1.05))/vec2(1.15,.20); float ca = pow(max(0.,1.-length(s2)),1.4)*.55;
  vec3 under = uTint*ca; float ua = max(sh, ca); under = mix(under, vec3(.10,.06,.04)*sh, sh/(ca+sh+1e-4)); vec4 page = vec4(under, ua)*smoothstep(0.,.25,1.-uOpen*4.);
  float f3 = f*f*f, zz = sqrt(max(0.,1.-f3*f)); vec3 n = normalize(vec3(g*pow(f,2.6), zz+.04));
  float k = smoothstep(0.,.75,uOpen); 
  vec2 body = .5 + p*.5*.90*uFit; vec2 bend = g*pow(f,6.)*.055*uFit; body += uPtr*.012*(1.-f);
  vec2 uv = mix(body, vU, k) + bend;
  vec3 c; c = pic(uv);
  float th = .07 + .93*pow(f,3.6); float hold = mix(1.,.45,k);
  vec3 tint = mix(vec3(1.), uTint, clamp(th*hold,0.,1.)); vec3 jel = c*tint;
  jel += uTint*.10*(1.-c.g)*hold;                                 // black ink glows a little inside
  float low = smoothstep(-.1,-.95,n.y)*pow(f,2.); jel += (uTint*.55+.25)*low*.75*hold; // light pools at the bottom edge
  float fres = pow(f,9.); jel = mix(jel, uTint*1.02+.06, fres*.55);
  vec3 L = normalize(vec3(-.50,.66,.56)); float sp = dot(n,L); float win = smoothstep(.955,.972,sp)*(1.-smoothstep(.02,.03,abs(n.x+.42)-.17)*0.); 
  float soft2 = smoothstep(.55,1.,sp)*.22; float rim2 = smoothstep(.80,.93,dot(n,normalize(vec3(.72,-.45,.30))))*.55;
  float top = smoothstep(.93,.985,f)*smoothstep(.25,.9,g.y)*.7;
  jel = mix(jel, vec3(1.), clamp(win*.94+soft2+rim2*.6+top,0.,1.));
  // bubbles caught in the set jelly
  for (int i=0;i<5;i++){ float fi=float(i); vec2 b = vec2(sin(fi*2.4+1.)*.62, cos(fi*4.1)*.60); float R=.018+.014*fract(fi*.37); vec2 q=(p-b)/R; float l=length(q); jel += (smoothstep(1.,.8,l)*smoothstep(.55,.95,l)*.5 + smoothstep(.35,.2,length(q-vec2(-.35,.35))))*soft; }
  jel = mix(pic(uv), jel, mix(1., .55, k)*smoothstep(1.,.9,uOpen));
  jel *= uDim;
  o = mix(page, vec4(jel,1.), inside);
}`;

export class Ink {
  constructor(canvas) {
    const gl = this.gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('no webgl2');
    this.canvas = canvas; this.targets = {};
    this.plate = this.program(V_PLATE, F_PLATE); this.ink = this.program(V_FULL, F_INK); this.jelly = this.program(V_FULL, F_JELLY);
    this.shadowP = this.program(`#version 300 es\nin vec3 aP; uniform mat4 uSM, uM; out vec3 vO; void main(){ vO = aP; gl_Position = uSM*uM*vec4(aP,1.); }`, `#version 300 es\nprecision highp float; in vec3 vO; uniform vec4 uCut; void main(){ if (uCut.w > .5 && dot(vO.xz, uCut.xy) < uCut.z) discard; }`);
    this.full = gl.createVertexArray(); gl.bindVertexArray(this.full);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const st = this.st = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, st); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, 1536, 1536);
    for (const [k, v] of [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.sf = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.sf); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, st, 0);
    this.blank = this.texture(new ImageData(1, 1));
  }
  program(v, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); }
    gl.bindAttribLocation(p, 0, 'aP'); gl.bindAttribLocation(p, 1, 'aN'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) + gl.getAttachedShaders(p).map(s => gl.getShaderInfoLog(s)).join('\n'));
    const u = {}; for (let k = 0; k < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); k++) { const a = gl.getActiveUniform(p, k); u[a.name] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  }
  mesh(g) {
    const gl = this.gl, vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    [g.p, g.n].forEach((d, k) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 3, gl.FLOAT, false, 0, 0); });
    const b = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(g.i), gl.STATIC_DRAW); gl.bindVertexArray(null);
    return { vao, count: g.i.length };
  }
  texture(src) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    return t;
  }
  target(name, w, h) {
    const gl = this.gl, old = this.targets[name]; if (old && old.w === w && old.h === h) return old;
    if (old) { old.tex.forEach(t => gl.deleteTexture(t)); old.fb.forEach(f => gl.deleteFramebuffer(f)); }
    const tex = [0, 1, 2, 3].map(k => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, k === 3 ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, k === 2 ? gl.DEPTH_COMPONENT24 : gl.RGBA8, w, h); const f = k === 3 ? gl.LINEAR : gl.NEAREST;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, k === 3 ? gl.LINEAR_MIPMAP_LINEAR : f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
    });
    const a = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, a);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex[0], 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, tex[1], 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex[2], 0); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    const b = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, b); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex[3], 0);
    return this.targets[name] = { w, h, tex, fb: [a, b] };
  }
  /* scene: {items, cam:{eye, at, up, fov}, sun, focus, reach, color, wave, lines, linesAt, impact, time}; px = device pixels per css pixel */
  draw(name, scene, w, h, px, boil) {
    const gl = this.gl, T = this.target(name, w, h), cam = scene.cam, near = .12, far = 420;
    const view = M.look(cam.eye, cam.at, cam.up), P = M.persp(cam.fov, w / h, near, far), VP = scene.vp = M.mul(P, view);
    const sun = norm(scene.sun), f = scene.focus, R = scene.reach, SM = M.mul(M.ortho(R, R, 1, 120), M.look([f[0] + sun[0] * 60, f[1] + sun[1] * 60, f[2] + sun[2] * 60], f));
    const items = scene.items.filter(o => !o.off);
    gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.sf); gl.viewport(0, 0, 1536, 1536); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(this.shadowP.p); gl.uniformMatrix4fv(this.shadowP.u.uSM, false, SM);
    for (const o of items) if (!o.flat && !o.noShadow) { gl.uniformMatrix4fv(this.shadowP.u.uM, false, o.m); gl.uniform4fv(this.shadowP.u.uCut, o.cut || [0, 0, 0, 0]); gl.bindVertexArray(o.g.vao); gl.drawElements(gl.TRIANGLES, o.g.count, gl.UNSIGNED_INT, 0); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.fb[0]); gl.viewport(0, 0, w, h); gl.clearColor(1, 1, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const u = this.plate.u; gl.useProgram(this.plate.p); gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniformMatrix4fv(u.uSM, false, SM); gl.uniform3fv(u.uCam, cam.eye); gl.uniform3fv(u.uSun, sun); gl.uniform1f(u.uTime, scene.time || 0);
    gl.uniform1i(u.uShadow, 0); gl.uniform1i(u.uTex, 1); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.st); gl.activeTexture(gl.TEXTURE1);
    for (const o of items) {
      gl.uniformMatrix4fv(u.uM, false, o.m); gl.uniform3fv(u.uCol, o.c); gl.uniform3fv(u.uCol2, o.c2 || [.12, .12, .13]); gl.uniform1f(u.uTone, o.t); gl.uniform1f(u.uId, o.id); gl.uniform1f(u.uGloss, o.gloss || 0); gl.uniform1f(u.uFlat, o.flat ? 1 : 0); gl.uniform1i(u.uPat, o.pat || 0);
      gl.uniform4fv(u.uCut, o.cut || [0, 0, 0, 0]); gl.uniform1f(u.uBlobs, o.blobs ? 1 : 0); if (o.blobs) gl.uniform3fv(u['uBlob[0]'], o.blobs); if (o.cut) gl.uniform3fv(u.uCamO, M.pt(M.rigidInv(o.m), cam.eye).slice(0, 3)); gl.uniform2fv(u.uRes, o.size || [1, 1]); gl.bindTexture(gl.TEXTURE_2D, o.tex || this.blank);
      gl.bindVertexArray(o.g.vao); gl.drawElements(gl.TRIANGLES, o.g.count, gl.UNSIGNED_INT, 0);
    }
    const k = this.ink.u; gl.disable(gl.DEPTH_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, T.fb[1]); gl.useProgram(this.ink.p);
    [k.uT, k.uG, k.uD].forEach((loc, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, T.tex[i]); gl.uniform1i(loc, i); });
    gl.uniform2f(k.uRes, w, h); gl.uniform2f(k.uNF, near, far); gl.uniform1f(k.uPx, px); gl.uniform1f(k.uBoil, boil); gl.uniform1f(k.uColor, scene.color || 0); gl.uniform2fv(k.uWave, scene.wave || [.5, .5]); gl.uniform1f(k.uLines, scene.lines || 0); gl.uniform2fv(k.uLinesAt, scene.linesAt || [.5, .5]); gl.uniform1f(k.uImpact, scene.impact ? 1 : 0); gl.uniform1f(k.uCell, scene.cell || 5);
    gl.bindVertexArray(this.full); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.tex[3]); gl.generateMipmap(gl.TEXTURE_2D);
    return T.tex[3];
  }
  begin() { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
  /* j: {x, y, r (canvas px, y up), open, sx, sy, lean, amp, t, tint, fit, ptr} */
  show(tex, j) {
    const gl = this.gl, u = this.jelly.u, W = this.canvas.width, H = this.canvas.height; gl.useProgram(this.jelly.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    if (j.open < .02) { const m = j.r * 1.6; gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.floor(j.x - m), Math.floor(j.y - m), Math.ceil(m * 2), Math.ceil(m * 2)); }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u.uI, 0); gl.uniform2f(u.uRes, W, H); gl.uniform2f(u.uC, j.x, j.y); gl.uniform1f(u.uR, j.r); gl.uniform1f(u.uOpen, j.open); gl.uniform2f(u.uSq, j.sx, j.sy); gl.uniform1f(u.uLean, j.lean); gl.uniform1f(u.uAmp, j.amp); gl.uniform1f(u.uT, j.t); gl.uniform3fv(u.uTint, j.tint); gl.uniform2fv(u.uFit, j.fit); gl.uniform2fv(u.uPtr, j.ptr || [0, 0]); gl.uniform1f(u.uDim, 1);
    gl.bindVertexArray(this.full); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND);
  }
}
