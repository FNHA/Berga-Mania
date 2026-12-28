// el freno frena mientras se pisa (también girando) y el derrape solo dura mientras se gira
import * as F from '../src/phys.js'; let mal = 0; const ok = (c, t) => { console.log((c ? '✅ ' : '❌ ') + t); if (!c) mal++; };
const N = 4000, pl = { pts: [], N, length: N * 1.5, half: 1e6 }; for (let i = 0; i < N; i++) pl.pts.push({ p: [0, 10, i * 1.5], t: [0, 0, 1], up: [0, 1, 0], r: [-1, 0, 0], s: i * 1.5, len: 1.5, kr: 0, ku: 0, tw: 0, gap: 0, boost: 0, loop: 0 });
const corre = (v, seg, f, cada) => { const c = F.newCar(pl, 600, v); for (let t = 0; t < seg; t += F.DT) { F.step(pl, c, { gas: 1, brake: 0, steer: 0, digital: true, ...f(t) }); cada && cada(t, c); } return c; }, a = c => -c.beta * 57.3, km = c => c.vel * 3.6 | 0;
for (const v of [45, 65, 90]) for (const gas of [0, 1]) {
  const r = corre(v, .7, t => ({ gas, brake: t > .1 ? 1 : 0 })), g = corre(v, .7, t => ({ gas, steer: 1, brake: t > .1 ? 1 : 0 })), pr = v - r.vel, pg = v - g.vel;
  ok(pg > pr * .85 && a(g) < 9 && !g.drOn, `${v * 3.6 | 0} km/h${gas ? ' con gas' : ''}, freno 0,6 s: recto baja a ${km(r)}, girando a ${km(g)} km/h, cruzado ${a(g).toFixed(0)}°`);
}
for (const v of [45, 65, 90]) {
  let max = 0, fin = 0, morro = 0, h0 = null, cr = 0; const t0 = 1.0, c = corre(v, 1.9, t => ({ steer: t < t0 ? 1 : 0, brake: t > .1 && t < .22 ? 1 : 0 }), (t, c) => { max = Math.max(max, a(c)); const h = Math.atan2(c.f[0], c.f[2]) * 57.3; if (t < t0) cr = a(c); else { if (h0 === null) h0 = h; if (t > t0 + .15 && !morro) morro = 1e-9 + Math.abs(((h - h0 + 540) % 360) - 180); if (!fin && Math.abs(a(c)) < 4) fin = t - t0; } });
  ok(max > 15 && cr > 12, `toque de 0,12 s a ${v * 3.6 | 0} km/h y sigo girando: derrapa hasta ${max.toFixed(0)}° y lo mantiene (${cr.toFixed(0)}°)`); ok(fin > 0 && fin < .6, `  suelto el volante: agarra en ${fin.toFixed(2)} s, sigue a ${km(c)} km/h`);
}
console.log('fallos', mal); process.exit(mal ? 1 : 0);
