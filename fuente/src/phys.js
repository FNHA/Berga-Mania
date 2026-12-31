// Física del coche: cuerpo rígido en 3D sobre cuatro ruedas con amortiguador, vuelo libre y choques.
// Lo que pasa en el plano del asfalto (motor, marchas, dirección, agarre, derrape y freno) está en fuerzas.js. Aquí está lo que
// pasa a lo alto: amortiguadores, botes, vuelo, aterrizajes, chapa y muros, con las reglas y los números del coche de estadio
// original, descritos y medidos por su comunidad (fuentes en el README). El código es propio. Paso fijo: mismo control, misma vuelta.
import { locate, sampleAt, hueco, dot, cross, norm, HALF as ANCHO } from './track.js';
import { E, fuerzas, retiene, nuevoEstado, giroMax, giroPuro, toque, lado } from './fuerzas.js';
export const DT = 1 / 240, G = 30, G_AIRE = 25;  // tocando el suelo el coche pesa más que volando
export const P = {
  ver: 10,                                      // cambia con las tablas: un récord solo vale para su física
  a: 1.4938, via: .874, buje: -.086, radio: .364, ancho: .182, hc: .4625, // eje a centro, media vía, altura del buje sin comprimir, rueda y altura del centro en reposo
  Ix: 1 / .48, Iy: 1 / .48, Iz: 1 / 1.2,        // inercias (cabeceo, guiñada, balanceo) por unidad de masa
  muelle: 40, freno: 1, largo: .2, vuelve: 5,   // amortiguador: dureza, freno, recorrido y rapidez con la que se vuelve a estirar
  rueda: .8, chapa: .5, roce: .3,               // un golpe no rebota: cada contacto quita parte de la velocidad contra el suelo (queda el 80 % en las ruedas y la mitad en la chapa y los muros), y la chapa además roza
  giroGolpe: .55, tumba: .05, vence: 75,        // parte del giro que deja un golpe, lo que inclinan al coche sus propias fuerzas, y hasta qué fuerza lateral: la que llega a hacer el original
  aire1: .4, aire2: .2, aireV: .03,             // en el aire: freno del giro y de la velocidad
};
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k;
export const FUERA = 1; // segundos desde el golpe contra el suelo hasta volver a la pista
const RUEDAS = [[.863, P.a], [-.863, P.a], [.885, -P.a], [-.885, -P.a]]; // [a la izquierda, delante]
// la chapa son cuatro elipsoides: centro (izquierda, arriba, delante), radios, y seno y coseno de lo que baja el morro
const CHAPA = [[0, .033, -.069, .439, .362, 1.902, .0596], [0, .010, -.496, .968, .363, 1.682, .0457], [0, .214, -1.186, 1.021, .515, 1.038, .0469], [0, -.075, 1.465, .905, .283, .385, 0]].map(e => [...e, Math.sqrt(1 - e[6] * e[6])]);
const QUIETO = P.largo - G / 4 / P.muelle;      // lo que queda estirado el amortiguador con el coche en reposo

export function newCar(tr, s = tr.s0 ?? 6, v = 0) {
  const c = {
    p: [0, 0, 0], v: [0, 0, 0], q: [0, 0, 0, 1], w: [0, 0, 0], f: [0, 0, 1], u: [0, 1, 0], l: [1, 0, 0],
    i: 0, s, d: 0, h: 0, n: [0, 1, 0], vel: 0, t: 0, done: false, vuelta: 0,
    sue: [0, 0, 0, 0], abs: [0, 0, 0, 0], come: [0, 0, 0, 0], comp: [0, 0, 0, 0], toca: [1, 1, 1, 1], pie: [0, 1, 2, 3].map(() => [0, 0, 0]), F: [0, 0, 0], algo: 1, vez: 0, suelo: 4, air: false, airT: 0, golpeT: 9, muroT: -9,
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
  c.i = q.i; c.s = s; c.d = d; c.n = q.up.slice(); c.suelo = 4; c.algo = 1; c.F = [0, 0, 0]; for (let i = 0; i < 4; i++) { c.abs[i] = QUIETO; c.come[i] = 0; c.toca[i] = 1; c.comp[i] = P.largo - QUIETO; c.pie[i] = [RUEDAS[i][0], -P.hc, RUEDAS[i][1]]; } c.air = false; c.airT = 0; c.dr = c.drOn = 0; c.boostT = 0; c.st = 0; c.vel = v; c.fuera = c.volcado = c.parado = c.ido = c.idoG = c.moja = 0;
  c.sTot = c.sTot ?? s; c.q2 = q; c.sue.fill(tr.pts[q.i]?.sup || 0); c.aireG = 0;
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
// velocidad del punto r según n
function velEn(c, r, n) { const [a, b, d] = c.w; return (c.v[0] + b * r[2] - d * r[1]) * n[0] + (c.v[1] + d * r[0] - a * r[2]) * n[1] + (c.v[2] + a * r[1] - b * r[0]) * n[2]; }
function masaInv(c, r, n) { // 1 + n·((I⁻¹(r×n))×r)
  const x = r[1] * n[2] - r[2] * n[1], y = r[2] * n[0] - r[0] * n[2], z = r[0] * n[1] - r[1] * n[0];
  const a = x * c.l[0] + y * c.l[1] + z * c.l[2], b = x * c.u[0] + y * c.u[1] + z * c.u[2], d = x * c.f[0] + y * c.f[1] + z * c.f[2];
  return 1 + a * a / P.Ix + b * b / P.Iy + d * d / P.Iz;
}
const punto = (c, x, y, z) => [c.l[0] * x + c.u[0] * y + c.f[0] * z, c.l[1] * x + c.u[1] * y + c.f[1] * z, c.l[2] * x + c.u[2] * y + c.f[2] * z];
const inclina = (x, a, b) => x < a ? 0 : x > b ? 1 : 1 - Math.cos((x - a) / (b - a) * Math.PI / 2); // agarre y tracción que quedan según lo tumbado que va el coche

const pt = [0, 0, 0], M = [0, 0, 0], sal = [0, 0, 0]; let haySal = 0; // pares de fuerzas del paso y lo que hay que sacar al coche de lo que pisa
export function step(tr, c, inp, dt = DT) {
  if (c.done) return;
  c.hit = 0; c.landed = 0; c.tierra = 0; c.chof = 0; c.raspa = Math.max(0, c.raspa - dt * 8);
  // cerca de un golpe fuerte el paso se parte: así el coche nunca se hunde de una vez más de unos centímetros
  const n = c.T.n, va = Math.abs(dot(c.v, n)) + 1.6 * Math.hypot(c.w[0], c.w[1], c.w[2]), m = c.h < 1.6 + va * dt * 2 || c.ido ? clamp(Math.ceil(va * dt / .05), 1, 6) : 1; for (let k = 0; k < m && !c.done; k++) trozo(tr, c, inp, dt / m);
}
function trozo(tr, c, inp, dt) {
  c.t += dt; c.golpeT += dt;
  // --- volante
  const obj = clamp(+inp.steer || 0, -1, 1), vr0 = (inp.digital && Math.abs(obj) > Math.abs(c.st) && !E.puro ? E.cruceta : E.volante) * dt; c.st += clamp(obj - c.st, -vr0, vr0); // de recto a fondo en 0,05 s, y lo mismo al soltar
  c.gas = inp.gas; c.brake = inp.brake;
  ejes(c);
  const T = locate(tr, c.p, c.i, c.T); c.i = T.i; c.q2 = T; c.h = T.h; c.d = T.d; c.n = T.n;
  let ds = T.s - c.s; if (!tr.abierta) { if (ds < -tr.length / 2) ds += tr.length; if (ds > tr.length / 2) ds -= tr.length; } c.s = T.s; c.sTot += ds;
  c.vel = Math.hypot(c.v[0], c.v[1], c.v[2]);
  // --- fuerzas, con lo que tocaba el coche al acabar el paso anterior; van en los ejes del coche: izquierda, arriba y adelante
  const [l, u, f] = [c.l, c.u, c.f], g = c.suelo ? G : G_AIRE; let Fx = 0, Fy = 0, Fz = 0; M[0] = M[1] = M[2] = 0;
  for (let i = 0; i < 4; i++) {
    const [x, z] = RUEDAS[i], ef = c.abs[i] - c.come[i], a = ef + (P.largo - ef) * P.vuelve * dt, va = (a - c.abs[i]) / dt; c.abs[i] = a; c.come[i] = 0; c.comp[i] = P.largo - a;
    if (!c.toca[i]) { cargas[i] = 0; continue; }
    cargas[i] = Math.max(.01, P.muelle * (P.largo - a)); const e = P.muelle * (P.largo - a) - P.freno * va, r = c.pie[i]; Fy += e; M[0] -= z * e; M[2] += x * e;
    M[0] += P.tumba * (r[1] * c.F[2] - r[2] * c.F[1]); M[2] += P.tumba * (r[0] * c.F[1] - r[1] * c.F[0]); // las fuerzas empujan algo por debajo del centro de masas: la carrocería se inclina y cabecea
  }
  if (c.suelo) { const S = conduce(c, inp, T, dt); Fx -= S[1]; Fz += S[0]; } else vuela(c, inp, dt);
  const re = retiene(c.e, c.vel, inp.gas, inp.brake, c.suelo) + (c.suelo ? 0 : P.aireV); Fx -= re * dot(c.v, l) + g * l[1]; Fy -= re * dot(c.v, u) + g * u[1]; Fz -= re * dot(c.v, f) + g * f[1];
  c.F[0] = E.puro ? Fx : clamp(Fx, -P.vence, P.vence); c.F[1] = Fy; c.F[2] = Fz; c.e.turboT = Math.max(0, c.e.turboT - dt); c.e.paredT = Math.max(0, c.e.paredT - dt); c.boostT = c.e.turboT;
  // --- mover: primero la postura, con la velocidad que llevaba, y luego la velocidad
  for (let i = 0; i < 3; i++) c.p[i] += c.v[i] * dt; const wx = c.w[0] * dt, wy = c.w[1] * dt, wz = c.w[2] * dt;
  for (let i = 0; i < 3; i++) { c.v[i] += (l[i] * Fx + u[i] * Fy + f[i] * Fz) * dt; c.w[i] += (l[i] * M[0] / P.Ix + u[i] * M[1] / P.Iy + f[i] * M[2] / P.Iz) * dt; }
  giraQ(c, wx, wy, wz); ejes(c); const wm = Math.hypot(c.w[0], c.w[1], c.w[2]); if (wm > 30) for (let i = 0; i < 3; i++) c.w[i] *= 30 / wm;
  choca(tr, c, T, dt);
  vigila(tr, c, inp, T, dt);
  const meta = tr.meta ?? tr.length; if (c.sTot >= meta && !c.ido && dentro(c)) { c.done = true; c.t -= Math.min(dt, (c.sTot - meta) / Math.max(5, dot(c.v, T.t))); }
}

const cargas = [0, 0, 0, 0];
function conduce(c, inp, T, dt) {
  const e = c.e, vf = dot(c.v, c.f), vl = dot(c.v, c.l), wr = -dot(c.w, c.u), v = Math.hypot(vf, vl), pisa = inp.brake > .1; c.air = false; c.airT = 0;
  if (T.boost && Math.abs(T.d) < 6 && vf > 0 && !c.ido) e.turboT = E.turboT;
  const de = Math.abs(c.u[1]), S = fuerzas(e, vf, -vl, wr, c.st, inp.gas, inp.brake, cargas, dt, inclina(de, .3, .7) * (c.ido ? .15 : 1), inclina(de, .4, .7) * (c.ido ? .4 : 1), c.ido ? null : c.sue); // fuera de la pista agarra como la hierba
  M[1] -= S[2] * P.Iy; const q = vl * vl / (Math.abs(vf) + 1); M[2] -= Math.sign(vl) * (q < 1 ? .8 * q : q < 10 ? .8 + (q - 1) / 45 : 1); c.amax = Math.max(8, v * giroMax(v));
  // --- lo que necesitan el humo, el sonido, la cámara y el marcador
  const cruza = e.desl[0] + e.desl[1] + e.desl[2] + e.desl[3] > 1 && v > 8 ? clamp(Math.abs(vl) / 7, 0, 1) : 0;
  c.frenoD = pisa ? c.frenoD + dt : 0; c.beta = v > 3 ? Math.atan2(-vl, vf) : 0; c.giro = c.aireG = wr;
  c.dr += (cruza - c.dr) * Math.min(1, dt * 14); c.drOn = cruza > .15 ? 1 : 0; c.patina[0] = c.patina[1] = e.exige;
  c.delta += (c.st * lerp(.46, .17, Math.min(1, v / 60)) - c.delta) * Math.min(1, dt * 30);
  c.marcha = Math.max(1, e.marcha); c.cambio = e.modo === 1 ? 1 : 0; c.rpm = e.rpm / E.rpm; return S;
}

// En el aire el coche conserva el giro con el que despegó, que se va apagando. Volante hacia el lado que ya gira: lo mantiene;
// hacia el otro: lo corta antes. Freno: detiene en seco la caída del morro.
function vuela(c, inp, dt) {
  const e = c.e; fuerzas(e, c.vel, 0, 0, 0, inp.gas, inp.brake, [0, 0, 0, 0], dt); c.marcha = Math.max(1, e.marcha); c.cambio = 0; c.rpm = e.rpm / E.rpm; c.air = true; c.airT += dt;
  let cab = dot(c.w, c.l), wr = -dot(c.w, c.u), k = 1; const bal = dot(c.w, c.f), st = +inp.steer || 0, wr0 = wr;
  if (c.algo) c.aireG = wr; // con la chapa apoyada no hay mando
  else {
    if (st * c.aireG > 1e-5) { if (Math.abs(wr) > 3.14) { k = 3; c.aireG = wr; } } else { if (Math.abs(st) > 1e-3 && c.aireG) k = 3; c.aireG = wr; }
    if (!E.puro) { const lim = 1.15 * giroMax(c.vel) * toque(c.vel), pasa = Math.abs(c.aireG) - lim; if (pasa > 0) c.aireG -= Math.sign(c.aireG) * pasa * Math.min(1, 10 * dt); } // el giro de más es cosa de las ruedas: sin suelo se pierde enseguida
    wr = c.aireG; if (inp.brake > .01 && cab > 0) cab = 0; for (let i = 0; i < 3; i++) c.w[i] = c.l[i] * cab - c.u[i] * wr + c.f[i] * bal;
  }
  const am = k * (P.aire1 + P.aire2 * k * Math.hypot(cab, wr0, bal)); M[0] -= am * cab; M[1] += am * wr0; M[2] -= am * bal;
  c.frenoD = inp.brake > .1 ? c.frenoD + dt : 0; c.giro = wr; c.dr = Math.max(0, c.dr - dt * 2); c.drOn = 0; c.patina[0] = c.patina[1] = 0; c.beta = 0;
}

// ---------- contactos ----------
// Todo son elipsoides contra planos. Un contacto no rebota: en cada uno se pierde parte de la velocidad contra el plano, y lo que se ha hundido se saca al final.
// El original da de 1 a 5 subpasos cada centésima, según la velocidad; aquí el paso es fijo y cada contacto quita lo que quitarían los subpasos que le tocan.
const S3 = [0, 0, 0], R3 = [0, 0, 0], N3 = [0, 0, 0];
/** Elipsoide de radios (a, b, d) contra un plano de normal n: deja en S3 (ejes del coche) lo que sobresale hacia él y devuelve cuánto es. */
function sobresale(c, n, a, b, d, sn = 0, cs = 1) {
  const x = dot(n, c.l), y0 = dot(n, c.u), z0 = dot(n, c.f), y = cs * y0 + sn * z0, z = cs * z0 - sn * y0, k = Math.hypot(a * x, b * y, d * z), sx = a * a * x / k, sy = b * b * y / k, sz = d * d * z / k;
  N3[0] = x; N3[1] = y0; N3[2] = z0; S3[0] = sx; S3[1] = cs * sy - sn * sz; S3[2] = sn * sy + cs * sz; return k;
}
const mundo = (c, x, y, z) => { R3[0] = c.l[0] * x + c.u[0] * y + c.f[0] * z; R3[1] = c.l[1] * x + c.u[1] * y + c.f[1] * z; R3[2] = c.l[2] * x + c.u[2] * y + c.f[2] * z; return R3; };
/** Junta lo que hay que mover al coche por cada contacto sin contar dos veces la misma dirección. */
function saca(c, x, y, z) {
  const a = c.l[0] * x + c.u[0] * y + c.f[0] * z, b = c.l[1] * x + c.u[1] * y + c.f[1] * z, d = c.l[2] * x + c.u[2] * y + c.f[2] * z; if (Math.abs(a) + Math.abs(b) + Math.abs(d) < 1e-7) return; haySal = 1;
  const m = sal[0] * sal[0] + sal[1] * sal[1] + sal[2] * sal[2], p = sal[0] * a + sal[1] * b + sal[2] * d, k = p > 0 && m > 1e-10 ? 1 - Math.min(p, m) / m : 1; sal[0] = sal[0] * k + a; sal[1] = sal[1] * k + b; sal[2] = sal[2] * k + d;
}
/** Una rueda contra un plano que le queda a `h` del centro. (x, y, z): centro de la rueda. `lado`: el plano es un muro. Devuelve la velocidad del golpe. */
function pisaR(c, i, n, h, x, y, z, quita, quitaM, lado) {
  const k = sobresale(c, n, P.ancho, P.radio, P.radio); if (h >= k) return -1; const q = h / k, px = x - q * S3[0], py = y - q * S3[1], pz = z - q * S3[2], muro = lado || Math.abs(N3[0]) >= Math.SQRT1_2, ny = N3[1], sx = S3[0] * (1 - q), sz = S3[2] * (1 - q); let sy = S3[1] * (1 - q);
  if (!muro) { c.toca[i] = 1; c.pie[i][0] = px; c.pie[i][1] = py; c.pie[i][2] = pz; } else c.e.paredT = E.paredT; c.algo = 1;
  let lleno = sy <= 0; if (!lleno) { let come = sy; if (come >= c.abs[i]) { lleno = true; come = c.abs[i]; } if (come > c.come[i]) c.come[i] = come; sy -= come; } saca(c, sx, sy, sz); // lo que cabe se lo come el amortiguador
  const r = mundo(c, px, py, pz), vn = velEn(c, r, n); if (vn >= 0) return 0;
  if (muro) { mundo(c, px, 0, pz); empuja(c, n, -vn * quitaM); } else if (lleno || ny * vn >= 0) empuja(c, n, -vn * quita); else { const v2 = vn * (1 - ny * ny); if (v2 < 0) { mundo(c, x, y, z); empuja(c, n, -v2 * quita); } } return -vn;
}
/** Quita `dv` de velocidad en el punto R3 según n. */
function empuja(c, n, dv) {
  const j = dv / masaInv(c, R3, n), w = c.w, a = rosca ? w[0] * rosca[0] + w[1] * rosca[1] + w[2] * rosca[2] : 0; impulso(c, R3, n[0] * j, n[1] * j, n[2] * j, P.giroGolpe);
  if (rosca) { const e = w[0] * rosca[0] + w[1] * rosca[1] + w[2] * rosca[2] - a; w[0] -= rosca[0] * e; w[1] -= rosca[1] * e; w[2] -= rosca[2] * e; } // en el looping y el tirabuzón el asfalto se retuerce y cada eje lo pisa torcido: eso solo no debe girar el volante
}
let rosca = null;
const D3 = [0, 0, 0];
/** Un trozo de chapa contra un plano que le queda a `h` del centro (x, y, z). Además de frenarse contra él, roza. */
function pisaC(c, n, h, x, y, z, k, quita) {
  const q = h / k; if (N3[1] < -.75) { const e = (k - h); saca(c, N3[0] * e, N3[1] * e, N3[2] * e); } else saca(c, S3[0] * (1 - q), S3[1] * (1 - q), S3[2] * (1 - q)); c.algo = 1;
  const r = mundo(c, x - q * S3[0], y - q * S3[1], z - q * S3[2]), w = c.w, a = c.v[0] + w[1] * r[2] - w[2] * r[1], b = c.v[1] + w[2] * r[0] - w[0] * r[2], d = c.v[2] + w[0] * r[1] - w[1] * r[0], vn = a * n[0] + b * n[1] + d * n[2]; if (vn >= 0) return 0;
  const tx = a - n[0] * vn, ty = b - n[1] * vn, tz = d - n[2] * vn, vt = Math.hypot(tx, ty, tz), g = vt > -vn * P.roce ? -vn * P.roce / vt : 1, m = Math.hypot(vn, vt * g) || 1; D3[0] = -(tx * g + n[0] * vn) / m; D3[1] = -(ty * g + n[1] * vn) / m; D3[2] = -(tz * g + n[2] * vn) / m;
  empuja(c, D3, -(a * D3[0] + b * D3[1] + d * D3[2]) * quita); return -vn;
}
const A3 = [0, 0, 0], NT = [0, 0, 0], NM = [0, 0, 0];
/** Muro del lado de `d` visto desde el punto W: deja su normal en NM y devuelve lo que falta para tocarlo. Donde la calle se estrecha, el muro va sesgado. */
function muroEn(W, d) { const s = -Math.sign(d), e = W.dw, k = e ? 1 / Math.sqrt(1 + e * e) : 1; for (let i = 0; i < 3; i++) NM[i] = e ? (W.r[i] * s + W.t[i] * e) * k : W.r[i] * s; return (W.w - .05 + W.d * s) * k; }
/** Altura y normal del terreno de fuera de la pista. */
function campo(tr, p) { const y = tr.suelo(p[0], p[2]), a = tr.suelo(p[0] - 1, p[2]) - tr.suelo(p[0] + 1, p[2]), b = tr.suelo(p[0], p[2] - 1) - tr.suelo(p[0], p[2] + 1), l = Math.hypot(a, 2, b); NT[0] = a / l; NT[1] = 2 / l; NT[2] = b / l; return (p[1] - y) * NT[1]; }
function choca(tr, c, T, dt) {
  const sub = (Math.floor(.01 * (Math.hypot(c.v[0], c.v[1], c.v[2]) + Math.hypot(c.w[0], c.w[1], c.w[2])) / .3) + 1) * 100 * dt, qR = 1 - Math.pow(P.rueda, sub), qC = 1 - Math.pow(P.chapa, sub), fuera = tr.suelo && (c.ido || T.h < -1 || Math.abs(T.d) > T.w + .8), borde = !T.gap && Math.abs(T.d) > T.w - 3 && Math.abs(T.d) < T.w + 1.5;
  const antes = c.algo, volaba = c.airT; let cae = 0, muro = 0, suelo = 0, cerca = 9; sal[0] = sal[1] = sal[2] = haySal = 0; c.algo = 0; c.vez ^= 1; const toca0 = c.toca0 ||= [0, 0, 0, 0];
  rosca = T.loop ? T.n : null; for (let j = 0; j < 4; j++) { // un paso en un orden y el siguiente en el otro: así ningún lado manda
    const i = c.vez ? j : 3 - j, [x, z] = RUEDAS[i], y = P.buje - c.abs[i]; toca0[i] = c.toca[i]; c.toca[i] = 0; const r = mundo(c, x, y, z); A3[0] = c.p[0] + r[0]; A3[1] = c.p[1] + r[1]; A3[2] = c.p[2] + r[2]; const W = locate(tr, A3, c.i, c.W);
    if (!W.gap) {
      if (tr.conSup && Math.abs(W.d) < W.w + .4) c.sue[i] = tr.pts[W.i]?.sup || 0;
      cerca = Math.min(cerca, W.h); if (Math.abs(W.d) < W.w + .4 && W.h < P.radio && W.h > -.3) { const g = pisaR(c, i, W.n, W.h, x, y, z, qR, qC, 0); if (g > 0 && !toca0[i]) cae = Math.max(cae, g); }
      if (borde && W.h > -.4 && W.h < 1.35) { const h = muroEn(W, W.d); if (h < P.radio && h > -1.6) { const g = pisaR(c, i, NM, h, x, y, z, qR, qC, 1); if (g >= 0) { muro = Math.max(muro, g, .01); c.raspaLado = Math.sign(W.d); } } }
    }
    if (fuera && !c.toca[i]) { const h = campo(tr, A3); if (h < P.radio) { const g = pisaR(c, i, NT, h, x, y, z, qR, qC, 0); if (g > c.tierra) pisaTierra(c, g); } }
    suelo += c.toca[i];
  }
  // --- la chapa: solo si algo de ella puede llegar
  const n = T.n, tum = 1 - Math.abs(dot(c.u, n)); if (fuera || borde || c.h < .9 && (tum > .0004 || cerca < .3) || c.h < 2.6 && tum > .03) for (const [x, y, z, a, b, d, sn, cs] of CHAPA) {
    const r = mundo(c, x, y, z), cx = c.p[0] + r[0], cy = c.p[1] + r[1], cz = c.p[2] + r[2];
    { // se mira el suelo debajo del punto que más baja, no debajo del centro: en un looping no es el mismo
      const k = sobresale(c, n, a, b, d, sn, cs), e = mundo(c, S3[0], S3[1], S3[2]); A3[0] = cx - e[0]; A3[1] = cy - e[1]; A3[2] = cz - e[2]; const W = locate(tr, A3, c.i, c.W);
      if (!W.gap && Math.abs(W.d) < W.w + .3 && W.h < 0 && W.h > -.8) { const g = pisaC(c, W.n, k + W.h, x, y, z, k, qC); if (g > 0) { c.raspa = Math.max(c.raspa, .5); if (!antes) cae = Math.max(cae, g); } }
    }
    if (borde) { A3[0] = cx; A3[1] = cy; A3[2] = cz; const W = locate(tr, A3, c.i, c.W), h = muroEn(W, T.d); if (!W.gap && W.h > -.4 && W.h < 1.5 && h > -1.6) { const k = sobresale(c, NM, a, b, d, sn, cs); if (h < k) { const g = pisaC(c, NM, h, x, y, z, k, qC); muro = Math.max(muro, g, .01); c.raspaLado = Math.sign(W.d); } } }
    if (fuera) { A3[0] = cx; A3[1] = cy; A3[2] = cz; const h = campo(tr, A3), k = sobresale(c, NT, a, b, d, sn, cs); if (h < k && h > -3) { const g = pisaC(c, NT, Math.max(h, -.5), x, y, z, k, qC); if (g > c.tierra) pisaTierra(c, g); } }
  }
  rosca = null; if (haySal) { const m = Math.hypot(sal[0], sal[1], sal[2]); if (m > .01) for (let i = 0; i < 3; i++) c.p[i] += sal[i] * (m - .01) / m; }
  if (muro) { c.raspa = 1; if (muro > 1.2) c.hit = muro; }
  if (tr.frena && muro > 2.5 && !(c.t - c.muroT < .3)) { c.muroT = c.t; const k = 1 - Math.min(.62, muro * .036); for (let i = 0; i < 3; i++) c.v[i] *= k; } // donde hay que frenar, tomar la curva apoyado en el muro sale más caro que frenar a tiempo
  if (cae > 2.5 && c.golpeT > .09) { c.landed = cae; c.golpeT = 0; } c.suelo = suelo; if (volaba > .1 && suelo) c.vuelo = volaba;
  if (tr.suelo && tr.agua !== undefined && c.p[1] < tr.agua + .4) {
    const hondo = Math.min(1, (tr.agua + .4 - c.p[1]) / .8), k = 1 - Math.min(1, 3.4 * hondo * dt); if (!c.moja) { c.moja = 1; c.v[1] *= .15; c.chof = Math.max(5, Math.hypot(...c.v) * .3); c.pTierra = [c.p[0], tr.agua, c.p[2]]; }
    for (let i = 0; i < 3; i++) { c.v[i] *= k; c.w[i] *= k; } c.v[1] += 31 * hondo * dt;
  }
}
function pisaTierra(c, g) { c.tierra = g; const r = R3; for (let i = 0; i < 3; i++) c.pTierra[i] = c.p[i] + r[i]; }

/** ¿Pasa el coche por dentro de la pista? Los controles y la meta solo cuentan así: volando por fuera, no. */
export const dentro = c => Math.abs(c.d) < (c.q2?.w ?? ANCHO) + 1 && c.h > -2;

function vigila(tr, c, inp, T, dt) {
  if (c.suelo === 4 && !T.loop && !T.gap && !T.rampa && Math.abs(c.d) < T.w - Math.min(1.5, T.w * .4) && c.v[0] * T.t[0] + c.v[1] * T.t[1] + c.v[2] * T.t[2] > 12) { c.segT += dt; if (c.segT > .25) { c.segT = 0; c.seguro = { s: c.s, v: c.vel }; } }
  if (tr.suelo) { // en el juego se cae de verdad: vuelve al poco de dar contra el suelo
    const ido = T.h < -1.6 || Math.abs(T.d) > T.w + 9 || Math.abs(T.d) > T.w + .8 && T.h < -.4; if (!ido && c.suelo) c.ido = c.idoG = 0; else if (ido || c.ido) { c.ido += dt; if (c.idoG || c.tierra || c.moja) c.idoG += dt; }
    if (c.idoG > FUERA || c.ido > 3.4) return respawn(tr, c);
  } else c.fuera = T.h < -4 || Math.abs(T.d) > T.w + 9 || c.p[1] < -4.3 ? c.fuera + dt : 0;
  c.volcado = !c.air && c.suelo < 3 || dot(c.u, T.n) < .2 && T.h < 1.6 ? c.volcado + dt : 0;
  c.parado = c.vel < 2.5 && c.t > 1.5 && inp.gas > .3 && !c.air ? c.parado + dt : 0; // solo para avisar: de un muro se sale dando marcha atrás
  if (c.fuera > .3 || c.volcado > 1.3 && !c.ido || c.airT > 5) respawn(tr, c); // fuera de la pista o volcado: vuelve al último sitio seguro
}
export function respawn(tr, c) {
  let s = Math.max(6, c.seguro.s - 45), v = clamp(c.seguro.v * .8, 25, 62); const i0 = sampleAt(tr, s).i, en = k => tr.pts[tr.abierta ? clamp(i0 + k, 0, tr.N - 1) : (i0 + k + tr.N) % tr.N];
  c.otra = Math.abs(c.seguro.s - (c.caeEn ?? -999)) < 70 ? (c.otra || 0) + 1 : 0; c.caeEn = c.seguro.s;
  for (let k = 0; k < 110; k++) if (en(k).gap || en(k).loop) { // si viene el salto o el looping, con velocidad para pasarlo y antes de su flecha, que da el empujón
    if (c.otra > 1) { while (en(k).gap || en(k).loop || en(k).rampa || en(k).malla) k++; s = en(k + 4).s; v = 45; break; } // a la tercera seguida en el mismo sitio, al otro lado
    v = Math.max(v, 64); for (let j = Math.min(k, 40); j > -45; j--) if (en(j).boost && !en(j - 1).boost) { const a = en(j).s - 9; if (a > 6 && a < s) s = a; break; } break;
  }
  const m = c.sTot - c.s; let ds = s - c.s; if (!tr.abierta) { if (ds > tr.length / 2) ds -= tr.length; if (ds < -tr.length / 2) ds += tr.length; }
  coloca(tr, c, s, 0, v); c.sTot = m + (s - ds) + ds; c.fell++;
}

// punto donde la rueda i toca el suelo (para humo y marcas)
export function pieRueda(c, i) { const r = punto(c, RUEDAS[i][0], P.buje - P.radio - c.abs[i], RUEDAS[i][1]); return [c.p[0] + r[0], c.p[1] + r[1], c.p[2] + r[2]]; }
export const lateral = (c, x, y, z) => { const r = punto(c, x, y, z); return [c.p[0] + r[0], c.p[1] + r[1], c.p[2] + r[2]]; };

// --- piloto automático: sigue una trazada d(s) y frena según la curva que viene
export function planea(tr, trazada = () => 0, k = 1) {
  const N = tr.N, ve = tr.abierta ? i => i < 0 ? 0 : i >= N ? N - 1 : i : i => (i + N) % N, path = tr.pts.map(q => { const d = trazada(q.s); return [q.p[0] + q.r[0] * d, q.p[1] + q.r[1] * d, q.p[2] + q.r[2] * d]; });
  const kap = tr.pts.map((q, i) => { const w = 5, a = path[ve(i - w)], b = path[i], e = path[ve(i + w)], u = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), z = norm([e[0] - b[0], e[1] - b[1], e[2] - b[2]]), l = (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) + Math.hypot(e[0] - b[0], e[1] - b[1], e[2] - b[2])) / 2; return dot([z[0] - u[0], z[1] - u[1], z[2] - u[2]], q.r) / l; });
  const vm = tr.pts.map((q, i) => { const kk = Math.abs(kap[i]); if (q.loop || q.gap || kk < 1e-4) return 150; let v = 14; if (q.sup === 1) { while (v < 150 && v * v * kk < Math.min(.9 * v * giroPuro(v), .85 * 4 * .25 * lado(v * 3.6)) * k) v++; } else if (q.sup === 2) v = clamp(.45 * k / kk, 14, 150); else while (v < 150 && v * kk < giroMax(v) * k * .97) v++; return v; });
  for (let r = 0; r < 2; r++) for (let i = N - 1; i >= 0; i--) { const b = vm[ve(i + 1)]; vm[i] = Math.min(vm[i], Math.sqrt(b * b + 2 * (tr.pts[i].sup === 2 ? .3 : tr.pts[i].sup === 1 ? 10 : tr.frena ? 27 : 40) * tr.pts[i].len)); }
  const d = tr.pts.map(q => trazada(q.s)), pe = d.map((_, i) => { const a = ve(i - 4), b = ve(i + 4); return (d[b] - d[a]) / Math.max(1, 8 * tr.pts[i].len); }), ks = kap.map((_, i) => { let x = 0; for (let j = -3; j <= 3; j++) x += kap[ve(i + j)]; return x / 7; });
  return { d, pe, kap: ks, vm };
}
/** Lleva el coche por la trazada del plan. Cuenta con lo que tarda en girar, sabe la curva que viene y corrige lo que se va separando. */
export function autopilot(tr, c, plan) {
  const v = Math.max(c.vel, 8), N = tr.N, ix = i => tr.abierta ? Math.min(N - 1, i) : i % N, T = c.q2, g = c.giro, psi0 = Math.atan2(dot(c.v, T.r), dot(c.v, T.t) || 1e-6); let w;
  if (T.loop) { const Ld = 6 + v * .2, i = ix(c.i + Math.round(Ld / 1.5)), lat = ((plan ? plan.d[i] : 0) - c.d) * Math.cos(psi0) - Ld * Math.sin(psi0) + T.kr * Ld * Ld / 2; w = 2 * v * clamp(lat / Ld, -1, 1) / Ld; w += (w - g) * .7; } // dentro de la rosca, lo que hay delante se mide sobre el asfalto
  else { // dónde estará y hacia dónde irá cuando el coche responda
    const tau = .15, w0 = 4.5, av = v * tau, m = Math.max(1, Math.round(av / 1.5)), i1 = ix(c.i + m); let kr = 0, n = 0; for (let i = 0; i <= m; i += 2) { kr += tr.pts[ix(c.i + i)].kr; n++; } kr /= n;
    const gira = g * tau - kr * av, d = c.d + Math.sin(psi0 + gira / 2) * av, e = d - (plan ? plan.d[i1] : 0), ep = Math.atan2(Math.sin(psi0 + gira), Math.cos(psi0 + gira)) - Math.atan(plan ? plan.pe[i1] : 0);
    w = v * (plan ? plan.kap[i1] : tr.pts[i1].kr) - 2 * w0 * ep - w0 * w0 * e / v; w += (w - g) * .35;
  }
  const sup = T.loop ? 0 : tr.pts[c.i].sup; let steer = clamp(w / Math.max(.3, sup ? giroPuro(v) : giroMax(v)), -1, 1);
  if (sup === 2) { // en el hielo no se gira la trayectoria con el volante sino cruzando el coche: se busca el ángulo de derrape que hace falta
    const i1 = ix(c.i + Math.max(1, Math.round(v * .35 / 1.5))), e = c.d - (plan ? plan.d[i1] : 0), ep = Math.atan2(Math.sin(psi0), Math.cos(psi0)) - Math.atan(plan ? plan.pe[i1] : 0), ws = v * (plan ? plan.kap[i1] : tr.pts[i1].kr) - 3 * ep - 2.25 * e / v, quiere = clamp(ws / 1.44, -.75, .75), beta = Math.atan2(dot(c.v, c.l), dot(c.v, c.f));
    steer = clamp((ws + 4.5 * (quiere - beta)) / Math.max(.3, giroPuro(v)), -1, 1);
  }
  const de = c.vel - (plan ? plan.vm[ix(c.i + 2)] : 200);
  return { steer: Math.abs(steer) < .015 ? 0 : steer, gas: de > .8 ? 0 : 1, brake: de > 3 && sup !== 2 ? 1 : 0, digital: false };
}

// piloto que repite una trazada guardada: d(s) lateral, ritmo v(s) y derrapes en sitios concretos
export function pilotoCasa(tr, g) {
  const K = g.d.length, crom = (a, x) => { const i = Math.floor(x), t = x - i, h = j => a[clamp(j, 0, K - 1)], p0 = h(i - 1), p1 = h(i), p2 = h(i + 1), p3 = h(i + 2); return .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t); };
  const plan = planea(tr, s => clamp(crom(g.d, s / tr.length * (K - 1)), -(tr.half || ANCHO) + 1.6, (tr.half || ANCHO) - 1.6), 1); for (let i = 0; i < tr.N; i++) plan.vm[i] *= clamp(crom(g.v, tr.pts[i].s / tr.length * (K - 1)), .7, 1.4);
  return c => { const a = autopilot(tr, c, plan); a.gas *= g.gas; for (const x of g.der) if (c.s > x.s && c.s < x.s + x.l) { a.brake = c.s < x.s + x.f ? 1 : 0; a.gas = g.gas; a.steer = x.st * x.sg; } return a; };
}
