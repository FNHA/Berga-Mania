// Coche de Carreritas: monta el modelo empaquetado (coche-datos.js), sus materiales y todo lo que se mueve.
import * as THREE from 'three';

export const HC = .46, RUEDA = .375, Z0 = -.086; // altura del centro de masas, radio de rueda, centro entre ejes del modelo
const EJES = [[.975, 1.486, .30], [-.975, 1.486, .30], [.955, -1.314, .37], [-.955, -1.314, .37]];
let GEO;
function geometrias() {
  if (GEO) return GEO; GEO = {};
  const D = window.COCHE, bin = Uint8Array.from(atob(D.d), c => c.charCodeAt(0)).buffer;
  for (const k in D.c) {
    const c = D.c[k], g = new THREE.BufferGeometry(), N = new THREE.InterleavedBuffer(new Int8Array(bin, c.n, c.v * 4), 4);
    const P = new Int16Array(bin, c.p, c.v * 3), F = new Float32Array(c.v * 3); for (let i = 0; i < F.length; i++) F[i] = P[i] / 32767 * D.e;
    g.setAttribute('position', new THREE.BufferAttribute(F, 3)); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(N, 3, 0, true)); g.setAttribute('ao', new THREE.InterleavedBufferAttribute(N, 1, 3, true));
    if (c.u !== undefined) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(bin, c.u, c.v * 2), 2));
    g.setIndex(new THREE.BufferAttribute(c.b === 2 ? new Uint16Array(bin, c.x, c.i) : new Uint32Array(bin, c.x, c.i), 1)); GEO[k] = g;
  }
  // neumático: perfil ancho con hombro redondeado
  for (const w of [.30, .37]) {
    const r = RUEDA, p = [[.262, -w / 2 + .02], [.275, -w / 2 + .004], [.31, -w / 2 - .004], [.345, -w / 2 + .006], [.365, -w / 2 + .028], [r, -w / 2 + .065], [r, 0], [r, w / 2 - .065], [.365, w / 2 - .028], [.345, w / 2 - .006], [.31, w / 2 + .004], [.275, w / 2 - .004], [.262, w / 2 - .02]].map(q => new THREE.Vector2(...q));
    const g = new THREE.LatheGeometry(p, 44); g.rotateZ(-Math.PI / 2); g.setAttribute('ao', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(1), 1)); GEO['goma' + w] = g;
  }
  return GEO;
}
// sombra ambiental guardada en los vértices + dibujo propio según la posición sobre el coche
function conAO(m, pre = '', color = '', uni = {}) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;varying float vAo;varying vec3 vP;varying vec3 vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAo=ao;vP=position;vNo=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAo;varying vec3 vP;varying vec3 vNo;\n' + pre).replace('#include <color_fragment>', '#include <color_fragment>\n' + color)
      .replace('#include <aomap_fragment>', `float oA=clamp(vAo,0.,1.);reflectedLight.indirectDiffuse*=oA;reflectedLight.indirectSpecular*=mix(oA,1.,.12);reflectedLight.directDiffuse*=mix(1.,oA,.35);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=smoothstep(.05,.75,oA);
      #endif`);
  };
  m.customProgramCacheKey = () => 'ao' + pre.length + '_' + color.length + color.slice(0, 40); return m;
}
const FRANJAS = `uniform vec3 uAc;float ln(float d){return clamp(.5-d/max(fwidth(d),1e-5),0.,1.);}`;
const DIBUJO = `{float a=abs(vP.x),fr=ln(abs(a-.21)-.10)*smoothstep(.62,.66,vP.y)*step(.12,vNo.y+step(vP.z,-1.5)*.4);
 float t=vP.z*.86+vP.y*.62,lat=smoothstep(.55,.62,abs(vNo.x)),z=(t+.98)/.17,b=ln(abs(fract(z)-.5)-.27)*step(0.,z)*step(z,3.)*ln(vP.y-.885);
 float k=max(fr,lat*b);diffuseColor.rgb=mix(diffuseColor.rgb,uAc,k);}`;
const CARBONO = `{vec2 q=(abs(vNo.y)>.6?vP.xz:abs(vNo.x)>.6?vP.zy:vP.xy)*115.;float w=max(fwidth(q.x),fwidth(q.y));vec2 c=floor(q);float h=mod(c.x+c.y,4.)<2.?fract(q.x):fract(q.y);diffuseColor.rgb*=1.+(smoothstep(0.,.5,h)*smoothstep(1.,.5,h)*2.2-.6)*(1.-smoothstep(.35,.9,w));}`;
const PANAL = `{vec2 q=vP.xy*46.;q.x*=1.1547;q.y+=mod(floor(q.x),2.)*.5;q=abs(fract(q)-.5);float e=abs(max(q.x*1.5+q.y,q.y*2.)-1.);diffuseColor.rgb*=mix(.35,1.6,1.-smoothstep(.0,.22,e));}`;

function lienzo(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); f(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const luz = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false });

export function makeCar() {
  const G = geometrias(), root = new THREE.Group(), body = new THREE.Group(); body.position.set(0, -HC, Z0); root.add(body);
  const uAc = { value: new THREE.Color(1, 1, 1) }, S = o => new THREE.MeshStandardMaterial(o), F = o => new THREE.MeshPhysicalMaterial(o);
  const M = {
    pintura: conAO(F({ color: 0xe0102a, metalness: .55, roughness: .3, clearcoat: 1, clearcoatRoughness: .035, envMapIntensity: 1.15 }), FRANJAS, DIBUJO, { uAc }),
    negro: conAO(F({ color: 0x0b0c0f, metalness: .3, roughness: .4, clearcoat: .9, clearcoatRoughness: .12 }), '', CARBONO),
    carbono: conAO(F({ color: 0x15171c, metalness: .4, roughness: .42, clearcoat: .9, clearcoatRoughness: .1, side: THREE.DoubleSide }), '', CARBONO),
    mate: conAO(S({ color: 0x08090b, metalness: .2, roughness: .72, side: THREE.DoubleSide })),
    cristal: conAO(F({ color: 0x030507, metalness: 0, roughness: .03, clearcoat: 1, clearcoatRoughness: .0, envMapIntensity: 1.5, side: THREE.DoubleSide })),
    acento: conAO(F({ color: 0xffffff, metalness: .1, roughness: .35, clearcoat: 1, clearcoatRoughness: .06, side: THREE.DoubleSide })),
    metal: conAO(S({ color: 0xb59a86, metalness: 1, roughness: .28, side: THREE.DoubleSide })),
    panel: conAO(F({ color: 0x0a0b0e, metalness: .2, roughness: .35, clearcoat: 1, clearcoatRoughness: .08 }), '', PANAL),
    luz: luz(0xff1608, 1.6), luz2: luz(0xff2a10, .12), piloto: luz(0xff1608, 1.2), faro: luz(0xdfeaff, 4), fuego: luz(0xff7a20, 0),
    llanta: conAO(S({ color: 0x9aa1ad, metalness: 1, roughness: .27 })), llanta2: conAO(S({ color: 0xf3f5fa, metalness: 1, roughness: .16 })),
    disco: conAO(S({ color: 0x8b8f96, metalness: 1, roughness: .45, emissive: 0xff4a10, emissiveIntensity: 0 })), pinza: conAO(F({ color: 0xffc400, metalness: .1, roughness: .35, clearcoat: 1 })),
  };
  M.rotulo = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: lienzo(1024, 152, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'italic 900 132px "Arial Black",Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CARRERITAS', w / 2, h / 2 + 8, w - 20); }) });
  M.dorsal = conAO(F({ transparent: true, roughness: .4, clearcoat: 1, clearcoatRoughness: .06, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false }));
  const pon = (k, padre = body) => { const m = new THREE.Mesh(G[k], M[k]); m.castShadow = /pintura|negro|carbono|acento|cristal|mate/.test(k); m.receiveShadow = !/luz|faro|fuego|piloto|rotulo/.test(k); padre.add(m); return m; };
  for (const k of ['pintura', 'negro', 'mate', 'cristal', 'carbono', 'acento', 'metal', 'panel', 'luz', 'luz2', 'piloto', 'faro', 'fuego', 'rotulo', 'dorsal']) pon(k);
  // ruedas
  const flanco = lienzo(512, 128, (g, w, h) => { // u = vuelta, v = perfil de la goma
    g.fillStyle = '#121316'; g.fillRect(0, 0, w, h);
  });
  const goma = conAO(S({ color: 0x15161a, roughness: .82, metalness: 0 }), 'uniform vec3 uAc;uniform float uGiro;', `{float r=length(vP.yz),x=abs(vP.x),e=1.-smoothstep(.0,.0015+fwidth(r),abs(r-.326)-.0065);diffuseColor.rgb=mix(diffuseColor.rgb,uAc,e*step(.12,x)*.95);
   if(r>.36){float s=1.-smoothstep(.0,.004+fwidth(x),abs(mod(x,.075)-.0375)-.004);diffuseColor.rgb*=1.-.7*s*step(x,.13);}}`, { uAc: { value: new THREE.Color(1, .75, 0) } });
  flanco.dispose();
  const ruedas = EJES.map(([x, z, w]) => {
    const piv = new THREE.Group(); piv.position.set(x, RUEDA, z); body.add(piv); const lado = new THREE.Group(); if (x < 0) lado.rotation.y = Math.PI; piv.add(lado);
    const gira = new THREE.Group(); lado.add(gira); const t = new THREE.Mesh(G['goma' + w], goma); t.castShadow = t.receiveShadow = true; gira.add(t);
    const ll = new THREE.Group(); ll.scale.set(w / .29, .92, .92); gira.add(ll); pon('llanta', ll).castShadow = false; pon('llanta2', ll).castShadow = false; pon('disco', ll); const pz = new THREE.Group(); pz.scale.copy(ll.scale); lado.add(pz); pon('pinza', pz);
    return { piv, gira, s: Math.sign(x), x, z };
  });
  // llamas del escape
  const llamaM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, uniforms: { k: { value: 0 }, t: { value: 0 } },
    vertexShader: 'varying vec2 v;uniform float k,t;void main(){v=uv;vec3 p=position;p.xy*=1.+.25*sin(t*70.+p.z*9.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: 'varying vec2 v;uniform float k;void main(){float a=pow(clamp(1.-v.y,0.,1.),1.4);vec3 c=mix(vec3(1.,.32,.05),vec3(.25,.55,1.),smoothstep(.35,0.,v.y));gl_FragColor=vec4(c*a*k*3.2,1.);}' });
  const llamas = [-1, 1].map(s => { const g = new THREE.CylinderGeometry(.012, .062, 1, 14, 8, true); g.translate(0, .5, 0); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, llamaM); m.position.set(s * .115, .405, -2.06); m.visible = false; body.add(m); return m; });
  let dorsalT;
  const car = {
    root, body, ruedas, M,
    viste(color, num, acento) {
      const c = new THREE.Color(color), l = .3 * c.r + .59 * c.g + .11 * c.b, ac = acento ? new THREE.Color(acento) : l > .42 ? new THREE.Color(0x0c0d11) : new THREE.Color(0xffffff);
      M.pintura.color.copy(c); uAc.value.copy(ac); M.acento.color.copy(ac);
      dorsalT?.dispose(); dorsalT = lienzo(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = '#111'; g.beginPath(); g.arc(128, 128, 110, 0, 7); g.stroke(); g.fillStyle = '#111'; g.font = 'italic 900 150px "Arial Black",Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(num), 124, 138, 190); }); M.dorsal.map = dorsalT; M.dorsal.needsUpdate = true;
    },
    calor: 0, giroR: [0, 0, 0, 0],
    // e: {comp[4], delta, vel, brake, boost, humo, patina} ; dt en segundos
    mueve(e, dt, t) {
      let baja = 0; for (let i = 0; i < 4; i++) { const x = (e.comp[i] ?? .06) - .06, v = Math.max(-.075, Math.min(.045, x)); baja += (x - v) / 4; ruedas[i].piv.position.y = RUEDA + v; }
      body.position.y = -HC + Math.max(-.02, Math.min(.12, baja));
      for (let i = 0; i < 4; i++) { const r = ruedas[i], gira = i < 2 ? e.vel : e.brake > .3 && e.dr > .4 ? e.vel * .25 : e.vel * (1 + (e.dr || 0) * .5); this.giroR[i] = (this.giroR[i] + gira * dt / RUEDA) % 6.28318; r.gira.rotation.x = this.giroR[i] * r.s; if (i < 2) r.piv.rotation.y = -e.delta; }
      this.calor = Math.max(0, Math.min(1, this.calor + (e.brake * Math.min(1, e.vel / 40) * 1.6 - .55) * dt)); M.disco.emissiveIntensity = this.calor * this.calor * 5;
      const f = e.brake > .1 ? 1 : 0; M.luz.color.setRGB(1, .07, .03).multiplyScalar(1.3 + f * 4.2); M.luz2.color.setRGB(1, .1, .05).multiplyScalar(.10 + f * 3.4); M.piloto.color.setRGB(1, .07, .03).multiplyScalar(.7 + f * 3);
      const b = e.boost || 0; llamaM.uniforms.k.value = b; llamaM.uniforms.t.value = t; llamas.forEach(l => { l.visible = b > .02; l.scale.set(1, 1, (.35 + .75 * b) * (1 + .22 * Math.sin(t * 91 + l.position.x * 9))); }); M.fuego.color.setRGB(1, .4, .1).multiplyScalar(b * 5);
    },
  };
  car.viste('#e0102a', 1); return car;
}
// rival fantasma: el mismo coche en holograma
export function makeGhost() {
  const G = geometrias(), root = new THREE.Group(), body = new THREE.Group(); body.position.set(0, -HC, Z0); root.add(body);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { c: { value: new THREE.Color(.35, .85, 1.2) }, a: { value: 1 } }, vertexShader: 'varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.35+1.5*f),(.10+.62*f)*a);}' });
  const pre = new THREE.MeshBasicMaterial({ colorWrite: false }), pon = (g, x, z, s) => [pre, m].forEach((mt, i) => { const o = new THREE.Mesh(g, mt); o.renderOrder = 8 + i; if (x !== undefined) { o.position.set(x, RUEDA, z); } body.add(o); });
  for (const k of ['pintura', 'negro', 'cristal', 'carbono', 'acento']) pon(G[k]); for (const [x, z, w] of EJES) pon(G['goma' + w], x, z);
  return { root, mat: m };
}
