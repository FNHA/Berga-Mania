// El teléfono como mando de la tele, de punta a punta: repetidor MQTT local, tele en un ordenador y la página del mando en un teléfono.
import http from 'http'; import fs from 'fs'; import { spawn } from 'child_process';
import { pw, ARGS, abre, marcador } from './navegador.mjs'; const M = marcador(), ok = M.ok;
// Con URL=… se prueba esa página con los repetidores públicos de verdad
const PUB = process.env.URL; fs.mkdirSync('/tmp/m', { recursive: true });
const broker = PUB ? { kill() { } } : spawn(process.execPath, [process.env.BROKER || '/home/claude/plantilla-juegos/tests/broker.js', '8888'], { stdio: 'ignore' });
const tipos = { html: 'text/html', js: 'text/javascript', json: 'application/json', png: 'image/png', webmanifest: 'application/manifest+json' };
const web = http.createServer((q, r) => { const f = 'dist/' + (q.url.split('?')[0].slice(1) || 'index.html'); if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', tipos[f.split('.').pop()] || 'text/plain'); r.end(fs.readFileSync(f)); });
if (!PUB) web.listen(8090);
const red = PUB ? (process.env.SINRTC ? 'window.RTCPeerConnection=undefined;' : 'window.__ICE=[];') : "window.__MQTT=['ws://127.0.0.1:8888'];window.__ICE=[];" + (process.env.SINRTC ? 'delete window.RTCPeerConnection;window.RTCPeerConnection=undefined;' : '');
const nav = await pw.chromium.launch({ args: [...ARGS, '--disable-features=WebRtcHideLocalIpsWithMdns'], ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}) });
const { p, errs } = await abre({ w: 960, h: 540, navegador: nav, url: PUB || 'http://127.0.0.1:8090/', antes: red });
const ev = (f, a) => p.evaluate(f, a), hasta = (pg, f, s = 60) => pg.waitForFunction(f, null, { timeout: s * 1000, polling: 100 }).then(() => true, () => false);
await ev(() => { Object.assign(__ca.cfg, { names: ['Ana', 'Luis'], modo: 'copas', copa: 0, elim: 0 }); __ca.prisa(); __ca.M.escala = .5; __ca.menu(); __ca.action('mandomovil'); });
ok(await hasta(p, () => document.querySelector('#qr') && /Esperando al teléfono/.test(document.querySelector('#enlace').textContent)), 'la tele enseña el código y espera'); await p.screenshot({ path: '/tmp/m/mando-qr.jpg', type: 'jpeg' });
const url = await ev(() => document.querySelector('#qr').dataset.url); ok(/^https?:\/\/[^#]+\/mando\.html#\w+\.[\w-]+$/.test(url), 'dirección del mando');
const c = await nav.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }), m = await c.newPage(), errm = []; m.on('pageerror', e => errm.push(e.message)); await m.addInitScript(red); await m.addInitScript(() => { if (window.DeviceOrientationEvent?.requestPermission) DeviceOrientationEvent.requestPermission = () => Promise.resolve('granted'); }); // sin pantalla nadie concede el permiso
await m.goto(url);
ok(await hasta(p, () => /Un teléfono conectado/.test(document.querySelector('#enlace').textContent)), 'el teléfono entra en la sala');
const via = process.env.SINRTC ? /por internet/ : /conexión directa/; ok(await hasta(p, process.env.SINRTC ? () => /por internet/.test(document.querySelector('#enlace').textContent) : () => /conexión directa/.test(document.querySelector('#enlace').textContent), 30), 'vía: ' + await ev(() => document.querySelector('#enlace').textContent));
const toca = (id, t) => m.evaluate(([id, t]) => { const x = document.querySelector(id); x.setPointerCapture = () => { }; x.dispatchEvent(new PointerEvent(t, { pointerId: id === '#gas' ? 1 : id === '#freno' ? 2 : 3, bubbles: true, cancelable: true })); }, [id, t]);
const pulsa = async id => { await toca(id, 'pointerdown'); await m.waitForTimeout(80); await toca(id, 'pointerup'); await m.waitForTimeout(250); };
const gira = g => m.evaluate(g => { Object.defineProperty(screen.orientation, 'angle', { value: 90, configurable: true }); const R = Math.PI / 180, x = -Math.cos(g * R) * .9, y = -Math.sin(g * R) * .9, z = -Math.sqrt(1 - x * x - y * y); dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta: Math.asin(-y) / R, gamma: Math.atan2(x, -z) / R })); }, g);
await pulsa('[data-b="o"]'); ok(await hasta(p, () => !document.querySelector('#qr')), '↩ desde el teléfono cierra el código');
await pulsa('[data-b="ok"]'); if (await ev(() => __ca.state === 'menu')) await ev(() => __ca.action('start')); ok(await hasta(p, () => /A CORRER/.test(document.querySelector('#over').innerText)), 'circuito listo');
for (let i = 0; i < 4 && await ev(() => __ca.state !== 'count' && __ca.state !== 'run'); i++) { await pulsa('[data-b="ok"]'); await p.waitForTimeout(400); }
ok(await hasta(p, () => __ca.state === 'run'), '✓ desde el teléfono pone a correr'); ok(await hasta(m, () => /Ana/.test(document.querySelector('#quien').textContent), 15), 'el teléfono sabe quién conduce');
await gira(0); await toca('#gas', 'pointerdown'); ok(await hasta(p, () => __ca.ent.gas === 1 && __ca.car.vel > 3), 'el gas del teléfono acelera el coche'); ok(await ev(() => __ca.ent.steer === 0), 'recto no gira');
await gira(20); ok(await hasta(p, () => __ca.ent.steer > .3, 10), 'girar el teléfono a la derecha gira a la derecha'); await gira(-60); ok(await hasta(p, () => __ca.ent.steer === -1, 10), 'y a tope a la izquierda'); await m.screenshot({ path: '/tmp/m/mando.jpg', type: 'jpeg' });
await gira(0); await toca('#freno', 'pointerdown'); ok(await hasta(p, () => __ca.ent.brake === 1, 10), 'el freno frena'); await toca('#gas', 'pointerup'); await toca('#freno', 'pointerup'); ok(await hasta(p, () => __ca.ent.gas === 0 && __ca.ent.brake === 0, 10), 'al soltar, se sueltan');
const antes = await ev(() => __ca.car.t); await pulsa('#reinicia'); ok(await hasta(p, () => __ca.state !== 'run' || __ca.car.t < 1.5, 15), 'reiniciar desde el teléfono (iba por ' + antes.toFixed(1) + ' s)');
await toca('#gas', 'pointerdown'); await p.waitForTimeout(700); await m.close(); ok(await hasta(p, () => __ca.ent.gas === 0, 10), 'si el teléfono desaparece, se suelta el gas');
ok(!errs.length && !errm.length, 'sin errores: ' + [...errs, ...errm].join(' | ')); await nav.close(); broker.kill(); web.close(); process.exit(M.mal ? 1 : 0);
