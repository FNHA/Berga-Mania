// node tests/en-pista.mjs '[s1,s2,...]' salida.jpg [ancho] [alto] : fotos del juego en puntos del circuito
import { chromium } from '/home/claude/fronteras/tests/node_modules/playwright/index.mjs'; import { execSync } from 'child_process';
const S = JSON.parse(process.argv[2]), W = +(process.argv[4] || 1120), H = +(process.argv[5] || 630);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: W, height: H }, hasTouch: W < 900, isMobile: W < 900 }), errs = [];
p.on('pageerror', e => errs.push(e.message)); await p.goto('file:///home/claude/gasolina/dist/index.html'); await p.waitForFunction(() => window.__ca, null, { timeout: 90000 });
await p.evaluate(() => { __ca.stop(); __ca.quality('alta'); __ca.action('start'); __ca.run(.1, false); __ca.action('go'); __ca.auto(true); __ca.run(3.02, false); }); const L = [];
for (const [i, s] of S.entries()) { await p.evaluate(s => { while (__ca.car.sTot < s && __ca.state === 'run') __ca.run(1 / 60, false); __ca.run(1 / 60); }, s); const f = `/tmp/ep-${i}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); L.push(f); }
console.log('errores', errs); await b.close();
execSync(`python3 -c "
from PIL import Image
a=[Image.open(f) for f in '${L.join(',')}'.split(',')]
w,h=a[0].size; k=900/w; w,h=900,int(h*k); im=Image.new('RGB',(1800,h*(-(-len(a)//2))))
for i,x in enumerate(a): im.paste(x.resize((w,h)),((i%2)*900,(i//2)*h))
im.save('${process.argv[3]}',quality=85)"`);
