// el coche completo (suspensión incluida) en una pista recta y ancha: carga, giro y frenadas frente a la carrera real
import * as T from '../src/track.js'; import * as F from '../src/phys.js'; import { E, giroMax, agarreDe } from '../src/fuerzas.js';
export function llano(largo = 4000, half = 4000) { const N = Math.round(largo / 1.5), pts = Array.from({ length: N }, (_, i) => ({ p: [0, 14, i * 1.5], t: [0, 0, 1], up: [0, 1, 0], r: [-1, 0, 0], s: i * 1.5, len: 1.5, kr: 0, ku: 0, tw: 0, gap: 0, boost: 0, loop: 0, rampa: 0, malla: 0 })); return { pts, N, length: 1e9, half, bordes: [], layout: [] }; }
export function prueba(v0, mandos, T1, cada = 0, tr = llano()) { const c = F.newCar(tr, 300, v0 / 3.6), L = []; let u = 0; c.gas = 1; while (c.t < T1) { F.step(tr, c, mandos(c.t, c)); if (cada && c.t >= u - 1e-9) { u += cada; L.push([c.t, c.vel * 3.6, c.giro, c.beta, Math.atan2(-c.f[0], c.f[2]), Math.atan2(-c.v[0], c.v[2]), c.e.desl.join(''), c.carga.map(x => x.toFixed(1)).join('/'), c.dr, c.marcha, c.cambio, c.e.frenoF]); } } return { c, L }; }
if (process.argv[1]?.endsWith('llano.mjs')) {
  const ver = (n, r) => { console.log('\n' + n + '\n    t  km/h  giro°/s  resbala°  morro°  marcha°  desliza  cargas            dr  marcha freno'); for (const l of r.L) console.log(l[0].toFixed(2).padStart(5), l[1].toFixed(0).padStart(5), (l[2] * 57.3).toFixed(1).padStart(7), (l[3] * 57.3).toFixed(1).padStart(8), (l[4] * 57.3).toFixed(1).padStart(7), (l[5] * 57.3).toFixed(1).padStart(7), l[6].padStart(8), l[7].padEnd(20), l[8].toFixed(2), l[9] + (l[10] ? '*' : ''), l[11].toFixed(0)); };
  ver('recto, a fondo desde parado', prueba(0, () => ({ steer: 0, gas: 1, brake: 0 }), 4.5, .25));
  ver('curva a 220 a fondo, suelta el volante a 1 s', prueba(220, t => ({ steer: t < 1 ? 1 : 0, gas: 1, brake: 0 }), 2, .1));
  ver('220: gira y freno mantenido con gas de 0,4 a 1,4 s; luego suelta todo', prueba(220, t => ({ steer: t < 1.4 ? 1 : 0, gas: 1, brake: t > .4 && t < 1.4 ? 1 : 0 }), 2.4, .1));
  ver('220: gira y freno sin gas de 0,4 a 1,4 s; luego gas', prueba(220, t => ({ steer: t < 1.4 ? 1 : 0, gas: t > .4 && t < 1.4 ? 0 : 1, brake: t > .4 && t < 1.4 ? 1 : 0 }), 2.4, .1));
  ver('300: frenada recta sin gas', prueba(300, t => ({ steer: 0, gas: 0, brake: 1 }), 2.4, .2));
  ver('300: toque de freno 0,15 s girando', prueba(300, t => ({ steer: t < 1.2 ? 1 : 0, gas: 1, brake: t > .4 && t < .55 ? 1 : 0 }), 2, .1));
}
