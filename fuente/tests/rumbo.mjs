// al soltar el volante nada endereza el coche: acaba el giro que llevaba y ni la trayectoria ni el morro vuelven hacia atrás, en llano, en peralte y saliendo de un derrape
import * as T from '../src/track.js'; import * as F from '../src/phys.js'; let mal = 0; const VER = process.argv[2] === 'ver', ok = (c, t) => { if (!c || VER) console.log((c ? '✅ ' : '❌ ') + t); if (!c) mal++; }, tr = T.buildTrack(), G = x => x * 57.3; let n = 0;
// ángulo de un vector llevado sobre el suelo (transporte paralelo): solo cuenta el giro que hace el coche, no el del asfalto
const sobre = (v, m) => { const k = T.dot(v, m); return T.norm([v[0] - m[0] * k, v[1] - m[1] * k, v[2] - m[2] * k]); }, ang = (a, b, m) => G(Math.atan2(-T.dot(T.cross(a, b), m), T.dot(a, b)));
function prueba(nom, s, v, digital, manda, dur) {
  const c = F.newCar(tr, s, v); c.sTot = s; let t = 0; for (; t < .22; t += F.DT) F.step(tr, c, { gas: 1, brake: 0, steer: 1, digital, ...(manda ? manda(t) : {}) });
  let tarde = 0, m = c.n.slice(), a = sobre(c.f, m), b = sobre(c.v, m), morro = 0, tray = 0, min = 0, mt = 0; const cruce = ang(b, a, m);
  for (t = 0; t < (dur || .45) && Math.abs(c.d) < 7.6 && !c.air && !c.hit; t += F.DT) { F.step(tr, c, { steer: 0, gas: 1, brake: 0, digital }); const m2 = c.n, a2 = sobre(c.f, m2), b2 = sobre(c.v, m2); const g = ang(sobre(a, m2), a2, m2); morro += g; if (t > .15) tarde += Math.abs(g); tray += ang(sobre(b, m2), b2, m2); a = a2; b = b2; min = Math.min(min, morro); mt = Math.min(mt, tray); }
  n++; ok(min > -.5 && mt > -.5 && tarde < 7, `${nom} s${s} ${v * 3.6 | 0} km/h ${digital ? 'botones' : 'palanca'}: cruzado ${cruce.toFixed(1)}° al soltar; en ${t.toFixed(2)} s el morro gira ${morro.toFixed(1)}° (vuelve ${min.toFixed(1)}°, tras 0,15 s ${tarde.toFixed(1)}°) y la trayectoria ${tray.toFixed(1)}° (vuelve ${mt.toFixed(1)}°)`);
}
for (const v of [30, 60, 90]) for (const digital of [true, false]) { for (const s of [8, 800, 1120]) prueba('recta', s, v, digital); for (const s of [430, 620, 660, 1330]) prueba('curva', s, v, digital); prueba('derrape', 800, v, digital, t => ({ brake: t > .1 ? 1 : 0 }), .9); }
console.log(`${n} casos · fallos ${mal}`); process.exit(mal ? 1 : 0);
