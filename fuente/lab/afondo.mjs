// ¿Se puede correr con el gas siempre a fondo? Un piloto que nunca suelta ni frena y sigue la mejor trazada, con distintos giros.
//   node lab/afondo.mjs [giro en rad/s a 100, 200, 300, 400 y 500 km/h] [agarre]
import fs from 'fs'; import { E, giroMax } from '../src/fuerzas.js'; import * as F from '../src/phys.js'; import { buildTrack, LAYOUT } from '../src/track.js'; import { trazada } from '../src/mapas.js';
/** Cambia el giro a 100, 200, 300, 400 y 500 km/h (rad/s) y el agarre, para comparar. */
export function pon(K, agarre) { if (K) E.fondo.gira.splice(0, 99, [-100, 8], [0, 18], [50, 12], ...K.map((w, i) => [100 * (i + 1), w / .2092])); if (agarre) E.fondo.lado.splice(0, 99, ...[[0, 80], [100, 80], [200, 75], [300, 67], [400, 60], [500, 55]].map(([v, g]) => [v, g * (1 + (agarre - 1) * Math.min(1, v / 300))])); }
export const CIR = JSON.parse(fs.readFileSync(new URL('../src/circuitos.json', import.meta.url))).map((c, i) => ({ ...c, i, layout: c.layout || LAYOUT, y0: c.y0 || 14 }));
/** Vuelta a fondo. Devuelve tiempo, golpes con su sitio, segundos rozando y velocidades. */
export function afondo(tr, plan, op = {}) {
  const c = F.newCar(tr), G = []; let ult = -9, roce = 0, vmax = 0, vs = 0, n = 0, vmin = 999, trz = 0, tope = 0, vuelo = 0; F.step(tr, c, { steer: 0, gas: 1, brake: 0 });
  while (!c.done && c.t < (op.max || 60) && c.fell < 4) { const st = F.autopilot(tr, c, plan).steer; F.step(tr, c, { steer: st, gas: 1, brake: 0 }); if (c.hit > 2 && c.t - ult > .4) { ult = c.t; G.push({ s: Math.round(c.s), v: Math.round(c.vel * 3.6), h: c.hit, k: tr.layout[tr.pts[c.i].pz] }); } if (c.raspa > .5) roce += F.DT; if (c.air) vuelo += F.DT; if (c.e.traza) trz += F.DT; if (Math.abs(st) > .97) tope += F.DT; vmax = Math.max(vmax, c.vel); if (c.t > 4) vmin = Math.min(vmin, c.vel); vs += c.vel; n++; }
  return { t: c.done ? c.t : 99, G, roce, trz, tope, vuelo, cae: c.fell, vmax: vmax * 3.6, vmin: vmin * 3.6, vm: vs / n * 3.6 };
}
/** La mejor de unas cuantas trazadas. */
export function mejor(tr, margenes = [2.6, 3.4, 4.2]) { let r = null; const nota = x => x.G.length + x.cae * 3 + x.roce * .1; for (const m of margenes) { const x = afondo(tr, F.planea(tr, trazada(tr, m))); if (!r || nota(x) < nota(r) - 1e-3 || Math.abs(nota(x) - nota(r)) < 1e-3 && x.t < r.t) r = x; } return r; }
const nom = k => k ? k.slice(0, 3).filter(x => typeof x !== 'object').map(x => typeof x === 'number' ? Math.round(x) : x).join(' ') : '';
if (process.argv[1].endsWith('afondo.mjs')) {
  if (process.argv[2]) pon(process.argv[2].split(',').map(Number), +(process.argv[3] || 0)); let tg = 0, cae = 0, tt = 0; console.log('radio mínimo:', [100, 200, 300, 400, 500].map(v => v + ' km/h ' + (v / 3.6 / giroMax(v / 3.6)).toFixed(0) + ' m').join(', '));
  for (const c of CIR) { const tr = buildTrack(c.layout, c.y0), r = mejor(tr); tg += r.G.length; cae += r.cae; tt += r.t; console.log(`${String(c.i).padStart(2)} ${c.nombre.padEnd(22)} ${r.t.toFixed(2)} s · golpes ${r.G.length} · roce ${r.roce.toFixed(1)} · cruzado ${r.trz.toFixed(1)} · a tope ${r.tope.toFixed(1)} · volando ${r.vuelo.toFixed(1)} s · caídas ${r.cae} · ${r.vmin | 0}-${r.vm | 0}-${r.vmax | 0} | ${r.G.slice(0, 6).map(g => `${g.v} km/h en ${nom(g.k)}`).join('; ')}`); } console.log('golpes', tg, 'caídas', cae, 'tiempo total', tt.toFixed(1));
}
