// El coche completo del juego, con los mismos mandos, frente a una carrera real de Trackmania Nations Forever: la vuelta de pruebas
// que publica TrackManiaMaker (github.com/ToothyDev/TrackManiaMaker). Aquí solo hay unas cuantas medidas sueltas de ella.
import * as F from '../src/phys.js'; import { E } from '../src/fuerzas.js'; import { llano } from '../lab/llano.mjs';
E.puro = true; let mal = 0; const ok = (c, t) => { console.log((c ? '✅ ' : '❌ ') + t); if (!c) mal++; };
// tecla pulsada: [desde, hasta] en segundos de carrera
const GAS = [[0, 10.52], [12.66, 30]], FRENO = [[10.49, 12.70]], IZQ = [[17.27, 18.35], [18.55, 18.65], [18.89, 19.00], [19.21, 19.32], [19.51, 19.67], [19.74, 21.45]];
const en = (L, t) => L.some(([a, b]) => t >= a - 1e-3 && t < b - 1e-3) ? 1 : 0;
// t, km/h, giro (rad/s, a la izquierda +) y resbalón hacia fuera (m/s)
const TRAMOS = [['acelerar y cambiar de marcha', 1.7, 99.7, [[2.0, 102, 0, 0], [2.5, 121, 0, 0], [3.0, 141, 0, 0], [3.7, 162, 0, 0], [4.7, 200, 0, 0], [6.3, 235, 0, 0], [7.5, 265, 0, 0], [8.9, 300, 0, 0], [10.4, 337, 0, 0]]],
  ['frenar en recto', 10.4, 337, [[10.7, 300, 0, 0], [11.1, 225, 0, 0], [11.5, 158, 0, 0], [11.9, 98, 0, 0], [12.2, 58, 0, 0], [12.6, 25, 0, 0]]],
  ['girar, soltar y dar toques', 17.0, 197, [[17.4, 208, .59, -.18], [17.6, 213, .99, .18], [18.0, 221, 1.10, .31], [18.3, 227, 1.09, .31], [18.5, 232, .46, .43], [18.8, 235, .28, .24], [19.2, 243, .18, .18], [19.6, 252, .48, -.18], [20.0, 262, .89, .24], [20.4, 270, .97, .37]]]];
for (const [nom, t0, v0, M] of TRAMOS) {
  const c = F.newCar(llano(9000, 1e6), 1500, v0 / 3.6); c.t = t0; let i = 0, ev = 0, ew = 0, eu = 0;
  while (i < M.length) {
    if (c.t >= M[i][0] - 1e-6) { const [, v, w, u] = M[i++]; ev = Math.max(ev, Math.abs(c.vel * 3.6 - v)); ew = Math.max(ew, Math.abs(-c.giro - w)); eu = Math.max(eu, Math.abs(c.vel * Math.sin(c.beta) - u)); }
    F.step(c.tr ??= llano(9000, 1e6), c, { gas: en(GAS, c.t), brake: en(FRENO, c.t), steer: -en(IZQ, c.t) });
  }
  ok(ev < 3 && ew < .05 && eu < .1, `${nom}: ${M.length} medidas, diferencia máxima ${ev.toFixed(1)} km/h, giro ${ew.toFixed(3)} rad/s, resbalón ${eu.toFixed(2)} m/s`);
}
console.log('fallos', mal); process.exit(mal ? 1 : 0);
