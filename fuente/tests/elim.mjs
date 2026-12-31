// Modo eliminación jugado entero: tres pilotos, caen de uno en uno y gana el que queda.
import { abre, marcador } from './navegador.mjs'; const M = marcador(), ok = M.ok;
const { b, p, errs } = await abre({ w: 960, h: 540 });
const ev = (f, a) => p.evaluate(f, a), txt = () => ev(() => document.querySelector('#over').innerText.replace(/\s+/g, ' ')), hasta = f => p.waitForFunction(f, null, { timeout: 90000, polling: 100 }).then(() => true, () => false);
const presenta = () => hasta(() => /A CORRER/.test(document.querySelector('#over').innerText));
const corre = () => ev(() => { __ca.stop(); __ca.auto(true); __ca.action('turno'); const v = {}; for (let i = 0; i < 90000 && __ca.state !== 'podio'; i++) { if (__ca.state === 'ready') __ca.action('go'); if (__ca.state === 'run') { const c = __ca.P.m.cur, j = __ca.P.m.j[c]; if (!v[c] && __ca.car.t > 1) { v[c] = 1; __ca.car.t += c; j.fuel = .5; } } __ca.run(1 / 60, false); } __ca.auto(false); __ca.stop(false); });
await ev(() => { Object.assign(__ca.cfg, { names: ['Ana', 'Luis', 'Marta'], modo: 'copas', copa: 0, elim: 0, fuel: 60, pil: {} }); __ca.prisa(); __ca.M.escala = .6; __ca.menu(); });
ok(/Reglas.*Puntos/.test(await txt()), 'el menú deja elegir las reglas'); await ev(() => { __ca.cfg.elim = 1; __ca.menu(); }); ok(/Eliminación/.test(await txt()), 'eliminación elegida'); await p.screenshot({ path: '/tmp/m/elim-menu.jpg', type: 'jpeg' });
await ev(() => __ca.action('start')); ok(await presenta() && /Eliminación · Mapa 1 · quedan 3/.test(await txt()) && await ev(() => !__ca.P.copa && __ca.P.elim), 'mapa 1 con los tres');
await corre(); ok(/Cae Marta\. Quedan 2/.test(await txt()), 'cae la más lenta: ' + (await txt()).slice(0, 120)); await p.screenshot({ path: '/tmp/m/elim-cae.jpg', type: 'jpeg' });
await ev(() => __ca.action('sigmapa')); ok(await presenta() && /quedan 2/.test(await txt()) && await ev(() => __ca.P.m.orden.length === 2 && !__ca.P.m.orden.includes(2)), 'el segundo mapa lo corren dos');
await corre(); ok(/Cae Luis/.test(await txt()) && /Ver el podio/.test(await txt()), 'cae el segundo y se acaba'); await ev(() => __ca.action('final')); const f = await txt(); ok(/Eliminación · 2 mapas/.test(f) && /Ana.*En pie.*Luis.*mapa 2.*Marta.*mapa 1/.test(f), 'final: ' + f.slice(0, 200)); await p.screenshot({ path: '/tmp/m/elim-final.jpg', type: 'jpeg' });
ok(!errs.length, 'sin errores: ' + errs.join(' | ')); await b.close(); process.exit(M.mal ? 1 : 0);
