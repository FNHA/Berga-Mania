// Pintura del mundo: un solo sombreador ligero para todo lo que no es el coche (sol con sombra ya calculada, luz del cielo,
// brillo, niebla con el resplandor del sol), el cielo guardado en un cubo y la sombra del coche.
import * as THREE from 'three';

const C = () => ({ value: new THREE.Color() });
export const U = {
  uSol: { value: new THREE.Vector3(0, 1, 0) }, uLuz: C(), uAlto: C(), uBajo: C(), uNiebla: C(), uNieblaSol: C(), uNieblaK: { value: .001 }, uCenit: C(), uHoriz: C(),
  uSombra: { value: null }, uMSombra: { value: new THREE.Matrix4() }, uTexel: { value: 1 / 2048 }, uSombraK: { value: 0 },
  uCoche: { value: null }, uMCoche: { value: new THREE.Matrix4() }, uCocheN: { value: 0 }, uMSuelo: { value: new THREE.Matrix4() }, uObra: { value: 1e9 }, uT: { value: 0 }, uFaro: { value: 0 }, uCielo: { value: null }, uCieloK: { value: 1 }, uPiso: C(), uTaps: { value: 1 }, uNorte: { value: new THREE.Vector3(0, 1, 0) }, uNub: { value: null }, uNubK: { value: 0 }, uSolC: { value: 1 },
};

// ---------- sombras de nubes: una manchita de ruido que se repite cada 1.100 m y se mueve con el viento. Se lee por vértice, así no cuesta casi nada ----------
const NL = 128, NUB = (() => { // ruido que casa consigo mismo por los bordes
  const h = (x, y, n) => { x = ((x % n) + n) % n; y = ((y % n) + n) % n; const s = Math.sin(x * 127.1 + y * 311.7 + n * 7.3) * 43758.5453; return s - Math.floor(s); }, A = new Float32Array(NL * NL); let mi = 9, ma = -9;
  for (let j = 0; j < NL; j++) for (let i = 0; i < NL; i++) { let v = 0, a = .55; for (let n = 4; n <= 32; n *= 2) { const x = i / NL * n, y = j / NL * n, X = Math.floor(x), Y = Math.floor(y), f = x - X, g = y - Y, u = f * f * (3 - 2 * f), w = g * g * (3 - 2 * g); v += a * ((h(X, Y, n) * (1 - u) + h(X + 1, Y, n) * u) * (1 - w) + (h(X, Y + 1, n) * (1 - u) + h(X + 1, Y + 1, n) * u) * w); a *= .5; } A[j * NL + i] = v; mi = Math.min(mi, v); ma = Math.max(ma, v); }
  for (let i = 0; i < A.length; i++) { const x = Math.min(1, Math.max(0, ((A[i] - mi) / (ma - mi) - .42) / .22)); A[i] = x * x * (3 - 2 * x); } return A; })();
{ const d = new Uint8Array(NL * NL * 4); for (let i = 0; i < NUB.length; i++) d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = d[i * 4 + 3] = Math.round(NUB[i] * 255); const t = U.uNub.value = new THREE.DataTexture(d, NL, NL); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; }
const VIENTO = [.0052, .0021], ESC = 1 / 1100;
/** Cuánto sol llega a un punto con las nubes de ahora: la misma cuenta que hace la tarjeta, para el coche. */
export function solEn(x, z) { const u = (x * ESC + U.uT.value * VIENTO[0]) * NL - .5, v = (z * ESC + U.uT.value * VIENTO[1]) * NL - .5, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, L = (a, b) => NUB[(((b % NL) + NL) % NL) * NL + (((a % NL) + NL) % NL)]; return 1 - U.uNubK.value * (1 - ((L(i, j) * (1 - f) + L(i + 1, j) * f) * (1 - g) + (L(i, j + 1) * (1 - f) + L(i + 1, j + 1) * f) * g)); }
export const RUIDO = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*nz(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}`;

/**
 * Material del mundo. Opciones: map, color, brillo [dureza, fuerza, reflejo], emite (fuerza de luz propia), plano (caras planas),
 * col (color por vértice), obra (se construye), viento (altura desde la que se mueve), coche (recibe la sombra del coche), sinSombra,
 * mapaMundo (escala del dibujo en metros), transparente, doble, agua, corte (hojas recortadas), capas (dibujos apilados: cada cara lleva el suyo en `capa`).
 */
export function materia(o = {}) {
  const D = {}, u = { ...U, ...o.uni, uColor: { value: new THREE.Color(o.color ?? 0xffffff) } };
  if (o.agua) { u.uOlas = { value: olas() }; D.OLA = (o.ola ?? .55).toFixed(3); } if (o.capas) { D.CAPAS = 1; u.uCapas = { value: o.capas }; } if (o.map) { D.MAPA = 1; u.uMap = { value: o.map }; } if (o.mapaMundo) D.MUNDO = o.mapaMundo.toFixed(5);
  if (o.brillo) { D.BRILLO = 1; u.uBrillo = { value: new THREE.Vector3(...o.brillo) }; } if (o.emite) { D.EMITE = 1; u.uEmite = { value: o.emite }; }
  for (const [k, n] of [['plano', 'PLANO'], ['col', 'COLOR'], ['obra', 'OBRA'], ['coche', 'COCHE'], ['sinSombra', 'SINSOMBRA'], ['agua', 'AGUA'], ['solo', 'SOLO'], ['suave', 'SUAVE'], ['corte', 'CORTE']]) if (o[k]) D[n] = 1;
  if (o.viento !== undefined) D.VIENTO = o.viento.toFixed(3); if (o.mueve) { D.MUEVE = 1; u.uMueve = o.mueve; }
  const m = new THREE.ShaderMaterial({ defines: D, uniforms: u, side: o.doble ? THREE.DoubleSide : THREE.FrontSide, transparent: !!o.transparente, depthWrite: o.transparente ? false : true, alphaToCoverage: !!o.corte, polygonOffset: !!o.encima, polygonOffsetFactor: -(o.encima || 0), polygonOffsetUnits: -(o.encima || 0), blending: o.suma ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: `
    #ifdef COLOR
    attribute vec3 color;
    #endif
    #ifdef OBRA
    attribute vec4 obra;uniform highp float uObra;
    #endif
    uniform mat4 uMSombra,uMCoche,uMSuelo;uniform float uT,uNubK;uniform sampler2D uNub;varying float vNu;
    #ifdef MUEVE
    uniform vec2 uMueve;
    #endif
    varying vec3 vW,vN,vC,vS;varying vec2 vU;
    #ifdef COCHE
    varying vec3 vK,vJ;
    #endif
    #ifdef CAPAS
    attribute float capa;varying float vCa;
    #endif
    void main(){
      vec3 p=position,n=normal;vec3 c=vec3(1.);
      #ifdef USE_INSTANCING
      p=(instanceMatrix*vec4(p,1.)).xyz;{mat3 M=mat3(instanceMatrix);n=M*(n/vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2])));}
      #ifdef USE_INSTANCING_COLOR
      c*=instanceColor;
      #endif
      #else
      p=(modelMatrix*vec4(p,1.)).xyz;n=mat3(modelMatrix)*n;
      #endif
      #ifdef COLOR
      c*=color;
      #endif
      #ifdef VIENTO
      {float a=max(position.y-VIENTO,0.);p.xz+=vec2(sin(uT*1.7+p.x*.13+p.z*.21),cos(uT*1.3+p.x*.17))*a*a*.012;}
      #endif
      #ifdef OBRA
      {float k=clamp((uObra-obra.w)/70.,0.,1.),e=1.-pow(1.-k,3.),a=(1.-e)*.9;vec3 q=p-obra.xyz;q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;p=obra.xyz+q*mix(.55,1.,e);p.y+=(1.-e)*34.-sin(k*3.1416)*1.2*step(.6,k);if(k<=0.)p=vec3(0.,-9999.,0.);}
      #endif
      vW=p;vN=n;vC=c;vU=uv;
      #ifdef CAPAS
      vCa=capa;
      #endif
      #if !defined(SOLO)&&!defined(SINSOMBRA)
      vNu=1.;if(uNubK>0.)vNu=1.-uNubK*(1.-texture2D(uNub,p.xz*${ESC.toFixed(7)}+uT*vec2(${VIENTO})).r)/(1.+distance(cameraPosition.xz,p.xz)*.0011);
      #else
      vNu=1.;
      #endif
      #ifdef MUEVE
      vU+=uMueve*uT;
      #endif
      vec3 nn=normalize(n);vS=(uMSombra*vec4(p+nn*.22,1.)).xyz;
      #ifdef COCHE
      vK=(uMCoche*vec4(p,1.)).xyz;vJ=(uMSuelo*vec4(p,1.)).xyz;
      #endif
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader: `
    precision highp sampler2DShadow;
    uniform vec3 uColor,uSol,uLuz,uAlto,uBajo,uNiebla,uNieblaSol,uCenit,uHoriz;uniform float uNieblaK,uTexel,uSombraK,uT,uTaps;uniform highp float uObra;uniform sampler2DShadow uSombra;
    #ifdef MAPA
    uniform sampler2D uMap;
    #endif
    #ifdef CAPAS
    precision highp sampler2DArray;uniform sampler2DArray uCapas;varying float vCa;
    #endif
    #ifdef AGUA
    uniform sampler2D uOlas;
    #endif
    #ifdef BRILLO
    uniform vec3 uBrillo;
    #endif
    #ifdef EMITE
    uniform float uEmite;
    #endif
    #ifdef COCHE
    uniform sampler2D uCoche;uniform float uCocheN,uFaro;varying vec3 vK,vJ;
    #endif
    varying vec3 vW,vN,vC,vS;varying vec2 vU;varying float vNu;
    ${o.dec || ''}
    ${o.suelo ? RUIDO : 'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}'}
    vec3 cieloDe(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHoriz,uCenit,1.-exp(-h*3.2));return c+uNieblaSol*pow(max(dot(d,uSol),0.),24.)*.5;}
    float sombra(){
      #ifdef SINSOMBRA
      return 1.;
      #else
      if(uSombraK<=0.||vS.x<0.||vS.x>1.||vS.y<0.||vS.y>1.||vS.z>1.)return 1.;
      float z=vS.z-.0004;
      float s;if(uTaps>.5){float a=h21(gl_FragCoord.xy)*2.-1.;vec2 r=vec2(1.-abs(a)*.41,a)*uTexel*1.15,q=vec2(-r.y,r.x);
      s=(texture(uSombra,vec3(vS.xy+r,z))+texture(uSombra,vec3(vS.xy-r,z))+texture(uSombra,vec3(vS.xy+q,z))+texture(uSombra,vec3(vS.xy-q,z)))*.25;}else s=texture(uSombra,vec3(vS.xy,z));
      return mix(1.,s,uSombraK);
      #endif
    }
    void main(){
      vec4 b=vec4(uColor*vC,1.);
      vec3 V=cameraPosition-vW;float dist=length(V);V/=dist;
      #ifdef MAPA
      #ifdef MUNDO
      vec4 tx=texture2D(uMap,vW.xz*MUNDO);
      #else
      vec4 tx=texture2D(uMap,vU);
      #endif
      ${o.transparente ? 'b*=tx;' : 'b.rgb*=tx.rgb;'}
      #endif
      #ifdef CORTE
      {float l=max(0.,.5*log2(max(dot(dFdx(vU),dFdx(vU)),dot(dFdy(vU),dFdy(vU)))*262144.)),a=tx.a*(1.+l*.24);if(vU.x<.5||vU.y<.5)a*=smoothstep(.06,.34,abs(dot(normalize(cross(dFdx(vW),dFdy(vW))),V)));a=clamp((a-.5)/max(fwidth(a),.001)+.5,0.,1.);if(a<.3)discard;b.a=a;}
      #endif
      #ifdef CAPAS
      vec4 tx=texture(uCapas,vec3(vU,floor(vCa+.5)));b.rgb=mix(tx.rgb,tx.rgb*b.rgb,tx.a);
      #endif
      ${o.pinta || ''}
      vec3 c;
      #ifdef SOLO
      c=b.rgb*uEmite;
      #else
      #ifdef PLANO
      vec3 N=normalize(cross(dFdx(vW),dFdy(vW)));
      #else
      vec3 N=normalize(vN);
      #ifndef CORTE
      if(!gl_FrontFacing)N=-N;
      #endif
      #endif
      #ifdef AGUA
      {vec2 q=vW.xz;vec2 o=(texture2D(uOlas,q*.021+uT*vec2(.011,.017)).rg+texture2D(uOlas,q.yx*.0077-uT*vec2(.007,.004)).rg+texture2D(uOlas,q*.083+uT*vec2(-.03,.02)).rg*.6-1.3);float l=1./(1.+dist*.0035);N=normalize(vec3(o.x*OLA*l,1.,o.y*OLA*l));}
      #endif
      float nl=dot(N,uSol),s=nl>0.?sombra()*vNu:0.;
      #ifdef SUAVE
      nl=nl*.6+.4;
      #endif
      #ifdef COCHE
      float oc=0.;if(uCocheN>0.){vec3 k=vK;if(k.x>0.&&k.x<1.&&k.y>0.&&k.y<1.&&k.z>0.){float o=texture2D(uCoche,k.xy).r*uCocheN*(1.-smoothstep(.55,1.,k.z));s*=1.-o;}
      vec2 j=max(abs(vJ.xz)-vec2(.62,1.55),0.);oc=exp(-dot(j,j)*5.5)*(1.-smoothstep(.35,2.6,-vJ.y))*step(vJ.y,.6)*uCocheN;}
      #endif
      vec3 amb=mix(uBajo,uAlto,N.y*.5+.5);
      #ifdef COCHE
      amb*=1.-.82*oc;s*=1.-.6*oc;
      #endif
      #if defined(COCHE)&&defined(BRILLO)
      amb*=.55+.45*min(1.,s+.55);
      #endif
      c=b.rgb*(amb+uLuz*max(nl,0.)*s);
      #ifdef COCHE
      if(uFaro>0.&&vJ.z>1.8){float z=vJ.z-1.8,a=.55+z*.17,x=(abs(vJ.x)-.62)/a;c+=b.rgb*vec3(1.,.93,.80)*uFaro*exp(-x*x*1.6)*smoothstep(.2,4.5,z)*exp(-z*.055)*(1.-smoothstep(1.2,4.,abs(vJ.y)));}
      #endif
      #ifdef BRILLO
      {vec3 H=normalize(V+uSol);float nh=max(dot(N,H),0.),bl=uBrillo.y;
      #if defined(MAPA)||defined(CAPAS)
      bl*=.4+1.2*tx.g;
      #endif
      if(s>0.&&nh>.8)c+=uLuz*pow(nh,uBrillo.x)*bl*s*max(nl,0.);float f=1.-max(dot(N,V),0.),f2=f*f;f*=f2*f2*uBrillo.z;if(f>.012)c=mix(c,cieloDe(reflect(-V,N)),min(f,.92));}
      #endif
      #ifdef EMITE
      c+=b.rgb*uEmite;
      #endif
      ${o.luz || ''}
      #endif
      #ifndef SINNIEBLA
      float ni=1.-exp(-pow(dist*uNieblaK,1.35));float so=max(dot(-V,uSol),0.);so*=so;so*=so*so;c=mix(c,mix(uNiebla,uNieblaSol,so*.75),ni);
      #endif
      gl_FragColor=vec4(c,b.a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  return m;
}
// calidad de lo que se ve de lado: se cambia en la propia tarjeta, sin volver a subir los dibujos ni compilar nada
export const CAL = { aniso: 8, tex: new Set() };
export function filtro(a, renderer) {
  if (CAL.aniso === a) return; CAL.aniso = a; const gl = renderer.getContext(), x = gl.getExtension('EXT_texture_filter_anisotropic'), mx = x ? gl.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 1;
  for (const t of CAL.tex) { t.anisotropy = Math.min(a, t.userData.tope); const h = renderer.properties.get(t).__webglTexture; if (h && x) { const k = t.isDataArrayTexture ? gl.TEXTURE_2D_ARRAY : gl.TEXTURE_2D; renderer.state.bindTexture(k, h); gl.texParameterf(k, x.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(mx, t.anisotropy)); } } renderer.state.unbindTexture();
}

export function lienzo(w, h, f, { srgb = true, rep = true, aniso = 8 } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d', { willReadFrequently: false }), w, h); const t = new THREE.CanvasTexture(c); if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.userData.tope = aniso; t.anisotropy = Math.min(aniso, CAL.aniso); if (aniso > 1) { CAL.tex.add(t); t.addEventListener('dispose', () => CAL.tex.delete(t)); } return t;
}

// inclinación del agua en cada punto, dibujada una vez: suma de ondas que casan por los bordes
let OL = null; function olas() {
  if (OL) return OL; const n = 256, d = new Uint8Array(n * n * 4), W = []; let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 34; i++) { const k = 2 + Math.floor(r() * r() * 22), a = (r() - .5) * 2.6 + .6; const x = Math.round(Math.cos(a) * k), y = Math.round(Math.sin(a) * k); if (x || y) W.push([x, y, r() * 6.283, 1 / Math.sqrt(Math.hypot(x, y))]); }
  const X = new Float32Array(n * n), Y = new Float32Array(n * n); let m = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let a = 0, b = 0; for (const [x, y, f, h] of W) { const p = (x * i + y * j) / n * 6.28318 + f, c = Math.cos(p) + .35 * Math.cos(2 * p), l = Math.hypot(x, y); a += c * x / l * h; b += c * y / l * h; } X[j * n + i] = a; Y[j * n + i] = b; m = Math.max(m, Math.abs(a), Math.abs(b)); }
  for (let i = 0; i < n * n; i++) { d[i * 4] = 127.5 + X[i] / m * 127; d[i * 4 + 1] = 127.5 + Y[i] / m * 127; d[i * 4 + 3] = 255; } OL = new THREE.DataTexture(d, n, n); OL.wrapS = OL.wrapT = THREE.RepeatWrapping; OL.magFilter = THREE.LinearFilter; OL.minFilter = THREE.LinearMipmapLinearFilter; OL.generateMipmaps = true; OL.needsUpdate = true; return OL;
}

// ---------- cielo: se dibuja una vez por ambiente en un cubo y a partir de ahí solo se lee ----------
const CIELO = `
uniform vec3 uSol,cenit,medio,horiz,halo,nubeC,nubeS,monteC;uniform float cubre,estrellas,monte,altoNube;varying vec3 vD;${RUIDO}
float monta(float a,float k){return fbm(vec2(a*3.2+k*7.,k))*.6+fbm(vec2(a*9.+k*3.,k+4.))*.22;}
void main(){vec3 d=normalize(vD);float h=max(d.y,0.),s=max(dot(d,uSol),0.);
 vec3 c=mix(horiz,medio,smoothstep(0.,.22,h));c=mix(c,cenit,smoothstep(.12,.95,h));
 if(estrellas>0.){vec2 q=d.xz/(d.y+.35)*90.;vec2 i=floor(q);float r=h21(i);vec2 f=fract(q)-.5-(vec2(h21(i+3.),h21(i+8.))-.5)*.7;c+=vec3(.8,.9,1.)*(1.-smoothstep(.0,.12,length(f)))*step(.93,r)*smoothstep(.02,.3,h)*estrellas*(.4+2.*h21(i+5.));
   float v=fbm(d.xz/(d.y+.3)*2.+3.);c+=vec3(.10,.07,.22)*smoothstep(.45,.8,v)*estrellas*.6;}
 c+=halo*(pow(s,6.)*.30+pow(s,40.)*.55);
 // dos capas de nubes con la cara del sol clara y la panza oscura
 if(cubre>0.&&d.y>.0){vec2 p=d.xz/(h+.16)*1.25;float w=fbm(p*.5+7.)*.9;float n=fbm(p*1.5+w),lu=fbm((p-uSol.xz*.16)*1.5+w);float m=smoothstep(1.-cubre,1.-cubre+.26,n)*smoothstep(.015,.16,h);
   float l=clamp((n-lu)*3.2+.62,0.,1.);vec3 nu=mix(nubeS,nubeC,l)+halo*pow(s,5.)*.35*(1.-m*.6);c=mix(c,nu,m*.94);
   float ci=fbm(vec2(p.x*.6,p.y*3.)*1.3+20.);c=mix(c,nubeC,smoothstep(.55,.95,ci)*.28*smoothstep(.1,.5,h));}
 c+=halo*smoothstep(.9994,.9998,s)*14.;
 // montes lejanos, más claros cuanto más lejos
 float a=atan(d.x,d.z);for(int i=0;i<3;i++){float k=float(i),t=monte*(.62-.17*k)*(monta(a,k+1.)-.10);if(d.y<t){c=mix(horiz,monteC,.30+.24*k);c=mix(c,halo,pow(s,5.)*.25);}}
 if(d.y<0.)c=mix(c,mix(horiz,monteC,.6),smoothstep(0.,.12,-d.y));
 gl_FragColor=vec4(c,1.);}`;
export class Cielo {
  constructor(renderer, lado = 768, fmt = {}) {
    this.r = renderer; this.rt = new THREE.WebGLCubeRenderTarget(lado, { type: THREE.HalfFloatType, ...fmt, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.cam = new THREE.CubeCamera(.1, 10, this.rt); const v = n => ({ value: new THREE.Vector3() });
    this.m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { uSol: U.uSol, cenit: v(), medio: v(), horiz: v(), halo: v(), nubeC: v(), nubeS: v(), monteC: v(), cubre: { value: .5 }, estrellas: { value: 0 }, monte: { value: .1 }, altoNube: { value: 1 } }, vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: CIELO });
    this.es = new THREE.Scene(); this.es.add(new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), this.m));
    // el cielo se pinta el último y solo donde no hay nada delante
    this.malla = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthFunc: THREE.LessEqualDepth, uniforms: { t: { value: this.rt.texture } }, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}', fragmentShader: 'uniform samplerCube t;varying vec3 d;void main(){gl_FragColor=vec4(textureCube(t,vec3(-d.x,d.yz)).rgb,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
    this.malla.frustumCulled = false; this.malla.renderOrder = 40;
  }
  pon(T) {
    const u = this.m.uniforms; for (const k of ['cenit', 'medio', 'horiz', 'halo', 'monteC']) u[k].value.set(...T[k]); u.nubeC.value.set(...T.nubes[1]); u.nubeS.value.set(...T.nubes[2]); u.cubre.value = T.nubes[0]; u.estrellas.value = T.estrellas || 0; u.monte.value = T.monte;
    this.cam.update(this.r, this.es); U.uCielo.value = this.rt.texture;
  }
}

// ---------- sombra del coche: su silueta vista desde el sol, en un cuadrito que se desenfoca y se proyecta en el asfalto ----------
export class SombraCoche {
  constructor(renderer, silueta) {
    const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, generateMipmaps: false }; this.r = renderer; this.a = new THREE.WebGLRenderTarget(128, 128, o); this.b = new THREE.WebGLRenderTarget(128, 128, o);
    this.cam = new THREE.OrthographicCamera(-4.2, 4.2, 4.2, -4.2, 0, 30); this.es = new THREE.Scene(); this.obj = new THREE.Mesh(silueta, new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, toneMapped: false })); this.es.add(this.obj); this.es.background = new THREE.Color(0);
    this.q = new THREE.Scene(); this.qm = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){float s=texture2D(t,v).r*.25+(texture2D(t,v+d*1.4).r+texture2D(t,v-d*1.4).r)*.24+(texture2D(t,v+d*3.2).r+texture2D(t,v-d*3.2).r)*.135;gl_FragColor=vec4(s);}' });
    this.q.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.qm)); this.qc = new THREE.Camera(); U.uCoche.value = this.a.texture; this.B = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1);
  }
  pinta(p, q) {
    const c = this.cam, s = U.uSol.value; c.position.copy(p).addScaledVector(s, 3); c.up.set(Math.abs(s.y) > .95 ? 1 : 0, Math.abs(s.y) > .95 ? 0 : 1, 0); c.lookAt(p); c.updateMatrixWorld(); this.obj.position.copy(p); this.obj.quaternion.copy(q);
    U.uMSuelo.value.compose(p, q, new THREE.Vector3(1, 1, 1)).invert(); U.uCocheN.value = 1; U.uMCoche.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse).premultiply(this.B); const r = this.r, u = this.qm.uniforms, rt = r.getRenderTarget(); r.setRenderTarget(this.a); r.render(this.es, c);
    for (const [de, a, x, y] of [[this.a, this.b, 1 / 128, 0], [this.b, this.a, 0, 1 / 128]]) { u.t.value = de.texture; u.d.value.set(x, y); r.setRenderTarget(a); r.render(this.q, this.qc); }
    r.setRenderTarget(rt);
  }
}
