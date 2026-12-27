// la misma horquilla de cuatro maneras: a fondo contra el muro, frenando, derrapando y levantando
import * as T from '../src/track.js'; import * as F from '../src/phys.js'; import { azar } from './humanos.mjs';
export function curva(R = 44, ang = 120, v0 = 86, ver) {
  const tr = T.buildTrack([['S', 200, { x: 1 }], ['C', R, ang, { peralte: 4 }], ['S', 320, { y: 1 }], ['C', 150, (360 - ang) / 2, {}], ['C', 150, (360 - ang) / 2, {}]]), sc = tr.pts[tr.bordes[1]].s, sf = tr.pts[tr.bordes[2]].s, s0 = sc - 90, s1 = sf + 170;
  const va = (g, modo, reg) => {
    const c = F.newCar(tr, s0, v0); F.coloca(tr, c, s0, g.d0, v0); c.t = 0; let golpe = 0;
    const plan = { d: tr.pts.map(q => { const x = (q.s - sc) / (sf - sc); return x < 0 ? T.HALF * -.0 + g.d0 + (g.d1 - g.d0) * Math.max(0, 1 + (q.s - sc) / 60) : x < g.xa ? g.d1 + (g.d2 - g.d1) * (x / g.xa) : g.d2 + (g.d3 - g.d2) * Math.min(1, (x - g.xa) / (1.25 - g.xa)); }), vm: null };
    while (c.s < s1 && c.t < 12) {
      const a = F.autopilot(tr, c, { d: plan.d, vm: { [Math.min(tr.N - 1, c.i + 2)]: 999 } }); a.gas = 1; a.brake = 0; a.digital = false;
      const x = c.s - sc;
      if (modo === 'frena') { if (x > g.f0 && x < g.f0 + g.fl) { a.brake = g.fk; a.gas = 0; if (Math.abs(a.steer) > .28) a.steer = Math.sign(a.steer) * .28; } }
      if (modo === 'suelta') { if (x > g.f0 && x < g.f0 + g.fl * 1.6) a.gas = 0; }
      if (modo === 'derrapa' && x > g.f0 && x < g.f0 + g.dl) { a.steer = g.st; a.brake = x < g.f0 + g.fl ? 1 : 0; a.gas = 1; }
      F.step(tr, c, a); if (c.hit > 1.5) golpe++; reg && reg(c, a);
    }
    return { t: c.t + (91 - c.vel) * .035, tc: c.t, v: c.vel, golpe };
  };
  const out = {};
  for (const modo of ['a fondo', 'suelta', 'frena', 'derrapa']) {
    const r = azar(5), n = (a, b) => a + r() * (b - a); let best = null, e = { t: 99 }; const lim = { d0: [-8, 8], d1: [-8.8, 0], d2: [2, 8.8], d3: [-8.8, 6], xa: [.3, .8], f0: [-60, 20], fl: [4, 60], fk: [.4, 1], st: [.5, 1], dl: [30, 130] };
    for (let k = 0; k < 900; k++) { const g = {}; for (const q in lim) g[q] = best && k > 250 ? Math.max(lim[q][0], Math.min(lim[q][1], best[q] + (r() < .4 ? (r() - .5) * (lim[q][1] - lim[q][0]) * .3 : 0))) : n(...lim[q]); const x = va(g, modo); if (x.t < e.t) { e = x; best = g; } }
    out[modo] = e; if (ver === modo) { let u = 0; va(best, modo, c => { if (c.t > u) { u += .25; console.log(`t${c.t.toFixed(2)} x${(c.s - sc) | 0} d${c.d.toFixed(1)} v${c.vel | 0} β${(-c.beta * 57) | 0} dr${c.dr.toFixed(1)} giro${(c.giro * 57) | 0} st${c.st.toFixed(1)}`); } }); }
  }
  return out;
}
if (process.argv[1].endsWith('curva.mjs')) for (const [R, a] of [[44, 120], [60, 90], [80, 90]]) { console.log(`radio ${R}, ${a}°:`, Object.entries(curva(R, a, 86, process.argv[2])).map(([k, e]) => `${k} ${e.t.toFixed(2)} (v salida ${e.v | 0}${e.golpe ? ', toca muro' : ''})`).join(' · ')); }
