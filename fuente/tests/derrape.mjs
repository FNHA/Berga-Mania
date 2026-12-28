// derrape de libro en la curva cerrada (girar, freno mantenido, soltar), con fotos
import { chromium } from '/home/claude/fronteras/tests/node_modules/playwright/index.mjs'; import { execSync } from 'child_process'; import fs from 'fs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1120, height: 630 } }), errs = [];
p.on('pageerror', e => errs.push(e.message)); await p.goto('file:///home/claude/gasolina/dist/index.html'); await p.waitForFunction(() => window.__ca, null, { timeout: 90000 });
await p.evaluate(() => { __ca.stop(); __ca.quality('alta'); __ca.action('start'); __ca.run(.3); });
const L = [], f = async n => { const x = `/tmp/de-${n}.jpg`; await p.screenshot({ path: x, type: 'jpeg', quality: 85 }); L.push(x); }; await f('listo');
await p.evaluate(() => { __ca.action('go'); __ca.auto(true); __ca.run(3.02); });
// hasta la horquilla con el piloto, y ahí derrape a mano
await p.evaluate(() => { while (__ca.car.s < 985) __ca.run(1 / 60, false); __ca.auto(false); });
const pasos = [[.3, 0, 1, 0], [.62, 1, 0, 1], [.2, 1, 1, 0], [.25, 1, 1, 0], [.1, 1, 0, 1], [.3, 1, 0, 1]]; let k = 0;
for (const [t, st, br, gas] of pasos) { await p.evaluate(([t, st, br, gas]) => { __ca.manda({ steer: st, brake: br, gas, digital: false }); __ca.run(t); }, [t, st, br, gas]); k++; await f('d' + k); console.log(await p.evaluate(() => { const c = __ca.car; return `s${c.s | 0} v${(c.vel * 3.6) | 0} β${(-c.beta * 57) | 0}° d${c.d.toFixed(1)} dr${c.dr.toFixed(1)}`; })); }
console.log('errores', errs); await b.close();
execSync(`python3 -c "
from PIL import Image
a=[Image.open(f) for f in '${L.join(',')}'.split(',')]
im=Image.new('RGB',(1800,506*3))
for i,x in enumerate(a[1:7]): im.paste(x.resize((900,506)),((i%2)*900,(i//2)*506))
im.save('/tmp/derrape.jpg',quality=85)"`);
