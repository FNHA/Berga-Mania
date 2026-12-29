// Ingolstadt con el estilo del juego: suelo, río, casas, monumentos y puente. Las casas salen de su planta real; las de la zona
// del ayuntamiento, del modelo detallado de la TUM. Los datos (window.CIUDAD) llegan en un archivo aparte, solo cuando hacen falta.
import * as THREE from 'three';
import { materia, lienzo } from './pintura.js';
let pide = null;
/** Descarga los datos de la ciudad una sola vez. */
export const traeCiudad = () => window.CIUDAD ? Promise.resolve(true) : pide ||= new Promise(r => { const s = document.createElement('script'); s.src = window.CIUDAD_URL; s.onload = () => r(!!window.CIUDAD); s.onerror = () => { pide = null; r(false); }; document.head.append(s); });

const C = new THREE.Color(), lin = h => { C.set(h); return [C.r, C.g, C.b]; };
const PARED = [['#f3cf87', '#f0b08a', '#d9e2c4', '#bcd6ea', '#f6e6bf', '#e9b3ad', '#fff1cf', '#cfc9e6', '#f7d9c0', '#c9dccb', '#f2c264', '#eadfce'], ['#fbf6ea', '#f7e7c6', '#e9efe6', '#f4d9c2', '#dfe8f0', '#fff3d6', '#efe3d2', '#f6cfae', '#e6ebda', '#f9f1e4', '#dbe4ea', '#f4e3b8'], ['#e6ebf1', '#d3dce6', '#f3f5f7', '#c5d1de', '#eae6dd', '#dfe7ee', '#cfd8e0', '#f0efe9', '#bccbd9', '#e9edf2', '#d9dfe4', '#f6f4ee']].map(l => l.map(lin));
const TEJA = ['#b5452a', '#c2552f', '#a63c26', '#cc6238', '#9d3a28', '#bb4d30'].map(lin), GRIS = ['#8f98a5', '#7d8794', '#a2abb6'].map(lin), POSTIGO = ['#2f6b4f', '#7a3b2c', '#2f5a86', '#8a6a34', '#4e6b3a'].map(lin), TOLDO = ['#d8322a', '#f2b52a', '#2a7fc0', '#2f9a57', '#e8763a'].map(lin);
const MARCO = lin('#fbfaf6'), VIDRIO = lin('#24476b'), VIDRIO2 = lin('#3a6a94'), PUERTA = lin('#5b3524'), ZOCALO = lin('#8d8478'), PIEDRA = lin('#cdbd9c'), LADRILLO = lin('#a9593c'), VERDE = lin('#5f9f86'), BLANCO = lin('#f7f3e8'), HIERRO = lin('#3d5a6b');

/** Acumula caras planas con su color; la normal sale de la propia cara. */
class Caras {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; }
  cara(P, col, col2) { // P: puntos en orden; col2: color de los dos primeros (los de abajo), para que la casa asiente en el suelo
    const a = P[0], b = P[1], d = P[2], ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2]; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z) || 1, k = this.p.length / 3; x /= l; y /= l; z /= l;
    P.forEach((q, j) => { const c = col2 && j < 2 ? col2 : col; this.p.push(q[0], q[1], q[2]); this.n.push(x, y, z); this.c.push(c[0], c[1], c[2]); }); for (let j = 2; j < P.length; j++) this.i.push(k, k + j - 1, k + j);
  }
  /** Prisma de planta `P` (en sentido de las agujas) entre dos alturas. */
  prisma(P, y0, y1, col, tapa) { const n = P.length, os = col.map(v => v * .66); for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; this.cara([[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], col, os); } if (tapa) this.cara(P.map(q => [q[0], y1, q[1]]), tapa); }
  caja(x, z, an, w, l, y0, y1, col, tapa = col) { const c = Math.cos(an), s = Math.sin(an); this.prisma([[-w, -l], [-w, l], [w, l], [w, -l]].map(([a, b]) => [x + a * c - b * s, z + a * s + b * c]), y0, y1, col, tapa); }
  cono(x, z, r, y0, y1, col, n = 14, r1 = 0) { for (let i = 0; i < n; i++) { const a = -i / n * 6.2832, b = -(i + 1) / n * 6.2832, P = [[x + Math.cos(a) * r, y0, z + Math.sin(a) * r], [x + Math.cos(b) * r, y0, z + Math.sin(b) * r], [x + Math.cos(b) * r1, y1, z + Math.sin(b) * r1]]; if (r1) P.push([x + Math.cos(a) * r1, y1, z + Math.sin(a) * r1]); this.cara(P, col); } }
  malla(mat) { const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n); g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('color', F(this.c, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(this.i), 1)); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.castShadow = true; m.renderOrder = 1; return m; }
}
const azar = s => () => ((s = (s * 48271) % 2147483647) / 2147483647);

/** Fachada: ventanas por plantas, postigos, bajos con escaparate y puerta. a y b: sus esquinas; sale hacia la calle. */
function fachada(M, a, b, y0, k, r) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, nx = -uz, nz = ux, nuevo = k.z === 2, barrio = k.z === 1; // la planta va en sentido de las agujas: hacia fuera es a la izquierda
  const q = (s, y, w, h, o, col) => { const P = (t, v) => [a[0] + ux * t + nx * o, v, a[1] + uz * t + nz * o]; M.cara([P(s - w / 2, y), P(s + w / 2, y), P(s + w / 2, y + h), P(s - w / 2, y + h)], col); };
  const paso = nuevo ? 3.1 : barrio ? 3.5 : 2.6, n = Math.max(1, Math.floor((L - .9) / paso)), ini = (L - (n - 1) * paso) / 2, planta = nuevo ? 3 : 2.75, bajo = k.h > 5 ? (k.z ? 1 : 3.5) : .9, pos = k.z !== 2 && r() < (barrio ? .35 : .4) ? POSTIGO[Math.floor(r() * 5)] : null, vw = nuevo ? 2.3 : barrio ? 1.35 : 1.05, vh = nuevo ? 1.6 : barrio ? 1.25 : 1.55, vid = nuevo ? VIDRIO2 : VIDRIO;
  if (nuevo) { for (let y = 1; y + 1.7 < k.h; y += planta) { q(L / 2, y0 + y, L - .8, 1.7, .05, MARCO); for (let i = 0; i < n; i++) q(ini + i * paso, y0 + y + .14, paso - .3, 1.42, .1, vid); } return; }
  q(L / 2, y0 + k.h - .42, L + .1, .42, .14, MARCO); if (bajo > 2) q(L / 2, y0 + 3.35, L, .22, .1, MARCO); // cornisa y línea de los bajos
  for (let y = bajo + (bajo > 2 ? .55 : 0); y + vh + .35 < k.h; y += planta) for (let i = 0; i < n; i++) { const s = ini + i * paso; q(s, y0 + y, vw + .3, vh + .3, .05, MARCO); q(s, y0 + y + .15, vw / 2 - .05, vh, .1, vid); if (pos && paso > vw + .9) { const m = (vw + .3) / 2 + .24; q(s - m, y0 + y + .05, .42, vh + .2, .08, pos); q(s + m, y0 + y + .05, .42, vh + .2, .08, pos); } }
  if (bajo > 2) { // bajos del casco viejo: escaparates, puerta y a veces un toldo
    const t = r() < .55, m = Math.max(1, Math.floor(L / 4)), e = L / m, pu = Math.floor(r() * m); q(L / 2, y0, L, .5, .04, ZOCALO); for (let i = 0; i < m; i++) { const s = (i + .5) * e; if (i === pu) { q(s, y0, 1.7, 2.75, .06, MARCO); q(s, y0, 1.35, 2.55, .11, PUERTA); } else if (e > 2.2) { q(s, y0 + .5, e - .9, 2.25, .06, MARCO); q(s, y0 + .65, e - 1.2, 1.95, .11, VIDRIO2); if (t) { const c = TOLDO[Math.floor(r() * 5)], P = (u, v, o) => [a[0] + ux * u + nx * o, y0 + v, a[1] + uz * u + nz * o]; M.cara([P(s - e / 2 + .4, 2.75, 1.05), P(s + e / 2 - .4, 2.75, 1.05), P(s + e / 2 - .4, 3.3, .1), P(s - e / 2 + .4, 3.3, .1)], c); } } }
  } else { const s = ini + Math.floor(r() * n) * paso; q(s, y0, 1.5, 2.4, .12, MARCO); q(s, y0, 1.15, 2.2, .16, PUERTA); }
}

/** Construye la ciudad. y0: altura de la calle. */
export function hazCiudad(y0) {
  const D = window.CIUDAD, M = new Caras(), r = azar(8504985), grupo = new THREE.Group(), suelto = [];
  for (const k of D.casas) {
    const P = []; for (let i = 0; i < k.p.length; i += 2) P.push([k.p[i], k.p[i + 1]]); const n = P.length, h = y0 + k.h, col = k.e ? [lin('#ffd98a'), lin('#ff9f7a'), lin('#f0e2bd')][D.nombres.indexOf(k.e)] || PARED[0][0] : k.t === 'i' ? BLANCO : PARED[k.z][k.c], te = k.t === 'p' ? GRIS[k.c % 3] : TEJA[k.c % 6], lejos = k.d > 46;
    if (k.t === 'p' || !k.r) { M.prisma(P, y0 - .1, h + (lejos ? 0 : .5), col, te); }
    else if (typeof k.j === 'number') { // dos aguas: `j` es un lado corto, el del hastial
      M.prisma(P, y0 - .1, h, col); const j = k.j, A = P[j], B = P[(j + 1) % 4], E = P[(j + 2) % 4], F = P[(j + 3) % 4], al = .45, cu = h + k.r, m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], R1 = m(A, B), R2 = m(E, F);
      M.cara([[A[0], h, A[1]], [B[0], h, B[1]], [R1[0], cu, R1[1]]], col); M.cara([[E[0], h, E[1]], [F[0], h, F[1]], [R2[0], cu, R2[1]]], col);
      const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, x = (B[0] - A[0]) / l * al, z = (B[1] - A[1]) / l * al, L = Math.hypot(R2[0] - R1[0], R2[1] - R1[1]) || 1, ex = (R2[0] - R1[0]) / L * .3, ez = (R2[1] - R1[1]) / L * .3, b = h - k.r / (l / 2) * al; // el alero vuela un poco
      M.cara([[F[0] - x + ex, b, F[1] - z + ez], [A[0] - x - ex, b, A[1] - z - ez], [R1[0] - ex, cu + .08, R1[1] - ez], [R2[0] + ex, cu + .08, R2[1] + ez]], te); M.cara([[B[0] + x - ex, b, B[1] + z - ez], [E[0] + x + ex, b, E[1] + z + ez], [R2[0] + ex, cu + .08, R2[1] + ez], [R1[0] - ex, cu + .08, R1[1] - ez]], te);
      if (!lejos && k.z < 2 && r() < .6) { const t = .2 + r() * .6, cx = R1[0] + (R2[0] - R1[0]) * t, cz = R1[1] + (R2[1] - R1[1]) * t; M.caja(cx, cz, 0, .4, .4, h + k.r * .5, cu + .9, ZOCALO); }
      if (k.v >> j & 1 && k.r > 2.6) { const nx = -(B[1] - A[1]) / l, nz = (B[0] - A[0]) / l, s = [R1[0] + nx * .1, R1[1] + nz * .1]; for (const [w, hh, o, c] of [[.6, 1.25, 0, MARCO], [.45, 1, .05, VIDRIO]]) { const X = (B[0] - A[0]) / l * w, Z = (B[1] - A[1]) / l * w, yy = h + .5 + (1.25 - hh) / 2; M.cara([[s[0] - X + nx * o, yy, s[1] - Z + nz * o], [s[0] + X + nx * o, yy, s[1] + Z + nz * o], [s[0] + X + nx * o, yy + hh, s[1] + Z + nz * o], [s[0] - X + nx * o, yy + hh, s[1] - Z + nz * o]], c); } }
      if (k.v >> ((j + 2) % 4) & 1 && k.r > 2.6) { const nx = -(F[1] - E[1]) / l, nz = (F[0] - E[0]) / l, X = (F[0] - E[0]) / l * .5, Z = (F[1] - E[1]) / l * .5, s = [R2[0] + nx * .1, R2[1] + nz * .1]; M.cara([[s[0] - X, h + .5, s[1] - Z], [s[0] + X, h + .5, s[1] + Z], [s[0] + X, h + 1.7, s[1] + Z], [s[0] - X, h + 1.7, s[1] - Z]], VIDRIO); }
    } else if (k.j) { // planta irregular: el tejado sube desde el borde hasta un contorno metido hacia dentro
      M.prisma(P, y0 - .1, h, col); const [a, b, T, U] = k.j, na = a.length / 2, V = i => i < na ? [a[i * 2], h, a[i * 2 + 1]] : [b[(i - na) * 2], h + k.r, b[(i - na) * 2 + 1]], sube = (x, y, z) => { const c = (y[2] - x[2]) * (z[0] - x[0]) - (y[0] - x[0]) * (z[2] - x[2]); return c > 0 ? [x, y, z] : [x, z, y]; };
      for (let i = 0; i < T.length; i += 3) M.cara(sube(V(T[i]), V(T[i + 1]), V(T[i + 2])), te); for (let i = 0; i < U.length; i += 3) M.cara(sube(V(U[i] + na), V(U[i + 1] + na), V(U[i + 2] + na)), te);
    }
    if (k.v) for (let i = 0; i < n; i++) if (k.v >> i & 1) fachada(M, P[i], P[(i + 1) % n], y0, k, r);
    if (k.e === 'EL CASTILLO') for (let i = 0; i < n; i++) if (k.v >> i & 1) { const a = P[i], b = P[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]); for (let s = .6; s < L - .4; s += 1.9) M.caja(a[0] + (b[0] - a[0]) * s / L, a[1] + (b[1] - a[1]) * s / L, an, .5, .35, h, h + 1.5, PIEDRA); } // almenas, por el nombre
    if (k.e) { let x = 0, z = 0; for (const q of P) { x += q[0] / n; z += q[1] / n; } const t = h + k.r; M.caja(x, z, .3, .09, .09, t - 1, t + 5.5, BLANCO); M.cara([[x, t + 3.4, z], [x + 3.4, t + 4.2, z + 1], [x, t + 5.2, z]], TOLDO[0]); }
  }
  // --- monumentos
  const X = D.extra; { const [a, b] = X.mun, an = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2, c = Math.cos(an), s = Math.sin(an), P = [[-L, -16], [-L, 16], [L, 16], [L, -16]].map(([u, v]) => [cx + u * c - v * s, cz + u * s + v * c]), h = y0 + 21, cu = h + 23, R1 = [a[0], cu, a[1]], R2 = [b[0], cu, b[1]], T = i => [P[i][0], h, P[i][1]]; // la catedral de ladrillo, con sus dos torres puestas en diagonal
    M.prisma(P, y0, h, LADRILLO); M.cara([T(0), T(1), R1], LADRILLO); M.cara([T(2), T(3), R2], LADRILLO); M.cara([T(3), T(0), R1, R2], TEJA[2]); M.cara([T(1), T(2), R2, R1], TEJA[2]); for (const v of [-19, 19]) M.caja(a[0] - v * s, a[1] + v * c, an + .785, 7, 7, y0, y0 + (v < 0 ? 62 : 69), LADRILLO, VERDE); }
  { const [x, z] = X.cas; M.caja(x, z, -.52, 13, 27, y0, y0 + 24, BLANCO); const c = Math.cos(-.52), s = Math.sin(-.52), Q = (u, v, y) => [x + u * c - v * s, y, z + u * s + v * c], h = y0 + 24, cu = y0 + 44; M.cara([Q(-13, -27, h), Q(-13, 27, h), Q(0, 27, cu), Q(0, -27, cu)], TEJA[3]); M.cara([Q(13, 27, h), Q(13, -27, h), Q(0, -27, cu), Q(0, 27, cu)], TEJA[3]); M.cara([Q(-13, 27, h), Q(13, 27, h), Q(0, 27, cu)], BLANCO); M.cara([Q(13, -27, h), Q(-13, -27, h), Q(0, -27, cu)], BLANCO); for (const [u, v] of [[-13, -27], [13, -27], [-13, 27], [13, 27]]) { const q = Q(u, v, 0); M.cono(q[0], q[2], 4.2, y0, y0 + 27, BLANCO, 10, 4.2); M.cono(q[0], q[2], 4.8, y0 + 27, y0 + 38, TEJA[1], 10); } }
  { const [x, z] = X.tasca; M.caja(x, z, 0, 4.4, 4.4, y0, y0 + 17, LADRILLO); for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) M.cono(x + u * 4.4, z + v * 4.4, 1.3, y0 + 13, y0 + 19, LADRILLO, 8, 1.3), M.cono(x + u * 4.4, z + v * 4.4, 1.6, y0 + 19, y0 + 23, TEJA[1], 8); M.cono(x, z, 5.6, y0 + 17, y0 + 28, TEJA[1], 4); } // la torre junto a la meta
  for (let i = 1; i < X.muro.length; i++) { const a = X.muro[i - 1], b = X.muro[i], an = Math.atan2(b[1] - a[1], b[0] - a[0]); M.caja((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 9, an, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 + .4, .7, y0, y0 + 7, LADRILLO); }
  { const [a, b] = X.tren, an = Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2, dx = (b[0] - a[0]), dz = (b[1] - a[1]), L = Math.hypot(dx, dz), cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2, ux = dx / L, uz = dz / L, px = -uz, pz = ux; // el puente del tren, por encima de la calle
    M.caja(cx, cz, an, 7.5, L / 2, y0 + 7.4, y0 + 8.8, HIERRO, GRIS[1]); for (const s of [-1, 1]) { const N = Math.floor(L / 11); for (let i = 0; i <= N; i++) { const t = -L / 2 + i * 11, x = cx + ux * t + px * s * 7.2, z = cz + uz * t + pz * s * 7.2; M.caja(x, z, an, .22, .3, y0 + 8.8, y0 + 13.4, HIERRO); } M.caja(cx + px * s * 7.2, cz + pz * s * 7.2, an, .3, L / 2, y0 + 13.4, y0 + 13.9, HIERRO); } }
  // --- casas detalladas de la TUM: cada ventana es la suya
  { const t = D.tum, b = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer, v = new Int16Array(b(t.v)), I = t.g ? new Uint32Array(b(t.i)) : new Uint16Array(b(t.i)), K = t.c.map(c => { C.setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace); return [C.r, C.g, C.b]; }), p = i => [v[i * 4] / 20, y0 + v[i * 4 + 1] / 20, v[i * 4 + 2] / 20]; for (let i = 0; i < I.length; i += 3) M.cara([p(I[i]), p(I[i + 1]), p(I[i + 2])], K[v[I[i] * 4 + 3]]); }
  const m = M.malla(materia({ col: true, doble: true, brillo: [46, .30, .34] })); grupo.add(m); grupo.userData = { triangulos: M.i.length / 3 };
  return { grupo, suelta() { m.geometry.dispose(); m.material.dispose(); suelto.forEach(t => t.dispose()); } };
}

// ---------- suelo y río ----------
const dentro = (P, x, z) => { let s = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, d] = P[j]; if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) s = !s; } return s; };
const alBorde = (P, x, z) => { let m = 1e9; for (let i = 0; i < P.length; i++) { const [a, b] = P[i], [c, d] = P[(i + 1) % P.length], ux = c - a, uz = d - b, t = Math.max(0, Math.min(1, ((x - a) * ux + (z - b) * uz) / (ux * ux + uz * uz || 1))); m = Math.min(m, Math.hypot(x - a - ux * t, z - b - uz * t)); } return m; };
/** Altura del terreno de la ciudad: llano, con el río más abajo. */
export function relieve(y0) { const X = window.CIUDAD.extra, a = X.rio[0], b = X.rio.at(-1), c = X.sur[0], d = X.sur.at(-1), P = [[a[0] - 60, a[1] + 900], ...X.rio, [b[0] + 1500, b[1] - 900], [d[0] + 1500, d[1] - 900], ...[...X.sur].reverse(), [c[0] - 60, c[1] + 900]]; return (x, z) => { const m = alBorde(P, x, z), s = dentro(P, x, z) ? -m : m; return y0 - .07 - 6 * Math.min(1, Math.max(0, (7 - s) / 13)); }; }
