// desde cualquier punto del circuito, parado o cayéndose, siempre se llega a meta: nadie se queda en bucle
import * as T from '../src/track.js'; import * as F from '../src/phys.js'; const tr = T.buildTrack(), plan = F.planea(tr, () => 0, .92); let mal = 0, max = 0, n = 0;
for (const [modo, st] of [['piloto', 0], ['a fondo sin tocar el volante', 1]]) for (let s = 6; s < tr.length - 30; s += 12) for (const v of [0, 30]) { const c = F.newCar(tr, s, v); c.sTot = s; const lim = modo === 'piloto' ? 75 : 6; let caidas = 0;
  while (!c.done && c.t < lim) F.step(tr, c, st ? { steer: 0, gas: 1, brake: 0 } : F.autopilot(tr, c, plan)); n++; max = Math.max(max, c.fell); if (!st && (!c.done || c.fell > 3) || !Number.isFinite(c.p[0])) { mal++; console.log('❌', modo, 's', s, 'v', v, 'caídas', c.fell, 'acaba', c.done); } }
console.log((mal ? '❌ ' : '✅ ') + `${n} salidas, máximo de caídas seguidas ${max}`); console.log('fallos', mal); process.exit(mal ? 1 : 0);
