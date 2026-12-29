// Física del coche: cuerpo rígido en 3D con cuatro ruedas de suspensión independiente, vuelo libre y choques por impulsos.
// Lo que pasa en el plano del asfalto (motor, marchas, dirección, agarre, derrape y freno) está en fuerzas.js.
// Paso fijo: mismo control, misma vuelta.
import { locate, sampleAt, hueco, dot, cross, norm, HALF as ANCHO } from './track.js';
import { E, fuerzas, retiene, nuevoEstado, giroMax } from './fuerzas.js';
export const DT = 1 / 240, G = 30, G_AIRE = 25;  // con las ruedas en el suelo el coche pesa más que volando
export const P = {
  ver: 9,                                       // cambia con las tablas: un récord solo vale para su física
  a: 1.4, via: .94, hc: .46,                    // eje a centro, media vía, altura del centro de masas
  Ix: 2.083, Iy: 2.083, Iz: .833,               // inercias (cabeceo, guiñada, balanceo) por unidad de masa
  k: 105, k3: 5200, cb: 6.5, cr: 9.5, tope: .15, // muelle, dureza progresiva, amortiguación al hundir y al extender, recorrido
  bajaD: .097, bajaF: .084, cargaMax: 62,       // las fuerzas empujan algo por debajo del centro de masas: la carrocería se inclina y cabecea
  giroGolpe: .55, roceGolpe: .3,                // parte del giro que deja un golpe y rozamiento contra el muro
  aire1: .4, aire2: .2, aireV: .03,             // en el aire: freno del giro y de la velocidad
};
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k;
export const FUERA = 1; // segundos desde el golpe contra el suelo hasta volver a la pista
const RUEDAS = [[1, 1], [-1, 1], [1, -1], [-1, -1]]; // [izquierda+, delante+]
const ESQ = [[1.02, 2.12], [-1.02, 2.12], [1.02, -2.0], [-1.02, -2.0]];
const L0 = P.hc + G / (4 * P.k + 1);            // largo de la suspensión extendida (aprox.: en reposo queda a hc)

export function newCar(tr, s = tr.s0 ?? 6, v = 0) {
  const c = {
    p: [0, 0, 0], v: [0, 0, 0], q: [0, 0, 0, 1], w: [0, 0, 0], wt: [0, 0, 0], f: [0, 0, 1], u: [0, 1, 0], l: [1, 0, 0],
    i: 0, s, d: 0, h: 0, n: [0, 1, 0], vel: 0, t: 0, done: false, vuelta: 0,
    comp: [.06, .06, .06, .06], toca: [1, 1, 1, 1], carga: [7.5, 7.5, 7.5, 7.5], suelo: 4, air: false, airT: 0,
    e: nuevoEstado(), st: 0, gas: 0, brake: 0, delta: 0, beta: 0, giro: 0, dr: 0, drOn: 0, patina: [0, 0], amax: 45, frenoD: 0, aireG: 0,
    boostT: 0, hit: 0, raspa: 0, raspaLado: 0, landed: 0, fell: 0, ido: 0, idoG: 0, tierra: 0, moja: 0, chof: 0, pTierra: [0, 0, 0], fuera: 0, volcado: 0, parado: 0, marcha: 1, rpm: .2, cambio: 0, nc: 0,
    seguro: { s, v: 30 }, segT: 0, q2: null, T: hueco(), W: hueco(),
  };
  coloca(tr, c, s, 0, v); return c;
}
export function coloca(tr, c, s, d, v) {
  const q = sampleAt(tr, s);
  for (let i = 0; i < 3; i++) { c.p[i] = q.p[i] + q.r[i] * d + q.up[i] * P.hc; c.v[i] = q.t[i] * v; c.w[i] = 0; }
  c.f = q.t.slice(); c.u = q.up.slice(); c.l = cross(c.u, c.f); c.q = quat(c.l, c.u, c.f);
  c.i = q.i; c.s = s; c.d = d; c.n = q.up.slice(); c.np = null; c.suelo = 4; c.air = false; c.airT = 0; c.dr = c.drOn = 0; c.boostT = 0; c.st = 0; c.vel = v; c.fuera = c.volcado = c.parado = c.ido = c.idoG = c.moja = 0;
  c.comp = [.06, .06, .06, .06]; c.sTot = c.sTot ?? s; c.q2 = q; c.aireG = 0;
  c.e = nuevoEstado(); for (const m of [2, 3, 4, 5]) if (v * E.rel[m - 1] > E.sube[m - 1] * E.rpm) c.e.marcha = m; c.e.rpm = v * E.rel[c.e.marcha]; c.marcha = c.e.marcha; c.cambio = 0;
}
function quat(x, y, z) {
  const t = x[0] + y[1] + z[2]; let a, b, c, w, k;
  if (t > 0) { k = .5 / Math.sqrt(t + 1); w = .25 / k; a = (y[2] - z[1]) * k; b = (z[0] - x[2]) * k; c = (x[1] - y[0]) * k; }
  else if (x[0] > y[1] && x[0] > z[2]) { k = 2 * Math.sqrt(1 + x[0] - y[1] - z[2]); w = (y[2] - z[1]) / k; a = .25 * k; b = (y[0] + x[1]) / k; c = (z[0] + x[2]) / k; }
  else if (y[1] > z[2]) { k = 2 * Math.sqrt(1 + y[1] - x[0] - z[2]); w = (z[0] - x[2]) / k; a = (y[0] + x[1]) / k; b = .25 * k; c = (z[1] + y[2]) / k; }
  else { k = 2 * Math.sqrt(1 + z[2] - x[0] - y[1]); w = (x[1] - y[0]) / k; a = (z[0] + x[2]) / k; b = (z[1] + y[2]) / k; c = .25 * k; }
  return [a, b, c, w];
}
function ejes(c) {
  const [x, y, z, w] = c.q;
  c.l[0] = 1 - 2 * (y * y + z * z); c.l[1] = 2 * (x * y + w * z); c.l[2] = 2 * (x * z - w * y);
  c.u[0] = 2 * (x * y - w * z); c.u[1] = 1 - 2 * (x * x + z * z); c.u[2] = 2 * (y * z + w * x);
  c.f[0] = 2 * (x * z + w * y); c.f[1] = 2 * (y * z - w * x); c.f[2] = 1 - 2 * (x * x + y * y);
}
function giraQ(c, wx, wy, wz) { // q = exp(w/2) q
  const [x, y, z, w] = c.q, a = wx / 2, b = wy / 2, d = wz / 2;
  let nx = x + a * w + b * z - d * y, ny = y + b * w + d * x - a * z, nz = z + d * w + a * y - b * x, nw = w - a * x - b * y - d * z;
  const k = 1 / Math.hypot(nx, ny, nz, nw); c.q[0] = nx * k; c.q[1] = ny * k; c.q[2] = nz * k; c.q[3] = nw * k;
}
// par de fuerzas (en mundo) -> cambio de giro
function par(c, x, y, z) {
  const a = (x * c.l[0] + y * c.l[1] + z * c.l[2]) / P.Ix, b = (x * c.u[0] + y * c.u[1] + z * c.u[2]) / P.Iy, d = (x * c.f[0] + y * c.f[1] + z * c.f[2]) / P.Iz;
  c.w[0] += a * c.l[0] + b * c.u[0] + d * c.f[0]; c.w[1] += a * c.l[1] + b * c.u[1] + d * c.f[1]; c.w[2] += a * c.l[2] + b * c.u[2] + d * c.f[2];
}
function impulso(c, r, x, y, z, k = 1) { c.v[0] += x; c.v[1] += y; c.v[2] += z; par(c, (r[1] * z - r[2] * y) * k, (r[2] * x - r[0] * z) * k, (r[0] * y - r[1] * x) * k); }
// velocidad del punto r según n, contando el giro que el coche hereda de la curvatura del suelo (wt)
function velEn(c, r, n) { const a = c.w[0] + c.wt[0], b = c.w[1] + c.wt[1], d = c.w[2] + c.wt[2]; return (c.v[0] + b * r[2] - d * r[1]) * n[0] + (c.v[1] + d * r[0] - a * r[2]) * n[1] + (c.v[2] + a * r[1] - b * r[0]) * n[2]; }
function masaInv(c, r, n) { // 1 + n·((I⁻¹(r×n))×r)
  const x = r[1] * n[2] - r[2] * n[1], y = r[2] * n[0] - r[0] * n[2], z = r[0] * n[1] - r[1] * n[0];
  const a = x * c.l[0] + y * c.l[1] + z * c.l[2], b = x * c.u[0] + y * c.u[1] + z * c.u[2], d = x * c.f[0] + y * c.f[1] + z * c.f[2];
  return 1 + a * a / P.Ix + b * b / P.Iy + d * d / P.Iz;
}
const punto = (c, x, y, z) => [c.l[0] * x + c.u[0] * y + c.f[0] * z, c.l[1] * x + c.u[1] * y + c.f[1] * z, c.l[2] * x + c.u[2] * y + c.f[2] * z];
const inclina = (x, a, b) => x < a ? 0 : x > b ? 1 : 1 - Math.cos((x - a) / (b - a) * Math.PI / 2); // agarre y tracción que quedan según lo tumbado que va el coche

let HALF = ANCHO; const pt = [0, 0, 0]; // medio ancho de la pista en uso
export function step(tr, c, inp, dt = DT) {
  if (c.done) return; HALF = tr.half || ANCHO;
  c.t += dt; c.hit = 0; c.landed = 0; c.tierra = 0; c.chof = 0; c.raspa = Math.max(0, c.raspa - dt * 8);
  // --- volante
  const obj = clamp(+inp.steer || 0, -1, 1), vr0 = E.volante * dt; c.st += clamp(obj - c.st, -vr0, vr0); // de recto a fondo en 0,05 s, y lo mismo al soltar
  c.gas = inp.gas; c.brake = inp.brake;
  ejes(c);
  const T = locate(tr, c.p, c.i, c.T); c.i = T.i; c.q2 = T; c.h = T.h; c.d = T.d;
  let ds = T.s - c.s; if (!tr.abierta) { if (ds < -tr.length / 2) ds += tr.length; if (ds > tr.length / 2) ds -= tr.length; } c.s = T.s; c.sTot += ds;
  const n = T.n, enPista = c.suelo >= 2; c.n = n;
  // --- el suelo se curva: el coche acompaña al asfalto y nota la fuerza que eso produce
  let Nc = 0; c.wt[0] = c.wt[1] = c.wt[2] = 0;
  if (enPista && c.np) {
    const ax = c.np[1] * n[2] - c.np[2] * n[1], ay = c.np[2] * n[0] - c.np[0] * n[2], az = c.np[0] * n[1] - c.np[1] * n[0], cs = dot(c.np, n);
    if (Math.abs(ax) + Math.abs(ay) + Math.abs(az) > 1e-9 && cs > .5) {
      const k = 1 / (1 + cs), rot = v => { const x = ay * v[2] - az * v[1], y = az * v[0] - ax * v[2], z = ax * v[1] - ay * v[0]; return [v[0] + x + k * (ay * z - az * y), v[1] + y + k * (az * x - ax * z), v[2] + z + k * (ax * y - ay * x)]; };
      const v2 = rot(c.v); Nc = ((v2[0] - c.v[0]) * n[0] + (v2[1] - c.v[1]) * n[1] + (v2[2] - c.v[2]) * n[2]) / dt;
      c.v = v2; c.w = rot(c.w); giraQ(c, ax, ay, az); ejes(c); c.wt[0] = ax / dt; c.wt[1] = ay / dt; c.wt[2] = az / dt;
      const x = -clamp(Nc, -1e9, P.cargaMax) * dt;
      c.v[0] += n[0] * x; c.v[1] += n[1] * x; c.v[2] += n[2] * x;
    }
  }
  c.nc = Nc; c.np = enPista ? [n[0], n[1], n[2]] : null;
  c.v[1] -= (c.suelo ? G : G_AIRE) * dt;
  c.vel = Math.hypot(c.v[0], c.v[1], c.v[2]);
  // --- suspensión
  let toca = 0; const topes = [], comp0 = c.comp.slice();
  for (let i = 0; i < 4; i++) {
    const r = punto(c, RUEDAS[i][0] * P.via, 0, RUEDAS[i][1] * P.a); pt[0] = c.p[0] + r[0]; pt[1] = c.p[1] + r[1]; pt[2] = c.p[2] + r[2]; const W = locate(tr, pt, c.i, c.W), cs = dot(c.u, W.n);
    let x = -1;
    if (!W.gap && Math.abs(W.d) < HALF + .4 && W.h > -.9 && cs > .35) x = L0 - W.h / cs;
    if (x > 0) {
      toca++;
      const m = T.loop ? n : W.n, vn = velEn(c, r, W.n), F = Math.max(0, P.k * Math.min(x, P.tope) + P.k3 * Math.pow(Math.min(x, P.tope), 3) * .5 - (vn < 0 ? P.cb : P.cr) * vn);
      impulso(c, r, m[0] * F * dt, m[1] * F * dt, m[2] * F * dt);
      c.carga[i] += (F - c.carga[i]) * Math.min(1, dt * 45);
      if (x > P.tope) topes.push([r, W.n.slice(), x - P.tope, masaInv(c, r, W.n), m === n ? n.slice() : null]);
    } else c.carga[i] *= Math.max(0, 1 - dt * 30);
    c.toca[i] = x > 0 ? 1 : 0; c.comp[i] = clamp(x, -.06, P.tope + .02);
  }
  const antes = c.air; c.suelo = toca; c.air = toca === 0;
  if (c.air) c.airT += dt;
  if (toca >= 1) conduce(c, inp, T, dt); else vuela(c, inp, dt);
  const ret = Math.min(1, retiene(c.e, c.vel, inp.gas, inp.brake) * dt); c.v[0] -= c.v[0] * ret; c.v[1] -= c.v[1] * ret; c.v[2] -= c.v[2] * ret;
  c.e.turboT = Math.max(0, c.e.turboT - dt); c.e.paredT = Math.max(0, c.e.paredT - dt); c.boostT = c.e.turboT;
  // --- topes de suspensión y carrocería contra el suelo
  if (antes && !c.air && c.airT > .12) c.landed = Math.max(c.landed, -dot(c.v, n));
  const golpe0 = -dot(c.v, n);
  for (let it = 0; it < 5 && topes.length; it++) for (const [r, m, pen, K, d] of topes) {
    const vn = velEn(c, r, m), bias = Math.min(2.5, pen * 14); if (vn < bias) { const j = (bias - vn) / K, e = d || m; impulso(c, r, e[0] * j, e[1] * j, e[2] * j); }
  }
  if (topes.length && golpe0 > 6) c.landed = Math.max(c.landed, golpe0);
  if (!c.air) c.airT = 0;
  if (dot(c.u, n) < .75 || c.air) carroceria(tr, c, dt);
  muros(tr, c, T, dt);
  if (tr.suelo && (c.ido || T.h < -1 || Math.abs(T.d) > HALF + .8)) terreno(tr, c, dt);
  // --- mover
  const wm = Math.hypot(c.w[0], c.w[1], c.w[2]); if (wm > 9) for (let i = 0; i < 3; i++) c.w[i] *= 9 / wm;
  for (let i = 0; i < 3; i++) c.p[i] += c.v[i] * dt;
  giraQ(c, c.w[0] * dt, c.w[1] * dt, c.w[2] * dt);
  vigila(tr, c, inp, T, dt);
  const meta = tr.meta ?? tr.length; if (c.sTot >= meta && !c.ido && dentro(c)) { c.done = true; c.t -= Math.min(dt, (c.sTot - meta) / Math.max(5, dot(c.v, T.t))); }
}

const par2 = (c, n, wr) => { c.w[0] -= n[0] * wr; c.w[1] -= n[1] * wr; c.w[2] -= n[2] * wr; };
const cargas = [0, 0, 0, 0];
function conduce(c, inp, T, dt) {
  const n = T.n, e = c.e, fn = dot(c.f, n), F = norm([c.f[0] - n[0] * fn, c.f[1] - n[1] * fn, c.f[2] - n[2] * fn]), D = cross(F, n); // adelante y derecha sobre el asfalto
  const vf = dot(c.v, F), vd = dot(c.v, D), wr = -dot(c.w, n), v = Math.hypot(vf, vd), pisa = inp.brake > .1;
  if (T.boost && Math.abs(T.d) < 6 && vf > 0) e.turboT = E.turboT;
  for (let i = 0; i < 4; i++) cargas[i] = c.toca[i] ? Math.max(.01, c.carga[i]) : 0;
  const de = Math.abs(c.u[1]), S = fuerzas(e, vf, vd, wr, c.st, inp.gas, inp.brake, cargas, dt, inclina(de, .3, .7), inclina(de, .4, .7));
  const ax = S[0], ay = S[1], aw = S[2], g = giroMax(v); c.amax = Math.max(8, v * g);
  const b = -P.bajaD, h = -P.bajaF, x = ax * dt, y = ay * dt;
  impulso(c, [n[0] * h, n[1] * h, n[2] * h], F[0] * x, F[1] * x, F[2] * x); impulso(c, [n[0] * b, n[1] * b, n[2] * b], D[0] * y, D[1] * y, D[2] * y); par2(c, n, aw * dt);
  // --- lo que necesitan el humo, el sonido, la cámara y el marcador
  const cruza = e.desl[0] + e.desl[1] + e.desl[2] + e.desl[3] > 1 && v > 8 ? clamp(Math.abs(vd) / 7, 0, 1) : 0;
  c.frenoD = pisa ? c.frenoD + dt : 0; c.beta = v > 3 ? Math.atan2(vd, vf) : 0; c.giro = c.aireG = wr;
  c.dr += (cruza - c.dr) * Math.min(1, dt * 14); c.drOn = cruza > .15 ? 1 : 0; c.patina[0] = c.patina[1] = e.exige;
  c.delta += (c.st * lerp(.46, .17, Math.min(1, v / 60)) - c.delta) * Math.min(1, dt * 30);
  c.marcha = Math.max(1, e.marcha); c.cambio = e.modo === 1 ? 1 : 0; c.rpm = e.rpm / E.rpm;
}

// En el aire el coche conserva el giro con el que despegó, que se va apagando. Volante hacia el lado que ya gira: lo mantiene;
// hacia el otro: lo corta antes. Freno: detiene en seco la caída del morro.
function vuela(c, inp, dt) {
  const e = c.e; fuerzas(e, c.vel, 0, 0, 0, inp.gas, inp.brake, [0, 0, 0, 0], dt); c.marcha = Math.max(1, e.marcha); c.cambio = 0; c.rpm = e.rpm / E.rpm;
  let cab = dot(c.w, c.l), wr = -dot(c.w, c.u), bal = dot(c.w, c.f), k = 1; const st = c.st;
  if (st * c.aireG > 1e-4 && Math.abs(wr) < 3.14) wr = c.aireG; else { if (Math.abs(st) > .01 && Math.abs(c.aireG) > 1e-3) k = 3; c.aireG = wr; }
  if (inp.brake > .01 && cab > 0) cab = 0;
  const am = k * (P.aire1 + P.aire2 * Math.hypot(cab, wr, bal)) * dt; cab -= cab * am / P.Ix; wr -= st * c.aireG > 1e-4 && k === 1 ? 0 : wr * am / P.Iy; bal -= bal * am / P.Iz;
  for (let i = 0; i < 3; i++) { c.w[i] = c.l[i] * cab - c.u[i] * wr + c.f[i] * bal; c.v[i] *= 1 - P.aireV * dt; }
  c.frenoD = inp.brake > .1 ? c.frenoD + dt : 0; c.giro = wr; c.dr = Math.max(0, c.dr - dt * 2); c.drOn = 0; c.patina[0] = c.patina[1] = 0; c.beta = 0;
}

function carroceria(tr, c, dt) {
  for (const [x, z] of ESQ) for (const y of [-.28, .55]) {
    const r = punto(c, x * .85, y, z); pt[0] = c.p[0] + r[0]; pt[1] = c.p[1] + r[1]; pt[2] = c.p[2] + r[2]; const W = locate(tr, pt, c.i, c.W);
    if (W.gap || W.h > 0 || W.h < -1.1 || Math.abs(W.d) > HALF + .3) continue;
    const vn = velEn(c, r, W.n), bias = Math.min(3, -W.h * 12); if (vn >= bias) continue;
    const j = (bias - vn) / masaInv(c, r, W.n); impulso(c, r, W.n[0] * j, W.n[1] * j, W.n[2] * j, P.giroGolpe);
    const vt = [c.v[0] - W.n[0] * vn, c.v[1] - W.n[1] * vn, c.v[2] - W.n[2] * vn], m = Math.hypot(...vt) || 1, k = -Math.min(P.roceGolpe * j, m * .3) / m; impulso(c, r, vt[0] * k, vt[1] * k, vt[2] * k, P.giroGolpe);
    c.landed = Math.max(c.landed, -vn); c.raspa = Math.max(c.raspa, .5);
  }
}

function muros(tr, c, T, dt) {
  if (T.gap || Math.abs(T.d) < HALF - 2.9 || Math.abs(T.d) > HALF + .6) return;
  const lim = HALF - .05;
  for (let it = 0; it < 2; it++) for (const [x, z] of ESQ) {
    const r = punto(c, x, -.1, z); pt[0] = c.p[0] + r[0]; pt[1] = c.p[1] + r[1]; pt[2] = c.p[2] + r[2]; const W = locate(tr, pt, c.i, c.W), pen = Math.abs(W.d) - lim;
    if (pen <= 0 || pen > 2.6 || W.gap || W.h < -.8 || W.h > 1.35) continue; // la barrera llega hasta donde se ve: por encima se pasa
    const s = -Math.sign(W.d), m = [W.r[0] * s, W.r[1] * s, W.r[2] * s], vn = velEn(c, r, m);
    if (!it) { const e = Math.min(pen, .5) * .25; for (let i = 0; i < 3; i++) c.p[i] += m[i] * e; }
    if (vn < 0) {
      // el muro se queda con toda la velocidad que llevas contra él, roza, y durante medio segundo sigue frenando
      const j = -vn / masaInv(c, r, m); impulso(c, r, m[0] * j, m[1] * j, m[2] * j, P.giroGolpe);
      const vt = dot(c.v, W.t), k = -Math.sign(vt) * Math.min(Math.abs(vt), P.roceGolpe * j); impulso(c, r, W.t[0] * k, W.t[1] * k, W.t[2] * k, P.giroGolpe);
      c.e.paredT = E.paredT;
      if (-vn > 1.2) c.hit = Math.max(c.hit, -vn);
      c.raspa = 1; c.raspaLado = Math.sign(W.d);
    }
  }
}

/** ¿Pasa el coche por dentro de la pista? Los controles y la meta solo cuentan así: volando por fuera, no. */
export const dentro = c => Math.abs(c.d) < HALF + 1 && c.h > -2;

/** Fuera de la pista el coche choca con el terreno y da tumbos; en el agua se frena y se hunde. Solo en el juego (`tr.suelo`), no al calcular tiempos. */
function terreno(tr, c, dt) {
  for (const [x, z] of ESQ) for (const y of [-.40, .50]) {
    const r = punto(c, x * .92, y, z * .95), X = c.p[0] + r[0], Y = c.p[1] + r[1], Z = c.p[2] + r[2], y0 = tr.suelo(X, Z); if (Y >= y0) continue;
    const m = norm([tr.suelo(X - 1, Z) - tr.suelo(X + 1, Z), 2, tr.suelo(X, Z - 1) - tr.suelo(X, Z + 1)]), vn = velEn(c, r, m), sale = Math.min(3, (y0 - Y) * 8); if (vn >= sale) continue;
    if (-vn > c.tierra) { c.tierra = -vn; c.pTierra[0] = X; c.pTierra[1] = y0; c.pTierra[2] = Z; }
    const j = (sale - vn * (vn < -3 ? 1.32 : 1)) / masaInv(c, r, m); impulso(c, r, m[0] * j, m[1] * j, m[2] * j, .5);
    const a = dot(c.v, m), vt = [c.v[0] - m[0] * a, c.v[1] - m[1] * a, c.v[2] - m[2] * a], l = Math.hypot(...vt) || 1, k = -Math.min(.55 * j, l * .3) / l; impulso(c, r, vt[0] * k, vt[1] * k, vt[2] * k, .5);
  }
  if (tr.agua !== undefined && c.p[1] < tr.agua + .4) {
    const hondo = Math.min(1, (tr.agua + .4 - c.p[1]) / .8), k = 1 - Math.min(1, 3.4 * hondo * dt); if (!c.moja) { c.moja = 1; c.v[1] *= .15; c.chof = Math.max(5, Math.hypot(...c.v) * .3); c.pTierra = [c.p[0], tr.agua, c.p[2]]; }
    for (let i = 0; i < 3; i++) { c.v[i] *= k; c.w[i] *= k; } c.v[1] += 31 * hondo * dt;
  }
}

function vigila(tr, c, inp, T, dt) {
  if (c.suelo === 4 && !T.loop && !T.gap && !T.rampa && Math.abs(c.d) < HALF - 1.5 && c.v[0] * T.t[0] + c.v[1] * T.t[1] + c.v[2] * T.t[2] > 12) { c.segT += dt; if (c.segT > .25) { c.segT = 0; c.seguro = { s: c.s, v: c.vel }; } }
  if (tr.suelo) { // en el juego se cae de verdad: vuelve al poco de dar contra el suelo
    const ido = T.h < -1.6 || Math.abs(T.d) > HALF + 9 || Math.abs(T.d) > HALF + .8 && T.h < -.4; if (!ido && c.suelo) c.ido = c.idoG = 0; else if (ido || c.ido) { c.ido += dt; if (c.idoG || c.tierra || c.moja) c.idoG += dt; }
    if (c.idoG > FUERA || c.ido > 3.4) return respawn(tr, c);
  } else c.fuera = T.h < -4 || Math.abs(T.d) > HALF + 9 || c.p[1] < -4.3 ? c.fuera + dt : 0;
  c.volcado = !c.air && c.suelo < 3 || dot(c.u, T.n) < .2 && T.h < 1.6 ? c.volcado + dt : 0;
  c.parado = c.vel < 2.5 && c.t > 1.5 && inp.gas > .3 && !c.air ? c.parado + dt : 0; // solo para avisar: de un muro se sale dando marcha atrás
  if (c.fuera > .3 || c.volcado > 1.3 && !c.ido || c.airT > 5) respawn(tr, c); // fuera de la pista o volcado: vuelve al último sitio seguro
}
export function respawn(tr, c) {
  const s = Math.max(6, c.seguro.s - 45), i0 = sampleAt(tr, s).i; let v = clamp(c.seguro.v * .8, 25, 62);
  for (let k = 0; k < 110; k++) { const q = tr.pts[tr.abierta ? Math.min(i0 + k, tr.N - 1) : (i0 + k) % tr.N]; if (q.gap || q.loop) { v = Math.max(v, 64); break; } } // si viene el salto o el looping, con velocidad para pasarlo
  const m = c.sTot - c.s; let ds = s - c.s; if (!tr.abierta) { if (ds > tr.length / 2) ds -= tr.length; if (ds < -tr.length / 2) ds += tr.length; }
  coloca(tr, c, s, 0, v); c.sTot = m + (s - ds) + ds; c.fell++;
}

// punto donde la rueda i toca el suelo (para humo y marcas)
export function pieRueda(c, i) { const r = punto(c, RUEDAS[i][0] * P.via, -(L0 - Math.max(0, c.comp[i])), RUEDAS[i][1] * P.a); return [c.p[0] + r[0], c.p[1] + r[1], c.p[2] + r[2]]; }
export const lateral = (c, x, y, z) => { const r = punto(c, x, y, z); return [c.p[0] + r[0], c.p[1] + r[1], c.p[2] + r[2]]; };

// --- piloto automático: sigue una trazada d(s) y frena según la curva que viene
export function planea(tr, trazada = () => 0, k = 1) {
  const N = tr.N, ve = tr.abierta ? i => i < 0 ? 0 : i >= N ? N - 1 : i : i => (i + N) % N, path = tr.pts.map(q => { const d = trazada(q.s); return [q.p[0] + q.r[0] * d, q.p[1] + q.r[1] * d, q.p[2] + q.r[2] * d]; });
  const kap = tr.pts.map((q, i) => { const w = 5, a = path[ve(i - w)], b = path[i], e = path[ve(i + w)], u = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), z = norm([e[0] - b[0], e[1] - b[1], e[2] - b[2]]), l = (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) + Math.hypot(e[0] - b[0], e[1] - b[1], e[2] - b[2])) / 2; return dot([z[0] - u[0], z[1] - u[1], z[2] - u[2]], q.r) / l; });
  const vm = tr.pts.map((q, i) => { const kk = Math.abs(kap[i]); if (q.loop || q.gap || kk < 1e-4) return 150; let v = 14; while (v < 150 && v * kk < giroMax(v) * k * .97) v++; return v; });
  for (let r = 0; r < 2; r++) for (let i = N - 1; i >= 0; i--) { const b = vm[ve(i + 1)]; vm[i] = Math.min(vm[i], Math.sqrt(b * b + 2 * 40 * tr.pts[i].len)); }
  return { d: tr.pts.map(q => trazada(q.s)), kap, vm };
}
export function autopilot(tr, c, plan) {
  const v = Math.max(c.vel, 8), Ld = 6 + v * .2, q = sampleAt(tr, c.s + Ld), i = q.i, d = plan ? plan.d[i] : 0;
  const o = [q.p[0] + q.r[0] * d - c.p[0], q.p[1] + q.r[1] * d - c.p[1], q.p[2] + q.r[2] * d - c.p[2]], T = c.q2, D = cross(norm(c.v[0] || c.v[1] || c.v[2] ? c.v : c.f), T.n);
  let dist = Math.hypot(...o) || 1, lat = dot(o, D); if (T.loop || q.loop) { const psi = Math.atan2(dot(c.v, T.r), dot(c.v, T.t)); dist = Ld; lat = (d - c.d) * Math.cos(psi) - Ld * Math.sin(psi) + T.kr * Ld * Ld / 2; } // dentro de la rosca, lo que hay delante se mide sobre el asfalto
  const w = 2 * v * clamp(lat / dist, -1, 1) / dist, steer = clamp((w + (w - c.giro) * .7) / Math.max(.3, giroMax(v)), -1, 1); // giro que pide la curva, adelantado a lo que tarda el coche
  const de = c.vel - (plan ? plan.vm[Math.min(tr.N - 1, c.i + 2)] : 200);
  return { steer: Math.abs(steer) < .015 ? 0 : steer, gas: de > .8 ? 0 : 1, brake: de > 3 ? 1 : 0, digital: false };
}

// piloto que repite una trazada guardada: d(s) lateral, ritmo v(s) y derrapes en sitios concretos
export function pilotoCasa(tr, g) {
  const K = g.d.length, crom = (a, x) => { const i = Math.floor(x), t = x - i, h = j => a[clamp(j, 0, K - 1)], p0 = h(i - 1), p1 = h(i), p2 = h(i + 1), p3 = h(i + 2); return .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t); };
  const plan = planea(tr, s => clamp(crom(g.d, s / tr.length * (K - 1)), -HALF + 1.6, HALF - 1.6), 1); for (let i = 0; i < tr.N; i++) plan.vm[i] *= clamp(crom(g.v, tr.pts[i].s / tr.length * (K - 1)), .7, 1.4);
  return c => { const a = autopilot(tr, c, plan); a.gas *= g.gas; for (const x of g.der) if (c.s > x.s && c.s < x.s + x.l) { a.brake = c.s < x.s + x.f ? 1 : 0; a.gas = g.gas; a.steer = x.st * x.sg; } return a; };
}
