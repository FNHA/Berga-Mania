// Dónde despega el coche yendo a fondo, cuánto vuela, cómo cae y cuánto bota después.   node lab/vuelos.mjs [circuito]
import * as T from '../src/track.js'; import * as F from '../src/phys.js'; import { trazada } from '../src/mapas.js'; import { CIR } from './afondo.mjs';
const gr = 57.2958, solo = process.argv[2], R = [];
export function vuelos(tr, plan, min = .22) {
  const c = F.newCar(tr), L = []; let a = null, b = null;
  while (!c.done && c.t < 60 && c.fell < 3) {
    const v0 = c.v.slice(), aire = c.airT; F.step(tr, c, { steer: F.autopilot(tr, c, plan).steer, gas: 1, brake: 0 }); const n = c.q2.n, cab = Math.asin(T.dot(c.f, n)) * gr;
    if (c.air && !a) a = { s: c.s, v: c.vel, h: 0 }; if (a && c.air) a.h = Math.max(a.h, c.h);
    if (!c.air && a) { if (aire > min) { if (b) L.push(b); b = { ...a, t: aire, k: tr.layout[tr.pts[c.i].pz][0], s1: c.s, golpe: -T.dot(v0, n), ang: Math.asin(-T.dot(v0, n) / Math.hypot(...v0)) * gr, cab, cab1: 0, h1: 0, asienta: 0, bien: 0, dur: 0, v1: c.vel }; } a = null; }
    if (b) { b.dur += F.DT; b.cab1 = Math.max(b.cab1, cab); b.h1 = Math.max(b.h1, c.h - F.P.hc); b.bien = c.suelo === 4 ? b.bien + F.DT : 0; if (b.bien > .15 || b.dur > 2.5) { b.asienta = b.dur - .15; L.push(b); b = null; } }
  }
  return L;
}
if (process.argv[1].endsWith('vuelos.mjs')) {
  for (const c of CIR) { if (solo && +solo !== c.i) continue; const tr = T.buildTrack(c.layout, c.y0), L = vuelos(tr, F.planea(tr, trazada(tr, 3.4), 9)); for (const b of L) { R.push(b); if (solo || b.asienta > .8 || b.cab1 > 18) console.log(String(c.i).padStart(2), c.nombre.padEnd(22), `s${b.s | 0}→${b.s1 | 0} ${b.k} ${(b.v * 3.6) | 0} km/h · ${b.t.toFixed(2)} s, ${b.h.toFixed(1)} m de alto · cae a ${b.ang.toFixed(1)}° (${b.golpe.toFixed(1)} m/s) con el morro ${b.cab.toFixed(1)}° · luego sube el morro a ${b.cab1.toFixed(1)}°, bota ${b.h1.toFixed(2)} m y se asienta en ${b.asienta.toFixed(2)} s`); } }
  const q = (k, p) => { const L = R.map(b => b[k]).sort((a, b) => a - b); return L[Math.min(L.length - 1, Math.floor(L.length * p))].toFixed(2); }; console.log(R.length, 'vuelos de más de 0,22 s'); for (const [k, n] of [['t', 'en el aire (s)'], ['ang', 'ángulo de caída (°)'], ['golpe', 'golpe (m/s)'], ['cab', 'morro al caer (°)'], ['cab1', 'morro después (°)'], ['h1', 'bote (m)'], ['asienta', 'se asienta (s)']]) console.log(n.padEnd(22), 'mediana', q(k, .5), '· 90 %', q(k, .9), '· máximo', q(k, 1));
}
