// Física del coche: cuerpo rígido en 3D con cuatro ruedas de suspensión independiente, neumáticos con límite de agarre,
// reparto de peso, derrape gobernado por el volante, vuelo libre y choques por impulsos. Paso fijo: mismo control, misma vuelta.
import { locate, sampleAt, dot, cross, norm, HALF as ANCHO } from './track.js';
export const DT = 1 / 240, G = 25;
export const P = {
  ver: 8,                                       // cambia con las tablas de abajo: un récord solo vale para su física
  a: 1.4, via: .94, hc: .46,                    // eje a centro, media vía, altura del centro de masas
  Ix: 1.7, Iy: 1.75, Iz: .5,                    // inercias (cabeceo, guiñada, balanceo) por unidad de masa
  k: 105, k3: 5200, cb: 6.5, cr: 9.5, tope: .15, // muelle, dureza progresiva, amortiguación al hundir y al extender, recorrido
  mu: 1.8, aero: .0012, carga0: 26, cargaMax: 62, // agarre, carga aerodinámica, carga útil por eje
  pico: .105, desliza: .84, desliza2: 1.12,      // ángulo de deriva con agarre máximo; agarre deslizando y en derrape
  giroMax: 2.1,                                 // giro máximo a baja velocidad (rad/s)
  sub: .97,                                     // reserva del eje delantero: el coche nunca se cruza solo
  vtope: 88, turbo: 29, turboT: .5, retiene: 5,
  tauG: .06, kG: 45, parG: 40,               // respuesta de la guiñada en agarre
  bMax0: .66, bMax1: .43, kB: 6.5, kW: 15, par: 11, alivio: .85, sostiene: 1, toque: .28, // derrape: ángulo a 30 y a 90 m/s, rapidez del ángulo y de la guiñada, ayuda máxima
  rebote: .18, roceMuro: 1, golpe1: .2, golpe2: .08, golpeMax: .62,
  giraVol: 20,       // rapidez del volante con botones y con palanca
  adhesion: 9, aireAyuda: 1.6,
};
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k;
const RUEDAS = [[1, 1], [-1, 1], [1, -1], [-1, -1]]; // [izquierda+, delante+]
const ESQ = [[1.02, 2.12], [-1.02, 2.12], [1.02, -2.0], [-1.02, -2.0]];
const L0 = P.hc + G / (4 * P.k + 1);            // largo de la suspensión extendida (aprox.: en reposo queda a hc)

export function newCar(tr, s = 6, v = 0) {
  const c = {
    p: [0, 0, 0], v: [0, 0, 0], q: [0, 0, 0, 1], w: [0, 0, 0], wt: [0, 0, 0], f: [0, 0, 1], u: [0, 1, 0], l: [1, 0, 0],
    i: 0, s, d: 0, h: 0, n: [0, 1, 0], vel: 0, t: 0, done: false, vuelta: 0,
    comp: [.06, .06, .06, .06], toca: [1, 1, 1, 1], carga: [6.5, 6.5, 6.5, 6.5], suelo: 4, air: false, airT: 0,
    st: 0, gas: 0, brake: 0, delta: 0, beta: 0, giro: 0, dr: 0, drOn: 0, drS: 0, drT: 0, drPico: 0, patina: [0, 0], amax: 45,
    boostT: 0, hit: 0, raspa: 0, raspaLado: 0, landed: 0, fell: 0, fuera: 0, volcado: 0, parado: 0, marcha: 1, rpm: .2, cambio: 0, nc: 0,
    seguro: { s, v: 30 }, segT: 0, muroT: 0, q2: null,
  };
  coloca(tr, c, s, 0, v); return c;
}
export function coloca(tr, c, s, d, v) {
  const q = sampleAt(tr, s);
  for (let i = 0; i < 3; i++) { c.p[i] = q.p[i] + q.r[i] * d + q.up[i] * P.hc; c.v[i] = q.t[i] * v; c.w[i] = 0; }
  c.f = q.t.slice(); c.u = q.up.slice(); c.l = cross(c.u, c.f); c.q = quat(c.l, c.u, c.f);
  c.i = q.i; c.s = s; c.d = d; c.n = q.up.slice(); c.np = null; c.suelo = 4; c.air = false; c.airT = 0; c.dr = c.drOn = 0; c.boostT = 0; c.st = 0; c.vel = v; c.fuera = c.volcado = c.parado = 0;
  c.comp = [.06, .06, .06, .06]; c.sTot = c.sTot ?? s; c.q2 = q;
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
function impulso(c, r, x, y, z) { c.v[0] += x; c.v[1] += y; c.v[2] += z; par(c, r[1] * z - r[2] * y, r[2] * x - r[0] * z, r[0] * y - r[1] * x); }
// velocidad del punto r según n, contando el giro que el coche hereda de la curvatura del suelo (wt)
function velEn(c, r, n) { const a = c.w[0] + c.wt[0], b = c.w[1] + c.wt[1], d = c.w[2] + c.wt[2]; return (c.v[0] + b * r[2] - d * r[1]) * n[0] + (c.v[1] + d * r[0] - a * r[2]) * n[1] + (c.v[2] + a * r[1] - b * r[0]) * n[2]; }
function masaInv(c, r, n) { // 1 + n·((I⁻¹(r×n))×r)
  const x = r[1] * n[2] - r[2] * n[1], y = r[2] * n[0] - r[0] * n[2], z = r[0] * n[1] - r[1] * n[0];
  const a = x * c.l[0] + y * c.l[1] + z * c.l[2], b = x * c.u[0] + y * c.u[1] + z * c.u[2], d = x * c.f[0] + y * c.f[1] + z * c.f[2];
  return 1 + a * a / P.Ix + b * b / P.Iy + d * d / P.Iz;
}
const punto = (c, x, y, z) => [c.l[0] * x + c.u[0] * y + c.f[0] * z, c.l[1] * x + c.u[1] * y + c.f[1] * z, c.l[2] * x + c.u[2] * y + c.f[2] * z];
const curvaAg = (x, d) => x < 1 ? x * (1.5 - .5 * x * x) : 1 - (1 - d) * (() => { const t = clamp((x - 1) / 2.4, 0, 1); return t * t * (3 - 2 * t); })();
const util = N => N < P.carga0 ? N : P.carga0 + (N - P.carga0) * .3; // la carga extra ayuda cada vez menos

// Tablas por velocidad (m/s), ajustadas a medidas publicadas de coches arcade de contrarreloj (ver README): motor corto y agarre enorme.
const tabla = T => v => { let i = 1; while (i < T.length - 1 && v > T[i][0]) i++; const [a, x] = T[i - 1], [b, y] = T[i]; return lerp(x, y, clamp((v - a) / (b - a), 0, 1)); };
export const empuje = tabla([[0, 20], [22, 17.5], [32, 10.2], [55, 7.3], [70, 5.4], [97, 3.9], [111, 3], [121, 0]]);   // 100 km/h en 1,5 s, 200 en 4,9, 300 en 10,1
export const frenada = tabla([[0, 24], [17, 34], [30, 40], [49, 45], [67, 51], [83, 54], [139, 60]]);
export const agarre = tabla([[0, 50], [30, 55], [44, 64], [58, 68], [72, 75], [86, 81], [114, 99], [128, 107]]);       // aceleración lateral a fondo de volante
const muV = v => agarre(v) / (P.sub * (G + P.aero * v * v));
const MARCHAS = [0, 28, 44.5, 65, 95, 200];

let HALF = ANCHO; // medio ancho de la pista en uso
export function step(tr, c, inp, dt = DT) {
  if (c.done) return; HALF = tr.half || ANCHO;
  c.t += dt; c.hit = 0; c.landed = 0; c.raspa = Math.max(0, c.raspa - dt * 8);
  // --- volante
  const obj = clamp(+inp.steer || 0, -1, 1), vr0 = P.giraVol * dt; c.st += clamp(obj - c.st, -vr0, vr0); // de recto a fondo en 0,05 s, y lo mismo al soltar
  c.gas = inp.gas; c.brake = inp.brake;
  ejes(c);
  const T = locate(tr, c.p, c.i); c.i = T.i; c.q2 = T; c.h = T.h; c.d = T.d;
  let ds = T.s - c.s; if (ds < -tr.length / 2) ds += tr.length; if (ds > tr.length / 2) ds -= tr.length; c.s = T.s; c.sTot += ds;
  const n = T.n, enPista = c.suelo >= 2; c.n = n;
  // --- el suelo se curva: el coche acompaña al asfalto y nota la fuerza que eso produce
  let Nc = 0; c.wt[0] = c.wt[1] = c.wt[2] = 0;
  if (enPista && c.np) {
    const ax = c.np[1] * n[2] - c.np[2] * n[1], ay = c.np[2] * n[0] - c.np[0] * n[2], az = c.np[0] * n[1] - c.np[1] * n[0], cs = dot(c.np, n);
    if (Math.abs(ax) + Math.abs(ay) + Math.abs(az) > 1e-9 && cs > .5) {
      const k = 1 / (1 + cs), rot = v => { const x = ay * v[2] - az * v[1], y = az * v[0] - ax * v[2], z = ax * v[1] - ay * v[0]; return [v[0] + x + k * (ay * z - az * y), v[1] + y + k * (az * x - ax * z), v[2] + z + k * (ax * y - ay * x)]; };
      const v2 = rot(c.v); Nc = ((v2[0] - c.v[0]) * n[0] + (v2[1] - c.v[1]) * n[1] + (v2[2] - c.v[2]) * n[2]) / dt;
      c.v = v2; c.w = rot(c.w); giraQ(c, ax, ay, az); ejes(c); c.wt[0] = ax / dt; c.wt[1] = ay / dt; c.wt[2] = az / dt;
      const pega = Nc < 0 && c.suelo >= 3 ? Math.min(P.adhesion, -Nc) : 0, x = -(clamp(Nc, -1e9, P.cargaMax) + pega) * dt;
      c.v[0] += n[0] * x; c.v[1] += n[1] * x; c.v[2] += n[2] * x;
    }
  }
  c.nc = Nc; c.np = enPista ? [n[0], n[1], n[2]] : null;
  // --- gravedad (en el looping la cuesta frena menos) y carga aerodinámica
  if (T.loop && enPista) { const gn = -G * n[1], kt = .35; c.v[0] += (n[0] * gn * (1 - kt)) * dt; c.v[1] += (-G * kt + n[1] * gn * (1 - kt)) * dt; c.v[2] += (n[2] * gn * (1 - kt)) * dt; }
  else c.v[1] -= G * dt;
  const v2 = dot(c.v, c.v); c.vel = Math.sqrt(v2);
  if (enPista) { const x = -(P.aero * v2 + (T.loop ? 12 : 0)) * dt; c.v[0] += n[0] * x; c.v[1] += n[1] * x; c.v[2] += n[2] * x; }
  // --- suspensión
  let toca = 0; const topes = [], comp0 = c.comp.slice();
  for (let i = 0; i < 4; i++) {
    const r = punto(c, RUEDAS[i][0] * P.via, 0, RUEDAS[i][1] * P.a), W = locate(tr, [c.p[0] + r[0], c.p[1] + r[1], c.p[2] + r[2]], c.i), cs = dot(c.u, W.n);
    let x = -1;
    if (!W.gap && Math.abs(W.d) < HALF + .4 && W.h > -.9 && cs > .35) x = L0 - W.h / cs;
    if (x > 0) {
      toca++;
      const vn = velEn(c, r, W.n), F = Math.max(0, P.k * Math.min(x, P.tope) + P.k3 * Math.pow(Math.min(x, P.tope), 3) * .5 - (vn < 0 ? P.cb : P.cr) * vn);
      impulso(c, r, W.n[0] * F * dt, W.n[1] * F * dt, W.n[2] * F * dt);
      c.carga[i] += (F - c.carga[i]) * Math.min(1, dt * 45);
      if (x > P.tope) topes.push([r, W.n, x - P.tope, masaInv(c, r, W.n)]);
    } else c.carga[i] *= Math.max(0, 1 - dt * 30);
    c.toca[i] = x > 0 ? 1 : 0; c.comp[i] = clamp(x, -.06, P.tope + .02);
  }
  const antes = c.air; c.suelo = toca; c.air = toca === 0;
  if (c.air) c.airT += dt;
  if (toca >= 1) conduce(tr, c, inp, T, dt); else vuela(tr, c, inp, T, dt);
  // --- topes de suspensión y carrocería contra el suelo
  if (antes && !c.air && c.airT > .12) c.landed = Math.max(c.landed, -dot(c.v, n));
  const golpe0 = -dot(c.v, n);
  for (let it = 0; it < 5 && topes.length; it++) for (const [r, m, pen, K] of topes) {
    const vn = velEn(c, r, m), bias = Math.min(2.5, pen * 14); if (vn < bias) { const j = (bias - vn) / K; impulso(c, r, m[0] * j, m[1] * j, m[2] * j); }
  }
  if (topes.length && golpe0 > 6) c.landed = Math.max(c.landed, golpe0);
  if (!c.air) c.airT = 0;
  if (dot(c.u, n) < .75 || c.air) carroceria(tr, c, dt);
  muros(tr, c, T, dt);
  // --- mover
  const wm = Math.hypot(c.w[0], c.w[1], c.w[2]); if (wm > 9) for (let i = 0; i < 3; i++) c.w[i] *= 9 / wm;
  for (let i = 0; i < 3; i++) c.p[i] += c.v[i] * dt;
  giraQ(c, c.w[0] * dt, c.w[1] * dt, c.w[2] * dt);
  vigila(tr, c, inp, T, dt);
  if (c.sTot >= tr.length) { c.done = true; c.t -= (c.sTot - tr.length) / Math.max(5, dot(c.v, T.t)); }
}

function conduce(tr, c, inp, T, dt) {
  const n = T.n, st = c.st;
  let fn = dot(c.f, n); const F = norm([c.f[0] - n[0] * fn, c.f[1] - n[1] * fn, c.f[2] - n[2] * fn]), D = cross(F, n); // adelante y derecha sobre el asfalto
  const vf = dot(c.v, F), vr = dot(c.v, D), wr = -dot(c.w, n), va = Math.abs(vf), v = Math.hypot(vf, vr);
  const mu = muV(v), NF = c.carga[0] + c.carga[1], NR = c.carga[2] + c.carga[3], uF = util(NF), uR = util(NR), a = P.a;
  // turbo del suelo
  if (T.boost && Math.abs(T.d) < 6 && vf > 0) c.boostT = P.turboT;
  // --- motor y frenos
  let ax = 0;
  if (inp.gas > 0) ax += inp.gas * empuje(v) * (c.cambio > 0 ? .6 : 1);
  // el freno frena siempre con toda su fuerza mientras se pisa; girando entra en 0,15 s, para que un toque corto cueste poco
  const pisa = inp.brake > .25, gira = Math.abs(st) > .3; c.frenoD = pisa ? (c.frenoD || 0) + dt : 0; c.neutro = !pisa && Math.abs(st) < .1 ? (c.neutro || 0) + dt : 0; c.finDr = Math.max(0, (c.finDr || 0) - dt);
  if (inp.brake > 0) ax += vf > 1.5 ? -inp.brake * frenada(v) * (gira ? lerp(.4, 1, Math.min(1, c.frenoD / .15)) : 1) : vf > -13 ? -inp.brake * 16 : 0;
  if (!inp.gas && !inp.brake) ax -= clamp(vf, -1, 1) * P.retiene;
  if (c.boostT > 0) { c.boostT -= dt; if (v < P.vtope) ax += P.turbo; }
  if (v > 121) ax -= (v - 121) * .8;
  // --- derrape: se provoca frenando con el volante girado (o al caer cruzado) y se gobierna con el volante
  const beta = va > 3 || v > 6 ? Math.atan2(vr, vf) : 0; c.beta = beta;
  if (!c.drOn && vf > 0 && c.suelo >= 3 && !T.loop) {
    if (pisa && c.frenoD < .12 && gira && v > 24) { c.drOn = 1; c.drS = Math.sign(st); c.drT = 0; c.drPico = 0; }
    else if (Math.abs(beta) > .24 && v > 20 && c.muroT <= 0 && !c.finDr && !pisa) { c.drOn = 1; c.drS = -Math.sign(beta); c.drT = 0; c.drPico = Math.abs(beta); }
  }
  c.frenoT = inp.brake > .25 ? .4 : Math.max(0, (c.frenoT || 0) - dt);
  if (c.drOn) {
    c.drT += dt; const cruce = -beta * c.drS, dentro = st * c.drS; c.drPico = Math.max(c.drPico, cruce);
    if (dentro < -.25 && cruce < .08) { if (c.frenoT > 0 && v > 24) { c.drS = -c.drS; c.drT = 0; c.drPico = 0; } else c.drOn = 0; }
    else if (v < 16 || vf < 0 || (c.drT > .22 && cruce < .055 && inp.brake < .25) || (c.drT > .5 && c.drPico < .08)) c.drOn = 0;
  }
  // freno mantenido: deja de derrapar y frena. Volante suelto: recupera agarre y sigue hacia donde apunta el morro
  if (c.drOn && (c.frenoD > P.toque || c.neutro > .06)) { c.drOn = 0; c.finDr = .8; }
  c.dr += (c.drOn - c.dr) * Math.min(1, dt * (c.drOn ? 16 : 10));
  // --- neumáticos traseros
  const vq = Math.max(va, 9), vrR = vr - wr * a, vrF = vr + wr * a, alR = Math.atan2(vrR, vq), xR = Math.abs(alR) / P.pico;
  const gR = lerp(curvaAg(xR, P.desliza), Math.min(1, xR * .9) * P.desliza2 * (inp.brake > .25 ? .82 : 1), c.dr); let FR = -Math.sign(alR) * mu * uR * gR * (T.loop ? 2 : 1); // (abajo se reparte con el volante suelto)
  // --- neumáticos delanteros: el volante pide una fuerza lateral, siempre dentro de lo que el agarre da
  const cap = (T.loop ? 2 : 1) * mu * Math.min(uF, uR * P.sub), capT = Math.min(2 * cap, Math.max(P.giroMax * Math.max(va, 2), 3)); c.amax = capT;
  const reversa = vf < -.5 ? -1 : 1;
  let lat = st * capT;
  if (T.loop && vf > 12) {
    const psi = Math.atan2(dot(c.v, T.r), dot(c.v, T.t)); lat = clamp(v * v * T.kr + v * 5 * (clamp(st * .16 - T.d * .012, -.2, .2) - psi) + G * D[1] * .35, -90, 90); c.drOn = 0;
  }
  let FF = lat / 2, limF = T.loop ? 60 : mu * uF;
  // con el volante suelto el morro se queda donde está: las cuatro ruedas empujan por igual, quitan el resbalón lateral y aguantan el peralte, sin girar el coche
  // lo mismo al frenar girando o al salir de un derrape: la trayectoria va hacia el morro, y el morro gira menos cuanto más cruzado está
  const recupera = !c.drOn && (pisa && gira || c.finDr > 0) ? 1 : 0, cruzado = clamp((Math.abs(beta) - .07) / .12, 0, 1), suelto = T.loop || va < 6 ? 0 : Math.max(recupera * Math.max(cruzado, .35), clamp(1 - Math.abs(st) / .15, 0, 1)) * (1 - c.dr);
  if (suelto > 0) { const X = clamp(-vr * 24 + G * D[1], -2 * cap, 2 * cap) / 2; FF = lerp(FF, X, suelto); FR = lerp(FR, X, suelto); }
  const wObj = (FF + FR) / Math.max(v, 6);
  if (c.dr > .02) {
    const cruce = -beta * c.drS, dentro = clamp(st * c.drS, -1, 1), bM = lerp(P.bMax0, P.bMax1, clamp((v - 30) / 60, 0, 1)) * (pisa ? .4 : 1);
    // sin tocar nada el derrape sigue y se cierra poco a poco; hacia dentro cierra más la curva (y cuesta velocidad); contravolante lo corta
    const pide = dentro > .05 ? bM * Math.pow(dentro, .75) : 0; if (c.drT < .05) c.bT = pide;
    c.bT = dentro < -.05 ? 0 : pide >= (c.bT || 0) ? pide : pide + (c.bT - pide) * Math.exp(-dt / (dentro > .15 ? .15 : P.sostiene));
    if (Math.abs(dentro) <= .05) c.bT = Math.min(c.bT, Math.max(0, cruce) + .05); // al soltar se queda con el ángulo que lleva, no con el que pedía
    const bObj = c.bT, aL = (FF * 0 + FR + limF * .95 * c.drS * Math.max(.25, dentro)) / Math.max(v, 8);
    // giro que lleva el ángulo de derrape hacia el que pide el volante
    const w = dot2(c, D, dt, v) + c.drS * clamp(P.kB * (bObj - cruce), -3.4, 3), M = P.kW * (w - wr);
    const FD = clamp((P.Iy * M + FR * a) / a, -limF * 1.06, limF * 1.06);
    FF = lerp(FF, FD, c.dr); par2(c, n, clamp(M - (FF * a - FR * a) / P.Iy, -P.par, P.par) * c.dr * dt);
  }
  if (c.dr < .98 && va >= 6) {
    c.wd = (c.wd ?? 0) + (lat / Math.max(v, 6) * (1 - .85 * recupera * cruzado * (st * beta < 0 ? 1 : 0)) - (c.wd ?? 0)) * Math.min(1, dt / lerp(P.tauG, .012, suelto));
    par2(c, n, clamp((c.wd - wr) * P.kG, -P.parG, P.parG) * (1 - c.dr) * Math.min(1, (va - 6) / 8) * dt);
  } else c.wd = wr;
  if (c.dr < .02 && va < 14) { // a baja velocidad manda la dirección, no el deslizamiento
    const k = 1 - va / 14, w = reversa * st * Math.min(P.giroMax, va * .42); par2(c, n, clamp((w - wr) * 14, -30, 30) * k * dt);
  }
  const bF = Math.atan2(vrF, vq); c.delta += (clamp(bF + (Math.abs(limF) > 1 ? FF / limF : 0) * P.pico * 1.2 + st * .06, -.62, .62) - c.delta) * Math.min(1, dt * 30);
  c.giro = wr; c.patina[0] = Math.abs(FF) / Math.max(4, limF); c.patina[1] = xR * (.35 + .65 * Math.min(1, v / 25));
  if (c.dr > .3) ax += Math.abs(FR * Math.sin(beta)) * P.alivio;
  // amortiguar la guiñada tras un golpe para que no haga un trompo
  if (c.muroT > 0) { c.muroT -= dt; par2(c, n, -(wr) * 5 * dt); }
  // --- aplicar fuerzas (algo por debajo del centro de masas: la carrocería se inclina)
  const cd = Math.cos(c.delta * .5), sd = Math.sin(c.delta * .5), hB = .13, k = Math.min(1, c.suelo / 3);
  const rF = [F[0] * a - n[0] * hB, F[1] * a - n[1] * hB, F[2] * a - n[2] * hB], rR = [-F[0] * a - n[0] * hB, -F[1] * a - n[1] * hB, -F[2] * a - n[2] * hB];
  const mF = FF * dt * k * (c.toca[0] + c.toca[1] ? 1 : 0), mR = FR * dt * k * (c.toca[2] + c.toca[3] ? 1 : 0), mx = ax * dt * k;
  impulso(c, rF, D[0] * mF * cd - F[0] * mF * sd * .5, D[1] * mF * cd - F[1] * mF * sd * .5, D[2] * mF * cd - F[2] * mF * sd * .5);
  impulso(c, rR, D[0] * mR + F[0] * mx, D[1] * mR + F[1] * mx, D[2] * mR + F[2] * mx);
  // cambio de marchas (sonido y un tironcito)
  let g = 1; while (g < 5 && v > MARCHAS[g] * (g < c.marcha ? .9 : 1)) g++;
  if (c.cambio > 0) c.cambio -= dt; if (g !== c.marcha) { if (g > c.marcha) c.cambio = .09; c.marcha = g; }
}
const par2 = (c, n, wr) => { c.w[0] -= n[0] * wr; c.w[1] -= n[1] * wr; c.w[2] -= n[2] * wr; };
function dot2(c, D, dt, v) { // velocidad con que gira la trayectoria (filtrada)
  const l = c.latF ?? 0, x = c.v, y = c.vp || x, a = ((x[0] - y[0]) * D[0] + (x[1] - y[1]) * D[1] + (x[2] - y[2]) * D[2]) / dt;
  c.latF = l + (clamp(a, -110, 110) - l) * Math.min(1, dt * 25); c.vp = [x[0], x[1], x[2]]; return c.latF / Math.max(v, 8);
}

function vuela(tr, c, inp, T, dt) {
  // en el aire: vuela como una piedra y conserva el giro con el que despegó; un toque de freno lo detiene en seco y mantenerlo lo frena un poco
  const L = sampleAt(tr, c.s + Math.min(60, c.vel * .35)), ob = norm([L.up[0] * .8, L.up[1] * .8 + .2, L.up[2] * .8]), e = cross(c.u, ob), am = inp.brake > .3 ? 16 : .5;
  for (let i = 0; i < 3; i++) c.w[i] += (e[i] * P.aireAyuda - c.w[i] * am) * dt;
  const wr = -dot(c.w, c.u); if (c.st * wr < 0 && Math.abs(c.st) > .1) { const k = Math.min(1, dt * 4) * wr; for (let i = 0; i < 3; i++) c.w[i] += c.u[i] * k; } // contravolante en el aire: para el giro
  const x = 1 - (.03 + (inp.brake > .3 ? .1 : 0)) * dt; c.v[0] *= x; c.v[1] *= x; c.v[2] *= x;
  c.dr = Math.max(0, c.dr - dt * 2); c.vp = null; if (c.boostT > 0) c.boostT -= dt; c.patina[0] = c.patina[1] = 0; c.beta = 0;
}

function carroceria(tr, c, dt) {
  for (const [x, z] of ESQ) for (const y of [-.28, .55]) {
    const r = punto(c, x * .85, y, z), W = locate(tr, [c.p[0] + r[0], c.p[1] + r[1], c.p[2] + r[2]], c.i);
    if (W.gap || W.h > 0 || W.h < -1.1 || Math.abs(W.d) > HALF + .3) continue;
    const vn = velEn(c, r, W.n), bias = Math.min(3, -W.h * 12); if (vn >= bias) continue;
    const j = (bias - vn) / masaInv(c, r, W.n); impulso(c, r, W.n[0] * j, W.n[1] * j, W.n[2] * j);
    const vt = [c.v[0] - W.n[0] * vn, c.v[1] - W.n[1] * vn, c.v[2] - W.n[2] * vn], m = Math.hypot(...vt) || 1, k = -Math.min(.35 * j, m * .3) / m; impulso(c, r, vt[0] * k, vt[1] * k, vt[2] * k);
    c.landed = Math.max(c.landed, -vn); c.raspa = Math.max(c.raspa, .5);
  }
}

function muros(tr, c, T, dt) {
  if (T.gap && !T.malla || Math.abs(T.d) < HALF - 2.9 || Math.abs(T.d) > HALF + .6) return;
  const lim = HALF - .05;
  for (let it = 0; it < 2; it++) for (const [x, z] of ESQ) {
    const r = punto(c, x, -.1, z), W = locate(tr, [c.p[0] + r[0], c.p[1] + r[1], c.p[2] + r[2]], c.i), pen = Math.abs(W.d) - lim;
    if (pen <= 0 || pen > 2.6 || W.gap && !W.malla || W.h < (W.malla ? -2 : -.8) || W.h > (W.malla ? 7.5 : 2.6)) continue; // junto al salto hay una malla alta
    const s = -Math.sign(W.d), m = [W.r[0] * s, W.r[1] * s, W.r[2] * s], vn = velEn(c, r, m);
    if (!it) { const e = Math.min(pen, .5) * .25; for (let i = 0; i < 3; i++) c.p[i] += m[i] * e; }
    if (vn < 0) {
      const red = W.malla && c.air, j = -(1 + (vn < -3 ? P.rebote : 0)) * vn / (red ? 1 : masaInv(c, r, m));
      if (red) for (let i = 0; i < 3; i++) { c.v[i] += m[i] * j; c.w[i] *= .8; } else impulso(c, r, m[0] * j, m[1] * j, m[2] * j); // la malla cede: frena sin voltear el coche
      // rozar cuesta poco, chocar mucho: la pérdida crece con el cuadrado de la velocidad contra el muro y se cobra una vez por golpe
      const vt = dot(c.v, W.t), av = Math.abs(vt); if (c.muroT <= 0) { c.muroV = 0; c.muroTope = av * P.golpeMax; }
      const debe = Math.min(c.muroTope, vn * vn * P.golpe2 - vn * P.golpe1), nuevo = -vn > 2 ? Math.max(0, debe - c.muroV) : 0; c.muroV = Math.max(c.muroV, -vn > 2 ? debe : 0);
      const k = -Math.sign(vt) * Math.min(av, nuevo + (-vn > 2 ? 0 : P.roceMuro * j)); c.v[0] += W.t[0] * k; c.v[1] += W.t[1] * k; c.v[2] += W.t[2] * k;
      if (-vn > 1.2) { c.hit = Math.max(c.hit, -vn); c.muroT = .3; }
      c.raspa = 1; c.raspaLado = Math.sign(W.d); c.drOn = 0;
    }
  }
}

function vigila(tr, c, inp, T, dt) {
  if (c.suelo === 4 && !T.loop && !T.gap && !T.rampa && Math.abs(c.d) < HALF - 1.5 && c.v[0] * T.t[0] + c.v[1] * T.t[1] + c.v[2] * T.t[2] > 12) { c.segT += dt; if (c.segT > .25) { c.segT = 0; c.seguro = { s: c.s, v: c.vel }; } }
  c.fuera = T.h < -4 || Math.abs(T.d) > HALF + 9 || c.p[1] < -4.3 ? c.fuera + dt : 0;
  c.volcado = !c.air && c.suelo < 3 || dot(c.u, T.n) < .2 && T.h < 1.6 ? c.volcado + dt : 0;
  const al = dot(c.f, T.t); c.parado = (c.vel < 2.5 && c.t > 1.5 || c.vel < 14 && al < .4 || al < -.3 && dot(c.v, T.t) < -3) && inp.gas > .3 && !c.air ? c.parado + dt : 0; // quieto, encajado o en sentido contrario
  if (c.parado > .7 && Math.abs(T.d) < HALF && !T.loop && !T.gap) { const st = c.sTot; coloca(tr, c, c.s, clamp(T.d, -HALF + 3, HALF - 3), 16); c.sTot = st; c.vp = null; c.recoloca = 1; } // encajado contra el muro: se endereza y sigue
  else if (c.fuera > .3 || c.volcado > 1.3 || c.parado > .7 || c.airT > 4.5) respawn(tr, c);
}
export function respawn(tr, c) {
  const s = Math.max(6, c.seguro.s - 45), i0 = sampleAt(tr, s).i; let v = clamp(c.seguro.v * .8, 25, 62);
  for (let k = 0; k < 110; k++) { const q = tr.pts[(i0 + k) % tr.N]; if (q.gap || q.loop) { v = Math.max(v, 64); break; } } // si viene el salto o el looping, con velocidad para pasarlo
  const m = c.sTot - c.s; let ds = s - c.s; if (ds > tr.length / 2) ds -= tr.length; if (ds < -tr.length / 2) ds += tr.length;
  coloca(tr, c, s, 0, v); c.sTot = m + (s - ds) + ds; c.fell++; c.muroT = 0; c.vp = null;
}

// punto donde la rueda i toca el suelo (para humo y marcas)
export function pieRueda(c, i) { const r = punto(c, RUEDAS[i][0] * P.via, -(L0 - Math.max(0, c.comp[i])), RUEDAS[i][1] * P.a); return [c.p[0] + r[0], c.p[1] + r[1], c.p[2] + r[2]]; }
export const lateral = (c, x, y, z) => { const r = punto(c, x, y, z); return [c.p[0] + r[0], c.p[1] + r[1], c.p[2] + r[2]]; };

// --- piloto automático: sigue una trazada d(s) y frena según la curva que viene
export function planea(tr, trazada = () => 0, k = 1) {
  const N = tr.N, path = tr.pts.map(q => { const d = trazada(q.s); return [q.p[0] + q.r[0] * d, q.p[1] + q.r[1] * d, q.p[2] + q.r[2] * d]; });
  const kap = tr.pts.map((q, i) => { const w = 5, a = path[(i - w + N) % N], b = path[i], e = path[(i + w) % N], u = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), z = norm([e[0] - b[0], e[1] - b[1], e[2] - b[2]]), l = (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) + Math.hypot(e[0] - b[0], e[1] - b[1], e[2] - b[2])) / 2; return dot([z[0] - u[0], z[1] - u[1], z[2] - u[2]], q.r) / l; });
  const vm = tr.pts.map((q, i) => {
    const kk = Math.abs(kap[i]); if (q.loop || q.gap || kk < 1e-4) return 140; let v = 20;
    for (; v < 140; v += 1) { const lado = -G * q.r[1] * Math.sign(kap[i]), N2 = G * q.up[1] + P.aero * v * v + Math.max(0, v * v * kap[i] * -Math.sign(1) * 0) + v * v * kk * Math.sqrt(Math.max(0, 1 - q.up[1] * q.up[1])); if (v * v * kk * q.up[1] - lado > 2 * muV(v) * util(N2 / 2) * P.sub * k) break; } return v;
  });
  for (let r = 0; r < 2; r++) for (let i = N - 1; i >= 0; i--) { const b = vm[(i + 1) % N]; vm[i] = Math.min(vm[i], Math.sqrt(b * b + 2 * 44 * tr.pts[i].len)); }
  return { d: tr.pts.map(q => trazada(q.s)), kap, vm };
}
export function autopilot(tr, c, plan) {
  const v = Math.max(c.vel, 8), Ld = 7 + v * .24, q = sampleAt(tr, c.s + Ld), i = q.i, d = plan ? plan.d[i] : 0;
  const o = [q.p[0] + q.r[0] * d - c.p[0], q.p[1] + q.r[1] * d - c.p[1], q.p[2] + q.r[2] * d - c.p[2]], T = c.q2, D = cross(norm(c.v[0] || c.v[1] || c.v[2] ? c.v : c.f), T.n);
  const dist = Math.hypot(...o) || 1, sen = clamp(dot(o, D) / dist, -1, 1); let al = 2 * v * v * sen / dist + G * D[1];
  const steer = clamp(al / Math.max(10, c.amax), -1, 1), vm = plan ? plan.vm[Math.min(tr.N - 1, c.i + 2)] : 200;
  return { steer: Math.abs(steer) < .02 ? 0 : steer, gas: c.vel > vm + 1 ? 0 : 1, brake: c.vel > vm + 2.5 && Math.abs(steer) < .28 ? clamp((c.vel - vm) / 6, .2, 1) : c.vel > vm + 2.5 ? .2 : 0, digital: false };
}

// piloto que repite una trazada guardada: d(s) lateral, ritmo v(s) y derrapes en sitios concretos
export function pilotoCasa(tr, g) {
  const K = g.d.length, crom = (a, x) => { const i = Math.floor(x), t = x - i, h = j => a[clamp(j, 0, K - 1)], p0 = h(i - 1), p1 = h(i), p2 = h(i + 1), p3 = h(i + 2); return .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t); };
  const plan = planea(tr, s => clamp(crom(g.d, s / tr.length * (K - 1)), -HALF + 1.6, HALF - 1.6), 1); for (let i = 0; i < tr.N; i++) plan.vm[i] *= clamp(crom(g.v, tr.pts[i].s / tr.length * (K - 1)), .7, 1.4);
  return c => { const a = autopilot(tr, c, plan); a.gas *= g.gas; for (const x of g.der) if (c.s > x.s && c.s < x.s + x.l) { a.brake = c.s < x.s + x.f ? 1 : 0; a.gas = g.gas; a.steer = x.st * x.sg; } return a; };
}
