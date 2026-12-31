// Teléfono: se conduce girándolo, con gas, freno y reinicio en pantalla. El sensor se simula con sucesos de orientación.
import { abre, marcador } from './navegador.mjs'; const M = marcador(), ok = M.ok;
const { b, p, errs } = await abre({ w: 844, h: 390, movil: true });
const ev = (f, a) => p.evaluate(f, a), d = ms => p.waitForTimeout(ms), hasta = f => p.waitForFunction(f, null, { timeout: 90000, polling: 100 }).then(() => true, () => false);
/** El teléfono apaisado (arriba a la izquierda) girado `g` grados como un volante, algo echado hacia atrás. */
const gira = g => ev(g => { const R = Math.PI / 180, r = Math.sin(g * R), u = -Math.cos(g * R), k = .9, x = u * k, y = -r * k, z = -Math.sqrt(1 - x * x - y * y); Object.defineProperty(screen.orientation, 'angle', { value: 90, configurable: true });
  const beta = Math.asin(-y), gamma = Math.atan2(x, -z); dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta: beta / R, gamma: gamma / R })); }, g);
await ev(() => { Object.assign(__ca.cfg, { names: ['Ana'], modo: 'copas', copa: 0, elim: 0, dedo: 0, pil: {} }); __ca.prisa(); __ca.M.escala = .5; __ca.menu(); __ca.action('start'); });
ok(await hasta(() => /A CORRER/.test(document.querySelector('#over').innerText)), 'circuito listo'); // los Chrome nuevos piden permiso para el sensor, como el iPhone; sin pantalla no hay quien lo conceda
await ev(() => { if (DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission = () => Promise.resolve('granted'); });
await p.locator('[data-a="turno"]').tap(); await gira(0); await ev(() => { if (__ca.state === 'ready') __ca.action('go'); });
ok(await hasta(() => __ca.state === 'run'), 'en carrera'); await gira(0); await d(400);
ok(await ev(() => document.documentElement.classList.contains('girar') && getComputedStyle(document.querySelector('#ta')).display === 'block' && getComputedStyle(document.querySelector('#vol')).display === 'none'), 'con sensor: botón de gas y sin volante de dedo');
const E = () => ev(() => ({ s: __ca.ent.steer, g: __ca.ent.gas, f: __ca.ent.brake }));
let e = await E(); ok(e.s === 0 && e.g === 0, 'recto y sin tocar nada no gira ni acelera ' + JSON.stringify(e));
await gira(15); await d(300); e = await E(); ok(e.s > .2 && e.s < .8, 'girando 15° a la derecha gira a la derecha ' + e.s); await gira(-60); await d(300); e = await E(); ok(e.s === -1, 'a tope a la izquierda ' + e.s);
const toca = async (sel, tipo) => ev(([s, t]) => { const x = document.querySelector(s); x.setPointerCapture = () => { }; x.dispatchEvent(new PointerEvent(t, { pointerId: s === '#ta' ? 1 : 2, bubbles: true, cancelable: true })); }, [sel, tipo]);
await gira(0); await toca('#ta', 'pointerdown'); await d(300); e = await E(); ok(e.g === 1 && e.f === 0, 'GAS acelera'); await p.screenshot({ path: '/tmp/m/movil.jpg', type: 'jpeg' }); await toca('#tb', 'pointerdown'); await d(300); e = await E(); ok(e.f === 1, 'FRENO frena a la vez'); await toca('#ta', 'pointerup'); await toca('#tb', 'pointerup'); await d(200); e = await E(); ok(e.g === 0 && e.f === 0, 'al soltar, nada');
await toca('#ta', 'pointerdown'); ok(await hasta(() => __ca.car.t > 1), 'avanza'); await toca('#ta', 'pointerup'); const t0 = await ev(() => __ca.car.t); await p.locator('#tx').tap(); ok(await hasta(() => __ca.state !== 'run' || __ca.car.t < 1), 'reiniciar vuelta desde ' + t0.toFixed(1));
await ev(() => { __ca.cfg.dedo = 1; __ca.ent.dedo = 1; }); await d(300); ok(await ev(() => !document.documentElement.classList.contains('girar')), 'con «Volante: con el dedo» vuelve el volante en pantalla');
ok(!errs.length, 'sin errores: ' + errs.join(' | ')); await b.close(); process.exit(M.mal ? 1 : 0);
