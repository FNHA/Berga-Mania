// Repite los mandos de una carrera real grabada (JSON sacado de la repetición) y compara el coche de este juego con ella.
// uso: node lab/replica.mjs carrera.json t0 t1 [paso]
import fs from 'node:fs'; import { nuevoEstado, fuerzas, retiene, E } from '../src/fuerzas.js';
const [f, t0 = '0', t1 = '99', cada = '1', dtS = '240', des = '0'] = process.argv.slice(2), R = JSON.parse(fs.readFileSync(f)), S = R.s, dt = 1 / +dtS;
const ej = q => { const [x, y, z, w] = q; return { f: [2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y)] }; };
const a = S.findIndex(s => s.t >= +t0 - 1e-6), A = S[a], F0 = ej(A.q).f, e = nuevoEstado();
let p = [A.p[0], A.p[2]], v = [A.v[0], A.v[2]], th = Math.atan2(F0[0], F0[2]), wr = -A.w[1], st = 0, i = a, t = A.t;
e.rpm = A.rpm; const vk = A.vf * 3.6; e.marcha = vk < 101.7 ? 1 : vk < 162 ? 2 : vk < 235 ? 3 : vk < 342 ? 4 : 5;
const ev = R.ev.filter(x => !x[1].startsWith('_')), hasta = (n, t) => { let y = 0; for (const x of ev) if (x[1] === n && x[0] + +des <= t * 1000 + 1) y = x[2]; return y; };
const err = { v: 0, w: 0, u: 0, pos: 0, th: 0, n: 0, sl: 0 }; const cab = q => { const g = ej(q).f; return Math.atan2(g[0], g[2]); }, dif = (x, y) => { let d = x - y; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
console.log('   t | km/h real  aquí | giro real  aquí | lateral real aquí | rumbo real  aquí° | desliza | marcha rpm real aquí | dist m');
for (let k = 0; i < S.length && S[i].t <= +t1 + 1e-6; k++) {
  if (t >= S[i].t - 1e-6) {
    const s = S[i], F = [Math.sin(th), Math.cos(th)], vf = v[0] * F[0] + v[1] * F[1], vd = -v[0] * F[1] + v[1] * F[0], km = Math.hypot(...s.v) * 3.6, d = Math.hypot(p[0] - s.p[0], p[1] - s.p[2]), g = dif(th, cab(s.q)) * 57.3;
    err.v = Math.max(err.v, Math.abs(Math.hypot(...v) * 3.6 - km)); err.w = Math.max(err.w, Math.abs(-wr - s.w[1])); err.u = Math.max(err.u, Math.abs(-vd - (s.vs + .015))); err.pos = Math.max(err.pos, d); err.th = Math.max(err.th, Math.abs(g)); err.n++; if (s.slide.join() !== [e.desl[0], e.desl[1], e.desl[3], e.desl[2]].map(x => !!x).join()) err.sl++;
    if ((i - a) % +cada === 0) console.log(s.t.toFixed(1).padStart(5), '|', km.toFixed(0).padStart(6), (Math.hypot(...v) * 3.6).toFixed(1).padStart(7), '|', s.w[1].toFixed(2).padStart(6), (-wr).toFixed(2).padStart(6), '|', (s.vs + .015).toFixed(2).padStart(6), (-vd).toFixed(2).padStart(6), '|', (cab(s.q) * 57.3).toFixed(1).padStart(7), (cab(s.q) * 57.3 + g).toFixed(1).padStart(7), '|', s.slide.map(Number).join(''), e.desl.join(''), '|', e.marcha, s.rpm.toFixed(0).padStart(6), e.rpm.toFixed(0).padStart(6), '|', d.toFixed(2));
    i++; if (i >= S.length) break;
  }
  const gas = hasta('Accelerate', t), fr = hasta('Brake', t), ob = hasta('SteerRight', t) - hasta('SteerLeft', t); st += Math.max(-E.volante * dt, Math.min(E.volante * dt, ob - st));
  // pendiente del suelo, sacada de la altura grabada
  const s0 = S[i - 1] || A, s1 = S[i], pen = s1 && s0 !== s1 ? (s1.p[1] - s0.p[1]) / Math.max(.3, Math.hypot(s1.p[0] - s0.p[0], s1.p[2] - s0.p[2])) : 0;
  const F = [Math.sin(th), Math.cos(th)], D = [-F[1], F[0]], vf = v[0] * F[0] + v[1] * F[1], vd = v[0] * D[0] + v[1] * D[1], q = fuerzas(e, vf, vd, wr, st, gas, fr, [7.5, 7.5, 7.5, 7.5], dt), r = retiene(e, Math.hypot(...v), gas, fr);
  const af = q[0] - vf * r - 30 * pen, ad = q[1] - vd * r; v[0] += (F[0] * af + D[0] * ad) * dt; v[1] += (F[1] * af + D[1] * ad) * dt; wr += q[2] * dt; th -= wr * dt; p[0] += v[0] * dt; p[1] += v[1] * dt; t += dt;
}
console.log('máx. diferencia:', 'velocidad', err.v.toFixed(1), 'km/h · giro', err.w.toFixed(3), 'rad/s · resbalón', err.u.toFixed(2), 'm/s · rumbo', err.th.toFixed(2), '° · posición', err.pos.toFixed(2), 'm · muestras con distinto deslizamiento', err.sl, '/', err.n);
