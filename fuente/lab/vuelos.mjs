// dónde despega el coche, cuánto vuela y cómo cae; y dónde desliza, con el piloto automático
import * as T from '../src/track.js'; import * as F from '../src/phys.js';
const tr = T.buildTrack(), k = +(process.argv[2] || .95), plan = F.planea(tr, () => 0, k), c = F.newCar(tr); tr.layout.forEach((l, i) => process.stdout.write(l[0] + l.slice(1).map(x => typeof x === 'object' ? '' : Math.round(x * 10) / 10).join('/') + '@' + (tr.pts[tr.bordes[i]].s | 0) + ' ')); console.log();
let a = null, D = null; const gr = x => (x * 57.3).toFixed(1);
while (!c.done && c.t < 70) {
  F.step(tr, c, F.autopilot(tr, c, plan)); const pit = Math.asin(T.dot(c.f, c.q2.n)), rol = Math.asin(T.dot(c.l, c.q2.n));
  if (c.air && !a) a = { t: c.t, s: c.s, v: c.vel, p: pit, w: T.dot(c.w, c.l), h: 0 }; if (a) a.h = Math.max(a.h, c.h);
  if (!c.air && a) { if (c.t - a.t > .03) console.log(`vuela de s${a.s | 0} a s${c.s | 0} (${(c.t - a.t).toFixed(2)} s) a ${(a.v * 3.6) | 0} km/h · morro al salir ${gr(a.p)}° (giro ${gr(a.w)}°/s) y al caer ${gr(pit)}°, inclinado ${gr(rol)}° · alto ${a.h.toFixed(2)} · golpe ${c.landed.toFixed(1)} ${c.q2.gap ? 'HUECO' : ''}`); a = null; }
  if (c.drOn && !D) D = { t: c.t, s: c.s }; if (!c.drOn && D) { if (c.t - D.t > .08) console.log(`  desliza de s${D.s | 0} a s${c.s | 0} (${(c.t - D.t).toFixed(2)} s)`); D = null; }
}
console.log('tiempo', c.t.toFixed(2), 'caídas', c.fell);
