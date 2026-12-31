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
const nombres = []; for (const [n, d] of [['juego.js', r.outputFiles[0].text], ['coche-datos.js', fs.readFileSync('src/coche-datos.js')], ['sonido-datos.js', fs.readFileSync('src/sonido-datos.js')], ['musica-datos.js', fs.readFileSync('src/musica-datos.js')], ['fotos-datos.js', fs.readFileSync('src/fotos-datos.js')], ['ciudad-datos.js', fs.readFileSync('src/ciudad-datos.js')]]) {
  const h = crypto.createHash('sha1').update(d).update(n === 'juego.js' ? html : '').digest('hex').slice(0, 8), // la página cuenta para la versión: si solo cambia ella, también se renueva
    f = n.replace('.js', '.' + h + '.js'); fs.writeFileSync('dist/' + f, d); nombres.push(f); html = html.replace(n, f); console.log(f, (fs.statSync('dist/' + f).size / 1024 | 0) + ' KB');
}
fs.writeFileSync('dist/index.html', html); fs.writeFileSync('dist/version.json', JSON.stringify({ juego: html.match(/juego\.([0-9a-f]{8})\.js/)[1] }));

// la página del teléfono que hace de mando va suelta y entera en un solo archivo
const mando = (await build({ ...op, entryPoints: ['src/mando.js'] })).outputFiles[0].text;
fs.writeFileSync('dist/mando.html', fs.readFileSync('src/mando.html', 'utf8').replace('/*MANDO*/', () => mando.replace(/<\/script/gi, '<\\/script')));
for (const n of ['192', '512', 'mask']) fs.copyFileSync(`src/icon-${n}.png`, `dist/icon-${n}.png`);
fs.copyFileSync('src/manifest.webmanifest', 'dist/manifest.webmanifest');
// copia sin conexión: lista de archivos y una versión que cambia si cambia cualquiera de ellos
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', ...nombres], V = (() => { const h = crypto.createHash('sha1').update(fs.readFileSync('src/sw.js')); for (const f of FILES.slice(1)) h.update(fs.readFileSync('dist/' + f)); return h.digest('hex').slice(0, 8); })();
fs.writeFileSync('dist/sw.js', fs.readFileSync('src/sw.js', 'utf8').replace('%V%', V).replace('%FILES%', JSON.stringify(FILES)));
