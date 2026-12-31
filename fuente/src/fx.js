// Humo, polvo, chispas y marcas de goma. Todo en memoria fija: durante la carrera no se crea ni se tira nada.
import * as THREE from 'three';
import { lienzo } from './pintura.js';
const V = () => new THREE.Vector3(), az = Math.random, FUEGO = [5, 2.6, .7, 1], GOTA = [1.3, 1.5, 1.7, 0], ESPUMA = [.92, .97, 1];

function nube() { // cuatro bocanadas distintas ya dibujadas
  let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, L = 128; return lienzo(L * 2, L * 2, (g, w, h) => {
    const im = g.createImageData(w, h), tab = Array.from({ length: 4096 }, r), n = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, k = y - j, u = f * f * (3 - 2 * f), v = k * k * (3 - 2 * k), t = (a, b) => tab[((a & 63) + (b & 63) * 64)]; return (t(i, j) * (1 - u) + t(i + 1, j) * u) * (1 - v) + (t(i, j + 1) * (1 - u) + t(i + 1, j + 1) * u) * v; };
    for (let q = 0; q < 4; q++) for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) { const a = (x + .5) / L - .5, b = (y + .5) / L - .5, l = Math.hypot(a, b), f = n(a * 6 + q * 13 + 20, b * 6 + 20) * .5 + n(a * 13 + q * 7 + 20, b * 13 + 30) * .3 + n(a * 27 + 40, b * 27 + q * 11 + 20) * .2, e = Math.max(0, Math.min(1, (.47 - l - (f - .5) * .34) / .30)) * Math.max(0, Math.min(1, (.485 - l) / .12)), k = (((q >> 1) * L + y) * w + (q & 1) * L + x) * 4, c = 255 * Math.min(1, .62 + .5 * f - b * .42); im.data[k] = im.data[k + 1] = im.data[k + 2] = c; im.data[k + 3] = 255 * e * e * (3 - 2 * e); } g.putImageData(im, 0, 0);
  }, { srgb: false, rep: false, aniso: 1 });
}
export function makeFx(scene) {
  const N = 300, pos = new Float32Array(N * 3), dat = new Float32Array(N * 4), col = new Float32Array(N * 3), P = Array.from({ length: N }, () => ({ v: 0, vida: 1, p: V(), d: V(), s0: 1, s1: 3, a: .5, r: 0, g: 0 })), DIN = THREE.DynamicDrawUsage, at = (a, n) => new THREE.BufferAttribute(a, n).setUsage(DIN), TODO = new THREE.Sphere(V(), 1e9); let sig = 0, vivas = 0;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', at(pos, 3)); g.setAttribute('dat', at(dat, 4)); g.setAttribute('col', at(col, 3)); g.boundingSphere = TODO;
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: nube() }, luz: { value: 1 }, alto: { value: 800 }, tope: { value: 512 }, pn: { value: new THREE.Vector4(0, 1, 0, 99) } },
    vertexShader: 'attribute vec4 dat;attribute vec3 col;varying vec4 k;varying vec2 q;varying vec3 c,s;uniform vec4 pn;uniform float alto,tope,luz;void main(){vec4 p=modelViewMatrix*vec4(position,1.);s=vec3((mat3(viewMatrix)*pn.xyz).xy*dat.x,dot(pn.xyz,position)+pn.w);float a=dat.y*smoothstep(1.4,5.,-p.z);k=vec4(sin(dat.z),cos(dat.z),a,0.);q=vec2(mod(dat.w,2.),floor(dat.w*.5));c=col*luz;gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;gl_PointSize=min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}',
    fragmentShader: 'uniform sampler2D t;varying vec4 k;varying vec2 q;varying vec3 c,s;void main(){vec2 u=gl_PointCoord-.5;float h=s.z+u.x*s.x-u.y*s.y,b=s.z<-1.?1.:smoothstep(-.02,.75,h);u=mat2(k.y,k.x,-k.x,k.y)*u;if(max(abs(u.x),abs(u.y))>.5)discard;vec4 x=texture2D(t,(u+.5+q)*.5);gl_FragColor=vec4(c*x.rgb,x.a*k.z*b);}' });
  const humo = new THREE.Points(g, m); humo.renderOrder = 50; humo.frustumCulled = false; scene.add(humo);
  const nace = (p, d, s0, s1, vida, a, c) => { const x = P[sig]; x.p.copy(p); x.d.copy(d); x.s0 = s0; x.s1 = s1; x.vida = x.v = vida; x.a = a; x.r = az() * 6.3; x.g = (az() - .5) * 1.4; col[sig * 3] = c[0]; col[sig * 3 + 1] = c[1]; col[sig * 3 + 2] = c[2]; dat[sig * 4 + 3] = Math.floor(az() * 4); sig = (sig + 1) % N; vivas = 1; };
  const NC = 220, cp = new Float32Array(NC * 6), cc = new Float32Array(NC * 6), C = Array.from({ length: NC }, () => ({ v: 0, vida: 1, p: V(), d: V(), c: FUEGO })); let sc = 0, hayC = 0;
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', at(cp, 3)); cg.setAttribute('color', at(cc, 3)); cg.boundingSphere = TODO; const chispas = new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); chispas.frustumCulled = false; chispas.renderOrder = 51; scene.add(chispas);
  // marcas de goma: cinta circular por rueda; solo se sube a la tarjeta el trozo nuevo
  const NM = 420, mp = new Float32Array(NM * 48), ma = new Float32Array(NM * 16), mi = new Uint32Array(NM * 24), ms = new Float32Array(NM * 16), huellas = [0, 1, 2, 3].map(i => ({ n: 0, on: 0, a: V(), b: V(), f: 0, base: i * NM })); for (let k = 0; k < NM * 4; k++) mi.set([k * 4, k * 4 + 1, k * 4 + 2, k * 4 + 1, k * 4 + 3, k * 4 + 2], k * 6);
  const mg = new THREE.BufferGeometry(), aP = at(mp, 3), aA = at(ma, 1), aS = at(ms, 1); mg.setAttribute('position', aP); mg.setAttribute('al', aA); mg.setAttribute('su', aS); mg.setIndex(new THREE.BufferAttribute(mi, 1)); mg.boundingSphere = TODO;
  const marcas = new THREE.Mesh(mg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5, vertexShader: 'attribute float al;attribute float su;varying float a;varying float s;void main(){a=al;s=su;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float a;varying float s;void main(){gl_FragColor=vec4(s>1.5?vec3(.80,.90,1.):s>.5?vec3(.055,.028,.010):vec3(.010,.010,.013),s>1.5?a*.8:a);}' })); marcas.frustumCulled = false; marcas.renderOrder = 42; scene.add(marcas);
  const t1 = V(), t2 = V(), A = V(), B = V(), HUMO = [.82, .81, .80]; let POLVO = [.86, .62, .45], hayM = 0, entero = 1; // entero: la próxima subida lleva toda la lista
  aA.onUpload(() => { entero = 0; });
  const f = { get vivas() { return [vivas, hayC]; },
    tema(T) { m.uniforms.luz.value = T.faros ? .30 : 1; POLVO = T.polvo.map(x => x * x); },
    /** El plano del suelo bajo el coche: el humo se funde con él en vez de cortarse. */
    suelo(p, n, h) { m.uniforms.pn.value.set(n[0], n[1], n[2], -(n[0] * p[0] + n[1] * p[1] + n[2] * p[2]) + h); },
    limpia() { for (const x of P) x.v = 0; for (const x of C) x.v = 0; vivas = hayC = 1; if (hayM) { ma.fill(0); aA.clearUpdateRanges(); aA.needsUpdate = true; entero = 1; hayM = 0; } for (const h of huellas) h.on = 0; },
    marca(i, p, n, lado, fuerza, ancho, sup = 0) {
      const h = huellas[i]; if (fuerza < .05) { h.on = 0; return; } A.copy(p).addScaledVector(lado, ancho).addScaledVector(n, .02); B.copy(p).addScaledVector(lado, -ancho).addScaledVector(n, .02); const d = h.a.distanceToSquared(A); if (!h.on || d > 60) { h.on = 1; h.a.copy(A); h.b.copy(B); h.f = fuerza; return; } if (d < .5) return;
      const k = (h.base + h.n) * 4; h.n = (h.n + 1) % NM; h.a.toArray(mp, k * 3); h.b.toArray(mp, k * 3 + 3); A.toArray(mp, k * 3 + 6); B.toArray(mp, k * 3 + 9); ma[k] = ma[k + 1] = h.f * .62; ma[k + 2] = ma[k + 3] = fuerza * .62; ms.fill(sup, k, k + 4); aS.addUpdateRange(k, 4); aS.needsUpdate = true; h.a.copy(A); h.b.copy(B); h.f = fuerza; aP.addUpdateRange(k * 3, 12); if (!entero) aA.addUpdateRange(k, 4); aP.needsUpdate = aA.needsUpdate = true; hayM = 1;
    },
    humo(p, vel, n, k, polvo) { t1.copy(vel).multiplyScalar(.16 + az() * .12).addScaledVector(n, .8 + az() * 1.6); t1.x += (az() - .5) * 2.2; t1.z += (az() - .5) * 2.2; nace(t2.copy(p).addScaledVector(n, .18), t1, .5 + az() * .35, 2.6 + az() * 2.4 * k, .55 + az() * .7, .34 * k, Array.isArray(polvo) ? polvo : polvo ? POLVO : HUMO); },
    golpe(p, n, vel, k) { for (let i = 0; i < 12 * k; i++) { t1.set(az() - .5, az() * .25, az() - .5).multiplyScalar(9 * k).addScaledVector(vel, .25 + az() * .2).addScaledVector(n, 1); nace(p, t1, .5, 2.4 + 2 * k, .5 + az() * .5, .3, POLVO); } },
    chispa(p, n, vel, k) { const c = Math.ceil(9 * k); hayC = 1; for (let i = 0; i < c; i++) { const x = C[sc]; sc = (sc + 1) % NC; x.p.copy(p); x.d.copy(vel).multiplyScalar(.45 + az() * .45).addScaledVector(n, 2 + az() * 7); x.d.y += az() * 6; x.d.x += (az() - .5) * 6; x.d.z += (az() - .5) * 6; x.v = x.vida = .18 + az() * .4; x.c = FUEGO; } },
    /** El coche entra en el agua: corona de gotas y espuma. */
    salpica(p, vel, k) {
      hayC = 1; for (let i = 0; i < 90 * k; i++) { const x = C[sc], a = az() * 6.283, l = 2 + az() * 9; sc = (sc + 1) % NC; x.p.copy(p); x.p.x += Math.cos(a) * 1.2; x.p.z += Math.sin(a) * 1.2; x.d.set(Math.cos(a) * l + vel.x * .22, 7 + az() * 15 * k, Math.sin(a) * l + vel.z * .22); x.v = x.vida = .5 + az() * .7; x.c = GOTA; }
      for (let i = 0; i < 26 * k; i++) { const a = az() * 6.283, l = 3 + az() * 6; t1.set(Math.cos(a) * l + vel.x * .12, 3 + az() * 8, Math.sin(a) * l + vel.z * .12); nace(t2.copy(p), t1, 1.2, 4.5 + az() * 4, .7 + az() * .8, .55, ESPUMA); }
    },
    /** Golpe contra la tierra: polvareda del color del suelo. */
    tierra(p, vel, k) { for (let i = 0; i < 24 * k; i++) { const a = az() * 6.283, l = 2 + az() * 7 * k; t1.set(Math.cos(a) * l, 2 + az() * 6 * k, Math.sin(a) * l).addScaledVector(vel, .10 + az() * .22); nace(t2.copy(p), t1, 1, 4 + az() * 5 * k, .7 + az() * .9, .5, POLVO); } },
    paso(dt, altoPx) {
      m.uniforms.alto.value = altoPx * .5; m.uniforms.tope.value = Math.min(1000, altoPx * .6);
      if (vivas) { let n = 0; const fr = Math.exp(-2.4 * dt); for (let i = 0; i < N; i++) { const x = P[i]; if (x.v <= 0) { dat[i * 4 + 1] = 0; continue; } n++; x.v -= dt; const k = 1 - Math.max(0, x.v) / x.vida; x.d.multiplyScalar(fr); x.d.y += .9 * dt; x.p.addScaledVector(x.d, dt); x.r += x.g * dt; pos[i * 3] = x.p.x; pos[i * 3 + 1] = x.p.y; pos[i * 3 + 2] = x.p.z; dat[i * 4] = x.s0 + (x.s1 - x.s0) * Math.sqrt(k); dat[i * 4 + 1] = x.v > 0 ? x.a * Math.min(1, k * 7) * (1 - k) * (1 - k * .3) : 0; dat[i * 4 + 2] = x.r; } g.attributes.position.needsUpdate = g.attributes.dat.needsUpdate = g.attributes.col.needsUpdate = true; vivas = n; } humo.visible = vivas > 0;
      if (hayC) { let n = 0; for (let i = 0; i < NC; i++) { const x = C[i], j = i * 6; if (x.v <= 0) { cc[j] = cc[j + 1] = cc[j + 2] = 0; continue; } n++; x.v -= dt; x.d.y -= 22 * dt; x.p.addScaledVector(x.d, dt); const k = Math.max(0, x.v / x.vida); cp[j] = x.p.x; cp[j + 1] = x.p.y; cp[j + 2] = x.p.z; cp[j + 3] = x.p.x - x.d.x * .022; cp[j + 4] = x.p.y - x.d.y * .022; cp[j + 5] = x.p.z - x.d.z * .022; const q = x.c, k2 = q[3] ? k * k : k, k3 = q[3] ? k2 * k : k; cc[j] = q[0] * k; cc[j + 1] = q[1] * k2; cc[j + 2] = q[2] * k3; } cg.attributes.position.needsUpdate = cg.attributes.color.needsUpdate = true; hayC = n; } chispas.visible = hayC > 0; marcas.visible = hayM > 0;
    },
  };
  return f;
}
