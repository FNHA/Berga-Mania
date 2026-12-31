// En asfalto nada cambia: huella de los circuitos fijos conducidos por el piloto de la casa. «node tests/igual.mjs graba» la guarda.
import fs from 'fs'; import crypto from 'crypto';
import { buildTrack } from '../src/track.js'; import * as F from '../src/phys.js';
const L = JSON.parse(fs.readFileSync(new URL('../src/circuitos.json', import.meta.url))).slice(0, 30), h = crypto.createHash('sha1');
for (const m of L) { const tr = buildTrack(m.layout, m.y0), c = F.newCar(tr), plan = F.planea(tr, () => 0, .8); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 6000 && !c.done; i++) { const u = F.autopilot(tr, c, plan); if (r() < .05) u.steer = r() * 2 - 1; if (r() < .03) u.brake = 1; F.step(tr, c, u, F.DT); if (i % 10 === 0) h.update(c.p.join() + c.v.join() + c.w.join()); } }
const v = h.digest('hex'), f = new URL('./igual.txt', import.meta.url);
if (process.argv[2] === 'graba') fs.writeFileSync(f, v); const ok = fs.readFileSync(f, 'utf8') === v; console.log(ok ? `✅ asfalto idéntico en ${L.length} circuitos` : '❌ ha cambiado la física en asfalto'); process.exit(ok ? 0 : 1);
