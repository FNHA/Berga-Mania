import { buildTrack, dot } from '../src/track.js'; import * as F from '../src/phys.js';
const tr = buildTrack(), g = tr.pts.findIndex(p => p.gap), sg = tr.pts[g].s;
for (const [v, d, psi] of [[60, 0, 0], [75, 0, 0], [90, 0, 0], [105, 0, 0], [90, -6, 8], [90, 5, -12]]) {
  const c = F.newCar(tr, sg - 60, v); F.coloca(tr, c, sg - 60, d, v); const a = -psi / 57.3; { const q = c.q, s = Math.sin(a / 2), w = Math.cos(a / 2), [x, y, z, k] = q; c.q = [w * x + s * z, w * y + s * k, w * z - s * x, w * k - s * y]; const vx = c.v[0], vz = c.v[2]; c.v[0] = vx * Math.cos(a) + vz * Math.sin(a); c.v[2] = -vx * Math.sin(a) + vz * Math.cos(a); }
  let o = [], u = 0, land = 0, al = 0, s0 = 0; while (c.t < 3.6 && !c.fell) { F.step(tr, c, { steer: 0, gas: 1, brake: 0 }); if (c.air) al = Math.max(al, c.h); if (c.air && !s0 && c.s > sg - 5) s0 = c.s; if (s0 && c.landed > 1 && !land) { land = 1; o.push(`[CAE s+${(c.s - sg) | 0} vn${c.landed.toFixed(0)} cab${(Math.asin(dot(c.f, c.n)) * 57).toFixed(0)}° bal${(Math.asin(dot(c.l, c.n)) * 57).toFixed(0)}° d${c.d.toFixed(1)} v${c.vel | 0}]`); } if (c.t > u) { u += .3; o.push(`${c.h.toFixed(1)}`); } }
  console.log(`v${v} d${d} psi${psi}: altura máx ${al.toFixed(1)}`, o.join(' '), 'v final', c.vel | 0, 'd', c.d.toFixed(1), 'caídas', c.fell);
}
