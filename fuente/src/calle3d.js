// Las calles de verdad, metro a metro: cada franja con su suelo, lo pintado en él, las vallas que cierran el recorrido y los arcos.
// En los datos de la ciudad, `d` es la distancia al eje hacia la izquierda de la marcha y `s`, los metros recorridos.
import * as THREE from 'three';
import { materia, lienzo } from './pintura.js';
import { SUELO, FACH, suelos, fachadas } from './capas.js';
import { Pila, lin, b16 } from './pila.js';
import { sampleAt } from './track.js';

const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, CALZ = new Set([SUELO.asfalto, SUELO.asfalto2, SUELO.rojo]);
const vn = (x, y) => { const h = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };

/** Da el punto del mundo para (s, d). Cerca del eje manda la calle; lejos, el terreno. */
export function hazPunto(tr, alto) { const Q = {}; let q = null, us = NaN; const o = sampleAt(tr, 0); void Q; return (s, d, y = 0) => { if (s !== us) { q = sampleAt(tr, cl(s, 0, tr.length - .01), o); us = s; } const x = q.p[0] - q.r[0] * d, z = q.p[2] - q.r[2] * d, a = Math.abs(d) - q.w, f = a > .8 ? sm(.8, 9, a) : 0; return [x, (f ? q.p[1] * (1 - f) + (alto(x, z) + .17) * f : q.p[1]) + y, z]; }; }

/** Qué suelo se pisa: devuelve (s, d a la derecha de la marcha) → número de suelo. */
export function hazFirme() {
  const a = b16(window.CIUDAD.franjas), R = []; let p = 1; for (let r = 0; r < a[0]; r++) { const nc = a[p++], nk = a[p++], c = p; p += nc; R.push([a[p] / 10, a[p + (nk - 1) * (nc + 2)] / 10, nc, nk, c, p]); p += nk * (nc + 2); } let k = 0;
  return (s, d) => { if (!(s >= R[k][0] && s <= R[k][1])) { let i = 0, j = R.length - 1; while (i < j) { const m = (i + j + 1) >> 1; if (R[m][0] > s) j = m - 1; else i = m; } k = i; } const [, , nc, nk, c, q] = R[k], w = nc + 2; let i = 0; while (i < nk - 2 && a[q + (i + 1) * w] / 10 < s) i++; const o = q + i * w, s0 = a[o] / 10, s1 = a[o + w] / 10, t = cl((s - s0) / (s1 - s0 || 1)), x = -d * 100; for (let j = 0; j < nc; j++) if (x >= a[o + 2 + j] * (1 - t) + a[o + w + 2 + j] * t) return a[c + j]; return a[c + nc - 1]; };
}
/** Lo que traquetea cada suelo, de 0 (asfalto) a 1 (adoquín grande). */
export const TRAQUETEO = { [SUELO.adoquin]: 1, [SUELO.adoquinChico]: .8, [SUELO.rodera]: .8, [SUELO.bloque]: .35, [SUELO.losa]: .35, [SUELO.losaLarga]: .3, [SUELO.acera]: .2, [SUELO.claro]: .15 };

const dibujaSenal = () => lienzo(256, 128, (g, w, h) => { g.fillStyle = '#f4f3ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#c4202c'; for (const x of [-36, 58, 152, 246]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 46, 0); g.lineTo(x + 92, h / 2); g.lineTo(x + 46, h); g.lineTo(x, h); g.lineTo(x + 46, h / 2); g.fill(); } g.strokeStyle = '#c4202c'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); }, { rep: false });
const dibujaPictos = () => lienzo(512, 256, (g, w, h) => { // BUS y bicicleta, estirados en el sentido de la marcha
  g.clearRect(0, 0, w, h); g.fillStyle = g.strokeStyle = 'rgba(242,242,238,.94)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(128, 128); g.scale(1, 1.9); g.font = '900 104px Arial,sans-serif'; g.fillText('BUS', 0, 6, 236); g.restore();
  g.save(); g.translate(384, 138); g.scale(1, 1.25); g.lineWidth = 10; for (const x of [-58, 58]) { g.beginPath(); g.arc(x, 26, 38, 0, 6.3); g.stroke(); } g.beginPath(); g.moveTo(-58, 26); g.lineTo(-24, -34); g.lineTo(38, -34); g.lineTo(0, 26); g.lineTo(-58, 26); g.moveTo(0, 26); g.lineTo(-30, -50); g.moveTo(-46, -50); g.lineTo(-14, -50); g.moveTo(58, 26); g.lineTo(34, -56); g.lineTo(56, -62); g.stroke(); g.restore();
}, { rep: false });
/** Pancarta de los arcos: el nombre, bien grande, sobre lona. */
function pancarta(texto, c, asp, cuadros) {
  const W = 1024, H = Math.round(W / asp); return lienzo(W, H, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, c[0]); q.addColorStop(1, c[1]); g.fillStyle = q; g.fillRect(0, 0, w, h); let m = h * .18; g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(0, 0, w, h * .07); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, h * .93, w, h * .07);
    if (cuadros) { const n = 4, l = h / n; for (let i = 0; i < 3; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? '#fff' : '#14161c'; g.fillRect(i * l, j * l, l, l); g.fillRect(w - (i + 1) * l, j * l, l, l); } m = l * 3.4; }
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let t = h * .72; g.font = `italic 900 ${t}px "Arial Black",Arial,sans-serif`; const a = g.measureText(texto).width, hueco = w - 2 * m; if (a > hueco) { t *= hueco / a; g.font = `italic 900 ${t}px "Arial Black",Arial,sans-serif`; } g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 8; g.shadowOffsetY = 4; g.fillText(texto, w / 2, h / 2 + t * .06);
  }, { rep: false });
}

export function hazCalle(tr, T, alto) {
  const D = window.CIUDAD, grupo = new THREE.Group(), suelta = [], { pts, N } = tr, pt = hazPunto(tr, alto), paso = tr.length / N, SU = suelos(), FA = fachadas();
  const pon = (P, mat, o = {}) => { if (!P.m) return; const m = P.malla(mat, !!o.sombra); m.renderOrder = o.orden || 0; grupo.add(m); suelta.push(m.geometry, mat); return m; };
  // trozos de unos 150 m, para no dibujar los que quedan detrás
  const TR = 150, trozos = () => { const M = new Map(); return { en(s) { const k = Math.floor(s / TR); let p = M.get(k); if (!p) M.set(k, p = new Pila()); return p; }, pon(mat, o) { for (const p of M.values()) { const m = p.malla(mat, !!o?.sombra); m.renderOrder = o?.orden || 0; grupo.add(m); suelta.push(m.geometry); } suelta.push(mat); } }; };
  // cortes de la calle: en cada muestra donde gira o cambia de altura y, en lo recto, uno de cada tres
  const corte = new Uint8Array(N + 1); { let u = -9; for (let i = 0; i < N; i++) { const q = pts[i], f = Math.abs(q.kr) > .006 || Math.abs(q.ku) > .0025 || Math.abs(q.dw) > .04; if (f || i - u >= 3 || !i) { corte[i] = 1; u = i; } } corte[N] = 1; }

  // ---------- suelo ----------
  const S = trozos(), a = b16(D.franjas), tono = (s, d, c) => { const v = .95 + .075 * vn(s * .06 + c * 7, d * .35 + 40) + .03 * vn(s * .7, d * 1.3); const t = CALZ.has(c) && D.tinte ? Math.pow(D.tinte[Math.min(D.tinte.length - 1, s / 12 | 0)] * (1 - s / 12 % 1) + D.tinte[Math.min(D.tinte.length - 1, (s / 12 | 0) + 1)] * (s / 12 % 1), 1.6) : c === SUELO.pintura || c === SUELO.cesped ? 1 : .89; return [v * t, v * .995 * t, v * .985 * t]; }; let p = 1;
  for (let r = 0; r < a[0]; r++) {
    const nc = a[p++], nk = a[p++], C = a.subarray(p, p += nc), w = nc + 2, K = a.subarray(p, p += nk * w), sk = i => K[i * w] / 10, s0 = sk(0), s1 = sk(nk - 1), X = []; for (let i = 0; i < nk; i++) X.push(sk(i)); for (let i = Math.ceil(s0 / paso); i * paso < s1; i++) if (corte[i]) X.push(i * paso); X.sort((x, y) => x - y);
    const Y = [s0]; for (const x of X) if (x - Y.at(-1) > .14 && s1 - x > .14) Y.push(x); if (s1 > s0) Y.push(s1); let k = 0, giro = null; const F = []; // cortes: el primero y el último, siempre, para que no quede ni una rendija entre tramos
    for (const s of Y) {
      while (k < nk - 2 && sk(k + 1) < s) k++; const sa = sk(k), sb = sk(k + 1), t = nk > 1 ? cl((s - sa) / (sb - sa || 1)) : 0, L = []; for (let j = 0; j <= nc; j++) L.push((K[k * w + 1 + j] * (1 - t) + K[(k + 1) * w + 1 + j] * t) / 100);
      const q = sampleAt(tr, cl(s, 0, tr.length - .01)), cerr = Math.abs(q.kr) > 1 / 48; if (cerr) giro ||= { x: q.p[0], z: q.p[2], tx: q.t[0], tz: q.t[2], rx: q.r[0], rz: q.r[2], s }; else giro = null; F.push([s, L, giro]); // en las curvas cerradas las losas no se abren en abanico: siguen como venían
    }
    for (let j = 0; j < nc; j++) {
      const c = C[j], bor = c === SUELO.bordillo, dcha = bor && CALZ.has(C[j - 1]); let M = null, b = -1, modo = null;
      const pone = (G, i, g) => { const [s, L] = F[i], d0 = L[j], d1 = L[j + 1], P = pt(s, d0), Q = pt(s, d1); G.sitio(2, 0); let u0 = bor ? dcha ? 0 : 1 : -d0 / 4, u1 = bor ? dcha ? 1 : 0 : -d1 / 4, v0 = s / 4, v1 = v0; if (g && !bor) { const f = p => [((p[0] - g.x) * g.rx + (p[2] - g.z) * g.rz) / 4, (g.s + (p[0] - g.x) * g.tx + (p[2] - g.z) * g.tz) / 4]; [u0, v0] = f(P); [u1, v1] = f(Q); } const n = G.vert(P[0], P[1], P[2], 0, 1, 0, u0, v0, tono(s, d0, c), c); G.vert(Q[0], Q[1], Q[2], 0, 1, 0, u1, v1, tono(s, d1, c), c); return n; };
      for (let i = 1; i < F.length; i++) { const G = S.en(Math.min(F[i - 1][0], s1 - .01)), g = F[i - 1][2] && F[i][2]; if (G !== M || g !== modo || i === 1) { M = G; modo = g; b = pone(M, i - 1, g); } const n = pone(M, i, g); if (F[i][1][j] - F[i][1][j + 1] > .004 || F[i - 1][1][j] - F[i - 1][1][j + 1] > .004) { M.sitio(0, 6); M.tria(b, b + 1, n + 1); M.tria(b, n + 1, n); } b = n; }
    }
  }
  S.pon(materia({ capas: SU, col: true, coche: true, brillo: [24, .16, .14] }));

  // ---------- lo pintado ----------
  const PI = trozos(), BL = [.92, .92, .90], NE = [.05, .05, .055], tira = (P, w, c = BL) => { // cinta de medio ancho w por los puntos (s, d) dados
    for (let i = 0; i + 1 < P.length; i++) { const [s, d] = P[i], [u, v] = P[i + 1], l = Math.hypot(u - s, v - d); if (l < .02) continue; const m = Math.max(1, Math.ceil(l / 2.2)), nx = -(v - d) / l * w, nd = (u - s) / l * w, M = PI.en(s); for (let k = 0; k < m; k++) { const f = k / m, g = (k + 1) / m, x0 = s + (u - s) * f, y0 = d + (v - d) * f, x1 = s + (u - s) * g, y1 = d + (v - d) * g, A = pt(x0 + nx, y0 + nd, .008), B = pt(x0 - nx, y0 - nd, .008), C = pt(x1 - nx, y1 - nd, .008), E = pt(x1 + nx, y1 + nd, .008); M.quad(A, B, C, E, [y0 / 4, x0 / 4, (y0 + 2 * w) / 4, x1 / 4], SUELO.pintura, c); } } };
  for (const [L, an, t, h] of D.marcas) { const P = []; for (let i = 0; i < L.length; i += 2) P.push([L[i] / 10, L[i + 1] / 100]); const w = an / 200; if (!t) { tira(P, w); continue; } const T0 = t / 100, H0 = h / 100; let r = 0; for (let i = 0; i + 1 < P.length; i++) { const [s, d] = P[i], [u, v] = P[i + 1], l = Math.hypot(u - s, v - d); let x = -(r % (T0 + H0)); while (x < l) { const a0 = Math.max(0, x), a1 = Math.min(l, x + T0); if (a1 - a0 > .05) tira([[s + (u - s) * a0 / l, d + (v - d) * a0 / l], [s + (u - s) * a1 / l, d + (v - d) * a1 / l]], w); x += T0 + H0; } r += l; } }
  { const pol = (s, d, k, L) => { const V = L.map(([x, y]) => pt(s + k * y, d - k * x, .008)), M = PI.en(s); for (let i = 2; i < V.length; i++) M.tri(V[0], V[i - 1], V[i], [0, 0, .1, 0, .1, .1], SUELO.pintura, BL); }, re = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], fle = { r: [re(-.08, .08, 0, 1.7), re(-.08, .08, 1.7, 3.3), [[-.4, 3.3], [.4, 3.3], [0, 5]]] }, rama = (g, y, q) => { const m = L => L.map(([x, z]) => [x * g, z]), e = g > 0 ? L => m(L) : L => m(L).reverse(); return [e(re(0, .75, y, y + .3)), e([[.75, y - .55], [1.7, y + .15], [.75, y + .85]]), ...(q ? [re(-.08, .08, 0, y + .3)] : [])]; };
    fle.i = rama(-1, 2.6, 1); fle.d = rama(1, 2.6, 1); fle.ri = [...fle.r, ...rama(-1, 1.2)]; fle.rd = [...fle.r, ...rama(1, 1.2)]; for (const [s, d, k, t] of D.flechas) for (const L of fle[t] || fle.r) pol(s - k * 2.5, d, k, L);
    // salida y meta: dos filas de cuadros de lado a lado
    for (const [s, w] of [[tr.s0 + 3, sampleAt(tr, tr.s0 + 3).w], [tr.meta, sampleAt(tr, tr.meta).w]]) { const n = Math.round(2 * w / .55); for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) { const d0 = w - 2 * w * i / n, d1 = w - 2 * w * (i + 1) / n, s0 = s + j * .55; PI.en(s).quad(pt(s0, d0, .01), pt(s0, d1, .01), pt(s0 + .55, d1, .01), pt(s0 + .55, d0, .01), [0, 0, .13, .13], SUELO.pintura, (i + j) % 2 ? BL : NE); } } }
  PI.pon(materia({ capas: SU, col: true, coche: true, encima: 2, brillo: [30, .3, .2] }), { orden: 2 });
  { const t = dibujaPictos(), P = new Pila(), m = materia({ map: t, transparente: true, coche: true, encima: 3 }), q = (s, d, k, u, w, l) => { for (let i = 0; i < 2; i++) { const y0 = -l / 2 + l * i / 2, y1 = y0 + l / 2; P.quad(pt(s + k * y0, d + k * w / 2, .01), pt(s + k * y0, d - k * w / 2, .01), pt(s + k * y1, d - k * w / 2, .01), pt(s + k * y1, d + k * w / 2, .01), [u, 1 - i / 2, u + .5, .5 - i / 2], 0, [1, 1, 1]); } }; for (const [s, d, k] of D.bus) q(s, d, k, 0, 1.9, 2.6); for (const [s, d, k] of D.bici) q(s, d, k, .5, 1.15, 1.7); suelta.push(t); pon(P, m, { orden: 3 }); }

  // ---------- vallas: quitamiedos a tramos rojos y blancos y, donde se corta una calle, bloques rojos y blancos ----------
  const V = trozos(), PO = [.40, .41, .43], ROJ = lin('#c5262e'), BLA = [.86, .86, .84], w = s => sampleAt(tr, s).w, PF = [[.07, .40], [0, .49], [.07, .59], [0, .69], [.07, .79]];
  for (const g of [1, -1]) {
    const Bq = D.bloques[g > 0 ? 0 : 1], esB = s => Bq.some(([x, y]) => s >= x && s < y); let ant = null, up = -9;
    for (let i = 0; i <= N; i++) { if (!corte[i] && i < N) continue; const s = Math.min(i * paso, tr.length - .02), W = w(s), M = V.en(s); if (ant && !esB((s + ant[0]) / 2)) { const [s0, W0, M0] = ant;
      // a tramos rojos y blancos de 2 m, para que se vea dónde está sobre el asfalto y la acera
      for (let a = s0; a < s - .001;) { const b = Math.min(s, (Math.floor(a / 2 + 1e-6) + 1) * 2), Wa = W0 + (W - W0) * (a - s0) / (s - s0), Wb = W0 + (W - W0) * (b - s0) / (s - s0), col = Math.floor((a + b) / 4) & 1 ? BLA : ROJ;
        for (let k = 0; k + 1 < PF.length; k++) { const [o0, y0] = PF[k], [o1, y1] = PF[k + 1], A = pt(a, g * (Wa + o0), y0), B = pt(b, g * (Wb + o0), y0), C = pt(b, g * (Wb + o1), y1), E = pt(a, g * (Wa + o1), y1), l = k & 1 ? 1.06 : .84, c = col.map(v => v * l); if (g > 0) M0.quad(A, B, C, E, [0, .3, .5, .32], FACH.blanco, c, null, 1); else M0.quad(B, A, E, C, [0, .3, .5, .32], FACH.blanco, c, null, 1); }
        a = b; } } ant = [s, W, M]; }
    for (let s = 1.5; s < tr.length; s += 3) { if (esB(s)) continue; const W = w(s) + .09, M = V.en(s), f = (a, o, y) => pt(s + a, g * (W + o), y), h = .84; M.quad(...[f(-.05, 0, -.1), f(.05, 0, -.1), f(.05, 0, h), f(-.05, 0, h)].sort(() => 0), [0, .3, .02, .5], FACH.blanco, PO, null, 1); M.quad(f(-.05, 0, -.1), f(-.05, .12, -.1), f(-.05, .12, h), f(-.05, 0, h), [0, .3, .02, .5], FACH.blanco, PO, null, 1); }
    for (const [s0, s1] of Bq) { const n = Math.max(1, Math.round((s1 - s0) / 1.05)), l = (s1 - s0) / n; for (let i = 0; i < n; i++) { const a = s0 + i * l + .02, b = a + l - .04; if (b > tr.length) break; const Wa = w(a), Wb = w(b), M = V.en(a), c = (i & 1) ? ROJ : BLA, F = (u, o, y) => pt(u ? b : a, g * ((u ? Wb : Wa) + o), y), ce = F(0, .2, .4).map((v, k) => (v + F(1, .2, .4)[k]) / 2), os = c.map(v => v * .62), q = (P, x, y) => M.fuera(ce, ...P, [0, .3, .2, .5], FACH.blanco, x, y); q([F(0, 0, -.1), F(1, 0, -.1), F(1, 0, .24), F(0, 0, .24)], c, os); q([F(0, 0, .24), F(1, 0, .24), F(1, .13, .86), F(0, .13, .86)], c); q([F(0, .13, .86), F(1, .13, .86), F(1, .29, .86), F(0, .29, .86)], c); q([F(0, .42, -.1), F(1, .42, -.1), F(1, .29, .86), F(0, .29, .86)], c, os); q([F(1, 0, -.1), F(1, .42, -.1), F(1, .29, .86), F(1, .13, .86)], os); q([F(0, 0, -.1), F(0, .42, -.1), F(0, .29, .86), F(0, .13, .86)], os); } }
  }
  V.pon(materia({ capas: FA, col: true, coche: true, brillo: [46, .55, .25] }), { sombra: true });
  // paneles de curva, por fuera, sujetos a la valla
  { const P = new Pila(), t = dibujaSenal(); let u = -99; for (let i = 4; i < N - 4; i++) { const q = pts[i], k = q.kr; if (Math.abs(k) < 1 / 42 || q.s - u < 4.2) continue; u = q.s; const g = Math.sign(k), W = q.w + .1, f = (a, y) => pt(q.s + a, g * W, y), A = f(-.95, .88), B = f(.95, .88), C = f(.95, 1.72), E = f(-.95, 1.72); /* kr > 0 gira a la derecha: el lado de fuera es la izquierda, d > 0 */ P.quad(...(g > 0 ? [A, B, C, E] : [B, A, E, C]), g > 0 ? [0, 1, 1, 0] : [1, 1, 0, 0], 0, [1, 1, 1]); const o = (a, y) => pt(q.s + a, g * (W + .05), y); P.quad(...(g > 0 ? [o(.95, .88), o(-.95, .88), o(-.95, 1.72), o(.95, 1.72)] : [o(-.95, .88), o(.95, .88), o(.95, 1.72), o(-.95, 1.72)]), [.02, .02, .03, .03], 0, [.3, .3, .3]); } suelta.push(t); pon(P, materia({ map: t, col: true, brillo: [30, .2, .1], emite: .10 }), { sombra: true }); }

  // ---------- arcos: ligeros, por encima de todo lo que pasa ----------
  const AR = new Pila(), arco = (s, texto, c, cuadros) => { const q = sampleAt(tr, s), W = q.w + .42, ang = Math.atan2(q.t[0], q.t[2]), an = 2 * W, asp = cl(an / 1.55, 3.6, 7.2), h = an / asp, y0 = 5.1, G = [.16, .17, .19]; for (const g of [1, -1]) { const p = pt(s, g * W); AR.caja(p[0], p[2], ang, .14, .14, p[1] - .4, q.p[1] + y0 + h + .25, FACH.blanco, G); AR.caja(p[0], p[2], ang, .34, .34, p[1] - .4, p[1] + .3, FACH.hormigon, [.6, .6, .58]); }
    for (const y of [y0 - .1, y0 + h + .04]) AR.barra([...pt(s, W)].map((v, k) => k === 1 ? q.p[1] + y : v), [...pt(s, -W)].map((v, k) => k === 1 ? q.p[1] + y : v), .07, G); const t = pancarta(texto, c, asp, cuadros), P = new Pila(), f = (g, o, y) => { const b = pt(s + o, g * (W - .16)); return [b[0], q.p[1] + y, b[2]]; }; P.quad(f(1, -.1, y0), f(-1, -.1, y0), f(-1, -.1, y0 + h), f(1, -.1, y0 + h), [0, 1, 1, 0], 0, [1, 1, 1]); P.quad(f(-1, .1, y0), f(1, .1, y0), f(1, .1, y0 + h), f(-1, .1, y0 + h), [0, 1, 1, 0], 0, [1, 1, 1]); suelta.push(t); pon(P, materia({ map: t, solo: true, emite: .96 })); };
  arco(tr.s0 + 3, 'SALIDA', ['#b3202c', '#e2571f'], true); tr.cps.forEach((s, i) => arco(s, tr.nombres?.[i] || 'CONTROL ' + (i + 1), ['#0b4f8a', '#1390c4'])); arco(tr.meta, 'META', ['#171b26', '#3a4258'], true); pon(AR, materia({ capas: FA, col: true, brillo: [40, .4, .2] }), { sombra: true });
  return { grupo, suelta() { suelta.forEach(t => t.dispose()); } };
}
