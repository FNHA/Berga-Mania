// choque contra el muro en llano: ángulo, velocidad antes y después, y si el coche queda paralelo
import * as F from '../src/phys.js'; import { llano } from './llano.mjs';
for (const gas of [1]) for (const [ang, v] of [[2, 80], [5, 85], [10, 85], [20, 70], [45, 60], [80, 40]]) {
  const tr = llano(4000, 10.5), c = F.newCar(tr, 600, 0), a = ang / 57.3, h = a / 2; c.q = [0, -Math.sin(h), 0, Math.cos(h)]; c.v = [-Math.sin(a) * v, 0, Math.cos(a) * v]; const o = []; let t0 = 0, u = 0, max = 0;
  for (let k = 0; k < 240 * 4; k++) { F.step(tr, c, { steer: 0, gas, brake: 0 }); max = Math.max(max, c.hit); if (c.raspa && !t0) { t0 = c.t; u = 0; } if (t0 && c.t - t0 >= u) { o.push(`+${u.toFixed(1)}s ${(c.vel * 3.6) | 0}km/h ${(Math.atan2(-c.f[0], c.f[2]) * 57.3).toFixed(0)}°`); u += u < .5 ? .1 : .5; } if (o.length > 9) break; }
  console.log(`${ang}° a ${(v * 3.6) | 0}: golpe ${max.toFixed(0)} ·`, o.join(' | '));
}
