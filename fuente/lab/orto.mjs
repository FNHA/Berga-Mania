import { chromium } from '/home/claude/fronteras/tests/node_modules/playwright/index.mjs'; import { build } from 'esbuild'; import fs from 'fs'; import { execSync } from 'child_process';
const G = JSON.parse(fs.readFileSync(process.argv[2])), js = (await build({ entryPoints: ['lab/orto.js'], bundle: true, write: false, format: 'iife' })).outputFiles[0].text;
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
await p.setContent('<body></body>'); await p.addScriptTag({ content: js }); const u = await p.evaluate(G => pinta(G), G); u.forEach((x, i) => fs.writeFileSync(`/tmp/or-${i}.jpg`, Buffer.from(x.split(',')[1], 'base64'))); await b.close();
execSync(`python3 -c "
from PIL import Image
a=[Image.open(f'/tmp/or-{i}.jpg') for i in range(4)]
im=Image.new('RGB',(1400,1360),'white'); im.paste(a[0],(0,0)); im.paste(a[1],(0,420)); im.paste(a[2],(0,940)); im.paste(a[3],(700,940)); im.save('${process.argv[3]}',quality=85)"`);
