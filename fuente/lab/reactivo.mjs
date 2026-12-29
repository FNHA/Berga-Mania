// La otra manera de llevar la cruceta: sin calcular, pulsa cuando ve que hace falta girar y suelta cuando ve que ya está. Sirve para que la cruceta no se pase de viva.
//   node lab/reactivo.mjs [ley ...]     (misma ley que lab/cruceta.mjs). De cada ley se queda con la manera de llevarla que mejor le va: cada uno se acostumbra a lo suyo.
import { CIR } from './afondo.mjs'; import { giroMax } from '../src/fuerzas.js'; import * as F from '../src/phys.js'; import { buildTrack, dot } from '../src/track.js'; import { trazada } from '../src/mapas.js'; import { ley } from './cruceta.mjs';
const azar = s => () => (s = (s * 48271) % 2147483647) / 2147483647, gauss = r => { let x = 0; for (let i = 0; i < 6; i++) x += r(); return (x - 3) / .7; };
export function vueltaReactiva(tr, l, { lat = .2, ruido = 1, corto = .06, fuerza, w0 = 3, u1 = .5, u2 = .2, cuenta = 1 }, semilla) {
  const r = azar(semilla * 7919 + 13), c = F.newCar(tr), cola = []; for (let i = 0; i < 5; i++) r(); let ojo = 1, dd = 0, tarde = 0, n1 = 0, n = 0, dir = 0, h = 0, q = 0, desde = -9, golpes = 0, ult = -9; F.step(tr, c, { steer: 0, gas: 1, brake: 0 });
  while (!c.done && c.t < 80 && c.fell < 5) {
    if (n++ % 4 === 0) {
      const T = c.q2; cola.push({ d: c.d, psi: Math.atan2(dot(c.v, T.r), dot(c.v, T.t)), g: c.giro, i: c.i, t: c.t }); while (cola.length > 2 && cola[1].t <= c.t - lat) cola.shift(); const o = cola[0], v = Math.max(8, c.vel);
      if (c.t > n1) { n1 = c.t + .45; ojo += (1 + gauss(r) * .09 * ruido - ojo) * .6; tarde += (gauss(r) * .035 * ruido - tarde) * .6; dd += (gauss(r) * .7 * ruido - dd) * .6; }
      const tau = .12, i1 = Math.min(tr.N - 1, c.i + Math.round(v * tau / 1.5)), ia = Math.min(tr.N - 1, Math.max(0, c.i + Math.round(v * (tau + tarde) / 1.5))), av = v * (tau + lat); let kr = 0, m = 0; for (let i = o.i; i <= i1; i += 3) { kr += tr.pts[i].kr; m++; } kr /= m || 1;
      const g = (o.g + c.giro) / 2 * cuenta, psi = o.psi + g * (tau + lat) - kr * av, d = o.d + Math.sin(o.psi + (g * (tau + lat) - kr * av) / 2) * av, e = d - l.d[i1] - dd, ep = psi - Math.atan(l.pe[i1]); let w = (T.loop ? 0 : v * l.kap[ia]) * ojo - 2 * w0 * ep - w0 * w0 * e / v; if (c.air) w = 0;
      const tq = Math.abs(fuerza(0, 1, .01, .01, v)) * giroMax(v), x = w / tq; if (c.t - desde >= corto) { const d1 = dir && x * dir > u2 ? dir : Math.abs(x) > u1 ? Math.sign(x) : 0; if (d1 !== dir) { dir = d1; h = 0; desde = c.t; } }
    }
    h = dir ? h + F.DT : 0; q = fuerza(q, dir, h, F.DT, c.vel); F.step(tr, c, { steer: q, gas: 1, brake: 0, digital: true }); if (c.hit > 2 && c.t - ult > .4) { golpes++; ult = c.t; }
  }
  return { t: c.t, golpes, cae: c.fell };
}
const GENTE = [['experto', { lat: .16, ruido: .5 }], ['normal', { lat: .2, ruido: 1, corto: .075 }], ['novato', { lat: .26, ruido: 1.8, corto: .09 }]], MANERAS = []; for (const w0 of [2, 2.8, 3.6]) for (const [u1, u2] of [[.45, .15], [.7, .3], [.9, .5]]) for (const cuenta of [1, 1.4]) MANERAS.push({ w0, u1, u2, cuenta });
if (process.argv[1].endsWith('reactivo.mjs')) for (const a of process.argv.slice(2)) {
  const S = []; for (const [g, op] of GENTE) { let mejor = null; for (const k of MANERAS) { const R = []; for (const c of CIR) { if (c.i % 2) continue; c.tr ||= buildTrack(c.layout, c.y0); c.lin ||= F.planea(c.tr, trazada(c.tr, +(process.env.MARGEN || 5.5))); R.push(vueltaReactiva(c.tr, c.lin, { ...op, ...k, fuerza: ley(...a.split(',').map(Number)) }, 31 + c.i)); } const m = f => R.reduce((s, x) => s + f(x), 0) / R.length, z = { n: m(x => x.golpes) + 2 * m(x => x.cae), g: m(x => x.golpes), c: m(x => x.cae), t: m(x => x.t), l: m(x => !x.golpes && !x.cae), k }; if (!mejor || z.n < mejor.n) mejor = z; } S.push(`${g} ${(mejor.l * 100).toFixed(0)} % · ${mejor.g.toFixed(2)} · ${mejor.c.toFixed(2)} · ${mejor.t.toFixed(1)} s (${Object.values(mejor.k).join(' ')})`); } console.log(a.padEnd(20), S.join(' | ')); }
