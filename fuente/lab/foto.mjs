// node lab/foto.mjs modelo.glb salida.jpg
import { chromium } from '/home/claude/fronteras/tests/node_modules/playwright/index.mjs';
import { build } from 'esbuild'; import http from 'http'; import fs from 'fs';
const [, , glb, out, only] = process.argv;
const js = (await build({ entryPoints: ['lab/estudio.js'], bundle: true, write: false, format: 'iife' })).outputFiles[0].text;
const sv = http.createServer((q, r) => { if (q.url === '/m.glb') { r.writeHead(200, { 'content-type': 'model/gltf-binary' }); return r.end(fs.readFileSync(glb)); } r.writeHead(200, { 'content-type': 'text/html' }); r.end('<body style="margin:0"><script>window.MODELO="/m.glb"</script><script>' + js.replace(/<\/script/g, '<\\/script') + '</script>'); }).listen(8161);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log(m.text().slice(0, 200)));
await p.goto('http://127.0.0.1:8161/'); console.log(JSON.stringify(await p.evaluate(() => window.listo)));
const V = [[[-4.6, 1.9, 5.4], [0, .45, 0]], [[4.4, 1.9, -5.6], [0, .45, 0]], [[0, 2.6, -7.2], [0, .6, 0]], [[-7.5, .9, 0], [0, .5, 0]]];
const L = only ? [V[+only]] : V;
for (const [i, v] of L.entries()) { const u = await p.evaluate(v => foto(900, 520, v[0], v[1]), v); fs.writeFileSync(`/tmp/foto-${i}.jpg`, Buffer.from(u.split(',')[1], 'base64')); }
await b.close(); sv.close();
import { execSync } from 'child_process';
if (!only) execSync(`python3 -c "
from PIL import Image
im=Image.new('RGB',(1800,1040))
for i in range(4): im.paste(Image.open(f'/tmp/foto-{i}.jpg'),((i%2)*900,(i//2)*520))
im.save('${out}',quality=85)"`); else fs.copyFileSync('/tmp/foto-0.jpg', out);
