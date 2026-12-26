var Kp=0,Yu=1,Yp=2;var ur=1,Jp=2,_a=3,jn=0,Sn=1,Xt=2,fr=0,ya=1,Ma=2,Ju=3,Zu=4,Zp=5;var dr=100,$p=101,Qp=102,em=103,tm=104,nm=200,im=201,sm=202,rm=203,$u=204,Qu=205,am=206,om=207,cm=208,lm=209,hm=210,um=211,fm=212,dm=213,pm=214,Jc=0,Zc=1,$c=2,Qr=3,Qc=4,el=5,tl=6,nl=7,ef=0,mm=1,gm=2,Xi=0,tf=1,nf=2,sf=3,rf=4,af=5,of=6,cf=7,Nu="attached",bm="detached",lf=300,vs=301,Os=302,Uo=303,Oo=304,Gi=1e3,di=1001,ea=1002,Ut=1003,Sa=1004;var ko=1005;var cn=1006,Al=1007;var ji=1008;var In=1009,hf=1010,uf=1011,wa=1012,El=1013,ai=1014,Ln=1015,kn=1016,Rl=1017,Cl=1018,pr=1020,ff=35902,df=35899,pf=1021,mf=1022,vi=1023,Vi=1026,Ki=1027,Pl=1028,Il=1029,ks=1030,Ll=1031;var Dl=1033,Bo=33776,zo=33777,Go=33778,Vo=33779,Nl=35840,Fl=35841,Ul=35842,Ol=35843,kl=36196,Bl=37492,zl=37496,Gl=37488,Vl=37489,Ho=37490,Hl=37491,Wl=37808,ql=37809,Xl=37810,jl=37811,Kl=37812,Yl=37813,Jl=37814,Zl=37815,$l=37816,Ql=37817,eh=37818,th=37819,nh=37820,ih=37821,sh=36492,rh=36494,ah=36495,oh=36283,ch=36284,Wo=36285,lh=36286;var er=2300,tr=2301,Kc=2302,Fu=2303,Uu=2400,Ou=2401,ku=2402,xm=2500;var gf=0,qo=1,Ta=2,vm=3200;var hh=0,_m=1,_s="",Wt="srgb",On="srgb-linear",ro="linear",At="srgb";var Yc=7680;var ym=519,Mm=512,Sm=513,wm=514,bf=515,Tm=516,Am=517,xf=518,vf=519,_f=35044,mr=35048;var yf="300 es",pi=2e3,ta=2001;function Yg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Jg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jg.Float16Array=Float16Array);function Zg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function na(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Em(){let s=na("canvas");return s.style.display="block",s}var Zd={},ia=null;function ao(...s){let e="THREE."+s.shift();ia?ia("log",e,...s):console.log(e,...s)}function Rm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ke(...s){s=Rm(s);let e="THREE."+s.shift();if(ia)ia("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Xe(...s){s=Rm(s);let e="THREE."+s.shift();if(ia)ia("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function mi(...s){let e=s.join(" ");e in Zd||(Zd[e]=!0,ke(...s))}function Cm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pm={[Jc]:Jc,[$c]:tl,[Qc]:Qc,[Qr]:el,[Zc]:Zc,[tl]:$c,[nl]:nl,[el]:Qr},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$d=1234567,to=Math.PI/180,nr=180/Math.PI;function Pi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function Mf(s,e){return(s%e+e)%e}function $g(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Qg(s,e,t){return s!==e?(t-s)/(e-s):0}function no(s,e,t){return(1-t)*s+t*e}function e0(s,e,t,n){return no(s,e,1-Math.exp(-t*n))}function t0(s,e=1){return e-Math.abs(Mf(s,e*2)-e)}function n0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function i0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function s0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function r0(s,e){return s+Math.random()*(e-s)}function a0(s){return s*(.5-Math.random())}function o0(s){s!==void 0&&($d=s);let e=$d+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function c0(s){return s*to}function l0(s){return s*nr}function h0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function u0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Xo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function f0(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*f,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*f,o*l);break;case"ZXZ":s.set(c*f,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*u,o*l);break;case"YXY":s.set(c*u,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*u,o*h,o*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function uh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function wf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var fh={DEG2RAD:to,RAD2DEG:nr,generateUUID:Pi,clamp:st,euclideanModulo:Mf,mapLinear:$g,inverseLerp:Qg,lerp:no,damp:e0,pingpong:t0,smoothstep:n0,smootherstep:i0,randInt:s0,randFloat:r0,randFloatSpread:a0,seededRandom:o0,degToRad:c0,radToDeg:l0,isPowerOfTwo:h0,ceilPowerOfTwo:u0,floorPowerOfTwo:Xo,setQuaternionFromProperEuler:f0,normalize:wf,denormalize:Sf},te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],d=r[a+0],u=r[a+1],g=r[a+2],m=r[a+3];if(f!==m||c!==d||l!==u||h!==g){let p=c*d+l*u+h*g+f*m;p<0&&(d=-d,u=-u,g=-g,m=-m,p=-p);let b=1-o;if(p<.9995){let x=Math.acos(p),M=Math.sin(x);b=Math.sin(b*x)/M,o=Math.sin(o*x)/M,c=c*b+d*o,l=l*b+u*o,h=h*b+g*o,f=f*b+m*o}else{c=c*b+d*o,l=l*b+u*o,h=h*b+g*o,f=f*b+m*o;let x=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=x,l*=x,h*=x,f*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*f+c*u-l*d,e[t+1]=c*g+h*d+l*f-o*u,e[t+2]=l*g+h*u+o*d-c*f,e[t+3]=h*g-o*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),f=o(r/2),d=c(n/2),u=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-l)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=i+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return su.copy(this).projectOnVector(e),this.sub(su)}reflect(e){return this.sub(su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new N,Qd=new ln,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],m=i[0],p=i[3],b=i[6],x=i[1],M=i[4],y=i[7],w=i[2],S=i[5],v=i[8];return r[0]=a*m+o*x+c*w,r[3]=a*p+o*M+c*S,r[6]=a*b+o*y+c*v,r[1]=l*m+h*x+f*w,r[4]=l*p+h*M+f*S,r[7]=l*b+h*y+f*v,r[2]=d*m+u*x+g*w,r[5]=d*p+u*M+g*S,r[8]=d*b+u*y+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,d=o*c-h*r,u=l*r-a*c,g=t*f+n*d+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=f*m,e[1]=(i*l-h*n)*m,e[2]=(o*n-i*a)*m,e[3]=d*m,e[4]=(h*t-i*c)*m,e[5]=(i*r-o*t)*m,e[6]=u*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ru=new Ze,ep=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tp=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d0(){let s={enabled:!0,workingColorSpace:On,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(i.r=$r(i.r),i.g=$r(i.g),i.b=$r(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_s?ro:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[On]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:ep,fromXYZ:tp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:ep,fromXYZ:tp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),s}var at=d0();function cs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Nr,il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=na("canvas")),Nr.width=e.width,Nr.height=e.height;let i=Nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p0=0,sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(au(i[a].image)):r.push(au(i[a]))}else r=au(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function au(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?il.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var m0=0,ou=new N,hn=class s extends Hi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=di,i=di,r=cn,a=ji,o=vi,c=In,l=s.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Pi(),this.name="",this.source=new sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=lf;hn.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],m=c[2],p=c[6],b=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+m)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(u+1)/2,w=(b+1)/2,S=(h+d)/4,v=(f+m)/4,_=(g+p)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=v/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=_/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=v/r,i=_/r),this.set(n,i,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(f-m)*(f-m)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-m)/x,this.z=(d-h)/x,this.w=Math.acos((l+u+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new sa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oo=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ze=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,h,f,d,u,g,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,f,d,u,g,m,p)}set(e,t,n,i,r,a,o,c,l,h,f,d,u,g,m,p){let b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=i,b[1]=r,b[5]=a,b[9]=o,b[13]=c,b[2]=l,b[6]=h,b[10]=f,b[14]=d,b[3]=u,b[7]=g,b[11]=m,b[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),a=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,g=o*h,m=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+g*l,t[5]=d-m*l,t[9]=-o*c,t[2]=m-d*l,t[6]=g+u*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,g=l*h,m=l*f;t[0]=d+m*o,t[4]=g*o-u,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=m+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,g=l*h,m=l*f;t[0]=d-m*o,t[4]=-a*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=m-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,u=a*f,g=o*h,m=o*f;t[0]=c*h,t[4]=g*l-u,t[8]=d*l+m,t[1]=c*f,t[5]=m*l+d,t[9]=u*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,u=a*l,g=o*c,m=o*l;t[0]=c*h,t[4]=m-d*f,t[8]=g*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*f+g,t[10]=d-m*f}else if(e.order==="XZY"){let d=a*c,u=a*l,g=o*c,m=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+m,t[5]=a*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=m*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g0,e,b0)}lookAt(e,t,n){let i=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),As.crossVectors(n,ei),As.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),As.crossVectors(n,ei)),As.normalize(),dc.crossVectors(ei,As),i[0]=As.x,i[4]=dc.x,i[8]=ei.x,i[1]=As.y,i[5]=dc.y,i[9]=ei.y,i[2]=As.z,i[6]=dc.z,i[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],m=n[6],p=n[10],b=n[14],x=n[3],M=n[7],y=n[11],w=n[15],S=i[0],v=i[4],_=i[8],R=i[12],E=i[1],I=i[5],L=i[9],P=i[13],F=i[2],k=i[6],H=i[10],B=i[14],j=i[3],z=i[7],K=i[11],re=i[15];return r[0]=a*S+o*E+c*F+l*j,r[4]=a*v+o*I+c*k+l*z,r[8]=a*_+o*L+c*H+l*K,r[12]=a*R+o*P+c*B+l*re,r[1]=h*S+f*E+d*F+u*j,r[5]=h*v+f*I+d*k+u*z,r[9]=h*_+f*L+d*H+u*K,r[13]=h*R+f*P+d*B+u*re,r[2]=g*S+m*E+p*F+b*j,r[6]=g*v+m*I+p*k+b*z,r[10]=g*_+m*L+p*H+b*K,r[14]=g*R+m*P+p*B+b*re,r[3]=x*S+M*E+y*F+w*j,r[7]=x*v+M*I+y*k+w*z,r[11]=x*_+M*L+y*H+w*K,r[15]=x*R+M*P+y*B+w*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],m=e[7],p=e[11],b=e[15],x=c*u-l*d,M=o*u-l*f,y=o*d-c*f,w=a*u-l*h,S=a*d-c*h,v=a*f-o*h;return t*(m*x-p*M+b*y)-n*(g*x-p*w+b*S)+i*(g*M-m*w+b*v)-r*(g*y-m*S+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],m=e[13],p=e[14],b=e[15],x=t*o-n*a,M=t*c-i*a,y=t*l-r*a,w=n*c-i*o,S=n*l-r*o,v=i*l-r*c,_=h*m-f*g,R=h*p-d*g,E=h*b-u*g,I=f*p-d*m,L=f*b-u*m,P=d*b-u*p,F=x*P-M*L+y*I+w*E-S*R+v*_;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return e[0]=(o*P-c*L+l*I)*k,e[1]=(i*L-n*P-r*I)*k,e[2]=(m*v-p*S+b*w)*k,e[3]=(d*S-f*v-u*w)*k,e[4]=(c*E-a*P-l*R)*k,e[5]=(t*P-i*E+r*R)*k,e[6]=(p*y-g*v-b*M)*k,e[7]=(h*v-d*y+u*M)*k,e[8]=(a*L-o*E+l*_)*k,e[9]=(n*E-t*L-r*_)*k,e[10]=(g*S-m*y+b*x)*k,e[11]=(f*y-h*S-u*x)*k,e[12]=(o*R-a*I-c*_)*k,e[13]=(t*I-n*R+i*_)*k,e[14]=(m*M-g*w-p*x)*k,e[15]=(h*w-f*M+d*x)*k,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,d=r*l,u=r*h,g=r*f,m=a*h,p=a*f,b=o*f,x=c*l,M=c*h,y=c*f,w=n.x,S=n.y,v=n.z;return i[0]=(1-(m+b))*w,i[1]=(u+y)*w,i[2]=(g-M)*w,i[3]=0,i[4]=(u-y)*S,i[5]=(1-(d+b))*S,i[6]=(p+x)*S,i[7]=0,i[8]=(g+M)*v,i[9]=(p-x)*v,i[10]=(1-(d+m))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fr.set(i[0],i[1],i[2]).length(),o=Fr.set(i[4],i[5],i[6]).length(),c=Fr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),wi.copy(this);let l=1/a,h=1/o,f=1/c;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=f,wi.elements[9]*=f,wi.elements[10]*=f,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=pi,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),g,m;if(c)g=r/(a-r),m=a*r/(a-r);else if(o===pi)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ta)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=pi,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),g,m;if(c)g=1/(a-r),m=a/(a-r);else if(o===pi)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===ta)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new N,wi=new ze,g0=new N(0,0,0),b0=new N(1,1,1),As=new N,dc=new N,ei=new N,np=new ze,ip=new ln,ni=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return np.makeRotationFromQuaternion(e),this.setFromRotationMatrix(np,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ip.setFromEuler(this),this.setFromQuaternion(ip,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x0=0,sp=new N,Ur=new ln,ns=new ze,pc=new N,Ga=new N,v0=new N,_0=new ln,rp=new N(1,0,0),ap=new N(0,1,0),op=new N(0,0,1),cp={type:"added"},y0={type:"removed"},Or={type:"childadded",child:null},cu={type:"childremoved",child:null},lu=!0,hu=!0,vt=class s extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new ni,n=new ln,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ze}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=lu,this.matrixWorldAutoUpdate=hu,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(rp,e)}rotateY(e){return this.rotateOnAxis(ap,e)}rotateZ(e){return this.rotateOnAxis(op,e)}translateOnAxis(e,t){return sp.copy(e).applyQuaternion(this.quaternion),this.position.add(sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rp,e)}translateY(e){return this.translateOnAxis(ap,e)}translateZ(e){return this.translateOnAxis(op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pc.copy(e):pc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Ga,pc,this.up):ns.lookAt(pc,Ga,this.up),this.quaternion.setFromRotationMatrix(ns),i&&(ns.extractRotation(i.matrixWorld),Ur.setFromRotationMatrix(ns),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cp),Or.child=e,this.dispatchEvent(Or),Or.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y0),cu.child=e,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cp),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,e,v0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,_0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu=e}};vt.DEFAULT_UP=new N(0,1,0);var et=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},M0={type:"move"},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,n),b=this._getHandJoint(l,m);p!==null&&(b.matrix.fromArray(p.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=p.radius),b.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function uu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=Mf(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=uu(a,r,e+1/3),this.g=uu(a,r,e),this.b=uu(a,r,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=Im[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return at.workingToColorSpace(Rn.copy(this),e),Math.round(st(Rn.r*255,0,255))*65536+Math.round(st(Rn.g*255,0,255))*256+Math.round(st(Rn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,i=Rn.g,r=Rn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Wt){at.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,i=Rn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Ys),Ti.s===0&&(Ti.h=Ys.h),Ys.s===0&&(Ys.h=Ti.h);let n=no(Ti.h,Ys.h,t),i=no(Ti.s,Ys.s,t),r=no(Ti.l,Ys.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new we;we.NAMES=Im;var Is=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new N,is=new N,fu=new N,ss=new N,kr=new N,Br=new N,lp=new N,du=new N,pu=new N,mu=new N,gu=new pt,bu=new pt,xu=new pt,aa=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ai.subVectors(e,t),i.cross(Ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ai.subVectors(i,t),is.subVectors(n,t),fu.subVectors(e,t);let a=Ai.dot(Ai),o=Ai.dot(is),c=Ai.dot(fu),l=is.dot(is),h=is.dot(fu),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ss.x),c.addScaledVector(a,ss.y),c.addScaledVector(o,ss.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return gu.setScalar(0),bu.setScalar(0),xu.setScalar(0),gu.fromBufferAttribute(e,t),bu.fromBufferAttribute(e,n),xu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(gu,r.x),a.addScaledVector(bu,r.y),a.addScaledVector(xu,r.z),a}static isFrontFacing(e,t,n,i){return Ai.subVectors(n,t),is.subVectors(e,t),Ai.cross(is).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ai.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;kr.subVectors(i,n),Br.subVectors(r,n),du.subVectors(e,n);let c=kr.dot(du),l=Br.dot(du);if(c<=0&&l<=0)return t.copy(n);pu.subVectors(e,i);let h=kr.dot(pu),f=Br.dot(pu);if(h>=0&&f<=h)return t.copy(i);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(kr,a);mu.subVectors(e,r);let u=kr.dot(mu),g=Br.dot(mu);if(g>=0&&u<=g)return t.copy(r);let m=u*l-c*g;if(m<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Br,o);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return lp.subVectors(r,i),o=(f-h)/(f-h+(u-g)),t.copy(i).addScaledVector(lp,o);let b=1/(p+m+d);return a=m*b,o=d*b,t.copy(n).addScaledVector(kr,a).addScaledVector(Br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mc.copy(n.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Va),gc.subVectors(this.max,Va),zr.subVectors(e.a,Va),Gr.subVectors(e.b,Va),Vr.subVectors(e.c,Va),!vu(S0,zr,Gr,Vr,gc)))return!1;Es.subVectors(Gr,zr),Rs.subVectors(Vr,Gr),Js.subVectors(zr,Vr);let t=[0,-Es.z,Es.y,0,-Rs.z,Rs.y,0,-Js.z,Js.y,Es.z,0,-Es.x,Rs.z,0,-Rs.x,Js.z,0,-Js.x,-Es.y,Es.x,0,-Rs.y,Rs.x,0,-Js.y,Js.x,0];return vu(t,zr,Gr,Vr,gc)?(bc.crossVectors(Es,Rs),t=[bc.x,bc.y,bc.z],vu(t,zr,Gr,Vr,gc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new N,new N,new N,new N,new N,new N,new N,new N],Ei=new N,mc=new ii,zr=new N,Gr=new N,Vr=new N,Es=new N,Rs=new N,Js=new N,Va=new N,gc=new N,bc=new N,Zs=new N,S0=[1,0,0,0,1,0,0,0,1];function vu(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Zs.fromArray(s,r);let o=i.x*Math.abs(Zs.x)+i.y*Math.abs(Zs.y)+i.z*Math.abs(Zs.z),c=e.dot(Zs),l=t.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var sn=new N,xc=new te,w0=0,Et=class extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_f,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xc.fromBufferAttribute(this,t),xc.applyMatrix3(e),this.setXY(t,xc.x,xc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wf(e,this.array)}};var oa=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ca=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},T0=new ii,Ha=new N,_u=new N,Wn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):T0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ha,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(_u)),this.expandByPoint(Ha.copy(e.center).sub(_u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},A0=0,fi=new ze,yu=new vt,Hr=new N,ti=new ii,Wa=new ii,Oi=new N,vc=new N,_c=new N,bt=class s extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yg(e)?ca:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(vc.addVectors(this.boundingBox.min,ti.min),_c.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(vc),this.boundingBox.expandByPoint(_c)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(vc.addVectors(ti.min,Wa.min),_c.addVectors(ti.max,Wa.max),ti.expandByPoint(vc),ti.expandByPoint(_c)):(ti.expandByPoint(Wa.min),ti.expandByPoint(Wa.max))}ti.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Oi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Oi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Oi.fromBufferAttribute(o,l),c&&(Hr.fromBufferAttribute(e,l),Oi.add(Hr)),i=Math.max(i,n.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,c[R]=new N;let h=new N,f=new N,d=new N,u=new te,g=new te,m=new te,p=new N,b=new N;function x(R,E,I){l[R]=l[E]=l[I]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),u.fromBufferAttribute(r,R),g.fromBufferAttribute(r,E),m.fromBufferAttribute(r,I),f.sub(h),d.sub(h),g.sub(u),m.sub(u);let L=1/(g.x*m.y-m.x*g.y);isFinite(L)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(L),b.copy(d).multiplyScalar(g.x).addScaledVector(f,-m.x).multiplyScalar(L),o[R].add(p),o[E].add(p),o[I].add(p),c[R].add(b),c[E].add(b),c[I].add(b))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,E=M.length;R<E;++R){let I=M[R],L=I.start,P=I.count;for(let F=L,k=Math.min(e.count,L+P);F<k;F+=3)x(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new N,w=new N,S=new N,v=new N;function _(R){S.fromBufferAttribute(i,R),v.copy(S);let E=o[R];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),w.crossVectors(v,E);let L=w.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,E=n.count;R<E;++R)l[R]&&_(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,f=new N;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),m=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Oi.fromBufferAttribute(e,t),Oi.normalize(),e.setXYZ(t,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),u=0,g=0;for(let m=0,p=c.length;m<p;m++){o.isInterleavedBufferAttribute?u=c[m]*o.data.stride+o.offset:u=c[m]*h;for(let b=0;b<h;b++)d[g++]=l[u++]}return new Et(d,h,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_f,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Pi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Un=new N,Ls=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?uh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wf(e,this.data.array)}},Mu=new N,E0=new N,R0=new Ze,Ri=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Mu.subVectors(n,t).cross(E0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Mu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||R0.getNormalMatrix(e),i=this.coplanarPoint(Mu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},C0=0,Cn=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=ya,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=Qu,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yc,this.stencilZFail=Yc,this.stencilZPass=Yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},la=class extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wr,qa=new N,qr=new N,Xr=new N,jr=new te,Xa=new te,Lm=new ze,yc=new N,ja=new N,Mc=new N,up=new te,Su=new te,fp=new te,lo=class extends vt{constructor(e=new la){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ir(t,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new Ls(n,3,0,!1)),Wr.setAttribute("uv",new Ls(n,2,3,!1))}this.geometry=Wr,this.material=e,this.center=new te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),Lm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Xr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Sc(yc.set(-.5,-.5,0),Xr,a,qr,i,r),Sc(ja.set(.5,-.5,0),Xr,a,qr,i,r),Sc(Mc.set(.5,.5,0),Xr,a,qr,i,r),up.set(0,0),Su.set(1,0),fp.set(1,1);let o=e.ray.intersectTriangle(yc,ja,Mc,!1,qa);if(o===null&&(Sc(ja.set(-.5,.5,0),Xr,a,qr,i,r),Su.set(0,1),o=e.ray.intersectTriangle(yc,Mc,ja,!1,qa),o===null))return;let c=e.ray.origin.distanceTo(qa);c<e.near||c>e.far||t.push({distance:c,point:qa.clone(),uv:aa.getInterpolation(qa,yc,ja,Mc,up,Su,fp,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Sc(s,e,t,n,i,r){jr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Xa.x=r*jr.x-i*jr.y,Xa.y=i*jr.x+r*jr.y):Xa.copy(jr),s.copy(e),s.x+=Xa.x,s.y+=Xa.y,s.applyMatrix4(Lm)}var as=new N,wu=new N,wc=new N,Tc=new N,sr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){wu.copy(e).add(t).multiplyScalar(.5),wc.copy(t).sub(e).normalize(),Tc.copy(this.origin).sub(wu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wc),o=Tc.dot(this.direction),c=-Tc.dot(wc),l=Tc.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*c-o,d=a*o-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let m=1/h;f*=m,d*=m,u=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(wu).addScaledVector(wc,d),u}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),i=as.dot(as)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,g=t.x-a.x,m=t.y-a.y,p=t.z-a.z,b=n.x-a.x,x=n.y-a.y,M=n.z-a.z,y=Math.abs(c),w=Math.abs(l),S=Math.abs(h),v,_,R,E,I,L,P,F,k,H,B,j;if(y>=w&&y>=S?(R=c,L=f,k=g,j=b,c>=0?(v=l,_=h,E=d,I=u,P=m,F=p,H=x,B=M):(v=h,_=l,E=u,I=d,P=p,F=m,H=M,B=x)):w>=S?(R=l,L=d,k=m,j=x,l>=0?(v=h,_=c,E=u,I=f,P=p,F=g,H=M,B=b):(v=c,_=h,E=f,I=u,P=g,F=p,H=b,B=M)):(R=h,L=u,k=p,j=M,h>=0?(v=c,_=l,E=f,I=d,P=g,F=m,H=b,B=x):(v=l,_=c,E=d,I=f,P=m,F=g,H=x,B=b)),R===0)return null;let z=v/R,K=_/R,re=1/R,de=E-z*L,Fe=I-K*L,X=P-z*k,ce=F-K*k,Ce=H-z*j,Ve=B-K*j,ve=Ce*ce-Ve*X,He=de*Ve-Fe*Ce,kt=X*Fe-ce*de;if(i){if(ve<0||He<0||kt<0)return null}else if((ve<0||He<0||kt<0)&&(ve>0||He>0||kt>0))return null;let We=ve+He+kt;if(We===0)return null;let rt=re*(ve*L+He*k+kt*j);return(We>0?rt<0:rt>0)?null:this.at(rt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dp=new ze,$s=new sr,Ac=new Wn,pp=new N,Ec=new N,Rc=new N,Cc=new N,mp=new N,gp=new N,bp=new N,Pc=new te,Ic=new te,Lc=new te,Tu=new pt,Dc=new pt,xp=new N,Nc=new N,Ne=class extends vt{constructor(e=new bt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Dc.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(Tu.fromBufferAttribute(a[l],t),o?Dc.addScaledVector(Tu,f):Dc.addScaledVector(Tu.sub(n),f))}n.add(Dc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(Ac.containsPoint($s.origin)===!1&&($s.intersectSphere(Ac,pp)===null||$s.origin.distanceToSquared(pp)>(e.far-e.near)**2))&&(dp.copy(r).invert(),$s.copy(e.ray).applyMatrix4(dp),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=d.length;g<m;g++){let p=d[g],b=a[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=x,w=M;y<w;y+=3){let S=o.getX(y),v=o.getX(y+1),_=o.getX(y+2);i=Fc(this,b,e,n,l,h,f,S,v,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let p=g,b=m;p<b;p+=3){let x=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);i=Fc(this,a,e,n,l,h,f,x,M,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,m=d.length;g<m;g++){let p=d[g],b=a[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let y=x,w=M;y<w;y+=3){let S=y,v=y+1,_=y+2;i=Fc(this,b,e,n,l,h,f,S,v,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let p=g,b=m;p<b;p+=3){let x=p,M=p+1,y=p+2;i=Fc(this,a,e,n,l,h,f,x,M,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function P0(s,e,t,n,i,r,a,o){let c;if(e.side===Sn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===jn,o),c===null)return null;Nc.copy(o),Nc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Nc);return l<t.near||l>t.far?null:{distance:l,point:Nc.clone(),object:s}}function Fc(s,e,t,n,i,r,a,o,c,l){s.getVertexAttribute("position",o,Ec),s.getVertexAttribute("position",c,Rc),s.getVertexAttribute("position",l,Cc);let h=P0(s,e,t,n,Ec,Rc,Cc,xp);if(h){let f=new N;aa.getBarycoord(xp,Ec,Rc,Cc,f),i&&(s.getVertexAttribute("uv",o,Pc),s.getVertexAttribute("uv",c,Ic),s.getVertexAttribute("uv",l,Lc),h.uv=new te().addScaledVector(Pc,f.x).addScaledVector(Ic,f.y).addScaledVector(Lc,f.z)),r&&(s.getVertexAttribute("uv1",o,Pc),s.getVertexAttribute("uv1",c,Ic),s.getVertexAttribute("uv1",l,Lc),h.uv1=new te().addScaledVector(Pc,f.x).addScaledVector(Ic,f.y).addScaledVector(Lc,f.z)),a&&(s.getVertexAttribute("normal",o,mp),s.getVertexAttribute("normal",c,gp),s.getVertexAttribute("normal",l,bp),h.normal=new N().addScaledVector(mp,f.x).addScaledVector(gp,f.y).addScaledVector(bp,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new N,materialIndex:0};aa.getNormal(Ec,Rc,Cc,d.normal),h.face=d,h.barycoord=f}return h}var Ka=new pt,vp=new pt,_p=new pt,yp=new pt,Ya=new pt,Uc=new N,Au=new Wn,Mp=new ze,Eu=new sr,ho=class extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nu,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uc),this.boundingBox.expandByPoint(Uc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uc),this.boundingSphere.expandByPoint(Uc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Au.copy(this.boundingSphere),Au.applyMatrix4(i),e.ray.intersectsSphere(Au)!==!1&&(Mp.copy(i).invert(),Eu.copy(e.ray).applyMatrix4(Mp),!(this.boundingBox!==null&&Eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ya.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ya),n.x=Ya.x,n.y=Ya.y,n.z=Ya.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;vp.fromBufferAttribute(i.attributes.skinIndex,e),_p.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ka.copy(t),t.set(0,0,0,0)):(Ka.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ka.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=_p.getComponent(r);if(a!==0){let o=vp.getComponent(r);yp.copy(Ka).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(yp,a)}}return t.isVector4&&(t.w=Ka.w),t.applyMatrix4(this.bindMatrixInverse)}},ha=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ua=class extends hn{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Ut,h=Ut,f,d){super(null,a,o,c,l,h,i,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sp=new ze,I0=new ze,uo=class s{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:I0;Sp.multiplyMatrices(o,t[r]),Sp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ua(t,e,e,vi,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new ha),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},ls=class extends Et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new ze,wp=new ze,Oc=[],Tp=new ii,L0=new ze,Ja=new Ne,Za=new Wn,gi=class extends Ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,L0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Tp.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Tp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Za.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ja.geometry=this.geometry,Ja.material=this.material,Ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(n),e.ray.intersectsSphere(Za)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Kr),wp.multiplyMatrices(n,Kr),Ja.matrixWorld=wp,Ja.raycast(e,Oc);for(let a=0,o=Oc.length;a<o;a++){let c=Oc[a];c.instanceId=r,c.object=this,t.push(c)}Oc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ua(new Float32Array(i*this.count),i,this.count,Pl,Ln));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qs=new Wn,D0=new te(.5,.5),kc=new N,Ds=class{constructor(e=new Ri,t=new Ri,n=new Ri,i=new Ri,r=new Ri,a=new Ri){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],m=r[9],p=r[10],b=r[11],x=r[12],M=r[13],y=r[14],w=r[15];if(i[0].setComponents(l-a,u-h,b-g,w-x).normalize(),i[1].setComponents(l+a,u+h,b+g,w+x).normalize(),i[2].setComponents(l+o,u+f,b+m,w+M).normalize(),i[3].setComponents(l-o,u-f,b-m,w-M).normalize(),n)i[4].setComponents(c,d,p,y).normalize(),i[5].setComponents(l-c,u-d,b-p,w-y).normalize();else if(i[4].setComponents(l-c,u-d,b-p,w-y).normalize(),t===pi)i[5].setComponents(l+c,u+d,b+p,w+y).normalize();else if(t===ta)i[5].setComponents(c,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);let t=D0.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(kc.x=i.normal.x>0?e.max.x:e.min.x,kc.y=i.normal.y>0?e.max.y:e.min.y,kc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(kc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ap=new ze,al=class s{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Ap.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ds),n[i].setFromProjectionMatrix(Ap,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ds),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var fa=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new N,cl=new N,Ep=new ze,$a=new sr,Bc=new Wn,Ru=new N,Rp=new N,rr=class extends vt{constructor(e=new bt,t=new fa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ol.fromBufferAttribute(t,i-1),cl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ol.distanceTo(cl);e.setAttribute("lineDistance",new Je(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(i),Bc.radius+=r,e.ray.intersectsSphere(Bc)===!1)return;Ep.copy(i).invert(),$a.copy(e.ray).applyMatrix4(Ep);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let m=u,p=g-1;m<p;m+=l){let b=h.getX(m),x=h.getX(m+1),M=zc(this,e,$a,c,b,x,m);M&&t.push(M)}if(this.isLineLoop){let m=h.getX(g-1),p=h.getX(u),b=zc(this,e,$a,c,m,p,g-1);b&&t.push(b)}}else{let u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let m=u,p=g-1;m<p;m+=l){let b=zc(this,e,$a,c,m,m+1,m);b&&t.push(b)}if(this.isLineLoop){let m=zc(this,e,$a,c,g-1,u,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(ol.fromBufferAttribute(o,i),cl.fromBufferAttribute(o,r),t.distanceSqToSegment(ol,cl,Ru,Rp)>n)return;Ru.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ru);if(!(l<e.near||l>e.far))return{distance:l,point:Rp.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Cp=new N,Pp=new N,fo=class extends rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Cp.fromBufferAttribute(t,i),Pp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cp.distanceTo(Pp);e.setAttribute("lineDistance",new Je(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},po=class extends rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},da=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ip=new ze,Bu=new sr,Gc=new Wn,Vc=new N,ar=class extends vt{constructor(e=new bt,t=new da){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(i),Gc.radius+=r,e.ray.intersectsSphere(Gc)===!1)return;Ip.copy(i).invert(),Bu.copy(e.ray).applyMatrix4(Ip);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=d,m=u;g<m;g++){let p=l.getX(g);Vc.fromBufferAttribute(f,p),Lp(Vc,p,c,i,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let g=d,m=u;g<m;g++)Vc.fromBufferAttribute(f,g),Lp(Vc,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lp(s,e,t,n,i,r,a){let o=Bu.distanceSqToPoint(s);if(o<t){let c=new N;Bu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var mo=class extends hn{constructor(e=[],t=vs,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hs=class extends hn{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends hn{constructor(e,t,n=ai,i,r,a,o=Ut,c=Ut,l,h=Vi,f=1){if(h!==Vi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},go=class extends Ci{constructor(e,t=ai,n=vs,i,r,a=Ut,o=Ut,c,l=Vi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bo=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ns=class s extends bt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function g(m,p,b,x,M,y,w,S,v,_,R){let E=y/v,I=w/_,L=y/2,P=w/2,F=S/2,k=v+1,H=_+1,B=0,j=0,z=new N;for(let K=0;K<H;K++){let re=K*I-P;for(let de=0;de<k;de++){let Fe=de*E-L;z[m]=Fe*x,z[p]=re*M,z[b]=F,l.push(z.x,z.y,z.z),z[m]=0,z[p]=0,z[b]=S>0?1:-1,h.push(z.x,z.y,z.z),f.push(de/v),f.push(1-K/_),B+=1}}for(let K=0;K<_;K++)for(let re=0;re<v;re++){let de=d+re+k*K,Fe=d+re+k*(K+1),X=d+(re+1)+k*(K+1),ce=d+(re+1)+k*K;c.push(de,Fe,ce),c.push(Fe,X,ce),j+=6}o.addGroup(u,j,R),u+=j,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},xo=class s extends bt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,f=Math.PI/2*e,d=t,u=2*f+d,g=n*2+r,m=i+1,p=new N,b=new N;for(let x=0;x<=g;x++){let M=0,y=0,w=0,S=0;if(x<=n){let R=x/n,E=R*Math.PI/2;y=-h-e*Math.cos(E),w=e*Math.sin(E),S=-e*Math.cos(E),M=R*f}else if(x<=n+r){let R=(x-n)/r;y=-h+R*t,w=e,S=0,M=f+R*d}else{let R=(x-n-r)/n,E=R*Math.PI/2;y=h+e*Math.sin(E),w=e*Math.cos(E),S=e*Math.sin(E),M=f+d+R*f}let v=Math.max(0,Math.min(1,M/u)),_=0;x===0?_=-.5/i:x===g&&(_=.5/i);for(let R=0;R<=i;R++){let E=R/i,I=E*Math.PI*2,L=Math.sin(I),P=Math.cos(I);b.x=-w*P,b.y=y,b.z=w*L,o.push(b.x,b.y,b.z),p.set(-w*P,S,w*L),p.normalize(),c.push(p.x,p.y,p.z),l.push(E+_,v)}if(x>0){let R=(x-1)*m;for(let E=0;E<i;E++){let I=R+E,L=R+E+1,P=x*m+E,F=x*m+E+1;a.push(I,L,P),a.push(L,F,P)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},qn=class s extends bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new N,h=new te;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yn=class s extends bt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,m=[],p=n/2,b=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(u,2));function x(){let y=new N,w=new N,S=0,v=(t-e)/n;for(let _=0;_<=r;_++){let R=[],E=_/r,I=E*(t-e)+e;for(let L=0;L<=i;L++){let P=L/i,F=P*c+o,k=Math.sin(F),H=Math.cos(F);w.x=I*k,w.y=-E*n+p,w.z=I*H,f.push(w.x,w.y,w.z),y.set(k,v,H).normalize(),d.push(y.x,y.y,y.z),u.push(P,1-E),R.push(g++)}m.push(R)}for(let _=0;_<i;_++)for(let R=0;R<r;R++){let E=m[R][_],I=m[R+1][_],L=m[R+1][_+1],P=m[R][_+1];(e>0||R!==0)&&(h.push(E,I,P),S+=3),(t>0||R!==r-1)&&(h.push(I,L,P),S+=3)}l.addGroup(b,S,0),b+=S}function M(y){let w=g,S=new te,v=new N,_=0,R=y===!0?e:t,E=y===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,p*E,0),d.push(0,E,0),u.push(.5,.5),g++;let I=g;for(let L=0;L<=i;L++){let F=L/i*c+o,k=Math.cos(F),H=Math.sin(F);v.x=R*H,v.y=p*E,v.z=R*k,f.push(v.x,v.y,v.z),d.push(0,E,0),S.x=k*.5+.5,S.y=H*.5*E+.5,u.push(S.x,S.y),g++}for(let L=0;L<i;L++){let P=w+L,F=I+L;y===!0?h.push(F,F+1,P):h.push(F+1,F,P),_+=3}l.addGroup(b,_,y===!0?1:2),b+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pn=class s extends yn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ll=class s extends bt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new N,y=new N,w=new N;for(let S=0;S<t.length;S+=3)u(t[S+0],M),u(t[S+1],y),u(t[S+2],w),c(M,y,w,x)}function c(x,M,y,w){let S=w+1,v=[];for(let _=0;_<=S;_++){v[_]=[];let R=x.clone().lerp(y,_/S),E=M.clone().lerp(y,_/S),I=S-_;for(let L=0;L<=I;L++)L===0&&_===S?v[_][L]=R:v[_][L]=R.clone().lerp(E,L/I)}for(let _=0;_<S;_++)for(let R=0;R<2*(S-_)-1;R++){let E=Math.floor(R/2);R%2===0?(d(v[_][E+1]),d(v[_+1][E]),d(v[_][E])):(d(v[_][E+1]),d(v[_+1][E+1]),d(v[_+1][E]))}}function l(x){let M=new N;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let x=new N;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=p(x)/2/Math.PI+.5,w=b(x)/Math.PI+.5;a.push(y,1-w)}g(),f()}function f(){for(let x=0;x<a.length;x+=6){let M=a[x+0],y=a[x+2],w=a[x+4],S=Math.max(M,y,w),v=Math.min(M,y,w);S>.9&&v<.1&&(M<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,M){let y=x*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let x=new N,M=new N,y=new N,w=new N,S=new te,v=new te,_=new te;for(let R=0,E=0;R<r.length;R+=9,E+=6){x.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),S.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),_.set(a[E+4],a[E+5]),w.copy(x).add(M).add(y).divideScalar(3);let I=p(w);m(S,E+0,x,I),m(v,E+2,M,I),m(_,E+4,y,I)}}function m(x,M,y,w){w<0&&x.x===1&&(a[M]=x.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function b(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,u=(a-h)/d;return(i+u)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new te:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],a=[],o=new N,c=new ze;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(st(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(st(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],u*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pa=class extends si{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new te){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends pa{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tf(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,u*=h,i(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Dp=new N,Np=new N,Cu=new Tf,Pu=new Tf,Iu=new Tf,ri=class extends si{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Np.subVectors(i[0],i[1]).add(i[0]),l=Np);let f=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Dp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Dp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);m<1e-4&&(m=1),g<1e-4&&(g=m),p<1e-4&&(p=m),Cu.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,m,p),Pu.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,m,p),Iu.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,m,p)}else this.curveType==="catmullrom"&&(Cu.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Pu.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Iu.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Cu.calc(c),Pu.calc(c),Iu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fp(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function N0(s,e){let t=1-s;return t*t*e}function F0(s,e){return 2*(1-s)*s*e}function U0(s,e){return s*s*e}function io(s,e,t,n){return N0(s,e)+F0(s,t)+U0(s,n)}function O0(s,e){let t=1-s;return t*t*t*e}function k0(s,e){let t=1-s;return 3*t*t*s*e}function B0(s,e){return 3*(1-s)*s*s*e}function z0(s,e){return s*s*s*e}function so(s,e,t,n,i){return O0(s,e)+k0(s,t)+B0(s,n)+z0(s,i)}var vo=class extends si{constructor(e=new te,t=new te,n=new te,i=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new te){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(so(e,i.x,r.x,a.x,o.x),so(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends si{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(so(e,i.x,r.x,a.x,o.x),so(e,i.y,r.y,a.y,o.y),so(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends si{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends si{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends si{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(io(e,i.x,r.x,a.x),io(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends si{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(io(e,i.x,r.x,a.x),io(e,i.y,r.y,a.y),io(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(Fp(o,c.x,l.x,h.x,f.x),Fp(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new te().fromArray(i))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:ri,CubicBezierCurve:vo,CubicBezierCurve3:ul,EllipseCurve:pa,LineCurve:_o,LineCurve3:fl,QuadraticBezierCurve:yo,QuadraticBezierCurve3:Mo,SplineCurve:So}),pl=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new dl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},wo=class extends pl{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new yo(this.currentPoint.clone(),new te(e,t),new te(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new vo(this.currentPoint.clone(),new te(e,t),new te(n,i),new te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new So(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new pa(e,t,n,i,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bi=class extends wo{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new wo().fromJSON(i))}return this}};function G0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Dm(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=X0(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,f=c;for(let d=t;d<i;d+=t){let u=s[d],g=s[d+1];u<o&&(o=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return To(r,a,t,o,c,l,0),a}function Dm(s,e,t,n,i){let r;if(i===ib(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Up(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Up(a/n|0,s[a],s[a+1],r);return r&&ma(r,r.next)&&(Eo(r),r=r.next),r}function or(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ma(t,t.next)||qt(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function To(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Z0(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?H0(s,n,i,r):V0(s)){e.push(c.i,s.i,l.i),Eo(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=W0(or(s),e),To(s,e,t,n,i,r,2)):a===2&&q0(s,e,t,n,i,r):To(or(s),e,t,n,i,r,1);break}}}function V0(s){let e=s.prev,t=s,n=s.next;if(qt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),f=Math.min(o,c,l),d=Math.max(i,r,a),u=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&Qa(i,o,r,c,a,l,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function H0(s,e,t,n){let i=s.prev,r=s,a=s.next;if(qt(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,f=r.y,d=a.y,u=Math.min(o,c,l),g=Math.min(h,f,d),m=Math.max(o,c,l),p=Math.max(h,f,d),b=zu(u,g,e,t,n),x=zu(m,p,e,t,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=b&&y&&y.z<=x;){if(M.x>=u&&M.x<=m&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&Qa(o,h,c,f,l,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=m&&y.y>=g&&y.y<=p&&y!==i&&y!==a&&Qa(o,h,c,f,l,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=b;){if(M.x>=u&&M.x<=m&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&Qa(o,h,c,f,l,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=u&&y.x<=m&&y.y>=g&&y.y<=p&&y!==i&&y!==a&&Qa(o,h,c,f,l,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function W0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ma(n,i)&&Fm(n,t,t.next,i)&&Ao(n,i)&&Ao(i,n)&&(e.push(n.i,t.i,i.i),Eo(t),Eo(t.next),t=s=i),t=t.next}while(t!==s);return or(t)}function q0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&eb(a,o)){let c=Um(a,o);a=or(a,a.next),c=or(c,c.next),To(a,e,t,n,i,r,0),To(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function X0(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Dm(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Q0(l))}i.sort(j0);for(let r=0;r<i.length;r++)t=K0(i[r],t);return t}function j0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function K0(s,e){let t=Y0(s,e);if(!t)return e;let n=Um(t,s);return or(n,n.next),or(t,t.next)}function Y0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(ma(s,t))return t;do{if(ma(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Nm(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);Ao(t,s)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&J0(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function J0(s,e){return qt(s.prev,s,e.prev)<0&&qt(e.next,s,s.next)<0}function Z0(s,e,t,n){let i=s;do i.z===0&&(i.z=zu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,$0(i)}function $0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function zu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Q0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Nm(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Qa(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Nm(s,e,t,n,i,r,a,o)}function eb(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!tb(s,e)&&(Ao(s,e)&&Ao(e,s)&&nb(s,e)&&(qt(s.prev,s,e.prev)||qt(s,e.prev,e))||ma(s,e)&&qt(s.prev,s,s.next)>0&&qt(e.prev,e,e.next)>0)}function qt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ma(s,e){return s.x===e.x&&s.y===e.y}function Fm(s,e,t,n){let i=Wc(qt(s,e,t)),r=Wc(qt(s,e,n)),a=Wc(qt(t,n,s)),o=Wc(qt(t,n,e));return!!(i!==r&&a!==o||i===0&&Hc(s,t,e)||r===0&&Hc(s,n,e)||a===0&&Hc(t,s,n)||o===0&&Hc(t,e,n))}function Hc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Wc(s){return s>0?1:s<0?-1:0}function tb(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Fm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ao(s,e){return qt(s.prev,s,s.next)<0?qt(s,e,s.next)>=0&&qt(s,s.prev,e)>=0:qt(s,e,s.prev)<0||qt(s,s.next,e)<0}function nb(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Um(s,e){let t=Gu(s.i,s.x,s.y),n=Gu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Up(s,e,t,n){let i=Gu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Eo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Gu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ib(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Vu=class{static triangulate(e,t,n=2){return G0(e,t,n)}},Bi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Op(e),kp(n,e);let a=e.length;t.forEach(Op);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,kp(n,t[c]);let o=Vu.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Op(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function kp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ro=class s extends bt{constructor(e=new bi([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Je(i,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,b=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:sb,M,y=!1,w,S,v,_;if(b){M=b.getSpacedPoints(h),y=!0,d=!1;let ee=b.isCatmullRomCurve3?b.closed:!1;w=b.computeFrenetFrames(h,ee),S=new N,v=new N,_=new N}d||(p=0,u=0,g=0,m=0);let R=o.extractPoints(l),E=R.shape,I=R.holes;!Bi.isClockWise(E)&&(E=E.reverse());for(let ee=0,ue=I.length;ee<ue;ee++){let oe=I[ee];Bi.isClockWise(oe)&&(I[ee]=oe.reverse())}function P(ee){let oe=10000000000000001e-36,Re=ee[0];for(let be=1;be<=ee.length;be++){let $e=be%ee.length,Be=ee[$e],ht=Be.x-Re.x,mt=Be.y-Re.y,Mt=ht*ht+mt*mt,O=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Re.x),Math.abs(Re.y)),tn=oe*O*O;if(Mt<=tn){ee.splice($e,1),be--;continue}Re=Be}}P(E),I.forEach(P);let F=I.length,k=E;for(let ee=0;ee<F;ee++){let ue=I[ee];E=E.concat(ue)}function H(ee,ue,oe){return ue||Xe("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ue,oe)}let B=E.length;function j(ee,ue,oe){let Re,be,$e,Be=ee.x-ue.x,ht=ee.y-ue.y,mt=oe.x-ee.x,Mt=oe.y-ee.y,O=Be*Be+ht*ht,tn=Be*Mt-ht*mt;if(Math.abs(tn)>Number.EPSILON){let ut=Math.sqrt(O),It=Math.sqrt(mt*mt+Mt*Mt),le=ue.x-ht/ut,Kt=ue.y+Be/ut,qe=oe.x-Mt/It,Ye=oe.y+mt/It,C=((qe-le)*Mt-(Ye-Kt)*mt)/(Be*Mt-ht*mt);Re=le+Be*C-ee.x,be=Kt+ht*C-ee.y;let T=Re*Re+be*be;if(T<=2)return new te(Re,be);$e=Math.sqrt(T/2)}else{let ut=!1;Be>Number.EPSILON?mt>Number.EPSILON&&(ut=!0):Be<-Number.EPSILON?mt<-Number.EPSILON&&(ut=!0):Math.sign(ht)===Math.sign(Mt)&&(ut=!0),ut?(Re=-ht,be=Be,$e=Math.sqrt(O)):(Re=Be,be=ht,$e=Math.sqrt(O/2))}return new te(Re/$e,be/$e)}let z=[];for(let ee=0,ue=k.length,oe=ue-1,Re=ee+1;ee<ue;ee++,oe++,Re++)oe===ue&&(oe=0),Re===ue&&(Re=0),z[ee]=j(k[ee],k[oe],k[Re]);let K=[],re,de=z.concat();for(let ee=0,ue=F;ee<ue;ee++){let oe=I[ee];re=[];for(let Re=0,be=oe.length,$e=be-1,Be=Re+1;Re<be;Re++,$e++,Be++)$e===be&&($e=0),Be===be&&(Be=0),re[Re]=j(oe[Re],oe[$e],oe[Be]);K.push(re),de=de.concat(re)}let Fe;if(p===0)Fe=Bi.triangulateShape(k,I);else{let ee=[],ue=[];for(let oe=0;oe<p;oe++){let Re=oe/p,be=u*Math.cos(Re*Math.PI/2),$e=g*Math.sin(Re*Math.PI/2)+m;for(let Be=0,ht=k.length;Be<ht;Be++){let mt=H(k[Be],z[Be],$e);He(mt.x,mt.y,-be),Re===0&&ee.push(mt)}for(let Be=0,ht=F;Be<ht;Be++){let mt=I[Be];re=K[Be];let Mt=[];for(let O=0,tn=mt.length;O<tn;O++){let ut=H(mt[O],re[O],$e);He(ut.x,ut.y,-be),Re===0&&Mt.push(ut)}Re===0&&ue.push(Mt)}}Fe=Bi.triangulateShape(ee,ue)}let X=Fe.length,ce=g+m;for(let ee=0;ee<B;ee++){let ue=d?H(E[ee],de[ee],ce):E[ee];y?(v.copy(w.normals[0]).multiplyScalar(ue.x),S.copy(w.binormals[0]).multiplyScalar(ue.y),_.copy(M[0]).add(v).add(S),He(_.x,_.y,_.z)):He(ue.x,ue.y,0)}for(let ee=1;ee<=h;ee++)for(let ue=0;ue<B;ue++){let oe=d?H(E[ue],de[ue],ce):E[ue];y?(v.copy(w.normals[ee]).multiplyScalar(oe.x),S.copy(w.binormals[ee]).multiplyScalar(oe.y),_.copy(M[ee]).add(v).add(S),He(_.x,_.y,_.z)):He(oe.x,oe.y,f/h*ee)}for(let ee=p-1;ee>=0;ee--){let ue=ee/p,oe=u*Math.cos(ue*Math.PI/2),Re=g*Math.sin(ue*Math.PI/2)+m;for(let be=0,$e=k.length;be<$e;be++){let Be=H(k[be],z[be],Re);He(Be.x,Be.y,f+oe)}for(let be=0,$e=I.length;be<$e;be++){let Be=I[be];re=K[be];for(let ht=0,mt=Be.length;ht<mt;ht++){let Mt=H(Be[ht],re[ht],Re);y?He(Mt.x,Mt.y+M[h-1].y,M[h-1].x+oe):He(Mt.x,Mt.y,f+oe)}}}Ce(),Ve();function Ce(){let ee=i.length/3;if(d){let ue=0,oe=B*ue;for(let Re=0;Re<X;Re++){let be=Fe[Re];kt(be[2]+oe,be[1]+oe,be[0]+oe)}ue=h+p*2,oe=B*ue;for(let Re=0;Re<X;Re++){let be=Fe[Re];kt(be[0]+oe,be[1]+oe,be[2]+oe)}}else{for(let ue=0;ue<X;ue++){let oe=Fe[ue];kt(oe[2],oe[1],oe[0])}for(let ue=0;ue<X;ue++){let oe=Fe[ue];kt(oe[0]+B*h,oe[1]+B*h,oe[2]+B*h)}}n.addGroup(ee,i.length/3-ee,0)}function Ve(){let ee=i.length/3,ue=0;ve(k,ue),ue+=k.length;for(let oe=0,Re=I.length;oe<Re;oe++){let be=I[oe];ve(be,ue),ue+=be.length}n.addGroup(ee,i.length/3-ee,1)}function ve(ee,ue){let oe=ee.length;for(;--oe>=0;){let Re=oe,be=oe-1;be<0&&(be=ee.length-1);for(let $e=0,Be=h+p*2;$e<Be;$e++){let ht=B*$e,mt=B*($e+1),Mt=ue+Re+ht,O=ue+be+ht,tn=ue+be+mt,ut=ue+Re+mt;We(Mt,O,tn,ut)}}}function He(ee,ue,oe){c.push(ee),c.push(ue),c.push(oe)}function kt(ee,ue,oe){rt(ee),rt(ue),rt(oe);let Re=i.length/3,be=x.generateTopUV(n,i,Re-3,Re-2,Re-1);xt(be[0]),xt(be[1]),xt(be[2])}function We(ee,ue,oe,Re){rt(ee),rt(ue),rt(Re),rt(ue),rt(oe),rt(Re);let be=i.length/3,$e=x.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);xt($e[0]),xt($e[1]),xt($e[3]),xt($e[1]),xt($e[2]),xt($e[3])}function rt(ee){i.push(c[ee*3+0]),i.push(c[ee*3+1]),i.push(c[ee*3+2])}function xt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new dl[i.type]().fromJSON(i)),new s(n,e.options)}},sb={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new te(r,a),new te(o,c),new te(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[i*3],u=e[i*3+1],g=e[i*3+2],m=e[r*3],p=e[r*3+1],b=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new te(a,1-c),new te(l,1-f),new te(d,1-g),new te(m,1-b)]:[new te(o,1-c),new te(h,1-f),new te(u,1-g),new te(p,1-b)]}};function rb(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cr=class s extends ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Mn=class s extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,f=e/o,d=t/c,u=[],g=[],m=[],p=[];for(let b=0;b<h;b++){let x=b*d-a;for(let M=0;M<l;M++){let y=M*f-r;g.push(y,-x,0),m.push(0,0,1),p.push(M/o),p.push(1-b/c)}}for(let b=0;b<c;b++)for(let x=0;x<o;x++){let M=x+l*b,y=x+l*(b+1),w=x+1+l*(b+1),S=x+1+l*b;u.push(M,y,S),u.push(y,w,S)}this.setIndex(u),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(m,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},lr=class s extends bt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],f=e,d=(t-e)/i,u=new N,g=new te;for(let m=0;m<=i;m++){for(let p=0;p<=n;p++){let b=r+p/n*a;u.x=f*Math.cos(b),u.y=f*Math.sin(b),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let m=0;m<i;m++){let p=m*(n+1);for(let b=0;b<n;b++){let x=b+p,M=x,y=x+n+1,w=x+n+2,S=x+1;o.push(M,y,S),o.push(y,w,S)}}this.setIndex(o),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},us=class s extends bt{constructor(e=new bi([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Je(i,3)),this.setAttribute("normal",new Je(r,3)),this.setAttribute("uv",new Je(a,2));function l(h){let f=i.length/3,d=h.extractPoints(t),u=d.shape,g=d.holes;Bi.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,b=g.length;p<b;p++){let x=g[p];Bi.isClockWise(x)===!0&&(g[p]=x.reverse())}let m=Bi.triangulateShape(u,g);for(let p=0,b=g.length;p<b;p++){let x=g[p];u=u.concat(x)}for(let p=0,b=u.length;p<b;p++){let x=u[p];i.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,b=m.length;p<b;p++){let x=m[p],M=x[0]+f,y=x[1]+f,w=x[2]+f;n.push(M,y,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ab(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function ab(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Zt=class s extends bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new N,d=new N,u=[],g=[],m=[],p=[];for(let b=0;b<=n;b++){let x=[],M=b/n,y=a+M*o,w=e*Math.cos(y),S=Math.sqrt(e*e-w*w),v=0;b===0&&a===0?v=.5/t:b===n&&c===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){let R=_/t,E=i+R*r;f.x=-S*Math.cos(E),f.y=w,f.z=S*Math.sin(E),g.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),p.push(R+v,1-M),x.push(l++)}h.push(x)}for(let b=0;b<n;b++)for(let x=0;x<t;x++){let M=h[b][x+1],y=h[b][x],w=h[b+1][x],S=h[b+1][x+1];(b!==0||a>0)&&u.push(M,y,S),(b!==n-1||c<Math.PI)&&u.push(y,w,S)}this.setIndex(u),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(m,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hr=class s extends bt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],f=[],d=new N,u=new N,g=new N;for(let m=0;m<=n;m++){let p=a+m/n*o;for(let b=0;b<=i;b++){let x=b/i*r;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),l.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(b/i),f.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=i;p++){let b=(i+1)*m+p-1,x=(i+1)*(m-1)+p-1,M=(i+1)*(m-1)+p,y=(i+1)*m+p;c.push(b,x,y),c.push(x,M,y)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var xi=class s extends bt{constructor(e=new Mo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new te,h=new N,f=[],d=[],u=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(u,2));function m(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),x(),b()}function p(M){h=e.getPointAt(M/t,h);let y=a.normals[M],w=a.binormals[M];for(let S=0;S<=i;S++){let v=S/i*Math.PI*2,_=Math.sin(v),R=-Math.cos(v);c.x=R*y.x+_*w.x,c.y=R*y.y+_*w.y,c.z=R*y.z+_*w.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function b(){for(let M=1;M<=t;M++)for(let y=1;y<=i;y++){let w=(i+1)*(M-1)+(y-1),S=(i+1)*M+(y-1),v=(i+1)*M+y,_=(i+1)*(M-1)+y;g.push(w,S,_),g.push(S,v,_)}}function x(){for(let M=0;M<=t;M++)for(let y=0;y<=i;y++)l.x=M/t,l.y=y/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Co=class extends Cn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new we(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function gr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Bp(i))i.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Bp(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Dn(s){let e={};for(let t=0;t<s.length;t++){let n=gr(s[t]);for(let i in n)e[i]=n[i]}return e}function Bp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ob(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Af(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Om={clone:gr,merge:Dn},cb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cb,this.fragmentShader=lb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=ob(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(i.value);break;case"v2":this.uniforms[n].value=new te().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ml=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qt=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nt=class extends Qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gl=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ps(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function eo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function hb(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function zp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function ub(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Wi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Wi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ou:r=e,o=2*t-n;break;case ku:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ou:a=e,c=2*n-t;break;case ku:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),m=g*g,p=m*g,b=-d*p+2*d*m-d*g,x=(1+d)*p+(-1.5-2*d)*m+(-.5+d)*g+1,M=(-1-u)*p+(1.5+u)*m+.5*g,y=u*p-u*m;for(let w=0;w!==o;++w)r[w]=b*a[h+w]+x*a[l+w]+M*a[c+w]+y*a[f+w];return r}},vl=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},_l=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends Wi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(i-t),m=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*m+a[c+p]*g;return r}let d=o*2,u=e-1;for(let g=0;g!==o;++g){let m=a[l+g],p=a[c+g],b=u*d+g*2,x=f[b],M=f[b+1],y=e*d+g*2,w=h[y],S=h[y+1],v=db(n,t,x,w,i);r[g]=km(v,m,M,S,p)}return r}};function km(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function fb(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function db(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=km(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=fb(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Xn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),eo(e.settings)&&(n.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case tr:t=this.InterpolantFactoryMethodLinear;break;case Kc:t=this.InterpolantFactoryMethodSmooth;break;case Fu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return Kc;case this.InterpolantFactoryMethodBezier:return Fu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;eo(this.settings)&&(Gp(this.settings.inTangents,e),Gp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;eo(this.settings)&&(Vp(this.settings.inTangents,e),Vp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Xe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Zg(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Kc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let f=o*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let m=t[f+g];if(m!==t[d+g]||m!==t[u+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,eo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Gp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Vp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=tr;var fs=class extends Xn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=er;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Xn{constructor(e,t,n,i){super(e,t,n,i)}};Po.prototype.ValueTypeName="color";var ds=class extends Xn{constructor(e,t,n,i){super(e,t,n,i)}};ds.prototype.ValueTypeName="number";var Ml=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)ln.slerpFlat(r,0,a,l-o,a,l,c);return r}},ps=class extends Xn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Xn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=er;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends Xn{constructor(e,t,n,i){super(e,t,n,i)}};Fs.prototype.ValueTypeName="vector";var Io=class{constructor(e="",t=-1,n=[],i=xm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(mb(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Xn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=hb(c);c=zp(c,1,h),l=zp(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ds(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let f=h[1],d=i[f];d||(i[f]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function pb(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return Fs;case"color":return Po;case"quaternion":return ps;case"bool":case"boolean":return fs;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function mb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=pb(s.type);if(s.times===void 0){let n=[],i=[];ub(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),eo(s.settings)&&(t.settings={inTangents:Ps(s.settings.inTangents,Float32Array),outTangents:Ps(s.settings.outTangents,Float32Array)}),t}var zi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Hp(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Hp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Hp(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bm=new Sl,qi=class{constructor(e){this.manager=e!==void 0?e:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={},Hu=class extends Error{constructor(e,t){super(e),this.response=t}},ga=class extends qi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(os[e]!==void 0){os[e].push({onLoad:t,onProgress:n,onError:i});return}os[e]=[],os[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=os[e],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,g=u!==0,m=0,p=new ReadableStream({start(b){x();function x(){f.read().then(({done:M,value:y})=>{if(M)b.close();else{m+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:m,total:u});for(let S=0,v=h.length;S<v;S++){let _=h[S];_.onProgress&&_.onProgress(w)}b.enqueue(y),x()}},M=>{b.error(M)})}}});return new Response(p)}else throw new Hu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then(g=>u.decode(g))}}}).then(l=>{zi.add(`file:${e}`,l);let h=os[e];delete os[e];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onLoad&&u.onLoad(l)}}).catch(l=>{let h=os[e];if(h===void 0)throw this.manager.itemError(e),l;delete os[e];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Yr=new WeakMap,wl=class extends qi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Yr.get(a);f===void 0&&(f=[],Yr.set(a,f)),f.push({onLoad:t,onError:i})}return a}let o=na("img");function c(){h(),t&&t(this);let f=Yr.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}Yr.delete(this),r.manager.itemEnd(e)}function l(f){h(),i&&i(f),zi.remove(`image:${e}`);let d=Yr.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(f)}Yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Lo=class extends qi{constructor(e){super(e)}load(e,t,n,i){let r=new hn,a=new wl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ba=class extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Lu=new ze,Wp=new N,qp=new N,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wp),qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===ta||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qc=new N,Xc=new ln,ki=new N,Do=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qc,Xc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qc,Xc,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(qc,Xc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qc,Xc,ki.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Cs=new N,Xp=new te,jp=new te,Jt=class extends Do{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,Xp,jp),t.subVectors(jp,Xp)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(to*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wu=class extends xa{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},No=class extends ba{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},qu=class extends xa{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},gs=class extends ba{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bs=class extends Do{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends xa{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Du=new WeakMap,Fo=class extends qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Du.has(a)===!0?(i&&i(Du.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return zi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Du.set(c,l),zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Jr=-90,Zr=1,va=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(Jr,Zr,e,t);i.layers=this.layers,this.add(i);let r=new Jt(Jr,Zr,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Jr,Zr,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Jr,Zr,e,t);o.layers=this.layers,this.add(o);let c=new Jt(Jr,Zr,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Jr,Zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tl=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ef="\\[\\]\\.:\\/",gb=new RegExp("["+Ef+"]","g"),Rf="[^"+Ef+"]",bb="[^"+Ef.replace("\\.","")+"]",xb=/((?:WC+[\/:])*)/.source.replace("WC",Rf),vb=/(WCOD+)?/.source.replace("WCOD",bb),_b=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),yb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),Mb=new RegExp("^"+xb+vb+_b+yb+"$"),Sb=["material","materials","bones","map"],jc=["__proto__","constructor","prototype"],ju=class{constructor(e,t,n){let i=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gb,"")}static parseTrackName(e){let t=Mb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Sb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(jc.includes(n)||jc.includes(t.objectIndex)||jc.includes(i)||jc.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=ju;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $M=new Float32Array(1);var Ku=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Cf(s,e,t,n){let i=wb(n);switch(t){case pf:return s*e;case Pl:return s*e/i.components*i.byteLength;case Il:return s*e/i.components*i.byteLength;case ks:return s*e*2/i.components*i.byteLength;case Ll:return s*e*2/i.components*i.byteLength;case mf:return s*e*3/i.components*i.byteLength;case vi:return s*e*4/i.components*i.byteLength;case Dl:return s*e*4/i.components*i.byteLength;case Bo:case zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Go:case Vo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:case Ol:return Math.max(s,16)*Math.max(e,8)/4;case Nl:case Ul:return Math.max(s,8)*Math.max(e,8)/2;case kl:case Bl:case Gl:case Vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zl:case Ho:case Hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case jl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case eh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case th:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case nh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ih:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case sh:case rh:case ah:return Math.ceil(s/4)*Math.ceil(e/4)*16;case oh:case ch:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wo:case lh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wb(s){switch(s){case In:case hf:return{byteLength:1,components:1};case wa:case uf:case kn:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case ai:case El:case Ln:return{byteLength:4,components:1};case ff:case df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function og(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ab(s){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,d=h.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,h,f),c.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let f=l.array,d=l.updateRanges;if(s.bindBuffer(h,c),d.length===0)s.bufferSubData(h,0,f);else{d.sort(i);let u=0;for(let g=1;g<d.length;g++){let m=d[u],p=d[g];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++u,d[u]=p)}d.length=u+1;for(let g=0,m=d.length;g<m;g++){let p=d[g];s.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(s.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Eb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ib=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Db=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Jb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,$b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,xx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_x=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Tx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ux=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,jv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Kv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$v=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,t_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,s_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:Eb,alphahash_pars_fragment:Rb,alphamap_fragment:Cb,alphamap_pars_fragment:Pb,alphatest_fragment:Ib,alphatest_pars_fragment:Lb,aomap_fragment:Db,aomap_pars_fragment:Nb,batching_pars_vertex:Fb,batching_vertex:Ub,begin_vertex:Ob,beginnormal_vertex:kb,bsdfs:Bb,iridescence_fragment:zb,bumpmap_pars_fragment:Gb,clipping_planes_fragment:Vb,clipping_planes_pars_fragment:Hb,clipping_planes_pars_vertex:Wb,clipping_planes_vertex:qb,color_fragment:Xb,color_pars_fragment:jb,color_pars_vertex:Kb,color_vertex:Yb,common:Jb,defaultnormal_vertex:Zb,displacementmap_pars_vertex:$b,displacementmap_vertex:Qb,emissivemap_fragment:ex,emissivemap_pars_fragment:tx,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ax,envmap_pars_vertex:ox,envmap_physical_pars_fragment:xx,envmap_vertex:cx,fog_vertex:lx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:fx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:bx,lights_toon_fragment:vx,lights_toon_pars_fragment:_x,lights_phong_fragment:yx,lights_phong_pars_fragment:Mx,lights_physical_fragment:Sx,lights_physical_pars_fragment:wx,lights_fragment_begin:Tx,lights_fragment_maps:Ax,lights_fragment_end:Ex,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Fx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:kx,morphinstance_vertex:Bx,morphcolor_vertex:zx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Hx,normal_fragment_begin:Wx,normal_fragment_maps:qx,normal_pars_fragment:Xx,normal_pars_vertex:jx,normal_vertex:Kx,normalmap_pars_fragment:Yx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Qx,opaque_fragment:ev,packing:tv,premultiplied_alpha_fragment:nv,project_vertex:iv,dithering_fragment:sv,dithering_pars_fragment:rv,roughnessmap_fragment:av,roughnessmap_pars_fragment:ov,shadowmap_pars_fragment:cv,shadowmap_pars_vertex:lv,shadowmap_vertex:hv,shadowmask_pars_fragment:uv,skinbase_vertex:fv,skinning_pars_vertex:dv,skinning_vertex:pv,skinnormal_vertex:mv,specularmap_fragment:gv,specularmap_pars_fragment:bv,tonemapping_fragment:xv,tonemapping_pars_fragment:vv,transmission_fragment:_v,transmission_pars_fragment:yv,uv_pars_fragment:Mv,uv_pars_vertex:Sv,uv_vertex:wv,worldpos_vertex:Tv,background_vert:Av,background_frag:Ev,backgroundCube_vert:Rv,backgroundCube_frag:Cv,cube_vert:Pv,cube_frag:Iv,depth_vert:Lv,depth_frag:Dv,distance_vert:Nv,distance_frag:Fv,equirect_vert:Uv,equirect_frag:Ov,linedashed_vert:kv,linedashed_frag:Bv,meshbasic_vert:zv,meshbasic_frag:Gv,meshlambert_vert:Vv,meshlambert_frag:Hv,meshmatcap_vert:Wv,meshmatcap_frag:qv,meshnormal_vert:Xv,meshnormal_frag:jv,meshphong_vert:Kv,meshphong_frag:Yv,meshphysical_vert:Jv,meshphysical_frag:Zv,meshtoon_vert:$v,meshtoon_frag:Qv,points_vert:e_,points_frag:t_,shadow_vert:n_,shadow_frag:i_,sprite_vert:s_,sprite_frag:r_},Yo=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new mo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ns(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:fr});r.uniforms.tEquirect.value=t;let a=new Ne(i,r),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=cn),new va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new va(1,10,null),this._boxMesh=new Ne(new Ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vs||e.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gh(s,e,t){return new Yo(s,{minFilter:ji,generateMipmaps:e,type:kn,colorSpace:On,depthBuffer:t})}function Ra(s,e,t){return new $t({name:s,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Sn,blending:fr,depthTest:!1,depthWrite:!1})}function zm(s){return Ra(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gm(s){return Ra(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a_=256,Vm=256,o_=512,Lf=class{constructor(e){this._cubeMapGenerator=new mh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Xo(6/r),16),a_),o=Math.min(2*a,Vm),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gh(a,!1,!1),n.texture.minFilter=cn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c_());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===vs||e.mapping===Os?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xo(i),Vm),o_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function c_(){return Ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Me={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Ji={basic:{uniforms:Dn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Dn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Dn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Dn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Dn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new we(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Dn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Dn([Me.points,Me.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Dn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Dn([Me.common,Me.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Dn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Dn([Me.sprite,Me.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Dn([Me.common,Me.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Dn([Me.lights,Me.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ji.physical={uniforms:Dn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var dh={r:0,b:0,g:0},l_=new ze,cg=new Ze;cg.set(-1,0,0,0,1,0,0,0,1);function h_(s,e,t,n,i,r){let a=new we(0),o=i===!0?0:1,c,l,h=null,f=0,d=null,u=new WeakMap,g=null;function m(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let v=S.mapping;(v===vs||v===Os||v===Uo||v===Oo)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(w):S=e.get(S)}return S}function p(w){let S=w.background,v=u.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(w,v));let _=w.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==_){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Lf(s)),v.renderTarget=g.fromTexture(S,_,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function b(w){let S=!1,v=m(w);v===null?M(a,o):v&&v.isColor&&(M(v,1),S=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(w,S){let v=m(S);v&&v.isCubeTexture?(l===void 0&&(l=new Ne(new Ns(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:gr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cg),l.material.toneMapped=at.getTransfer(v.colorSpace)!==At,(h!==v||f!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ne(new Mn(2,2),new $t({name:"BackgroundMaterial",uniforms:gr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=at.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function M(w,S){w.getRGB(dh,Af(s)),t.buffers.color.setClear(dh.r,dh.g,dh.b,S,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:b,addToRenderList:x,dispose:y}}function u_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(I,L,P,F,k){let H=!1,B=f(I,F,P,L);r!==B&&(r=B,l(r.object)),H=u(I,F,P,k),H&&g(I,F,P,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(I,L,P,F),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function f(I,L,P,F){let k=F.wireframe===!0,H=n[L.id];H===void 0&&(H={},n[L.id]=H);let B=I.isInstancedMesh===!0?I.id:0,j=H[B];j===void 0&&(j={},H[B]=j);let z=j[P.id];z===void 0&&(z={},j[P.id]=z);let K=z[k];return K===void 0&&(K=d(c()),z[k]=K),K}function d(I){let L=[],P=[],F=[];for(let k=0;k<t;k++)L[k]=0,P[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:F,object:I,attributes:{},index:null}}function u(I,L,P,F){let k=r.attributes,H=L.attributes,B=0,j=P.getAttributes();for(let z in j)if(j[z].location>=0){let re=k[z],de=H[z];if(de===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),re===void 0||re.attribute!==de||de&&re.data!==de.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(I,L,P,F){let k={},H=L.attributes,B=0,j=P.getAttributes();for(let z in j)if(j[z].location>=0){let re=H[z];re===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(re=I.instanceColor));let de={};de.attribute=re,re&&re.data&&(de.data=re.data),k[z]=de,B++}r.attributes=k,r.attributesNum=B,r.index=F}function m(){let I=r.newAttributes;for(let L=0,P=I.length;L<P;L++)I[L]=0}function p(I){b(I,0)}function b(I,L){let P=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;P[I]=1,F[I]===0&&(s.enableVertexAttribArray(I),F[I]=1),k[I]!==L&&(s.vertexAttribDivisor(I,L),k[I]=L)}function x(){let I=r.newAttributes,L=r.enabledAttributes;for(let P=0,F=L.length;P<F;P++)L[P]!==I[P]&&(s.disableVertexAttribArray(P),L[P]=0)}function M(I,L,P,F,k,H,B){B===!0?s.vertexAttribIPointer(I,L,P,k,H):s.vertexAttribPointer(I,L,P,F,k,H)}function y(I,L,P,F){m();let k=F.attributes,H=P.getAttributes(),B=L.defaultAttributeValues;for(let j in H){let z=H[j];if(z.location>=0){let K=k[j];if(K===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let re=K.normalized,de=K.itemSize,Fe=e.get(K);if(Fe===void 0)continue;let X=Fe.buffer,ce=Fe.type,Ce=Fe.bytesPerElement,Ve=ce===s.INT||ce===s.UNSIGNED_INT||K.gpuType===El;if(K.isInterleavedBufferAttribute){let ve=K.data,He=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,kt=K.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let We=0;We<z.locationSize;We++)b(z.location+We,ve.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let We=0;We<z.locationSize;We++)p(z.location+We);s.bindBuffer(s.ARRAY_BUFFER,X);for(let We=0;We<z.locationSize;We++)M(z.location+We,de/z.locationSize,ce,re,He*Ce,(kt+de/z.locationSize*We)*Ce,Ve)}else{if(K.isInstancedBufferAttribute){for(let ve=0;ve<z.locationSize;ve++)b(z.location+ve,K.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<z.locationSize;ve++)p(z.location+ve);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ve=0;ve<z.locationSize;ve++)M(z.location+ve,de/z.locationSize,ce,re,de*Ce,de/z.locationSize*ve*Ce,Ve)}}else if(B!==void 0){let re=B[j];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(z.location,re);break;case 3:s.vertexAttrib3fv(z.location,re);break;case 4:s.vertexAttrib4fv(z.location,re);break;default:s.vertexAttrib1fv(z.location,re)}}}}x()}function w(){R();for(let I in n){let L=n[I];for(let P in L){let F=L[P];for(let k in F){let H=F[k];for(let B in H)h(H[B].object),delete H[B];delete F[k]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let P in L){let F=L[P];for(let k in F){let H=F[k];for(let B in H)h(H[B].object),delete H[B];delete F[k]}}delete n[I.id]}function v(I){for(let L in n){let P=n[L];for(let F in P){let k=P[F];if(k[I.id]===void 0)continue;let H=k[I.id];for(let B in H)h(H[B].object),delete H[B];delete k[I.id]}}}function _(I){for(let L in n){let P=n[L],F=I.isInstancedMesh===!0?I.id:0,k=P[F];if(k!==void 0){for(let H in k){let B=k[H];for(let j in B)h(B[j].object),delete B[j];delete k[H]}delete P[F],Object.keys(P).length===0&&delete n[L]}}}function R(){E(),a=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:p,disableUnusedAttributes:x}}function f_(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==vi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==In&&v!==Ln&&!_&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),b=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:b,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:S}}function p_(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Ri,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,m=f.clipIntersection,p=f.clipShadows,b=s.get(f);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{let x=r?0:n,M=x*4,y=b.clippingState||null;c.value=y,y=h(g,d,M,u);for(let w=0;w!==M;++w)y[w]=t[w];b.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){let m=f!==null?f.length:0,p=null;if(m!==0){if(p=c.value,g!==!0||p===null){let b=u+m*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<b)&&(p=new Float32Array(b));for(let M=0,y=u;M!==m;++M,y+=4)a.copy(f[M]).applyMatrix4(x,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}var Hm=256,m_=3,g_=20,lg=256,hg=16,b_=3,x_=new N,v_=new we,Ea=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=x_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,g=c.autoClearStencil,m=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(e.background=c.getClearColor(v_));let p=new va(n,i,h);return p.position.copy(o),p.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=g,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hm,Xo(e))}_fromTexture(e,t){e.mapping===vs||e.mapping===Os?this._setSize(e.image.length===0?Hm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gh(e,!1,!1),n=Math.log2(e)-m_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=__(),this._integrationMaterial=y_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hg);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-b_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(lg*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function __(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y_(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M_(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function S_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Uo||u===Oo)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let m=new Yo(g.height);return m.fromEquirectangularTexture(s,d),e.set(d,m),d.addEventListener("dispose",l),o(m.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===Uo||u===Oo,m=u===vs||u===Os;if(g||m){let p=t.get(d),b=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==b)return n===null&&(n=new Ea(s)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||m&&x&&c(x)?(n===null&&(n=new Ea(s)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,u){return u===Uo?d.mapping=vs:u===Oo&&(d.mapping=Os),d}function c(d){let u=0,g=6;for(let m=0;m<g;m++)d[m]!==void 0&&u++;return u===g}function l(d){let u=d.target;u.removeEventListener("dispose",l);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function w_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&mi("WebGLRenderer: "+n+" extension not supported."),i}}}function T_(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let m=r.get(g);m&&(e.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,m){return i[m.id]!==void 0||(m.addEventListener("dispose",o),i[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function h(g){let m=g.attributes;for(let p in m)e.update(m[p],s.ARRAY_BUFFER)}function f(g){let m=g.index,p=g.attributes.position,b=0;if(p===void 0)return;let x=m!==null?m.count:p.count-1,M=p.count>=65535?ca:oa,y=new M(Math.ceil(x/3)*6,1),w=y.array;if(m!==null){let v=m.array;b=m.version;for(let _=0,R=0;_<x;_+=3){let E=v[_+0],I=v[_+1],L=v[_+2];w[R++]=E,w[R++]=I,w[R++]=I,w[R++]=L,w[R++]=L,w[R++]=E}}else{b=p.version;for(let v=0,_=0;v<x;v+=3){let R=v+0,E=v+1,I=v+2;w[_++]=R,w[_++]=E,w[_++]=E,w[_++]=I,w[_++]=I,w[_++]=R}}y.version=b;let S=r.get(g);S&&e.remove(S),r.set(g,y)}function d(g){let m=r.get(g);if(m){let p=g.index;p!==null&&m.version<p.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in i){let m=i[g].deref();m!==void 0&&c(m)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function A_(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,u){u!==0&&(s.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let m=0;for(let p=0;p<u;p++)m+=d[p];t.update(m,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function E_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function R_(s,e,t){let n=new WeakMap,i=new pt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*f),v=new oo(S,y,w,f);v.type=Ln,v.needsUpdate=!0;let _=M*4;for(let E=0;E<f;E++){let I=p[E],L=b[E],P=x[E],F=y*w*4*E;for(let k=0;k<I.count;k++){let H=k*_;u===!0&&(i.fromBufferAttribute(I,k),S[F+H+0]=i.x,S[F+H+1]=i.y,S[F+H+2]=i.z,S[F+H+3]=0),g===!0&&(i.fromBufferAttribute(L,k),S[F+H+4]=i.x,S[F+H+5]=i.y,S[F+H+6]=i.z,S[F+H+7]=0),m===!0&&(i.fromBufferAttribute(P,k),S[F+H+8]=i.x,S[F+H+9]=i.y,S[F+H+10]=i.z,S[F+H+11]=P.itemSize===4?i.w:1)}}d={count:f,texture:v,size:new te(y,w)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function C_(s,e,t,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var P_={[tf]:"LINEAR_TONE_MAPPING",[nf]:"REINHARD_TONE_MAPPING",[sf]:"CINEON_TONE_MAPPING",[rf]:"ACES_FILMIC_TONE_MAPPING",[of]:"AGX_TONE_MAPPING",[cf]:"NEUTRAL_TONE_MAPPING",[af]:"CUSTOM_TONE_MAPPING"};function I_(s,e,t,n,i,r){let a=new xn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new bt;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let f=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ne(h,f),u=new bs(-1,1,1,-1,0,1),g=null,m=null,p=!1,b,x=null,M=[],y=!1,w=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),c!==null&&c.setSize(S,v);for(let _=0;_<M.length;_++){let R=M[_];R.setSize&&R.setSize(S,v)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let v=a.width,_=a.height;M.length>0&&o===null&&(o=new xn(v,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new xn(v,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&M.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new Ci(v,_),r===!0&&(l.format=Ki,l.type=pr)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<M.length;E++){let I=M[E];I.setSize&&I.setSize(v,_),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(S,v){if(p||S.toneMapping===Xi&&M.length===0)return!1;if(x=v,v!==null){let _=v.width,R=v.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return y===!1&&S.setRenderTarget(a),b=S.toneMapping,S.toneMapping=Xi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=b,p=!0;let v=performance.now(),_=(v-w)/1e3;w=v;let R=a,E=o;for(let I=0;I<M.length;I++){let L=M[I];L.enabled!==!1&&(L.render(S,E,R,_),L.needsSwap!==!1&&(R=E,E=E===o?c:o))}if(g!==S.outputColorSpace||m!==S.toneMapping){g=S.outputColorSpace,m=S.toneMapping,f.defines={},at.getTransfer(g)===At&&(f.defines.SRGB_TRANSFER="");let I=P_[m];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(x),S.render(d,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var ug=new hn,fg=new Ci(1,1),dg=new go(1),pg=new oo,mg=new rl,gg=new mo,Wm=[],qm=[],Xm=new Float32Array(16),jm=new Float32Array(9),Km=new Float32Array(4);function Ca(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Wm[i];if(r===void 0&&(r=new Float32Array(i),Wm[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function fn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function xh(s,e){let t=qm[e];t===void 0&&(t=new Int32Array(e),qm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function L_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function D_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),fn(t,e)}}function N_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),fn(t,e)}}function F_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),fn(t,e)}}function U_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;Km.set(n),s.uniformMatrix2fv(this.addr,!1,Km),fn(t,n)}}function O_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;jm.set(n),s.uniformMatrix3fv(this.addr,!1,jm),fn(t,n)}}function k_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;Xm.set(n),s.uniformMatrix4fv(this.addr,!1,Xm),fn(t,n)}}function B_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function z_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),fn(t,e)}}function G_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),fn(t,e)}}function V_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),fn(t,e)}}function H_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function W_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),fn(t,e)}}function q_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),fn(t,e)}}function X_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),fn(t,e)}}function vh(s){return s.version===0&&(s.compareFunction=vf,s.needsUpdate=!0),s}function j_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=vh(fg):r=ug,t.setTexture2D(e||r,i)}function K_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||mg,i)}function Y_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=vh(dg):r=gg,t.setTextureCube(e||r,i)}function J_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||pg,i)}function Z_(s){switch(s){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return F_;case 35674:return U_;case 35675:return O_;case 35676:return k_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return H_;case 36294:return W_;case 36295:return q_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return J_}}function $_(s,e){s.uniform1fv(this.addr,e)}function Q_(s,e){let t=Ca(e,this.size,2);s.uniform2fv(this.addr,t)}function ey(s,e){let t=Ca(e,this.size,3);s.uniform3fv(this.addr,t)}function ty(s,e){let t=Ca(e,this.size,4);s.uniform4fv(this.addr,t)}function ny(s,e){let t=Ca(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function iy(s,e){let t=Ca(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function sy(s,e){let t=Ca(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ry(s,e){s.uniform1iv(this.addr,e)}function ay(s,e){s.uniform2iv(this.addr,e)}function oy(s,e){s.uniform3iv(this.addr,e)}function cy(s,e){s.uniform4iv(this.addr,e)}function ly(s,e){s.uniform1uiv(this.addr,e)}function hy(s,e){s.uniform2uiv(this.addr,e)}function uy(s,e){s.uniform3uiv(this.addr,e)}function fy(s,e){s.uniform4uiv(this.addr,e)}function dy(s,e,t){let n=this.cache,i=e.length,r=xh(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=vh(fg):a=ug;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function py(s,e,t){let n=this.cache,i=e.length,r=xh(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||mg,r[a])}function my(s,e,t){let n=this.cache,i=e.length,r=xh(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=vh(dg):a=gg;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function gy(s,e,t){let n=this.cache,i=e.length,r=xh(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||pg,r[a])}function by(s){switch(s){case 5126:return $_;case 35664:return Q_;case 35665:return ey;case 35666:return ty;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return ay;case 35668:case 35672:return oy;case 35669:case 35673:return cy;case 5125:return ly;case 36294:return hy;case 36295:return uy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}var Df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z_(t.type)}},Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=by(t.type)}},Ff=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Pf=/(\w+)(\])?(\[|\.)?/g;function Ym(s,e){s.seq.push(e),s.map[e.id]=e}function xy(s,e,t){let n=s.name,i=n.length;for(Pf.lastIndex=0;;){let r=Pf.exec(n),a=Pf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Ym(t,l===void 0?new Df(o,s,e):new Nf(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new Ff(o),Ym(t,f)),t=f}}}var Aa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);xy(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Jm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var vy=37297,_y=0;function yy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zm=new Ze;function My(s){at._getMatrix(Zm,at.workingColorSpace,s);let e=`mat3( ${Zm.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case ro:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $m(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+yy(s.getShaderSource(e),o)}else return r}function Sy(s,e){let t=My(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wy={[tf]:"Linear",[nf]:"Reinhard",[sf]:"Cineon",[rf]:"ACESFilmic",[of]:"AgX",[cf]:"Neutral",[af]:"Custom"};function Ty(s,e){let t=wy[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ph=new N;function Ay(){at.getLuminanceCoefficients(ph);let s=ph.x.toFixed(4),e=ph.y.toFixed(4),t=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ey(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function Ry(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ko(s){return s!==""}function Qm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(s){return s.replace(Py,Iy)}function Iy(s,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uf(t)}var Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tg(s){return s.replace(Ly,Dy)}function Dy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ng(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ny={[ur]:"SHADOWMAP_TYPE_PCF",[_a]:"SHADOWMAP_TYPE_VSM"};function Fy(s){return Ny[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uy={[Os]:"ENVMAP_MODE_REFRACTION"};function Oy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Uy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ky={[ef]:"ENVMAP_BLENDING_MULTIPLY",[mm]:"ENVMAP_BLENDING_MIX",[gm]:"ENVMAP_BLENDING_ADD"};function By(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ky[s.combine]||"ENVMAP_BLENDING_NONE"}function zy(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Fy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Oy(t),f=By(t),d=Ey(t),u=Ry(r),g=i.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ko).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ko).join(`
`),p.length>0&&(p+=`
`)):(m=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),p=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?Ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Sy("linearToOutputTexel",t.outputColorSpace),Ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),a=Uf(a),a=Qm(a,t),a=eg(a,t),o=Uf(o),o=Qm(o,t),o=eg(o,t),a=tg(a),o=tg(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+m+a,M=b+p+o,y=Jm(i,i.VERTEX_SHADER,x),w=Jm(i,i.FRAGMENT_SHADER,M);i.attachShader(g,y),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(E){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(g)||"",L=i.getShaderInfoLog(y)||"",P=i.getShaderInfoLog(w)||"",F=I.trim(),k=L.trim(),H=P.trim(),B=!0,j=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,y,w);else{let z=$m(i,y,"vertex"),K=$m(i,w,"fragment");Xe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+z+`
`+K)}else F!==""?ke("WebGLProgram: Program Info Log:",F):(k===""||H==="")&&(j=!1);j&&(E.diagnostics={runnable:B,programLog:F,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(y),i.deleteShader(w),v=new Aa(i,g),_=Cy(i,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(g,vy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_y++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var Gy=0,Of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kf(e),t.set(e,n)),n}},kf=class{constructor(e){this.id=Gy++,this.code=e,this.usedTimes=0}};function Vy(s){return s===ks||s===Ho||s===Wo}function Hy(s,e,t,n,i,r){let a=new co,o=new Of,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,_,R,E,I,L){let P=E.fog,F=I.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||k,H),j=d[v.type],z=n.precision;v.precision!==null&&(z=n.getMaxPrecision(v.precision),z!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,re=K!==void 0?K.length:0,de=0;F.morphAttributes.position!==void 0&&(de=1),F.morphAttributes.normal!==void 0&&(de=2),F.morphAttributes.color!==void 0&&(de=3);let Fe,X,ce,Ce;if(j){let ye=Ji[j];Fe=ye.vertexShader,X=ye.fragmentShader}else{Fe=v.vertexShader,X=v.fragmentShader;let ye=o.getVertexShaderStage(v),it=o.getFragmentShaderStage(v);o.update(v,ye,it),ce=ye.id,Ce=it.id}let Ve=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),He=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,We=!!v.map,rt=!!v.matcap,xt=!!B,ee=xt&&B.isPMREMTexture===!0,ue=!!v.aoMap,oe=!!v.lightMap,Re=!!v.bumpMap&&v.wireframe===!1,be=!!v.normalMap,$e=!!v.displacementMap,Be=!!v.emissiveMap,ht=!!v.metalnessMap,mt=!!v.roughnessMap,Mt=v.anisotropy>0,O=v.clearcoat>0,tn=v.diffuseRoughness>0,ut=v.dispersion>0,It=v.retroreflectivity>0,le=v.iridescence>0,Kt=v.sheen>0,qe=v.transmission>0,Ye=Mt&&!!v.anisotropyMap,C=O&&!!v.clearcoatMap,T=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,ne=tn&&!!v.diffuseRoughnessMap,Q=le&&!!v.iridescenceMap,he=le&&!!v.iridescenceThicknessMap,pe=Kt&&!!v.sheenColorMap,Z=Kt&&!!v.sheenRoughnessMap,$=!!v.specularMap,fe=!!v.specularColorMap,Pe=!!v.specularIntensityMap,D=qe&&!!v.transmissionMap,Y=qe&&!!v.thicknessMap,ie=!!v.gradientMap,ae=!!v.alphaMap,xe=v.alphaTest>0,_e=!!v.alphaHash,je=!!v.extensions,se=Xi;v.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(se=s.toneMapping);let nt=ee?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Oe={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:X,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:Ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:He,instancingColor:He&&I.instanceColor!==null,instancingMorph:He&&I.morphTexture!==null,outputColorSpace:Ve===null?s.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:We,matcap:rt,envMap:xt,envMapMode:xt&&B.mapping,envMapPMREM:ee,envMapMaxLod:ee?nt.length-1:null,envMapSize:ee?nt[0].width:null,aoMap:ue,lightMap:oe,bumpMap:Re,normalMap:be,displacementMap:$e,emissiveMap:Be,normalMapObjectSpace:be&&v.normalMapType===_m,normalMapTangentSpace:be&&v.normalMapType===hh,packedNormalMap:be&&v.normalMapType===hh&&Vy(v.normalMap.format),metalnessMap:ht,roughnessMap:mt,anisotropy:Mt,anisotropyMap:Ye,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:tn,diffuseRoughnessMap:ne,dispersion:ut,retroreflection:It,iridescence:le,iridescenceMap:Q,iridescenceThicknessMap:he,sheen:Kt,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:$,specularColorMap:fe,specularIntensityMap:Pe,transmission:qe,transmissionMap:D,thicknessMap:Y,gradientMap:ie,opaque:v.transparent===!1&&v.blending===ya&&v.alphaToCoverage===!1,alphaMap:ae,alphaTest:xe,alphaHash:_e,combine:v.combine,mapUv:We&&u(v.map.channel),aoMapUv:ue&&u(v.aoMap.channel),lightMapUv:oe&&u(v.lightMap.channel),bumpMapUv:Re&&u(v.bumpMap.channel),normalMapUv:be&&u(v.normalMap.channel),displacementMapUv:$e&&u(v.displacementMap.channel),emissiveMapUv:Be&&u(v.emissiveMap.channel),metalnessMapUv:ht&&u(v.metalnessMap.channel),roughnessMapUv:mt&&u(v.roughnessMap.channel),anisotropyMapUv:Ye&&u(v.anisotropyMap.channel),clearcoatMapUv:C&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(v.sheenRoughnessMap.channel),specularMapUv:$&&u(v.specularMap.channel),specularColorMapUv:fe&&u(v.specularColorMap.channel),specularIntensityMapUv:Pe&&u(v.specularIntensityMap.channel),transmissionMapUv:D&&u(v.transmissionMap.channel),thicknessMapUv:Y&&u(v.thicknessMap.channel),alphaMapUv:ae&&u(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||Mt),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(We||ae),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&be===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:de,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:We&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===At,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===At,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Xt,flipSided:v.side===Sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function m(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(_,v),b(_,v)),_.push(v.customProgramCacheKey),_.join()}function p(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function b(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let _=d[v.type],R;if(_){let E=Ji[_];R=Om.clone(E.uniforms)}else R=v.uniforms;return R}function M(v,_){let R=h.get(_);return R!==void 0?++R.usedTimes:(R=new zy(s,_,v,i),l.push(R),h.set(_,R)),R}function y(v){if(--v.usedTimes===0){let _=l.indexOf(v);l[_]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:S}}function Wy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function qy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ig(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function sg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,m,p,b){let x=s[e];return x===void 0?(x={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:m,renderOrder:d.renderOrder,z:p,group:b},s[e]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=g,x.materialVariant=a(d),x.groupOrder=m,x.renderOrder=d.renderOrder,x.z=p,x.group=b),e++,x}function c(d,u,g,m,p,b,x){x.reversedDepth===!0&&(p=-p);let M=o(d,u,g,m,p,b);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):t.push(M)}function l(d,u,g,m,p,b){let x=o(d,u,g,m,p,b);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function h(d,u){t.length>1&&t.sort(d||qy),n.length>1&&n.sort(u||ig),i.length>1&&i.sort(u||ig)}function f(){for(let d=e,u=s.length;d<u;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:f,sort:h}}function Xy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new sg,s.set(n,[a])):i>=r.length?(a=new sg,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function jy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new we};break;case"SpotLight":t={position:new N,direction:new N,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function Ky(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Yy=0;function Jy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Zy(s){let e=new jy,t=Ky(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new ze,a=new ze;function o(l){let h=0,f=0,d=0,u=0,g=0,m=0,p=0,b=0,x=0,M=0,y=0,w=0,S=0,v=0,_=0,R=0;l.sort(Jy);for(let I=0,L=l.length;I<L;I++){let P=l[I],F=P.color,k=P.intensity,H=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ks?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*k,f+=F.g*k,d+=F.b*k;else if(P.isSunLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,K=t.get(P);K.shadowIntensity=z.intensity,K.shadowBias=z.bias,K.shadowNormalBias=z.normalBias,K.shadowRadius=z.radius,K.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[g]=K,n.sunShadowMap[g]=B;let re=z.getViewportCount();for(let de=0;de<re;de++)n.sunShadowMatrix[m+de]=z.getMatrix(de),n.sunShadowCascade[m+de]=z._cascadeData[de];m+=re,g++}n.sun[u]=j,u++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,K=t.get(P);K.shadowIntensity=z.intensity,K.shadowBias=z.bias,K.shadowNormalBias=z.normalBias,K.shadowRadius=z.radius,K.shadowMapSize=z.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=j,p++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(F).multiplyScalar(k),j.distance=H,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[x]=j;let z=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,z.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[x]=z.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=z.intensity,K.shadowBias=z.bias,K.shadowNormalBias=z.normalBias,K.shadowRadius=z.radius,K.shadowMapSize=z.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=B,v++}x++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(F).multiplyScalar(k),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=j,M++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let z=P.shadow,K=t.get(P);K.shadowIntensity=z.intensity,K.shadowBias=z.bias,K.shadowNormalBias=z.normalBias,K.shadowRadius=z.radius,K.shadowMapSize=z.mapSize,K.shadowCameraNear=z.camera.near,K.shadowCameraFar=z.camera.far,n.pointShadow[b]=K,n.pointShadowMap[b]=B,n.pointShadowMatrix[b]=P.shadow.matrix,S++}n.point[b]=j,b++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(k),j.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[y]=j,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==u||E.directionalLength!==p||E.pointLength!==b||E.spotLength!==x||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==g||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==v||E.numSpotMaps!==_)&&(n.sun.length=u,n.directional.length=p,n.spot.length=x,n.rectArea.length=M,n.point.length=b,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,E.sunLength=u,E.directionalLength=p,E.pointLength=b,E.spotLength=x,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=g,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=v,E.numSpotMaps=_,n.version=Yy++)}function c(l,h){let f=0,d=0,u=0,g=0,m=0,p=0,b=h.matrixWorldInverse;for(let x=0,M=l.length;x<M;x++){let y=l[x];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(b),f++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(b),d++}else if(y.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(b),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(b),g++}else if(y.isRectAreaLight){let w=n.rectArea[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(b),a.identity(),r.copy(y.matrixWorld),r.premultiply(b),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(b),u++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(b),p++}}}return{setup:o,setupView:c,state:n}}function rg(s){let e=new Zy(s),t=[],n=[],i=[];function r(f){h.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function $y(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new rg(s),e.set(i,[o])):r>=a.length?(o=new rg(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],nM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ag=new ze,jo=new N,If=new N;function iM(s,e,t){let n=new Ds,i=new te,r=new te,a=new pt,o=new gl,c=new bl,l={},h=t.maxTextureSize,f={[jn]:Sn,[Sn]:jn,[Xt]:Xt},d=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Qy,fragmentShader:eM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Ne(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let b=this.type;this.render=function(S,v,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Jp&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let R=s.getRenderTarget(),E=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(fr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=b!==this.type;P&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=S.length;F<k;F++){let H=S[F],B=H.shadow;if(B===void 0){ke("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let j=B.getFrameExtents();i.multiply(j),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,B.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===_a){if(H.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new xn(i.x,i.y,{format:ks,type:kn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new Ci(i.x,i.y,Ln),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=Vi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ut,B.map.depthTexture.magFilter=Ut}else H.isPointLight?(B.map=new Yo(i.x),B.map.depthTexture=new go(i.x,ai)):(B.map=new xn(i.x,i.y),B.map.depthTexture=new Ci(i.x,i.y,ai)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=Vi,this.type===ur?(B.map.depthTexture.compareFunction=z?xf:bf,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ut,B.map.depthTexture.magFilter=Ut);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,_);let re=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:_.layers;for(let de=0;de<K;de++){let Fe=B.getCamera(de);if(H.isPointLight){let X=B.camera,ce=B.matrix,Ce=H.distance||X.far;Ce!==X.far&&(X.far=Ce,X.updateProjectionMatrix()),jo.setFromMatrixPosition(H.matrixWorld),X.position.copy(jo),If.copy(X.position),If.add(tM[de]),X.up.copy(nM[de]),X.lookAt(If),X.updateMatrixWorld(),ce.makeTranslation(-jo.x,-jo.y,-jo.z),ag.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ag,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,de),s.clear();else{de===0&&(s.setRenderTarget(B.map),s.clear());let X=B.getViewport(de);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),L.viewport(a)}n=B.getFrustum(de),y(v,_,Fe,H,re,this.type)}B.isPointLightShadow!==!0&&this.type===_a&&x(B,_),B.needsUpdate=!1}b=this.type,p.needsUpdate=!1,s.setRenderTarget(R,E,I)};function x(S,v){let _=e.update(m);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new xn(i.x,i.y,{format:ks,type:kn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,_,d,m,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,_,u,m,null)}function M(S,v,_,R){let E=null,I=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=_.isPointLight===!0?c:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=E.uuid,P=v.uuid,F=l[L];F===void 0&&(F={},l[L]=F);let k=F[P];k===void 0&&(k=E.clone(),F[P]=k,v.addEventListener("dispose",w)),E=k}if(E.visible=v.visible,E.wireframe=v.wireframe,R===_a?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:f[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=s.properties.get(E);L.light=_}return E}function y(S,v,_,R,E,I){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===_a)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let F=e.update(S),k=S.material;if(Array.isArray(k)){let H=F.groups;for(let B=0,j=H.length;B<j;B++){let z=H[B],K=k[z.materialIndex];if(K&&K.visible){let re=M(S,K,R,I);S.onBeforeShadow(s,S,v,_,F,re,z),s.renderBufferDirect(_,null,F,re,S,z),S.onAfterShadow(s,S,v,_,F,re,z)}}}else if(k.visible){let H=M(S,k,R,I);S.onBeforeShadow(s,S,v,_,F,H,null),s.renderBufferDirect(_,null,F,H,S,null),S.onAfterShadow(s,S,v,_,F,H,null)}}let P=S.children;for(let F=0,k=P.length;F<k;F++)y(P[F],v,_,R,E,I)}function w(S){S.target.removeEventListener("dispose",w);for(let _ in l){let R=l[_],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function sM(s,e){function t(){let D=!1,Y=new pt,ie=null,ae=new pt(0,0,0,0);return{setMask:function(xe){ie!==xe&&!D&&(s.colorMask(xe,xe,xe,xe),ie=xe)},setLocked:function(xe){D=xe},setClear:function(xe,_e,je,se,nt){nt===!0&&(xe*=se,_e*=se,je*=se),Y.set(xe,_e,je,se),ae.equals(Y)===!1&&(s.clearColor(xe,_e,je,se),ae.copy(Y))},reset:function(){D=!1,ie=null,ae.set(-1,0,0,0)}}}function n(){let D=!1,Y=!1,ie=null,ae=null,xe=null;return{setReversed:function(_e){if(Y!==_e){let je=e.get("EXT_clip_control");_e?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Y=_e;let se=xe;xe=null,this.setClear(se)}},getReversed:function(){return Y},setTest:function(_e){_e?ve(s.DEPTH_TEST):He(s.DEPTH_TEST)},setMask:function(_e){ie!==_e&&!D&&(s.depthMask(_e),ie=_e)},setFunc:function(_e){if(Y&&(_e=Pm[_e]),ae!==_e){switch(_e){case Jc:s.depthFunc(s.NEVER);break;case Zc:s.depthFunc(s.ALWAYS);break;case $c:s.depthFunc(s.LESS);break;case Qr:s.depthFunc(s.LEQUAL);break;case Qc:s.depthFunc(s.EQUAL);break;case el:s.depthFunc(s.GEQUAL);break;case tl:s.depthFunc(s.GREATER);break;case nl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ae=_e}},setLocked:function(_e){D=_e},setClear:function(_e){xe!==_e&&(xe=_e,Y&&(_e=1-_e),s.clearDepth(_e))},reset:function(){D=!1,ie=null,ae=null,xe=null,Y=!1}}}function i(){let D=!1,Y=null,ie=null,ae=null,xe=null,_e=null,je=null,se=null,nt=null;return{setTest:function(Oe){D||(Oe?ve(s.STENCIL_TEST):He(s.STENCIL_TEST))},setMask:function(Oe){Y!==Oe&&!D&&(s.stencilMask(Oe),Y=Oe)},setFunc:function(Oe,ye,it){(ie!==Oe||ae!==ye||xe!==it)&&(s.stencilFunc(Oe,ye,it),ie=Oe,ae=ye,xe=it)},setOp:function(Oe,ye,it){(_e!==Oe||je!==ye||se!==it)&&(s.stencilOp(Oe,ye,it),_e=Oe,je=ye,se=it)},setLocked:function(Oe){D=Oe},setClear:function(Oe){nt!==Oe&&(s.clearStencil(Oe),nt=Oe)},reset:function(){D=!1,Y=null,ie=null,ae=null,xe=null,_e=null,je=null,se=null,nt=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],m=null,p=!1,b=null,x=null,M=null,y=null,w=null,S=null,v=null,_=new we(0,0,0),R=0,E=!1,I=null,L=null,P=null,F=null,k=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=j>=2);let K=null,re={},de=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),X=new pt().fromArray(de),ce=new pt().fromArray(Fe);function Ce(D,Y,ie,ae){let xe=new Uint8Array(4),_e=s.createTexture();s.bindTexture(D,_e),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let je=0;je<ie;je++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,ae,0,s.RGBA,s.UNSIGNED_BYTE,xe):s.texImage2D(Y+je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xe);return _e}let Ve={};Ve[s.TEXTURE_2D]=Ce(s.TEXTURE_2D,s.TEXTURE_2D,1),Ve[s.TEXTURE_CUBE_MAP]=Ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[s.TEXTURE_2D_ARRAY]=Ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ve[s.TEXTURE_3D]=Ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(s.DEPTH_TEST),a.setFunc(Qr),be(!1),$e(Yu),ve(s.CULL_FACE),oe(fr);function ve(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function He(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function kt(D,Y){return D===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Y&&d[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),d[s.DRAW_FRAMEBUFFER]=Y,d[s.READ_FRAMEBUFFER]=Y,!0):d[D]===Y?!1:(s.bindFramebuffer(D,Y),d[D]=Y,!0)}function We(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),d[D]||null}function rt(D,Y){let ie=g,ae=!1;if(D){ie=u.get(Y),ie===void 0&&(ie=[],u.set(Y,ie));let xe=D.textures;if(ie.length!==xe.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,je=xe.length;_e<je;_e++)ie[_e]=s.COLOR_ATTACHMENT0+_e;ie.length=xe.length,ae=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,ae=!0);ae&&s.drawBuffers(ie)}function xt(D){return m!==D?(s.useProgram(D),m=D,!0):!1}let ee={[dr]:s.FUNC_ADD,[$p]:s.FUNC_SUBTRACT,[Qp]:s.FUNC_REVERSE_SUBTRACT};ee[em]=s.MIN,ee[tm]=s.MAX;let ue={[nm]:s.ZERO,[im]:s.ONE,[sm]:s.SRC_COLOR,[$u]:s.SRC_ALPHA,[hm]:s.SRC_ALPHA_SATURATE,[cm]:s.DST_COLOR,[am]:s.DST_ALPHA,[rm]:s.ONE_MINUS_SRC_COLOR,[Qu]:s.ONE_MINUS_SRC_ALPHA,[lm]:s.ONE_MINUS_DST_COLOR,[om]:s.ONE_MINUS_DST_ALPHA,[um]:s.CONSTANT_COLOR,[fm]:s.ONE_MINUS_CONSTANT_COLOR,[dm]:s.CONSTANT_ALPHA,[pm]:s.ONE_MINUS_CONSTANT_ALPHA};function oe(D,Y,ie,ae,xe,_e,je,se,nt,Oe){if(D===fr){p===!0&&(He(s.BLEND),p=!1);return}if(p===!1&&(ve(s.BLEND),p=!0),D!==Zp){if(D!==b||Oe!==E){if((x!==dr||w!==dr)&&(s.blendEquation(s.FUNC_ADD),x=dr,w=dr),Oe)switch(D){case ya:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ma:s.blendFunc(s.ONE,s.ONE);break;case Ju:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xe("WebGLState: Invalid blending: ",D);break}else switch(D){case ya:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ma:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ju:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",D);break}M=null,y=null,S=null,v=null,_.set(0,0,0),R=0,b=D,E=Oe}return}xe=xe||Y,_e=_e||ie,je=je||ae,(Y!==x||xe!==w)&&(s.blendEquationSeparate(ee[Y],ee[xe]),x=Y,w=xe),(ie!==M||ae!==y||_e!==S||je!==v)&&(s.blendFuncSeparate(ue[ie],ue[ae],ue[_e],ue[je]),M=ie,y=ae,S=_e,v=je),(se.equals(_)===!1||nt!==R)&&(s.blendColor(se.r,se.g,se.b,nt),_.copy(se),R=nt),b=D,E=!1}function Re(D,Y){D.side===Xt?He(s.CULL_FACE):ve(s.CULL_FACE);let ie=D.side===Sn;Y&&(ie=!ie),be(ie),D.blending===ya&&D.transparent===!1?oe(fr):oe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ae=D.stencilWrite;o.setTest(ae),ae&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):He(s.SAMPLE_ALPHA_TO_COVERAGE)}function be(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function $e(D){D!==Kp?(ve(s.CULL_FACE),D!==L&&(D===Yu?s.cullFace(s.BACK):D===Yp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):He(s.CULL_FACE),L=D}function Be(D){D!==P&&(B&&s.lineWidth(D),P=D)}function ht(D,Y,ie){D?(ve(s.POLYGON_OFFSET_FILL),(F!==Y||k!==ie)&&(F=Y,k=ie,a.getReversed()&&(Y=-Y,ie=-ie),s.polygonOffset(Y,ie))):He(s.POLYGON_OFFSET_FILL)}function mt(D){D?ve(s.SCISSOR_TEST):He(s.SCISSOR_TEST)}function Mt(D){D===void 0&&(D=s.TEXTURE0+H-1),K!==D&&(s.activeTexture(D),K=D)}function O(D,Y,ie){ie===void 0&&(K===null?ie=s.TEXTURE0+H-1:ie=K);let ae=re[ie];ae===void 0&&(ae={type:void 0,texture:void 0},re[ie]=ae),(ae.type!==D||ae.texture!==Y)&&(K!==ie&&(s.activeTexture(ie),K=ie),s.bindTexture(D,Y||Ve[D]),ae.type=D,ae.texture=Y)}function tn(){let D=re[K];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ut(){try{s.compressedTexImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function It(){try{s.compressedTexImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function le(){try{s.texSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Kt(){try{s.texSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function qe(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Ye(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function C(){try{s.texStorage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function G(){try{s.texImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function ne(){try{s.texImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Q(D){return f[D]!==void 0?f[D]:s.getParameter(D)}function he(D,Y){f[D]!==Y&&(s.pixelStorei(D,Y),f[D]=Y)}function pe(D){X.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),X.copy(D))}function Z(D){ce.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ce.copy(D))}function $(D,Y){let ie=l.get(Y);ie===void 0&&(ie=new WeakMap,l.set(Y,ie));let ae=ie.get(D);ae===void 0&&(ae=s.getUniformBlockIndex(Y,D.name),s.uniformBlockBinding(Y,ae,ae),ie.set(D,ae))}function fe(D,Y,ie){let xe=l.get(Y).get(D);c[xe]!==ie&&(s.bindBufferBase(s.UNIFORM_BUFFER,xe,ie),c[xe]=ie)}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,re={},d={},c={},u=new WeakMap,g=[],m=null,p=!1,b=null,x=null,M=null,y=null,w=null,S=null,v=null,_=new we(0,0,0),R=0,E=!1,I=null,L=null,P=null,F=null,k=null,X.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:He,bindFramebuffer:kt,getBoundFramebuffer:We,drawBuffers:rt,useProgram:xt,setBlending:oe,setMaterial:Re,setFlipSided:be,setCullFace:$e,setLineWidth:Be,setPolygonOffset:ht,setScissorTest:mt,activeTexture:Mt,bindTexture:O,unbindTexture:tn,compressedTexImage2D:ut,compressedTexImage3D:It,texImage2D:G,texImage3D:ne,pixelStorei:he,getParameter:Q,updateUBOMapping:$,uniformBlockBinding:fe,texStorage2D:C,texStorage3D:T,texSubImage2D:le,texSubImage3D:Kt,compressedTexSubImage2D:qe,compressedTexSubImage3D:Ye,scissor:pe,viewport:Z,reset:Pe}}function rM(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,m=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(C,T){return p?new OffscreenCanvas(C,T):na("canvas")}function x(C,T,G){let ne=1,Q=Ye(C);if((Q.width>G||Q.height>G)&&(ne=G/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(ne*Q.width),pe=Math.floor(ne*Q.height);d===void 0&&(d=b(he,pe));let Z=T?b(he,pe):d;return Z.width=he,Z.height=pe,Z.getContext("2d").drawImage(C,0,0,he,pe),ke("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+he+"x"+pe+")."),Z}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function M(C){return C.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,T,G,ne,Q,he=!1){if(C!==null){if(s[C]!==void 0)return s[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe;ne&&(pe=e.get("EXT_texture_norm16"),pe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===s.RED&&(G===s.FLOAT&&(Z=s.R32F),G===s.HALF_FLOAT&&(Z=s.R16F),G===s.UNSIGNED_BYTE&&(Z=s.R8),G===s.UNSIGNED_SHORT&&pe&&(Z=pe.R16_EXT),G===s.SHORT&&pe&&(Z=pe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.R8UI),G===s.UNSIGNED_SHORT&&(Z=s.R16UI),G===s.UNSIGNED_INT&&(Z=s.R32UI),G===s.BYTE&&(Z=s.R8I),G===s.SHORT&&(Z=s.R16I),G===s.INT&&(Z=s.R32I)),T===s.RG&&(G===s.FLOAT&&(Z=s.RG32F),G===s.HALF_FLOAT&&(Z=s.RG16F),G===s.UNSIGNED_BYTE&&(Z=s.RG8),G===s.UNSIGNED_SHORT&&pe&&(Z=pe.RG16_EXT),G===s.SHORT&&pe&&(Z=pe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RG8UI),G===s.UNSIGNED_SHORT&&(Z=s.RG16UI),G===s.UNSIGNED_INT&&(Z=s.RG32UI),G===s.BYTE&&(Z=s.RG8I),G===s.SHORT&&(Z=s.RG16I),G===s.INT&&(Z=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),G===s.UNSIGNED_INT&&(Z=s.RGB32UI),G===s.BYTE&&(Z=s.RGB8I),G===s.SHORT&&(Z=s.RGB16I),G===s.INT&&(Z=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),G===s.UNSIGNED_INT&&(Z=s.RGBA32UI),G===s.BYTE&&(Z=s.RGBA8I),G===s.SHORT&&(Z=s.RGBA16I),G===s.INT&&(Z=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_SHORT&&pe&&(Z=pe.RGB16_EXT),G===s.SHORT&&pe&&(Z=pe.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),T===s.RGBA){let $=he?ro:at.getTransfer(Q);G===s.FLOAT&&(Z=s.RGBA32F),G===s.HALF_FLOAT&&(Z=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Z=$===At?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&pe&&(Z=pe.RGBA16_EXT),G===s.SHORT&&pe&&(Z=pe.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(C,T){let G;return C?T===null||T===ai||T===pr?G=s.DEPTH24_STENCIL8:T===Ln?G=s.DEPTH32F_STENCIL8:T===wa&&(G=s.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ai||T===pr?G=s.DEPTH_COMPONENT24:T===Ln?G=s.DEPTH_COMPONENT32F:T===wa&&(G=s.DEPTH_COMPONENT16),G}function _(C,T){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ut&&C.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,g.add(T),m.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(g.delete(T),m.unregister(T))}function I(C){P(C.target)}function L(C){F(C.target)}function P(C){C.removeEventListener("dispose",I),E(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function F(C){C.removeEventListener("dispose",L),E(C),j(C)}function k(){for(let C of g){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):P(T))}g.clear(),f.clear()}function H(C){let T=n.get(C);if(T.__webglInit===void 0)return;let G=C.source,ne=u.get(G);if(ne){let Q=ne[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(C),Object.keys(ne).length===0&&u.delete(G)}n.remove(C)}function B(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let G=C.source,ne=u.get(G);delete ne[T.__cacheKey],a.memory.textures--}function j(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&P(G),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let he=0;he<T.__webglFramebuffer[Q].length;he++)s.deleteFramebuffer(T.__webglFramebuffer[Q][he]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ne=C.textures;for(let Q=0,he=ne.length;Q<he;Q++){let pe=n.get(ne[Q]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(ne[Q])}n.remove(C)}let z=0;function K(){z=0}function re(){return z}function de(C){z=C}function Fe(){let C=z;return C>=i.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,C}function X(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ce(C,T){let G=n.get(C);if(C.isVideoTexture&&Kt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ne=C.image;if(ne===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(G,C,T);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function Ce(C,T){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){oe(G,C,T);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function Ve(C,T){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){oe(G,C,T);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function ve(C,T){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Re(G,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let He={[Gi]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[ea]:s.MIRRORED_REPEAT},kt={[Ut]:s.NEAREST,[Sa]:s.NEAREST_MIPMAP_NEAREST,[ko]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Al]:s.LINEAR_MIPMAP_NEAREST,[ji]:s.LINEAR_MIPMAP_LINEAR},We={[Mm]:s.NEVER,[vf]:s.ALWAYS,[Sm]:s.LESS,[bf]:s.LEQUAL,[wm]:s.EQUAL,[xf]:s.GEQUAL,[Tm]:s.GREATER,[Am]:s.NOTEQUAL};function rt(C,T){let G=T.magFilter,ne=T.minFilter;if(T.type===Ln&&T.format!==Vi&&T.format!==Ki&&e.has("OES_texture_float_linear")===!1&&((G!==Ut||ne!==Ut&&ne!==Sa)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ut,ne=ne!==Ut&&ne!==cn&&T.mipmaps.length>0?Sa:Ut),s.texParameteri(C,s.TEXTURE_WRAP_S,He[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,He[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,He[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,kt[G]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,kt[ne]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,We[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ut||T.minFilter!==ko&&T.minFilter!==ji||T.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xt(C,T){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));let ne=T.source,Q=u.get(ne);Q===void 0&&(Q={},u.set(ne,Q));let he=X(T);if(he!==C.__cacheKey){Q[he]===void 0&&(Q[he]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[he].usedTimes++;let pe=Q[C.__cacheKey];pe!==void 0&&(Q[C.__cacheKey].usedTimes--,pe.usedTimes===0&&B(T)),C.__cacheKey=he,C.__webglTexture=Q[he].texture}return G}function ee(C,T,G){return Math.floor(Math.floor(C/G)/T)}function ue(C,T,G,ne){let he=C.updateRanges;if(he.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,ne,T.data);else{he.sort((Pe,D)=>Pe.start-D.start);let pe=0;for(let Pe=1;Pe<he.length;Pe++){let D=he[pe],Y=he[Pe],ie=D.start+D.count,ae=ee(Y.start,T.width,4),xe=ee(D.start,T.width,4);Y.start<=ie+1&&ae===xe&&ee(Y.start+Y.count-1,T.width,4)===ae?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++pe,he[pe]=Y)}he.length=pe+1;let Z=t.getParameter(s.UNPACK_ROW_LENGTH),$=t.getParameter(s.UNPACK_SKIP_PIXELS),fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Pe=0,D=he.length;Pe<D;Pe++){let Y=he[Pe],ie=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),xe=ie%T.width,_e=Math.floor(ie/T.width),je=ae,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(s.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(s.TEXTURE_2D,0,xe,_e,je,se,G,ne,T.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Z),t.pixelStorei(s.UNPACK_SKIP_PIXELS,$),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe)}}function oe(C,T,G){let ne=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=s.TEXTURE_3D);let Q=xt(C,T),he=T.source;t.bindTexture(ne,C.__webglTexture,s.TEXTURE0+G);let pe=n.get(he);if(he.version!==pe.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let se=at.getPrimaries(at.workingColorSpace),nt=T.colorSpace===_s?null:at.getPrimaries(T.colorSpace),Oe=T.colorSpace===_s||se===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let $=x(T.image,!1,i.maxTextureSize);$=qe(T,$);let fe=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),D=S(T.internalFormat,fe,Pe,T.normalized,T.colorSpace,T.isVideoTexture);rt(ne,T);let Y,ie=T.mipmaps,ae=T.isVideoTexture!==!0,xe=pe.__version===void 0||Q===!0,_e=he.dataReady,je=_(T,$);if(T.isDepthTexture)D=v(T.format===Ki,T.type),xe&&(ae?t.texStorage2D(s.TEXTURE_2D,1,D,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,D,$.width,$.height,0,fe,Pe,null));else if(T.isDataTexture)if(ie.length>0){ae&&xe&&t.texStorage2D(s.TEXTURE_2D,je,D,ie[0].width,ie[0].height);for(let se=0,nt=ie.length;se<nt;se++)Y=ie[se],ae?_e&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Y.width,Y.height,fe,Pe,Y.data):t.texImage2D(s.TEXTURE_2D,se,D,Y.width,Y.height,0,fe,Pe,Y.data);T.generateMipmaps=!1}else ae?(xe&&t.texStorage2D(s.TEXTURE_2D,je,D,$.width,$.height),_e&&ue(T,$,fe,Pe)):t.texImage2D(s.TEXTURE_2D,0,D,$.width,$.height,0,fe,Pe,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,D,ie[0].width,ie[0].height,$.depth);for(let se=0,nt=ie.length;se<nt;se++)if(Y=ie[se],T.format!==vi)if(fe!==null)if(ae){if(_e)if(T.layerUpdates.size>0){let Oe=Cf(Y.width,Y.height,T.format,T.type);for(let ye of T.layerUpdates){let it=Y.data.subarray(ye*Oe/Y.data.BYTES_PER_ELEMENT,(ye+1)*Oe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,ye,Y.width,Y.height,1,fe,it)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,$.depth,fe,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,D,Y.width,Y.height,$.depth,0,Y.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?_e&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,$.depth,fe,Pe,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,D,Y.width,Y.height,$.depth,0,fe,Pe,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&xe&&t.texStorage2D(s.TEXTURE_2D,je,D,ie[0].width,ie[0].height);for(let se=0,nt=ie.length;se<nt;se++)Y=ie[se],T.format!==vi?fe!==null?ae?_e&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,Y.width,Y.height,fe,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,se,D,Y.width,Y.height,0,Y.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?_e&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Y.width,Y.height,fe,Pe,Y.data):t.texImage2D(s.TEXTURE_2D,se,D,Y.width,Y.height,0,fe,Pe,Y.data)}else if(T.isDataArrayTexture)if(ae){if(xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,D,$.width,$.height,$.depth),_e)if(T.layerUpdates.size>0){let se=Cf($.width,$.height,T.format,T.type);for(let nt of T.layerUpdates){let Oe=$.data.subarray(nt*se/$.data.BYTES_PER_ELEMENT,(nt+1)*se/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,$.width,$.height,1,fe,Pe,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,fe,Pe,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,D,$.width,$.height,$.depth,0,fe,Pe,$.data);else if(T.isData3DTexture)ae?(xe&&t.texStorage3D(s.TEXTURE_3D,je,D,$.width,$.height,$.depth),_e&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,fe,Pe,$.data)):t.texImage3D(s.TEXTURE_3D,0,D,$.width,$.height,$.depth,0,fe,Pe,$.data);else if(T.isFramebufferTexture){if(xe)if(ae)t.texStorage2D(s.TEXTURE_2D,je,D,$.width,$.height);else{let se=$.width,nt=$.height;for(let Oe=0;Oe<je;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,D,se,nt,0,fe,Pe,null),se>>=1,nt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let se=s.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==se){se.appendChild($),f.add(T),se.onpaint=it=>{let nn=it.changedElements;for(let Mi of f)nn.includes(Mi.image)&&(Mi.needsUpdate=!0)},se.requestPaint();return}let nt;try{nt=se.getElementImageDefaultSize($)}catch(it){if(it.name!=="InvalidStateError")throw it;se.requestPaint();return}let Oe=Math.ceil(nt.width),ye=Math.ceil(nt.height);if(Oe===0||ye===0)return;(xe||C.__width!==Oe||C.__height!==ye)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Oe,ye,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Oe,C.__height=ye),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,$,{width:Oe,height:ye}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&xe){let se=Ye(ie[0]);t.texStorage2D(s.TEXTURE_2D,je,D,se.width,se.height)}for(let se=0,nt=ie.length;se<nt;se++)Y=ie[se],ae?_e&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,fe,Pe,Y):t.texImage2D(s.TEXTURE_2D,se,D,fe,Pe,Y);T.generateMipmaps=!1}else if(ae){if(xe){let se=Ye($);t.texStorage2D(s.TEXTURE_2D,je,D,se.width,se.height)}_e&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,Pe,$)}else t.texImage2D(s.TEXTURE_2D,0,D,fe,Pe,$);M(T)&&T.mipmapsAutoUpdate===!0&&y(ne),pe.__version=he.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Re(C,T,G){if(T.image.length!==6)return;let ne=xt(C,T),Q=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let he=n.get(Q);if(Q.version!==he.__version||ne===!0){t.activeTexture(s.TEXTURE0+G);let pe=at.getPrimaries(at.workingColorSpace),Z=T.colorSpace===_s?null:at.getPrimaries(T.colorSpace),$=T.colorSpace===_s||pe===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let fe=T.isCompressedTexture||T.image[0].isCompressedTexture,Pe=T.image[0]&&T.image[0].isDataTexture,D=[];for(let ye=0;ye<6;ye++)!fe&&!Pe?D[ye]=x(T.image[ye],!0,i.maxCubemapSize):D[ye]=Pe?T.image[ye].image:T.image[ye],D[ye]=qe(T,D[ye]);let Y=D[0],ie=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),xe=S(T.internalFormat,ie,ae,T.normalized,T.colorSpace),_e=T.isVideoTexture!==!0,je=he.__version===void 0||ne===!0,se=Q.dataReady,nt=_(T,Y);rt(s.TEXTURE_CUBE_MAP,T);let Oe;if(T.isDepthTexture){if(xe=v(T.format===Ki,T.type),je)if(_e)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,xe,Y.width,Y.height);else for(let ye=0;ye<6;ye++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,Y.width,Y.height,0,ie,ae,null)}else if(fe){_e&&je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,xe,Y.width,Y.height);for(let ye=0;ye<6;ye++){Oe=D[ye].mipmaps;for(let it=0;it<Oe.length;it++){let nn=Oe[it];T.format!==vi?ie!==null?_e?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,0,0,nn.width,nn.height,ie,nn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,xe,nn.width,nn.height,0,nn.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,0,0,nn.width,nn.height,ie,ae,nn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,xe,nn.width,nn.height,0,ie,ae,nn.data)}}}else{if(Oe=T.mipmaps,_e&&je){Oe.length>0&&nt++;let ye=Ye(D[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Pe){_e?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,D[ye].width,D[ye].height,ie,ae,D[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,D[ye].width,D[ye].height,0,ie,ae,D[ye].data);for(let it=0;it<Oe.length;it++){let Mi=Oe[it].image[ye].image;_e?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,0,0,Mi.width,Mi.height,ie,ae,Mi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,xe,Mi.width,Mi.height,0,ie,ae,Mi.data)}}else{_e?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ie,ae,D[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,ie,ae,D[ye]);for(let it=0;it<Oe.length;it++){let nn=Oe[it];_e?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,0,0,ie,ae,nn.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,xe,ie,ae,nn.image[ye])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),he.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function be(C,T,G,ne,Q,he){let pe=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),$=S(G.internalFormat,pe,Z,G.normalized,G.colorSpace),fe=n.get(T),Pe=n.get(G);if(Pe.__renderTarget=T,!fe.__hasExternalTextures){let D=Math.max(1,T.width>>he),Y=Math.max(1,T.height>>he);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,he,$,D,Y,T.depth,0,pe,Z,null):t.texImage2D(Q,he,$,D,Y,0,pe,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),le(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,Q,Pe.__webglTexture,0,It(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,Q,Pe.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(C,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let ne=T.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,he=v(T.stencilBuffer,Q),pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;le(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(T),he,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(T),he,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,he,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,C)}else{let ne=T.textures;for(let Q=0;Q<ne.length;Q++){let he=ne[Q],pe=r.convert(he.format,he.colorSpace),Z=r.convert(he.type),$=S(he.internalFormat,pe,Z,he.normalized,he.colorSpace);le(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(T),$,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(T),$,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,$,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Be(C,T,G){let ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let he=ne?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||he.width!==T.width||he.height!==T.height)&&(he.width=T.width,he.height=T.height,T.depthTexture.needsUpdate=!0),ne?ve(T.depthTexture,0):ce(T.depthTexture,0);let pe=Q.__webglTexture,Z=It(T),$=ne?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,fe=T.depthTexture.format===Ki?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Vi)le(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,$,pe,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,fe,$,pe,0);else if(T.depthTexture.format===Ki)le(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,$,pe,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,fe,$,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(C){let T=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ne=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=ne}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)Be(T.__webglFramebuffer[ne],C,ne);else C.texture.mipmaps.length>0?Be(T.__webglFramebuffer[0],C,0):Be(T.__webglFramebuffer,C,0);else if(G){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=s.createRenderbuffer(),$e(T.__webglDepthbuffer[ne],C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,he)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),$e(T.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,he)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(C,T,G){let ne=n.get(C);T!==void 0&&be(ne.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&ht(C)}function Mt(C){let T=C.texture,G=n.get(C),ne=n.get(T);C.addEventListener("dispose",L),R(C);let Q=C.textures,he=C.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=T.version,a.memory.textures++),he){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let $=0;$<T.mipmaps.length;$++)G.__webglFramebuffer[Z][$]=s.createFramebuffer()}else G.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)G.__webglFramebuffer[Z]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(pe)for(let Z=0,$=Q.length;Z<$;Z++){let fe=n.get(Q[Z]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&le(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let $=Q[Z];G.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let fe=r.convert($.format,$.colorSpace),Pe=r.convert($.type),D=S($.internalFormat,fe,Pe,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),Y=It(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,D,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),$e(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),rt(s.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)be(G.__webglFramebuffer[Z][$],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else be(G.__webglFramebuffer[Z],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Z=0,$=Q.length;Z<$;Z++){let fe=Q[Z],Pe=n.get(fe),D=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,Pe.__webglTexture),rt(D,fe),be(G.__webglFramebuffer,C,fe,s.COLOR_ATTACHMENT0+Z,D,0),M(fe)&&y(D)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),rt(Z,T),T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)be(G.__webglFramebuffer[$],C,T,s.COLOR_ATTACHMENT0,Z,$);else be(G.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,Z,0);M(T)?y(Z):T.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ht(C)}function O(C){let T=C.textures;for(let G=0,ne=T.length;G<ne;G++){let Q=T[G];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let he=w(C),pe=n.get(Q).__webglTexture;t.bindTexture(he,pe),y(he),t.unbindTexture()}}}let tn=[];function ut(C){if(C.samples>0){if(le(C)===!1){let T=C.textures,G=C.width,ne=C.height,Q=s.COLOR_BUFFER_BIT,he=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=n.get(C),Z=T.length>1;if(Z)for(let fe=0;fe<T.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let fe=0;fe<T.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Pe=n.get(T[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pe,0)}s.blitFramebuffer(0,0,G,ne,0,0,G,ne,Q,s.NEAREST),c===!0&&(tn.length=0,tn.push(s.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&tn.push(he),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let fe=0;fe<T.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Pe=n.get(T[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,Pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function It(C){return Math.min(i.maxSamples,C.samples)}function le(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Kt(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function qe(C,T){let G=C.colorSpace,ne=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==On&&G!==_s&&(at.getTransfer(G)===At?(ne!==vi||Q!==In)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",G)),T}function Ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Fe,this.resetTextureUnits=K,this.getTextureUnits=re,this.setTextureUnits=de,this.setTexture2D=ce,this.setTexture2DArray=Ce,this.setTexture3D=Ve,this.setTextureCube=ve,this.rebindTextures=mt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=be,this.useMultisampledRTT=le,this.dispose=k}function aM(s,e){function t(n,i=_s){let r,a=at.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===Rl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ff)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===hf)return s.BYTE;if(n===uf)return s.SHORT;if(n===wa)return s.UNSIGNED_SHORT;if(n===El)return s.INT;if(n===ai)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===kn)return s.HALF_FLOAT;if(n===pf)return s.ALPHA;if(n===mf)return s.RGB;if(n===vi)return s.RGBA;if(n===Vi)return s.DEPTH_COMPONENT;if(n===Ki)return s.DEPTH_STENCIL;if(n===Pl)return s.RED;if(n===Il)return s.RED_INTEGER;if(n===ks)return s.RG;if(n===Ll)return s.RG_INTEGER;if(n===Dl)return s.RGBA_INTEGER;if(n===Bo||n===zo||n===Go||n===Vo)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Fl||n===Ul||n===Ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Bl||n===zl||n===Gl||n===Vl||n===Ho||n===Hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Bl)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ho)return r.COMPRESSED_RG11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wl||n===ql||n===Xl||n===jl||n===Kl||n===Yl||n===Jl||n===Zl||n===$l||n===Ql||n===eh||n===th||n===nh||n===ih)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===th)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ih)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sh||n===rh||n===ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sh)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===ch||n===Wo||n===lh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var oM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:oM,fragmentShader:cM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends Hi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null,m=typeof XRWebGLBinding<"u",p=new Bf,b={},x=t.getContextAttributes(),M=null,y=null,w=[],S=[],v=new te,_=null,R=null,E=new Jt;E.viewport=new pt;let I=new Jt;I.viewport=new pt;let L=[E,I],P=new Tl,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ce=w[X];return ce===void 0&&(ce=new ra,w[X]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(X){let ce=w[X];return ce===void 0&&(ce=new ra,w[X]=ce),ce.getGripSpace()},this.getHand=function(X){let ce=w[X];return ce===void 0&&(ce=new ra,w[X]=ce),ce.getHandSpace()};function H(X){let ce=S.indexOf(X.inputSource);if(ce===-1)return;let Ce=w[ce];Ce!==void 0&&(Ce.update(X.inputSource,X.frame,l||a),Ce.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",j);for(let X=0;X<w.length;X++){let ce=S[X];ce!==null&&(S[X]=null,w[X].disconnect(ce))}F=null,k=null,p.reset();for(let X in b)delete b[X];if(e.setRenderTarget(M),u=null,d=null,f=null,i=null,y=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",B),i.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ve=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=x.stencil?Ki:Vi,Ve=x.stencil?pr:ai);let He={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(He),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xn(d.textureWidth,d.textureHeight,{format:vi,type:In,depthTexture:new Ci(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,Ce),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new xn(u.framebufferWidth,u.framebufferHeight,{format:vi,type:In,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(X){for(let ce=0;ce<X.removed.length;ce++){let Ce=X.removed[ce],Ve=S.indexOf(Ce);Ve>=0&&(S[Ve]=null,w[Ve].disconnect(Ce))}for(let ce=0;ce<X.added.length;ce++){let Ce=X.added[ce],Ve=S.indexOf(Ce);if(Ve===-1){for(let He=0;He<w.length;He++)if(He>=S.length){S.push(Ce),Ve=He;break}else if(S[He]===null){S[He]=Ce,Ve=He;break}if(Ve===-1)break}let ve=w[Ve];ve&&ve.connect(Ce)}}function z(X,ce){ce===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ce.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ce=X.near,Ce=X.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(Ce=p.depthFar)),P.near=I.near=E.near=ce,P.far=I.far=E.far=Ce,(F!==P.near||k!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,k=P.far),P.layers.mask=X.layers.mask|6,E.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Ve=X.parent,ve=P.cameras;z(P,Ve);for(let He=0;He<ve.length;He++)z(ve[He],Ve);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),K(X,P,Ve)};function K(X,ce,Ce){Ce===null?X.matrix.copy(ce.matrixWorld):(X.matrix.copy(Ce.matrixWorld),X.matrix.invert(),X.matrix.multiply(ce.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ce.projectionMatrix),X.projectionMatrixInverse.copy(ce.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(X){return b[X]};let re=null;function de(X,ce){if(h=ce.getViewerPose(l||a),g=ce,h!==null){let Ce=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let Ve=!1;Ce.length!==P.cameras.length&&(P.cameras.length=0,Ve=!0);for(let We=0;We<Ce.length;We++){let rt=Ce[We],xt=null;if(u!==null)xt=u.getViewport(rt);else{let ue=f.getViewSubImage(d,rt);xt=ue.viewport,We===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let ee=L[We];ee===void 0&&(ee=new Jt,ee.layers.enable(We),ee.viewport=new pt,L[We]=ee),ee.matrix.fromArray(rt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(rt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(xt.x,xt.y,xt.width,xt.height),We===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ve===!0&&P.cameras.push(ee)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let We=f.getDepthInformation(Ce[0]);We&&We.isValid&&We.texture&&p.init(We,i.renderState)}if(ve&&ve.includes("camera-access")&&m){e.state.unbindTexture(),f=n.getBinding();for(let We=0;We<Ce.length;We++){let rt=Ce[We].camera;if(rt){let xt=b[rt];xt||(xt=new bo,b[rt]=xt);let ee=f.getCameraImage(rt);xt.sourceTexture=ee}}}}for(let Ce=0;Ce<w.length;Ce++){let Ve=S[Ce],ve=w[Ce];Ve!==null&&ve!==void 0&&ve.update(Ve,ce,l||a)}re&&re(X,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Fe=new og;Fe.setAnimationLoop(de),this.setAnimationLoop=function(X){re=X},this.dispose=function(){}}},lM=new ze,bg=new Ze;bg.set(-1,0,0,0,1,0,0,0,1);function hM(s,e){function t(p,b){p.matrixAutoUpdate===!0&&p.updateMatrix(),b.value.copy(p.matrix)}function n(p,b){b.color.getRGB(p.fogColor.value,Af(s)),b.isFog?(p.fogNear.value=b.near,p.fogFar.value=b.far):b.isFogExp2&&(p.fogDensity.value=b.density)}function i(p,b,x,M,y){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?r(p,b):b.isMeshLambertMaterial?(r(p,b),b.envMap&&(p.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(r(p,b),f(p,b)):b.isMeshPhongMaterial?(r(p,b),h(p,b),b.envMap&&(p.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(r(p,b),d(p,b),b.isMeshPhysicalMaterial&&u(p,b,y)):b.isMeshMatcapMaterial?(r(p,b),g(p,b)):b.isMeshDepthMaterial?r(p,b):b.isMeshDistanceMaterial?(r(p,b),m(p,b)):b.isMeshNormalMaterial?r(p,b):b.isLineBasicMaterial?(a(p,b),b.isLineDashedMaterial&&o(p,b)):b.isPointsMaterial?c(p,b,x,M):b.isSpriteMaterial?l(p,b):b.isShadowMaterial?(p.color.value.copy(b.color),p.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function r(p,b){p.opacity.value=b.opacity,b.color&&p.diffuse.value.copy(b.color),b.emissive&&p.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(p.map.value=b.map,t(b.map,p.mapTransform)),b.alphaMap&&(p.alphaMap.value=b.alphaMap,t(b.alphaMap,p.alphaMapTransform)),b.bumpMap&&(p.bumpMap.value=b.bumpMap,t(b.bumpMap,p.bumpMapTransform),p.bumpScale.value=b.bumpScale,b.side===Sn&&(p.bumpScale.value*=-1)),b.normalMap&&(p.normalMap.value=b.normalMap,t(b.normalMap,p.normalMapTransform),p.normalScale.value.copy(b.normalScale),b.side===Sn&&p.normalScale.value.negate()),b.displacementMap&&(p.displacementMap.value=b.displacementMap,t(b.displacementMap,p.displacementMapTransform),p.displacementScale.value=b.displacementScale,p.displacementBias.value=b.displacementBias),b.emissiveMap&&(p.emissiveMap.value=b.emissiveMap,t(b.emissiveMap,p.emissiveMapTransform)),b.specularMap&&(p.specularMap.value=b.specularMap,t(b.specularMap,p.specularMapTransform)),b.alphaTest>0&&(p.alphaTest.value=b.alphaTest);let x=e.get(b),M=x.envMap,y=x.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(lM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bg),p.reflectivity.value=b.reflectivity,p.ior.value=b.ior,p.refractionRatio.value=b.refractionRatio),b.lightMap&&(p.lightMap.value=b.lightMap,p.lightMapIntensity.value=b.lightMapIntensity,t(b.lightMap,p.lightMapTransform)),b.aoMap&&(p.aoMap.value=b.aoMap,p.aoMapIntensity.value=b.aoMapIntensity,t(b.aoMap,p.aoMapTransform))}function a(p,b){p.diffuse.value.copy(b.color),p.opacity.value=b.opacity,b.map&&(p.map.value=b.map,t(b.map,p.mapTransform))}function o(p,b){p.dashSize.value=b.dashSize,p.totalSize.value=b.dashSize+b.gapSize,p.scale.value=b.scale}function c(p,b,x,M){p.diffuse.value.copy(b.color),p.opacity.value=b.opacity,p.size.value=b.size*x,p.scale.value=M*.5,b.map&&(p.map.value=b.map,t(b.map,p.uvTransform)),b.alphaMap&&(p.alphaMap.value=b.alphaMap,t(b.alphaMap,p.alphaMapTransform)),b.alphaTest>0&&(p.alphaTest.value=b.alphaTest)}function l(p,b){p.diffuse.value.copy(b.color),p.opacity.value=b.opacity,p.rotation.value=b.rotation,b.map&&(p.map.value=b.map,t(b.map,p.mapTransform)),b.alphaMap&&(p.alphaMap.value=b.alphaMap,t(b.alphaMap,p.alphaMapTransform)),b.alphaTest>0&&(p.alphaTest.value=b.alphaTest)}function h(p,b){p.specular.value.copy(b.specular),p.shininess.value=Math.max(b.shininess,1e-4)}function f(p,b){b.gradientMap&&(p.gradientMap.value=b.gradientMap)}function d(p,b){p.metalness.value=b.metalness,b.metalnessMap&&(p.metalnessMap.value=b.metalnessMap,t(b.metalnessMap,p.metalnessMapTransform)),p.roughness.value=b.roughness,b.roughnessMap&&(p.roughnessMap.value=b.roughnessMap,t(b.roughnessMap,p.roughnessMapTransform)),b.envMap&&(p.envMapIntensity.value=b.envMapIntensity)}function u(p,b,x){p.ior.value=b.ior,b.diffuseRoughness>0&&(p.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=b.diffuseRoughnessMap,t(b.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),b.sheen>0&&(p.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),p.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(p.sheenColorMap.value=b.sheenColorMap,t(b.sheenColorMap,p.sheenColorMapTransform)),b.sheenRoughnessMap&&(p.sheenRoughnessMap.value=b.sheenRoughnessMap,t(b.sheenRoughnessMap,p.sheenRoughnessMapTransform))),b.clearcoat>0&&(p.clearcoat.value=b.clearcoat,p.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(p.clearcoatMap.value=b.clearcoatMap,t(b.clearcoatMap,p.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,t(b.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(p.clearcoatNormalMap.value=b.clearcoatNormalMap,t(b.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===Sn&&p.clearcoatNormalScale.value.negate())),b.dispersion>0&&(p.dispersion.value=b.dispersion),b.retroreflectivity>0&&(p.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(p.iridescence.value=b.iridescence,p.iridescenceIOR.value=b.iridescenceIOR,p.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(p.iridescenceMap.value=b.iridescenceMap,t(b.iridescenceMap,p.iridescenceMapTransform)),b.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=b.iridescenceThicknessMap,t(b.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),b.transmission>0&&(p.transmission.value=b.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),b.transmissionMap&&(p.transmissionMap.value=b.transmissionMap,t(b.transmissionMap,p.transmissionMapTransform)),p.thickness.value=b.thickness,b.thicknessMap&&(p.thicknessMap.value=b.thicknessMap,t(b.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=b.attenuationDistance,p.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(p.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(p.anisotropyMap.value=b.anisotropyMap,t(b.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=b.specularIntensity,p.specularColor.value.copy(b.specularColor),b.specularColorMap&&(p.specularColorMap.value=b.specularColorMap,t(b.specularColorMap,p.specularColorMapTransform)),b.specularIntensityMap&&(p.specularIntensityMap.value=b.specularIntensityMap,t(b.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,b){b.matcap&&(p.matcap.value=b.matcap)}function m(p,b){let x=e.get(b).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function uM(s,e,t,n){let i={},r={};function a(x,M){let y=M.program;n.uniformBlockBinding(x,y,i[x.id])}function o(x,M){let y=i[x.id];y===void 0&&(g(x),y=c(x),i[x.id]=y,x.addEventListener("dispose",p));let w=M.program;n.updateUBOMapping(x,w);let S=e.render.frame;r[x.id]!==S&&(l(x),r[x.id]=S)}function c(x){let M=s.createBuffer(),y=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function l(x){let M=i[x.id],y=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,v=y.length;S<v;S++){let _=y[S];if(Array.isArray(_))for(let R=0,E=_.length;R<E;R++)h(_[R],S,R,w);else h(_,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,y,w){if(d(x,M,y,w)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let _=0;for(let R=0;R<v.length;R++){let E=v[R],I=m(E,!0);f(E,x.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,x.__data)}}function f(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function d(x,M,y,w){let S=x.value,v=M+"_"+y;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let _=w[v],R=!1;for(let E=0;E<S.length;E++)u(S[E],_,E)===!0&&(R=!0);return R}return u(S,w,v)}function u(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let w=M[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function g(x){let M=x.uniforms,y=0,w=16;for(let v=0,_=M.length;v<_;v++){let R=Array.isArray(M[v])?M[v]:[M[v]];for(let E=0,I=R.length;E<I;E++){let L=R[E],P=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(M[v])||Array.isArray(L.value),k=y;for(let B=0,j=P.length;B<j;B++){let z=P[B],K=m(z,F),re=y%w,de=re%K.boundary,Fe=re+de;y+=de,Fe!==0&&w-Fe<K.storage&&(y+=w-Fe),B===0&&(k=y),y+=K.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((y-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let S=y%w;return S>0&&(y+=w-S),x.__size=y,x.__cache={},this}function m(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let M=x.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function b(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:b}}var fM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function dM(){return Yi===null&&(Yi=new ua(fM,16,16,ks,kn),Yi.name="DFG_LUT",Yi.minFilter=cn,Yi.magFilter=cn,Yi.wrapS=di,Yi.wrapT=di,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var bh=class{constructor(e={}){let{canvas:t=Em(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=In}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=u,p=new Set([Dl,Ll,Il]),b=new Set([In,ai,wa,pr,Rl,Cl]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,v=[],_=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,L=null,P=null,F=null,k=null;this._outputColorSpace=Wt;let H=0,B=0,j=null,z=-1,K=null,re=new pt,de=new pt,Fe=null,X=new we(0),ce=0,Ce=t.width,Ve=t.height,ve=1,He=null,kt=null,We=new pt(0,0,Ce,Ve),rt=new pt(0,0,Ce,Ve),xt=!1,ee=new Ds,ue=new al,oe=!1,Re=!1,be=new ze,$e=new N,Be=new pt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Mt(){return j===null?ve:1}let O=n;function tn(A,U){return t.getContext(A,U)}let ut,It,le,Kt,qe,Ye,C,T,G,ne,Q,he,pe,Z,$,fe,Pe,D,Y,ie,ae,xe,_e;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){let U="webgl2";if(O=tn(U,A),O===null)throw tn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(A){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Xe("WebGLRenderer: "+A.message),A}function je(){ut=new w_(O),ut.init(),ae=new aM(O,ut),It=new d_(O,ut,e,ae),le=new sM(O,ut),It.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),P=O.createFramebuffer(),F=O.createFramebuffer(),k=O.createFramebuffer(),Kt=new E_(O),qe=new Wy,Ye=new rM(O,ut,le,qe,It,ae,Kt),C=new S_(E),T=new Ab(O),xe=new u_(O,T),G=new T_(O,T,Kt,xe),ne=new C_(O,G,T,xe,Kt),D=new R_(O,It,Ye),$=new p_(qe),Q=new Hy(E,C,ut,It,xe,$),he=new hM(E,qe),pe=new Xy,Z=new $y(ut),Pe=new h_(E,C,le,ne,g,c),fe=new iM(E,ne,It),_e=new uM(O,Kt,It,le),Y=new f_(O,ut,Kt),ie=new A_(O,ut,Kt),Kt.programs=Q.programs,E.capabilities=It,E.extensions=ut,E.properties=qe,E.renderLists=pe,E.shadowMap=fe,E.state=le,E.info=Kt}m!==In&&(R=new I_(m,t.width,t.height,o,i,r));let se=new zf(E,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A===void 0||A===ve||(ve=A,this.setSize(Ce,Ve,!1))},this.getSize=function(A){return A.set(Ce,Ve)},this.setSize=function(A,U,q=!0){if(se.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=A,Ve=U,t.width=Math.floor(A*ve),t.height=Math.floor(U*ve),q===!0&&(t.style.width=A+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Ce*ve,Ve*ve).floor()},this.setDrawingBufferSize=function(A,U,q){Ce=A,Ve=U,ve=q,t.width=Math.floor(A*q),t.height=Math.floor(U*q),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(m===In){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(re)},this.getViewport=function(A){return A.copy(We)},this.setViewport=function(A,U,q,V){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,U,q,V),le.viewport(re.copy(We).multiplyScalar(Mt()).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,U,q,V){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,U,q,V),le.scissor(de.copy(rt).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){le.setScissorTest(xt=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){kt=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,q=!0){let V=0;if(A){let W=!1;if(j!==null){let me=j.texture.format;W=p.has(me)}if(W){let me=j.texture.type,Le=b.has(me),ge=Pe.getClearColor(),Se=Pe.getClearAlpha(),Ge=ge.r,Ke=ge.g,gt=ge.b;Le?(x[0]=Ge,x[1]=Ke,x[2]=gt,x[3]=Se,O.clearBufferuiv(O.COLOR,0,x)):(M[0]=Ge,M[1]=Ke,M[2]=gt,M[3]=Se,O.clearBufferiv(O.COLOR,0,M))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),R!==null&&R.dispose(),Pe.dispose(),pe.dispose(),Z.dispose(),Ye.dispose(),qe.dispose(),C.dispose(),ne.dispose(),G.dispose(),xe.dispose(),_e.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Gd),se.removeEventListener("sessionend",Vd),Xs.stop()};function nt(A){A.preventDefault(),ao("WebGLRenderer: Context Lost."),I=!0}function Oe(){ao("WebGLRenderer: Context Restored."),I=!1;let A=Kt.autoReset,U=fe.enabled,q=fe.autoUpdate,V=fe.needsUpdate,W=fe.type;je(),Kt.autoReset=A,fe.enabled=U,fe.autoUpdate=q,fe.needsUpdate=V,fe.type=W}function ye(A){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function it(A){let U=A.target;U.removeEventListener("dispose",it),nn(U)}function nn(A){Mi(A),qe.remove(A)}function Mi(A){let U=qe.get(A).programs;U!==void 0&&(U.forEach(function(q){Q.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,q,V,W,me){U===null&&(U=ht);let Le=W.isMesh&&W.matrixWorld.determinantAffine()<0,ge=Xg(A,U,q,V,W);le.setMaterial(V,Le);let Se=q.index,Ge=1;if(V.wireframe===!0){if(Se=G.getWireframeAttribute(q),Se===void 0)return;Ge=2}let Ke=q.drawRange,gt=q.attributes.position,Ue=Ke.start*Ge,ft=(Ke.start+Ke.count)*Ge;me!==null&&(Ue=Math.max(Ue,me.start*Ge),ft=Math.min(ft,(me.start+me.count)*Ge)),Se!==null?(Ue=Math.max(Ue,0),ft=Math.min(ft,Se.count)):gt!=null&&(Ue=Math.max(Ue,0),ft=Math.min(ft,gt.count));let Yt=ft-Ue;if(Yt<0||Yt===1/0)return;xe.setup(W,V,ge,q,Se);let Ft,Lt=Y;if(Se!==null&&(Ft=T.get(Se),Lt=ie,Lt.setIndex(Ft)),W.isMesh)V.wireframe===!0?(le.setLineWidth(V.wireframeLinewidth*Mt()),Lt.setMode(O.LINES)):Lt.setMode(O.TRIANGLES);else if(W.isLine){let Tn=V.linewidth;Tn===void 0&&(Tn=1),le.setLineWidth(Tn*Mt()),W.isLineSegments?Lt.setMode(O.LINES):W.isLineLoop?Lt.setMode(O.LINE_LOOP):Lt.setMode(O.LINE_STRIP)}else W.isPoints?Lt.setMode(O.POINTS):W.isSprite&&Lt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Tn=W._multiDrawStarts,De=W._multiDrawCounts,Fn=W._multiDrawCount,Tt=Se?T.get(Se).bytesPerElement:1,js=qe.get(V).currentProgram.getUniforms();for(let An=0;An<Fn;An++)js.setValue(O,"_gl_DrawID",An),Lt.render(Tn[An]/Tt,De[An])}else if(W.isInstancedMesh)Lt.renderInstances(Ue,Yt,W.count);else if(q.isInstancedBufferGeometry){let Tn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,De=Math.min(q.instanceCount,Tn);Lt.renderInstances(Ue,Yt,De)}else Lt.render(Ue,Yt)};function zd(A,U,q,V){L!==null&&A.isNodeMaterial&&L.setObject(V,A),oe===!0&&$.setState(A,q,!1),A.transparent===!0&&A.side===Xt&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,za(A,U,V),A.side=jn,A.needsUpdate=!0,za(A,U,V),A.side=Xt):za(A,U,V)}this.compile=function(A,U,q=null){q===null&&(q=A),L!==null&&L.renderStart(A,U,q),S=Z.get(q),S.init(U),_.push(S),q.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),A!==q&&A.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Re=this.localClippingEnabled,oe=$.init(this.clippingPlanes,Re),oe===!0&&$.setGlobalState(this.clippingPlanes,U),L!==null&&fe.render(S.state.shadowsArray,q,U);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Le=0;Le<me.length;Le++){let ge=me[Le];zd(ge,q,U,W),V.add(ge)}else zd(me,q,U,W),V.add(me)}),S=_.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(A,U,q=null){let V=this.compile(A,U,q);return new Promise(W=>{function me(){if(V.forEach(function(Le){let Se=qe.get(Le).currentProgram;(Se===void 0||Se.isReady())&&V.delete(Le)}),V.size===0){W(A);return}setTimeout(me,10)}ut.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let nu=null;function Wg(A){nu&&nu(A)}function Gd(){Xs.stop()}function Vd(){Xs.start()}let Xs=new og;Xs.setAnimationLoop(Wg),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(A){nu=A,se.setAnimationLoop(A),A===null?Xs.stop():Xs.start()},se.addEventListener("sessionstart",Gd),se.addEventListener("sessionend",Vd),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,U);let q=se.enabled===!0&&se.isPresenting===!0,V=R!==null&&(j===null||q)&&R.begin(E,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,U,j),S=Z.get(A,_.length),S.init(U),S.state.textureUnits=Ye.getTextureUnits(),_.push(S),be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ue.setFromArrayCamera(U):ee.setFromProjectionMatrix(be,pi,U.reversedDepth),Re=this.localClippingEnabled,oe=$.init(this.clippingPlanes,Re),w=pe.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Le=E.xr.getDepthSensingMesh();Le!==null&&iu(Le,U,-1/0,E.sortObjects)}iu(A,U,0,E.sortObjects),w.finish(),L!==null&&L.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(He,kt),mt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,mt&&Pe.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),oe===!0&&$.beginShadows();let W=S.state.shadowsArray;if(fe.render(W,A,U),oe===!0&&$.endShadows(),(V&&R.hasRenderPass())===!1){let Le=w.opaque,ge=w.transmissive;if(S.setupLights(),U.isArrayCamera){let Se=U.cameras;if(ge.length>0)for(let Ge=0,Ke=Se.length;Ge<Ke;Ge++){let gt=Se[Ge];Wd(Le,ge,A,gt)}mt&&Pe.render(A);for(let Ge=0,Ke=Se.length;Ge<Ke;Ge++){let gt=Se[Ge];Hd(w,A,gt,gt.viewport)}}else ge.length>0&&Wd(Le,ge,A,U),mt&&Pe.render(A),Hd(w,A,U)}j!==null&&B===0&&(Ye.updateMultisampleRenderTarget(j),Ye.updateRenderTargetMipmap(j)),V&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,U),xe.resetDefaultState(),z=-1,K=null,_.pop(),_.length>0?(S=_[_.length-1],Ye.setTextureUnits(S.state.textureUnits),oe===!0&&$.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,L!==null&&L.renderEnd()};function iu(A,U,q,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Le=U.isArrayCamera?ue:ee;if(!A.frustumCulled||A.intersectsFrustum(Le)){V&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);let ge=ne.update(A),Se=A.material;Se.visible&&w.push(A,ge,Se,q,Be.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Le=U.isArrayCamera?ue:ee;if(!A.frustumCulled||A.intersectsFrustum(Le)){let ge=ne.update(A),Se=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Be.copy(ge.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(Se)){let Ge=ge.groups;for(let Ke=0,gt=Ge.length;Ke<gt;Ke++){let Ue=Ge[Ke],ft=Se[Ue.materialIndex];ft&&ft.visible&&w.push(A,ge,ft,q,Be.z,Ue,U)}}else Se.visible&&w.push(A,ge,Se,q,Be.z,null,U)}}}let me=A.children;for(let Le=0,ge=me.length;Le<ge;Le++)iu(me[Le],U,q,V)}function Hd(A,U,q,V){let{opaque:W,transmissive:me,transparent:Le}=A;S.setupLightsView(q),oe===!0&&$.setGlobalState(E.clippingPlanes,q),V&&le.viewport(re.copy(V)),W.length>0&&uc(W,U,q),me.length>0&&uc(me,U,q),Le.length>0&&uc(Le,U,q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Wd(A,U,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Ue=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new xn(1,1,{generateMipmaps:!0,type:Ue?kn:In,minFilter:ji,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let me=S.state.transmissionRenderTarget[V.id],Le=V.viewport||re;me.setSize(Le.z*E.transmissionResolutionScale,Le.w*E.transmissionResolutionScale);let ge=E.getRenderTarget(),Se=E.getActiveCubeFace(),Ge=E.getActiveMipmapLevel();E.setRenderTarget(me),E.getClearColor(X),ce=E.getClearAlpha(),ce<1&&E.setClearColor(16777215,.5),E.clear(),mt&&Pe.render(q);let Ke=E.toneMapping;E.toneMapping=Xi;let gt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),oe===!0&&$.setGlobalState(E.clippingPlanes,V),uc(A,q,V),Ye.updateMultisampleRenderTarget(me),Ye.updateRenderTargetMipmap(me),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ft=0,Yt=U.length;ft<Yt;ft++){let Ft=U[ft],{object:Lt,geometry:Tn,material:De,group:Fn}=Ft;if(De.side===Xt&&Lt.layers.test(V.layers)){let Tt=De.side;De.side=Sn,De.needsUpdate=!0,qd(Lt,q,V,Tn,De,Fn),De.side=Tt,De.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ye.updateMultisampleRenderTarget(me),Ye.updateRenderTargetMipmap(me))}E.setRenderTarget(ge,Se,Ge),E.setClearColor(X,ce),gt!==void 0&&(V.viewport=gt),E.toneMapping=Ke}function uc(A,U,q){let V=U.isScene===!0?U.overrideMaterial:null;for(let W=0,me=A.length;W<me;W++){let Le=A[W],{object:ge,geometry:Se,group:Ge}=Le,Ke=Le.material;Ke.allowOverride===!0&&V!==null&&(Ke=V),ge.layers.test(q.layers)&&qd(ge,U,q,Se,Ke,Ge)}}function qd(A,U,q,V,W,me){L!==null&&W.isNodeMaterial&&L.setObject(A,W),A.onBeforeRender(E,U,q,V,W,me),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(E,U,q,V,A,me),W.transparent===!0&&W.side===Xt&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,E.renderBufferDirect(q,U,V,W,A,me),W.side=jn,W.needsUpdate=!0,E.renderBufferDirect(q,U,V,W,A,me),W.side=Xt):E.renderBufferDirect(q,U,V,W,A,me),A.onAfterRender(E,U,q,V,W,me)}function Xd(A){let U=0;for(let q of A)q.texture!==null&&U++;return U}function za(A,U,q){U.isScene!==!0&&(U=ht);let V=qe.get(A),W=S.state.lights,me=S.state.shadowsArray,Le=W.state.version,ge=Q.getParameters(A,W.state,me,U,q,S.state.lightProbeGridArray),Se=Q.getProgramCacheKey(ge),Ge=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=C.get(A.envMap||V.environment,Ke),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",it),Ge=new Map,V.programs=Ge,V.programVariants=new Map);let gt=Ge.get(Se);if(gt!==void 0){if(V.currentProgram===gt&&V.lightsStateVersion===Le)return Kd(A,ge),gt}else ge.uniforms=Q.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,q,ge),A.onBeforeCompile(ge,E),gt=Q.acquireProgram(ge,Se),Ge.set(Se,gt),V.uniforms=ge.uniforms;let Ue=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=$.uniform),Kd(A,ge),V.needsLights=Kg(A),V.lightsStateVersion=Le,V.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.sunLights.value=W.state.sun,Ue.sunLightShadows.value=W.state.sunShadow,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.sunShadowMatrix.value=W.state.sunShadowMatrix,Ue.sunShadowCascade.value=W.state.sunShadowCascade,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Xd(S.state.lightProbeGridArray),V.currentProgram=gt,V.uniformsList=null,gt}function qg(A,U,q,V,W){let me=qe.get(A),Le=me.currentProgram.id+","+V+","+W,ge=me.programVariants.get(Le);return ge===void 0?(ge=za(A,U,q),me.programVariants.set(Le,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=W),ge}function jd(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Aa.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Kd(A,U){let q=qe.get(A);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Xg(A,U,q,V,W){U.isScene!==!0&&(U=ht),Ye.resetTextureUnits();let me=U.fog,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,ge=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:at.workingColorSpace,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ge=C.get(V.envMap||Le,Se),Ke=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,gt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ue=!!q.morphAttributes.position,ft=!!q.morphAttributes.normal,Yt=!!q.morphAttributes.color,Ft=Xi;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ft=E.toneMapping);let Lt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tn=Lt!==void 0?Lt.length:0,De=qe.get(V),Fn=S.state.lights;if(oe===!0&&(Re===!0||A!==K)){let Bt=A===K&&V.id===z;$.setState(V,A,Bt)}let Tt=!1,js=!1;V.version===De.__version?De.needsLights&&De.lightsStateVersion!==Fn.state.version||W.isBatchedMesh&&De.batching===!1||!W.isBatchedMesh&&De.batching===!0||W.isBatchedMesh&&De.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&De.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&De.instancing===!1||!W.isInstancedMesh&&De.instancing===!0||W.isSkinnedMesh&&De.skinning===!1||!W.isSkinnedMesh&&De.skinning===!0||W.isInstancedMesh&&De.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&De.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&De.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&De.instancingMorph===!1&&W.morphTexture!==null||De.envMap!==Ge||V.fog===!0&&De.fog!==me||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==$.numPlanes||De.numIntersection!==$.numIntersection)||De.vertexAlphas!==Ke||De.vertexTangents!==gt||De.morphTargets!==Ue||De.morphNormals!==ft||De.morphColors!==Yt||De.morphTargetsCount!==Tn||De.numLightProbeGrids!==Xd(S.state.lightProbeGridArray)?Tt=!0:(De.outputColorSpace!==ge||De.toneMapping!==Ft)&&(js=!0):(Tt=!0,De.__version=V.version);let An=De.currentProgram;(Tt===!0||js===!0)&&(An=js===!0?qg(V,U,W,ge,Ft):za(V,U,W),L&&V.isNodeMaterial&&L.onUpdateProgram(V,An,De));let fc=!1,Ts=!1,Ks=!1,_t=An.getUniforms(),bn=De.uniforms;if(le.useProgram(An.program)&&(fc=!0,Ts=!0,Ks=!0),V.id!==z&&(z=V.id,Ts=!0),fc||K!==A){le.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(O,"projectionMatrix",A.projectionMatrix),_t.setValue(O,"viewMatrix",A.matrixWorldInverse);let on=_t.map.cameraPosition;on!==void 0&&on.setValue(O,$e.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&_t.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&_t.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,Ts=!0,Ks=!0)}if(De.needsLights&&(Fn.state.sunShadowMap.length>0&&_t.setValue(O,"sunShadowMap",Fn.state.sunShadowMap,Ye),Fn.state.directionalShadowMap.length>0&&_t.setValue(O,"directionalShadowMap",Fn.state.directionalShadowMap,Ye),Fn.state.spotShadowMap.length>0&&_t.setValue(O,"spotShadowMap",Fn.state.spotShadowMap,Ye),Fn.state.pointShadowMap.length>0&&_t.setValue(O,"pointShadowMap",Fn.state.pointShadowMap,Ye)),W.isSkinnedMesh){_t.setOptional(O,W,"bindMatrix"),_t.setOptional(O,W,"bindMatrixInverse");let Bt=W.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),_t.setValue(O,"boneTexture",Bt.boneTexture,Ye))}W.isBatchedMesh&&(_t.setOptional(O,W,"batchingTexture"),_t.setValue(O,"batchingTexture",W._matricesTexture,Ye),_t.setOptional(O,W,"batchingIdTexture"),_t.setValue(O,"batchingIdTexture",W._indirectTexture,Ye),_t.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&_t.setValue(O,"batchingColorTexture",W._colorsTexture,Ye));let Si=q.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&D.update(W,q,An),(Ts||De.receiveShadow!==W.receiveShadow)&&(De.receiveShadow=W.receiveShadow,_t.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(bn.envMapIntensity.value=U.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=dM()),Ts){if(_t.setValue(O,"toneMappingExposure",E.toneMappingExposure),De.needsLights&&jg(bn,Ks),me&&V.fog===!0&&he.refreshFogUniforms(bn,me),he.refreshMaterialUniforms(bn,V,ve,Ve,S.state.transmissionRenderTarget[A.id]),De.needsLights&&De.numLightProbeGrids>0){let Bt=y,on=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(Bt.textures[on]=Ui.texture,Bt.min[on]=Ui.boundingBox.min,Bt.max[on]=Ui.boundingBox.max,Bt.resolution[on]=Ui.resolution,Bt.intensity[on]=Ui.intensity,on++);for(let Ui in Bt)Bt[Ui].length=on;bn.probesSH.value=Bt.textures,bn.probesMin.value=Bt.min,bn.probesMax.value=Bt.max,bn.probesResolution.value=Bt.resolution,bn.probesIntensity.value=Bt.intensity}Aa.upload(O,jd(De),bn,Ye)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Aa.upload(O,jd(De),bn,Ye),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&_t.setValue(O,"center",W.center),_t.setValue(O,"modelViewMatrix",W.modelViewMatrix),_t.setValue(O,"normalMatrix",W.normalMatrix),_t.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Bt=V.uniformsGroups;for(let on=0,Ui=Bt.length;on<Ui;on++){let Jd=Bt[on];_e.update(Jd,An),_e.bind(Jd,An)}}return An}function jg(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Kg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,U,q){let V=qe.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=U,qe.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let q=qe.get(A);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,q=0){j=A,H=U,B=q;let V=null,W=!1,me=!1;if(A){let ge=qe.get(A);if(ge.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(O.FRAMEBUFFER,ge.__webglFramebuffer),re.copy(A.viewport),de.copy(A.scissor),Fe=A.scissorTest,le.viewport(re),le.scissor(de),le.setScissorTest(Fe),z=-1;return}else if(ge.__webglFramebuffer===void 0)Ye.setupRenderTarget(A);else if(ge.__hasExternalTextures)Ye.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ke=A.depthTexture;if(ge.__boundDepthTexture!==Ke){if(Ke!==null&&qe.has(Ke)&&(A.width!==Ke.image.width||A.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(A)}}let Se=A.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);let Ge=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?V=Ge[U][q]:V=Ge[U],W=!0):A.samples>0&&Ye.useMultisampledRTT(A)===!1?V=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?V=Ge[q]:V=Ge,re.copy(A.viewport),de.copy(A.scissor),Fe=A.scissorTest}else re.copy(We).multiplyScalar(ve).round(),de.copy(rt).multiplyScalar(ve).round(),Fe=xt;if(q!==0&&(V=P),le.bindFramebuffer(O.FRAMEBUFFER,V)&&le.drawBuffers(A,V),le.viewport(re),le.scissor(de),le.setScissorTest(Fe),W){let ge=qe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,q)}else if(me){let ge=U;for(let Se=0;Se<A.textures.length;Se++){let Ge=qe.get(A.textures[Se]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Se,Ge.__webglTexture,q,ge)}}else if(A!==null&&q!==0){let ge=qe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,q)}z=-1};function Yd(A){let U=qe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=It.textureFormatReadable(A.format),U.__typeReadable=It.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,q,V,W,me,Le,ge=0){if(!(A&&A.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Se=Se[Le]),Array.isArray(Se)&&(Se=Se[0]),Se){let Ge=le.getBoundFramebuffer(O.READ_FRAMEBUFFER);le.bindFramebuffer(O.READ_FRAMEBUFFER,Se);try{let Ke=A.textures[ge],gt=Ke.format,Ue=Ke.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let ft=Yd(Ke);if(ft.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&q>=0&&q<=A.height-W&&O.readPixels(U,q,V,W,ae.convert(gt),ae.convert(Ue),me)}finally{le.bindFramebuffer(O.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,U,q,V,W,me,Le,ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Se=Se[Le]),Array.isArray(Se)&&(Se=Se[0]),Se)if(U>=0&&U<=A.width-V&&q>=0&&q<=A.height-W){let Ge=le.getBoundFramebuffer(O.READ_FRAMEBUFFER);le.bindFramebuffer(O.READ_FRAMEBUFFER,Se);let Ke=A.textures[ge],gt=Ke.format,Ue=Ke.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let ft=Yd(Ke);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Yt),O.bufferData(O.PIXEL_PACK_BUFFER,me.byteLength,O.STREAM_READ),O.readPixels(U,q,V,W,ae.convert(gt),ae.convert(Ue),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(O.READ_FRAMEBUFFER,Ge);let Ft=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Cm(O,Ft,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Yt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Yt),O.deleteSync(Ft),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,q=0){let V=Math.pow(2,-q),W=Math.floor(A.image.width*V),me=Math.floor(A.image.height*V),Le=U!==null?U.x:0,ge=U!==null?U.y:0;Ye.setTexture2D(A,0),le.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Le,ge,W,me),le.unbindTexture()},this.copyTextureToTexture=function(A,U,q=null,V=null,W=0,me=0){let Le,ge,Se,Ge,Ke,gt,Ue,ft,Yt,Ft=A.isCompressedTexture?A.mipmaps[me]:A.image;if(q!==null)Le=q.max.x-q.min.x,ge=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Ge=q.min.x,Ke=q.min.y,gt=q.isBox3?q.min.z:0;else{let _t=Math.pow(2,-W);Le=Math.floor(A.width*_t),ge=Math.floor(A.height*_t),A.isDataArrayTexture?Se=Ft.depth:A.isData3DTexture?Se=Math.floor(Ft.depth*_t):Se=1,Ge=0,Ke=0,gt=0}V!==null?(Ue=V.x,ft=V.y,Yt=V.z):(Ue=0,ft=0,Yt=0);let Lt=ae.convert(U.format),Tn=ae.convert(U.type),De;U.isData3DTexture?(Ye.setTexture3D(U,0),De=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ye.setTexture2DArray(U,0),De=O.TEXTURE_2D_ARRAY):(Ye.setTexture2D(U,0),De=O.TEXTURE_2D),le.activeTexture(O.TEXTURE0),le.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),le.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),le.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Fn=le.getParameter(O.UNPACK_ROW_LENGTH),Tt=le.getParameter(O.UNPACK_IMAGE_HEIGHT),js=le.getParameter(O.UNPACK_SKIP_PIXELS),An=le.getParameter(O.UNPACK_SKIP_ROWS),fc=le.getParameter(O.UNPACK_SKIP_IMAGES);le.pixelStorei(O.UNPACK_ROW_LENGTH,Ft.width),le.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ft.height),le.pixelStorei(O.UNPACK_SKIP_PIXELS,Ge),le.pixelStorei(O.UNPACK_SKIP_ROWS,Ke),le.pixelStorei(O.UNPACK_SKIP_IMAGES,gt);let Ts=A.isDataArrayTexture||A.isData3DTexture,Ks=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let _t=qe.get(A),bn=qe.get(U),Si=qe.get(_t.__renderTarget),Bt=qe.get(bn.__renderTarget);le.bindFramebuffer(O.READ_FRAMEBUFFER,Si.__webglFramebuffer),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let on=0;on<Se;on++)Ts&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,W,gt+on),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(U).__webglTexture,me,Yt+on)),O.blitFramebuffer(Ge,Ke,Ge+Le,Ke+ge,Ue,ft,Ue+Le,ft+ge,O.DEPTH_BUFFER_BIT,O.NEAREST);le.bindFramebuffer(O.READ_FRAMEBUFFER,null),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||qe.has(A)){let _t=qe.get(A),bn=qe.get(U);le.bindFramebuffer(O.READ_FRAMEBUFFER,F),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Si=0;Si<Se;Si++)Ts?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.__webglTexture,W,gt+Si):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,W),Ks?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bn.__webglTexture,me,Yt+Si):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bn.__webglTexture,me),W!==0?O.blitFramebuffer(Ge,Ke,Ge+Le,Ke+ge,Ue,ft,Ue+Le,ft+ge,O.COLOR_BUFFER_BIT,O.NEAREST):Ks?O.copyTexSubImage3D(De,me,Ue,ft,Yt+Si,Ge,Ke,Le,ge):O.copyTexSubImage2D(De,me,Ue,ft,Ge,Ke,Le,ge);le.bindFramebuffer(O.READ_FRAMEBUFFER,null),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ks?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(De,me,Ue,ft,Yt,Le,ge,Se,Lt,Tn,Ft.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(De,me,Ue,ft,Yt,Ft.width,Ft.height,Se,Lt,Ft.data):O.texSubImage3D(De,me,Ue,ft,Yt,Le,ge,Se,Lt,Tn,Ft):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,me,Ue,ft,Le,ge,Lt,Tn,Ft.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,me,Ue,ft,Ft.width,Ft.height,Lt,Ft.data):O.texSubImage2D(O.TEXTURE_2D,me,Ue,ft,Le,ge,Lt,Tn,Ft);le.pixelStorei(O.UNPACK_ROW_LENGTH,Fn),le.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt),le.pixelStorei(O.UNPACK_SKIP_PIXELS,js),le.pixelStorei(O.UNPACK_SKIP_ROWS,An),le.pixelStorei(O.UNPACK_SKIP_IMAGES,fc),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(De),le.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&Ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ye.setTextureCube(A,0):A.isData3DTexture?Ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ye.setTexture2DArray(A,0):Ye.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){H=0,B=0,j=null,le.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function _h(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new bt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<s.length;++h){let f=s[h],d=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(t){let h=0,f=[];for(let d=0;d<s.length;++d){let u=s[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=xg(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let m=0;m<a[h].length;++m)u.push(a[h][m][d]);let g=xg(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function xg(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Et(a,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<t;g++){let m=h.getComponent(d,g);o.setComponent(d+f,g,m)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var pM=new Float64Array(1),Iw=new Int32Array(pM.buffer);function Gf(s,e){if(e===gf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ta||e===qo){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ta)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function vg(s){let e=new Map,t=new Map,n=s.clone();return _g(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function _g(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)_g(s.children[n],e.children[n],t)}var yh=class extends qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Mh(t,ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Mh(t,ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new cd(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=xs.extractUrlBase(e);a=xs.resolveURL(l,this.path)}else a=xs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ga(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Tg){try{a[ot.KHR_BINARY_GLTF]=new ld(e)}catch(f){i&&i(f);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new gd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(f){case ot.KHR_MATERIALS_UNLIT:a[f]=new Xf;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[f]=new hd(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[f]=new ud;break;case ot.KHR_MESH_QUANTIZATION:a[f]=new fd;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function mM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function jt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qf=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new we(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],On);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Us(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new gs(h),l.distance=f;break;case"spot":l=new No(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Zi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Xf=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,n){let i=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],On),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(i)}},jf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Kf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new te(r,r)}return Promise.all(i)}},Yf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Jf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Zf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},$f=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Wt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Qf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},ed=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(r[0],r[1],r[2],On),Promise.all(i)}},td=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},nd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(r[0],r[1],r[2],On),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Wt)),Promise.all(i)}},id=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},sd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Nt:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},rd=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ad=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},od=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Mh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,f=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,d,i.mode,i.filter).then(function(u){return u.buffer}):a.ready.then(function(){let u=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(u),h,f,d,i.mode,i.filter),u})})}else return null}},cd=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==_i.TRIANGLES&&l.mode!==_i.TRIANGLE_STRIP&&l.mode!==_i.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],d=l[0].count,u=[];for(let g of f){let m=new ze,p=new N,b=new ln,x=new N(1,1,1),M=new gi(g.geometry,g.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&b.fromBufferAttribute(c.ROTATION,w),c.SCALE&&x.fromBufferAttribute(c.SCALE,w),M.setMatrixAt(w,m.compose(p,b,x));let y=null;for(let w in c)if(w==="_COLOR_0"){let S=c[w];M.instanceColor=new ls(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let v=M.geometry;y=new bt,y.name=v.name;for(let _ in v.attributes)y.setAttribute(_,v.attributes[_]);for(let _ in v.morphAttributes)y.morphAttributes[_]=v.morphAttributes[_];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let _ of v.groups)y.addGroup(_.start,_.count,_.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),M.geometry=y}let S=c[w];y.setAttribute(w,new ls(S.array,S.itemSize,S.normalized))}vt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),u.push(M)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},Tg="glTF",Jo=12,yg={JSON:1313821514,BIN:5130562},ld=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Jo,r=new DataView(e,Jo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===yg.JSON){let l=new Uint8Array(e,Jo+a,o);this.content=n.decode(l)}else if(c===yg.BIN){let l=Jo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let f=pd[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=pd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],u=Ia[d.componentType];l[f]=u.name,c[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,d){i.decodeDracoFile(h,function(u){for(let g in u.attributes){let m=u.attributes[g],p=c[g];p!==void 0&&(m.normalized=p)}f(u)},o,l,On,d)})})}},ud=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},fd=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},Sh=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,f=(n-t)/h,d=f*f,u=d*f,g=e*l,m=g-l,p=-2*u+3*d,b=u-d,x=1-p,M=b-d+f;for(let y=0;y!==o;y++){let w=a[m+y+o],S=a[m+y+c]*h,v=a[g+y+o],_=a[g+y]*h;r[y]=x*w+M*S+p*v+b*_}return r}},gM=new ln,dd=class extends Sh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return gM.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ia={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mg={9728:Ut,9729:cn,9984:Sa,9985:Al,9986:ko,9987:ji},Sg={33071:di,33648:ea,10497:Gi},Vf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bM={CUBICSPLINE:void 0,LINEAR:tr,STEP:er},Hf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),s.DefaultMaterial}function br(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function vM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;a.push(d)}if(i){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function _M(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yM(s){let e,t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wf(t.attributes):e=s.indices+":"+Wf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Wf(s.targets[n]);return e}function Wf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function md(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function MM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var SM=new ze,gd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Fo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ga(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return br(r,o,i),Zi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(xs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Vf[i.type],o=Ia[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Et(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Vf[i.type],l=Ia[i.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,d=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,m,p;if(u&&u!==f){let b=Math.floor(d/u),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+b+":"+i.count,M=t.cache.get(x);M||(m=new l(o,b*u,i.count*u/h),M=new ir(m,u/h),t.cache.add(x,M)),p=new Ls(M,c,d%u/h,g)}else o===null?m=new l(i.count*c):m=new l(o,d,i.count*c),p=new Et(m,c,g);if(i.sparse!==void 0){let b=Vf.SCALAR,x=Ia[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new x(a[1],M,i.sparse.count*b),S=new l(a[2],y,i.sparse.count*c);o!==null&&(p=new Et(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let v=0,_=w.length;v<_;v++){let R=w[v];if(p.setX(R,S[v*c]),c>=2&&p.setY(R,S[v*c+1]),c>=3&&p.setZ(R,S[v*c+2]),c>=4&&p.setW(R,S[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Mg[d.magFilter]||cn,h.minFilter=Mg[d.minFilter]||ji,h.wrapS=Sg[d.wrapS]||Gi,h.wrapT=Sg[d.wrapT]||Gi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ut&&h.minFilter!==cn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(u,g){t.parse(d,u,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(u,g){let m=u;t.isImageBitmapLoader===!0&&(m=function(p){let b=new hn(p);b.needsUpdate=!0,u(b)}),t.load(xs.resolveURL(d,r.path),m,void 0,g)})})}let f=h.then(function(d){return l===!0&&o.revokeObjectURL(c),Zi(d,a),d.userData.mimeType=a.mimeType||MM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new da,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new fa,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let f=i[ot.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],On),o.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Wt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Xt);let h=r.alphaMode||Hf.OPAQUE;if(h===Hf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Hf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ct&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new te(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Ct&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ct){let f=r.emissiveFactor;o.emissive=new we().setRGB(f[0],f[1],f[2],On)}return r.emissiveTexture!==void 0&&a!==Ct&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(l).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Zi(f,r),t.associations.set(f,{materials:e}),r.extensions&&br(i,f,r),f})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return wg(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=yM(l),f=i[h];if(f)a.push(f.promise);else{let d;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=wg(new bt,l,t),l.mode===_i.TRIANGLE_STRIP?d=d.then(u=>Gf(u,qo)):l.mode===_i.TRIANGLE_FAN&&(d=d.then(u=>Gf(u,Ta))),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?xM(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let u=0,g=h.length;u<g;u++){let m=h[u],p=a[u],b,x=l[u];if(p.mode===_i.TRIANGLES||p.mode===_i.TRIANGLE_STRIP||p.mode===_i.TRIANGLE_FAN||p.mode===void 0){let M=r.isSkinnedMesh===!0,y=m.hasAttribute("skinIndex")&&m.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),b=M&&y?new ho(m,x):new Ne(m,x),b.isSkinnedMesh===!0&&b.normalizeSkinWeights()}else if(p.mode===_i.LINES)b=new fo(m,x);else if(p.mode===_i.LINE_STRIP)b=new rr(m,x);else if(p.mode===_i.LINE_LOOP)b=new po(m,x);else if(p.mode===_i.POINTS)b=new ar(m,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(b.geometry.morphAttributes).length>0&&_M(b,r),b.name=t.createUniqueName(r.name||"mesh_"+e),Zi(b,r),p.extensions&&br(i,b,p),t.assignFinalMaterial(b),f.push(b)}for(let u=0,g=f.length;u<g;u++)t.associations.set(f[u],{meshes:e,primitives:u});if(f.length===1)return r.extensions&&br(i,f[0],r),f[0];let d=new et;r.extensions&&br(i,d,r),t.associations.set(d,{meshes:e});for(let u=0,g=f.length;u<g;u++)d.add(f[u]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(fh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new bs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let f=a[l];if(f){o.push(f);let d=new ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new uo(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let f=0,d=i.channels.length;f<d;f++){let u=i.channels[f],g=i.samplers[u.sampler],m=u.target,p=m.node,b=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;m.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",b)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(m))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let d=f[0],u=f[1],g=f[2],m=f[3],p=f[4],b=[];for(let M=0,y=d.length;M<y;M++){let w=d[M],S=u[M],v=g[M],_=m[M],R=p[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let E=n._createAnimationTracks(w,S,v,_,R);if(E)for(let I=0;I<E.length;I++)b.push(E[I])}let x=new Io(r,void 0,b);return Zi(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],f=l[1],d=l[2];d!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(d,SM)});for(let u=0,g=f.length;u<g;u++)h.add(f[u]);if(h.userData.pivot!==void 0&&f.length>0){let u=h.userData.pivot,g=f[0];h.pivot=new N().fromArray(u),h.position.x-=u[0],h.position.y-=u[1],h.position.z-=u[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new ha:l.length>1?h=new et:l.length===1?h=l[0]:h=new vt,h!==l[0])for(let f=0,d=l.length;f<d;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=a),Zi(h,r),r.extensions&&br(n,h,r),r.matrix!==void 0){let f=new ze;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(h);i.associations.set(h,{...f})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new et;n.name&&(r.name=i.createUniqueName(n.name)),Zi(r,n),n.extensions&&br(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,f=c.length;h<f;h++){let d=c[h];d.parent!==null?r.add(vg(d)):r.add(d)}let l=h=>{let f=new Map;for(let[d,u]of i.associations)(d instanceof Cn||d instanceof hn)&&f.set(d,u);return h.traverse(d=>{let u=i.associations.get(d);u!=null&&f.set(d,u)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}Bs[r.path]===Bs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Bs[r.path]){case Bs.weights:h=ds;break;case Bs.rotation:h=ps;break;case Bs.translation:case Bs.scale:h=Fs;break;default:n.itemSize===1?h=ds:h=Fs;break}let f=i.interpolation!==void 0?bM[i.interpolation]:tr,d=this._getArrayFromAccessor(n);for(let u=0,g=c.length;u<g;u++){let m=new h(c[u]+"."+Bs[r.path],t.array,d,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=md(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ps?dd:Sh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function wM(s,e,t){let n=e.attributes,i=new ii;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),o.normalized){let h=md(Ia[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],u=d.min,g=d.max;if(u!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(u[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(u[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(u[2]),Math.abs(g[2]))),d.normalized){let m=md(Ia[d.componentType]);c.multiplyScalar(m)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Wn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function wg(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=pd[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return at.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Zi(s,e),wM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?vM(s,e.targets,t):s})}var Ag=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(b){r=b.instance,r.exports.__wasm_call_ctors()});function o(b){for(var x=new Uint8Array(b.length),M=0;M<b.length;++M){var y=b.charCodeAt(M);x[M]=y>96?y-97:y>64?y-39:y+4}for(var w=0,M=0;M<b.length;++M)x[w++]=x[M]<60?n[x[M]]:(x[M]-60)*64+x[++M];return x.buffer.slice(0,w)}function c(b,x,M,y,w,S,v){var _=b.exports.sbrk,R=y+3&-4,E=_(R*w),I=_(S.length),L=new Uint8Array(b.exports.memory.buffer);L.set(S,I);var P=x(E,y,w,I,S.length);if(P==0&&v&&v(E,R,w),M.set(L.subarray(E,E+y*w)),_(E-_(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function u(b){var x={object:new Worker(b),pending:0,requests:{}};return x.object.onmessage=function(M){var y=M.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function g(b){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),M=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(M),w=f.length;w<b;++w)f[w]=u(y);for(var w=b;w<f.length;++w)f[w].object.postMessage({});f.length=b,URL.revokeObjectURL(y)}function m(b,x,M,y,w){for(var S=f[0],v=1;v<f.length;++v)f[v].pending<S.pending&&(S=f[v]);return new Promise(function(_,R){var E=new Uint8Array(M),I=++d;S.pending+=b,S.requests[I]={resolve:_,reject:R},S.object.postMessage({id:I,count:b,size:x,source:E,mode:y,filter:w},[E.buffer])})}function p(b){var x=b.data;self.ready.then(function(M){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);c(M,M.exports[x.mode],y,x.count,x.size,x.source,M.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(b){g(b)},decodeVertexBuffer:function(b,x,M,y,w){c(r,r.exports.meshopt_decodeVertexBuffer,b,x,M,y,r.exports[l[w]])},decodeIndexBuffer:function(b,x,M,y){c(r,r.exports.meshopt_decodeIndexBuffer,b,x,M,y)},decodeIndexSequence:function(b,x,M,y){c(r,r.exports.meshopt_decodeIndexSequence,b,x,M,y)},decodeGltfBuffer:function(b,x,M,y,w,S){c(r,r.exports[h[w]],b,x,M,y,r.exports[l[S]])},decodeGltfBufferAsync:function(b,x,M,y,w){return f.length>0?m(b,x,M,h[y],l[w]):a.then(function(){var S=new Uint8Array(b*x);return c(r,r.exports[h[y]],S,b,x,M,r.exports[l[w]]),S})}}})();var La=72,xr=40,wh=class{constructor(){let e=this.n=La*(xr-1)+2,t=this.rest=new Float32Array(e*3),n=[];this.d=new Float32Array(e*3),this.v=new Float32Array(e*3),this.pin=new Float32Array(e),this.nb=new Int32Array(e*4);let i=(a,o)=>o===0?0:o===xr?e-1:1+(o-1)*La+(a+La)%La;for(let a=0;a<=xr;a++)for(let o=0;o<La;o++){let c=o/La*Math.PI*2,l=(a/xr-.5)*Math.PI,h=2.8,f=Math.sin(c)*Math.cos(l),d=Math.sin(l),u=Math.cos(c)*Math.cos(l),g=(Math.abs(f)**h+Math.abs(d)**h+Math.abs(u)**h)**(-1/h);f*=g,d*=g,u*=g;let m=1-.12*d,p=i(o,a);if(t.set([f*m*2.35,1.93+d*(d>0?2:1.9),u*m*2],p*3),this.pin[p]=Math.min(1,Math.max(0,(t[p*3+1]-.05)/.8)),this.nb.set([i(o-1,a),i(o+1,a),i(o,Math.max(0,a-1)),i(o,Math.min(xr,a+1))],p*4),a<xr){let b=i(o,a),x=i(o+1,a),M=i(o+1,a+1),y=i(o,a+1);a>0&&n.push(b,x,M),a<xr-1&&n.push(b,M,y)}}let r=this.geometry=new bt;this.pos=new Float32Array(t),r.setAttribute("position",new Et(this.pos,3).setUsage(mr)),r.setIndex(n),r.computeVertexNormals(),r.computeBoundingSphere(),r.boundingSphere.radius*=2,this.squash=0,this.sv=0,this.press=0,this.energy=0}step(e,t=[]){let{d:n,v:i,rest:r,nb:a,pin:o,n:c}=this,l=4,h=Math.min(e,.034)/l;for(let g=0;g<l;g++){this.sv+=((this.press-this.squash)*190-this.sv*7.5)*h,this.squash+=this.sv*h;for(let m=0;m<c;m++){let p=a[m*4]*3,b=a[m*4+1]*3,x=a[m*4+2]*3,M=a[m*4+3]*3,y=m*3,w=o[m];for(let S=0;S<3;S++){let v=n[y+S];i[y+S]+=((n[p+S]+n[b+S]+n[x+S]+n[M+S]-4*v)*420-v*75-i[y+S]*3.6)*h}i[y]*=w**.1,i[y+1]*=w**.1,i[y+2]*=w**.1}for(let m=0;m<c*3;m++)n[m]+=i[m]*h;for(let m of t)for(let p=0;p<c;p++){let b=p*3,x=r[b]+n[b]-m.x,M=r[b+1]+n[b+1]-m.y,y=r[b+2]+n[b+2]-m.z,w=x*x+M*M+y*y;if(w>m.r*m.r)continue;let S=Math.sqrt(w)||1,v=(m.r-S)/S*o[p];n[b]+=x*v,n[b+1]+=M*v,n[b+2]+=y*v,i[b]*=.5,i[b+1]*=.5,i[b+2]*=.5}}let f=1-this.squash,d=1/Math.sqrt(f),u=0;for(let g=0;g<c*3;g+=3)this.pos[g]=(r[g]+n[g])*d,this.pos[g+1]=Math.max(.01,(r[g+1]+n[g+1])*f),this.pos[g+2]=(r[g+2]+n[g+2])*d,u+=Math.abs(i[g])+Math.abs(i[g+1]);this.energy=u/c,this.geometry.attributes.position.needsUpdate=!0,this.geometry.computeVertexNormals()}kick(e,t,n,i,r,a,o){for(let c=0;c<this.n;c++){let l=c*3,h=Math.exp(-((this.rest[l]-e)**2+(this.rest[l+1]-t)**2+(this.rest[l+2]-n)**2)/(i*i))*this.pin[c];this.v[l]+=r*h,this.v[l+1]+=a*h,this.v[l+2]+=o*h}}};var Eg=`float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`,TM={clay:"float a=n3(p),b=n3(p*2.7+7.);h=a*.65+b*.35;t=(n3(p*.23)-.5);",crust:"float a=n3(p),b=n3(p*3.1+3.);h=a*.55+b*.45;t=(n3(p*.5+9.)-.5)*1.6+smoothstep(.70,.80,b)*.7;",wood:"float a=n3(p*vec3(.35,6.,6.)),b=n3(p*vec3(1.2,17.,17.));h=a*.6+b*.4;t=(a-.5)*1.5;",weave:"vec3 q=p*3.14159;h=.5+.25*(sin(q.x+q.z)*sin(q.y)+sin(q.y*.5+q.x*2.)*.35);t=(n3(p*.1)-.5)*.4;",knit:"float r=(abs(N.y)>.7?p.z:p.y),c=(abs(N.x)>.6?p.z:p.x);float v=fract(c)-.5;h=1.-abs(fract(r+abs(v)*1.2)-.5)*1.7;h*=1.-pow(abs(v)*2.,6.);t=(n3(p*.3)-.5)*.6;",brick:"float x=(abs(N.x)>.6?p.z:p.x);vec2 u=vec2(x*.5,p.y);float o=floor(u.y);u.x+=.5*mod(o,2.);vec2 f=abs(fract(u)-.5);float m=smoothstep(.5,.455,f.x)*smoothstep(.5,.40,f.y);h=m*(.86+.14*n3(p*5.))*step(abs(N.y),.6)+step(.6,abs(N.y));t=(h31(vec3(floor(u),3.))-.5)*1.1*m-(1.-m)*.55;t*=step(abs(N.y),.6);",tile:"vec2 u=p.xy;float o=floor(u.y);u.x+=.37*o;vec2 f=abs(fract(u)-.5);float m=smoothstep(.5,.465,f.x)*smoothstep(.5,.465,f.y);h=m*(.90+.10*n3(p*4.));t=(h31(vec3(floor(u),1.))-.5)*.8*m-(1.-m)*.9;"};function wn(s,e,t,n=.02,i=.08,r=.15){return s.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;varying vec3 vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;vON=normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;varying vec3 vON;${Eg}
void feel(vec3 p,vec3 N,out float h,out float t){${TM[e]}}`).replace("#include <color_fragment>",`#include <color_fragment>
float fH,fT;{vec3 p=vO*${t.toFixed(3)};feel(p,normalize(vON),fH,fT);}float fFar=1.-smoothstep(.35,1.1,length(fwidth(vO*${t.toFixed(3)})));diffuseColor.rgb*=1.+fT*${i.toFixed(3)}*mix(.5,1.,fFar);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(.5-fH)*${r.toFixed(3)}*fFar,.04,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);float g=fH*${n.toFixed(4)}*fFar;vec3 gr=sign(det)*(dFdx(g)*r1+dFdy(g)*r2);normal=normalize(abs(det)*normal-gr);}`)},s.customProgramCacheKey=()=>"feel"+e+t+n+i+r,s}function bd(s,e,t,n,i=16,r=null){let a=e.clone(),o={uLen:{value:t},uMouth:{value:new pt(0,1.12,.34,.06)},uB:{value:r||new we},uSway:{value:new te}};a.side=jn,a.alphaToCoverage=!0,a.onBeforeCompile=h=>{Object.assign(h.uniforms,o),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;varying float vH;uniform float uLen;uniform vec2 uSway;`).replace("#include <begin_vertex>",`float fh=float(gl_InstanceID+1)/${i.toFixed(1)};vec3 transformed=position+normal*uLen*fh+vec3(uSway.x,-uLen*.55-uSway.y,0.)*fh*fh;vO=position;vH=fh;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;varying float vH;uniform vec4 uMouth;uniform vec3 uB;${Eg}`).replace("#include <color_fragment>",`#include <color_fragment>
      {vec3 p=vO*${n.toFixed(2)};vec3 i=floor(p),f=fract(p)-.5;float r=h31(i),l=.45+.55*n3(vO*5.);vec3 j=vec3(h31(i+3.),h31(i+5.),h31(i+9.))-.5;float d=length(f-j*.45);float e0=l*(.55+.45*r)*(1.25-d*1.75)-vH,fw=max(fwidth(d)*1.75,.02);float cov=clamp(e0/fw+.5,0.,1.);float far=smoothstep(.45,1.1,length(fwidth(p)));cov=mix(cov,smoothstep(1.05,.25,vH),far);if(cov<.04)discard;diffuseColor.a=cov;
      ${r?"vec2 e=vec2(vO.x/uMouth.z,(vO.y-uMouth.y)/uMouth.w);if(vO.z>0.&&dot(e,e)<1.25&&vH>.10)discard;float w=(n3(vO*9.)-.5)*.35;float by=length(vec2(vO.x/.78,(vO.y-.70)/.60))+w*.5;diffuseColor.rgb=mix(diffuseColor.rgb,uB,(1.-smoothstep(.86,1.02,by))*step(0.,vO.z));":""}
      diffuseColor.rgb*=mix(.42,1.16,vH)*(.88+.24*mix(r,.5,far));}`)},a.customProgramCacheKey=()=>"fur"+i+n+!!r;let c=new gi(s,a,i),l=new ze;for(let h=0;h<i;h++)c.setMatrixAt(h,l);return c.frustumCulled=!1,c.receiveShadow=!0,c.userData.u=o,c}var Zo=null,vr=new vt,zs=new N;function Ah(s,e,t,n){if(!Zo){let c=new bi;c.moveTo(0,-.5),c.lineTo(.42,.18),c.quadraticCurveTo(.25,.46,.04,.34),c.lineTo(0,.22),c.lineTo(-.04,.34),c.quadraticCurveTo(-.25,.46,-.42,.18),Zo=new us(c,2);let l=Zo.attributes.position;for(let h=0;h<l.count;h++)l.setZ(h,-.9*l.getX(h)**2);Zo.computeVertexNormals()}let i=new gi(Zo,t,e),r=new we,a=s.reduce((c,l)=>c+l[3]**2,0),o=0;for(let[c,l,h,f]of s)for(let d=Math.round(e*f*f/a);d>0&&o<e;d--){let u=Math.random()*6.283,g=Math.random()*1.75-.75,m=Math.sqrt(1-Math.min(1,g*g));zs.set(Math.cos(u)*m,g,Math.sin(u)*m);let p=f*(.9+Math.random()*.2);vr.position.set(c+zs.x*p,l+zs.y*p*.94,h+zs.z*p),vr.lookAt(c+zs.x*9,l+zs.y*9+2.4,h+zs.z*9),vr.rotateZ(Math.random()*6.3),vr.rotateX((Math.random()-.5)*1.1),vr.scale.setScalar(.2+Math.random()*.12),vr.updateMatrix(),i.setMatrixAt(o,vr.matrix),r.set(n[Math.floor(Math.random()*n.length)]).multiplyScalar(.8+.25*(zs.y*.5+.5)+Math.random()*.1),i.setColorAt(o++,r)}return i.count=o,i.castShadow=i.receiveShadow=!0,i}var Th=class{constructor(e){this.R=e,this.a=new xn(4,4,{type:kn,samples:4,depthTexture:new Ci(4,4,ai)}),this.b=new xn(4,4,{type:In});let t=this.u={C:{value:this.a.texture},Z:{value:this.a.depthTexture},A:{value:this.b.texture},inv:{value:new ze},proj:{value:new ze},px:{value:new te},ao:{value:0},dof:{value:0},foc:{value:18},asp:{value:1}},n="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",i="uniform sampler2D C,Z,A;uniform mat4 inv,proj;uniform vec2 px;uniform float ao,dof,foc,asp;varying vec2 v;float far(vec2 q){return -proj[3][2]/(texture2D(Z,q).x*2.-1.+proj[2][2]);}vec3 at(vec2 q){float z=texture2D(Z,q).x;vec4 p=inv*vec4(vec3(q,z)*2.-1.,1.);return p.xyz/p.w;}";this.p1=new $t({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:n,fragmentShader:i+`
      void main(){vec3 p=at(v);if(p.z<-90.){gl_FragColor=vec4(1.);return;}vec3 r=at(v+vec2(px.x,0.))-p,l=p-at(v-vec2(px.x,0.)),t=at(v+vec2(0.,px.y))-p,d=p-at(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(d.z)?t:d));
        float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,o=0.,R=.95;float s=R*proj[1][1]/-p.z*.5;for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float q=a+float(i)*2.39996;vec2 k=vec2(cos(q)/asp,sin(q))*s*f;vec3 w=at(v+k)-p;float e=length(w);o+=max(0.,dot(w/e,n)-.10)*smoothstep(R*1.5,R*.2,e);}
        gl_FragColor=vec4(vec3(mix(clamp(1.-o/14.*2.1,0.,1.),1.,smoothstep(20.,30.,-p.z-foc+18.))),1.);}`}),this.p2=new $t({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:n,fragmentShader:i+`
      float coc(float z){return -z>200.?0.: clamp((abs(-z-foc)-5.5)/26.,0.,1.)*dof;}
      void main(){float z=far(v),o=1.,w=0.;if(ao>.01){o=0.;for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 q=v+(vec2(float(i),float(j))-.5)*px*2.;float k=exp(-abs(far(q)-z)*2.5)+.001;o+=texture2D(A,q).x*k;w+=k;}o=mix(1.,o/w,ao);}
        vec3 c=min(texture2D(C,v).rgb,vec3(6.));float r=coc(z);if(r>.02){vec3 s=c;float n=1.;for(int i=0;i<20;i++){float f=sqrt((float(i)+.5)/20.),g=float(i)*2.39996;vec2 q=v+vec2(cos(g),sin(g))*f*r*.0085*vec2(1./asp,1.);float qz=far(q),k=qz>z+1.5?coc(qz)/max(r,.02):1.;s+=min(texture2D(C,q).rgb,vec3(3.))*k;n+=k;}c=s/n;}
        c*=mix(vec3(.55,.42,.50),vec3(1.),o)*mix(.86,1.,o);vec3 hi=.70+.30*tanh((c-.70)/.30);c=mix(c,hi,step(.70,c));vec2 e=v-.5;c*=1.-dot(e,e)*.26*ao;gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),this.q=new Ne(new Mn(2,2),this.p1),this.q.frustumCulled=!1,this.cam=new bs(-1,1,1,-1,0,1),this.sc=new Is,this.sc.add(this.q),this.plain=!1}size(e,t){e=Math.round(e),t=Math.round(t),!(this.a.width===e&&this.a.height===t)&&(this.a.setSize(e,t),this.b.setSize(e>>1,t>>1),this.u.px.value.set(1/e,1/t))}rehearse(e,t){let n=this.R;n.setRenderTarget(this.a),n.setScissorTest(!0),n.setScissor(0,0,8,8),this.a.scissor.set(0,0,8,8),this.a.scissorTest=!0,n.setRenderTarget(this.a),n.render(e,t),this.a.scissorTest=!1,this.a.scissor.set(0,0,this.a.width,this.a.height),n.setScissorTest(!1),n.setRenderTarget(null)}render(e,t,n,i){this.flat&&(n=0);let r=this.R,a=this.u,o=r.getDrawingBufferSize(new te);this.size(o.x,o.y),r.setRenderTarget(this.a),r.clear(),r.render(e,t),a.inv.value.copy(t.projectionMatrixInverse),a.proj.value.copy(t.projectionMatrix),a.asp.value=o.x/o.y,a.ao.value=n,a.dof.value=this.plain?0:n,a.foc.value=i,n>.01&&(this.q.material=this.p1,r.setRenderTarget(this.b),r.render(this.sc,this.cam)),r.setRenderTarget(null),this.q.material=this.p2,r.render(this.sc,this.cam)}};var $o=new N;function yi(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;$o.copy(e),$o[n]=0,$o.normalize();let l=.5*a/(a+o),h=1-$o.angleTo(s)/c;return Math.sign($o[t])===1?h*l:o/(a+o)+l+l*(1-h)}var $i=class s extends Ns{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new N,l=new N,h=new N(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,m=new N,p=.5/a;for(let b=0,x=0;b<f.length;b+=3,x+=2)switch(c.fromArray(f,b),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[b+0]=h.x*Math.sign(c.x)+l.x*r,f[b+1]=h.y*Math.sign(c.y)+l.y*r,f[b+2]=h.z*Math.sign(c.z)+l.z*r,d[b+0]=l.x,d[b+1]=l.y,d[b+2]=l.z,Math.floor(b/g)){case 0:m.set(1,0,0),u[x+0]=yi(m,l,"z","y",r,n),u[x+1]=1-yi(m,l,"y","z",r,t);break;case 1:m.set(-1,0,0),u[x+0]=1-yi(m,l,"z","y",r,n),u[x+1]=1-yi(m,l,"y","z",r,t);break;case 2:m.set(0,1,0),u[x+0]=1-yi(m,l,"x","z",r,e),u[x+1]=yi(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[x+0]=1-yi(m,l,"x","z",r,e),u[x+1]=1-yi(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[x+0]=1-yi(m,l,"x","y",r,e),u[x+1]=1-yi(m,l,"y","x",r,t);break;case 5:m.set(0,0,-1),u[x+0]=yi(m,l,"x","y",r,e),u[x+1]=1-yi(m,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var en=(s=0,e=0,t=0)=>new N(s,e,t),AM=en(0,1,0),dn=class{constructor(e=0,t=200,n=18){this.x=e,this.v=0,this.k=t,this.c=n}to(e,t){let i=t/3;for(let r=0;r<3;r++)this.v+=((e-this.x)*this.k-this.v*this.c)*i,this.x+=this.v*i;return this.x}},Rh=class{constructor(e,t){this.a=[0,1,2].map(()=>new dn(0,e,t)),this.p=en()}to(e,t){return this.p.set(this.a[0].to(e.x,t),this.a[1].to(e.y,t),this.a[2].to(e.z,t)),this.p}set(e){["x","y","z"].forEach((t,n)=>{this.a[n].x=e[t],this.a[n].v=0})}},Ch=class{constructor(e,t){this.S=14,this.R=14,this.r=t;let n=(this.S+1)*this.R,i=[];this.p=new Float32Array(n*3),this.q=new Float32Array(n*3);for(let a=0;a<this.S;a++)for(let o=0;o<this.R;o++){let c=a*this.R+o,l=a*this.R+(o+1)%this.R;i.push(c,l+this.R,l,c,c+this.R,l+this.R)}let r=new bt;r.setAttribute("position",new Et(this.p,3).setUsage(mr)),r.setAttribute("normal",new Et(this.q,3).setUsage(mr)),r.setIndex(i),this.mesh=new Ne(r,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}set(e,t,n){let i=en(),r=en(),a=en(),o=en(),c=(Math.abs(n.y-e.y)>.9*e.distanceTo(n),en(0,0,1));for(let l=0;l<=this.S;l++){let h=l/this.S,f=1-h,d=f*f,u=2*h*f,g=h*h;o.set(0,0,0).addScaledVector(e,d).addScaledVector(t,u).addScaledVector(n,g),i.set(0,0,0).addScaledVector(e,-2*f).addScaledVector(t,2-4*h).addScaledVector(n,2*h).normalize(),r.crossVectors(i,c),r.lengthSq()<.01&&r.crossVectors(i,en(1,0,0)),r.normalize(),a.crossVectors(r,i);for(let m=0;m<this.R;m++){let p=m/this.R*Math.PI*2,b=Math.cos(p),x=Math.sin(p),M=(l*this.R+m)*3;for(let[y,w]of[[0,"x"],[1,"y"],[2,"z"]]){let S=r[w]*b+a[w]*x;this.q[M+y]=S,this.p[M+y]=o[w]+S*this.r}}}this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.normal.needsUpdate=!0}},Eh=2.36,Ph=(s,e,t)=>{let n=Math.sin(s)*Math.cos(e),i=Math.sin(e),r=Math.cos(s)*Math.cos(e),a=(Math.abs(n)**Eh+Math.abs(i)**Eh+Math.abs(r)**Eh)**(-1/Eh);return n*=a,i*=a,r*=a,t.set(n*(1-.085*i)*1.11,i*.92,r*(1-.06*i)*.96)},Qo=class{constructor(e){let t=this.M=14,n=[];this.p=new Float32Array((t+1)**2*3);for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=r*(t+1)+a;n.push(o,o+1,o+t+2,o,o+t+2,o+t+1)}let i=new bt;i.setAttribute("position",new Et(this.p,3).setUsage(mr)),i.setIndex(n),this.mesh=new Ne(i,e),this.mesh.frustumCulled=!1}set(e,t,n,i,r=0,a=0){let o=this.M,c=en(),l=Math.cos(a),h=Math.sin(a),f=0;for(let d=0;d<=o;d++)for(let u=0;u<=o;u++){let g=d/o*2-1,m=u/o*2-1,p=Math.max(Math.abs(m),Math.abs(g)),b=p?p/(Math.abs(m)**2.7+Math.abs(g)**2.7)**(1/2.7):0,x=m*b,M=g*b,y=x*n,w=M*i+r*(1-x*x);Ph(e+y*l-w*h,t+y*h+w*l,c);let S=1+(.018*(1-p**6)-.004)/c.length();this.p[f++]=c.x*S,this.p[f++]=c.y*S,this.p[f++]=c.z*S}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}},Rg={brave:[.165,.185,0,.1,.02,.035,.3,1,.42,-.05],scared:[.15,.27,0,.15,.045,.05,-.1,.9,-.42,.1],hurt:[.17,.04,-.07,.11,.03,.07,.22,.9,.25,-.06],soft:[.165,.27,0,.11,.02,-.045,-.06,.9,-.34,.04],strain:[.18,.05,.1,.12,.06,0,.12,.8,.3,-.05],calm:[.165,.3,0,.13,.022,-.055,0,0,0,0],happy:[.2,.055,.17,.17,.05,-.09,0,0,-.1,.1],wow:[.185,.36,0,.1,.13,0,0,.85,-.08,.13],focus:[.165,.2,0,.08,.022,0,.12,.9,.26,-.05],oops:[.12,.16,0,.12,.024,.06,-.1,.8,-.4,.02],yay:[.2,.055,.17,.19,.15,-.1,0,.7,-.12,.15]},Da=class{constructor(e,t){this.root=new et,this.spin=new et,this.body=new et,this.root.add(this.spin),this.spin.add(this.body),this.spin.position.y=1.2,this.body.position.y=-1.2;let n=(a,o=this.body)=>{let c=new vt;return c.add(e[a].clone()),c.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),o.add(c),c};this.torso=new vt,this.body.add(this.torso),n("torso",this.torso),this.neck=new vt,this.neck.position.y=.34,this.torso.add(this.neck);let i=n("scarf",this.neck);i.position.y=.05,this.head=new vt,this.neck.add(this.head);let r=n("head",this.head);r.position.y=.78,this.hand=[0,1].map(a=>{let o=n("hand");return a||(o.scale.x=-1),o}),this.boot=[0,1].map(()=>n("boot")),this.arm=[0,1].map(()=>new Ch(t.ink,.128)),this.leg=[0,1].map(()=>new Ch(t.ink,.165));for(let a of[...this.arm,...this.leg])this.body.add(a.mesh);this.eye=[0,1].map(()=>new Qo(t.eye)),this.mouth=new Qo(t.eye),this.brow=[0,1].map(()=>new Qo(t.eye));for(let a of[...this.eye,...this.brow,this.mouth])a.mesh.position.y=.78,this.head.add(a.mesh);this.sh=[new Rh(260,17),new Rh(260,17)],this.hx=new dn(0,130,11),this.hz=new dn(0,130,11),this.hy=new dn(0,150,16),this.sq=new dn(1,320,13),this.lookx=new dn(0,160,22),this.looky=new dn(0,160,22),this.f=Rg.calm.slice(),this.blink=2,this.bt=0,this.pose={hands:[en(-.7,.5,.16),en(.7,.5,.16)],feet:[en(-.215,0,0),en(.215,0,0)],toe:[0,0],hip:0,lean:0,fwd:0,twist:0,nod:0,tilt:0,turn:0,face:"calm",look:[0,0],squash:1},this.pose.hands.forEach((a,o)=>this.sh[o].set(a))}update(e){let t=this.pose,n=this.sq.to(t.squash,e),i=1/Math.sqrt(Math.max(.4,n));this.root.scale.set(i,n,i),this.torso.position.set(0,.7+t.hip,0),this.torso.rotation.set(t.fwd,t.twist,t.lean,"YXZ"),this.head.rotation.set(this.hx.to(t.nod-t.fwd*.8,e),this.hy.to(t.turn,e),this.hz.to(t.tilt-t.lean*.7,e),"YXZ"),this.torso.updateMatrix();for(let y of[0,1]){let w=y?1:-1,S=en(w*.26,.2,0).applyMatrix4(this.torso.matrix),v=this.sh[y].to(t.hands[y],e),_=S.distanceTo(v),R=S.clone().lerp(v,.5),E=Math.max(.05,.62-_*.42);R.add(en(w*E*.9,-E*.35,-E*.35)),this.arm[y].set(S,R,v);let I=R.clone().sub(v).normalize();this.hand[y].position.copy(v),this.hand[y].quaternion.setFromUnitVectors(AM,I);let L=en(w*.18,-.2,0).applyMatrix4(this.torso.matrix),P=t.feet[y],F=en(0,.24,0).applyAxisAngle(en(1,0,0),t.toe[y]).add(P),k=L.clone().lerp(F,.5).add(en(w*.03,0,Math.max(0,.62-L.distanceTo(F))*.5));this.leg[y].set(L,k,F),this.boot[y].position.copy(P),this.boot[y].rotation.x=t.toe[y]}this.blink-=e,this.blink<0&&(this.blink=1.6+Math.random()*3,this.bt=.13),this.bt=Math.max(0,this.bt-e);let r=Rg[t.face],a=1-Math.exp(-e*26);for(let y=0;y<10;y++)this.f[y]+=(r[y]-this.f[y])*a;let o=this.lookx.to(t.look[0],e),c=this.looky.to(t.look[1],e),l=this.bt>0&&this.f[2]<.05?.12:1,[h,f,d,u,g,m,p,b,x,M]=this.f;this.eye[0].set(-.335+o,-.07+c,h,f*l,d,-p),this.eye[1].set(.335+o,-.07+c,h,f*l,d,p);for(let y of[0,1]){let w=y?1:-1;this.brow[y].mesh.visible=b>.05,this.brow[y].set(w*.345+o,.37+M+c*.8+(l<1?-.03:0),.155*b,.026*b,.035,w*x)}this.mouth.set(o,-.47+c,u,g,m)}crown(e=new ze){return this.root.updateWorldMatrix(!0,!0),e.copy(this.head.matrixWorld).multiply(new ze().makeTranslation(0,1.66,0))}},ct=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),Te=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),J=(s,e,t)=>s+(e-s)*t,zt=en;var xd=`float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+17.;a*=.5;}return s;}
float fb3(vec2 p){return n2(p)*.55+n2(p*2.03+17.)*.29+n2(p*4.1+9.)*.16;}`,Bn=2.95,_r=2.35,Kn=-2.75,Cg={play:s=>{s.beginPath(),s.moveTo(-15,-24),s.lineTo(26,0),s.lineTo(-15,24),s.closePath(),s.fill(),s.stroke()},loaf:s=>{s.rotate(-.6),s.beginPath(),s.ellipse(0,0,34,13,0,0,7),s.stroke();for(let e of[-15,0,15])s.beginPath(),s.moveTo(e-4,6),s.lineTo(e+4,-6),s.stroke()},eye:s=>{s.beginPath(),s.moveTo(-32,0),s.quadraticCurveTo(0,-30,32,0),s.quadraticCurveTo(0,30,-32,0),s.stroke(),s.beginPath(),s.ellipse(0,0,5,12,0,0,7),s.fill()},leaf:s=>{s.beginPath(),s.moveTo(0,30),s.lineTo(0,8),s.moveTo(0,8),s.lineTo(-28,-14),s.quadraticCurveTo(-14,-30,-3,-20),s.lineTo(0,-10),s.lineTo(3,-20),s.quadraticCurveTo(14,-30,28,-14),s.closePath(),s.stroke()},moon:s=>{s.beginPath(),s.arc(0,0,24,.7,5),s.quadraticCurveTo(-10,-2,18,16),s.stroke()},star:s=>{s.beginPath();for(let e=0;e<8;e++){let t=e%2?9:28,n=e*Math.PI/4;s[e?"lineTo":"moveTo"](Math.sin(n)*t,-Math.cos(n)*t)}s.closePath(),s.stroke()},drop:s=>{s.beginPath(),s.moveTo(0,-30),s.bezierCurveTo(12,-10,22,0,22,10),s.arc(0,10,22,0,Math.PI),s.bezierCurveTo(-22,0,-12,-10,0,-30),s.stroke()},face:s=>{s.beginPath(),s.arc(0,0,27,0,7),s.stroke();for(let e of[-9,9])s.beginPath(),s.ellipse(e,-3,3.4,6,0,0,7),s.fill();s.beginPath(),s.arc(0,5,9,.3,2.8),s.stroke()}},Pg=(s,e)=>{let t=document.createElement("canvas");t.width=s,t.height=e;let n=t.getContext("2d");return n.strokeStyle=n.fillStyle="#fff",n.lineWidth=5,n.lineJoin=n.lineCap="round",n},Ig=s=>{let e=new hs(s.canvas);return e.anisotropy=4,e},Ih=class{constructor(e,t){let n=this.root=new et;e.add(n),this.u={t:{value:0},asp:{value:1},off:{value:new pt(0,0,1,1)},town:{value:null},has:{value:0},hot:{value:0},open:{value:0}};let i=this.u;this.heat=0;let r=new Ne(new Mn(2,2),new $t({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform float t,asp,hot;uniform vec4 off;varying vec2 v;${xd}
      float ridge(float x,float s,float a,float b){return b+a*(fbm(vec2(x*s,s*3.7))-.5)+a*.35*sin(x*s*.9+s);}
      void main(){vec2 p=(v-off.xy)*off.zw;p.x*=asp;float y=p.y;vec3 c=mix(vec3(.40,.47,.68),vec3(.13,.17,.40),smoothstep(-.25,.65,y));c=mix(c,vec3(.035,.055,.17),smoothstep(.35,1.35,y));
        float g=exp(-dot(p*vec2(.62,.80),p*vec2(.62,.80))*1.05);c+=vec3(1.,.50,.20)*g*(.40+.14*hot);
        vec2 q=p*13.;vec2 i=floor(q);float st=h2(i);c+=vec3(1.,.93,.85)*step(.955,st)*smoothstep(.10,.0,length(fract(q)-.5+(vec2(h2(i+3.),h2(i+7.))-.5)*.6))*smoothstep(.15,.8,y)*(.5+.5*sin(t*1.4+st*90.));
        float f1=fbm(vec2(p.x*1.1-t*.018,p.y*2.4+t*.008)),f2=fbm(vec2(p.x*1.9+t*.030,p.y*3.4));
        float r=ridge(p.x+4.,1.1,.55,.30);c=mix(c,vec3(.17,.21,.44)+vec3(.55,.25,.12)*g*.7,smoothstep(.012,-.012,y-r)*.80);c=mix(c,vec3(.46,.54,.76)+vec3(.30,.10,-.06)*g,smoothstep(.45,-.35,y-r+f1*.5)*.55*step(y,r+.4));
        r=ridge(p.x+9.,1.7,.42,.02);c=mix(c,vec3(.105,.135,.31)+vec3(.55,.24,.10)*g*.55,smoothstep(.010,-.010,y-r)*.85);c=mix(c,vec3(.50,.58,.80)+vec3(.24,.08,-.08)*g,smoothstep(.30,-.45,y-r+f2*.45)*.75);
        c=mix(c,vec3(.55,.62,.84),smoothstep(.45,.85,f1+.25*f2)*.42*smoothstep(1.1,.0,y));gl_FragColor=vec4(pow(c,vec3(2.2)),1.);
        #include <colorspace_fragment>
      }`}));r.renderOrder=-10,r.frustumCulled=!1,n.add(r);let a=wn(new Qt({color:"#4f5a86",roughness:.62}),"tile",34,.0022,.3,.3),o=new Ne(new qn(1,64),a);o.rotation.x=-Math.PI/2,o.scale.setScalar(26),o.position.y=-.01,o.receiveShadow=!0,n.add(o);let c=wn(new Qt({color:"#8089ad",roughness:.82,vertexColors:!0}),"clay",5,.065,.34,.2),l=[],h=(L,P,F,k,H,B,j=0,z=.07,K=1)=>{let re=new $i(L,P,F,3,z),de=.86+Math.random()*.22,Fe=new Float32Array(re.attributes.position.count*3);for(let X=0;X<Fe.length;X+=3)Fe[X]=de*K,Fe[X+1]=de*K*(.98+Math.random()*0),Fe[X+2]=de*K;re.setAttribute("color",new Et(Fe,3)),re.rotateZ(j),re.rotateY((Math.random()-.5)*.05),re.translate(k,H,B),l.push(re)},f=7,d=()=>(f=f*16807%2147483647)/2147483647;for(let L of[-1,1]){h(1.36,.42,1.7,L*(Bn+.46),.21,Kn,0,.09);let P=.42,F=L<0?[.62,.48,.62]:[.5,.66,.56];for(let k of F)h(.96+d()*.1,k-.03,1.12+d()*.12,L*(Bn+.46)+(d()-.5)*.05,P+k/2,Kn,(d()-.5)*.02,.08),P+=k;h(1.22,.22,1.4,L*(Bn+.46),_r-.11,Kn,0,.07)}this.glyph=[];let u=11,g=["leaf","loaf","star","eye","moon","play","drop","loaf","star","face","leaf"];for(let L=0;L<u;L++){let P=Math.PI*(1-(L+.5)/u),F=L===5,k=Bn+.44+(F?.12:0),H=(Bn+.1)*Math.PI/u*1.045,B=Math.cos(P)*k,j=_r+Math.sin(P)*k,z=new $i(H,F?1.16:.88+d()*.07,F?1.5:1.14+d()*.12,4,.08),K=z.attributes.position;for(let ce=0;ce<K.count;ce++)K.setX(ce,K.getX(ce)*(1+K.getY(ce)*.26));z.computeVertexNormals();let re=.86+d()*.22,de=new Float32Array(K.count*3).fill(F?1.08:re);z.setAttribute("color",new Et(de,3)),z.rotateZ(P-Math.PI/2),z.translate(B,j,Kn),l.push(z);let Fe=Pg(128,128);Fe.translate(64,64),F&&Fe.scale(1.35,1.35),Fe.shadowColor="#fff";for(let ce of[22,9,0])Fe.shadowBlur=ce,Fe.save(),Cg[g[L]](Fe),Fe.restore();let X=new Ne(new Mn(F?.92:.66,F?.92:.66),new Ct({map:Ig(Fe),color:"#ff9a3c",transparent:!0,blending:Ma,depthWrite:!1}));X.position.set(B,j,Kn+(F?.765:.66)),X.rotation.z=F?0:P-Math.PI/2,X.renderOrder=2,n.add(X),this.glyph.push({m:X,k:0,key:F,i:L})}for(let[L,P,F,k,H]of[[8.6,.2,3.6,-.02,Kn+.2],[7.7,.18,2.7,.1,Kn]])h(L,P,F,0,k-.06,H,0,.06,.92);for(let[L,P,F,k,H]of[[-5.3,.16,-1.2,.36,.3],[-5.9,.1,-.4,.22,.8],[5.5,.2,-1.7,.44,-.4],[6.3,.12,-.9,.24,.9],[4.75,.09,.1,.17,.2]])h(k*1.5,k*.95,k*1.2,L,P,F,H,.08,.9);let m=new Ne(_h(l),c);m.castShadow=m.receiveShadow=!0,n.add(m),this.float=[[-4.95,4.1,-2.9,.34],[-4.55,5.35,-3.3,.2],[4.75,4.6,-3.1,.28],[5.35,3.5,-2.7,.17],[-5.5,2.95,-3.4,.15]].map(([L,P,F,k],H)=>{let B=new $i(k*1.5,k,k*1.2,3,k*.22);B.setAttribute("color",new Et(new Float32Array(B.attributes.position.count*3).fill(.95),3));let j=new Ne(B,c);return j.position.set(L,P,F),j.castShadow=!0,n.add(j),{m:j,y:P,i:H,r:.5}}),[["croissant",5.1,3,-1.4,1.05],["bun",-4.75,2.55,-1.5,.95],["baguette",-6.4,4.5,-4.6,.85]].forEach(([L,P,F,k,H],B)=>{let j=new vt().add(t[L].clone()),z=new et;j.children[0].rotation.set(.35,0,B?.5:-.3),z.add(j),z.position.set(P,F,k),z.scale.setScalar(H),z.traverse(K=>{K.isMesh&&(K.castShadow=!0)}),n.add(z),this.float.push({m:z,y:F,i:B+7,r:.9})});let p=new Qt({roughness:.6,side:Xt});n.add(Ah([[-Bn-.55,.3,Kn+.75,.52],[-Bn-1.15,.16,Kn+.6,.38],[Bn+1,.18,Kn+.62,.42],[-Bn-.3,_r+1.55,Kn+.15,.5],[-Bn-.02,_r+2.02,Kn+.25,.4],[-Bn-.62,_r+.95,Kn+.2,.36]],430,p,["#ffb52a","#f58a1f","#ffcf55","#e0660f"]));let b=new Qt({color:"#1c1a2c",roughness:.5});this.lamp=new Ct({color:"#ffd38a"});for(let L of[-1,1]){let P=new et,F=(k,H,B,j)=>{let z=new Ne(k,H);z.position.set(B,j,0),z.castShadow=H===b,P.add(z)};F(new yn(.045,.06,1.5,12),b,0,.75),F(new $i(.36,.06,.36,2,.02),b,0,1.5),F(new $i(.25,.34,.25,3,.05),this.lamp,0,1.7),F(new Pn(.3,.2,4).rotateY(Math.PI/4),b,0,1.97);for(let[k,H]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let B=new Ne(new yn(.016,.016,.36,6),b);B.position.set(k*.14,1.7,H*.14),P.add(B)}P.position.set(L*5,0,-.9),n.add(P)}let x=new bi;x.moveTo(-Bn-.1,0),x.lineTo(-Bn-.1,_r),x.absarc(0,_r,Bn+.1,Math.PI,0,!0),x.lineTo(Bn+.1,0),x.closePath();let M=new Ne(new us(x,40),new $t({uniforms:i,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,has,hot,open;uniform sampler2D town;varying vec2 v;${xd}
      void main(){vec2 p=v-vec2(0.,2.75);float r=length(p*vec2(1.,.92))/3.05,a=atan(p.y,p.x);float e=smoothstep(.45,1.05,r);vec2 w=(vec2(fbm(v*.9+vec2(0.,-t*.25)),fbm(v*.9+vec2(5.,t*.2)))-.5)*(.05+.16*e);
        vec2 q=vec2(v.x/6.6+.5,v.y/6.2+.02)+w;vec3 b=texture2D(town,clamp(q,.002,.998)).rgb;vec3 l=mix(vec3(1.,.80,.50),vec3(1.,.52,.20),smoothstep(.2,1.1,r));vec3 c=mix(l,b*1.02+l*.12,has*(1.-e*.45));
        float s=fbm(vec2(a*1.6+r*3.5-t*.35,r*3.-t*.22)),s2=fbm(vec2(a*1.6+6.283*1.6+r*3.5-t*.35,r*3.-t*.22));s=mix(s,s2,smoothstep(2.6,3.1416,-a));c=mix(c,vec3(1.,.90,.72),smoothstep(.42,.80,s)*(.30+.45*e));
        vec2 k=abs(v.x)<2.95&&v.y>2.35?vec2(length(v-vec2(0.,2.35)),0.):vec2(abs(v.x),0.);float d=2.98-k.x;c+=vec3(1.,.55,.20)*exp(-max(d,0.)*3.2)*(.75+.35*hot+.12*sin(t*2.2));c+=vec3(1.,.72,.42)*open;gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));M.position.z=Kn-.28,n.add(M);let y=(L,P,F,k,H)=>{let B=Pg(2048,96),j=L.length;B.fillRect(0,2,2048,7),B.fillRect(0,87,2048,7);for(let re=0;re<j;re++)if(B.save(),B.translate((re+.5)*2048/j,48),B.scale(.98,.98),B.lineWidth=8,Cg[L[re]](B),B.restore(),H)for(let de=-2;de<3;de++)B.fillRect((re+1)*2048/j-2+de*11,40-(de?0:6),5,de?16:28);let z=Ig(B);z.wrapS=Gi;let K=new Ne(new yn(P,P,F,96,1,!0),new Ct({map:z,color:k,transparent:!0,side:Xt,depthWrite:!1}));return K.renderOrder=3,K};this.ring=[y(["star","loaf","moon","eye","leaf","drop","star","face","moon","loaf","leaf","eye"],2.86,.56,"#fff0c4",!0),y(["star","drop","star","moon","star","leaf","star","drop","star","moon","star","leaf"],2.98,.2,"#ffd48a",!1)];for(let L of this.ring){let P=new et;P.add(L),P.position.set(0,1.95,-1.7),n.add(P),L.userData.w=P}let w=new Ct({color:"#222c60"}),S=this.watch=new et,v=(L,P,F,k=0)=>{let H=new Ne(L,w);return H.position.set(P,F,k),S.add(H),H};v(new Zt(1,40,24),0,0).scale.set(1.75,1.9,.5);for(let L of[-1,1]){let P=new ri([zt(0,0,0),zt(L*.34,.42,0),zt(L*.5,.92,0),zt(L*.34,1.42,0)]),F=new xi(P,20,.24,12),k=F.attributes.position,H=zt();for(let B=0;B<=20;B++){P.getPointAt(B/20,H);for(let j=0;j<=12;j++){let z=B*13+j,K=1-B/20*.97;k.setXYZ(z,H.x+(k.getX(z)-H.x)*K,H.y+(k.getY(z)-H.y)*K,0)}}v(F,L*.92,1.42),v(new Zt(.34,20,14),L*1.78,.1).scale.y=1.3}this.eyes=[-1,1].map(L=>{let P=new et,F=new Ne(new qn(.27,32),new Ct({color:new we("#ffdc52").multiplyScalar(1.5)})),k=new Ne(new qn(.1,24),new Ct({color:"#17132c"}));k.scale.x=.62,k.position.z=.02;let H=new Ne(new qn(.36,28,0,Math.PI),w);return H.position.set(0,.06,.04),H.rotation.z=L*.42,P.add(F,k,H),P.position.set(L*.55,.62,.56),P.rotation.z=0,S.add(P),{e:P,p:k,s:L}}),S.position.set(8.8,1.7,-9.5),S.scale.setScalar(1.35),n.add(S),this.fog=[[-10.6,58,6.8,2,"#4a5a94",.8,.1],[-6.4,50,6.6,.1,"#7f90c4",.92,-.16],[.4,38,2.2,-1,"#9fb0da",.62,.22],[2.4,36,2.6,-1.9,"#c3cfec",.8,-.28]].map(([L,P,F,k,H,B,j],z)=>{let K=new Ne(new Mn(P,F),new $t({transparent:!0,depthWrite:!1,depthTest:L<0,uniforms:{t:i.t,hot:i.hot,open:i.open,c:{value:new we(H)},o:{value:B},v:{value:j},k:{value:P/F},s:{value:z*7.3}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,o,v,k,s,hot,open;uniform vec3 c;varying vec2 q;${xd}
      void main(){vec2 p=vec2(q.x*k,q.y)*1.5+s;float f=fb3(p+vec2(t*v*.6,0.)+n2(p*1.7-t*.05)*.75)*.94;float a=smoothstep(.30,.72,f+(1.-q.y)*.34)*smoothstep(1.,.35,q.y)*smoothstep(0.,.14,q.y)*smoothstep(0.,.10,q.x)*smoothstep(1.,.90,q.x);float g=exp(-pow((q.x-.5)*k*.62,2.));gl_FragColor=vec4(c+vec3(.30,.12,-.08)*g*(.55+.3*hot),a*o*(1.-open*.6));
        #include <colorspace_fragment>
      }`}));return K.position.set(0,k+F/2-.4,L),K.renderOrder=4,n.add(K),K});let _=70,R=new Float32Array(_*3),E=new Float32Array(_);for(let L=0;L<_;L++)R[L*3]=(Math.random()-.5)*9,R[L*3+1]=Math.random(),R[L*3+2]=-3+Math.random()*3.8,E[L]=Math.random();let I=new bt;I.setAttribute("position",new Et(R,3)),I.setAttribute("sd",new Et(E,1)),this.sp=new ar(I,new $t({transparent:!0,depthWrite:!1,blending:Ma,uniforms:{t:i.t,hot:i.hot,px:i.px={value:1}},vertexShader:"attribute float sd;uniform float t,px,hot;varying float a;void main(){float k=fract(position.y+t*(.045+.05*sd));vec3 p=vec3(position.x+sin(t*.6+sd*40.)*.35,k*6.6,position.z);a=smoothstep(0.,.12,k)*smoothstep(1.,.6,k)*(.5+.5*sin(t*2.+sd*60.))*(1.+hot*.5);vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(1.6+3.2*sd);}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.70,.32)*a*smoothstep(.5,.05,d),1.);}"})),this.sp.renderOrder=5,this.sp.frustumCulled=!1,n.add(this.sp),this.glow=new gs("#ff9a48",0,14,1.6),e.add(this.glow),this.key=0}photo(e,t,n,i){let r=this.rt=new xn(640,600,{type:kn,samples:4,generateMipmaps:!1}),a=new Jt(30,640/600,.5,400);a.position.set(0,3.5,17),a.lookAt(0,2.9,0),a.updateMatrixWorld(!0);let o=t.children.filter(f=>f.visible&&!f.isLight&&f!==n.root);for(let f of o)f.visible=!1;let c=n.focus,l=n.hub,h=[i.color.clone(),i.intensity,t.environmentIntensity,this.glow.intensity];n.root.visible=!0,n.set("day",!0),n.full(),n.focus=1,n.hub=0;for(let f=0;f<40;f++)n.tick(1/20,f/20,8,!1);i.color.copy(n.now.sun),i.intensity=n.now.si,t.environmentIntensity=n.now.env,this.glow.intensity=0,e.setRenderTarget(r),e.clear(),e.render(t,a),e.setRenderTarget(null),n.focus=c,n.hub=l,n.root.visible=!1,n.fold(),i.color.copy(h[0]),i.intensity=h[1],t.environmentIntensity=h[2],this.glow.intensity=h[3];for(let f of o)f.visible=!0;this.u.town.value=r.texture,this.ready=!0}light(e,t){e.color.set("#a9b0ff"),e.intensity=1.25,t.environmentIntensity=.42,this.glow.position.set(0,3.1,-.4)}tick(e,t,n,i,r,a,o){let c=this.u;c.t.value=o?8:t,this.heat+=((n?1:0)-this.heat)*(1-Math.exp(-e*5));let l=this.heat;c.hot.value=l,c.open.value=i,this.ready&&(c.has.value+=(1-c.has.value)*(1-Math.exp(-e*1.6))),this.glow.intensity=26+l*12+Math.sin(t*2.2)*2+i*60;for(let u of this.glyph){let g=Math.max(0,Math.sin(t*1.5-u.i*.55)),m=u.key?.85+.3*Math.sin(t*3)+l*.4:.3+.5*g*g+l*.55;u.m.material.color.set(u.key?"#ffd08a":"#ff9a3c").multiplyScalar((o?.9:m)+i*1.4),u.key&&u.m.scale.setScalar(1+(o?0:.06*Math.sin(t*3))+.1*l)}let h=o?0:t;this.ring.forEach((u,g)=>{let m=g?-1:1,p=u.userData.w;this.sp0=this.sp0||0,u.rotation.y=h*.22*m+(u.userData.a=(u.userData.a||0)+e*l*.5*m)+i*i*5*m,p.rotation.set(m*(.2+.06*Math.sin(h*.5+g))+.06,0,m*(.24+.05*Math.sin(h*.4+g*2))),p.scale.setScalar(1+i*(1.1+g*.7)+(o?0:Math.sin(t*1.5+g)*.012)),u.material.opacity=(.62+.3*l)*(1-Te(i*1.25-.25))});for(let u of this.float)u.m.position.y=u.y+(o?0:Math.sin(t*.8+u.i*1.9)*.13),u.m.rotation.set(Math.sin(t*.35+u.i)*.3,(o?0:t*.22*u.r)+u.i,Math.sin(t*.3+u.i*2)*.25);let f=t%6.3,d=f<.16||f>.3&&f<.44?.08:1;for(let u of this.eyes)u.e.scale.y+=(d-u.e.scale.y)*(1-Math.exp(-e*30)),u.p.position.x=(n?Te(r*1.2-1.1,-1,.4):Math.sin(t*.4)*.7)*.11,u.p.position.y=(n?Te(a):0)*.07;this.watch.position.y=1.7+Math.sin(t*.6)*.12}};var Lg=(s,e="")=>{let t=document.createElement("div");return t.className=s,t.innerHTML=e,t},Lh=class{constructor(e,t){this.room=e,this.still=t,this.root=Lg("jt-cur",'<i class="jt-cur-t"></i><i class="jt-cur-t"></i><i class="jt-cur-t"></i><div class="jt-cur-m"><i class="jt-cur-b"></i><i class="jt-cur-e"><i></i></i><i class="jt-cur-w"></i><svg class="jt-cur-r" viewBox="-50 -50 100 100"><circle r="40"/><circle class="is-cool" r="40" pathLength="100"/><path d="M0-49v13M0 49v-13M-49 0h13M49 0h-13"/></svg><i class="jt-cur-a"></i></div>'),this.root.setAttribute("aria-hidden","true"),e.append(this.root),this.m=this.root.querySelector(".jt-cur-m"),this.b=this.root.querySelector(".jt-cur-b"),this.cool=this.root.querySelector(".is-cool"),this.eye=this.root.querySelector(".jt-cur-e i"),this.tr=[...this.root.querySelectorAll(".jt-cur-t")].map(n=>({e:n,x:0,y:0})),this.x=this.y=0,this.lx=this.ly=0,this.sx=this.sy=0,this.vx=this.vy=0,this.sq=0,this.sv=0,this.k="",this.on=!1}at(e){let t=this.room.getBoundingClientRect(),n=this.room.clientWidth/t.width;return[(e.clientX-t.left)*n,(e.clientY-t.top)*n]}show(e){e!==this.on&&(this.on=e,this.root.classList.toggle("is-on",e),document.documentElement.classList.toggle("jt-cur-on",e))}move(e){if(this.mouse=e.pointerType==="mouse",!this.mouse)return this.show(!1);if([this.x,this.y]=this.at(e),this.page)return this.show(!1);if(!this.on){this.lx=this.x,this.ly=this.y;for(let n of this.tr)n.x=this.x,n.y=this.y}this.show(!0);let t=e.target.closest?.("button");this.over=t&&!t.classList.contains("jt-hit")&&!t.classList.contains("jt-pick")?"btn":"",this.put()}leave(){this.mouse=!1,this.show(!1)}put(){this.m.style.transform=`translate3d(${this.x}px,${this.y}px,0)`}press(e){if(!(e.pointerType!=="mouse"||this.page)&&(this.sv=-9,!this.still.matches))for(let t=0;t<7;t++){let n=Lg("jt-cur-s"),i=t/7*6.283+Math.random()*.7,r=26+Math.random()*34,a=5+Math.random()*9;n.style.cssText=`left:${this.x}px;top:${this.y}px;width:${a}px;height:${a}px`,this.root.append(n),n.animate([{transform:"translate(-50%,-50%) scale(1)"},{transform:`translate(calc(-50% + ${Math.cos(i)*r}px),calc(-50% + ${Math.sin(i)*r}px)) scale(.9)`,offset:.55},{transform:`translate(calc(-50% + ${Math.cos(i)*r}px),calc(-50% + ${Math.sin(i)*r+26}px)) scale(0)`}],{duration:460+Math.random()*160,easing:"cubic-bezier(.2,.8,.4,1)"}).onfinish=()=>n.remove()}}set(e,t){let n=e==="in";if(n!==this.page){if(this.page=n,n)this.show(!1);else if(this.mouse){this.lx=this.x,this.ly=this.y;for(let r of this.tr)r.x=this.x,r.y=this.y;this.put(),this.show(!0)}}if(n)return;let i="drop";if(this.over?i="btn":e==="hub"?i=t.hot===0?"bread":t.hot===1?"eye":"drop":e==="game"?i="move":e==="tale"&&(t.tale.act==="fight"||t.tale.act==="feed")&&(i="aim"),i!==this.k&&(this.k=i,this.root.dataset.k=i,this.sv+=7),i==="aim"){let r=t.tale.openT>.12&&t.tale.openT<1.25&&t.tale.act!=="close",a=Math.max(0,Math.min(1,1-(t.tale.cool||0)/.34));r!==this.lock&&(this.lock=r,this.root.classList.toggle("is-lock",r),r&&(this.sv+=8)),this.cool.style.strokeDashoffset=100-a*100}}tick(e){if(!this.on)return;let t=(this.x-this.lx)/e,n=(this.y-this.ly)/e,i=1-Math.exp(-e*16);this.lx=this.x,this.ly=this.y,this.vx+=(t-this.vx)*i,this.vy+=(n-this.vy)*i,this.sv+=(-this.sq*320-this.sv*15)*e,this.sq+=this.sv*e;let r=Math.hypot(this.vx,this.vy),a=this.still.matches,o=a?0:Math.min(this.k==="drop"?.75:.1,r/(this.k==="drop"?1900:9e3)),c=Math.atan2(this.vy,this.vx),l=a?0:Math.max(-.35,Math.min(.35,this.sq));this.m.style.setProperty("--s",1+l),this.b.style.transform=`translate(-50%,-50%) rotate(${this.k==="drop"?c:0}rad) scale(${(1+o)*(1+l)},${(1-o*.42)*(1-l*.6)})`,this.k==="eye"&&(this.eye.style.transform=`translate(${Math.max(-1,Math.min(1,this.vx/500))*7}px,${Math.max(-1,Math.min(1,this.vy/500))*5}px)`);let h=this.x,f=this.y;this.tr.forEach((d,u)=>{let g=1-Math.exp(-e*(26-u*6));d.x+=(h-d.x)*g,d.y+=(f-d.y)*g,h=d.x,f=d.y,d.e.style.transform=`translate3d(${d.x}px,${d.y}px,0) translate(-50%,-50%) scale(${a?0:1})`})}};var yr=2.5,Fh=(s,e)=>[new we(s),new we(e)],EM=Fh("#2c3160","#86a9ea"),vd=Fh("#424a86","#cfe0ff"),RM=Fh("#d9c9a4","#fff0cf"),CM=Fh("#ffd541","#ffffff"),PM=s=>{let e=(Math.abs(s.x)**yr+Math.abs(s.y)**yr+Math.abs(s.z)**yr)**(-1/yr);s.multiplyScalar(e);let t=s.y;return s.set(s.x*1.26*(1-.13*t),1.32+t*1.28,s.z*1.02*(1-.1*t))},Dh=(s,e,t=0)=>{let n=0,i=1.3,r=zt();for(let a=0;a<22;a++){let o=(n+i)/2,c=(e-1.32)/1.28;Math.abs(s/1.26/(1-.13*c))**yr+Math.abs(c)**yr+Math.abs(o/1.02/(1-.1*c))**yr<1?n=o:i=o}return n+t},Nh=class{constructor(){let e=(o,c=.6,l={})=>new Nt({color:o,roughness:c,...l}),t=this.m={skin:e("#fff",.62,{sheen:.5,sheenRoughness:.5,sheenColor:"#9fb4ff"}),belly:e("#fff",.7),horn:e("#fff",.45,{clearcoat:.3}),eye:e("#fff",.2,{emissive:"#ffffff",emissiveIntensity:.3}),black:e("#0d0d14",.15,{clearcoat:1}),in:e("#4a1530",.8),tongue:e("#ff7a6b",.5),tooth:e("#fffaf0",.3),shine:new Ct({color:"#ffffff"}),blush:new Ct({color:"#ff8f7a",transparent:!0,opacity:0,depthWrite:!1})};this.root=new et,this.b=new et,this.root.add(this.b);let n=(o,c,l=this.b,h=!0)=>{let f=new Ne(o,c);return f.castShadow=h,l.add(f),f},i=(o,c,l,h=28)=>n(new Zt(o,h,Math.round(h*.7)),c,l);{let o=new Zt(1,72,52),c=o.attributes.position,l=zt();for(let h=0;h<c.count;h++)PM(l.fromBufferAttribute(c,h)),c.setXYZ(h,l.x,l.y,l.z);o.computeVertexNormals(),n(o,t.skin),this.bellyC=new we,this.coat=bd(o,t.skin,.135,34,14,this.bellyC),this.b.add(this.coat),this.furs=[this.coat]}{let o=new qn(1,48,0),c=new lr(.001,1,48,12),l=c.attributes.position;for(let h=0;h<l.count;h++){let f=l.getX(h)*.74,d=.74+l.getY(h)*.56;l.setXYZ(h,f,d,Dh(f,d,.012*(1-(l.getX(h)**2+l.getY(h)**2)**3)+.002))}c.computeVertexNormals(),o.dispose(),c.dispose()}this.horn=[-1,1].map(o=>{let c=new et;c.position.set(o*.66,2.34,.05);let l=new yn(.03,.2,.72,24,10),h=l.attributes.position;for(let f=0;f<h.count;f++){let d=h.getY(f)+.36;h.setXYZ(f,h.getX(f)+o*-.3*(d/.72)**2,d,h.getZ(f))}l.computeVertexNormals(),n(l,t.horn,c);for(let f of[.16,.3]){let d=n(new hr(.185-f*.19,.018,8,24),t.horn,c);d.rotation.x=Math.PI/2,d.position.set(-o*.3*(f/.72)**2,f,0)}return this.b.add(c),c}),this.spike=[[0,2.62,-.1,0,.3],[-.3,2.56,-.35,.2,.26],[.3,2.56,-.35,-.2,.26],[-1.14,1.98,-.15,1.05,.25],[1.14,1.98,-.15,-1.05,.25],[-1.28,1.42,-.2,1.45,.22],[1.28,1.42,-.2,-1.45,.22]].map(([o,c,l,h,f])=>{let d=new et;d.position.set(o,c,l),d.rotation.z=h;let u=n(new Pn(.15,f,18),t.horn,d);return u.position.y=f*.35,this.b.add(d),d}),this.eye=[-1,1].map(o=>{let c=new et;c.position.set(o*.44,1.8,Dh(.44,1.8,-.1)),c.rotation.y=o*.1,i(.3,t.eye,c);let l=new et;c.add(l);let h=i(.17,t.black,l);h.position.z=.175,h.scale.z=.8,i(.048,t.shine,l,12).position.set(.06,.075,.305),i(.024,t.shine,l,10).position.set(-.06,-.06,.305);let u=n(new Zt(.325,32,16,0,Math.PI*2,0,Math.PI/2),t.skin,c);return u.material=t.lid||=t.skin.clone(),u.material.side=Xt,u.rotation.order="ZXY",this.b.add(c),{e:c,pu:l,lid:u,s:o,q:h}}),this.cheek=[-1,1].map(o=>{let c=n(new Zt(.17,20,12),t.blush,this.b,!1);return c.scale.set(1,.55,.12),c.position.set(o*.84,1.42,Dh(.84,1.42,0)),c.rotation.y=o*.5,c});let r=this.mouth=new et;r.position.set(0,1.12,Dh(0,1.12,-.07)),this.b.add(r),this.hole=i(1,t.in,r,36),this.tongue=i(1,t.tongue,r),this.up=[-.4,-.17,.17,.4].map((o,c)=>{let l=n(new Pn(.075,c%3?.15:.21,14),t.tooth,r);return l.userData.x=o,l.rotation.x=Math.PI,l}),this.dn=[-.27,.27].map(o=>{let c=n(new Pn(.07,.15,14),t.tooth,r);return c.userData.x=o,c});let a=(o,c)=>new xi(new ri([-1,-.5,0,.5,1].map(l=>zt(l*o,c*(1-l*l),-.1*l*l))),24,.03,8);this.smile=n(a(.3,-.14),t.black,r),this.frown=n(a(.34,.13),t.black,r),this.smile.position.z=this.frown.position.z=.1,this.fang=[-1,1].map(o=>{let c=n(new Pn(.055,.15,12),t.tooth,r);return c.position.set(o*.2,.13,.11),c}),this.arm=[-1,1].map(o=>{let c=new et;c.position.set(o*1.1,1.36,.1);let l=n(new xo(.2,.46,8,20),t.skin,c);l.position.y=-.3;let h=i(.26,t.skin,c);h.position.y=-.62;for(let f of[l,h]){let d=bd(f.geometry,t.skin,.085,30,8);f.add(d),this.furs.push(d)}for(let f of[-1,0,1]){let d=n(new Pn(.055,.15,12),t.horn,c);d.position.set(f*.13,-.84,.08),d.rotation.x=Math.PI-.2}return this.b.add(c),c}),this.foot=[-1,1].map(o=>{let c=i(.34,t.skin,this.root);c.scale.set(1,.62,1.25),c.position.set(o*.56,.19,.28);for(let l of[-1,0,1]){let h=n(new Pn(.06,.14,12),t.horn,c);h.position.set(l*.17,-.1,.3),h.rotation.x=Math.PI/2}return c}),wn(t.horn,"wood",5,.02,.18,.2),this.arcs=this.eye.map(o=>{let c=n(new xi(new ri([-1,-.5,0,.5,1].map(l=>zt(l*.21,.1*(1-l*l)-.03,.335-.07*l*l))),20,.028,8),t.black,o.e,!1);return c.visible=!1,c}),this.sq=new dn(1,190,11),this.op=new dn(0,260,20),this.sz=new dn(1,90,9),this.lx=new dn(0,90,15),this.ly=new dn(0,90,15),this.soft=0,this.blink=2,this.bt=0,this.z={lid:0,tilt:0},this.s={size:1,soft:0,open:0,look:[0,0],lid:"angry",arms:0,chew:0,lean:0,nod:0,droop:0,shake:0,blush:0,step:0}}update(e,t){let n=this.s,i=1-Math.exp(-e*3),r=this.m;this.soft+=(n.soft-this.soft)*i;let a=this.soft;for(let[x,M]of[["skin",EM],["belly",vd],["horn",RM],["eye",CM]])r[x].color.lerpColors(M[0],M[1],a);this.bellyC.lerpColors(vd[0],vd[1],a);for(let x of this.furs)x.material.color.copy(r.skin.color);this.coat.userData.u.uSway.value.set(-this.b.rotation.z*.25+Math.sin(t*1.9)*.012,(this.sq.x-1)*.25),r.lid.color.copy(r.skin.color).multiplyScalar(.9),r.eye.emissive.copy(r.eye.color),r.eye.emissiveIntensity=J(.55,.12,a),r.blush.opacity+=(n.blush*.75-r.blush.opacity)*i;let o=this.sz.to(n.size,e),c=Math.sin(t*J(2.6,1.7,a))*.012,l=this.sq.to(1,e)+c+Math.sin(t*17)*.035*n.chew,h=1/Math.sqrt(Math.max(.4,l));this.root.scale.setScalar(o),this.b.scale.set(h,l,h),this.b.rotation.set(n.nod,0,n.lean+Math.sin(t*47)*.014*n.shake),this.b.position.y=.06+Math.abs(Math.sin(n.step))*.16,this.blink-=e,this.blink<0&&n.open<.3&&(this.blink=1.8+Math.random()*3,this.bt=.15),this.bt=Math.max(0,this.bt-e);let f={angry:[-.42,.44],mad:[-.18,.62],wide:[-1.25,0],calm:[-.85,0],sad:[-.5,-.46],shy:[-.3,-.26],shut:[1,0]}[n.lid];this.z.lid+=(f[0]-this.z.lid)*(1-Math.exp(-e*12)),this.z.tilt+=(f[1]-this.z.tilt)*(1-Math.exp(-e*12));let d=this.lx.to(n.look[0],e),u=this.ly.to(n.look[1],e);for(let x of this.eye)x.pu.rotation.set(-u*.55,d*.6,0),x.q.scale.set(J(.62,1.1,a),J(1,1.12,a),.8),x.pu.visible=!(this.bt>0||n.lid==="shut"&&this.z.lid>.4),x.lid.rotation.set(this.bt>0?1:this.z.lid,0,x.s*this.z.tilt);this.arcs.forEach(x=>{x.visible=n.lid==="shut"&&this.z.lid>.6});{let x=this.coat.userData.u.uMouth.value,M=Math.max(this.op.x,0);x.set(0,1.12,J(.4,.66,Te(M*2)),J(.17,.5,Te(M*1.2)))}let g=Te(this.op.to(n.open,e),0,1.15),m=n.chew*(.5+.5*Math.sin(t*21))*.16,p=Math.max(g,m),b=p>.05;this.hole.visible=this.tongue.visible=b,this.hole.scale.set(J(.34,.6,p),.42*p+.001,.16),this.tongue.position.set(0,-.2*p,.07),this.tongue.scale.set(.32,.16*p+.001,.1);for(let x of this.up){x.visible=b;let M=x.userData.x*J(.8,1.15,p);x.position.set(M,.42*p*Math.sqrt(Math.max(0,1-(M/J(.34,.6,p))**2))-.05,.11),x.scale.setScalar(Te(p*2.2)*J(1,.7,a))}for(let x of this.dn){x.visible=b;let M=x.userData.x;x.position.set(M,-.42*p*Math.sqrt(Math.max(0,1-(M/J(.34,.6,p))**2))+.05,.11),x.scale.setScalar(Te(p*2.2)*J(1,.6,a))}this.smile.visible=!b&&a>.45&&n.lid!=="sad",this.frown.visible=!b&&!this.smile.visible;for(let x of this.fang)x.visible=!b,x.position.y=this.smile.visible?-.1:.055,x.scale.setScalar(J(1,.62,a)),x.rotation.x=this.smile.visible?Math.PI:0;this.horn.forEach((x,M)=>{x.rotation.z=(M?-1:1)*n.droop*.55,x.scale.setScalar(J(1.15,.68,a))});for(let x of this.spike)x.scale.setScalar(Math.max(.001,J(1.2,.28,a)));this.arm.forEach((x,M)=>{let y=M?1:-1;x.rotation.set(-n.arms*.5-n.droop*.4,0,y*J(.24,2.25,n.arms)+Math.sin(t*2.2+M)*.05+Math.sin(t*31)*.06*n.shake)}),this.foot.forEach((x,M)=>{x.position.y=.19+Math.max(0,Math.sin(n.step+M*Math.PI))*.22})}maw(e){return this.mouth.getWorldPosition(e)}};var ys=1.5,_d=7,ec=3,St=zt(),Gs=zt(),Uh=new ze,yd=new ln,tc=new ni,IM=zt(),Md=["batard","bun","croissant","toast"],wt=(s,e,t)=>ct((s-e)/(t-e)),Sd=(s,e,t)=>s>e&&s<t?Math.sin((s-e)/(t-e)*Math.PI):0,Oh=class{constructor(e,t,n,i,r){this.scene=e,this.g=t,this.parts=n,this.api=r,this.on=!1,this.gx=0;let a=(m,p,b)=>new Nt({color:m,roughness:p,...b}),o=new Map([[i.ink,a("#f4d6b2",.46,{emissive:"#f0bf92",emissiveIntensity:.16,clearcoat:.3,clearcoatRoughness:.35})],[i.acc,a("#f2752a",.3,{clearcoat:.8,clearcoatRoughness:.15})],[i.eye,a("#17130f",.3)]]),c=this.f=new Da(n,i);c.root.traverse(m=>{m.isMesh&&o.has(m.material)&&(m.material=o.get(m.material))});let l=a("#fbf6ec",.8,{emissive:"#fff0dc",emissiveIntensity:.1}),h=a("#4a5160",.7),f=wn(a("#ee6f28",.9),"knit",15,.035,.22,.1);wn(l,"knit",9,.03,.1,.1),wn(h,"weave",24,.012,.25,.1),c.torso.children[0].traverse(m=>{m.isMesh&&(m.material=l)});for(let m of c.arm)m.mesh.material=l;for(let m of c.leg)m.mesh.material=h;{let m=new bt,p=[],b=[],x=16,M=64,y=zt();for(let R=0;R<=x;R++)for(let E=0;E<=M;E++){let I=J(.4,Math.PI/2,R/x),L=E/M*Math.PI*2;Ph(L,I,y);let P=1.045+.012*Math.cos(L*22)*Math.cos(I);y.multiplyScalar(P),y.y+=.05*(R/x),p.push(y.x,y.y,y.z)}for(let R=0;R<x;R++)for(let E=0;E<M;E++){let I=R*(M+1)+E,L=I+M+1;b.push(I,I+1,L,I+1,L+1,L)}m.setAttribute("position",new Je(p,3)),m.setIndex(b),m.computeVertexNormals();let w=new Ne(m,f),S=[];for(let R=0;R<40;R++)Ph(R/40*Math.PI*2,.42,y),S.push(y.clone().multiplyScalar(1.05));let v=new Ne(new xi(new ri(S,!0),90,.095,12,!0),l),_=new Ne(new cr(.21,3),l);_.position.y=1.14;for(let R of[w,v,_])R.castShadow=!0,R.position.y+=.78,c.head.add(R);this.pom=_}this.fr=new et,this.fr.scale.setScalar(.92),this.fr.add(c.root),this.fr.visible=!1,e.add(this.fr),this.o=new Nh,this.o.root.visible=!1,e.add(this.o.root);let d=m=>{let p=n[m].clone();p.traverse(x=>{x.isMesh&&(x.castShadow=!0)});let b=new et;return b.add(p),b.visible=!1,e.add(b),b};this.blade=d("baguette"),this.gift=d("baguette"),this.shot=Array.from({length:8},(m,p)=>({m:d(Md[p%4]),a:-1})),this.held=Md.map(d);let u=a("#23264a",.5,{emissive:"#4b3f8f",emissiveIntensity:.35});this.ball=Array.from({length:3},()=>{let m=new Ne(new cr(.42,4),u);m.castShadow=!0,m.visible=!1,e.add(m);let p=new Ne(new lr(.74,.92,48),new Ct({color:"#ff8a3c",transparent:!0,opacity:0,depthWrite:!1}));return p.rotation.x=-Math.PI/2,p.position.y=.03,e.add(p),{m,r:p,a:-1}});let g=(m,p,b)=>{let x=new gi(m,p,b);return x.frustumCulled=!1,x.visible=!1,e.add(x),x};this.bm=g(new cr(1,1),new Qt({color:"#ffffff",roughness:.8}),120),this.bits=Array.from({length:120},()=>({a:9,l:1})),this.bi=0;for(let m=0;m<120;m++)this.bm.setColorAt(m,new we("#c98a45"));this.star=[0,1,2].map(()=>{let m=new bi;for(let b=0;b<10;b++){let x=b/10*Math.PI*2+Math.PI/2,M=b%2?.07:.16;m[b?"lineTo":"moveTo"](Math.cos(x)*M,Math.sin(x)*M)}let p=new Ne(new Ro(m,{depth:.05,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),new Qt({color:"#ffc83d",emissive:"#ffb020",emissiveIntensity:.4}));return p.visible=!1,e.add(p),p}),this.tear=[0,1,2].map(()=>{let m=new Ne(new Zt(.09,18,14),new Nt({color:"#bfe2ff",roughness:.05,clearcoat:1,emissive:"#9fd0ff",emissiveIntensity:.35}));return m.visible=!1,e.add(m),{m,a:9}});{let m=new bi;m.moveTo(0,-.3),m.lineTo(.02,-.02),m.bezierCurveTo(.16,.02,.3,.1,.34,.2),m.bezierCurveTo(.26,.33,.12,.36,.02,.3),m.lineTo(0,.2),m.lineTo(-.02,.3),m.bezierCurveTo(-.12,.36,-.26,.33,-.34,.2),m.bezierCurveTo(-.3,.1,-.16,.02,-.02,-.02),m.lineTo(0,-.3);let p=new us(m,8),b=p.attributes.position;for(let M=0;M<b.count;M++)b.setZ(M,b.getX(M)**2*.7);p.computeVertexNormals(),this.lm=g(p,new Qt({color:"#ffffff",roughness:.6,side:Xt}),70),this.lm.castShadow=!0,this.leaf=Array.from({length:70},()=>({y:-9}));let x=["#f6b51e","#fbc940","#f09a1c","#f7bd2c"].map(M=>new we(M));for(let M=0;M<70;M++)this.lm.setColorAt(M,x[M%4])}this.tb=new dn(0,60,11),this.cam={z:1,x:0,y:0}}all(){return[this.fr,this.o.root,this.bm,this.lm,this.blade,this.gift,...this.shot.map(e=>e.m),...this.held,...this.ball.flatMap(e=>[e.m,e.r]),...this.star,...this.tear.map(e=>e.m)]}start(e,t,n,i){Object.assign(this,{on:!0,half:t,reach:n,top:i,gx:e,gz:ys,gy:0,vx:0,run:0,fed:0,act:"open",t:0,T:0,wind:0,cool:0,down:0,hurt:0,wait:1.1,openT:0,spat:!1,chew:0,said:"",jump:0,frun:0,next:0,roar:0,done:!1,wide:Te((t-3.6)/3.4),hop:0,bad:0}),this.hx=-.9,this.fx=this.gx-1.95,this.fz=ys-.1,this.fy=.5,this.mx=J(.95,2.9,this.wide),this.mz=-4.9,this.big=J(2.35,2.75,this.wide),this.ox=this.mx,this.oz=-12,this.oy=0;let r=this.o;Object.assign(r.s,{size:this.big,soft:0,open:0,look:[-.5,-.3],lid:"angry",arms:0,chew:0,lean:0,nod:0,droop:0,shake:0,blush:0,step:0}),r.soft=0,r.sz.x=this.big,r.root.visible=!1,this.fr.visible=this.bm.visible=!0,this.api.look("dusk"),this.cam={z:1,x:0,y:0};for(let a of this.leaf)a.y=-9}stop(){this.on=!1;for(let e of this.all())e.visible=!1;for(let e of this.shot)e.a=-1;for(let e of this.ball)e.a=-1;this.api.say(""),this.cam={z:1,x:0,y:0}}tease(e,t,n,i,r){if(this.on)return;let a=this.o,o=n.scale.x,c=t%6.5,l=i?1:c<4.4?ct(c/.5)*(1-ct((c-3.9)/.4)):0;if(this.pk=J(this.pk||0,l,1-Math.exp(-e*(i?9:6))),a.root.visible=r>.5&&this.pk>.01,!a.root.visible)return;let h=1.75;Object.assign(a.s,{size:h*o,soft:0,open:0,lid:i?"mad":"calm",look:i?[-.55,-.3]:[Math.sin(t*.9)*.8,-.15],arms:0,chew:0,lean:0,nod:0,droop:0,shake:i?1:0,blush:0,step:0}),Math.abs(a.sz.x-h*o)>.6&&(a.sz.x=h*o),a.root.position.set(n.position.x-1.65*o,(i?J(-1.6,1.05,this.pk):J(-1.6,.55,this.pk))*o,n.position.z-5.6*o),a.root.rotation.y=-.12,a.update(e,t)}skip(){this.act==="open"&&this.t>.4&&(this.land(),this.go("fight"))}go(e){this.act=e,this.t=0,this.said=""}say(e){this.said!==e&&(this.said=e,this.api.say(e))}land(){let e=this.o;e.root.visible=!0,this.oz=this.mz,this.oy=0,this.jump=2,this.api.look("night"),this.blade.visible=!0}crumbs(e,t,n,i,r,a=3){for(let o=0;o<i;o++){let c=Math.random()*6.3;Object.assign(this.bits[this.bi=(this.bi+1)%120],{a:0,l:.7+Math.random()*.5,x:e,y:t,z:n,vx:Math.cos(c)*r*Math.random(),vy:a*(.4+Math.random()),vz:Math.sin(c)*r*Math.random()*.7+.8,r:.035+Math.random()*.055})}}click(){if(this.act==="open")return this.skip();(this.act==="fight"||this.act==="feed")&&!this.cool&&!this.down&&!this.wind&&(this.wind=.001)}toss(){let e=this.shot.find(n=>n.a<0);if(!e)return;this.g.hand[1].getWorldPosition(St),e.a=0,e.from=St.clone(),e.x=this.gx,e.k=this.next%4,e.T=.58,e.back=!1,e.m.visible=!0,this.next++;let t=Math.abs(this.gx-this.lane())<2.6;e.sure=t,this.cool=.34}lane(){return this.act==="feed"?this.hx:this.hx}eat(e){e.a=-1,e.m.visible=!1,this.fed++,this.api.count(this.fed);let t=this.o;if(t.sq.v=-2.6,this.chew=1.05,this.openT=0,t.maw(St),this.crumbs(St.x,St.y,St.z+.3,16,2.6,2.6),this.wait=this.act==="feed"?.75:1.2,this.fed===ec){this.go("turn");for(let n of this.ball)n.a>=0&&(n.a=-1,n.m.visible=n.r.visible=!1)}this.fed>=_d&&this.go("close")}tick(e,t,n,i){let r=this.g,a=r.pose,o=this.f,c=o.pose,l=this.o,h=l.s,f=this.act;this.t+=e,this.T+=e;let d=this.t,u=f==="fight"||f==="feed",g={z:1,x:0,y:0};for(let _ of[a,c])_.lean=_.fwd=_.twist=_.tilt=_.nod=_.turn=0,_.squash=1,_.look=[0,0],_.toe=[0,0];let m=(_,R,E,I,L,P,F)=>{_.hands[0].set(R,E,I),_.hands[1].set(L,P,F)};this.cool=Math.max(0,this.cool-e),this.down=Math.max(0,this.down-e),this.chew=Math.max(0,this.chew-e),h.chew=Te(this.chew*3),h.shake=0,h.arms=0,h.nod=0,h.lean=0,h.open=0,h.look=[Te((this.gx-this.ox)/6,-1,1),-.35];let p=.62,b=null,x=0,M=this.gx,y=1;if(f==="open"){M=-.35,p=J(-.45,.62,wt(d,1.7,2.3)),b=[-2.3,ys-.15,.55],d<1.9&&(a.face=d>.5?"happy":"calm",c.face="happy",a.tilt=Math.sin(t*2.6)*.05,c.tilt=-Math.sin(t*2.6+.6)*.06,m(c,-.62,.52,.22,.75,1.25+Math.sin(d*9)*.12,.5),m(a,-.7,.52,.2,.7,.52,.2),d>.5&&this.say("one"));for(let[R,E]of[[0,1.9],[1,2.75],[2,3.45]])this.beat!==R&&d>E&&d<E+.1&&(this.beat=R,this.api.quake(.55+R*.15),r.sq.v=o.sq.v=2.2,this.api.flick(R<2?.5:0),R===2&&this.api.look("night"));if(d>1.9&&(d<6.3&&this.say(""),a.face=c.face="wow",a.look=[.16,.1],a.turn=.3,c.look=[.16,.08],c.turn=.3,m(a,-.72,.62,.3,.72,.62,.3),m(c,-.55,1.05,.62,.55,1.05,.62),g.z=1),d>3.75){l.root.visible=!0;let R=Te((d-3.75)/.75);this.oz=J(-14,this.mz,R),this.oy=15*R*(1-R)*1.6+(1-R)*-2,h.arms=1-R*.3,h.lid="mad",R>=1&&this.jump<2&&(this.jump=2,this.api.quake(1.5),l.sq.v=-5.5,r.sq.v=o.sq.v=3.4,this.api.dust(this.mx,.2,this.mz+2.4,12,7))}let _=Sd(d,4.85,6.35);if(_&&(h.open=Te(_*2.2),h.arms=Te(_*1.8),h.shake=_,h.nod=-.2*_,h.lid="mad",this.api.quake(.35),a.face="scared",c.face="scared",a.lean=.2*_,c.lean=.26*_,a.hip=-.1*_,m(a,-.95,1.2,.1,.52,1.75,.72),m(c,-.5,2,.6,.5,2,.6)),g.y=wt(d,3.7,4.3)*(1-wt(d,6.2,6.7))*.9,g.z=1+.14*wt(d,3.6,4.2)*(1-wt(d,6.2,6.7)),d>6.3){this.say("two"),b=this.hide(),c.face="scared";let R=wt(d,6.3,6.9)*(1-wt(d,9.3,9.8));g.z=J(1,J(.62,.56,this.wide),R),g.x=this.gx*R+.25*R,a.face=d<7.5?"scared":d<7.75?"hurt":"brave",a.squash=d<7.4?1+Math.sin(t*38)*.01:1+.05*Sd(d,7.4,8),p=J(.22,.62,wt(d,9.1,9.6)),a.look=[d>7&&d<7.5?-.1:.06,.03],m(a,-.62,.62,.34,.62,.62,.34),d<7.4&&m(a,-.4,1.02,.74,.4,1.02,.74);let E=wt(d,8,8.4),I=wt(d,8.4,8.75);E&&(m(a,-.86,.7,.1,J(.62,.55,E),J(.62,2.05,E),J(.34,-.45,E)),I&&(a.hands[1].set(J(.55,1.05,I),J(2.05,1.3,I),J(-.45,.75,I)),a.fwd=.1*I,a.feet[0].x=-.34,a.feet[1].x=.36)),y=I}else a.feet[0].set(-.215,0,0),a.feet[1].set(.215,0,0);d>9.6&&(this.land(),this.go("fight"))}if(u){this.say(f==="fight"?this.fed?"":"how":d<3.2?"feed":"");let _=-this.reach,R=this.reach*J(.86,.62,this.wide),E=Te(n===null?this.gx:n,_,R);M=null;let I=this.down?-this.vx*9:Te((E-this.gx)*46-this.vx*9.5,-46,46);if(this.vx=Te(this.vx+I*e,-9,9),this.gx+=this.vx*e,p=Te(.62+this.vx*.09,-.5,1.25),a.face=f==="feed"?this.chew?"yay":"happy":this.chew?"happy":"brave",a.look=[.1,.1],b=this.hide(),c.face=f==="feed"?this.chew?"yay":"wow":this.chew?"yay":"scared",this.chew?m(c,-1,2+Math.sin(t*16)*.15,.2,1,2-Math.sin(t*16)*.15,.2):m(c,-.42,1.1,.66,.42,1.1,.66),this.hx+=(this.gx*(f==="feed"?.75:.9)-this.hx)*(1-Math.exp(-e*1.3)),h.lid=f==="feed"?this.chew?"shut":"calm":this.bad?"mad":this.chew?"wide":"angry",this.bad=Math.max(0,this.bad-e),h.lean=Math.sin(t*(f==="feed"?3.6:1.5))*(f==="feed"?.1:.04),h.look=[Te((this.gx-this.ox)/5,-1,1),-.45],this.chew&&(h.look=[0,.5]),!this.openT)!this.chew&&(this.wait-=e)<0&&(this.openT=.001,this.spat=!1);else{this.openT+=e;let L=f==="feed"?2.6:1.75;h.open=1,h.arms=f==="feed"?.15+.1*Math.sin(t*9):.55*wt(this.openT,0,.4),h.nod=f==="feed"?.1:-.1+.22*wt(this.openT,L-.35,L-.1),h.shake=f==="feed"?0:wt(this.openT,.7,L),this.openT>L&&(this.openT=0,this.wait=f==="feed"?.45:J(1.15,.8,this.fed/ec),f==="fight"&&this.spit())}if(this.down&&(a.face="hurt",a.hip=-.22,a.squash=.86,a.lean=Math.sin(t*7)*.1,m(a,-.48,2.1,.5,.48,2.1,.5),y=0,c.face="wow"),this.wind){this.wind+=e;let L=this.wind/.15;if(L<1)a.hands[1].set(J(.8,.55,L),J(1.1,2.2,L),J(.3,-.75,L)),a.fwd=-.14*L,a.squash=.95;else{this.shotOut||(this.shotOut=!0,this.toss());let P=Te((L-1)/1.1);a.hands[1].set(J(.9,.7,P),J(1.7,.7,P),J(1.05,.7,P)),a.fwd=.22*(1-P),P>=1&&(this.wind=0,this.shotOut=!1)}}}if(f==="turn"){M=this.gx,b=this.hide(),this.vx=0;let _=wt(d,.7,1.4)*(1-wt(d,3.7,4.3));if(h.chew=Te((.9-d)*4),h.lid=d<1?"wide":"sad",h.soft=.3*wt(d,1,3),h.droop=wt(d,1.2,2.2),h.nod=.14*wt(d,1.6,2.6),h.look=d<1.9?[0,-1]:[-.55,-.45],Sd(d,1.25,1.95)&&(h.shake=2.4,l.sq.v+=Math.sin(t*34)*.16),a.face=d<1.2?"brave":d<2.9?"wow":"soft",c.face=d<2.2?"scared":"soft",d>1.6&&this.say("turn"),l.maw(St),g.z=J(1,J(.8,.66,this.wide),_),g.x=J(0,St.x*.82,_),g.y=J(0,St.y*.42,_),d>2.3)for(let[R,E]of[[0,2.35],[1,3.15]])this.tear[R].a>5&&d>E&&d<E+.1&&(this.tear[R].a=0,this.tear[R].e=0);m(a,-.62,.55,.3,.7,J(1.2,.55,wt(d,2.8,3.4)),.3),y=1-wt(d,2.8,3.3),a.tilt=-.1*wt(d,2.9,3.4),d>4.7&&(this.go("feed"),this.wait=.3)}if(f==="feed"&&(h.soft=J(.35,.85,(this.fed-ec)/(_d-ec))),f==="feed"&&(h.droop=J(.7,.1,(this.fed-ec)/4),y=0),(f==="fight"||f==="feed"||f==="turn")&&(h.size=J(this.big,1.05,ct(this.fed/_d))),f==="close"&&this.ending(e,d,t,a,c,h,g,m),f==="close"&&(M=J(-.62,-.8,this.wide),y=0,p=this.cy,b=this.fg),M!==null){let _=M-this.gx;this.vx+=(Te(_*5,-3.2,3.2)-this.vx)*(1-Math.exp(-e*8)),this.gx+=this.vx*e}let w=Te(Math.abs(this.vx)/5);if(this.run+=Math.abs(this.vx)*e*2.7,this.walk(a,this.run,w,u||f==="close"),u&&!this.wind&&!this.down){let _=Math.cos(this.run);m(a,-.72,.62+.1*w,.22+_*.4*w,.8,.86,.52),this.hold=!0}else this.hold=!1;if(this.gy+=(p-this.gy)*(1-Math.exp(-e*10)),r.root.position.set(this.gx,0,this.gz),r.root.rotation.y=this.gy,r.update(e),r.root.updateMatrixWorld(!0),b){let[_,R,E]=b,I=_-this.fx,L=R-this.fz,P=Math.hypot(I,L),F=Math.min(P*5,5.2);P>.03&&(this.fx+=I/P*F*e,this.fz+=L/P*F*e);let k=Te(F/4);this.frun+=F*e*2.8,this.walk(c,this.frun,k,!0),k>.35?this.fy=J(this.fy,Math.atan2(I,L),1-Math.exp(-e*12)):this.fy=J(this.fy,E,1-Math.exp(-e*8))}this.fr.position.set(this.fx,0,this.fz),this.fr.rotation.y=this.fy,o.update(e),this.fr.updateMatrixWorld(!0),this.pom.position.x=o.hz.v*.02,f!=="close"&&(this.ox=this.mx),l.root.position.set(this.ox,this.oy,this.oz),l.root.rotation.y=this.ory??0,f!=="close"&&(this.ory=-.42+Te((this.hx-this.ox)*.02,-.2,.1)),l.update(e,t),l.root.updateMatrixWorld(!0);let S=f==="open"&&y<.5||(f==="close"||f==="turn"||f==="feed")&&y<.5&&f!=="close";this.blade.visible=f==="open"||f==="turn"||f==="fight"&&this.down===0&&!this.wind&&!1||f==="feed"&&!1,this.blade.visible&&(y>.02&&f!=="open"||y>.02?(r.hand[1].getWorldPosition(St),yd.setFromEuler(tc.set(0,0,.85-Math.sin(t*3)*.03)),this.blade.quaternion.slerp(yd,1-Math.exp(-e*18)),Gs.set(.62,.45,.12),this.blade.position.lerpVectors(this.blade.position,St.clone().addScaledVector(Gs.set(.62,.42,.1),.9),1-Math.exp(-e*26))):(r.torso.updateWorldMatrix(!0,!1),St.set(.1,.42,-.62).applyMatrix4(r.torso.matrixWorld),this.blade.position.copy(St),this.blade.quaternion.setFromEuler(tc.set(0,this.gy,.78))),this.blade.scale.setScalar(.92)),this.held.forEach((_,R)=>{_.visible=u&&!this.down&&this.next%4===R&&!this.shotOut&&this.cool<.12,_.visible&&(r.hand[1].getWorldPosition(St),_.position.set(St.x+.06,St.y+.16,St.z+.12),_.scale.setScalar(.62),_.rotation.set(.3,this.gy,.25))});for(let _ of this.shot){if(_.a<0)continue;_.a+=e;let R=_.a/_.T;_.back?(_.v.y-=18*e,_.m.position.addScaledVector(_.v,e),_.m.rotation.x+=e*6,_.m.position.y<.2&&(_.m.position.y=.2,_.v.y*=-.35,_.v.x*=.6,_.v.z*=.5),_.a>2.2?(_.a=-1,_.m.visible=!1):_.a>1.8&&_.m.scale.setScalar(.95*(2.2-_.a)/.4)):(l.maw(St),_.sure||(St.x=_.x+1.2),Gs.lerpVectors(_.from,St,Te(R)),Gs.y+=Math.sin(Te(R)*Math.PI)*1.7,_.m.position.copy(Gs),_.m.rotation.set(_.a*9,_.a*5,_.a*7),_.m.scale.setScalar(J(.7,.95,Te(R))),R>=1&&(u&&_.sure&&(this.openT||l.op.x>.45)?this.eat(_):(_.back=!0,_.v=zt(-2.4+Math.random(),4.2,4.2),_.sure&&(this.bad=.5,l.sq.v=-1.4,this.crumbs(St.x,St.y,St.z,5,1.6)))));let E=_.m.children[0];if(E&&_.k!==void 0&&_.shown!==_.k){_.m.remove(E);let I=this.parts[Md[_.k]].clone();I.traverse(L=>{L.isMesh&&(L.castShadow=!0)}),_.m.add(I),_.shown=_.k}}for(let _ of this.ball){if(_.a<0)continue;_.a+=e;let R=Te(_.a/1.15);_.m.position.lerpVectors(_.from,Gs.set(_.x,.3,ys),R),_.m.position.y+=Math.sin(R*Math.PI)*2.6,_.m.scale.setScalar(J(.6,1.15,R)*(1+Math.sin(t*30)*.05)),_.r.scale.setScalar(J(1.7,1,R)),_.r.material.opacity=.75*R,R>=1&&(_.a=-1,_.m.visible=_.r.visible=!1,this.api.dust(_.x,.2,ys,7,4),this.api.quake(.5),Math.abs(this.gx-_.x)<1&&!this.down&&(this.down=1.25,r.sq.v=-6,this.wind=0,this.shotOut=!1,this.vx=(this.gx<_.x?-1:1)*4))}this.star.forEach((_,R)=>{if(_.visible=this.down>.1,_.visible){let E=t*5+R*2.1;_.position.set(this.gx+Math.cos(E)*.95,2.75+Math.sin(E*2)*.06,this.gz+Math.sin(E)*.5),_.rotation.set(0,E,.2)}}),this.tear.forEach((_,R)=>{if(_.a+=e,_.m.visible=_.a<1.5,!_.m.visible)return;let E=l.eye[_.e].e,I=l.root.scale.x;E.getWorldPosition(St);let L=ct(_.a/.5),P=Math.max(0,_.a-.75);_.m.position.set(St.x+Math.sin(this.ory)*.3*I,St.y-.26*I-5*P*P*I*.6,St.z+.3*I),_.m.scale.set(I*L*.9,I*L*(1+P),I*L*.9),_.m.position.y<.1&&(_.a=9,this.api.quake(0))}),this.bits.forEach((_,R)=>{_.a+=e;let E=0;_.a<_.l&&(_.vy-=12*e,_.x+=_.vx*e,_.y=Math.max(.03,_.y+_.vy*e),_.z+=_.vz*e,E=_.r*(1-(_.a/_.l)**3)),Uh.makeScale(E,E,E).setPosition(_.x||0,_.y||0,_.z||0),this.bm.setMatrixAt(R,Uh)}),this.bm.instanceMatrix.needsUpdate=!0,this.leaves(e),i&&(g.z=1,g.x=g.y=0);let v=1-Math.exp(-e*5);for(let _ of["z","x","y"])this.cam[_]+=(g[_]-this.cam[_])*v}hide(){return[-J(2.75,5.6,this.wide),-1.3,.75]}spit(){let e=this.ball.find(t=>t.a<0);e&&(this.o.maw(St),this.o.sq.v=2.6,Object.assign(e,{a:0,from:St.clone(),x:this.gx+this.vx*.12}),e.m.visible=e.r.visible=!0,e.r.position.set(e.x,.03,ys))}walk(e,t,n,i){let r=Math.cos(t),a=Math.sin(t),o=.44*n,c=l=>Math.max(0,l)*.34*n;!i&&n<.08||(e.feet[0].set(-.215,c(a),-r*o),e.feet[1].set(.215,c(-a),r*o),e.toe=[a>0?a*.5*n:0,a<0?-a*.5*n:0],this.down||(e.hip=Math.abs(a)*.08*n-.03*n))}ending(e,t,n,i,r,a,o,c){let l=wt(t,1.3,3),h=wt(t,3.7,4.25),f=wt(t,6,6.6),d=this.wide,u=J(-.62,-.8,d);a.size=J(1.05,.86,wt(t,.2,.8)),a.soft=1;let g=u+J(2.25,1.92,h);this.ox=J(this.mx,g,l),this.oz=J(this.mz,ys-.05,l),a.step=l>0&&l<1?a.step+e*11:Math.round(a.step/Math.PI)*Math.PI,this.ory=J(-.42,J(-.75,-.42,h),l),a.lid=t<1.2?"shut":t<3.8?"shy":t<6.4?"shut":"calm",a.droop=.75*(1-h),a.nod=.2*wt(t,1.2,1.8)*(1-h),a.blush=wt(t,3.2,4.4),a.look=t<3.4?[-.2,-.9]:[-.55,.1],a.lean=.13*h+Math.sin(n*2.2)*.02*h,a.arms=.22*h,a.chew=t<1?1:0,this.cy=J(.5,.16,h),i.face=t<1.2?"yay":t<3.1?"soft":t<6.4?"happy":"yay",i.look=t<3?[.16,0]:[.08,.03],i.turn=.2;let m=wt(t,3.05,3.5);c(i,J(-.66,J(-1.25,.25,h),m),J(.55,J(1.25,1.02,h),m),J(.25,J(.35,.95,h),m),J(.66,1.32,m),J(.55,1.22,m),J(.25,J(.35,.3,h),m)),i.lean=-.13*h-Math.sin(n*2.2)*.02*h,i.tilt=-.1*h,t>3.75&&!this.done&&(this.done=!0,this.o.sq.v=-3.2,this.g.sq.v=-2,this.api.look("gold"),this.api.lights?.()),t>4.1&&t<6.6?this.say("asked"):t>7.4?this.say("end"):t<4&&this.say("");let p=u-J(1.78,2.05,d);this.fg=t<4.6?this.hide():[p,ys-.1,.42],r.face=t<4.4?"soft":t<6.2?"happy":"yay";let b=wt(t,5.6,6.1);if(t>4.4){c(r,-.3,J(.85,1.02,b),.95,.62,J(.85,1.12,b),.92),this.gift.visible=!0;let M=this.f;M.hand[0].getWorldPosition(St),M.hand[1].getWorldPosition(Gs),this.gift.position.lerpVectors(St,Gs,.5),this.gift.position.y+=.05,this.gift.position.z+=.08,this.gift.scale.setScalar(.8),this.gift.rotation.set(.3,this.fy,.22)}if(f){let M=Math.abs(Math.sin(n*5.5));i.hip=.07*M*(1-wt(t,8.2,9)),r.squash=1+.03*Math.sin(n*9)}let x=wt(t,1.2,2.6)*(1-wt(t,6.4,8.6));o.z=J(1,J(.92,.66,d),x),o.x=(u+J(.55,.75,d))*x,t>4.2&&(this.lm.visible=!0)}leaves(e){if(!this.lm.visible)return;let t=this.t,n=Math.min(70,Math.round(this.half*7));this.lm.count=n;for(let i=0;i<n;i++){let r=this.leaf[i];r.y<-5&&(Object.assign(r,{y:this.top+Math.random()*9-2,x:(Math.random()*2-1)*(this.half+1),z:-2.6+Math.random()*5.6,v:1.4+Math.random()*.9,p:Math.random()*6.3,w:1+Math.random()*1.3,s:.5+Math.random()*.4,lie:0}),Math.abs(r.z-ys)<1&&Math.abs(r.x)<3.4&&(r.z=-2+Math.random()*1.6)),r.y>.05?(r.y-=r.v*e,r.x+=Math.cos(t*r.w+r.p)*.9*e,tc.set(-.5+Math.sin(t*r.w*1.3+r.p)*.9,t*r.w*.7+r.p,Math.sin(t*r.w+r.p)*.8)):(r.lie+=e,tc.set(-Math.PI/2+.12,0,r.p),r.lie>9&&(r.y=-9));let a=r.s*(1-ct(r.lie-8));Uh.compose(St.set(r.x,r.y,r.z),yd.setFromEuler(tc),IM.setScalar(Math.max(.001,a))),this.lm.setMatrixAt(i,Uh)}this.lm.instanceMatrix.needsUpdate=!0}};var nc=s=>new we(s),LM=new ni,DM=new ln,wd=new ze,NM=zt(),FM=zt(),kh={day:{top:"#6fbdea",mid:"#c4e6f4",low:"#fff0da",sun:"#fff1da",si:2,env:.62,lamp:0,grey:0},dusk:{top:"#262c54",mid:"#5c5f95",low:"#e79a7d",sun:"#93a7ea",si:1.05,env:.6,lamp:1,grey:1},night:{top:"#12163a",mid:"#333a72",low:"#8b6c9f",sun:"#93a4ff",si:1.05,env:.5,lamp:0,grey:1},gold:{top:"#7fb6dc",mid:"#ffd9a6",low:"#fff1d6",sun:"#ffdca8",si:2,env:.74,lamp:.35,grey:0}};for(let s in kh)for(let e of["top","mid","low","sun"])kh[s][e]=nc(kh[s][e]);var Ii=class{constructor(e){this.m=e,this.g=new Map}add(e,t,n=0,i=0,r=0,a=0,o=0,c=0,l=1,h=l,f=l){let d=t.index?t.toNonIndexed():t.clone();for(let u of Object.keys(d.attributes))u!=="position"&&u!=="normal"&&d.deleteAttribute(u);return d.applyMatrix4(wd.compose(FM.set(n,i,r),DM.setFromEuler(LM.set(a,o,c)),NM.set(l,h,f))),this.g.has(e)||this.g.set(e,[]),this.g.get(e).push(d),this}box(e,t,n,i,r,a,o,c=.06,l=0,h=0,f=0){return this.add(e,new $i(t,n,i,3,Math.min(c,t/2.01,n/2.01,i/2.01)),r,a,o,l,h,f)}rod(e,t,n,i,r,a,o=0,c=0,l=t){return this.add(e,new yn(l,t,n,20),i,r,a,o,0,c)}ball(e,t,n,i,r,a=1){return this.add(e,new Zt(t,t>4?90:26,t>4?60:18),n,i,r,0,0,0,1,a,1)}tube(e,t,n){return this.add(e,new xi(new ri(t.map(i=>zt(...i))),30,n,10))}build(e=!0){let t=new et;for(let[n,i]of this.g){let r=new Ne(_h(i),this.m[n]);r.castShadow=e&&!/glow|pane|flat/.test(n),r.receiveShadow=!/glow|flat/.test(n),t.add(r)}return t}},Bh=class{constructor(e,t,n){let i=this.root=new et;i.visible=!1,e.add(i),this.pops=[],this.now={top:nc("#fff"),mid:nc("#fff"),low:nc("#fff"),sun:nc("#fff"),si:1,env:1,lamp:0,grey:0},this.set("day",!0),this.focus=0,this.gap=4.6,this.hot=-1,this.born=0,this.puffT=0,this.flap=0,this.hub=1,this.jolt=0;let r=(m,p=.7,b={})=>new Qt({color:m,roughness:p,...b}),a=m=>new Qt({color:m,emissive:m,emissiveIntensity:.25,roughness:.6}),o=this.mats={wall:r("#fff4e2",.8),white:r("#ffffff",.6),orange:r("#f47a2b",.5),wood:r("#9a5a30",.65),dark:r("#2b2c33",.5),stone:r("#d9cbb8",.9),roof:r("#d9602a",.7),blush:r("#f6c9a8",.8),slate:r("#7d8aa5",.8),sand:r("#ecd3ae",.85),leaf:r("#f8b92e",.75),leaf2:r("#f39a25",.75),hill:r("#fb8a3c",.45),hill2:r("#fdab5c",.5),hill3:r("#fbc78d",.6),glow:a("#ffd187"),pane:a("#ffe2ae"),flat:r("#ffffff",.95),cloud:r("#ffffff",1,{emissive:"#ffffff",emissiveIntensity:.32}),storm:r("#8b95ad",1,{emissive:"#8b95ad",emissiveIntensity:.22}),wet:new Nt({color:"#9fb0cf",roughness:.08,clearcoat:1,transparent:!0,opacity:0,depthWrite:!1}),glass:new Nt({color:"#dff1f7",roughness:.05,transparent:!0,opacity:.32,depthWrite:!1})};for(let[m,p,b,x,M,y]of[["wall","brick",3.4,.03,.16,.1],["blush","clay",9,.03,.1,.2],["sand","brick",3,.034,.2,.1],["slate","brick",3.2,.034,.18,.1],["wood","wood",4,.025,.3,.2],["orange","clay",14,.01,.08,.2],["white","clay",14,.01,.05,.2],["stone","clay",7,.05,.16,.2],["hill","clay",1.4,.3,.22,.1],["hill2","clay",1,.35,.2,.1],["hill3","clay",.8,.4,.16,.1],["cloud","clay",2.4,.1,.02,0],["dark","clay",20,.008,.1,.2]])wn(o[m],p,b,x,M,y);this.sky=new Ne(new Zt(300,32,24),new $t({side:Sn,depthWrite:!1,depthTest:!1,uniforms:{a:{value:this.now.top},b:{value:this.now.mid},c:{value:this.now.low},s:{value:1}},vertexShader:"varying vec4 p;void main(){p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p;}",fragmentShader:`uniform vec3 a,b,c;uniform float s;varying vec4 p;void main(){float y=p.y/p.w*.5+.5;vec3 k=mix(c,b,smoothstep(.30,.62,y));k=mix(k,a,smoothstep(.55,1.12,y));gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`})),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,i.add(this.sky),this.far=new et,i.add(this.far);let c=new Ne(new qn(120,64),this.gm=wn(r("#f6e3c6",.95),"clay",3.2,.05,.14,.1));c.rotation.x=-Math.PI/2,c.position.y=-.02,c.receiveShadow=!0,i.add(c);let l=new Ne(new qn(1,72),wn(r("#f3d7b0",.9),"tile",8.2,.0016,.12,.15));l.rotation.x=-Math.PI/2,l.scale.set(7.4,4.6,1),l.position.set(0,.002,.4),l.receiveShadow=!0,this.plaza=l,i.add(l);for(let[m,p,b,x,M,y]of[["hill3",-30,-4,-58,20,.85],["hill3",8,-5,-62,25,.72],["hill3",42,-4,-58,19,.8],["hill2",-15,-3,-42,13,.85],["hill2",20,-3.5,-44,15,.8],["hill2",46,-3,-42,12,.8],["hill2",-44,-3,-42,13,.8],["hill",-27,-2.4,-31,8,.9],["hill",5,-3.4,-33,9,.74],["hill",32,-2.4,-31,8.5,.86]]){let w=new Ii(o).ball(m,M,0,0,0,y).build(!1);w.position.set(p,b,x),this.far.add(w),this.pop(w,.16+Math.abs(p)*.008,b)}let h=new Qt({color:"#ffffff",roughness:.62,side:Xt}),f={leaf:["#ffc02e","#f8a91c","#ffd45a","#eb9a1a"],leaf2:["#f58a1f","#ee7414","#ffa63d","#e0660f"]};o.leaf.color.set("#b9780f"),o.leaf2.color.set("#a84d0c");let d=(m,p,b,x)=>{let M=[[0,2.12,0,.95],[-.62,1.72,.15,.68],[.62,1.8,.1,.66],[.15,2.8,.05,.55]],y=new Ii(o).tube("wood",[[0,0,0],[.04,.7,0],[-.03,1.4,.02],[0,2.1,0]],.12).tube("wood",[[0,1,0],[-.25,1.35,.08],[-.6,1.7,.15]],.06).tube("wood",[[0,1.1,0],[.28,1.45,.06],[.6,1.8,.1]],.06).ball("wood",.2,0,.02,0,.5);for(let[S,v,_,R]of M)y.ball(x,R*.86,S,v,_,.92);let w=y.build();return w.add(Ah(M,620,h,f[x])),w.position.set(m,0,p),w.scale.setScalar(b),w.rotation.y=m,w};for(let[m,p,b,x]of[[-13,-13,1.35,0],[-9.4,-15,1.2,1],[-1.2,-15,1.3,0],[1.6,-12.5,1,1],[9.2,-15,1.3,0],[13.5,-13,1.2,1],[-18,-11,1.4,1],[18.5,-12,1.4,0],[24,-14,1.3,1],[-24,-14,1.3,0]]){let M=d(m,p,b,x?"leaf2":"leaf");this.far.add(M),this.pop(M,.1+Math.abs(m)*.02)}this.sets=[this.bakery(o,t,n),this.street(o,d)];for(let m of this.sets)i.add(m);this.clouds=[];let u=(m,p)=>{let b=new Ii(o).ball(m,1,0,0,0,.78).ball(m,.72,-1.02,-.14,.1,.78).ball(m,.8,.98,-.1,0,.78).ball(m,.5,1.72,-.24,.1,.8).ball(m,.46,-1.72,-.28,0,.8).ball(m,.62,.35,.42,-.1,.9).build(!1);return b.scale.setScalar(p),b};for(let[m,p,b,x]of[[-9,10.5,-30,1.7],[12,12.2,-34,2.1],[1,14.5,-40,1.5],[-22,13,-36,2],[26,10,-32,1.8],[-5.2,13,-7,1.2],[5.6,16,-9,1.6],[-6.4,19.5,-8,1.8],[2.2,22,-12,1.4],[6.8,24.5,-6,1.2],[-3.4,27,-9,1.7],[4.4,30.5,-10,1.8],[-7.2,32,-8,1.3],[.5,35.5,-12,2],[-2.6,17.4,4.2,.62],[3,25.6,4.4,.7]]){let M=u("cloud",x);M.position.set(m,p,b),i.add(M),this.clouds.push({m:M,x:m,z:b,d:.12+Math.random()*.2})}this.air=new gi(new yn(.018,.018,1,5),new Ct({color:"#ffffff",transparent:!0,opacity:.75}),18),this.air.frustumCulled=!1,this.air.visible=!1,i.add(this.air),this.ad=Array.from({length:18},(m,p)=>({x:(p%2?1:-1)*(.24+Math.random()*.8),y:Math.random(),z:Math.random()*5-3,v:.9+Math.random()*.8,l:1+Math.random()*1.8})),this.birds=[0,1,2,3,4].map(m=>{let p=new Ii(o).ball("white",.15,0,0,0,.82).ball("white",.1,.13,.11,0).add("orange",new Pn(.035,.1,8),.25,.11,0,0,0,-Math.PI/2).build(),b=[-1,1].map(x=>{let M=new Ne(new Zt(.13,12,8),o.white);return M.scale.set(.8,.16,1.2),M.geometry.translate(0,0,x*.09),p.add(M),M});return this.sets[0].add(p),{b:p,wg:b,x:[-2.3,-1.75,1.3,1.8,2.35][m],y:4.02,z:.75,s:m%2?1:-1,up:9,d:Math.random()*.25}});let g=new Qt({color:"#fff6ea",roughness:1,transparent:!0,opacity:.78,depthWrite:!1});g.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a *= smoothstep(.05, .95, abs(dot(normal, normalize(vViewPosition))));
#include <opaque_fragment>`)},this.puff=Array.from({length:16},()=>{let m=new Ne(new Zt(1,20,14),g);return m.visible=!1,i.add(m),{o:m,a:9}})}pop(e,t,n=0){this.pops.push({o:e,wait:t,y:e.position.y,sx:e.scale.x,k:1,v:0,low:n})}bakery(e,t,n){let i=new et,r=new Ii(e);r.box("wall",5.6,3.7,2.7,0,1.85,0,.16).box("stone",5.75,.34,2.85,0,.17,0,.08).box("blush",5.9,.26,3,0,3.78,0,.1),r.box("wood",3.1,1.92,.16,-.95,1.5,1.34,.08).box("pane",2.86,1.68,.1,-.95,1.5,1.4,.05);for(let c of[.98,1.62])r.box("wood",2.84,.06,.4,-.95,c,1.58,.03);r.box("orange",1.22,2.24,.16,1.72,1.28,1.34,.1).add("pane",new yn(.34,.34,.1,32),1.72,1.72,1.42,Math.PI/2).ball("white",.07,2.14,1.18,1.48).box("stone",1.6,.16,.6,1.72,.08,1.75,.06);for(let c=0;c<10;c++){let l=-2.565+c*.57,h=c%2?"white":"orange";r.box(h,.575,.07,1.05,l,2.94,1.72,.03,.42).add(h,new yn(.2875,.2875,.07,22),l,2.7,2.23,Math.PI/2-.05)}r.box("blush",.66,1.3,.66,1.75,4.4,-.3,.08).box("stone",.82,.2,.82,1.75,5.05,-.3,.07),r.box("wood",1,.5,.7,-3.35,.28,1.75,.06).box("wood",.06,1,.06,3.28,.5,1.95,.02).box("dark",.78,.62,.07,3.28,1,1.98,.04).tube("white",[[3.05,.92,2.03],[3.2,1.12,2.03],[3.36,1.12,2.03],[3.5,.92,2.03]],.02);let a=r.build();i.add(a),this.aw=a;let o=(c,l,h,f,d,u=0,g=0,m=0)=>{let p=t[c].clone();return p.position.set(l,h,f),p.scale.setScalar(d),p.rotation.set(u,g,m),i.add(p),p};this.loaves=[["batard",-1.9,1.02,1.62,.34],["croissant",-.98,1.02,1.62,.36],["bun",-.05,1.02,1.62,.4],["toast",-1.85,1.66,1.62,.38],["bun",-.98,1.66,1.62,.38],["croissant",-.06,1.66,1.62,.34]].map(c=>{let l=o(...c);return l.userData.y=c[2],l});for(let c=0;c<3;c++)this.pop(o("baguette",-3.58+c*.24,.92,1.75,.42,0,0,1.3+c*.14),.2+c*.05);this.sign=o("croissant",-.6,4.12,.4,1.45,.18,0,0),i.traverse(c=>{c.isMesh&&!c.material.name&&(c.receiveShadow=c.receiveShadow)}),this.pop(a,.02);for(let c of[...this.loaves])this.pop(c,.3+Math.random()*.15);return this.pop(this.sign,.36),i}street(e,t){let n=new et,i=new Ii(e),r=(g,m,p,b)=>{i.box("white",.5,.64,.1,g,m,p,.03).box(b?"pane":"dark",.38,.52,.07,g,m,p+.035,.02).box("white",.38,.035,.05,g,m+.02,p+.07,.01).box("white",.035,.52,.05,g,m,p+.07,.01).box("stone",.6,.07,.2,g,m-.36,p+.05,.02)};[["slate",-4.5,2.6,4.6,-3.6],["blush",-1.7,2.5,3.5,-3.3],["sand",1.1,2.6,5.2,-3.8],["slate",3.9,2.5,3.9,-3.4]].forEach(([g,m,p,b,x],M)=>{let y=x+.8;i.box(g,p,b,1.6,m,b/2,x,.05).box("stone",p+.1,.26,1.72,m,.13,x,.04).box("white",p+.2,.13,1.8,m,b+.02,x,.04).box("white",p+.08,.1,1.68,m,b-.22,x,.03);for(let w of[-1,1])i.box("stone",.16,b-.3,.06,m+w*(p/2-.1),b/2,y+.01,.02);for(let w=0;w<3;w++)for(let S=0;S<Math.floor(b/1.05)-1;S++)r(m+(w-1)*.7,1.62+S*.98,y,(w*5+S*3+M)%4);if(i.box("wood",.56,.98,.1,m+(M%2?.62:-.62),.6,y,.04).ball("white",.035,m+(M%2?.44:-.44),.58,y+.07).box("orange",.82,.06,.4,m+(M%2?.62:-.62),1.17,y+.16,.02,.25),M===0&&i.rod("stone",.34,.62,m+.5,b+.58,x).add("dark",new Pn(.42,.28,28),m+.5,b+1.03,x).rod("dark",.025,.5,m+.28,b+.2,x).rod("dark",.025,.5,m+.72,b+.2,x),M===1&&i.box("blush",.34,.7,.34,m-.6,b+.4,x,.04).box("stone",.44,.1,.44,m-.6,b+.76,x,.03),M===2){i.rod("dark",.02,1.1,m-.5,b+.6,x);for(let w of[.55,.78,1])i.rod("dark",.014,.44,m-.5,b+w,x,0,Math.PI/2);i.box("stone",.7,.42,.5,m+.55,b+.28,x,.05)}M===3&&i.box("stone",.46,.34,.3,m+.72,2.12,y+.14,.04).add("dark",new hr(.11,.015,8,24),m+.72,2.12,y+.3)});let a=i.build();n.add(a),this.pop(a,.06);let o=new Ii(e),c=-1.35;o.box("dark",.1,2.7,.1,-3,1.35,-.7,.03).box("dark",.1,2.7,.1,-.55,1.35,-.7,.03).box("orange",2.95,.16,1.35,-1.78,2.74,-.45,.07).box("glass",2.36,1.7,.05,-1.78,1.55,-.74,.02).box("wood",1.9,.12,.5,-1.78,.62,-.42,.05).box("dark",.1,.6,.4,-2.5,.3,-.42,.02).box("dark",.1,.6,.4,-1.06,.3,-.42,.02),o.rod("dark",.045,2.5,.22,1.25,-.3).add("orange",new yn(.34,.34,.08,32),.22,2.55,-.26,Math.PI/2).add("white",new yn(.24,.24,.09,32),.22,2.55,-.255,Math.PI/2);let l=o.build();l.position.x=c,n.add(l),this.pop(l,.16);let h=new Ii(e).rod("dark",.16,.24,2.35,.12,-.2,0,0,.12).tube("dark",[[2.35,.1,-.2],[2.35,2.6,-.2],[2.32,3.75,-.2],[2,4.12,-.2],[1.62,4,-.2]],.06).add("dark",new Pn(.34,.3,24,1,!0),1.6,3.9,-.2).build(),f=new Ne(new Zt(.19,20,14),new Ct({color:"#ffe6b0"}));f.position.set(1.6,3.76,-.2),h.add(f),h.position.x=-6.55,n.add(h),this.lampO=h,this.bulb=f,this.pop(h,.24),this.lamp=new gs("#ffc67a",0,14,1.4),this.lamp.position.set(-4.95,3.5,.5),n.add(this.lamp);{let g=document.createElement("canvas");g.width=g.height=128;let m=g.getContext("2d"),p=m.createRadialGradient(64,64,2,64,64,64);p.addColorStop(0,"rgba(255,214,140,.95)"),p.addColorStop(.35,"rgba(255,196,110,.32)"),p.addColorStop(1,"rgba(255,180,90,0)"),m.fillStyle=p,m.fillRect(0,0,128,128);let b=new hs(g);b.colorSpace=Wt,this.halo=new lo(new la({map:b,transparent:!0,depthWrite:!1,opacity:0})),this.halo.scale.setScalar(4.2),this.halo.position.copy(f.position),this.halo.position.x-=6.55,n.add(this.halo)}for(let[g,m,p,b]of[[6.3,-1.6,1.12,0],[-6.6,-1.7,1.05,1]]){let x=t(g,m,p,b?"leaf2":"leaf");n.add(x),this.pop(x,.3+b*.1)}let d=new Ii(e);for(let g=0;g<7;g++)d.box("flat",.62,.02,2.1,-3.1+g*1.04,.012,2,.008);let u=d.build(!1);n.add(u),this.cross=u,this.pop(u,.12);for(let[g,m,p,b]of[[-2.6,3.2,.9,.34],[1.7,.75,1.1,.3],[3.6,2.9,.8,.3],[-4.4,1.2,.7,.26]]){let x=new Ne(new qn(1,40),e.wet);x.rotation.x=-Math.PI/2,x.scale.set(p,b,1),x.position.set(g,.016,m),n.add(x)}return n}set(e,t){this.look=kh[e],t&&this.lerp(1)}lerp(e){let t=this.now,n=this.look;for(let i of["top","mid","low","sun"])t[i].lerp(n[i],e);for(let i of["si","env","lamp","grey"])t[i]+=(n[i]-t[i])*e}rush(e,t,n,i,r){this.air.visible=r>.02,this.air.visible&&(this.ad.forEach((a,o)=>{a.y=(a.y+a.v*e*1.5)%1;let c=Math.sin(a.y*Math.PI)*r;wd.makeScale(c,a.l*c+.001,c).setPosition(a.x*n,t+(a.y-.5)*i*1.3,a.z),this.air.setMatrixAt(o,wd)}),this.air.instanceMatrix.needsUpdate=!0)}fold(){for(let e of this.pops)e.k=0,e.v=0;this.born=-1;for(let e of this.birds)e.up=9}grow(){this.born=0;for(let e of this.birds)e.up=-e.d-.35}full(){for(let e of this.pops)e.k=1,e.v=0;this.born=9}dust(e,t,n,i,r){for(let a of this.puff){if(!i)break;if(a.a<1.1)continue;i--;let o=i*1.7+Math.random();Object.assign(a,{a:0,x:e,y:t,z:n,vx:Math.cos(o)*r,vy:.5+Math.random()*.7,vz:Math.sin(o)*r*.5,r:.2+Math.random()*.2,up:0})}}smoke(e){let t=this.sets[0],n=this.puff.find(i=>i.a>1.1);n&&Object.assign(n,{a:0,x:t.position.x+1.75*t.scale.x,y:5.25*t.scale.x,z:t.position.z-.3,vx:.3,vy:e?2.6:1.1,vz:0,r:e?.42:.26,up:1}),e&&(this.jolt=1)}tick(e,t,n,i){if(!this.root.visible)return;this.lerp(1-Math.exp(-e*1.7));let r=this.now,a=this.mats;if(this.sky.position.y=0,this.born>=0&&this.born<3){this.born+=e;for(let m of this.pops)this.born>m.wait&&(m.v+=((1-m.k)*210-m.v*13)*e,m.k+=m.v*e)}for(let m of this.pops){let p=Math.max(.001,m.k);m.o.scale.set(m.sx*J(p,1,.35)*(p<.02?.001:1),m.sx*p,m.sx*J(p,1,.35)*(p<.02?.001:1)),m.o.visible=m.k>.01}let o=Te((n-3.6)/3.4),c=J(n*.57,4.75,o),l=J(17,c,this.hub),h=J(1,J(.46,.86,o),this.hub),f=J(-4.2,J(-6.2,-4.6,o),this.hub);this.gap=l,this.sc=h,this.sets.forEach((m,p)=>{m.position.set((p?1:-1)*l-this.focus*l,0,f),m.scale.setScalar(h)}),this.far.position.x=-this.focus*3.2,this.plaza.position.x=-this.focus*l*.55,this.plaza.material.opacity=1,this.cross.visible=this.cross.visible&&this.hub<.6;let d=m=>this.hot===m&&!i?1:0;this.aw.rotation.z=Math.sin(t*13)*.012*d(0),this.loaves.forEach((m,p)=>{m.position.y=m.userData.y+Math.abs(Math.sin(t*6.5+p*.8))*.16*d(0)}),this.sign.rotation.z=Math.sin(t*(d(0)?7:1.4))*(d(0)?.1:.03),this.jolt*=Math.exp(-e*7),this.aw.position.y=-this.jolt*.08,this.puffT-=e,this.puffT<0&&this.born>.8&&this.hub>.5&&(this.puffT=d(0)?.45:1.5,this.smoke(!1));let u=(d(1)||this.flick>0)&&Math.sin(t*23)+Math.sin(t*37)>.2?1:d(1)*.4,g=this.flick>0?u:Math.max(r.lamp,u*.8);this.flick=Math.max(0,(this.flick||0)-e),this.lamp.intensity=g*13,this.halo.material.opacity=g*.9*Te(this.pops.length?1:0),this.bulb.material.color.setRGB(1,.86+g*.1,.62+g*.1),a.glow.emissiveIntensity=.2+r.lamp*.9,a.pane.emissiveIntensity=.16+r.lamp*.95,a.wet.opacity=r.grey*.62,a.cloud.emissiveIntensity=.32*(1-r.grey*.75),a.cloud.color.setScalar(1-r.grey*.35),this.gm.color.setRGB(J(.8,.46,r.grey),J(.57,.44,r.grey),J(.34,.56,r.grey));for(let m of this.clouds)m.m.position.x=m.x+Math.sin(t*m.d+m.x)*.8-(m.m.position.y<15.5&&m.z<-25?this.focus*1.6:0);for(let m of this.birds){m.up+=e;let p=m.up;if(p<0)m.b.position.set(m.x,m.y-4*(1-Math.min(1,this.pops[0].k)),m.z),m.b.visible=this.pops[10]&&this.born>.25,m.b.rotation.set(0,m.s>0?0:Math.PI,0),m.wg.forEach(b=>{b.rotation.x=0});else if(p<3.2){m.b.visible=!0,m.b.position.set(m.x+m.s*p*p*.9+m.s*p,m.y+p*2.6,m.z+p*.8);let b=Math.sin(p*26)*.9;m.wg[0].rotation.x=b,m.wg[1].rotation.x=-b}else m.b.visible=!1}for(let m of this.puff){m.a+=e;let p=m.a/1.1;m.o.visible=p<1,!(p>=1)&&(m.x+=m.vx*e,m.y+=m.vy*e,m.z+=m.vz*e,m.up||(m.vx*=Math.exp(-e*3),m.vz*=Math.exp(-e*3)),m.o.position.set(m.x,m.y,m.z),m.o.scale.setScalar(m.r*(.5+1.1*ct(p*1.6))*(1-ct((p-.5)/.5))+.001))}}};function Dg(){let s={cover:{value:0},hole:{value:0},at:{value:new te},asp:{value:1},t:{value:0}},e=new Ne(new Mn(2,2),new $t({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:"varying vec4 k;void main(){k=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=k;}",fragmentShader:`uniform float cover,hole,asp,t;uniform vec2 at;varying vec4 k;
    float edge(vec2 p,float r,float g){float a=atan(p.y,p.x);float w=.050*sin(a*3.+t*3.1+g)+.034*sin(a*5.-t*4.3)+.020*sin(a*9.+t*6.);return length(p)-r*(1.+w*1.6);}
    void main(){vec2 v=k.xy/k.w;vec2 p=(v-at)*vec2(asp,1.);float R=sqrt(asp*asp+1.)*2.3;float d=edge(p,cover*R,0.),h=edge(p,hole*R,2.);float px=.006;float a=(1.-smoothstep(-px,px,d));if(hole>0.)a*=smoothstep(-px,px,h);if(a<.003)discard;
      vec2 q=v*vec2(asp,1.);float y=v.y*.5+.5;vec3 c=mix(vec3(1.,.30,.055),vec3(1.,.55,.17),smoothstep(0.,1.,y));
      float s=sin(q.x*2.1+sin(q.y*2.6-t*1.1)*1.2+t*.7)*sin(q.y*1.7+sin(q.x*1.9+t*.9)*1.1);c+=vec3(.0,.10,.05)*s;c+=vec3(.05,.22,.12)*(1.-smoothstep(0.,1.1,length(q-vec2(-.35*asp,.55))));
      for(int i=0;i<16;i++){float f=float(i);float r=.018+.040*fract(f*.37);vec2 b=vec2((fract(f*.618)*2.-1.)*asp+sin(t*1.6+f)*.05,fract(f*.271+t*(.22+.25*fract(f*.53)))*2.6-1.3);float l=length(q-b)/r;c+=vec3(.10,.30,.20)*((1.-smoothstep(.86,1.,l))*.35+(1.-smoothstep(0.,.16,abs(l-.88)))*.6)+vec3(.5)*(1.-smoothstep(0.,.26,length((q-b)/r-vec2(-.35,.38))));}
      float e=min(-d,hole>0.?h:9.);c=mix(c,vec3(1.,.66,.28),(1.-smoothstep(0.,.16,e))*.75);c+=vec3(.55,.5,.42)*(1.-smoothstep(.012,.030,abs(e-.045)));gl_FragColor=vec4(c,a*mix(.90,1.,smoothstep(.0,.09,e)));
      #include <colorspace_fragment>
    }`}));return e.renderOrder=6,e.frustumCulled=!1,e.visible=!1,e}var UM=new URL(".",import.meta.url).href,Kh=matchMedia("(prefers-reduced-motion: reduce)"),ts=document.querySelector(".jt-stage"),OM=()=>document.documentElement.dataset.language==="zh",Qi=s=>s[OM()?1:0],zn={poke:["Poke the jelly","\u6233\u4E00\u4E0B\u679C\u51BB"],move:["Move to catch the bread","\u5DE6\u53F3\u79FB\u52A8\uFF0C\u7528\u5934\u63A5\u9762\u5305"],again:["Again","\u518D\u6765\u4E00\u6B21"],back:["Send him back into the jelly","\u8BA9\u4ED6\u56DE\u5230\u679C\u51BB\u91CC"],bread:["Bread","\u9876\u9762\u5305"],tale:["Monster","\u602A\u517D"],pick:["Pick one","\u9009\u4E00\u4E2A"],telling:["A short story. Left and right arrow keys move him, Space throws bread.","\u4E00\u4E2A\u5C0F\u6545\u4E8B\u3002\u5DE6\u53F3\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u7A7A\u683C\u6254\u9762\u5305\u3002"],one:["It was a quiet evening.","\u90A3\u5929\u665A\u4E0A\uFF0C\u8857\u4E0A\u5F88\u5B89\u9759\u3002"],two:["Someone had to do something.","\u603B\u5F97\u6709\u4EBA\u7AD9\u51FA\u6765\u3002"],how:["Click to throw when it opens its mouth. Move out of the way.","\u5B83\u4E00\u5F20\u5634\u5C31\u70B9\u4E00\u4E0B\uFF0C\u6254\u9762\u5305\u3002\u5DE6\u53F3\u8EB2\u5F00\u3002"],howT:["Tap to throw when it opens its mouth. Slide to dodge.","\u5B83\u4E00\u5F20\u5634\u5C31\u70B9\u4E00\u4E0B\uFF0C\u6254\u9762\u5305\u3002\u6ED1\u52A8\u8EB2\u5F00\u3002"],turn:["Wait. It is not angry. It is hungry.","\u7B49\u7B49\u3002\u5B83\u4E0D\u662F\u751F\u6C14\uFF0C\u662F\u997F\u4E86\u3002"],feed:["Feed it.","\u5582\u5B83\u3002"],asked:["Nobody had ever asked.","\u4ECE\u6765\u6CA1\u6709\u4EBA\u95EE\u8FC7\u5B83\u3002"],end:["The end","\u5B8C"],play:["Catching bread. Left and right arrow keys move him.","\u6B63\u5728\u63A5\u9762\u5305\uFF0C\u7528\u5DE6\u53F3\u65B9\u5411\u952E\u79FB\u52A8\u4ED6\u3002"]},Cd=["batard","croissant","bun","toast","baguette"],kM={batard:.56,croissant:.52,bun:.58,toast:.3,baguette:.42},BM={batard:1,croissant:.85,bun:.56,toast:.7,baguette:1.4},Yn=zt(0,0,-1.7),Jn=1.5,zh=36,yt=document.createElement("div");yt.className="jt-room";var ic,Qe,an,Hn=!1,ci=!1,Cr=0,Ba=1,Yh=1.35,ac={},oc={},gn=null,Hs,Ua,Na=0,qs=0,Pd=null,Ht,Vt,rn,mn,Li,Oa,Nn,Vs,Tr,hi=1,ui=1,Gn=4,$n=7.4,cc=!1,Pr=0,Id=0,Ot=0,Ar=0,Gh=[],Ee="in",Ae=0,Di=0,Jh=0,_n=!1,Zn=0,dt=0,Pt=0,Rt=0,Gt=0,vn=0,es=0,li=[],Ms=[],Qh=[],qh=0,oi=0,Fa=0,rc=0,pn=null,Er=0,Ni=0,Ws=0,wr=0,Td=0,Vh=0,zM=0,Ie={},ws=1.04,lt,Vn,ka,Ir,Ad=0,Xh="",Ud=!1,Bg=[],lc=-1,Lr="game",Mr=1,Hh=0,GM=new dn(0,90,14);async function VM(){Ht=new bh({antialias:!0,powerPreference:"high-performance"}),Ht.setClearColor("#ffffff"),Ht.shadowMap.enabled=!0,Ht.shadowMap.type=ur,Ht.transmissionResolutionScale=.7,Vt=new Is,rn=new Jt(26,1,.5,400),Hs=rn.clone(),Ua=rn.clone();let s=new Ea(Ht);Vt.environment=s.fromScene(Ng(.55),.02).texture,Vt.environmentIntensity=1,mn=new Us("#fff6ea",2.1),mn.position.set(-5,13,6),mn.castShadow=!0,mn.shadow.mapSize.set(2048,2048),mn.shadow.radius=7,mn.shadow.bias=-6e-4,mn.shadow.normalBias=.03,Object.assign(mn.shadow.camera,{left:-10,right:10,top:11,bottom:-5,near:1,far:36}),Vt.add(mn);let e=new Us("#ffd9b4",1.6);e.position.set(6,5,-7),Vt.add(e),ic=new Ne(new Mn(80,40),new Co({opacity:.17,color:"#2a1408"})),ic.rotation.x=-Math.PI/2,ic.receiveShadow=!0,Vt.add(ic);let t=await new yh().setMeshoptDecoder(Ag).loadAsync(UM+"parts.glb");Vs={};let n=(c,l,h={})=>new Nt({color:c,roughness:l,...h}),i={ink:n("#0c0c0e",.4,{clearcoat:.35,clearcoatRoughness:.3}),acc:n("#070708",.18,{clearcoat:1,clearcoatRoughness:.08}),pipe:n("#ffffff",.45),eye:n("#ffffff",.35,{emissive:"#ffffff",emissiveIntensity:.25})},r=n("#ffffff",.52,{vertexColors:!0,clearcoat:.22,clearcoatRoughness:.45});for(let c of[...t.scene.children])Vs[c.name]=c,c.traverse(l=>{l.isMesh&&(l.material=Cd.includes(c.name)?r:i[l.material.name]||i.ink)});wn(r,"crust",9,.02,.16,.2),i.suit=wn(n("#0e0e11",.58,{sheen:.5,sheenRoughness:.45,sheenColor:"#4a4f63"}),"weave",26,.01,.1,.2),wn(i.ink,"clay",30,.0022,.05,.06),Ir=new Th(Ht),Nn=new Da(Vs,i);for(let c of[...Nn.arm,...Nn.leg])c.mesh.material=i.suit;Nn.torso.children[0].traverse(c=>{c.isMesh&&c.material===i.ink&&(c.material=i.suit)}),Vt.add(Nn.root),Li=new wh,Oa=new Ne(Li.geometry,new Nt({color:"#ffffff",transmission:1,thickness:1.25,ior:1.16,roughness:.03,attenuationColor:"#ff8a2a",attenuationDistance:1.5,clearcoat:1,clearcoatRoughness:.04,specularIntensity:1,envMap:s.fromScene(Ng(1.05),.02).texture,side:jn})),Oa.position.copy(Yn),Vt.add(Oa),Oa.material.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <transmission_fragment>",tt.transmission_fragment.replace("material.thickness = thickness;","material.thickness = thickness * mix(.62, 1.0, smoothstep(.0, .95, abs(dot(normal, normalize(vViewPosition))))) * mix(1.75, .62, smoothstep(.0, 3.7, vHigh));"))};{let c=document.createElement("canvas");c.width=c.height=256;let l=c.getContext("2d"),h=l.createRadialGradient(128,128,20,128,128,128);h.addColorStop(0,"rgba(255,138,48,.62)"),h.addColorStop(.55,"rgba(255,150,70,.30)"),h.addColorStop(1,"rgba(255,170,100,0)"),l.fillStyle=h,l.fillRect(0,0,256,256);let f=new hs(c);f.colorSpace=Wt,Tr=new Ne(new Mn(7.2,6),new Ct({map:f,transparent:!0,depthWrite:!1})),Tr.rotation.x=-Math.PI/2,Tr.position.set(.35,.004,Yn.z+.35),Vt.add(Tr)}let a=new Nt({color:"#ffa24d",roughness:.08,clearcoat:1,transparent:!0,opacity:.88}),o=new Zt(1,20,14);for(let c=0;c<46;c++){let l=new Ne(o,a);l.visible=!1,l.castShadow=!0,Vt.add(l),Qh.push({m:l,on:!1})}{let c=l=>{Xh=l,Ie.cap.classList.toggle("is-on",!!l),Ie.cap.classList.toggle("is-end",l==="end"),l&&(Ie.cap.textContent=Qi(zn[l==="how"&&Ud?"howT":l]),Ie.live.textContent=Ie.cap.textContent)};lt=new Oh(Vt,Nn,Vs,i,{say:c,look:l=>Qe.set(l),quake:l=>{qs=Math.max(qs,l)},flick:l=>{Qe.flick=l},count:l=>{Ie.n.textContent=l,Ie.n.classList.remove("is-pop"),Ie.n.offsetWidth,Ie.n.classList.add("is-pop")},dust:(...l)=>Qe.dust(...l)})}for(let[c,l,h]of[["baguette",.85,1],["croissant",.2,1.25]]){let f=new vt().add(Vs[c].clone()),d=new et;f.children[0].rotation.set(.2,0,l),d.add(f),d.visible=!1,Vt.add(d),Bg.push({m:d,s:h,k:0})}Qe=new Bh(Vt,Vs,Cd),an=Dg(),Vt.add(an),Vn=new Ih(Vt,Vs),Vn.light(mn,Vt),Tr.material.opacity=.5,qM(),yt.prepend(Ht.domElement),Ht.domElement.className="jt-gl",Ht.domElement.setAttribute("aria-hidden","true"),hc(),Hg();for(let c=0;c<20;c++)kd(1/60);Dr(),ts.classList.add("is-ready"),HM(),new ResizeObserver(()=>{hc(),Pr||Dr()}).observe(yt),new IntersectionObserver(c=>{cc=Hn||c.at(-1).isIntersecting,kg()},{rootMargin:"40px"}).observe(ts),document.addEventListener("visibilitychange",kg),Ht.domElement.addEventListener("webglcontextlost",()=>{cc=!1,ts.classList.remove("is-ready")})}function Ng(s){let e=new Is;e.background=new we(s,s*.97,s*.94);let t=(n,i,r,a,o,c,l="#ffffff")=>{let h=new Ne(new Mn(a,o),new Ct({color:new we(l).multiplyScalar(c),side:Xt}));h.position.set(n,i,r),h.lookAt(0,0,0),e.add(h)};return t(-3.2,7,4.2,4.2,2.6,9),t(7,4,1.5,1.3,5,5,"#fff1e0"),t(-8,1,-1,1.6,6,3.2),t(2,3,-8,9,3,3.4,"#ffe6cc"),t(0,-7,0,14,14,.5,"#ffd9b8"),e}async function HM(){let s=()=>new Promise(i=>(self.requestIdleCallback||(r=>setTimeout(r,60)))(i,{timeout:400})),e=[()=>Qe.root,()=>an,()=>lt.fr,()=>lt.o.root,()=>Vn.root];if(await s(),Ee!=="in")return;let t=e.map(i=>i().visible);for(let i of e)i().visible=!0;Ht.setRenderTarget(Ir.a);let n=Ht.compileAsync?Ht.compileAsync(Vt,rn):Promise.resolve();Ht.setRenderTarget(null),e.forEach((i,r)=>{i().visible=t[r]}),await n.catch(()=>{});for(let i of[0,1]){if(await s(),Ee!=="in")return;let r=[Qe.root,lt.fr,lt.o.root,an,Vn.root].map(o=>[o,o.visible]);Qe.root.visible=lt.fr.visible=lt.o.root.visible=!0,Vn.root.visible=!1,an.visible=!!i;let a=lt.all().filter(o=>!o.visible);if(i)for(let o of a)o.visible=!0;Ir.rehearse(Vt,rn);for(let o of a)o.visible=!1;for(let[o,c]of r)o.visible=c}await s(),Ee==="in"&&(Vn.ready||Vn.photo(Ht,Vt,Qe,mn),ci||(Qe.root.visible=!1),Pr||Dr())}function hc(){if(hi=yt.clientWidth,ui=yt.clientHeight,!hi||!ui)return;let s=Math.min(2,devicePixelRatio||1,Math.sqrt(22e5/(hi*ui)))*[1,.82,.7,.55][Ar];if(Ht.setPixelRatio(s),Ht.setSize(hi,ui,!1),Hn){let e=hi/ui,t=Math.max(8.6,7.8/e);oc={asp:e,viewH:t,pad:1.45+Math.max(0,t-9)*.24,reach:Math.min(6.2,t*e/2*.92-1.35)}}else{let e=hi/ui,t=Math.max(8.3,7.8/e);ac={asp:e,viewH:t,pad:1.35+Math.max(0,t-9)*.34,reach:Math.min(6.2,t*e/2*.9-1.35)}}zg(ci?oc:ac)}function zg(s){Ba=s.asp,$n=s.viewH,Yh=s.pad,Gn=s.reach}function Gg(){if(!Hn){Pd=[...document.body.children].filter(s=>!s.inert&&!/SCRIPT|STYLE/.test(s.tagName)),Hn=!0,yt.classList.add("is-full"),yt.setAttribute("role","dialog"),yt.setAttribute("aria-modal","true"),document.body.append(yt),document.documentElement.classList.add("jt-lock"),Vg(),Zh(!0);for(let s of Pd)s.inert=!0;hc(),Dr(),yt.offsetWidth,yt.classList.add("is-moving"),Zh(!1),Ie.hit.focus({preventScroll:!0})}}function Vg(){let s=ts.getBoundingClientRect(),e=yt.getBoundingClientRect(),t=yt.clientWidth/e.width;gn={x:(s.left-e.left)*t,y:(s.top-e.top)*t,w:s.width*t,h:s.height*t}}function WM(){if(Hn){Hn=!1,yt.classList.remove("is-full","is-moving"),yt.removeAttribute("role"),yt.removeAttribute("aria-modal"),Ht.domElement.style.clipPath="";for(let s of Pd)s.inert=!1;ts.append(yt),document.documentElement.classList.remove("jt-lock"),Cr=0,Hs.clearViewOffset(),hc(),Dr(),Ie.hit.focus({preventScroll:!0})}}function jh(s){ci=s,Qe.root.visible=s,Vn.root.visible=!s,ic.visible=!1,s?Vn.glow.intensity=0:Vg(),zg(s?oc:ac),yt.classList.toggle("is-world",s),s||Vn.light(mn,Vt);for(let e of Qh)e.on=!1,e.m.visible=!1}function qM(){ts.append(yt),yt.insertAdjacentHTML("beforeend",'<button class="jt-hit" type="button"></button><output class="jt-n" aria-live="off"></output><p class="jt-hint"></p><p class="jt-cap"></p><button class="jt-pick" type="button" hidden></button><button class="jt-pick" type="button" hidden></button><div class="jt-end"><button class="jt-again" type="button" hidden></button><button class="jt-other" type="button" hidden></button></div><button class="jt-back" type="button" hidden><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128 50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z"/></svg></button><p class="jt-live" role="status"></p>');for(let e of["hit","n","hint","cap","again","other","back","live"])Ie[e]=yt.querySelector(".jt-"+e);Ie.pick=[...yt.querySelectorAll(".jt-pick")],Ie.pick.forEach((e,t)=>{e.addEventListener("click",()=>Dd(t));for(let n of["pointerenter","focus"])e.addEventListener(n,()=>{lc=t});e.addEventListener("pointerleave",()=>{lc=-1})}),ka=new Lh(yt,Kh);let s=e=>{let t=yt.getBoundingClientRect();Ud=e.pointerType==="touch",Di=(e.clientX-t.left)/t.width*2-1,Jh=1-(e.clientY-t.top)/t.height*2,Zn=0};yt.addEventListener("pointermove",e=>{s(e),ka.move(e),_n=!0,Ni=0}),yt.addEventListener("pointerleave",e=>{ka.leave(),(e.pointerType==="mouse"||Ee==="in")&&(_n=!1)}),yt.addEventListener("pointerdown",e=>{s(e),ka.press(e),_n=!0,Ni=0}),Ie.hit.addEventListener("click",()=>{Ee==="in"?(Fi(!1),Gg(),Qn("charge")):Ee==="swim"||Ee==="sky"||Ee==="shake"?$h():Ee==="tale"&&lt.click()}),Ie.again.addEventListener("click",()=>Od(Lr)),Ie.other.addEventListener("click",()=>Dd(Lr==="game"?1:0)),Ie.back.addEventListener("click",Rr),yt.addEventListener("keydown",e=>{if(e.key==="Escape"&&Ee!=="in"&&(e.preventDefault(),Rr()),e.key==="Tab"&&Hn){let t=[...yt.querySelectorAll("button:not([hidden])")].filter(i=>i!==Ie.hit||XM(i)),n=t.indexOf(document.activeElement);e.preventDefault(),t[(n+(e.shiftKey?-1:1)+t.length)%t.length]?.focus()}Ee!=="game"&&Ee!=="tale"||(Ee==="tale"&&e.key===" "&&(e.preventDefault(),e.repeat||lt.click()),(e.key==="ArrowLeft"||e.key==="ArrowRight")&&(Zn=e.key==="ArrowLeft"?-1:1,e.preventDefault(),Ni=0))}),yt.addEventListener("keyup",e=>{e.key.startsWith("Arrow")&&Zn&&(Zn=1e-4)}),new MutationObserver(Ld).observe(document.documentElement,{attributes:!0,attributeFilter:["data-language","lang"]}),Ld()}var XM=()=>Ee==="game"||Ee==="tale";function Ld(){Ee==="in"?Ie.hit.dataset.cursorLabel=Qi(zn.poke):delete Ie.hit.dataset.cursorLabel,Ie.hit.setAttribute("aria-label",Qi(Ee==="in"?zn.poke:Lr==="tale"?zn.telling:zn.play)),Ie.again.textContent=Qi(zn.again),Ie.other.textContent=Qi(Lr==="game"?zn.tale:zn.bread),Ie.pick[0].textContent=Qi(zn.bread),Ie.pick[1].textContent=Qi(zn.tale),Ie.back.setAttribute("aria-label",Qi(zn.back)),Ie.hint.textContent=Qi(Ee==="in"?zn.poke:Ee==="hub"?zn.pick:zn.move),Xh&&lt?.on&&(Ie.cap.textContent=Qi(zn[Xh==="how"&&Ud?"howT":Xh]))}function Fi(s){Ie.hint.classList.toggle("is-on",s)}function Qn(s){Ee=s,Ae=0,ts.dataset.mode=yt.dataset.mode=s,Ld()}function Hg(){Qn("in"),dt=Pt=0,Rt=.62,Gt=Yn.z,vn=0,es=0,Nn.spin.rotation.set(0,0,0),eu(),Fi(!0)}function Rr(){!Hn||Ee==="leave"||Ee==="drop"||Ee==="charge"||Ee==="burst"||(lt.on&&(dt=lt.gx,Gt=Jn,lt.stop()),tu(0),pn&&(Vt.remove(pn.m),pn=null),eu(),Fi(!1),Ss=[dt,Rt,Gt],wr=0,Qn("leave"))}var Ss=[0,0,0];function eu(){Ie.back.hidden=Ie.again.hidden=Ie.other.hidden=!0;for(let s of Ie.pick)s.hidden=!0;Ie.n.classList.remove("is-on"),lc=-1}var Zh=s=>{Ht.domElement.style.clipPath=s?`inset(${gn.y}px ${hi-gn.x-gn.w}px ${ui-gn.y-gn.h}px ${gn.x}px round 32px)`:Hn?"inset(0px 0px 0px 0px round 0px)":""};function $h(){ci||jh(!0),Zh(!1),Rt=0,dt=0,Gt=Jn,Pt=0,vn=0,Cr=1,an.visible=!1,an.material.uniforms.cover.value=an.material.uniforms.hole.value=0,Nn.spin.rotation.set(0,0,0),Qe.born<0&&Qe.full(),Er=0,Qn("hub"),Ni=0,Qe.hub=1,Qe.focus=0,Ie.back.hidden=!1;for(let s of Ie.pick)s.hidden=!1;Fi(!0),Ie.hit.matches(":focus-visible")&&Ie.pick[0].focus({preventScroll:!0})}function Dd(s){lt.on&&(dt=lt.gx,Gt=Jn,lt.stop()),tu(0),eu(),Ie.back.hidden=!1,Fi(!1),Lr=s?"tale":"game",Na=s?1:-1,Ss=[dt,Qe.focus,Qe.hub],Qe.set(s?"dusk":"day"),Ie.hit.focus({preventScroll:!0}),Qn("walk")}function Od(s){lt.on&&(dt=lt.gx,lt.stop()),tu(0),eu(),Lr=s,Zn=0,Qe.set(s==="tale"?"dusk":"day"),s==="game"?KM():jM(),Ie.hit.focus({preventScroll:!0})}function jM(){Ni=0,Qn("tale"),lt.start(dt,$n*Ba/2,Gn,Bd()+$n/2+1.2),Ie.back.hidden=!1,Ie.n.textContent="0",Fi(!1)}function KM(){rc=0,oi=Fa=0,qh=.35,Ws=0,Ni=0,Ie.again.hidden=!0,Ie.back.hidden=!1,Ie.n.textContent="0",Ie.n.classList.add("is-on"),Qn("game"),Fi(!0)}function Wh(s,e,t,n,i=6,r=3){for(let a of Qh){if(!s)break;if(a.on)continue;s--;let o=Math.random()*6.283,c=.3+Math.random()*.7;Object.assign(a,{on:!0,r:.06+Math.random()**2*.17,x:e+Math.cos(o)*.7*c,y:t,z:n+Math.sin(o)*.5*c,vx:Math.cos(o)*r*c,vy:i*(.5+Math.random()*.7),vz:Math.sin(o)*r*.7*c+.8,age:0,flat:0}),a.m.visible=!0}}function tu(s){for(let e of li){let t=e.m,n=t.position;Ms.push({m:t,k:e.k,vx:s*(3+Math.random()*2.5)+Pt*.5,vy:1+Math.random()*3,vz:1+Math.random()*1.5,sx:Math.random()*6-3,sz:-s*(3+Math.random()*5),age:0,y0:n.y})}li=[]}function YM(){Qe.smoke(!0);let s=Cd[(Ws*3+Math.floor(Math.random()*2))%5],e=new vt().add(Vs[s].clone());e.traverse(i=>{i.isMesh&&(i.castShadow=!0)});let t=Ws?1:.4,n=Te(dt+(Math.random()*2-1)*J(2.4,5.5,Te(Ws/12))*t,-Gn,Gn);Ws++,e.rotation.y=Math.random()*.8-.4,Vt.add(e),pn={m:e,k:s,x:n,y:Math.min(Bd()+$n*ws/2+.7,sc()+13.5),vy:0,w:Math.random()*2-1},e.position.set(n,pn.y,Jn)}var sc=()=>li.reduce((s,e)=>s+e.h,0),Fg=new ze,Sr=zt(),ST=new ln;function kd(s){ka?.tick(s),Ae+=s,Ot+=s,Ni+=s;let e=Nn,t=e.pose,n=Kh.matches,i=[],r=$n*ws*Ba/2,a=Te(Di*r*.92,-Gn,Gn);Li.press=0,t.squash=1,t.lean=t.fwd=t.twist=t.tilt=t.nod=0,t.toe=[0,0];let o=(u,g,m,p,b,x)=>{t.hands[0].set(u,g,m),t.hands[1].set(p,b,x)},c=(u,g,m,p,b,x)=>{t.feet[0].set(u,g,m),t.feet[1].set(p,b,x)},l=(u,g,m=1)=>{t.look[0]=Te(u,-1,1)*.2*m,t.look[1]=Te(g,-1,1)*.14*m,t.turn=Te(u,-1,1)*.42*m,t.nod+=-Te(g,-1,1)*.16*m};if(Ee==="in"){let u=Math.sin(Ot*1.5),g=_n?1:0,m=Di*r,p=Jh*$n*ws/2+Bd();Rt=.62+(n?0:u*.09),dt=0,Gt=Yn.z,t.hip=0,c(-.24,-.02+u*.05,.06,.26,.02-u*.05,0),t.toe=[.25+u*.1,.3-u*.1];let b=Ot%5.2,x=!_n&&b<1.3?Math.max(0,Math.sin(b*14.5)):0,M=_n&&Math.abs(m)<3.4&&p<5.2;if(o(-.86-u*.05,.62+u*.08,.3,.86+u*.05,.62-u*.08,.3),t.face="calm",l(_n?m/3:Math.sin(Ot*.5)*.5,_n?(p-2.4)/3:0),M){let y=m>0?1:0;t.hands[y].set(Te(m,-1.7,1.7)+(y?.25:-.25),Te(p-Rt,.5,2.2),1.15),t.face="happy",t.tilt=-m*.03}else(x||!_n&&b<1.3)&&(t.hands[1].set(.82,1.35,1+x*.55),t.face="wow");for(let y of[0,1]){let w=e.sh[y].p;i.push({x:w.x,y:w.y+Rt,z:w.z+.42,r:.44})}M&&!n&&(Sr.set(m,p,2.9),i.push({x:m*.96,y:p,z:2.35,r:.62}))}if(Ee==="charge"){let u=ct(Ae/.42);Rt=J(.62,.1,u),t.hip=-.2*u,t.squash=1-.2*u,t.fwd=.16*u,o(-.95,.28,-.35,.95,.28,-.35),c(-.36,0,.05,.36,0,.05),t.face="focus",l(0,.9*u),Li.press=.24*u,Ae>(n?.12:.52)&&(wr=0,Ss=[0,Rt,Gt],zM=15.6,Li.sv=-3.2,Qn("burst"),Fi(!1),n&&(jh(!0),Qe.set("day",!0),Qe.full(),$h()))}let h=an.material.uniforms,f=(u,g,m)=>{h.at.value.copy(Sr.set(u,g,m).project(rn))},d=(u=1)=>{let g=Ot*3.1;o(-1.15-Math.sin(g)*.12*u,1.15+Math.cos(g*.8)*.22*u,.35,1.15+Math.cos(g)*.12*u,1.35+Math.sin(g*.9)*.22*u,.25),c(-.34,-.05+Math.sin(g)*.13*u,.1,.36,0-Math.sin(g)*.13*u,-.12),t.toe=[.5,.3]};if(Ee==="burst"){Rt=.1+13.5*(1-Math.exp(-1.75*Ae)),dt=0,Gt=J(Yn.z,Jn,ct((Ae-.2)/.24)),t.hip=.06;let u=Ae<.3,g=ct((Ae-.24)/.12)*(1-ct((Ae-.74)/.18));t.squash=u?1.26:1.03,t.face=u?"yay":"wow",o(J(-.92,-.42,g),J(2.35,.62,g),.5*g,J(.92,.42,g),J(2.35,.62,g),.5*g),c(-.16,-.22+.55*g,.42*g,.16,-.3+.55*g,.42*g),t.toe=[.7-g,.7-g],t.fwd=.45*g,Ae>.8&&d(),Nn.spin.rotation.x=Math.PI*2*ct((Ae-.2)/.74),Cr=ct((Ae-.06)/.62),wr||(i.push({x:0,y:Rt+1.75,z:0,r:1.12}),Rt+2.8>5.6&&(wr=1,Wh(30,0,4.4,Yn.z,9,4.6),Li.kick(0,3.9,0,1.5,0,9,0))),Ae>.3&&(an.visible=!0,h.hole.value=0,h.cover.value=ct((Ae-.3)/.72)**1.35,f(0,3.6,Yn.z)),Ae>1.08&&(jh(!0),Qe.fold(),Qe.set("day",!0),Qe.focus=0,Qe.hub=1,Rt=zh,Cr=1,Nn.spin.rotation.x=0,Ss=[0,0,0],Qn("swim"))}if(Ee==="swim"){let u=Ae/1.05;Rt=zh+Math.sin(u*Math.PI)*.35,dt=0,Gt=Jn,h.cover.value=1,h.hole.value=0,t.squash=1+Math.sin(Ot*5)*.02,d(1.3),t.tilt=Math.sin(Ot*2.4)*.16,t.lean=Math.sin(Ot*1.7)*.14,t.face=Ae<.55?"wow":"happy",l(Math.sin(Ae*5.2),.35-Ae*.5),Nn.spin.rotation.z=Math.sin(Ae*2.6)*.22,Ae>1.05&&Qn("sky")}if(Ee==="sky"){let g=Te(Ae/2.35);Nn.spin.rotation.z*=Math.exp(-s*5),h.hole.value=ct(Ae/.85)**1.5,f(dt,Rt+1.5,Gt),Ae>.9&&(an.visible=!1),Rt=zh*(1-(.3*g+.7*g*g)),Pt+=(((_n?Te(Di)*0+Te(Di,-1,1)*Math.min(2.4,Gn):Math.sin(Ae*2)*.5)*(1-ct((g-.7)/.25))-dt)*26-Pt*9)*s,dt+=Pt*s;let m=ct((Ae-.25)/.45)*(1-ct((g-.8)/.16)),p=Ot*17;Nn.spin.rotation.x=.62*m,t.lean=-Pt*.05,vn=Pt*.06,o(-1.5,1.62+Math.sin(p)*.05,.05-m*.25,1.5,1.62+Math.cos(p)*.05,.05-m*.25),c(-.46,.1*m+Math.sin(p)*.04,-.42*m,.46,.1*m+Math.cos(p)*.04,-.42*m),t.toe=[.8*m,.8*m],t.nod=-.45*m,t.squash=1+.07*m,t.face=Ae<.5?"wow":"yay",m<.5&&g>.8&&(o(-1.45,1.75,.1,1.45,1.75,.1),t.squash=1.1),g>=1&&(Rt=0,Pt=0,vn=0,Nn.spin.rotation.set(0,0,0),an.visible=!1,e.sq.x=.62,e.sq.v=-2.4,qs=1,Qe.grow(),Qe.dust(dt,.15,Gt+.3,9,5.2),Wh(12,dt,.2,Gt,3,4.2),Qn("shake"))}if(Ee==="shake"){let u=1-ct((Ae-.34)/.24),g=Ae>.72&&Ae<1.42&&!n?1:0,m=Math.sin(Ae*46)*g*Math.sin((Ae-.72)/.7*Math.PI),p=ct((Ae-1.55)/.2);Rt=0,t.hip=-.24*u,t.fwd=.4*u,t.face=u>.5||g?"focus":"happy",o(J(-.72,-1.42,u),J(.5,1.2,u),-.1,J(.72,.48,u),J(.5,.14,u),J(.16,.75,u)),c(-.215-.3*u,0,-.12*u,.215+.22*u,0,.22*u),t.twist=m*.55,t.turn=-m*.7,t.tilt=m*.22,g&&(t.hands[0].x-=.5*Math.abs(m),t.hands[1].x+=.5*Math.abs(m),t.hands[0].y+=.3,t.hands[1].y+=.3,Math.random()<s*22&&Wh(1,dt,1.9,Gt,3,4.4)),p&&Ae<2.5&&(t.hands[1].set(1.42+Math.sin(Ae*15)*.2,1.95,.2),t.tilt=.1,t.face="yay"),dt+=(0-dt)*(1-Math.exp(-s*2.2)),Ae>2.1&&$h()}if(Qe.hot=Ee==="hub"?lc<0&&_n&&Math.abs(Di)>.16?Di>0?1:0:lc:-1,Ee==="hub"){let u=Qe.hot,g=-dt*9-Pt*6;Pt+=g*s,dt+=Pt*s,Rt=0,Gt=Jn;let m=Te(Math.abs(Pt)/3);es+=Math.abs(Pt)*s*2.7;let p=Math.sin(es),b=Math.cos(es);if(c(-.215,Math.max(0,p)*.3*m,-b*.4*m,.215,Math.max(0,-p)*.3*m,b*.4*m),t.hip=Math.abs(p)*.08*m+(m<.1?Math.sin(Ot*3)*.015:0),vn=J(vn,u<0?0:u?.45:-.45,1-Math.exp(-s*7)),o(-.72,.55,.2,.72,.55,.2),t.face=u<0?"calm":"yay",u>=0){let x=u?1:-1;l(x,.1),t.hands[u].set(x*1.34,1.3+Math.sin(Ot*7)*.07,-.1),t.tilt=-x*.08,t.hip+=Math.abs(Math.sin(Ot*6))*.05}else l(Math.sin(Ot*1.1)*.9,.25),Ae<.9&&!n&&(t.face="wow",t.nod=-.15);Ni>90&&Rr(),Ae>6&&Fi(!1),Ie.pick.forEach((x,M)=>{Sr.copy(Qe.sets[M].position),Sr.y=1.6,Sr.project(rn),x.style.left=Sr.x*50+50+"%",x.style.top=50-Sr.y*50+"%"})}if(Ee==="walk"){let u=n?.02:Ss[1]*Na<0?1.75:1.35,g=ct(Ae/u),m=Math.sin(Te(Ae/u)*Math.PI);Qe.focus=J(Ss[1],Na,g),Qe.hub=J(Ss[2],0,g),dt=J(Ss[0],0,g)+Na*m*Math.min(1.3,Gn*.4),Rt=0,Gt=Jn;let p=Te(m*1.5);es+=s*17*p;let b=Math.sin(es),x=Math.cos(es);c(-.215,Math.max(0,b)*.42*p,-x*.5*p,.215,Math.max(0,-b)*.42*p,x*.5*p),t.toe=[b>0?b*.6*p:0,b<0?-b*.6*p:0],t.hip=Math.abs(b)*.11*p,t.fwd=.24*p,vn=J(vn,Na*1.15*p,1-Math.exp(-s*12)),o(-.66,.62,.16+x*.46*p,.66,.62,.16-x*.46*p),t.face="happy",l(0,.1),Math.random()<s*9*p&&Qe.dust(dt-Na*.4,.08,Gt,1,.8),Ae>=u&&(vn=0,Pt=0,Od(Lr))}if(Ee==="leave"&&(t.face="yay",Ae<.16?(t.hip=-.2,t.squash=.84,o(-.9,.3,-.3,.9,.3,-.3)):(Rt=7*(Ae-.16)*(1.5-(Ae-.16)),Gt=Jn,o(-.9,2.3,.1,.9,2.3,.1),c(-.2,-.1,-.1,.2,-.1,-.1),t.squash=1.08),vn*=Math.exp(-s*9),an.visible=!0,h.hole.value=0,h.cover.value=ct((Ae-.08)/.62)**1.3,f(dt,Rt+1.2,Gt),(Ae>.74||n)&&(jh(!1),Mr=1,Hh=0,Cr=0,Er=0,ws=1.04,Ss=[0,7.2,0],dt=0,Pt=0,Rt=8,Gt=Yn.z,wr=Td=0,Qn("drop"))),Ee==="drop"){let u=Te((Ae-.3)/.62);if(dt=0,Gt=Yn.z,vn=0,Rt=J(8,1,u*u),t.squash=1.08,t.face="yay",o(-.9,2.3,.1,.9,2.3,.1),c(-.2,-.1,-.1,.2,-.1,-.1),n||(Nn.spin.rotation.x=-Math.PI*2*ct(u)),an.visible=Ae<.85,h.cover.value=1,h.hole.value=ct(Ae/.8)**1.4,f(0,2,Yn.z),u>.66&&!wr&&(wr=1,Li.kick(0,3.9,0,1.6,0,-11,0),Li.sv+=2.6,Wh(16,0,4,Yn.z,5,4)),Ae>.8&&!Td&&(Td=1,Zh(!0)),u>=1&&Ae>1.36||n){an.visible=!1;let g=Hn;Hg(),g&&WM(),Rt=1}}if(Bg.forEach((u,g)=>{let m=Ee==="swim"||Ee==="burst"&&Ae>.62;if(u.k+=((m?1:0)-u.k)*(1-Math.exp(-s*(m?7:5))),u.m.visible=u.k>.03,!u.m.visible)return;let p=g?1:-1,b=Ee==="swim"?Ae:Ee==="sky"?Ae+1.05:Ae-1.08;u.m.position.set(p*Math.min(3.6,Gn+.5),(ci?zh:9)+1.3+p*.9-p*b*1.1,Jn-.2),u.m.scale.setScalar(u.s*u.k*1.05),u.m.rotation.set(Ot*.7*p,Ot*.9,Ot*.6*p)}),Ee==="tale"?(Pt=0,lt.tick(s,Ot,Zn?Math.abs(Zn)<.01?null:lt.gx+Zn*2.4:_n?Te(Di*r,-Gn,Gn):null,n),dt=lt.gx,Gt=Jn,lt.act==="fight"&&!lt.fed&&Ie.n.classList.add("is-on"),lt.act==="close"&&Ie.n.classList.remove("is-on"),Ni>90&&Rr(),lt.act==="close"&&lt.t>8.6&&Ie.again.hidden&&(Ie.again.hidden=Ie.other.hidden=!1,Ie.again.focus({preventScroll:!0}))):ci?lt.tease(s,Ot,Qe.sets[1],Qe.hot===1,Ee==="hub"&&Qe.pops[0].k>.5?Qe.hub:0):!lt.on&&Ee!=="in"&&(lt.o.root.visible=!1),Ee==="game"||Ee==="over"){let u=Ee==="game",g=u?Zn?dt+Zn*2.2:_n?a:0:dt,m=Te((g-dt)*46-Pt*9.5,-46,46)*(Math.abs(Zn)<.01&&Zn?0:1);Pt=Te(Pt+m*s,-10,10),Zn&&Math.abs(Zn)<.01&&(Pt*=Math.exp(-s*12)),u||(Pt*=Math.exp(-s*9)),dt=Te(dt+Pt*s,-Gn,Gn),Gt=Jn,Rt=0;let p=Te(Math.abs(Pt)/6),b=Math.sign(Pt)||1;es+=Math.abs(Pt)*s*2.7+s*.001;let x=Math.cos(es),M=Math.sin(es);vn=J(vn,Te(Pt/7,-1,1)*.95,1-Math.exp(-s*11));let y=.46*p,w=E=>Math.max(0,E)*.34*p;c(-.215,w(M),-x*y,.215,w(-M),x*y),t.toe=[M>0?M*.55*p:-.1*p,M<0?-M*.55*p:-.1*p],t.hip=Math.abs(M)*.09*p-.05*p+(p<.1?Math.sin(Ot*3)*.012:0),t.fwd=.2*p;let S=GM.to(Te(m/46,-1,1),s);t.lean=-S*.1;let v=li.length,_=Te(v/2);if(o(J(-.66,-1.34,_),J(.55+.2*p,1.12,_)+oi*1.1*_,J(.16+x*.42*p,.1,_),J(.66,1.34,_),J(.55+.2*p,1.12,_)-oi*1.1*_,J(.16-x*.42*p,.1,_)),t.face=v>5||Math.abs(oi)>.16?"wow":v&&Vh>.01?"yay":v>2?"focus":"calm",pn?l((pn.x-dt)/3-vn*.8,(pn.y-3)/4):l(0,v?.8:.2,.7),v){let E=li.reduce((L,P)=>L+P.dx,0)/v,I=1/(1+v*.3);Fa+=((-m*.062-Pt*.005)*Math.min(3,.4+v*.3)+E*.55+Math.sin(Ot*1.7)*v*.035-oi*(30*I-v*.36)-Fa*(3.6*I+1.1))*s,oi+=Fa*s}else oi*=.9,Fa=0;if(t.tilt=-oi*.5,u&&Math.abs(oi)>.4){let E=oi>0?1:-1;tu(E),pn&&(Ms.push({m:pn.m,k:pn.k,vx:0,vy:pn.vy,vz:3.2,sx:1,sz:1,age:0}),pn=null),Qn("over"),Fi(!1),Ie.live.textContent=String(rc),e.sq.v=-4}if(Ee==="game"){if(!pn&&(qh-=s)<0&&YM(),Ae>4.5&&Fi(!1),Ni>60&&Rr(),pn){let E=J(7,12,Te(Ws/16)),I=pn;I.vy=Math.max(-J(5.4,8.6,Te(Ws/18)),I.vy-E*s),I.y+=I.vy*s,I.m.position.set(I.x,I.y,Jn),I.m.rotation.z=Math.sin(Ot*3+I.w*9)*.22;let L=2.76+sc(),P=I.x-JM();if(I.y<L&&I.y>L-.9&&Math.abs(P)<.78+BM[I.k]*.22){li.push({m:I.m,k:I.k,h:kM[I.k]*.92,dx:Te(P,-.55,.55)*.55,ry:I.m.rotation.y,sq:.55,sv:0}),Fa+=P*.25,rc++,Ie.n.textContent=rc,Ie.n.classList.remove("is-pop"),Ie.n.offsetWidth,Ie.n.classList.add("is-pop"),e.sq.v=-2.6;for(let F of li)F.sv-=3;Vh=.5,pn=null,qh=J(.55,.18,Te(Ws/14))}else I.y<.3&&(Ms.push({m:I.m,k:I.k,vx:(Math.random()-.5)*2,vy:-I.vy*.34,vz:.6,sx:2,sz:Math.random()*4-2,age:0}),pn=null,qh=.3)}Vh=Math.max(0,Vh-s)}else t.face=Ae<.9?"wow":"oops",l(Ms.length?Te((Ms[Ms.length-1].m.position.x-dt)/3,-1,1):0,-.8),o(-.5,1.62,.86,.5,1.62,.86),Ae>.9&&o(-.62,.5,.3,.62,.5,.3),Ae>1.5&&Ie.again.hidden&&(Ie.again.hidden=Ie.other.hidden=!1,Ie.again.focus({preventScroll:!0})),Ae>90&&Rr()}if((Ee==="in"||Ee==="charge"||Ee==="burst")&&(vn*=Math.exp(-s*6)),lt.on?vn=lt.gy:(e.root.position.set(dt,Rt,Gt),e.root.rotation.y=vn,e.update(s),e.root.updateMatrixWorld(!0)),Hh+=((1-Mr)*190-Hh*15)*s,Mr=Math.max(0,Mr+Hh*s),Oa.visible=Tr.visible=!ci&&Mr>.02,Oa.scale.setScalar(Math.max(.01,Mr)),li.length){e.crown(Fg);let u=zt().setFromMatrixPosition(Fg),g=-e.head.rotation.z*0,m=u.x,p=u.y-.02,b=g;li.forEach((x,M)=>{x.sv+=((1-x.sq)*300-x.sv*14)*s,x.sq+=x.sv*s,b=oi*(M+1)/li.length*1.6;let y=1/Math.sqrt(x.sq);x.m.scale.set(y,x.sq,y),x.m.position.set(m+x.dx,p,Gt),x.m.rotation.set(0,x.ry+vn*.5,-b),m+=Math.sin(b)*x.h,p+=Math.cos(b)*x.h*x.sq})}for(let u of Ms){u.age+=s;let g=u.m,m=g.position;if(u.vy-=20*s,m.x+=u.vx*s,m.y+=u.vy*s,m.z+=u.vz*s,g.rotation.z+=u.sz*s,g.rotation.x+=u.sx*s,Math.abs(m.x)>Gn+.5&&m.x*u.vx>0&&(u.vx*=-.35),((m.x-Yn.x)/2.5)**2+((m.y-1.9)/2.1)**2+((m.z-Yn.z)/2.15)**2<1){let x=m.x/2.5,M=(m.y-1.9)/2.1,y=Math.hypot(x,M)||1;Li.kick(m.x,m.y,1,.9,-x/y*6,-M/y*6,-4),u.vx+=x/y*4,u.vy=Math.abs(u.vy)*.5+2.5,u.vz=Math.abs(u.vz)+2.6}if(m.y<.08){m.y=.08,u.vy=Math.abs(u.vy)>1.2?-u.vy*.38:0,u.vx*=.72,u.vz*=.6,u.sz*=.55,u.sx*=.4;let x=Math.round(g.rotation.x/Math.PI)*Math.PI;g.rotation.x+=(x-g.rotation.x)*.3,g.rotation.z+=(Math.round(g.rotation.z/Math.PI)*Math.PI-g.rotation.z)*.25}let b=1-ct((u.age-2.6)/.4);g.scale.setScalar(Math.max(.001,b)),b<=0&&Vt.remove(g)}Ms=Ms.filter(u=>u.age<3);for(let u of Qh)if(u.on){if(u.age+=s,u.flat){let g=u.age-u.flat,m=u.r*J(1,1.9,ct(g/.12))*(1-ct((g-.7)/.7)),p=u.r*J(.8,.28,ct(g/.12))*(1-ct((g-.7)/.7));u.m.scale.set(m+1e-4,p+1e-4,m+1e-4),g>1.4&&(u.on=!1,u.m.visible=!1)}else{u.vy-=22*s,u.x+=u.vx*s,u.y+=u.vy*s,u.z+=u.vz*s;let g=Te(Math.abs(u.vy)*.035,0,.5);u.m.scale.set(u.r*(1-g*.4),u.r*(1+g),u.r*(1-g*.4)),u.y<u.r*.4&&u.vy<0&&(u.flat=u.age,u.y=0)}u.m.position.set(u.x,Math.max(.01,u.y),u.z)}if(ws+=((Ee==="in"||Ee==="charge"?1.04:Te((sc()+6.2)/($n-Yh+1.35),1,1.75))-ws)*(1-Math.exp(-s*(Ee==="over"?1.1:Ee==="in"||sc()?2.6:6))),ci||Li.step(s,i),Tr.scale.setScalar(Math.max(.01,Mr*(1+Li.squash*.5))),Er+=(Math.max(0,sc()+6.2-$n*1.75)-Er)*(1-Math.exp(-s*2.4)),(Ee==="burst"||Ee==="swim"||Ee==="sky")&&(Er=Math.max(0,Rt+1.45-($n/2-Yh)-(Ee==="sky"?1.1*ct(Ae/1.2):0))),qs=Math.max(0,qs-s*2.6),yt.classList.contains("is-night")!==(ci&&Qe.now.grey>.5)&&yt.classList.toggle("is-night"),ci){Qe.rush(s,Rt+1.4,$n*Ba/2,$n,Ee==="sky"?ct((Ae-.5)/.4)*(1-ct((Ae-1.95)/.3)):0),Qe.tick(s,Ot,$n*Ba/2,n);let u=Qe.now;mn.color.copy(u.sun),mn.intensity=u.si,Vt.environmentIntensity=u.env}ci||Vn.tick(s,Ot,Ee==="in"&&_n,Ee==="charge"?.3*ct(Ae/.5):Ee==="burst"?J(.3,1,ct(Ae/.55)):Ee==="drop"?1-ct((Ae-.5)/.8):0,Di,Jh,n),ka?.set(Ee,{hot:Qe.hot,tale:lt,over:_n}),an.material.depthTest=Ee!=="leave"&&Ee!=="drop",h.t.value=Ot,h.asp.value=hi/ui,an.position.set(0,Rt+1.4,Gt-1.35),an.scale.setScalar(60)}var JM=()=>li.reduce((s,e,t)=>s+Math.sin(oi*(t+1)/li.length*1.6)*e.h,dt),Bd=()=>$n*ws/2-Yh+Er,ZM={z:1,x:0,y:0};function Ug(s,e,t,n){let i=s===Ua&&lt?.on?lt.cam:ZM,r=ws*i.z,a=e.viewH*r/2/Math.tan(13*Math.PI/180),o=e.viewH*r/2-J(1.1,e.pad,Te((i.z-.5)*2))+Er+i.y;s.fov=26,s.aspect=e.asp,s.position.set(n+i.x,o+a*t,a*Math.sqrt(1-t*t)),s.lookAt(i.x,o,0),s===Hs&&Hn?s.setViewOffset(gn.w,gn.h,-gn.x,-gn.y,hi,ui):s.updateProjectionMatrix()}function Dr(){let s=_n&&!Kh.matches?Di:0;Ug(Hs,ac,.17,s*.25),Hn&&Ug(Ua,oc.viewH?oc:ac,.075,s*.55);let e=Hn?Cr:0;if(rn.position.copy(Hs.position),rn.quaternion.copy(Hs.quaternion),rn.projectionMatrix.copy(Hs.projectionMatrix),e>0){rn.position.lerp(Ua.position,e),rn.quaternion.slerp(Ua.quaternion,e);for(let t=0;t<16;t++)rn.projectionMatrix.elements[t]=J(Hs.projectionMatrix.elements[t],Ua.projectionMatrix.elements[t],e)}if(qs>0&&!Kh.matches){let t=qs*qs*.16;rn.position.y+=Math.sin(Ot*61)*t,rn.position.x+=Math.sin(Ot*47)*t*.5}rn.projectionMatrixInverse.copy(rn.projectionMatrix).invert(),rn.updateMatrixWorld(!0);{if(!ci){let t=Hn?1-Cr:1,n=Vn.u.off.value;if(Hn){let i=(gn.x+gn.w/2)/hi*2-1,r=1-(gn.y+gn.h/2)/ui*2;n.set(i*t,r*t,J(hi/gn.w,1,1-t),J(ui/gn.h,1,1-t)),Vn.u.asp.value=J(hi/ui,gn.w/gn.h,t)}else n.set(0,0,1,1),Vn.u.asp.value=hi/ui;Vn.u.px.value=Ht.domElement.height/330}Ad+=((an.visible?0:1)-Ad)*.12,Ir.render(Vt,rn,Ad,rn.position.z-(ci?Jn-.5:Yn.z))}}var Ed=!1,Og=0,Rd=0;function Nd(s){Ar=s;let e=s>1?1024:2048;mn.shadow.mapSize.x!==e&&(mn.shadow.mapSize.set(e,e),mn.shadow.map?.dispose(),mn.shadow.map=null),Ir.plain=s>1,Ir.flat=s>2;for(let t of lt.o.furs)t.userData.n||=t.count,t.count=s>2?Math.ceil(t.userData.n/2):t.userData.n;hc()}function Fd(s){if(Pr=0,!cc||document.hidden)return;let e=(s-Id)/1e3,t=Ee==="in"&&!_n;if(e<(t?.026:.0095)){Pr=requestAnimationFrame(Fd);return}if(Id=s,e<.5&&(!t||e>.045)&&(Gh.push(e),Gh.length>28)){let i=Gh.sort((r,a)=>r-a)[14];Gh=[],Rd?Rd--:i>.0225&&Ar<3&&!Ed?(Ar||(Og=i),Nd(Ar+1),Rd=1):Ar===3&&!Ed&&(Ed=!0,i>Og*.85&&Nd(1))}let n=Math.min(.05,e||.016);for(;n>0;){let i=Math.min(n,.016666666666666666);if(kd(i),n-=i,n<1e-4)break}Dr(),Pr=requestAnimationFrame(Fd)}function kg(){cc&&!document.hidden&&!Pr&&(Id=performance.now(),Pr=requestAnimationFrame(Fd))}var wT={level:Nd,gl:()=>Ht.getContext(),slow:()=>Ar,lens:()=>Ir,sun:()=>mn,R:()=>Ht,open:Gg,arrive:$h,walk:Dd,begin:Od,home:Rr,world:()=>Qe,tick:kd,draw:Dr,go:Qn,get s(){return{mode:Ee,t:Ae,x:dt,count:rc,theta:oi,n:li.length,fall:pn,y:Rt,d:lt}},point(s,e){Di=s,Jh=e,_n=!0,Ni=0},reach:()=>Gn,U:()=>an.material.uniforms,half:()=>$n*ws*Ba/2,stop(){cc=!1},tris:()=>Ht.info.render};if(ts){let s=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(s.disconnect(),VM().catch(t=>{console.warn("jelly",t),ts.classList.add("is-flat")}))},{rootMargin:"900px"});s.observe(ts)}export{wT as debug};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
