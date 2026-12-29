// Cámaras: persecución, capó, escaparate (antes de salir), obra (sigue la construcción) y vista general del mapa.
import * as THREE from 'three';
import { sampleAt, hueco, locate, HALF } from './track.js';
import { HC } from './medidas.js';
const V = () => new THREE.Vector3(), cl = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k, sv = (dt, k) => 1 - Math.exp(-dt * k);
const fw = V(), up = V(), der = V(), ojo = V(), base = V(), tmp = V(), n = V(), vd = V(), W = hueco(), Q = hueco(), pt = [0, 0, 0];
export class Camara {
  constructor() { this.c = new THREE.PerspectiveCamera(62, 1, .4, 5200); this.d = new THREE.Vector3(0, 0, 1); this.u = new THREE.Vector3(0, 1, 0); this.p = V(); this.m = V(); this.dist = 6.3; this.lat = 0; this.modo = 0; this.fov = 0; this.snap = true; this.sac = 0; this.t = 0; this.ac = 0; this.v0 = 0; this.vu = 0; }
  aspecto(a) { this.c.aspect = a; this.c.updateProjectionMatrix(); }
  sacude(k) { this.sac = Math.max(this.sac, k); }
  abre(f, dt) { const c = this.c; if (this.snap || !dt) this.fov = f; else this.fov += (f - this.fov) * sv(dt, 5); if (Math.abs(c.fov - this.fov) > .02) { c.fov = this.fov; c.updateProjectionMatrix(); } }
  // panel a un lado: el coche se ve en el hueco libre
  lado(k, sube = 0) { const c = this.c, w = innerWidth, h = innerHeight, vert = c.aspect < 1; if (k) c.setViewOffset(w, h, vert ? 0 : -w * .2 * k, vert ? h * .2 * k : h * sube, w, h); else if (c.view?.enabled) c.clearViewOffset(); }
  /** Detrás del coche. P, R: postura ya interpolada; C: estado de la física. */
  carrera(dt, P, R, C, tr, turbo) {
    const c = this.c, vert = c.aspect < 1, q = C.q2, sp = Math.min(1, C.vel / 91), va = C.air && C.airT > .07 ? 1 : 0; this.vu = this.snap || !dt ? va : this.vu + (va - this.vu) * sv(dt, 9); const aire = this.vu; this.cae = 0; this.t += dt; n.set(q.n[0], q.n[1], q.n[2]); if (dt > 0) { this.ac += ((C.vel - this.v0) / dt - this.ac) * sv(dt, 8); this.v0 = C.vel; }
    fw.set(0, 0, 1).applyQuaternion(R); up.set(0, 1, 0).applyQuaternion(R); this.sac = Math.max(0, this.sac - dt * 2.6); const sa = this.sac * this.sac * .22 + sp * sp * .005 + turbo * .016 + (C.adoq || 0) * Math.min(1, C.vel / 45) * .006;
    if (this.modo === 1) { // en el capó
      c.position.copy(P).addScaledVector(up, .52).addScaledVector(fw, .62); c.up.copy(up); tmp.copy(c.position).addScaledVector(fw, 10).addScaledVector(up, -.35); c.position.addScaledVector(up, Math.sin(this.t * 83) * sa * .35); c.lookAt(tmp); this.abre((vert ? 84 : 68) + 13 * Math.pow(sp, 1.6) + turbo * 6, dt); this.snap = false; this.d.copy(fw); this.u.copy(up); return;
    }
    // hacia dónde mira: entre el morro y la trayectoria; en derrape manda la trayectoria y se ve el coche cruzado
    up.multiplyScalar(.45); up.y += .55; up.lerp(n, 1 - aire).normalize(); // en el suelo mira a lo largo del asfalto: si el coche cabecea o bota, se ve; la cámara no cabecea con él
    { const e = fw.dot(n) * (1 - aire); if (Math.abs(e) < .9) fw.addScaledVector(n, -e).normalize(); } const w = C.vel < 6 ? 0 : lerp(.78 * C.dr, .85, aire); if (w) { vd.set(C.v[0], C.v[1], C.v[2]).normalize(); if (vd.dot(fw) > .2) fw.lerp(vd, w).normalize(); } der.crossVectors(fw, up).normalize();
    if (this.snap) { this.d.copy(fw); this.u.copy(up); this.dist = 6.3; this.lat = this.ac = 0; this.v0 = C.vel; } else { this.d.lerp(fw, sv(dt, q.loop ? 16 : lerp(9, 13, sp))).normalize(); this.u.lerp(up, sv(dt, lerp(q.loop ? 14 : 7, 2.2, aire))).normalize(); }
    this.dist += ((vert ? 9.6 : 6.1) + cl(this.ac * .022, -.55, .8) + turbo * .9 - this.dist) * sv(dt, 4); base.copy(P).addScaledVector(n, -(C.h - HC) * .8 * (1 - aire)); this.lat += ((1 - aire) * cl(C.giro * C.vel * .0004, -.025, .025) - this.lat) * sv(dt, 4);
    ojo.copy(base).addScaledVector(this.d, -this.dist).addScaledVector(this.u, vert ? 3.3 : 2.0); ojo.toArray(pt); const L = locate(tr, pt, C.i, W); // ni bajo el asfalto ni detrás del muro
    if (!L.gap && Math.abs(L.d) < 15 && L.h > -6) { if (L.h < 1) { ojo.x += L.up[0] * (1 - L.h); ojo.y += L.up[1] * (1 - L.h); ojo.z += L.up[2] * (1 - L.h); } const f = Math.abs(L.d) - (tr.calle ? Math.max(1, L.w - 1.8) : L.w - .5); /* en la calle las fachadas están pegadas a la valla: la cámara no se arrima tanto */ if (f > 0 && L.h < 4 && aire < .5) { const k = -f * Math.sign(L.d); ojo.x += L.r[0] * k; ojo.y += L.r[1] * k; ojo.z += L.r[2] * k; } }
    ojo.addScaledVector(der, Math.sin(this.t * 71) * sa).addScaledVector(this.u, Math.sin(this.t * 83 + 1) * sa); c.position.copy(ojo); c.up.copy(this.u).addScaledVector(der, this.lat); c.lookAt(tmp.copy(base).addScaledVector(this.d, 7).addScaledVector(this.u, vert ? .9 : .80)); this.abre((vert ? 70 : 54) + 15 * Math.pow(sp, 1.6) + turbo * 7, dt); this.snap = false;
  }
  /** El menú: planos de televisión que van cambiando, siempre pegados al coche. */
  cine(dt, P, R, C, t, half = HALF) {
    const c = this.c, vert = c.aspect < 1, k = half < HALF ? [0, 1, 3][Math.floor(t / 7) % 3] : Math.floor(t / 7) % 5, nuevo = k !== this.plan || this.snap || P.distanceToSquared(this.m) > 900; this.plan = k; this.t += dt; this.m.copy(P); n.set(C.q2.n[0], C.q2.n[1], C.q2.n[2]); fw.set(0, 0, 1).applyQuaternion(R); up.copy(n).multiplyScalar(.7); up.y += .3; up.normalize();
    if (nuevo) { this.d.copy(fw); this.u.copy(up); } else { this.d.lerp(fw, sv(dt, 7)).normalize(); this.u.lerp(up, sv(dt, 6)).normalize(); } der.crossVectors(this.d, this.u).normalize(); const e = (t % 7) / 7, L = C.d || 0, cabe = x => cl(x, -half + 1 - L, half - 1 - L); // hacia los lados, sin meterse en el muro
    const [z, x, y, mz, my, f, mx] = [[-7.2 + e, -2.1, 1.35, 7, .7, 46, 0], [8.8 - e * 1.6, -3.4, 1.0, -1.5, .15, 40, vert ? 0 : 1.1], [.4 - e * 3, 7.4, .85, vert ? 0 : -1.7, .05, 44, 0], [-24 + e * 8, 0, half < HALF ? 4.4 : 10.5, 9, 0, half < HALF ? 50 : 44, 0], [-3.1, -2.05, .15, 9, .55, 56, 0]][k];
    c.position.copy(P).addScaledVector(this.d, z * (vert ? 1.35 : 1)).addScaledVector(der, cabe(x)).addScaledVector(this.u, y).addScaledVector(der, Math.sin(this.t * 9) * .008); c.up.copy(this.u); c.lookAt(tmp.copy(P).addScaledVector(this.d, mz).addScaledVector(der, mx).addScaledVector(this.u, my)); this.abre(f + (vert ? 14 : 0), 0); this.snap = false;
  }
  /** El coche se ha salido: la cámara se queda en alto y lo mira caer. `piso(x, z)`: por debajo de ahí no baja. */
  caida(dt, P, C, piso) {
    const c = this.c, k = this.d; k.y = 0; k.lengthSq() > .01 ? k.normalize() : k.set(0, 0, 1); this.t += dt; this.sac = Math.max(0, this.sac - dt * 2.2); const sa = this.sac * this.sac * .3;
    if (!this.cae) { this.cae = 1; this.m.copy(P); this.p.copy(c.position); } const suelo = piso(P.x, P.z); this.p.x += C.v[0] * dt * .8; this.p.z += C.v[2] * dt * .8; ojo.copy(P).addScaledVector(k, -10.5); this.p.x += (ojo.x - this.p.x) * sv(dt, 2.2); this.p.z += (ojo.z - this.p.z) * sv(dt, 2.2); this.p.y += (Math.max(P.y, suelo) + 2.6 - this.p.y) * sv(dt, 7); this.p.y = Math.max(this.p.y, piso(this.p.x, this.p.z) + 1.9);
    ojo.copy(P); ojo.y = Math.max(P.y, suelo) + .9; this.m.lerp(ojo, sv(dt, 18)); c.position.copy(this.p); c.position.x += Math.sin(this.t * 71) * sa; c.position.y += Math.sin(this.t * 83 + 1) * sa; c.up.set(0, 1, 0); c.lookAt(this.m); this.abre(c.aspect < 1 ? 74 : 60, dt); this.snap = false;
  }
  /** Dando vueltas despacio al coche parado. */
  escaparate(dt, P, R, C, t, lejos = 1) { const c = this.c, vert = c.aspect < 1, a = t * .32 + 2.4, r = (vert ? 9.5 : 6.4) * lejos, N = C.q2.n; n.set(N[0], N[1], N[2]); fw.set(0, 0, 1).applyQuaternion(R); der.crossVectors(fw, n); c.position.copy(P).addScaledVector(der, Math.sin(a) * r).addScaledVector(fw, Math.cos(a) * r).addScaledVector(n, 1.15 + .5 * Math.sin(t * .21)); c.up.copy(n); c.lookAt(tmp.copy(P).addScaledVector(n, .1)); this.snap = true; this.abre(vert ? 52 : 40, 0); this.snap = true; }
  /** Sigue un punto de la pista desde el aire: `s` avanza con la obra o con el paseo. */
  dron(dt, tr, s, t, { alto = 30, atras = 62, lado = 26, mira = 26, fov = 58 } = {}) {
    const q = sampleAt(tr, Math.max(0, s - atras), Q), l = Math.sin(t * .35) * lado; ojo.set(q.p[0] + q.r[0] * l, Math.max(q.p[1], 6) + alto, q.p[2] + q.r[2] * l); const m = sampleAt(tr, Math.min(tr.length - 1, s + mira), Q); tmp.set(m.p[0], Math.min(m.p[1], 40) * .8 + 4, m.p[2]);
    if (this.snap) { this.p.copy(ojo); this.m.copy(tmp); } else { this.p.lerp(ojo, sv(dt, 2.1)); this.m.lerp(tmp, sv(dt, 3)); } this.c.position.copy(this.p); this.c.up.set(0, 1, 0); this.c.lookAt(this.m); this.abre(this.c.aspect < 1 ? fov + 22 : fov, dt); this.snap = false;
  }
  /** Sigue de cerca la obra por una línea alisada, para que las curvas cerradas no mareen. */
  obra(dt, tr, s, t) {
    if (!tr.lisa) { const n = tr.N, w = 34, L = tr.lisa = new Float32Array(n * 3); for (let k = 0; k < 3; k++) { let a = 0; const g = i => tr.pts[i < 0 ? 0 : i >= n ? n - 1 : i].p[k]; for (let i = -w; i <= w; i++) a += g(i); for (let i = 0; i < n; i++) { L[i * 3 + k] = a / (2 * w + 1); a += g(i + w + 1) - g(i - w); } } }
    if (this.snap) this.so = s; else this.so += (s - this.so) * sv(dt, 3.4); const L = tr.lisa, lee = (x, o) => { x = cl(x / tr.length * tr.N, 0, tr.N - 1.01); const i = Math.floor(x), f = x - i; return o.set(lerp(L[i * 3], L[i * 3 + 3], f), lerp(L[i * 3 + 1], L[i * 3 + 4], f), lerp(L[i * 3 + 2], L[i * 3 + 5], f)); };
    lee(this.so - 12, ojo); lee(this.so + 74, tmp); der.copy(tmp).sub(ojo); der.set(-der.z, 0, der.x); if (der.lengthSq() > 1) der.normalize(); ojo.addScaledVector(der, Math.sin(t * .5) * 20); ojo.y = Math.max(ojo.y, 8) + 29 + 5 * Math.sin(t * .37); tmp.y = tmp.y * .85 + 5;
    if (this.snap) { this.p.copy(ojo); this.m.copy(tmp); } else { this.p.lerp(ojo, sv(dt, 6)); this.m.lerp(tmp, sv(dt, 7)); } this.c.position.copy(this.p); this.c.up.set(0, 1, 0); this.c.lookAt(this.m); this.abre(this.c.aspect < 1 ? 82 : 60, dt); this.snap = false;
  }
  /** Todo el mapa a la vista, girando despacio. */
  general(dt, caja, t) { const [x0, x1, z0, z1] = caja, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, r = Math.max(x1 - x0, z1 - z0) * (this.c.aspect < 1 ? .95 : .56) + 70, a = t * .10 + 1; ojo.set(cx + Math.cos(a) * r, r * .52 + 20, cz + Math.sin(a) * r); tmp.set(cx, 6, cz); if (this.snap) { this.p.copy(ojo); this.m.copy(tmp); } else { this.p.lerp(ojo, sv(dt, 1.6)); this.m.lerp(tmp, sv(dt, 1.8)); } this.c.position.copy(this.p); this.c.up.set(0, 1, 0); this.c.lookAt(this.m); this.abre(56, dt); this.snap = false; }
}
export const cajaDe = tr => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const q of tr.pts) { a = Math.min(a, q.p[0]); b = Math.max(b, q.p[0]); c = Math.min(c, q.p[2]); d = Math.max(d, q.p[2]); } return [a, b, c, d]; };
