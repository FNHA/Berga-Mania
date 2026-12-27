// node lab/coche-foto.mjs salida.jpg '[{...}]' columnas
import { chromium } from '/home/claude/fronteras/tests/node_modules/playwright/index.mjs'; import { build } from 'esbuild'; import fs from 'fs'; import { execSync } from 'child_process';
const js = (await build({ entryPoints: ['lab/coche-foto.js'], bundle: true, write: false, format: 'iife' })).outputFiles[0].text, L = JSON.parse(process.argv[3]), col = +(process.argv[4] || 2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => /error|warn/.test(m.type()) && !/GPU stall|fallback/.test(m.text()) && console.log(m.text().slice(0, 600)));
await p.setContent('<body style="margin:0"></body>'); await p.addScriptTag({ path: 'src/coche-datos.js' }); await p.addScriptTag({ content: js }); await p.evaluate(() => prep());
const f = []; for (const [i, o] of L.entries()) { const u = await p.evaluate(o => foto(o), o); f.push(`/tmp/cf-${i}.jpg`); fs.writeFileSync(f[i], Buffer.from(u.split(',')[1], 'base64')); } await b.close();
execSync(`python3 -c "
from PIL import Image
a=[Image.open(f'/tmp/cf-{i}.jpg') for i in range(${L.length})]
W,H=a[0].size; c=${col}; r=-(-len(a)//c); im=Image.new('RGB',(W*c,H*r))
for i,x in enumerate(a): im.paste(x,((i%c)*W,(i//c)*H))
im.save('${process.argv[2]}',quality=87)"`);
