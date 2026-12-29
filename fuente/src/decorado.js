// Terreno y decorado de cada ambiente. El terreno se amolda a la pista: la sostiene donde puede y nunca la tapa.
import * as THREE from 'three';
import { materia, lienzo } from './pintura.js';
import { en, pinta, repite } from './masa.js';
import { hazCiudad, relieve } from './ciudad.js';

const lerp = (a, b, k) => a + (b - a) * k, cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(h2(i, j), h2(i + 1, j), u), lerp(h2(i, j + 1), h2(i + 1, j + 1), u), v); };
export const fbm2 = (x, y, n = 4) => { let v = 0, a = .5; for (let i = 0; i < n; i++) { v += a * vn(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; a *= .5; } return v; };

const FIJO = {}, fijo = (k, f) => FIJO[k] ||= f();
const dibujaSuelo = () => lienzo(512, 512, (g, w, h) => { // grano neutro: el color lo pone cada vértice
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; g.fillStyle = '#c4c4c4'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) { const x = r() * w, y = r() * h, R = 8 + r() * 46, c = r() < .5 ? 'rgba(60,60,60,.16)' : 'rgba(255,255,255,.18)'; for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { if (x + ox < -R || x + ox > w + R || y + oy < -R || y + oy > h + R) continue; const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, R); q.addColorStop(0, c); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x + ox - R, y + oy - R, 2 * R, 2 * R); } }
  const im = g.getImageData(0, 0, w, h), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (r() - .5) * 46 + (r() < .02 ? -50 : 0); d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(im, 0, 0);
}, { srgb: false });

// ---------- cómo se pinta el suelo: manchas grandes, medianas y grano, y lo propio de cada sitio (praderas que mueve el viento, dunas rizadas) ----------
const MANCHAS = 'float g1=texture2D(uMap,vW.xz*.0061+.37).g,g2=vU.x,ce=max(0.,1.-dist*.0085);ce*=ce;b.rgb*=(.55+.62*g1)*1.34;';
const PRADO = `float ve=smoothstep(.02,.16,b.g-b.r);float m=smoothstep(.60,.86,g1*.55+g2*.5);vec3 cl=mix(vec3(.80,.96,.92),vec3(1.22,1.05,.60),m);
  if(dist<700.){float on=sin(dot(vW.xz,vec2(.115,.062))-uT*1.5+g1*13.+g2*9.);cl*=1.+.085*on*(1.-dist*.00143);}
  if(ce>.03){vec4 fi=texture2D(uMap,vW.xz*.23);cl*=1.+(fi.g-.72)*1.5*ce;vec2 q=vW.xz*2.3,ii=floor(q);float r=h21(ii);float fl=step(.975,r)*step(.70,g1)*(1.-smoothstep(.10,.30,length(fract(q)-.5)))*smoothstep(.10,.45,ce);b.rgb=mix(b.rgb,r>.99?vec3(.95,.80,.22):vec3(.88,.86,.92),fl*ve*.85);}
  b.rgb*=mix(vec3(1.),cl,max(ve,.35));`;
const MAR = `vec2 fu=(vW.xz-uCaja.xy)*uCaja.zw;float de=(fu.x<0.||fu.y<0.||fu.x>1.||fu.y>1.)?1.:texture2D(uFon,fu).r;float ho=clamp(dist*.0011,0.,1.);
  vec2 r1=texture2D(uOlas,vW.xz*.03+uT*vec2(.012,-.009)).rg;float ma=.5+.5*sin(vW.x*.011+vW.z*.017+r1.y*2.);
  b.rgb=mix(mix(vec3(.10,.60,.56),vec3(.012,.30,.42),smoothstep(.10,.75,de)),vec3(.008,.15,.33),max(ho,smoothstep(.55,1.,de)*.7));b.rgb*=.82+.36*ma+.30*(r1.x-.5);
  float es=de-.111+(r1.x-.5)*.055;float li=smoothstep(.030,.0,abs(es-.012))+smoothstep(.016,.0,abs(es-.055-.012*sin(uT*.7+ma*6.)))*.6;b.rgb=mix(b.rgb,vec3(.86,.93,.92),clamp(li,0.,1.)*(1.-ho));`;
const PISO = {
  valle: MANCHAS + PRADO, costa: MANCHAS + PRADO, ciudad: MANCHAS + PRADO,
  desierto: MANCHAS + `float m=smoothstep(.58,.88,g2*.6+g1*.45);b.rgb*=mix(vec3(.90,.86,.90),vec3(1.14,1.06,.92),m);
  {if(dist<260.){float d=dot(vW.xz,vec2(.92,.39))*1.05+g1*22.+g2*30.;b.rgb*=1.+.13*sin(d)*(1.-dist/260.)+(texture2D(uMap,vW.xz*.21).g-.72)*1.2*ce;}}`,
  noche: MANCHAS + 'b.rgb*=mix(vec3(.82,.92,1.1),vec3(1.1,1.02,.98),smoothstep(.6,.85,g2));if(ce>.03)b.rgb*=1.+(texture2D(uMap,vW.xz*.23).g-.72)*1.3*ce;',
};

// ---------- terreno ----------
export function hazTerreno(tr, T, tema, semilla) {
  const { pts, N } = tr, sx = (semilla % 997) * .37, sz = (semilla % 787) * .53; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const q of pts) { x0 = Math.min(x0, q.p[0]); x1 = Math.max(x1, q.p[0]); z0 = Math.min(z0, q.p[2]); z1 = Math.max(z1, q.p[2]); }
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, rx = (x1 - x0) / 2 + 150, rz = (z1 - z0) / 2 + 150, G = 150, LEJOS = 2300, eje = (u, r) => { const a = Math.abs(u); return Math.sign(u) * (a < .72 ? a / .72 * r : r + (LEJOS - r) * Math.pow((a - .72) / .28, 2.1)); };
  const liso = tema === 'ciudad' && relieve(tr.y0), nat = (x, z) => { // relieve sin pista
    if (liso) return liso(x, z);
    const a = T.amplitud, f = fbm2(x * .0075 + sx, z * .0075 + sz), g = fbm2(x * .0021 + sz, z * .0021 + sx, 3), d = Math.hypot((x - cx) / rx, (z - cz) / rz), le = sm(1.05, 3.2, d);
    if (tema === 'costa') { const isla = g * 2.2 - .62 - .22 * d * d; return lerp(-9, 5 + a * f, sm(-.10, .42, isla)) - le * 6; }
    if (tema === 'valle') return -5 + a * (f * 1.5 - .3) + le * 120 * Math.pow(g + .12, 1.6) * 1.5;
    if (tema === 'noche') return -5 + a * f * .5 + le * 70 * Math.pow(g + .12, 1.6) * 1.5;
    return -5 + a * (f - .2) + le * 40 * sm(.45, .8, g) + 12 * sm(.60, .72, g) * (1 - le);
  };
  // para cada punto: hasta dónde puede subir el suelo sin tapar la pista, y lo cerca que está
  const M = []; for (let i = 0; i < N; i += 4) { const q = pts[i]; if (!q.loop || q.roll || q.up[1] > .4 && q.p[1] < tr.y0 + 60) M.push(q.p[0], q.p[2], q.p[1] - 2.4 - Math.abs(q.r[1]) * 11 - (q.gap || q.malla ? 3.5 : 0)); }
  const limite = (x, z) => { let L = 1e9, D = 1e9; for (let i = 0; i < M.length; i += 3) { const dx = M[i] - x, dz = M[i + 1] - z, d2 = dx * dx + dz * dz; if (d2 > 90000) continue; const d = Math.sqrt(d2), l = M[i + 2] + Math.max(0, d - 19) * .55; if (l < L) L = l; if (d < D) D = d; } return [L, D]; };
  const H = new Float32Array((G + 1) * (G + 1)), DD = new Float32Array(H.length), X = new Float32Array(G + 1), Z = new Float32Array(G + 1); for (let i = 0; i <= G; i++) { X[i] = cx + eje(i / G * 2 - 1, rx); Z[i] = cz + eje(i / G * 2 - 1, rz); }
  for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) { const k = j * (G + 1) + i, x = X[i], z = Z[j]; let h = nat(x, z); const [L, D] = limite(x, z); if (liso) { H[k] = h; DD[k] = D; continue; } if (D < 300) { const sube = tema === 'costa' && h < -3 ? 0 : tema === 'noche' ? 0 : 10 * sm(70, 14, D); h = Math.min(L, h + sube); } H[k] = h; DD[k] = D; }
  // lectura en cualquier punto
  const busca = (A, v) => { let a = 0, b = G; while (b - a > 1) { const m = (a + b) >> 1; if (A[m] > v) b = m; else a = m; } return a; }, lee = A => (x, z) => { const i = busca(X, x), j = busca(Z, z), u = cl((x - X[i]) / (X[i + 1] - X[i])), v = cl((z - Z[j]) / (Z[j + 1] - Z[j])), k = j * (G + 1) + i; return lerp(lerp(A[k], A[k + 1], u), lerp(A[k + G + 1], A[k + G + 2], u), v); }, alto = lee(H), lejos = lee(DD);
  const g = new THREE.BufferGeometry(), P = new Float32Array(H.length * 3), C = new Float32Array(H.length * 3), A = T.suelo.map(c => new THREE.Color(c)), c = new THREE.Color(), K1 = new THREE.Color(), K2 = new THREE.Color(0x55793c), I = [];
  for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) { const k = j * (G + 1) + i; P.set([X[i], H[k], Z[j]], k * 3); }
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) { const k = j * (G + 1) + i; if ((i + j) % 2) I.push(k, k + G + 1, k + 1, k + 1, k + G + 1, k + G + 2); else I.push(k, k + G + 1, k + G + 2, k, k + G + 2, k + 1); }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(I), 1)); g.computeVertexNormals(); const Nn = g.attributes.normal;
  for (let k = 0; k < H.length; k++) { const x = P[k * 3], h = P[k * 3 + 1], z = P[k * 3 + 2], n = fbm2(x * .02 + 5, z * .02 + 3, 3), pen = 1 - Nn.getY(k); c.copy(A[0]).lerp(A[1], sm(.35, .62, n));
    if (tema === 'costa') { c.lerp(K1.copy(A[2]).lerp(K2, sm(.42, .66, fbm2(x * .011 + 40, z * .011, 3))), sm(1.2, 4.5, h) * sm(.25, .5, n + .15)); if (h < -2.2) c.lerp(new THREE.Color(0x7fb9a8), sm(-2.2, -7, h)); } else c.lerp(A[2], tema === 'valle' ? sm(.16, .36, pen) : sm(.10, .34, pen));
    if (tema === 'valle') { c.lerp(new THREE.Color(0x3c6a35), sm(.5, .7, fbm2(x * .006 + 9, z * .006, 3)) * .7); if (h > 60) c.lerp(new THREE.Color(0x8a8f8c), sm(60, 110, h)); }
    if (tema === 'ciudad') { const viejo = sm(-300, -240, -z) , pl = Math.max(sm(30, 15, DD[k]), z > 560 ? sm(120, 90, DD[k]) : 0); c.lerp(K1.set(0xb9ab93), pl); if (h < tr.y0 - 1) c.set(0x8c8468); void viejo; }
    const cerca = sm(34, 12, DD[k]); if (tema !== 'costa' && tema !== 'ciudad') c.lerp(new THREE.Color(tema === 'desierto' ? 0xb06a44 : tema === 'valle' ? 0x9a8a62 : 0x3a3d48), cerca * .45); C.set([c.r, c.g, c.b], k * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(C, 3)); { const uv = new Float32Array(H.length * 2); for (let k = 0; k < H.length; k++) uv[k * 2] = .45 + .6 * fbm2(P[k * 3] * .0095 + 31, P[k * 3 + 2] * .0095 + 7, 3); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); } // manchas grandes: van en cada vértice
  const m = new THREE.Mesh(g, materia({ col: true, map: fijo('suelo', dibujaSuelo), mapaMundo: 1 / 26, pinta: PISO[tema] || PISO.noche })); m.frustumCulled = false; m.castShadow = true; m.renderOrder = 5;
  return { malla: m, alto, lejos, cx, cz, rx, rz };
}

// ---------- piezas ----------
const ruido3 = (x, y, z) => Math.sin(x * 2.1 + z * 1.3) * .5 + Math.sin(z * 3.7 - y * 2.2) * .3 + Math.sin(x * 5.3 + y * 4.1) * .2;
function mesa(k, gordo) { // montaña de cima plana con estratos
  const g = new THREE.CylinderGeometry(gordo ? .86 : .70, 1, 1, 30, 11), bandas = [0x8a3520, 0xb9522d, 0xd5733f, 0x9c4127, 0xe69a5c, 0xc2603a].map(c => new THREE.Color(c)), p = g.attributes.position, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const a = Math.atan2(z, x), t = y + .5, r = Math.hypot(x, z), f = 1 + .17 * ruido3(Math.cos(a) * 2 + k, t * 1.2, Math.sin(a) * 2) + .06 * ruido3(Math.cos(a) * 8, t * 6 + k, Math.sin(a) * 8) + (.055 * (Math.floor(t * 5 + .3) % 2) - .02) + .24 * Math.pow(1 - t, 4); if (r > .01) { x *= f; z *= f; } p.setXYZ(i, x, t + (r < .5 ? .02 : 0) + .02 * ruido3(x * 3, k, z * 3), z); const b = bandas[Math.floor((t * 8 + k * 3 + .35 * ruido3(a, t * 3, k)) % 6 + 6) % 6]; c.set([b.r, b.g, b.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); return g;
}
/** Macizo de montaña: varias cumbres, crestas afiladas y barrancos, con bosque abajo, roca donde la ladera es fuerte y nieve arriba. Radio 1, altura 1. */
function sierra(k, noche) {
  const A = 46, R = 14, P = [], I = [], cres = (x, z) => { let v = 0, a = .55, f = 2.3, w = 1; for (let i = 0; i < 4; i++) { const n = 1 - Math.abs(2 * vn(x * f + k * 13.7, z * f + k * 5.1) - 1); v += a * n * n * w; w = cl(n * 1.6); a *= .52; f *= 2.13; } return v; };
  const picos = [0, 1, 2].map(i => { const a = k * 2.4 + i * 2.2, r = i ? .30 + .12 * h2(k, i) : .05; return [Math.cos(a) * r, Math.sin(a) * r, i ? .55 + .3 * h2(i, k) : 1, i ? .62 : .95]; });
  const alto = (x, z) => { let b = 0; for (const [px, pz, h, r] of picos) b = Math.max(b, h * Math.pow(Math.max(0, 1 - Math.hypot(x - px, z - pz) / r), 1.18)); return b * (.30 + 1.05 * cres(x, z)) * sm(1, .72, Math.hypot(x, z)); };
  for (let j = 0; j <= R; j++) for (let i = 0; i <= A; i++) { const a = i / A * 6.28319, r = Math.pow(j / R, .92), x = Math.cos(a) * r, z = Math.sin(a) * r; P.push(x, j < R ? alto(x, z) : -.30, z); if (j < R && i < A) { const n = j * (A + 1) + i; I.push(n, n + 1, n + A + 2, n, n + A + 2, n + A + 1); } }
  let m = 0; for (let i = 1; i < P.length; i += 3) m = Math.max(m, P[i]); for (let i = 1; i < P.length; i += 3) if (P[i] > 0) P[i] /= m;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const N = g.attributes.normal, c = new Float32Array(P.length), q = new THREE.Color(), T = (noche ? [0x20283a, 0x2b3350, 0x474c6c, 0x33385a, 0xaab2dc] : [0x3d6a34, 0x5d8a42, 0x8b8f90, 0x666c72, 0xf6f9fd]).map(x => new THREE.Color(x));
  for (let i = 0; i <= A * (R + 1) + R; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], f = fbm2(x * 7 + k, z * 7, 3), pen = 1 - N.getY(i); q.copy(T[0]).lerp(T[1], sm(.3, .62, f)); q.lerp(T[2], sm(.30, .46, y + f * .22 - .06)).lerp(T[3], sm(.30, .62, pen) * sm(.16, .34, y)); q.lerp(T[4], sm(.50, .62, y + (f - .5) * .34 - pen * .26)); c.set([q.r, q.g, q.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g;
}
/** Coloca el decorado. Devuelve el grupo y cómo soltarlo. */
export function hazDecorado(tr, T, tema, semilla, terr) {
  const suelta = [], grupo = new THREE.Group(), { alto, lejos, cx, cz, rx, rz } = terr; let s = (semilla * 7919 + 131) % 2147483647 || 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, n2 = (a, b) => a + r() * (b - a);
  // busca sitios: a más de `d` metros de la pista, y cuanto más cerca más a menudo si `junto`
  const sitios = (n, d, o = {}) => { const L = []; for (let i = 0; i < n * 14 && L.length < n; i++) { const k = o.lejos || 1, x = cx + (r() * 2 - 1) * rx * k, z = cz + (r() * 2 - 1) * rz * k, D = lejos(x, z); if (D < d || o.max && D > o.max) continue; const h = alto(x, z); if (o.min !== undefined && h < o.min || o.tope !== undefined && h > o.tope || o.si && !o.si(x, z)) continue; L.push([x, h, z, D]); } return L; };
  const pon = (g, mat, L, sombra = true) => { const m = repite(g, mat, L, false); m.castShadow = sombra; m.renderOrder = 1; grupo.add(m); };
  const claro = () => new THREE.Color(1, 1, 1).multiplyScalar(n2(.74, 1.14)), st = () => materia({ col: true, plano: true });
  // solo lo que da paisaje: montañas, islas y mar; las praderas y colinas son el propio terreno
  if (tema === 'desierto') {
    const R = st(), G = [0, 1, 2, 3, 4].map(i => fijo('mesa' + i, () => mesa(i * 1.7 + .4, i > 2))), L = [[], [], [], [], []], cabe = [];
    for (const [x, h, z, D] of sitios(60, 34, { lejos: 1.25 })) { const w = Math.min(n2(13, 46), (D - 17) / 1.35), a = n2(18, 70) * (.6 + w / 60); if (w < 9 || cabe.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2] + w * .7)) continue; cabe.push([x, z, w]); L[Math.floor(r() * 5)].push({ m: en(x, h - 3, z, 0, r() * 6.28, 0, w, a, w), c: claro() }); }
    for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283 + r() * .1, d = n2(780, 1700), x = cx + Math.cos(a) * (d + rx * .4), z = cz + Math.sin(a) * (d + rz * .4), w = n2(70, 210); L[i % 5].push({ m: en(x, alto(x, z) - 6, z, 0, r() * 6.28, 0, w, n2(90, 240), w), c: claro() }); }
    G.forEach((g, i) => pon(g, R, L[i]));
  } else if (tema === 'costa' || tema === 'ciudad') {
    if (tema === 'ciudad') { const c = hazCiudad(tr.y0); grupo.add(c.grupo); suelta.push({ dispose: c.suelta }); }
    // cuánto hay de fondo en cada punto: orilla turquesa con espuma y mar adentro azul
    const ax = rx * 1.5, az = rz * 1.5, nf = 192, fo = new Uint8Array(nf * nf * 4); for (let j = 0; j < nf; j++) for (let i = 0; i < nf; i++) { const k = (j * nf + i) * 4; fo[k] = 255 * cl((T.agua - alto(cx - ax + (i + .5) / nf * 2 * ax, cz - az + (j + .5) / nf * 2 * az) + 1) / 9); fo[k + 3] = 255; }
    const FO = new THREE.DataTexture(fo, nf, nf); FO.magFilter = FO.minFilter = THREE.LinearFilter; FO.needsUpdate = true; suelta.push(FO);
    const agua = new THREE.Mesh(new THREE.PlaneGeometry(5200, 5200, 26, 26).rotateX(-Math.PI / 2), materia({ agua: true, brillo: [240, 2.2, .85], uni: { uFon: { value: FO }, uCaja: { value: new THREE.Vector4(cx - ax, cz - az, 1 / (2 * ax), 1 / (2 * az)) } }, dec: 'uniform sampler2D uFon;uniform vec4 uCaja;', pinta: MAR })); agua.position.set(cx, T.agua, cz); agua.updateMatrix(); /* el mundo no recalcula posiciones */ agua.frustumCulled = false; agua.renderOrder = 6; grupo.add(agua);
    const isl = []; for (let i = 0; i < 16 && tema === 'costa'; i++) { const a = r() * 6.283, d = n2(900, 1900); isl.push({ m: en(cx + Math.cos(a) * d, T.agua - 7.4, cz + Math.sin(a) * d, 0, r() * 6, 0, n2(60, 190), n2(26, 90), n2(60, 150)), c: claro() }); } if (isl.length) pon(fijo('isla', () => pinta(mesa(2.2, false), (x, y) => y < .12 ? 0xe9d9ae : y < .5 ? 0x5f9a50 : 0x3f7f45)), st(), isl, false);
  } else { // montañas al fondo
    // dos filas: una de cerros más bajos y otra de cumbres altas detrás, difuminadas por la distancia
    const no = tema === 'noche', L = [[], [], [], []], M = materia({ col: true, plano: true, map: fijo('suelo', dibujaSuelo), mapaMundo: 1 / 210, pinta: 'b.rgb*=.62+.52*texture2D(uMap,vec2(vW.x+vW.z,vW.y*1.7)*.0072).g;b.rgb*=1.36;' }); for (const [n, d0, d1, w0, w1, h0, h1] of [[15, 620, 860, 150, 250, 60, 125], [21, 1080, 1750, 300, 560, 190, 400]]) for (let i = 0; i < n; i++) { const a = (i + r() * .8) / n * 6.283, d = n2(d0, d1), x = cx + Math.cos(a) * (d + rx * .45), z = cz + Math.sin(a) * (d + rz * .45), w = n2(w0, w1); let y = alto(x, z); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) y = Math.min(y, alto(x + u * w * .8, z + v * w * .8) + 26); L[Math.floor(r() * 4)].push({ m: en(x, y - 10, z, 0, r() * 6.28, 0, w, n2(h0, h1), w * n2(.7, 1)), c: claro() }); }
    L.forEach((l, i) => l.length && pon(fijo('sierra' + i + no, () => sierra(i + 1, no)), M, l, false));
  }
  return { grupo, suelta() { suelta.forEach(t => t.dispose()); grupo.traverse(o => { if (!o.isMesh) return; if (!Object.values(FIJO).includes(o.geometry)) o.geometry.dispose(); o.material.dispose(); o.dispose?.(); }); } };
}
