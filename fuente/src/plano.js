// El plano del editor: la pista como un holograma sobre una rejilla, barato de rehacer con cada cambio.
import * as THREE from 'three';
import { HALF, sampleAt } from './track.js';
import { rotulo, marco3 } from './pista3d.js';
import { cocheLejos } from './coche-ligero.js';
import { Masa, en, caja } from './masa.js';
const cl = (x, a, b) => x < a ? a : x > b ? b : x, sv = (dt, k) => 1 - Math.exp(-dt * k), lerp = (a, b, k) => a + (b - a) * k;
const COL = 7, PISTA = { vertexShader: 'attribute vec4 d;varying vec4 q;varying vec2 u;varying float nz;void main(){q=d;u=uv;vec4 p=modelViewMatrix*vec4(position,1.);nz=abs(dot(normalize(normalMatrix*normalize(normal)),normalize(p.xyz)));gl_Position=projectionMatrix*p;}',
  fragmentShader: `varying vec4 q;varying vec2 u;varying float nz;uniform float t;
  float l(float x,float w){return 1.-smoothstep(0.,1.,abs(x)/(w*fwidth(x)+1e-5));}
  void main(){float x=abs(u.x),s=u.y;if(q.y>.5&&fract(s/6.)>.35&&x<.97)discard; // el hueco del salto se ve a trozos
    vec3 c=mix(vec3(.012,.045,.10),vec3(.030,.13,.27),q.x);float le=1.-smoothstep(.06,.26,fwidth(s/12.)),rej=max(l(fract(s/12.+.5)-.5,1.1),l(fract(u.x*2.+.5)-.5,1.))*.5*le;vec3 li=vec3(.10,.55,.95);
    if(q.w<-.5){c=q.w<-1.5?vec3(.42,.66,.82):vec3(.40,.15,.08);li=q.w<-1.5?vec3(.75,.95,1.2):vec3(.85,.50,.20);} if(q.z>.5){c=vec3(.30,.19,.02);li=vec3(1.5,.95,.12);} if(q.z>1.5){float p=.6+.4*sin(t*7.);c=vec3(.42,.03,.03)*p;li=vec3(1.9,.18,.12)*p;}
    c+=li*rej*.5+li*smoothstep(.90,.985,x)*1.5;
    float f=fract((s-t*26.)/24.+x*.42),k=step(x,.42)*smoothstep(.0,.03,f)*(1.-smoothstep(.13,.16,f));c+=(q.w>.5?vec3(2.2,1.,.08):li*.75)*k*(q.w>.5?1.:.5);
    gl_FragColor=vec4(c*(.55+.6*nz),1.);}` };
const FALDA = { vertexShader: 'attribute vec2 d;varying vec2 q;varying float s;void main(){q=d;s=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;varying float s;void main(){vec3 c=q.y>1.5?vec3(1.1,.12,.1):q.y>.5?vec3(1.,.66,.1):vec3(.08,.42,.8);float r=.35+.65*step(.82,fract(s/6.));gl_FragColor=vec4(c*r*(.05+.30*q.x*q.x),1.);}' };
const SUELO = { vertexShader: 'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 w;uniform vec2 ce;float g(vec2 p,float e,float a){vec2 q=abs(fract(p/e-.5)-.5)/(fwidth(p/e)*a);return 1.-min(min(q.x,q.y),1.);}
  void main(){float d=length(w.xz-ce);float f=exp(-d*d/900000.);vec3 c=vec3(.004,.010,.022)+vec3(.03,.14,.26)*(g(w.xz,20.,1.)*.22+g(w.xz,100.,1.3)*.6)*f;gl_FragColor=vec4(c,1.);}` };

export class Plano {
  constructor() {
    const S = this.es = new THREE.Scene(); S.background = new THREE.Color(.004, .010, .022); this.cam = new THREE.PerspectiveCamera(44, 1, 2, 6000); this.az = .7; this.el = .86; this.zoom = 1; this.c = new THREE.Vector3(); this.m = new THREE.Vector3(); this.dist = 500; this.snap = true; this.radio = 200; this.sel = new THREE.Vector3(); this.t = { value: 0 }; this.reloj = 0;
    this.sue = new THREE.ShaderMaterial({ ...SUELO, uniforms: { ce: { value: new THREE.Vector2() } }, toneMapped: false }); const f = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2), this.sue); f.frustumCulled = false; f.renderOrder = -2; S.add(f);
    this.mP = new THREE.ShaderMaterial({ ...PISTA, uniforms: { t: this.t }, side: THREE.DoubleSide, toneMapped: false }); this.mF = new THREE.ShaderMaterial({ ...FALDA, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }); this.mA = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    this.g = new THREE.Group(); S.add(this.g); this.car = cocheLejos(); this.car.color('#8cff2e'); this.car.root.visible = false; this.car.root.scale.setScalar(2.6); S.add(this.car.root); this.vuelta = null;
  }
  /** Rehace el dibujo. `de(i)` dice a qué pieza pertenece cada muestra; `sel` la elegida y `malas` las que chocan. */
  pon(tr, de, sel, malas = []) {
    this.suelta(); const { pts, N } = tr, H = HALF, P = [], NN = [], U = [], D = [], I = [], FP = [], FU = [], FD = [], FI = []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y1 = 0; const ce = [0, 0, 0, 0];
    for (let i = 0; i < N; i++) { const q = pts[i], k = de[i], est = malas.includes(k) ? 2 : k === sel ? 1 : 0; x0 = Math.min(x0, q.p[0]); x1 = Math.max(x1, q.p[0]); z0 = Math.min(z0, q.p[2]); z1 = Math.max(z1, q.p[2]); y1 = Math.max(y1, q.p[1]); if (k === sel) { ce[0] += q.p[0]; ce[1] += q.p[1]; ce[2] += q.p[2]; ce[3]++; }
      for (let c = 0; c < COL; c++) { const u = c / (COL - 1) * 2 - 1, x = H * u, y = q.cv * x * x / 2, m = q.cv * x; P.push(q.p[0] + q.r[0] * x + q.up[0] * y, q.p[1] + q.r[1] * x + q.up[1] * y, q.p[2] + q.r[2] * x + q.up[2] * y); NN.push(q.up[0] - q.r[0] * m, q.up[1] - q.r[1] * m, q.up[2] - q.r[2] * m); U.push(u, q.s); D.push(k % 2, q.gap, est, q.boost ? q.boost : -(q.sup || 0)); if (c === 0 || c === COL - 1) { const n = P.length; FP.push(P[n - 3], P[n - 2], P[n - 1], P[n - 3], 0, P[n - 1]); FU.push(0, q.s, 0, q.s); FD.push(1, est, 0, est); } }
      if (i < N - 1) { const f = i * 4; for (let c = 0; c < COL - 1; c++) { const a = i * COL + c; I.push(a, a + 1, a + COL, a + 1, a + COL + 1, a + COL); } if (!q.loop && !q.gap && !pts[i + 1].loop) for (const o of [0, 2]) FI.push(f + o, f + o + 1, f + 4 + o, f + o + 1, f + 5 + o, f + 4 + o); } }
    const F = (a, n) => new THREE.Float32BufferAttribute(a, n), g = new THREE.BufferGeometry(); g.setAttribute('position', F(P, 3)); g.setAttribute('normal', F(NN, 3)); g.setAttribute('uv', F(U, 2)); g.setAttribute('d', F(D, 4)); g.setIndex(I); const h = new THREE.BufferGeometry(); h.setAttribute('position', F(FP, 3)); h.setAttribute('uv', F(FU, 2)); h.setAttribute('d', F(FD, 2)); h.setIndex(FI);
    const a = new THREE.Mesh(g, this.mP), b = new THREE.Mesh(h, this.mF); a.frustumCulled = b.frustumCulled = false; b.renderOrder = 2; this.g.add(a, b);
    const A = new Masa(); for (const [s, c, t] of [[tr.s0 + 3, 0x2bff6a, 'SALIDA'], [tr.meta, 0xff3b4e, 'META']]) { const M = marco3(sampleAt(tr, s)); for (const k of [-1, 1]) A.mete(caja(2, 18, 2), M.clone().multiply(en(k * (H + 2), 9, 0)), c); A.mete(caja(H * 2 + 8, 2, 2), M.clone().multiply(en(0, 24, 0)), c); this.tex ||= {}; const r = this.tex[t] ||= rotulo(t, t === 'META' ? ['#5a0d18', '#a01424'] : ['#0b4a22', '#128a3a'], true), p = new THREE.Mesh(new THREE.PlaneGeometry(36, 5.6), this.tex[t + 'm'] ||= new THREE.MeshBasicMaterial({ map: r, side: THREE.DoubleSide, toneMapped: false })); p.applyMatrix4(M.clone().multiply(en(0, 20.5, 0))); this.g.add(p); }
    const am = new THREE.Mesh(A.geo(), this.mA); am.frustumCulled = false; this.g.add(am); this.tr = tr; this.de = de; this.radio = Math.max(110, Math.hypot(x1 - x0, z1 - z0) / 2 + 30); this.c.set((x0 + x1) / 2, Math.min(30, y1 / 2), (z0 + z1) / 2); if (ce[3]) this.sel.set(ce[0] / ce[3], ce[1] / ce[3], ce[2] / ce[3]); this.sue.uniforms.ce.value.set(this.c.x, this.c.z);
  }
  suelta() { for (const o of [...this.g.children]) { this.g.remove(o); o.geometry.dispose(); } }
  /** La vuelta del piloto, para ver un coche recorriendo el mapa. */
  corre(ghost) { this.vuelta = ghost && ghost.length > 9 ? ghost : null; this.reloj = 0; this.car.root.visible = !!this.vuelta; }
  gira(dx, dy) { this.az -= dx * .006; this.el = cl(this.el + dy * .005, .25, 1.5); }
  acerca(k) { this.zoom = cl(this.zoom * k, .22, 1.7); }
  /** Pieza bajo un punto de la pantalla, o -1. */
  toca(x, y) { if (!this.tr) return -1; const v = new THREE.Vector3(), w = innerWidth, h = innerHeight, R = Math.max(34, Math.min(w, h) * .06); let m = R * R, k = -1; for (let i = 0; i < this.tr.N; i += 4) { v.set(...this.tr.pts[i].p).project(this.cam); if (v.z > 1) continue; const dx = (v.x * .5 + .5) * w - x, dy = (.5 - v.y * .5) * h - y, d = dx * dx + dy * dy; if (d < m) { m = d; k = this.de[i]; } } return k; }
  paso(dt, panel) {
    this.t.value += dt; const w = innerWidth, h = innerHeight, c = this.cam, vert = h > w; c.aspect = w / h; const libre = vert ? 1 : 1 - panel * .8, foc = Math.tan(c.fov * Math.PI / 360) * Math.min(1, c.aspect * libre) * (vert ? .55 : 1); const ce = cl((1 - this.zoom) * 1.3, .08, 1), D = this.radio / foc * .98 * this.zoom, k = this.snap ? 1 : sv(dt, 4.5);
    this.m.x = lerp(this.m.x, lerp(this.c.x, this.sel.x, ce), k); this.m.y = lerp(this.m.y, lerp(this.c.y, this.sel.y, ce), k); this.m.z = lerp(this.m.z, lerp(this.c.z, this.sel.z, ce), k); this.dist = lerp(this.dist, D, k); this.snap = false;
    const e = this.el; c.position.set(this.m.x + Math.cos(this.az) * Math.cos(e) * this.dist, Math.max(8, this.m.y + Math.sin(e) * this.dist), this.m.z + Math.sin(this.az) * Math.cos(e) * this.dist); c.lookAt(this.m); c.setViewOffset(w, h, vert ? 0 : -w * panel / 2, vert ? h * .25 : 0, w, h); c.updateProjectionMatrix();
    const g = this.vuelta; if (g) { this.reloj = (this.reloj + dt * 30) % (g.length + 40); const i = Math.min(g.length - 2, Math.floor(this.reloj)), f = Math.min(1, this.reloj - i), a = g[i], b = g[i + 1], r = this.car.root; r.position.set(lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)); r.quaternion.set(a[3], a[4], a[5], a[6]); r.translateY(1); }
  }
}
