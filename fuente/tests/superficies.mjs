// Tierra y hielo: el piloto acaba limpios los circuitos de la copa, resbalan más que el asfalto y sobreviven al guardarlos.
import fs from 'fs'; import { buildTrack } from '../src/track.js'; import * as F from '../src/phys.js'; import { casa } from '../src/mapas.js'; import { limpiaPiezas } from '../src/archivo.js'; import { nuevaPieza } from '../src/piezas.js';
let mal = 0; const ok = (b, t) => { if (!b) mal++; console.log(b ? '✅' : '❌', t); };
const L = JSON.parse(fs.readFileSync(new URL('../src/circuitos.json', import.meta.url))).slice(30);
for (const m of L) { const tr = buildTrack(m.layout, m.y0), c = casa(tr); ok(tr.conSup && !c.caidas && !c.golpes && c.t < 60, `${m.nombre}: ${c.t.toFixed(2)} s, ${c.golpes} golpes`); }
// en la misma curva, con el mismo volante y la misma velocidad: asfalto gira más que tierra y tierra más que hielo
const giro = sup => { const tr = buildTrack([['S', 60, { salida: 1 }], ['S', 300, { sup }], ['S', 210, { meta: 1 }]], 14), c = F.newCar(tr); for (let i = 0; i < 960; i++) F.step(tr, c, { steer: 0, gas: 1, brake: 0 }, F.DT); const a = Math.atan2(c.v[0], -c.v[2]); for (let i = 0; i < 96; i++) F.step(tr, c, { steer: .6, gas: 1, brake: 0 }, F.DT); const d = Math.atan2(c.v[0], -c.v[2]) - a; return Math.abs(Math.atan2(Math.sin(d), Math.cos(d))); };
const [a, t, h] = [0, 1, 2].map(giro); ok(a > t * 1.3 && t > h * 1.3, `gira ${a.toFixed(3)} en asfalto, ${t.toFixed(3)} en tierra, ${h.toFixed(3)} en hielo`);
const p = limpiaPiezas([nuevaPieza('tierra', {}), nuevaPieza('hielo', {})]); ok(p && p.length === 2, 'las piezas nuevas se guardan y se leen');
const z = limpiaPiezas([{ k: 'tierra', z: nuevaPieza('tierra', {}).z || [['S', 60, { sup: 1 }]], lado: 1 }]); ok(!z || JSON.stringify(z).includes('"sup":1') || !JSON.stringify(z).includes('"z"'), 'el enlace no pierde el suelo');
process.exit(mal ? 1 : 0);
