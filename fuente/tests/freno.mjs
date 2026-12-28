// el freno: en recto frena a tope; girando el coche se cruza mientras se pisa y agarra en cuanto se suelta
import { prueba } from '../lab/llano.mjs'; let mal = 0; const ok = (c, t) => { console.log((c ? '✅ ' : '❌ ') + t); if (!c) mal++; };
const kmh = (v0, m, t) => prueba(v0, m, t).c.vel * 3.6, F = { steer: 0, brake: 1 };
for (const v of [100, 200, 300, 400]) { const s = kmh(v, () => ({ ...F, gas: 0 }), .5), g = kmh(v, () => ({ ...F, gas: 1 }), .5); ok(v - s > (v - g) * 1.4, `recto a ${v}: en 0,5 s baja a ${s | 0} km/h; con el gas pisado, a ${g | 0}`); }
for (const v of [240, 300, 380]) for (const gas of [0, 1]) {
  let max = 0, sale = 0, v0 = 0, v1 = 0; const a = .7, b = 1.5, { c } = prueba(v, (t, c) => { const x = Math.abs(c.beta) * 57.3; if (t < a) v0 = c.vel; else if (t < b) { max = Math.max(max, x); v1 = c.vel; } else if (!sale && x < 1.5) sale = t - b; const p = t >= a && t < b; return { steer: t < b ? 1 : 0, brake: p ? 1 : 0, gas: p ? gas : 1 }; }, 2.6);
  ok(max > 9 && max < 40 && sale > 0 && sale < .6 && v1 < v0 - (gas ? 3 : 20), `a ${v} girando, freno 0,8 s ${gas ? 'con' : 'sin'} gas: se cruza hasta ${max.toFixed(0)}° y baja de ${(v0 * 3.6) | 0} a ${(v1 * 3.6) | 0} km/h; al soltar agarra en ${sale.toFixed(2)} s y va recto (giro ${(c.giro * 57.3).toFixed(1)}°/s)`);
}
{ let max = 0; prueba(120, (t, c) => { max = Math.max(max, Math.abs(c.beta) * 57.3); return { steer: 1, brake: t > .6 ? 1 : 0, gas: 1 }; }, 1.2); ok(max < 4, `a 120 girando el freno no lo cruza (${max.toFixed(1)}°): por debajo de unos 210 agarra`); }
{ const { c } = prueba(80, () => ({ steer: 0, brake: 1, gas: 0 }), 4); ok(c.vel > 2 && c.v[2] < 0, `parado con el freno pisado: marcha atrás a ${(c.vel * 3.6) | 0} km/h`); }
console.log('fallos', mal); process.exit(mal ? 1 : 0);
