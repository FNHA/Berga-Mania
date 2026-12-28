// node build.mjs -> dist/ (página, juego, coche y sonido)
import { build } from 'esbuild';
import fs from 'fs'; import crypto from 'crypto';
const op = { bundle: true, minify: true, format: 'iife', write: false, legalComments: 'none' };
// el trabajador en segundo plano viaja como texto dentro del juego
const obrero = (await build({ ...op, entryPoints: ['src/obrero.js'] })).outputFiles[0].text;
export const conObrero = { name: 'obrero', setup(b) { b.onResolve({ filter: /^obrero$/ }, () => ({ path: 'obrero', namespace: 'o' })); b.onLoad({ filter: /.*/, namespace: 'o' }, () => ({ contents: obrero, loader: 'text' })); } };
const r = await build({ ...op, entryPoints: ['src/game.js'], plugins: [conObrero] });
fs.rmSync('dist', { recursive: true, force: true }); fs.mkdirSync('dist');
let html = fs.readFileSync('src/index.html', 'utf8');
const letra = (n, f, p) => `@font-face{font-family:${n};font-weight:${p};font-style:normal;font-display:block;src:url(data:font/woff2;base64,${fs.readFileSync('src/fuentes/' + f).toString('base64')}) format("woff2")}`; html = html.replace('/*FUENTES*/', letra('Titulos', 'titulos.woff2', '100 900') + letra('Texto', 'texto.woff2', '100 900'));
for (const [n, d] of [['juego.js', r.outputFiles[0].text], ['coche-datos.js', fs.readFileSync('src/coche-datos.js')], ['sonido-datos.js', fs.readFileSync('src/sonido-datos.js')], ['musica-datos.js', fs.readFileSync('src/musica-datos.js')]]) {
  const h = crypto.createHash('sha1').update(d).digest('hex').slice(0, 8), f = n.replace('.js', '.' + h + '.js'); fs.writeFileSync('dist/' + f, d); html = html.replace(n, f); console.log(f, (fs.statSync('dist/' + f).size / 1024 | 0) + ' KB');
}
fs.writeFileSync('dist/index.html', html); fs.writeFileSync('dist/version.json', JSON.stringify({ juego: html.match(/juego\.([0-9a-f]{8})\.js/)[1] }));

for (const n of [192, 512]) fs.copyFileSync(`src/icon-${n}.png`, `dist/icon-${n}.png`);
