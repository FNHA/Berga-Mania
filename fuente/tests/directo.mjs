// La web publicada (o la carpeta dist servida en local), abierta y jugada como lo haría una persona.
//   URL=https://fnha.github.io/Berga-Mania/ NAV=chromium|webkit node tests/directo.mjs   (sin URL: dist en local)
import http from 'http'; import fs from 'fs';
const pw = await import(process.env.PW || 'playwright'), nav = process.env.NAV || 'chromium', movil = !!process.env.MOVIL, out = process.env.SALIDA || '.';
let url = process.env.URL, srv; if (!url) { const D = process.env.DIST || 'dist'; srv = http.createServer((q, r) => { const f = D + '/' + (q.url.replace(/^\/Berga-Mania\//, '').split('?')[0] || 'index.html'); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': f.endsWith('html') ? 'text/html' : 'text/javascript' }); r.end(fs.readFileSync(f)); }).listen(8190); url = 'http://127.0.0.1:8190/Berga-Mania/'; }
const gl = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'];
const b = await pw[nav].launch(nav === 'chromium' ? { args: process.env.SIN3D ? ['--no-sandbox', '--disable-gpu', '--disable-3d-apis'] : gl, ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}) } : {});
const p = await b.newPage(movil ? { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true } : { viewport: { width: 640, height: 360 } });
let mal = 0; const ok = (c, t) => { console.log((c ? '✅ ' : '❌ ') + t); if (!c) mal++; }, errs = [], red = [];
p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/GPU stall|favicon/.test(m.text() + m.location().url)) errs.push(m.text().slice(0, 250)); }); p.on('response', r => { if (/\.(js|html)|\/$/.test(r.url())) red.push(r.status() + ' ' + r.url().split('/').pop()); });
const foto = n => p.screenshot({ path: `${out}/directo-${nav}${movil ? '-movil' : ''}-${n}.png`, timeout: 120000 }).catch(e => console.log('sin foto', n, e.message.split('\n')[0]));
const espera = async (f, s) => p.waitForFunction(f, null, { timeout: s * 1000, polling: 200 }).then(() => true, () => false), est = () => p.evaluate(() => ({ e: __ca.state, s: __ca.car.s, v: Math.hypot(...__ca.car.v) }));
const t0 = Date.now(), r = await p.goto(url, { waitUntil: 'load', timeout: 90000 }); console.log(url, '·', nav, movil ? '· móvil' : '', '· servidor', r.status());
if (process.env.SIN3D) { await p.waitForTimeout(3000); const t = await p.innerText('#over'); ok(/gráficos 3D/.test(t), 'sin gráficos 3D explica el motivo: ' + t.replace(/\s+/g, ' ')); await b.close(); srv?.close(); process.exit(mal ? 1 : 0); }
const listo = await espera(() => window.__ca && __ca.state === 'menu' && !!__ca.tr, 150); ok(listo, `llega al menú (${((Date.now() - t0) / 1000).toFixed(1)} s, sin tarjeta gráfica)`); console.log('  archivos:', red.join(' · '));
if (!listo) { const g = await p.evaluate(() => !!document.createElement('canvas').getContext('webgl2')); console.log('  WebGL 2:', g, '· pantalla:', (await p.innerText('body')).slice(0, 200), '· errores:', errs); await foto('fallo'); await b.close(); process.exit(1); }
await p.evaluate(() => __ca.quality('baja')); await p.waitForTimeout(1500); await foto('1-menu');
const toca = async s => movil ? p.tap(s, { timeout: 90000 }) : p.click(s, { timeout: 90000 });
await toca('[data-a=start]'); ok(await espera(() => __ca.obra?.fase === 'sube', 90), 'busca un mapa al azar y lo construye: ' + await p.evaluate(() => __ca.mapa.nombre + ', ' + __ca.mapa.casa.t + ' s la casa')); await p.waitForTimeout(1200); await foto('2-obra'); ok(await espera(() => __ca.obra?.fase === 'lista', 120), 'obra terminada'); await foto('3-mapa');
await toca('[data-a=turno]'); await toca('[data-a=go]'); ok(await espera(() => __ca.state === 'run', 90), 'cuenta atrás y salida');
if (!movil) await p.keyboard.down('ArrowUp'); const a = await est(); await espera(() => __ca.car.s > 60, 60); const c = await est(); ok(c.s > a.s + 20, `el coche corre ${movil ? 'solo, sin tocar nada' : 'con la flecha ↑'}: ${a.s.toFixed(0)} m → ${c.s.toFixed(0)} m, ${(c.v * 3.6).toFixed(0)} km/h`); await foto('4-corriendo');
if (movil) await p.tap('#tx'); else await p.keyboard.press('KeyR'); ok(await espera(() => __ca.reinicios === 1 && __ca.P.m.cur === 0 && __ca.car.t < 1, 20), 'reiniciar vuelta: sigue el mismo jugador'); await espera(() => __ca.state === 'run', 60); if (!movil) await p.keyboard.up('ArrowUp');
const v = await p.evaluate(() => { __ca.stop(); __ca.auto(true); let n = 0; for (; n < 90 && /count|run/.test(__ca.state); n++) __ca.run(1); return { e: __ca.state, best: __ca.P.m.j[0].best }; });
ok(v.best > 15 && v.best < 60, `vuelta completa del piloto automático: ${v.best && v.best.toFixed(3)} s (pantalla: ${v.e})`); await foto('5-resultado');
ok(!errs.length, 'sin errores en la página' + (errs.length ? ': ' + errs.slice(0, 5).join(' | ') : '')); 
if (nav === 'chromium' && process.env.URL) { // en la web de verdad, la copia sin conexión: se guarda sola y se abre con la red cortada
  const menu = () => espera(() => window.__ca && __ca.state === 'menu' && !!__ca.tr, 150); await p.reload(); await menu(); ok(await espera(() => /listo para jugar sin conexión/.test(document.querySelector('#over').innerText), 120), 'copia para jugar sin conexión guardada');
  await p.context().setOffline(true); await p.reload().catch(e => console.log('  ' + e.message.split('\n')[0])); ok(await menu(), 'con la red cortada, el juego se abre desde la copia'); await p.context().setOffline(false); }
console.log(mal ? `FALLOS ${mal}` : 'TODO BIEN'); await b.close(); srv?.close(); process.exit(mal ? 1 : 0);
