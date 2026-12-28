// al soltar el volante el coche sigue recto por donde iba, aunque vaya torcido respecto a la pista
import * as T from '../src/track.js'; import * as F from '../src/phys.js'; let mal = 0; const ok = (c, t) => { console.log((c ? '✅ ' : '❌ ') + t); if (!c) mal++; }, tr = T.buildTrack(), g = x => x * 57.3;
for (const [s, n] of [[8, 'recta de salida'], [800, 'recta larga'], [1330, 'rampa']]) for (const v of [30, 60, 90]) for (const digital of [true, false]) {
  const c = F.newCar(tr, s, v); c.sTot = s; const psi = () => Math.atan2(T.dot(c.v, c.q2.r), T.dot(c.v, c.q2.t)); let t = 0; c.d = 0;
  for (; t < .22; t += F.DT) F.step(tr, c, { steer: 1, gas: 1, brake: 0, digital }); for (t = 0; t < .15; t += F.DT) F.step(tr, c, { steer: 0, gas: 1, brake: 0, digital });
  const a = psi(); let b = a; for (t = 0; t < .5 && Math.abs(c.d) < 7.5 && !c.air; t += F.DT) { F.step(tr, c, { steer: 0, gas: 1, brake: 0, digital }); b = psi(); }
  ok(Math.abs(g(a)) > 3 && Math.abs(g(a - b)) < 1.2, `${n}, ${v * 3.6 | 0} km/h, ${digital ? 'botones' : 'palanca'}: suelta a ${g(a).toFixed(1)}° y ${t.toFixed(2)} s después va a ${g(b).toFixed(1)}°`);
}
console.log('fallos', mal); process.exit(mal ? 1 : 0);
