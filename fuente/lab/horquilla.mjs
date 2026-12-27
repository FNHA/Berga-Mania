// tiempo de cada estilo en las dos horquillas del circuito, con pilotos humanos
import * as T from '../src/track.js'; import * as F from '../src/phys.js'; import { piloto, azar } from './humanos.mjs';
const tr = T.buildTrack(), pl = F.planea(tr, () => 0, .92);
const Hs = tr.layout.map((l, i) => [l, tr.pts[tr.bordes[i]].s, (tr.pts[tr.bordes[i + 1]] || tr.pts[0]).s]).filter(x => x[0][0] === 'C' && x[0][1] < 58);
for (const [q, lat, ruido] of [['bueno', .16, .6], ['normal', .22, 1.2]]) for (const [e, o] of [['frena', {}], ['a fondo', { estilo: 'a fondo' }], ['derrapa', { estilo: 'derrapa' }]]) {
  const R = Hs.map(() => ({ t: 0, v: 0, g: 0, n: 0, m: 0 }));
  for (let n = 1; n <= 24; n++) { const r = azar(n * 7919 + 13); for (let i = 0; i < 5; i++) r(); const pil = piloto(tr, pl, { lat, ruido, modo: 'boton', ...o }, r), c = F.newCar(tr); let t0 = Hs.map(() => 0), g = 0, vmin = 999;
    while (!c.done && c.t < 60) { const q2 = c.q2, psi = c.vel > 2 ? Math.atan2(T.dot(c.v, q2.r), T.dot(c.v, q2.t)) : 0, s = c.s; F.step(tr, c, pil({ s: c.s, d: c.d, psi, v: c.vel, amax: c.amax, giro: c.giro, dr: c.dr }, c.t));
      Hs.forEach((h, i) => { const a = h[1] - 60, b = h[2] + 110; if (s < a && c.s >= a) { t0[i] = c.t; g = 0; vmin = 999; } if (c.s > a && c.s < b) { if (c.hit > 2.5) g++; vmin = Math.min(vmin, c.vel); } if (s < b && c.s >= b) { R[i].t += c.t - t0[i]; R[i].v += c.vel; R[i].g += g; R[i].m += vmin; R[i].n++; } }); } }
  console.log(`${q} ${e}`.padEnd(20), R.map((x, i) => `${Hs[i][0][1]}/${Hs[i][0][2]}: ${(x.t / x.n).toFixed(2)} s, mínima ${(x.m / x.n * 3.6) | 0}, salida ${(x.v / x.n * 3.6) | 0} km/h, golpes ${(x.g / x.n).toFixed(1)}`).join(' · '));
}
