// La repetición: las mejores vueltas de todos a la vez, como si hubieran corrido juntos, con cámaras de televisión.
import * as THREE from 'three';
import { sampleAt, locate, hueco, estorba } from './track.js';
import { HC } from './medidas.js';
import { E } from './fuerzas.js';
const cl = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k, sv = (dt, k) => 1 - Math.exp(-dt * k), V = () => new THREE.Vector3();
const PRE = 1.5, COLA = 2.4; // segundos parados en la salida y rodando tras la meta
const l = V(), u = V(), f = V(), a = V(), b = V(), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), Q = hueco(), W = hueco(), pt = [0, 0, 0];

/** Alarga la vuelta un poco más allá de la meta, frenando, para que el coche no se quede clavado en la línea. */
function cola(g, tr) {
  const n = g.length, o = g.slice(); if (n < 3) return o; const p = g[n - 1], r = g[n - 2]; let v = Math.hypot(p[0] - r[0], p[1] - r[1], p[2] - r[2]) * 30, i = 0, m = 1e18;
  for (let k = 0; k < tr.N; k += 3) { const c = tr.pts[k].p, d = (c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 + (c[2] - p[2]) ** 2; if (d < m) { m = d; i = k; } } pt[0] = p[0]; pt[1] = p[1]; pt[2] = p[2]; const L = locate(tr, pt, i, W), d = cl(L.d, -8, 8); let s = L.s;
  for (let k = 0; k < COLA * 30; k++) { v = Math.max(0, v - 1.5); s += v / 30; const q = sampleAt(tr, s, Q); u.fromArray(q.up); f.fromArray(q.t); l.crossVectors(u, f); q4.setFromRotationMatrix(m4.makeBasis(l, u, f)); o.push([q.p[0] + q.r[0] * d + q.up[0] * HC, q.p[1] + q.r[1] * d + q.up[1] * HC, q.p[2] + q.r[2] * d + q.up[2] * HC, q4.x, q4.y, q4.z, q4.w]); } return o;
}

export class Repeticion {
  constructor() { this.L = []; this.on = false; this.t = 0; this.pos = V(); this.q = new THREE.Quaternion(); this.v = 0; this.n = [0, 1, 0]; this.corte = 0; this.toma = null; this.cam = { p: V(), m: V(), fov: 40 }; }
  /** `vueltas`: [{ g, t, color, num, nombre }] de la mejor a la peor. La primera la lleva el coche bueno. */
  pon(vueltas, tr) {
    const n = vueltas.length; this.tr = tr; this.L = vueltas.map((v, k) => {
      // parrilla: al empezar se colocan en filas y se van juntando a su trazada de verdad en los primeros metros
      const fila = Math.floor(k / 6), enFila = Math.min(6, n - fila * 6), lado = n < 2 ? 0 : ((k % 6) - (enFila - 1) / 2) * 3 * (k % 2 ? 1 : 1), g = cola(v.g, tr), G = g.length, N = Math.min(G, 105); for (let i = 0; i < N; i++) { const e = 1 - i / N, w = e * e * (3 - 2 * e), o = g[i], s = tr.s0 ?? 6, q = sampleAt(tr, s, Q), x = lado * w, y = fila * 7 * w; g[i] = [o[0] + q.r[0] * x - q.t[0] * y, o[1] + q.r[1] * x - q.t[1] * y, o[2] + q.r[2] * x - q.t[2] * y, o[3], o[4], o[5], o[6]]; }
      return { ...v, g, i: 0, s: 0, sin: k === 0 };
    });
    this.dura = Math.max(...vueltas.map(v => v.t)) + COLA; this.on = n > 0; this.empieza(); return this.on;
  }
  empieza() { this.t = -PRE; this.toma = null; this.corte = 0; this.orden = 0; for (const x of this.L) { x.i = 0; x.s = 0; } }
  quita() { this.on = false; this.L = []; }
  /** Avanza el tiempo. Devuelve true cuando toca volver a empezar. */
  paso(dt) {
    this.t += dt; const g = this.L[0].g, x = cl(this.t, 0, (g.length - 1.01) / 30) * 30, i = Math.floor(x), k = x - i, p = g[i], r = g[i + 1]; this.pos.set(lerp(p[0], r[0], k), lerp(p[1], r[1], k), lerp(p[2], r[2], k)); this.q.set(p[3], p[4], p[5], p[6]).slerp(q4.set(r[3], r[4], r[5], r[6]), k); this.v = this.t > 0 ? Math.hypot(r[0] - p[0], r[1] - p[1], r[2] - p[2]) * 30 : 0; if (this.v > 160) this.v = 0;
    // quién va delante en este momento
    let s = -1; for (const z of this.L) { const w = z.g[Math.min(z.g.length - 1, Math.max(0, Math.floor(this.t * 30)))]; pt[0] = w[0]; pt[1] = w[1]; pt[2] = w[2]; const c = this.tr.pts[z.i].p; if ((c[0] - pt[0]) ** 2 + (c[1] - pt[1]) ** 2 + (c[2] - pt[2]) ** 2 > 2500) z.i = this.busca(pt, z.i); const o = locate(this.tr, pt, z.i, W); z.i = o.i; z.s = o.s; if (z === this.L[0]) { this.n[0] = o.n[0]; this.n[1] = o.n[1]; this.n[2] = o.n[2]; } if (o.s > s && this.t < z.t + .4) { s = o.s; this.lider = z; } } if (!this.lider) this.lider = this.L[0];
    return this.t > this.dura;
  }
  busca(p, i0) { let m = 1e18, k = i0; for (let i = 0; i < this.tr.N; i += 4) { const c = this.tr.pts[i].p, d = (c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 + (c[2] - p[2]) ** 2; if (d < m) { m = d; k = i; } } return k; }
  /** Marcha y vueltas del motor que corresponden a la velocidad, para el sonido. */
  motor() { let m = 1; while (m < 5 && this.v * E.rel[m] > .95 * E.rpm) m++; return { marcha: m, rpm: cl(this.v * E.rel[m] / E.rpm, .1, 1) }; }

  // ---------- cámaras ----------
  donde(t, v) { const g = this.lider.g, x = cl(t * 30, 0, g.length - 1.01), i = Math.floor(x), k = x - i; return v.set(lerp(g[i][0], g[i + 1][0], k), lerp(g[i][1], g[i + 1][1], k), lerp(g[i][2], g[i + 1][2], k)); }
  /** Sitio fijo junto a la pista a la altura `s`, o null si no cabe. */
  tripode(s, piso, { lado, fuera = 4, alto = 3.6 }) {
    const { tr } = this, q = sampleAt(tr, s, Q), HALF = q.w; if (tr.calle) { const d = lado * Math.max(.4, HALF - .45), h = Math.min(alto, 4.2); return V().set(q.p[0] + q.r[0] * d, q.p[1] + q.r[1] * d + h, q.p[2] + q.r[2] * d); } /* en la calle, sobre la propia valla: nunca dentro de una casa */ for (const [sg, d, h] of [[lado, fuera, alto], [-lado, fuera, alto], [lado, fuera + 6, alto + 5], [-lado, fuera + 6, alto + 5]]) { const x = q.p[0] + q.r[0] * sg * (HALF + d), z = q.p[2] + q.r[2] * sg * (HALF + d), y = q.p[1] + q.r[1] * sg * (HALF + d) + h; if (y < piso(x, z) + 1.6 || estorba(tr, x, z, y - 3, y + 3, s, HALF + 3, 60)) continue; return V().set(x, y, z); } return null;
  }
  /** Elige la toma siguiente según lo que viene por delante. */
  elige(piso) {
    const { tr } = this, s = this.lider.s, v = Math.max(30, this.v), fin = tr.abierta ? tr.meta + 60 : tr.length, mira = (de, a, k) => { for (let x = de; x < a; x += 6) { const q = sampleAt(tr, x, Q); if (q[k]) return x; } return -1; }, n = this.orden++;
    if (this.t < 0) { const p = this.tripode((tr.s0 ?? 6) + 24, piso, { lado: 1, fuera: -5.5, alto: 1.5 }); return { k: 'fija', p: p || V().copy(this.pos).add(a.set(4, 3, 9)), hasta: 1.7, zoom: 9 }; }
    const L = mira(s + 8, s + v * 2.4, 'loop'); if (L > 0) { let e = L; while (e < fin && sampleAt(tr, e, Q).loop) e += 4; const o = sampleAt(tr, Math.max(2, L - 40), Q), z = sampleAt(tr, e + 4, W), sale = (z.p[0] - o.p[0]) * o.r[0] + (z.p[2] - o.p[2]) * o.r[2], d = -Math.sign(sale || 1) * 7; return { k: 'fija', p: V().set(o.p[0] + o.r[0] * d, o.p[1] + 6.5, o.p[2] + o.r[2] * d), s: e + 26, zoom: 27 }; } // de frente: se ve el coche subir, pasar por arriba y salir
    const G = mira(s + 10, s + v * 2.2, 'gap'); if (G > 0) { const p = this.tripode(G + 34, piso, { lado: n % 2 ? 1 : -1, fuera: 3, alto: 2.2 }); if (p) return { k: 'fija', p, s: G + 95, zoom: 11 }; }
    const c = ['fija', 'heli', 'delante', 'fija', 'heli', 'baja'][n % 6]; if (c === 'heli' || c === 'delante') return { k: c, dura: c === 'heli' ? 4.4 : 3.2 };
    let sc = Math.min(fin - 4, s + cl(v * 1.35, 45, 120)); for (const x of [...tr.cps, tr.meta ?? 1e9]) if (sc > x - 14 && sc < x + 34) sc = x - 16; const q = sampleAt(tr, sc, Q), p = this.tripode(sc, piso, { lado: Math.abs(q.kr) > .002 ? -Math.sign(q.kr) : n % 2 ? 1 : -1, fuera: c === 'baja' ? -1.5 : 4, alto: c === 'baja' ? 1 : 5 }); return p ? { k: 'fija', p, s: sc + 42, zoom: c === 'baja' ? 8 : 10 } : { k: 'heli', dura: 3.6 };
  }
  /** Mueve la cámara. `c`: la de three; `piso(x, z)`: altura por debajo de la que no puede estar. */
  camara(c, dt, piso) {
    const T = this.cam; let x = this.toma; this.corte += dt; const acaba = !x || x.hasta !== undefined && this.t > x.hasta || x.s !== undefined && this.lider.s > x.s || x.dura && this.corte > x.dura || this.corte > 7 || x.quien !== this.lider && this.corte > 1.2 && x.k !== 'fija'; let salto = false;
    if (acaba && (!x || this.t < this.dura - COLA - .3 || this.lider.s < 5)) { x = this.toma = this.elige(piso); x.quien = this.lider; this.corte = 0; salto = true; }
    this.donde(this.t, a); this.donde(this.t + .12, b); const s = this.lider.s, vert = c.aspect < 1; let fov = 40;
    if (x.k === 'fija') { T.p.copy(x.p); b.y += .4; const d = T.p.distanceTo(b); fov = cl(Math.atan(x.zoom / d) * 114.6, 15, 62); if (salto) T.m.copy(b); else T.m.lerp(b, sv(dt, 13)); }
    else if (x.k === 'heli') { let z = s; for (const y of this.L) if (y.s > s - 48 && y.s < z) z = y.s; const o = sampleAt(this.tr, Math.max(0, z - 17), Q); f.fromArray(o.p); l.fromArray(o.r); const ca = this.tr.calle; f.addScaledVector(l, Math.sin(this.t * .7) * (ca ? Math.max(0, o.w - 1.2) : 7)); f.y = ca ? o.p[1] + 4.3 : Math.max(o.p[1] + 7.5, piso(f.x, f.z) + 5); const h = sampleAt(this.tr, Math.min(this.tr.length - 1, s + 12), Q); b.set(h.p[0], h.p[1] + 1, h.p[2]).lerp(a, .5); if (salto) { T.p.copy(f); T.m.copy(b); } else { T.p.lerp(f, sv(dt, 4)); T.m.lerp(b, sv(dt, 7)); } if (!ca) T.p.y = Math.max(T.p.y, piso(T.p.x, T.p.z) + 4); fov = ca ? 56 : 50; }
    else { const o = sampleAt(this.tr, s + 10, Q); f.fromArray(o.p); l.fromArray(o.r); u.fromArray(o.up); f.addScaledVector(l, Math.min(3.4, o.w - .7)).addScaledVector(u, 1.9); b.copy(a).addScaledVector(u, .3); if (salto) { T.p.copy(f); T.m.copy(b); } else { T.p.lerp(f, sv(dt, 16)); T.m.lerp(b, sv(dt, 16)); } fov = 50; }
    if (vert) fov = Math.min(78, fov * 1.6); T.fov = salto ? fov : T.fov + (fov - T.fov) * sv(dt, 4); c.position.copy(T.p); c.up.set(0, 1, 0); if (x.k === 'delante') c.up.copy(u); const w = .0035; c.lookAt(b.copy(T.m).add(f.set(Math.sin(this.t * 1.7), Math.sin(this.t * 2.3 + 1), 0).multiplyScalar(w * T.p.distanceTo(T.m)))); if (Math.abs(c.fov - T.fov) > .02) { c.fov = T.fov; c.updateProjectionMatrix(); }
  }
}
