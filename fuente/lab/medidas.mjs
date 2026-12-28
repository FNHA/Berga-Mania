// banco de pruebas del coche: pista plana enorme, órdenes de volante exactas
import * as F from '../src/phys.js';
import { fileURLToPath } from 'url';
const N = 4000, plano = { pts: [], N, length: N * 1.5, half: 1e6 };
for (let i = 0; i < N; i++) plano.pts.push({ p: [0, 10, i * 1.5], t: [0, 0, 1], up: [0, 1, 0], r: [-1, 0, 0], s: i * 1.5, len: 1.5, kr: 0, ku: 0, tw: 0, gap: 0, boost: 0, loop: 0 });
const lanza = v => { const c = F.newCar(plano, 600, v); return c; };
const corre = (c, seg, f, cada) => { for (let t = 0; t < seg; t += F.DT) { F.step(plano, c, f(t), F.DT); cada && cada(t, c); } };
export function medidas() {
  const R = {};
  { const c = F.newCar(plano, 6, 0); const m = {}; corre(c, 40, () => ({ steer: 0, gas: 1, brake: 0 }), t => { for (const k of [100, 200, 300, 400]) if (!m[k] && c.vel * 3.6 >= k) m[k] = +t.toFixed(2); }); R.acelera = JSON.stringify(m) + ' punta ' + (c.vel * 3.6 | 0) + ' km/h'; }
  { const c = lanza(85); let d0 = c.s, t0 = 0; corre(c, 3, () => ({ steer: 0, gas: 0, brake: 1 }), t => { if (!t0 && c.vel < 2) { t0 = t; R.frena = `306→0 en ${t.toFixed(2)} s y ${(c.s - d0) | 0} m`; } }); }
  for (const v of [30, 50, 70, 88]) { // golpe de volante a fondo
    const c = lanza(v); corre(c, .4, () => ({ steer: 0, gas: .6, brake: 0 }));
    let mx = 0, reg = []; corre(c, 1.6, () => ({ steer: 1, gas: .8, brake: 0 }), t => { reg.push([t, c.giro, c.beta, c.vel]); mx = Math.max(mx, c.giro); });
    const fin = reg.slice(-120).reduce((s, r) => s + r[1], 0) / 120, t90 = reg.find(r => r[1] > .9 * fin)[0], ve = reg[reg.length - 1][3];
    let tc = 0; corre(c, 1.2, () => ({ steer: 0, gas: .8, brake: 0 }), t => { if (!tc && Math.abs(c.giro) < .1 * fin) tc = t; });
    R['volante ' + v] = `giro ${(fin * 57.3).toFixed(0)}°/s, lateral ${(fin * ve / 9.81).toFixed(1)} g, radio ${(ve / fin).toFixed(0)} m, llega en ${t90.toFixed(2)} s, sobrepasa ${((mx / fin - 1) * 100).toFixed(0)}%, deriva ${(reg[reg.length - 1][2] * 57.3).toFixed(1)}°, endereza en ${tc.toFixed(2)} s, v final ${ve | 0}`;
  }
  for (const v of [45, 65, 85]) for (const st of [1, .5]) { // derrape: toque de freno con volante
    const c = lanza(v); corre(c, .3, () => ({ steer: 0, gas: 1, brake: 0 }));
    let reg = []; corre(c, 1.9, t => ({ steer: st, gas: 1, brake: t > .12 && t < .32 ? 1 : 0 }), t => reg.push([t, -c.beta * 57.3, c.giro, c.vel, c.dr]));
    const ult = reg.slice(-60), a = ult.reduce((s, r) => s + r[1], 0) / 60, w = ult.reduce((s, r) => s + r[2], 0) / 60, t15 = reg.find(r => r[1] > 15), mx = Math.max(...reg.map(r => r[1]));
    let tr0 = 0, contra = 0; const h0 = Math.atan2(c.f[0], c.f[2]); corre(c, 1.4, () => ({ steer: 0, gas: 1, brake: 0 }), t => { if (!tr0 && Math.abs(c.beta) < .05 && Math.abs(c.giro) < .12) tr0 = t; contra = Math.min(contra, -c.beta * 57.3); });
    R[`derrape ${v} volante ${st}`] = `ángulo ${a.toFixed(0)}° (máx ${mx.toFixed(0)}), 15° en ${t15 ? t15[0].toFixed(2) : '-'} s, giro ${(w * 57.3).toFixed(0)}°/s, v ${v}→${reg[reg.length - 1][3] | 0}, al soltar recto en ${tr0.toFixed(2)} s con rebote ${contra.toFixed(0)}°, v ${c.vel | 0}`;
  }
  return R;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const [k, v] of Object.entries(medidas())) console.log(k.padEnd(24), v);
