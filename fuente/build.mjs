// node build.mjs -> dist/ (página, juego, coche y sonido)
import { build } from 'esbuild';
import fs from 'fs'; import crypto from 'crypto';
const r = await build({ entryPoints: ['src/game.js'], bundle: true, minify: true, format: 'iife', write: false, legalComments: 'none' });
fs.rmSync('dist', { recursive: true, force: true }); fs.mkdirSync('dist');
let html = fs.readFileSync('src/index.html', 'utf8');
for (const [n, d] of [['juego.js', r.outputFiles[0].text], ['coche-datos.js', fs.readFileSync('src/coche-datos.js')], ['sonido-datos.js', fs.readFileSync('src/sonido-datos.js')]]) {
  const h = crypto.createHash('sha1').update(d).digest('hex').slice(0, 8), f = n.replace('.js', '.' + h + '.js'); fs.writeFileSync('dist/' + f, d); html = html.replace(n, f); console.log(f, (fs.statSync('dist/' + f).size / 1024 | 0) + ' KB');
}
fs.writeFileSync('dist/index.html', html); fs.writeFileSync('dist/version.json', JSON.stringify({ juego: html.match(/juego\.([0-9a-f]{8})\.js/)[1] }));

for (const n of [192, 512]) fs.copyFileSync(`src/icon-${n}.png`, `dist/icon-${n}.png`);
