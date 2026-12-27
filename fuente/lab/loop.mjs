import { buildTrack, dot } from '../src/track.js';
import * as F from '../src/phys.js';
const tr = buildTrack(), i0 = tr.pts.findIndex(p => p.loop), i1 = tr.pts.findLastIndex(p => p.loop), s0 = tr.pts[i0].s, s1 = tr.pts[i1].s;
for (const v of [90]) {
  const c = F.newCar(tr, s0 - 40, v); let k = 0;
  while (c.s < s1 + 60 && c.t < 6 && !c.fell) { F.step(tr, c, { steer: 0, gas: 1, brake: 0 }); if (k++ % 24 === 0) console.log(`s+${(c.s - s0).toFixed(0)} v${c.vel.toFixed(0)} h${c.h.toFixed(2)} d${c.d.toFixed(2)} uu${dot(c.u, c.n).toFixed(3)} vn${dot(c.v, c.q2.n).toFixed(2)} Nc${c.nc.toFixed(0)} cab${(Math.asin(dot(c.f,c.n))*57.3).toFixed(1)} bal${(Math.asin(dot(c.l,c.n))*57.3).toFixed(1)} w${c.w.map(x=>x.toFixed(2))} comp${c.comp.map(x => x.toFixed(2))} suelo${c.suelo} giro${c.giro.toFixed(2)} kr${(c.q2.kr * 1000).toFixed(1)} ku${(c.q2.ku * 1000).toFixed(1)}`); }
}
