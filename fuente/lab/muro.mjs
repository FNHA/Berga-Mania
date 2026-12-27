import * as T from '../src/track.js'; import * as F from '../src/phys.js';
const N = 4000, tr = { pts: [], N, length: N * 1.5 }; for (let i = 0; i < N; i++) tr.pts.push({ p: [0, 10, i * 1.5], t: [0, 0, 1], up: [0, 1, 0], r: [-1, 0, 0], s: i * 1.5, len: 1.5, kr: 0, ku: 0, tw: 0, gap: 0, boost: 0, loop: 0 });
for (const [ang, v] of [[5, 85], [10, 85], [25, 80], [45, 60], [80, 40]]) {
  const c = F.newCar(tr, 600, 0); F.P.ayuda = 0; c.d = 0; const a = ang / 57.3, h = a / 2; c.q = [0, -Math.sin(h), 0, Math.cos(h)]; c.v = [-Math.sin(a) * v, 0, Math.cos(a) * v]; const o = []; let t = 0, tg = -1;
  for (let k = 0; k < 240 * 2.4; k++) { F.step(tr, c, { steer: 0, gas: 1, brake: 0 }); if (c.hit > 3 && tg < 0) tg = c.t; const r = Math.atan2(-c.f[0], c.f[2]) * 57.3, dt = c.t - tg; if (tg > 0) { for (const x of [0, .1, .3, .7, 1.5]) if (dt >= x && !o[x * 10]) o[x * 10] = `+${x}s v${c.vel | 0} rumbo${r | 0}° d${c.d.toFixed(1)} giro${(c.giro * 57) | 0} u${c.u[1].toFixed(2)}`; } }
  console.log(`${ang}° a ${v}:`, Object.values(o).join(' | '), 'caídas', c.fell);
}
