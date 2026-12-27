// node tests/capturas.mjs [tele|movil|vertical] -> /tmp/ca-*.jpg y una hoja
import { chromium } from '/home/claude/fronteras/tests/node_modules/playwright/index.mjs'; import { execSync } from 'child_process';
const modo = process.argv[2] || 'tele', movil = modo !== 'tele';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const errs = [], p = await b.newPage(movil ? { viewport: modo === 'vertical' ? { width: 390, height: 780 } : { width: 844, height: 390 }, hasTouch: true, isMobile: true } : { viewport: { width: 1120, height: 630 } });
p.on('pageerror', e => errs.push(e.message + ' ' + (e.stack || '').split('\n')[1])); p.on('console', m => { if (/error|warn/.test(m.type()) && !/GPU stall|accounts/.test(m.text())) errs.push(m.text().slice(0, 300)); });
await p.goto('file:///home/claude/gasolina/dist/index.html'); await p.waitForFunction(() => window.__ca, null, { timeout: 90000 });
await p.evaluate(() => { __ca.stop(); __ca.quality('alta'); });
const L = []; const foto = async n => { const f = `/tmp/ca-${modo}-${n}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); L.push(f); };
await p.evaluate(() => __ca.run(3)); await foto('menu');
await p.evaluate(() => { __ca.action('start'); __ca.run(1.5); }); await foto('turno');
await p.evaluate(() => { __ca.action('go'); __ca.auto(true); __ca.run(3.02); }); let t = 0;
for (const [n, at] of (process.argv[3] ? JSON.parse(process.argv[3]) : movil ? [['a', 3], ['b', 13.2]] : [['a', 2.2], ['b', 6.4], ['c', 13.0], ['d', 16.3], ['e', 20.4], ['f', 25.2]])) { await p.evaluate(d => __ca.run(d), at - t); t = at; await foto(n); }
if (!process.argv[3]) { await p.evaluate(() => __ca.run(24)); await foto('res'); console.log(await p.evaluate(() => JSON.stringify({ e: __ca.state, j: __ca.G.players.map(q => [q.best, +q.fuel.toFixed(1)]) }))); }
console.log('errores', errs.slice(0, 8)); await b.close();
execSync(`python3 -c "
from PIL import Image
a=[Image.open(f) for f in '${L.join(',')}'.split(',')]
W,H=a[0].size; c=${modo === 'vertical' ? 5 : 2}; s=min(1,900/W); W2,H2=int(W*s),int(H*s); r=-(-len(a)//c); im=Image.new('RGB',(W2*c,H2*r))
for i,x in enumerate(a): im.paste(x.resize((W2,H2)),((i%c)*W2,(i//c)*H2))
im.save('/tmp/ca-${modo}.jpg',quality=85)"`);
