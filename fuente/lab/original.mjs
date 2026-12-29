// Banco de referencia: el coche de estadio original en el aire y contra el suelo, a 100 pasos por segundo con subpasos, tal y como
// lo describe su comunidad (fuentes en el README). El código es propio y solo sirve para comparar: el juego usa src/phys.js.
// Mundo de planos: { p: punto, n: normal, dentro: q => ¿el punto q está en ese trozo? }. Ejes del coche: x izquierda, y arriba, z delante.
import { E, fuerzas, nuevoEstado } from '../src/fuerzas.js';
const G = 10, IN = [.48, .48, 1.2], CM = [0, .4385, .2883];
const de = (x, y, z) => [x - CM[0], y - CM[1], z - CM[2]];
export const RUEDA = [de(.863, .3525, 1.7821), de(-.863, .3525, 1.7821), de(-.885, .3525, -1.2055), de(.885, .3525, -1.2055)]; // di, dd, td, ti
const giraX = (a, r) => ({ r, a }); // elipsoide inclinado `a` radianes hacia arriba por delante
export const CARROCERIA = [{ c: de(0, .4713, .2191), ...giraX(-.0596, [.4391, .362, 1.9015]) }, { c: de(0, .4488, -.2079), ...giraX(-.0457, [.9683, .3627, 1.6823]) }, { c: de(0, .6528, -.8976), ...giraX(-.0469, [1.0209, .5152, 1.038]) }, { c: de(-.0155, .3633, 1.7536), ...giraX(0, [.9053, .2834, .3848]) }];
const RR = [.182, .364, .364];
const mas = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], por = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], largo = a => Math.hypot(a[0], a[1], a[2]);
const aMundo = (c, v) => [0, 1, 2].map(i => c.l[i] * v[0] + c.u[i] * v[1] + c.f[i] * v[2]), aLocal = (c, v) => [por(c.l, v), por(c.u, v), por(c.f, v)];
function ejes(c) { const [x, y, z, w] = c.q; c.l = [1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y)]; c.u = [2 * (x * y - w * z), 1 - 2 * (x * x + z * z), 2 * (y * z + w * x)]; c.f = [2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y)]; }

/** p: posición del centro de masas; v: velocidad; q: giro (x, y, z, w); w: velocidad de giro en el mundo. */
export function coche({ p, v = [0, 0, 0], q = [0, 0, 0, 1], w = [0, 0, 0], abs = .2, suelo = false }) {
  const c = { p: [...p], v: [...v], q: [...q], w: [...w], e: nuevoEstado(), st: 0, abs: Array.isArray(abs) ? [...abs] : [abs, abs, abs, abs], va: [0, 0, 0, 0], come: [0, 0, 0, 0], toca: [0, 0, 0, 0].fill(suelo ? 1 : 0), ns: [0, 1, 2, 3].map(() => [0, suelo ? 1 : 0, 0]), pc: RUEDA.map(r => [r[0], -.46, r[2]]), esc: suelo ? 3 : 2.5, roce: 0, Fa: [0, 0, 0], aire: [...w], algo: 0, lado: 0, t: 0, golpes: 0 };
  ejes(c); c.aire = aLocal(c, c.w); return c;
}
function empuja(c, J, r) { // impulso en ejes del coche, en el punto r desde el centro de masas
  c.v = mas(c.v, aMundo(c, J)); const m = cruz(r, J); c.w = mas(c.w, aMundo(c, [m[0] * IN[0] * .55, m[1] * IN[1] * .55, m[2] * IN[2] * .55]));
}
function choque(vel, n, r, queda) { // lo que hay que empujar para quitar una parte (1 - queda) de la velocidad contra n
  const a = cruz(r, n), b = [a[0] * IN[0], a[1] * IN[1], a[2] * IN[2]], k = 1 + por(n, cruz(b, r)); return (queda - 1) * por(vel, n) / k;
}
function fuerza(c, m, dt) {
  let F = aLocal(c, [0, -G * c.esc, 0]); F = mas(F, aLocal(c, c.v), -c.roce); let M = [0, 0, 0]; const vl = aLocal(c, c.v), wl = aLocal(c, c.w), toca = c.toca.some(x => x);
  for (let i = 0; i < 4; i++) { const ef = c.abs[i] - c.come[i], a = ef + (.2 - ef) * dt * 5; c.va[i] = (a - c.abs[i]) / dt; c.abs[i] = a; c.come[i] = 0; }
  c.st += Math.max(-20 * dt, Math.min(20 * dt, (m.steer || 0) - c.st)); c.esc = toca ? 3 : 2.5; c.roce = toca ? 0 : .03;
  const v = largo(vl); if ((c.e.reversa ? m.brake : m.gas) < 1e-5 && v > 1e-6) F = mas(F, vl, -(1 + .3 * v) / v);
  if (c.lado) c.e.paredT = E.paredT; if (c.e.paredT > 0 && v > 1e-6) { const k = v * 3.6, z = k >= 400 ? 70 : k >= 200 ? 48 : k >= 100 ? 24 : k >= 50 ? 12 : 0; F = mas(F, vl, -z / v); c.e.paredT -= dt; }
  const carga = [0, 1, 3, 2].map(i => c.toca[i] ? Math.max(1e-3, 40 * (.2 - c.abs[i])) : 0), de = Math.abs(c.u[1]), sube = (x, a, b) => x < a ? 0 : x > b ? 1 : 1 - Math.cos((x - a) / (b - a) * Math.PI / 2);
  for (let i = 0; i < 4; i++) if (c.toca[i]) {
    const f = 40 * (.2 - c.abs[i]) - c.va[i], r = RUEDA[i]; F = mas(F, [0, f, 0]); M = mas(M, cruz(r, [0, f, 0]));
    const g = cruz(c.pc[i], c.Fa); M = mas(M, [.05 * g[0], 0, .05 * g[2]]);
  }
  E.puro = true; const S = fuerzas(c.e, vl[2], -vl[0], -wl[1], c.st, m.gas || 0, m.brake || 0, carga, dt, sube(de, .3, .7), sube(de, .4, .7));
  if (toca) { F = mas(F, [-S[1], 0, S[0]]); M = mas(M, [0, -S[2] / IN[1], 0]); const q = vl[0] * vl[0] / (Math.abs(vl[2]) + 1), z = q < 1 ? .8 * q : q < 10 ? .8 + .2 * (q - 1) / 9 : 1; M[2] -= Math.sign(vl[0]) * z; }
  // en el aire
  let tq = [-wl[0], -wl[1], -wl[2]], con = [...wl], st = -(m.steer || 0); // con: giro que se impone. st: a la izquierda +, como el giro
  if (toca || c.algo) c.aire = [...wl];
  else {
    let k = 1; const a = c.aire;
    if (st > 1e-5 && a[1] > 0 || st < -1e-5 && a[1] < 0) { if (Math.abs(wl[1]) > 3.14) { k = 3; a[1] = wl[1]; } } else { if (Math.abs(st) > 1e-5 && a[1]) k = 3; a[1] = wl[1]; }
    con[1] = a[1]; if ((m.brake || 0) > 1e-5 && a[0] > 0) a[0] = 0; else a[0] = wl[0]; con[0] = a[0]; tq = tq.map(x => x * k); c.w = aMundo(c, con);
  }
  if (!toca) { const l = largo(tq); M = mas(M, tq, .4 + .2 * l); }
  c.Fa = F; c.F = F; c.M = M; c.toca = [0, 0, 0, 0]; c.ns = c.ns.map(() => [0, 0, 0]); c.algo = 0; c.lado = 0;
}
function mueve(c, dt) {
  const F = aMundo(c, c.F), a = aMundo(c, [c.M[0] * IN[0], c.M[1] * IN[1], c.M[2] * IN[2]]), [wx, wy, wz] = c.w, [x, y, z, w] = c.q; c.p = mas(c.p, c.v, dt);
  const q = [x + (wx * w + wy * z - wz * y) * .5 * dt, y + (wy * w + wz * x - wx * z) * .5 * dt, z + (wz * w + wx * y - wy * x) * .5 * dt, w - (wx * x + wy * y + wz * z) * .5 * dt], k = Math.hypot(...q); c.q = q.map(e => e / k); c.v = mas(c.v, F, dt); c.w = mas(c.w, a, dt); ejes(c);
}
function choca(c, mundo) {
  const L = [];
  for (const P of mundo) {
    const n = aLocal(c, P.n), prueba = (cen, r, a, rueda) => { // elipsoide contra plano
      const co = Math.cos(a), si = Math.sin(a), m = [n[0], co * n[1] - si * n[2], si * n[1] + co * n[2]], s = [r[0] * r[0] * m[0], r[1] * r[1] * m[1], r[2] * r[2] * m[2]], sup = Math.hypot(r[0] * m[0], r[1] * m[1], r[2] * m[2]), S = [s[0] / sup, (co * s[1] + si * s[2]) / sup, (-si * s[1] + co * s[2]) / sup];
      const w = mas(c.p, aMundo(c, cen)), h = por(mas(w, P.p, -1), P.n); if (h >= sup || h < 0) return; const pos = mas(cen, S, -h / sup), pm = mas(c.p, aMundo(c, pos)); if (P.dentro && !P.dentro(pm)) return;
      L.push({ n, pos, rep: S.map(e => e * (1 - h / sup)), rueda, cen, pm });
    };
    for (let i = 0; i < 4; i++) prueba([RUEDA[i][0], RUEDA[i][1] - c.abs[i], RUEDA[i][2]], RR, 0, i); for (const b of CARROCERIA) prueba(b.c, b.r, b.a, -1);
  }
  L.sort((a, b) => a.pm[0] - b.pm[0] || a.pm[1] - b.pm[1] || a.pm[2] - b.pm[2]); const sale = [];
  for (const k of L) {
    const { n, pos, rep, rueda: i } = k, wl = aLocal(c, c.w), vel = mas(aLocal(c, c.v), cruz(wl, pos)), vn = por(n, vel); c.algo = 1;
    if (i < 0) {
      c.golpes++; let R = rep; if (n[1] < -.75) R = n.map(e => e * por(n, rep)); sale.push(aMundo(c, R));
      if (vn < 0) { let t = mas(vel, n, -vn); const lt = largo(t), tope = -vn * .3; if (lt > tope) t = t.map(e => e * tope / lt); const d = mas(t, n, vn).map(e => -e), l = largo(d); if (l > 1e-5) { const u = d.map(e => e / l); empuja(c, u.map(e => e * choque(vel, u, pos, .5)), pos); } }
      continue;
    }
    const suelo = Math.abs(n[0]) < Math.SQRT1_2; c.toca[i] = suelo ? 1 : 0; if (suelo) c.ns[i] = mas(c.ns[i], n); else c.lado = 1; c.pc[i] = pos;
    let y = rep[1], a = y <= 0; const R = [...rep]; if (!a) { if (y >= c.abs[i]) { a = true; y = c.abs[i]; } c.come[i] = Math.max(c.come[i], y); R[1] -= y; } sale.push(aMundo(c, R));
    if (vn < 0) {
      if (!suelo) { const r = [pos[0], 0, pos[2]]; empuja(c, n.map(e => e * choque(vel, n, r, .5)), r); }
      else { const ve = n[1] * vn; if (a || ve >= 0) empuja(c, n.map(e => e * choque(vel, n, pos, .8)), pos); else { const u = [vel[0], vel[1] - ve, vel[2]]; if (por(n, u) < 0) empuja(c, n.map(e => e * choque(u, n, k.cen, .8)), k.cen); } }
    }
  }
  if (sale.length) { let s = [...sale[0]]; for (const b of sale.slice(1)) { const m2 = por(s, s); let d = por(s, b); if (d > 0 && m2 > 1e-10) s = mas(s, s, -Math.min(d, m2) / m2); s = mas(s, b); } const l = largo(s); if (l > .01) c.p = mas(c.p, s, (l - .01) / l); }
}
/** Un paso de 10 ms: { gas, brake, steer }. */
export function paso(c, m, mundo) { const n = Math.min(1000, Math.floor(.01 * (largo(c.v) + largo(c.w)) / .3) + 1), dt = .01 / n; for (let i = 0; i < n; i++) { fuerza(c, m, dt); mueve(c, dt); choca(c, mundo); } c.t += .01; c.sub = n; }
export const angulos = c => ({ cab: Math.asin(c.f[1]) * 180 / Math.PI, bal: Math.asin(c.l[1]) * 180 / Math.PI, w: aLocal(c, c.w) });
