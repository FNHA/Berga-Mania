// Montones de caras para la ciudad: cada cara lleva su dibujo (capa), su color y su sombreado en las puntas. Se reparten por cuadros del plano,
// así solo se dibuja lo que queda delante de la cámara.
import * as THREE from 'three';

export const ZONA = 110; // lado de cada cuadro, en metros
const col = new THREE.Color();
/** Color de pintura (hexadecimal) a luz lineal. */
export const lin = h => { col.set(h); return [col.r, col.g, col.b]; };
/** Números de 16 bits guardados como texto. */
export const b16 = t => { const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Int16Array(u.buffer); };
const crece = (a, n) => { const b = new a.constructor(n); b.set(a); return b; }, B = v => v <= 0 ? 0 : v >= 1 ? 255 : v * 255 + .5 | 0;

export class Pila {
  constructor() { this.n = 0; this.m = 0; this.cap = 512; this.ci = 1024; this.P = new Float32Array(1536); this.N = new Int8Array(2048); this.U = new Float32Array(1024); this.C = new Uint8Array(2048); this.K = new Uint8Array(2048); this.I = new Uint32Array(1024); }
  sitio(v, i) { if (this.n + v > this.cap) { while (this.n + v > this.cap) this.cap *= 2; const c = this.cap; this.P = crece(this.P, c * 3); this.N = crece(this.N, c * 4); this.U = crece(this.U, c * 2); this.C = crece(this.C, c * 4); this.K = crece(this.K, c * 4); } if (this.m + i > this.ci) { while (this.m + i > this.ci) this.ci *= 2; this.I = crece(this.I, this.ci); } }
  /** Un vértice. `v` crece hacia arriba; los dibujos se guardan con el cielo en 0. */
  vert(x, y, z, a, b, c, u, v, co, k) { const n = this.n++, q = n * 4; this.P[n * 3] = x; this.P[n * 3 + 1] = y; this.P[n * 3 + 2] = z; this.N[q] = a * 127; this.N[q + 1] = b * 127; this.N[q + 2] = c * 127; this.U[n * 2] = u; this.U[n * 2 + 1] = 1 - v; this.C[q] = B(co[0]); this.C[q + 1] = B(co[1]); this.C[q + 2] = B(co[2]); this.C[q + 3] = 255; this.K[q] = k; return n; }
  tria(a, b, c) { this.I[this.m++] = a; this.I[this.m++] = b; this.I[this.m++] = c; }
  /** Cara de cuatro puntas, en orden contrario al reloj vista de frente: dos abajo y dos arriba. uv: [u0, v0, u1, v1]. */
  quad(a, b, c, d, uv, k, co, pie, doble) {
    let x1 = c[0] - a[0], y1 = c[1] - a[1], z1 = c[2] - a[2], x2 = d[0] - b[0], y2 = d[1] - b[1], z2 = d[2] - b[2], x = y1 * z2 - z1 * y2, y = z1 * x2 - x1 * z2, z = x1 * y2 - y1 * x2, l = Math.hypot(x, y, z); if (l < 1e-7) return; x /= l; y /= l; z /= l; pie ||= co;
    for (let s = 0; s < (doble ? 2 : 1); s++) { this.sitio(4, 6); const g = s ? -1 : 1, i = this.vert(a[0], a[1], a[2], x * g, y * g, z * g, uv[0], uv[1], pie, k); this.vert(b[0], b[1], b[2], x * g, y * g, z * g, uv[2], uv[1], pie, k); this.vert(c[0], c[1], c[2], x * g, y * g, z * g, uv[2], uv[3], co, k); this.vert(d[0], d[1], d[2], x * g, y * g, z * g, uv[0], uv[3], co, k); if (s) { this.tria(i, i + 2, i + 1); this.tria(i, i + 3, i + 2); } else { this.tria(i, i + 1, i + 2); this.tria(i, i + 2, i + 3); } }
  }
  tri(a, b, c, uv, k, co, pie) { let x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2], x = y1 * z2 - z1 * y2, y = z1 * x2 - x1 * z2, z = x1 * y2 - y1 * x2, l = Math.hypot(x, y, z); if (l < 1e-7) return; x /= l; y /= l; z /= l; this.sitio(3, 3); const i = this.vert(a[0], a[1], a[2], x, y, z, uv[0], uv[1], pie || co, k); this.vert(b[0], b[1], b[2], x, y, z, uv[2], uv[3], pie || co, k); this.vert(c[0], c[1], c[2], x, y, z, uv[4], uv[5], co, k); this.tria(i, i + 1, i + 2); }
  /** Faldón de tejado: polígono plano. `ux, uz`: hacia dónde corre el alero; el dibujo sube por la pendiente. `esc`: metros por dibujo. */
  falda(W, ux, uz, esc, k, co) {
    const n = W.length; if (n < 3) return; let a = 0, b = 0, c = 0; for (let i = 0; i < n; i++) { const p = W[i], q = W[(i + 1) % n]; a += (p[1] - q[1]) * (p[2] + q[2]); b += (p[2] - q[2]) * (p[0] + q[0]); c += (p[0] - q[0]) * (p[1] + q[1]); } let l = Math.hypot(a, b, c); if (l < 1e-6) return; if (b < 0) l = -l; a /= l; b /= l; c /= l;
    const S = W.map(p => { const x = p[0] - W[0][0], z = p[2] - W[0][2], h = x * uz - z * ux; return new THREE.Vector2(x * ux + z * uz, Math.hypot(h, p[1] - W[0][1]) * (p[1] >= W[0][1] - 1e-4 ? 1 : -1)); }), T = THREE.ShapeUtils.triangulateShape(S, []); this.sitio(n, T.length * 3); const i0 = this.n;
    for (let i = 0; i < n; i++) this.vert(W[i][0], W[i][1], W[i][2], a, b, c, S[i].x / esc, S[i].y / esc, co, k); for (const [i, j, m] of T) { const p = W[i], q = W[j], r = W[m], y = (q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]); if (y >= 0) this.tria(i0 + i, i0 + j, i0 + m); else this.tria(i0 + i, i0 + m, i0 + j); }
  }
  /** Techo o suelo llano. */
  plano(W, esc, k, co) { const S = W.map(p => new THREE.Vector2(p[0] - W[0][0], p[2] - W[0][2])), T = THREE.ShapeUtils.triangulateShape(S, []); this.sitio(W.length, T.length * 3); const i0 = this.n; W.forEach((p, i) => this.vert(p[0], p[1], p[2], 0, 1, 0, S[i].x / esc, S[i].y / esc, co, k)); for (const [i, j, m] of T) { const p = W[i], q = W[j], r = W[m], y = (q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]); if (y >= 0) this.tria(i0 + i, i0 + j, i0 + m); else this.tria(i0 + i, i0 + m, i0 + j); } }
  /** Moldura pegada a una pared, de `a` a `b`: frente, canto de arriba y canto de abajo. */
  liston(a, b, nx, nz, alto, fondo, co) { const f = (p, y, o) => [p[0] + nx * o, p[1] + y, p[2] + nz * o], os = co.map(v => v * .55); this.quad(f(a, 0, fondo), f(b, 0, fondo), f(b, alto, fondo), f(a, alto, fondo), [0, .3, .5, .32], 31, co); this.quad(f(a, alto, fondo), f(b, alto, fondo), f(b, alto, 0), f(a, alto, 0), [0, .3, .5, .32], 31, co); this.quad(f(a, 0, 0), f(b, 0, 0), f(b, 0, fondo), f(a, 0, fondo), [0, .3, .5, .32], 31, os); }
  /** Bajante u otro listón de pie: frente y los dos costados. */
  liston3(p, w, h, nx, nz, ux, uz, co) { const f = (s, y, o) => [p[0] + ux * s + nx * o, p[1] + y, p[2] + uz * s + nz * o], u = [0, .3, .02, .32], c2 = co.map(v => v * .7); this.quad(f(0, 0, w), f(w, 0, w), f(w, h, w), f(0, h, w), u, 31, co); this.quad(f(0, 0, 0), f(0, 0, w), f(0, h, w), f(0, h, 0), u, 31, c2); this.quad(f(w, 0, w), f(w, 0, 0), f(w, h, 0), f(w, h, w), u, 31, c2); }
  /** Cara orientada hacia fuera de un centro. */
  fuera(o, a, b, c, d, uv, k, co, pie) { const x1 = c[0] - a[0], y1 = c[1] - a[1], z1 = c[2] - a[2], x2 = d[0] - b[0], y2 = d[1] - b[1], z2 = d[2] - b[2], v = (y1 * z2 - z1 * y2) * ((a[0] + c[0]) / 2 - o[0]) + (z1 * x2 - x1 * z2) * ((a[1] + c[1]) / 2 - o[1]) + (x1 * y2 - y1 * x2) * ((a[2] + c[2]) / 2 - o[2]); if (v >= 0) this.quad(a, b, c, d, uv, k, co, pie); else this.quad(b, a, d, c, uv, k, co, pie); }
  /** Caja de pie, girada `an` alrededor de la vertical (como en three). Medios lados `sx`, `sz`. */
  caja(x, z, an, sx, sz, y0, y1, k, co, ct = co, esc = 4) { const c = Math.cos(an), s = Math.sin(an), e = (a, b, y) => [x + a * c + b * s, y, z - a * s + b * c], K = [[-sx, sz], [sx, sz], [sx, -sz], [-sx, -sz]]; for (let i = 0; i < 4; i++) { const p = K[i], q = K[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]); this.quad(e(p[0], p[1], y0), e(q[0], q[1], y0), e(q[0], q[1], y1), e(p[0], p[1], y1), [0, 0, l / esc, (y1 - y0) / esc], k, co); } this.quad(...K.map(p => e(p[0], p[1], y1)), [0, 0, 2 * sx / esc, 2 * sz / esc], k, ct); }
  /** Barra fina entre dos puntos, de medio grueso `g`. */
  barra(a, b, g, co) { let x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2]; const l = Math.hypot(x, y, z); if (l < 1e-4) return; x /= l; y /= l; z /= l; const v = Math.abs(y) > .9 ? [1, 0, 0] : [0, 1, 0]; let px = y * v[2] - z * v[1], py = z * v[0] - x * v[2], pz = x * v[1] - y * v[0]; const m = Math.hypot(px, py, pz) || 1; px /= m; py /= m; pz /= m; const qx = y * pz - z * py, qy = z * px - x * pz, qz = x * py - y * px, e = (p, s, t) => [p[0] + (px * s + qx * t) * g, p[1] + (py * s + qy * t) * g, p[2] + (pz * s + qz * t) * g], K = [[-1, -1], [1, -1], [1, 1], [-1, 1]], o = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; for (let i = 0; i < 4; i++) { const [s, t] = K[i], [u, w] = K[(i + 1) % 4]; this.fuera(o, e(a, s, t), e(a, u, w), e(b, u, w), e(b, s, t), [0, .3, .05, .32], 31, co); } }
  /** Bloque recto en un eje propio: F(s, d, y) da el punto. */
  losa(F, s0, s1, d0, d1, y0, y1, k, ct, co, esc = 4) { const o = F((s0 + s1) / 2, (d0 + d1) / 2, (y0 + y1) / 2), L = Math.abs(s1 - s0) / esc, W = Math.abs(d1 - d0) / esc, H = Math.abs(y1 - y0) / esc, f = (a, b, c, d, u, v, x) => this.fuera(o, a, b, c, d, [0, 0, u, v], k, x), p = (i, j, m) => F(i ? s1 : s0, j ? d1 : d0, m ? y1 : y0); f(p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1), L, W, ct); f(p(0, 0, 0), p(1, 0, 0), p(1, 1, 0), p(0, 1, 0), L, W, co.map(v => v * .7)); f(p(0, 0, 0), p(1, 0, 0), p(1, 0, 1), p(0, 0, 1), L, H, co); f(p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1), L, H, co); f(p(0, 0, 0), p(0, 1, 0), p(0, 1, 1), p(0, 0, 1), W, H, co); f(p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1), W, H, co); }
  geo() {
    const g = new THREE.BufferGeometry(), n = this.n, a = (A, k, q) => new THREE.BufferAttribute(A.slice(0, n * k), k, q); g.setAttribute('position', a(this.P, 3)); g.setAttribute('normal', a(this.N, 4, true)); g.setAttribute('uv', a(this.U, 2)); g.setAttribute('color', a(this.C, 4, true)); g.setAttribute('capa', a(this.K, 4));
    g.setIndex(new THREE.BufferAttribute(n > 65535 ? this.I.slice(0, this.m) : new Uint16Array(this.I.subarray(0, this.m)), 1)); g.computeBoundingSphere(); return g;
  }
  malla(mat, sombra = true) { const m = new THREE.Mesh(this.geo(), mat); m.castShadow = sombra; return m; }
}

/** Reparte las caras por cuadros del plano. */
export class Zonas {
  constructor() { this.Z = new Map(); }
  en(x, z) { const k = Math.floor(x / ZONA) + ',' + Math.floor(z / ZONA); let p = this.Z.get(k); if (!p) this.Z.set(k, p = new Pila()); return p; }
  mallas(grupo, mat, suelta) { let v = 0, t = 0; for (const p of this.Z.values()) { if (!p.m) continue; const m = p.malla(mat); m.renderOrder = 1; grupo.add(m); suelta.push(m.geometry); v += p.n; t += p.m / 3; } this.Z.clear(); grupo.userData.vertices = v; grupo.userData.caras = t; }
}

/** Coche aparcado cualquiera, sin marca: 4,2 × 1,78 × 1,46 m, mirando hacia +z. Lo blanco toma el color de cada uno. */
export function coche() {
  const P = [], C = [], I = [], W = [1, 1, 1], V = [.030, .040, .050], N = [.018, .018, .02], G = [.50, .50, .52], cara = (L, c, r) => { if (r) L = L.slice().reverse(); const b = P.length / 3; for (const p of L) { P.push(...p); C.push(...c); } for (let i = 2; i < L.length; i++) I.push(b, b + i - 1, b + i); }, par = (L, c, r) => { cara(L, c, r); cara(L.map(p => [-p[0], p[1], p[2]]), c, !r); };
  // carrocería: cortes de atrás adelante, redondeados arriba, con la luz suave
  const E = [[-2.10, .72, .42, .62, .68], [-2.03, .82, .32, .80, .92], [-1.78, .875, .26, .88, .985], [-1.0, .89, .22, .90, .97], [0, .89, .22, .89, .94], [.95, .885, .22, .86, .925], [1.5, .87, .24, .79, .865], [1.93, .81, .28, .68, .755], [2.10, .70, .36, .56, .60]], b0 = P.length / 3, M = 11; for (const [z, w, a, h, t] of E) { const q = [[w * .88, a], [w, a + .13], [w, h - .10], [w * .955, h], [w * .74, t - .012], [0, t]]; for (const [x, y] of [...q, ...q.slice(0, 5).reverse().map(([x, y]) => [-x, y])]) { P.push(x, y, z); C.push(1, 1, 1); } }
  for (let i = 0; i + 1 < E.length; i++) for (let j = 0; j + 1 < M; j++) { const a = b0 + i * M + j, b = a + M; I.push(a, b, b + 1, a, b + 1, a + 1); } for (const i of [0, E.length - 1]) { const a = b0 + i * M; for (let j = 1; j + 1 < M; j++) i ? I.push(a, a + j + 1, a + j) : I.push(a, a + j, a + j + 1); }
  // cabina: lunas oscuras, techo y montantes del color del coche
  const yb = .915, yr = 1.385, xb = .785, xr = .60, T = [[-xr, yr, -1.22], [0, yr + .055, -1.16], [xr, yr, -1.22], [xr, yr + .015, -.5], [0, yr + .075, -.5], [-xr, yr + .015, -.5], [xr, yr, .20], [0, yr + .05, .24], [-xr, yr, .20]]; { const b = P.length / 3; for (const p of T) { P.push(...p); C.push(1, 1, 1); } for (const [a, c, d, e] of [[0, 5, 4, 1], [1, 4, 3, 2], [5, 8, 7, 4], [4, 7, 6, 3]]) I.push(b + a, b + c, b + d, b + a, b + d, b + e); }
  cara([[-xb + .05, yb, 1.06], [xb - .05, yb, 1.06], [xr - .02, yr, .20], [0, yr + .05, .24], [-xr + .02, yr, .20]], V); cara([[xb - .06, yb + .05, -1.86], [-xb + .06, yb + .05, -1.86], [-xr + .03, yr, -1.22], [0, yr + .055, -1.16], [xr - .03, yr, -1.22]], V);
  const lat = (z, t) => [xb + (xr - xb) * t + .004, yb - .02 + (yr - yb + .02) * t, z]; par([lat(1.10, 0), lat(-1.88, 0), lat(-1.24, 1), lat(.22, 1)], W); const vid = (a, b, c, d) => par([[xb + .010, yb + .03, a], [xb + .010, yb + .03, b], [xr + .020, yr - .03, c], [xr + .020, yr - .03, d]], V); vid(.90, -.30, -.30, .16); vid(-.38, -1.42, -1.10, -.38); par([lat(1.10, 0), lat(.22, 1), [xr - .02, yr, .20], [xb - .05, yb, 1.06]], W); par([lat(-1.88, 0), [xb - .06, yb + .05, -1.86], [xr - .03, yr, -1.22], lat(-1.24, 1)], W);
  // ruedas, faros, pilotos, parrilla, matrícula, espejos y junta de las puertas
  for (const z of [-1.28, 1.30]) { const D = (R, x, c, n = 14) => { const L = []; for (let i = 0; i < n; i++) { const t = i / n * 6.2832; L.push([x, .325 + Math.sin(t) * R, z + Math.cos(t) * R]); } par(L, c, 1); }; D(.385, .893, N); D(.325, .905, [.035, .035, .038]); D(.215, .912, G, 10); D(.07, .916, [.16, .16, .17], 6); }
  par([[.46, .60, 2.065], [.76, .60, 1.96], [.78, .72, 1.86], [.48, .73, 1.955]], [1.9, 1.9, 1.8]); par([[.80, .64, -2.045], [.52, .64, -2.085], [.52, .80, -2.05], [.80, .80, -2.005]], [.95, .03, .03]); cara([[-.42, .42, 2.104], [.42, .42, 2.104], [.40, .54, 2.105], [-.40, .54, 2.105]], N); cara([[-.26, .34, 2.108], [.26, .34, 2.108], [.26, .42, 2.110], [-.26, .42, 2.110]], [.8, .8, .78]); cara([[.26, .52, -2.105], [-.26, .52, -2.105], [-.26, .62, -2.108], [.26, .62, -2.108]], [.8, .8, .78]);
  par([[.80, .94, .82], [.98, .95, .80], [.98, 1.06, .78], [.80, 1.05, .80]], W); par([[.98, .95, .80], [.98, .95, .72], [.98, 1.06, .70], [.98, 1.06, .78]], W); for (const z of [.96, -.34, -1.0]) par([[.8945, .30, z], [.8945, .30, z - .014], [.892, .84, z - .014], [.892, .84, z]], N); par([[.896, .27, 1.0], [.896, .27, -1.0], [.899, .34, -1.0], [.899, .34, 1.0]], N);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
