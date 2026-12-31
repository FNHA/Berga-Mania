// Coche de Berga-Mania: dos mallas (carrocería y ruedas), un solo sombreador para todos sus materiales y lo que se mueve.
// Refleja el cielo del mapa y el asfalto. En carrera usa la versión con menos triángulos; en el escaparate, la completa.
import * as THREE from 'three';
import { HC, RUEDA, Z0, REPOSO, GORDA, forma } from './medidas.js';
import { METAL } from './pilotos.js';
import { U } from './pintura.js';
const EJES = [[1.005, 1.55, .32], [-1.005, 1.55, .32], [1.03, -1.314, .42], [-1.03, -1.314, .42]], ALTO = RUEDA * (GORDA - 1); // lo que sube el eje una rueda más grande
// color, [metal, aspereza, barniz, aspereza del barniz] de cada material, en el orden de herramientas/coche-lod.mjs
const MAT = [[0xe0102a, .45, .32, 1, .03], [0x0b0c0f, .3, .4, .9, .12], [0x15171c, .4, .42, .9, .1], [0x08090b, .2, .72, 0, 1], [0x04060a, 0, .05, 1, .0], [0xffffff, .05, .35, 1, .06], [0xb59a86, 1, .30, 0, 1], [0x0a0b0e, .2, .35, 1, .08], [0x9aa1ad, 1, .27, 0, 1], [0xf3f5fa, 1, .18, 0, 1], [0x8b8f96, 1, .45, 0, 1], [0xffc400, .1, .35, 1, .1], [0x15161a, 0, .82, 0, 1], [0, 0, 1, 0, 1], [0, 0, 1, 0, 1], [0, 0, 1, 0, 1], [0, 0, 1, 0, 1], [0, 0, 1, 0, 1]];

const VERT = `
attribute float pid;attribute float ao;uniform mat4 uMSombra;varying vec3 vN,vW,vP,vL,vS;varying float vA;flat varying int vI;
#ifdef RIVAL
invariant gl_Position;
#endif
#ifdef RUEDA
attribute float giro;
#endif
#ifdef DIBUJO
varying vec2 vU;
#endif
void main(){vec3 p=position*ESC,n=normal;vI=int(pid+.5);vA=ao;vP=p;vL=n;
#ifdef RUEDA
if(vI!=11){float c=cos(giro),s=sin(giro);p.yz=mat2(c,s,-s,c)*p.yz;n.yz=mat2(c,s,-s,c)*n.yz;}
p=(instanceMatrix*vec4(p,1.)).xyz;{mat3 M=mat3(instanceMatrix);n=M*(n/vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2])));}
#endif
#ifdef DIBUJO
vU=uv;
#endif
vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=mat3(modelMatrix)*n;vS=(uMSombra*vec4(vW+normalize(vN)*.12,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FRAG = `
precision highp sampler2DShadow;
uniform samplerCube uCielo;uniform float uCieloK,uSombraK,uTexel,uSolC;uniform sampler2DShadow uSombra;uniform float uDis,uBarro,uHielo;uniform vec3 uSol,uLuz,uPiso,uNorte,uAc,uCol[18],uEmi[18];uniform vec4 uMat[18];
varying vec3 vN,vW,vP,vL,vS;varying float vA;flat varying int vI;
#ifdef DIBUJO
uniform sampler2D uMap;varying vec2 vU;
#endif
#ifdef RIVAL
uniform vec3 uHalo;uniform float uVelo;
#endif
float ln(float d){return clamp(.5-d/max(fwidth(d),1e-5),0.,1.);}
vec3 cie(vec3 d,float l){vec3 c=textureLod(uCielo,vec3(-d.x,d.yz),l).rgb*uCieloK;return mix(c,uPiso,smoothstep(.10+l*.03,-.10-l*.03+.0001,dot(d,uNorte)));}
float azar3(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}
float grano(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(azar3(i),azar3(i+vec3(1,0,0)),f.x),mix(azar3(i+vec3(0,1,0)),azar3(i+vec3(1,1,0)),f.x),f.y),mix(mix(azar3(i+vec3(0,0,1)),azar3(i+vec3(1,0,1)),f.x),mix(azar3(i+vec3(0,1,1)),azar3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
void main(){
 if(vI>12){
 #ifdef VELADO
 gl_FragColor=vec4(uEmi[vI],uVelo);
 #else
 gl_FragColor=vec4(uEmi[vI],1.);
 #endif
 return;}
 vec3 N=normalize(vN),V=normalize(cameraPosition-vW),c=uCol[vI];vec4 m=uMat[vI];if(!gl_FrontFacing)N=-N;float al=1.;
 #ifdef DIBUJO
 vec4 tx=texture2D(uMap,vU);if(tx.a<.02)discard;c=tx.rgb;al=tx.a;m=vec4(0.,.4,1.,.06);
 #else
 if(vI==0){float a=abs(vP.x),fr=ln(abs(a-.21)-.10)*smoothstep(.62,.66,vP.y)*step(.12,vL.y+step(vP.z,-1.5)*.4),t=vP.z*.86+vP.y*.62,lat=smoothstep(.55,.62,abs(vL.x)),z=(t+.98)/.17,b=ln(abs(fract(z)-.5)-.27)*step(0.,z)*step(z,3.)*ln(vP.y-.861);float k=max(fr,lat*b),arriba=smoothstep(.62,.66,vP.y)*step(.12,vL.y+step(vP.z,-1.5)*.4);int d=int(uDis+.5);
  if(d==1)k=ln(abs(a-.34)-.16)*arriba;
  else if(d==2)k=ln(vP.z+(vP.y-.6)*1.3+.15);
  else if(d==3){vec2 q=vec2(vP.x,vP.z+(vL.y<.5?vP.y:0.))*4.2;float cuadro=mod(floor(q.x)+floor(q.y),2.);k=cuadro*step(vP.z,-.25+.22*sin(a*3.))*step(.55,vP.y);}
  else if(d==4)k=0.;
  c=mix(c,uAc,k);m.x*=1.-k*.8;
  // escamas de la pintura metalizada: se apagan a lo lejos para que no parpadee
  vec3 e=vP*230.;c*=1.+(azar3(floor(e))-.5)*.5*m.x*(1.-smoothstep(.5,1.2,length(fwidth(e))));}
 else if(vI<3){vec2 q=(abs(vL.y)>.6?vP.xz:abs(vL.x)>.6?vP.zy:vP.xy)*115.;float w=max(fwidth(q.x),fwidth(q.y));vec2 e=floor(q);float h=mod(e.x+e.y,4.)<2.?fract(q.x):fract(q.y);c*=1.+(smoothstep(0.,.5,h)*(1.-smoothstep(.5,1.,h))*2.2-.6)*(1.-smoothstep(.35,.9,w));}
 else if(vI==7){vec2 q=vP.xy*46.;q.x*=1.1547;q.y+=mod(floor(q.x),2.)*.5;q=abs(fract(q)-.5);float e=abs(max(q.x*1.5+q.y,q.y*2.)-1.);c*=mix(.35,1.6,1.-smoothstep(.0,.22,e));}
 #ifdef RUEDA
 else if(vI==12){float r=length(vP.yz),x=abs(vP.x),e=1.-smoothstep(.0,.0015+fwidth(r),abs(r-.326)-.0065);c=mix(c,vec3(1.,.75,0.),e*step(.12,x)*.95);if(r>.36){float s=1.-smoothstep(.0,.004+fwidth(x),abs(mod(x,.075)-.0375)-.004);c*=1.-.7*s*step(x,.13);}}
 #endif
 #endif
 // barro y escarcha: suben desde abajo y por detrás según se va rodando por tierra o hielo
 if(vI<13&&uBarro+uHielo>.01){float g=grano(vP*7.)*.65+grano(vP*26.)*.35,bajo=1.-smoothstep(.2,1.1,vP.y)+.35*step(vP.z,-1.3);
  float b=smoothstep(1.25-uBarro,1.4-uBarro,g+bajo*.55)*step(.01,uBarro),h=smoothstep(1.-uHielo,1.9-uHielo,g*.6+bajo*.55)*step(.01,uHielo)*.8;
  c=mix(c,vec3(.11,.055,.018)*(.7+.6*g),b);m=mix(m,vec4(0.,.85,0.,1.),b);c=mix(c,vec3(.62,.74,.85),h);m=mix(m,vec4(.1,.55,.4,.2),h);}
 float nv=max(abs(dot(N,V)),.02),nl=max(dot(N,uSol),0.),s=1.;
 #ifdef VELADO
 // a medio transparentar no se aprecia el detalle: luz del cielo, sol con una sola lectura de sombra y un reflejo
 if(uSombraK>0.&&vS.x>0.&&vS.x<1.&&vS.y>0.&&vS.y<1.)s=mix(1.,texture(uSombra,vec3(vS.xy,vS.z-.0004)),uSombraK);
 float fr=(.04+.96*pow(1.-nv,5.))*m.z;vec3 col=c*(1.-.6*m.x)*(cie(N,8.3)*vA+uLuz*uSolC*nl*s*mix(1.,vA,.35))*(1.-fr)+cie(reflect(-V,N),2.5)*mix(vec3(fr),c,m.x*.6)*mix(vA,1.,.3);
 #else
 if(uSombraK>0.&&vS.x>0.&&vS.x<1.&&vS.y>0.&&vS.y<1.){float z=vS.z-.0004;s=mix(1.,(texture(uSombra,vec3(vS.xy+vec2(uTexel,0.),z))+texture(uSombra,vec3(vS.xy-vec2(uTexel,0.),z)))*.5,uSombraK);}
 vec3 L=uLuz*uSolC*nl*s*mix(1.,vA,.35),H=normalize(V+uSol),R=reflect(-V,N),f0=mix(vec3(.04),c,m.x),df=c*(1.-m.x);float nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);
 vec4 r=m.y*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a4=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;vec2 ab=vec2(-1.04,1.04)*a4+r.zw;float a=m.y*m.y,lo=max(0.,log2(1000.*a));
 vec3 col=df*(cie(N,8.3)*vA+L)+cie(R,lo)*(f0*ab.x+ab.y)*mix(vA,1.,.12)+L*ggx(nh,max(a,.02))*(f0+(1.-f0)*pow(1.-vh,5.))*.25/mix(1.,nv*.5+.5,m.y);
 if(m.z>0.){float f=(.04+.96*pow(1.-nv,5.))*m.z,g=smoothstep(.05,.75,vA);col=col*(1.-f)+cie(R,max(0.,log2(1.+1000.*m.w*m.w)))*f*g+L*min(ggx(nh,.02),60.)*(.04+.96*pow(1.-vh,5.))*.25*m.z;}
 #endif
 col+=uEmi[vI];
 #ifdef RIVAL
 col+=uHalo*pow(1.-nv,3.);
 #ifdef VELADO
 al*=uVelo;
 #endif
 #endif
 gl_FragColor=vec4(col,al);}`;

function lienzo(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
let G; function mallas() { // de los datos empaquetados a geometrías: completa y de carrera comparten vértices
  if (G) return G; G = {}; const D = window.COCHE, bin = Uint8Array.from(atob(D.d), c => c.charCodeAt(0)).buffer; window.COCHE = null; for (const k of ['cuerpo', 'rueda', 'rotulo', 'dorsal']) {
    const c = D.c[k], P = new THREE.InterleavedBuffer(new Int16Array(bin, c.p, c.v * 4), 4), N = new THREE.InterleavedBuffer(new Int8Array(bin, c.n, c.v * 4), 4), I = c.b === 2 ? Uint16Array : Uint32Array, u = c.u === undefined ? null : new THREE.BufferAttribute(new Float32Array(bin, c.u, c.v * 2), 2), at = [new THREE.InterleavedBufferAttribute(P, 3, 0, true), new THREE.InterleavedBufferAttribute(P, 1, 3, false), new THREE.InterleavedBufferAttribute(N, 3, 0, true), new THREE.InterleavedBufferAttribute(N, 1, 3, true)];
    if (k !== 'rueda') { const A = P.array, e = D.c.e / 32767; for (let i = 0; i < c.v * 4; i += 4) { const q = forma(A[i] * e, A[i + 1] * e, A[i + 2] * e); for (let j = 0; j < 3; j++) A[i + j] = Math.max(-32767, Math.min(32767, Math.round(q[j] / e))); } }
    G[k] = [[c.x, c.i, c.ci], [c.y, c.l, c.cl]].map(([o, n, corte]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', at[0]); g.setAttribute('pid', at[1]); g.setAttribute('normal', at[2]); g.setAttribute('ao', at[3]); if (u) g.setAttribute('uv', u); g.setIndex(new THREE.BufferAttribute(new I(bin, o, n), 1)); if (corte) { g.addGroup(0, corte, 0); g.addGroup(corte, n - corte, 1); } g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4); return g; });
  } G.e = D.c.e; G.w = D.c.w; return G;
}
// ---------- los rivales: el mismo coche con los mismos materiales, y un filo de su color para distinguirlo ----------
const brillos = () => MAT.map(m => new THREE.Vector4(m[1], m[2], m[3], m[4])), LUZ = { 13: [2.2, .15, .07], 14: [.12, .01, .006], 15: [.9, .06, .03], 16: [3.4, 3.6, 4] }; let deRival;
/** Lo que no cambia de un rival a otro: brillo de cada material y luces encendidas. */
const comunes = () => deRival ||= { uMat: { value: brillos() }, uEmi: { value: MAT.map((_, i) => new THREE.Color(...(LUZ[i] || [0, 0, 0]))) } };
/** Color de la carrocería y de las franjas: blancas, o negras si el coche es claro. */
export const franjas = color => { const c = new THREE.Color(color); return .3 * c.r + .59 * c.g + .11 * c.b > .42 ? 0x0c0d11 : 0xf4f4f4; };
const LLANTA = [null, [0x1b1d22, 0x34383f], [0xc9921c, 0xf2c14e], null];
function tinta(uCol, uAc, color, acento, uMat, uDis, est) {
  uAc.value.set(acento || franjas(color)); uCol.value[0].set(color); uCol.value[5].copy(uAc.value);
  const metal = METAL.includes(color); uMat.value[0].set(metal ? .92 : .5, metal ? .24 : .27, 1, .02); uDis.value = est?.d || 0;
  const ll = est?.ll || 0, L = LLANTA[ll]; uCol.value[8].set(L ? L[0] : ll === 3 ? color : MAT[8][0]); uCol.value[9].set(L ? L[1] : ll === 3 ? color : MAT[9][0]);
}
/** Coche de un rival. `velo(a)`: 1 es macizo; por debajo se transparenta, para no tapar la vista al echarse encima. */
export function cocheRival() {
  const g = mallas(), root = new THREE.Group(), uAc = { value: new THREE.Color(1, 1, 1) }, uCol = { value: MAT.map(m => new THREE.Color(m[0])) }, uVelo = { value: 1 }, uHalo = { value: new THREE.Color() }, uMap = { value: null }, uMat = { value: brillos() }, uDis = { value: 0 }, uBarro = { value: 0 }, uHielo = { value: 0 }; root.position.set(0, -HC, Z0);
  const mat = (def, o = {}) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...U, uEmi: comunes().uEmi, uMat, uDis, uBarro, uHielo, uAc, uCol, uVelo, uHalo, uMap }, defines: { ESC: g.e.toFixed(4), RIVAL: 1, ...def }, side: THREE.DoubleSide, ...o }), VE = { transparent: true, depthWrite: false };
  const fondo = def => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: 'void main(){gl_FragColor=vec4(0.);}', uniforms: { uMSombra: U.uMSombra }, defines: { ESC: g.e.toFixed(4), RIVAL: 1, ...def }, side: THREE.DoubleSide, colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const mC = [mat({}), mat({ VELADO: 1 }, VE)], mR = [mat({ RUEDA: 1 }), mat({ RUEDA: 1, VELADO: 1 }, VE)], mD = mat({ DIBUJO: 1, VELADO: 1 }, { ...VE, polygonOffset: true, polygonOffsetFactor: -2 });
  const pon = x => { x.frustumCulled = false; root.add(x); return x; }, M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), PV = new THREE.Vector3(), SV = new THREE.Vector3();
  const ruedas = m => { const R = new THREE.InstancedMesh(g.rueda[1], m, 4); EJES.forEach(([x, z, w], i) => R.setMatrixAt(i, M4.compose(PV.set(x, RUEDA + ALTO, z), Q.setFromEuler(EU.set(0, x < 0 ? Math.PI : 0, 0)), SV.set(w / g.w, GORDA, GORDA)))); return pon(R); };
  const cu = pon(new THREE.Mesh(g.cuerpo[1], mC[0])), ru = ruedas(mR[0]), dor = pon(new THREE.Mesh(g.dorsal[1], mD)); // lo que se ve
  const cu0 = pon(new THREE.Mesh(g.cuerpo[1], fondo({}))), ru0 = ruedas(fondo({ RUEDA: 1 })); cu0.renderOrder = ru0.renderOrder = 43; // solo profundidad: al transparentarse no enseña las tripas
  let macizo = null;
  return {
    root, velo(a) { uVelo.value = a; const m = a > .985; if (m === macizo) return; macizo = m; const i = m ? 0 : 1; cu.material = mC[i]; ru.material = mR[i]; cu.renderOrder = ru.renderOrder = m ? -1 : 44; dor.renderOrder = m ? 1 : 45; cu0.visible = ru0.visible = !m; },
    viste(color, num, halo, fuerza, est) { tinta(uCol, uAc, color, null, uMat, uDis, est); uHalo.value.set(halo).multiplyScalar(fuerza); dor.visible = !!num; if (num) uMap.value = dorsalDe(num); },
  };
}
const DORSALES = {}, dorsalDe = num => DORSALES[num] ||= lienzo(256, 256, g => { g.clearRect(0, 0, 256, 256); g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = '#111'; g.beginPath(); g.arc(128, 128, 110, 0, 7); g.stroke(); g.fillStyle = '#111'; g.font = 'italic 900 160px Titulos,"Arial Black",Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(num), 124, 138, 190); });
export function makeCar() {
  const g = mallas(), root = new THREE.Group(), body = new THREE.Group(); body.position.set(0, -HC, Z0); root.add(body);
  const uAc = { value: new THREE.Color(1, 1, 1) }, uCol = { value: MAT.map(m => new THREE.Color(m[0])) }, uMat = { value: brillos() }, uDis = { value: 0 }, uBarro = { value: 0 }, uHielo = { value: 0 }, uEmi = { value: MAT.map(() => new THREE.Color(0, 0, 0)) }, E = uEmi.value;
  const mat = (def = {}, o = {}, uni = {}) => { const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...U, uAc, uCol, uMat, uEmi, uDis, uBarro, uHielo, ...uni }, defines: { ESC: g.e.toFixed(4), ...def }, ...o }); return m; };
  const pon = (geo, m, orden = -1, padre = body) => { const x = new THREE.Mesh(geo[1], m); x.renderOrder = orden; x.frustumCulled = false; x.geos = geo; padre.add(x); return x; };
  const cuerpo = pon(g.cuerpo, [mat(), mat({}, { side: THREE.DoubleSide })]), uR = { value: lienzo(1024, 152, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = 'italic 900 132px Titulos,"Arial Black",Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BERGA-MANIA', w / 2, h / 2 + 8, w - 20); }) }, uD = { value: null }, T = { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 };
  const rot = pon(g.rotulo, mat({ DIBUJO: 1 }, T, { uMap: uR }), 1), dor = pon(g.dorsal, mat({ DIBUJO: 1 }, T, { uMap: uD }), 1);
  // las cuatro ruedas de una vez; la trasera es la misma pero más ancha
  const giros = new THREE.InstancedBufferAttribute(new Float32Array(4), 1).setUsage(THREE.DynamicDrawUsage); for (const k of g.rueda) k.setAttribute('giro', giros); const R = new THREE.InstancedMesh(g.rueda[1], mat({ RUEDA: 1 }, { side: THREE.DoubleSide }), 4); R.geos = g.rueda; R.renderOrder = -1; R.frustumCulled = false; R.instanceMatrix.setUsage(THREE.DynamicDrawUsage); body.add(R);
  const llamaM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, uniforms: { k: { value: 0 }, t: { value: 0 } },
    vertexShader: 'varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: 'varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),1.-smoothstep(.0,.35,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}' });
  const llamas = [-1, 1].map(s => { const c = new THREE.CylinderGeometry(.012, .062, 1, 12, 6, true); c.translate(0, .5, 0); c.rotateX(-Math.PI / 2); const m = new THREE.Mesh(c, llamaM); m.position.set(s * .115, .405, -2.06); m.visible = false; m.renderOrder = 46; body.add(m); return m; });
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), PV = new THREE.Vector3(), SV = new THREE.Vector3(), g4 = [0, 0, 0, 0], mallasDe = [cuerpo, rot, dor, R]; let fino = false;
  E[16].setRGB(.87, .92, 1).multiplyScalar(4);
  const car = {
    root, body,
    detalle(v) { if (v === fino) return; fino = v; for (const m of mallasDe) m.geometry = m.geos[v ? 0 : 1]; },
    viste(color, num, acento, est) {
      tinta(uCol, uAc, color, acento, uMat, uDis, est); uD.value = dorsalDe(num); uBarro.value = uHielo.value = 0;
    },
    calor: 0,
    // e: {comp[4], delta, vel, brake, boost, dr}; dt en segundos
    get sucio() { return [uBarro.value, uHielo.value]; },
    mueve(e, dt, t) {
      if (e.limpio) uBarro.value = uHielo.value = 0; else { const k = dt * Math.min(1, e.vel / 30) * .28; if (e.sup === 1) uBarro.value = Math.min(1, uBarro.value + k); if (e.sup === 2) uHielo.value = Math.min(1, uHielo.value + k); }
      let baja = 0; for (let i = 0; i < 4; i++) {
        const x = (e.comp?.[i] ?? REPOSO) - REPOSO, v = Math.max(-.15, Math.min(.045, x)), [X, z, w] = EJES[i], s = Math.sign(X); baja += (x - v) / 4; g4[i] = (g4[i] + (i < 2 ? e.vel : e.brake > .3 && e.dr > .4 ? e.vel * .25 : e.vel * (1 + (e.dr || 0) * .5)) * dt / (RUEDA * GORDA)) % 6.28318; giros.array[i] = g4[i] * s;
        R.setMatrixAt(i, M4.compose(PV.set(X, RUEDA + ALTO + v, z), Q.setFromEuler(EU.set(0, (i < 2 ? -e.delta : 0) + (s < 0 ? Math.PI : 0), 0)), SV.set(w / g.w, GORDA, GORDA)));
      } giros.needsUpdate = R.instanceMatrix.needsUpdate = true; body.position.y = -HC + Math.max(-.02, Math.min(.12, baja));
      this.calor = Math.max(0, Math.min(1, this.calor + (e.brake * Math.min(1, e.vel / 40) * 1.6 - .55) * dt)); E[10].setRGB(1, .07, .005).multiplyScalar(this.calor * this.calor * 5);
      const f = e.brake > .1 ? 1 : 0, b = e.boost || 0; E[13].setRGB(1, .07, .03).multiplyScalar(1.3 + f * 4.2); E[14].setRGB(1, .1, .05).multiplyScalar(.10 + f * 3.4); E[15].setRGB(1, .07, .03).multiplyScalar(.7 + f * 3); E[17].setRGB(1, .4, .1).multiplyScalar(b * 5);
      llamaM.uniforms.k.value = b; llamaM.uniforms.t.value = t % 100; for (const l of llamas) { l.visible = b > .02; l.scale.set(1, 1, (.35 + .75 * b) * (1 + .22 * Math.sin(t * 91 + l.position.x * 9))); }
    },
  };
  car.viste('#e0102a', 1); return car;
}
