/* What makes it look made by hand: surfaces you could touch, fur, leaves, and a lens with contact shadows and a soft background. */
import * as T from 'three';

const NOISE = `float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
/* height of the surface at p, for each kind of material; t is a colour variation */
const KIND = {
  clay: 'float a=n3(p),b=n3(p*2.7+7.);h=a*.65+b*.35;t=(n3(p*.23)-.5);',
  crust: 'float a=n3(p),b=n3(p*3.1+3.);h=a*.55+b*.45;t=(n3(p*.5+9.)-.5)*1.6+smoothstep(.70,.80,b)*.7;',
  wood: 'float a=n3(p*vec3(.35,6.,6.)),b=n3(p*vec3(1.2,17.,17.));h=a*.6+b*.4;t=(a-.5)*1.5;',
  weave: 'vec3 q=p*3.14159;h=.5+.25*(sin(q.x+q.z)*sin(q.y)+sin(q.y*.5+q.x*2.)*.35);t=(n3(p*.1)-.5)*.4;',
  knit: 'float r=(abs(N.y)>.7?p.z:p.y),c=(abs(N.x)>.6?p.z:p.x);float v=fract(c)-.5;h=1.-abs(fract(r+abs(v)*1.2)-.5)*1.7;h*=1.-pow(abs(v)*2.,6.);t=(n3(p*.3)-.5)*.6;',
  brick: 'float x=(abs(N.x)>.6?p.z:p.x);vec2 u=vec2(x*.5,p.y);float o=floor(u.y);u.x+=.5*mod(o,2.);vec2 f=abs(fract(u)-.5);float m=smoothstep(.5,.455,f.x)*smoothstep(.5,.40,f.y);h=m*(.86+.14*n3(p*5.))*step(abs(N.y),.6)+step(.6,abs(N.y));t=(h31(vec3(floor(u),3.))-.5)*1.1*m-(1.-m)*.55;t*=step(abs(N.y),.6);',
  tile: 'vec2 u=p.xy;float o=floor(u.y);u.x+=.37*o;vec2 f=abs(fract(u)-.5);float m=smoothstep(.5,.465,f.x)*smoothstep(.5,.465,f.y);h=m*(.90+.10*n3(p*4.));t=(h31(vec3(floor(u),1.))-.5)*.8*m-(1.-m)*.9;',
};
/* k: how fine, b: how deep, c: how much the colour varies */
export function tactile(mat, kind, k, b = .02, c = .08, rough = .15) {
  mat.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;varying vec3 vON;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vON=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO;varying vec3 vON;${NOISE}\nvoid feel(vec3 p,vec3 N,out float h,out float t){${KIND[kind]}}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\nfloat fH,fT;{vec3 p=vO*${k.toFixed(3)};feel(p,normalize(vON),fH,fT);}float fFar=1.-smoothstep(.35,1.1,length(fwidth(vO*${k.toFixed(3)})));diffuseColor.rgb*=1.+fT*${c.toFixed(3)}*mix(.5,1.,fFar);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(.5-fH)*${rough.toFixed(3)}*fFar,.04,1.);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);float g=fH*${b.toFixed(4)}*fFar;vec3 gr=sign(det)*(dFdx(g)*r1+dFdy(g)*r2);normal=normalize(abs(det)*normal-gr);}`);
  };
  mat.customProgramCacheKey = () => 'feel' + kind + k + b + c + rough; return mat;
}

/* fur: the same surface drawn many times, each a little further out, keeping only the strands */
export function fur(geo, mat, len, dense, shells = 16, belly = null) {
  const m = mat.clone(), u = { uLen: { value: len }, uMouth: { value: new T.Vector4(0, 1.12, .34, .06) }, uB: { value: belly || new T.Color() }, uSway: { value: new T.Vector2() } }; m.side = T.FrontSide; m.alphaToCoverage = true;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;varying float vH;uniform float uLen;uniform vec2 uSway;').replace('#include <begin_vertex>', `float fh=float(gl_InstanceID+1)/${shells.toFixed(1)};vec3 transformed=position+normal*uLen*fh+vec3(uSway.x,-uLen*.55-uSway.y,0.)*fh*fh;vO=position;vH=fh;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO;varying float vH;uniform vec4 uMouth;uniform vec3 uB;${NOISE}`).replace('#include <color_fragment>', `#include <color_fragment>
      {vec3 p=vO*${dense.toFixed(2)};vec3 i=floor(p),f=fract(p)-.5;float r=h31(i),l=.45+.55*n3(vO*5.);vec3 j=vec3(h31(i+3.),h31(i+5.),h31(i+9.))-.5;float d=length(f-j*.45);float e0=l*(.55+.45*r)*(1.25-d*1.75)-vH,fw=max(fwidth(d)*1.75,.02);float cov=clamp(e0/fw+.5,0.,1.);float far=smoothstep(.45,1.1,length(fwidth(p)));cov=mix(cov,smoothstep(1.05,.25,vH),far);if(cov<.04)discard;diffuseColor.a=cov;
      ${belly ? 'vec2 e=vec2(vO.x/uMouth.z,(vO.y-uMouth.y)/uMouth.w);if(vO.z>0.&&dot(e,e)<1.25&&vH>.10)discard;float w=(n3(vO*9.)-.5)*.35;float by=length(vec2(vO.x/.78,(vO.y-.70)/.60))+w*.5;diffuseColor.rgb=mix(diffuseColor.rgb,uB,(1.-smoothstep(.86,1.02,by))*step(0.,vO.z));' : ''}
      diffuseColor.rgb*=mix(.42,1.16,vH)*(.88+.24*mix(r,.5,far));}`); };
  m.customProgramCacheKey = () => 'fur' + shells + dense + !!belly; const o = new T.InstancedMesh(geo, m, shells), I = new T.Matrix4(); for (let i = 0; i < shells; i++) o.setMatrixAt(i, I); o.frustumCulled = false; o.receiveShadow = true; o.userData.u = u; return o;
}

/* a crown of ginkgo leaves around a few soft volumes */
let LEAF = null; const DUMMY = new T.Object3D(), OUT = new T.Vector3();
export function foliage(blobs, n, mat, colors) {
  if (!LEAF) { const s = new T.Shape(); s.moveTo(0, -.5); s.lineTo(.42, .18); s.quadraticCurveTo(.25, .46, .04, .34); s.lineTo(0, .22); s.lineTo(-.04, .34); s.quadraticCurveTo(-.25, .46, -.42, .18); LEAF = new T.ShapeGeometry(s, 2); const p = LEAF.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -.9 * p.getX(i) ** 2); LEAF.computeVertexNormals(); }
  const o = new T.InstancedMesh(LEAF, mat, n), c = new T.Color(), total = blobs.reduce((a, b) => a + b[3] ** 2, 0); let i = 0; for (const [x, y, z, r] of blobs) for (let k = Math.round(n * r * r / total); k > 0 && i < n; k--) { const a = Math.random() * 6.283, v = Math.random() * 1.75 - .75, h = Math.sqrt(1 - Math.min(1, v * v)); OUT.set(Math.cos(a) * h, v, Math.sin(a) * h); const q = r * (.90 + Math.random() * .20); DUMMY.position.set(x + OUT.x * q, y + OUT.y * q * .94, z + OUT.z * q); DUMMY.lookAt(x + OUT.x * 9, y + OUT.y * 9 + 2.4, z + OUT.z * 9); DUMMY.rotateZ(Math.random() * 6.3); DUMMY.rotateX((Math.random() - .5) * 1.1); DUMMY.scale.setScalar(.20 + Math.random() * .12); DUMMY.updateMatrix(); o.setMatrixAt(i, DUMMY.matrix); c.set(colors[Math.floor(Math.random() * colors.length)]).multiplyScalar(.80 + .25 * (OUT.y * .5 + .5) + Math.random() * .10); o.setColorAt(i++, c); } o.count = i; o.castShadow = o.receiveShadow = true; return o;
}

/* the lens: contact shadows from depth, a background slightly out of focus, a gentle shoulder for the highlights */
export class Lens {
  constructor(R) {
    this.R = R; this.a = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4, depthTexture: new T.DepthTexture(4, 4, T.UnsignedIntType) }); this.b = new T.WebGLRenderTarget(4, 4, { type: T.UnsignedByteType }); const u = this.u = { C: { value: this.a.texture }, Z: { value: this.a.depthTexture }, A: { value: this.b.texture }, inv: { value: new T.Matrix4() }, proj: { value: new T.Matrix4() }, px: { value: new T.Vector2() }, ao: { value: 0 }, dof: { value: 0 }, foc: { value: 18 }, asp: { value: 1 } }, vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', head = 'uniform sampler2D C,Z,A;uniform mat4 inv,proj;uniform vec2 px;uniform float ao,dof,foc,asp;varying vec2 v;float far(vec2 q){return -proj[3][2]/(texture2D(Z,q).x*2.-1.+proj[2][2]);}vec3 at(vec2 q){float z=texture2D(Z,q).x;vec4 p=inv*vec4(vec3(q,z)*2.-1.,1.);return p.xyz/p.w;}';
    this.p1 = new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: vs, fragmentShader: head + `
      void main(){vec3 p=at(v);if(p.z<-90.){gl_FragColor=vec4(1.);return;}vec3 r=at(v+vec2(px.x,0.))-p,l=p-at(v-vec2(px.x,0.)),t=at(v+vec2(0.,px.y))-p,d=p-at(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(d.z)?t:d));
        float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,o=0.,R=.95;float s=R*proj[1][1]/-p.z*.5;for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float q=a+float(i)*2.39996;vec2 k=vec2(cos(q)/asp,sin(q))*s*f;vec3 w=at(v+k)-p;float e=length(w);o+=max(0.,dot(w/e,n)-.10)*smoothstep(R*1.5,R*.2,e);}
        gl_FragColor=vec4(vec3(mix(clamp(1.-o/14.*2.1,0.,1.),1.,smoothstep(20.,30.,-p.z-foc+18.))),1.);}` });
    this.p2 = new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: vs, fragmentShader: head + `
      float coc(float z){return -z>200.?0.: clamp((abs(-z-foc)-5.5)/26.,0.,1.)*dof;}
      void main(){float z=far(v),o=1.,w=0.;if(ao>.01){o=0.;for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 q=v+(vec2(float(i),float(j))-.5)*px*2.;float k=exp(-abs(far(q)-z)*2.5)+.001;o+=texture2D(A,q).x*k;w+=k;}o=mix(1.,o/w,ao);}
        vec3 c=min(texture2D(C,v).rgb,vec3(6.));float r=coc(z);if(r>.02){vec3 s=c;float n=1.;for(int i=0;i<20;i++){float f=sqrt((float(i)+.5)/20.),g=float(i)*2.39996;vec2 q=v+vec2(cos(g),sin(g))*f*r*.0085*vec2(1./asp,1.);float qz=far(q),k=qz>z+1.5?coc(qz)/max(r,.02):1.;s+=min(texture2D(C,q).rgb,vec3(3.))*k;n+=k;}c=s/n;}
        c*=mix(vec3(.55,.42,.50),vec3(1.),o)*mix(.86,1.,o);vec3 hi=.70+.30*tanh((c-.70)/.30);c=mix(c,hi,step(.70,c));vec2 e=v-.5;c*=1.-dot(e,e)*.26*ao;gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` });
    this.q = new T.Mesh(new T.PlaneGeometry(2, 2), this.p1); this.q.frustumCulled = false; this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sc = new T.Scene(); this.sc.add(this.q); this.plain = false;
  }
  size(w, h) { w = Math.round(w); h = Math.round(h); if (this.a.width === w && this.a.height === h) return; this.a.setSize(w, h); this.b.setSize(w >> 1, h >> 1); this.u.px.value.set(1 / w, 1 / h); }
  rehearse(scene, cam) { const R = this.R; R.setRenderTarget(this.a); R.setScissorTest(true); R.setScissor(0, 0, 8, 8); this.a.scissor.set(0, 0, 8, 8); this.a.scissorTest = true; R.setRenderTarget(this.a); R.render(scene, cam); this.a.scissorTest = false; this.a.scissor.set(0, 0, this.a.width, this.a.height); R.setScissorTest(false); R.setRenderTarget(null); }
  render(scene, cam, ao, focus) { if (this.flat) ao = 0; const R = this.R, u = this.u, b = R.getDrawingBufferSize(new T.Vector2()); this.size(b.x, b.y); R.setRenderTarget(this.a); R.clear(); R.render(scene, cam); u.inv.value.copy(cam.projectionMatrixInverse); u.proj.value.copy(cam.projectionMatrix); u.asp.value = b.x / b.y; u.ao.value = ao; u.dof.value = this.plain ? 0 : ao; u.foc.value = focus; if (ao > .01) { this.q.material = this.p1; R.setRenderTarget(this.b); R.render(this.sc, this.cam); } R.setRenderTarget(null); this.q.material = this.p2; R.render(this.sc, this.cam); }
}
