// Vuelta de la casa: una vuelta limpia y alcanzable (con derrapes) que sirve de fantasma cuando aún no hay récord y de demostración en el menú.
// node herramientas/casa.mjs lab/mejor-29s.json 0.93 src/casa.json
import * as T from '../src/track.js'; import * as F from '../src/phys.js'; import fs from 'fs';
const g = JSON.parse(fs.readFileSync(process.argv[2])), k = +process.argv[3], tr = T.buildTrack(), casa = { d: g.d, gas: k, v: g.v, der: g.der };
const pil = F.pilotoCasa(tr, casa), c = F.newCar(tr), gh = [], cp = [], CPS = [tr.length / 3, tr.length * 2 / 3]; let r = 0, muro = 0, max = 0;
while (!c.done && c.t < 60) { F.step(tr, c, pil(c)); r += F.DT; if (c.hit > 1.5) muro++; max = Math.max(max, c.vel); if (r >= 1 / 30) { r -= 1 / 30; gh.push([...c.p, ...c.q].map((x, i) => +(x).toFixed(i < 3 ? 2 : 3))); } if (cp.length < 2 && c.sTot >= CPS[cp.length]) cp.push(+c.t.toFixed(2)); }
console.log('la casa:', c.t.toFixed(2), 's · toques de muro', muro, '· caídas', c.fell, '· máxima', (max * 3.6) | 0, 'km/h'); if (process.argv[4]) fs.writeFileSync(process.argv[4], JSON.stringify({ ...casa, t: +c.t.toFixed(2), cp, ghost: gh }));
