// pilotos con reflejos humanos: ven tarde, calculan mal y (en móvil/teclado) solo tienen izquierda o derecha
import * as T from '../src/track.js'; import * as F from '../src/phys.js'; import { cruceta as fuerza } from '../src/fuerzas.js';
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const GANA = +(process.env.GANA || 2.4); // con cuánta energía corrige el rumbo
const ANTICIPA = +(process.env.ANTI ?? .14); // el coche sigue girando un poco al soltar el volante: quien lo conoce, lo cuenta
export const azar = s => () => ((s = (s * 48271) % 2147483647) / 2147483647);
const gauss = r => { let x = 0; for (let i = 0; i < 6; i++) x += r(); return (x - 3) / .7; };
export function piloto(tr, plan, { lat = .2, ruido = 1, modo = 'boton', estilo = 'frena', prudencia = 1, sample = T.sampleAt }, r) {
  const cola = [], horq = tr.layout ? tr.layout.map((l, i) => [l, tr.pts[tr.bordes[i]].s]).filter(x => x[0][0] === 'C' && x[0][1] < 72 && Math.abs(x[0][2]) > 60).map(x => ({ s: x[1], l: x[0][1] * Math.abs(x[0][2]) / 57.3 / .76, sg: Math.sign(x[0][2]) })) : [];
  let err = 0, errV = 0, dir = 0, desde = 0, frena = 0, n1 = 0, toque = -9, H = null;
  const curva = s => { let k = 0; for (const x of [-6, 0, 6]) k += sample(tr, s + x).kr / 3; return k; };
  return (e, t) => { // e: {s,d,psi (rumbo de la marcha respecto a la pista, + derecha), v, amax, giro, dr}
    cola.push([t, { ...e }]); while (cola.length > 2 && cola[1][0] <= t - lat) cola.shift(); const o = cola[0][1];
    if (t > n1) { n1 = t + .3; err += (gauss(r) * 1.2 * ruido - err) * .5; errV += (gauss(r) * .05 * ruido - errV) * .5; }
    // lo que cree que pasa ahora: ve con retraso y corrige de cabeza a medias
    const s = o.s + o.v * lat, giro = (o.giro || 0) * (lat * .8 + ANTICIPA), k0 = curva(s), psi = o.psi + giro - k0 * o.v * (lat * .8 + ANTICIPA), d = o.d + Math.sin(o.psi) * o.v * lat, v = Math.max(3, o.v);
    const an = (tr.half || 10.5) / 10.5; let obj = err * an; const kF = curva(s + v * .55); if (Math.abs(kF) > 1 / 130 || Math.abs(k0) > 1 / 130) obj += Math.sign(kF || k0) * (Math.abs(k0) > 1 / 90 ? 4 : -3.5) * (an < 1 ? .32 : 1); // abre a la entrada, busca el interior
    obj = clamp(obj, -7.5 * an, 7.5 * an); const pq = clamp((obj - d) / (.75 * v), -.22, .22);
    const al = v * v * curva(s + v * .10) + GANA * v * (pq - psi), cap = Math.max(12, o.amax || 45) * (o.dr > .5 ? 1.2 : 1), pide = clamp(al / cap, -1.4, 1.4) * (1 + gauss(r) * .02 * ruido);
    let st;
    if (modo === 'boton') { const on = dir ? Math.abs(pide) > .16 && Math.sign(pide) === dir : Math.abs(pide) > .36; if (!on && t - desde > .06) dir = 0; if (on && !dir && t - desde > .05) { dir = Math.sign(pide); desde = t; } st = dir; } else st = clamp(pide, -1, 1);
    let brake = 0, gas = 1; const dig = modo === 'boton';
    if (estilo === 'derrapa') {
      const h = horq.find(h => !h.hecho && s > h.s + (+process.env.ANT || -4) - v * .12 + errV * 160 && s < h.s + h.l * .3); if (h) { h.hecho = 1; if (v > 46) { toque = t; H = h; } }
      if (t < toque + .24) return { steer: H.sg, gas: 1, brake: t > toque + .04 ? 1 : 0, digital: dig };
      const hf = horq.find(h => !h.hecho && s > h.s - 75 && s < h.s); if (hf && v > (+process.env.VH || 78)) return { steer: st * .28, gas: 0, brake: 1, digital: dig };
    } else if (estilo === 'frena') { const vm = plan.vm[sample(tr, s).i % tr.N] * prudencia * (1 + errV); if (e.v > vm + (an < 1 ? 1 : 3)) frena = .1; if (frena > 0) { frena -= 1 / 240; return { steer: st, gas: 0, brake: 1, digital: dig }; } }
    return { steer: st, gas, brake, digital: dig };
  };
}
const TR = T.buildTrack(), PL = F.planea(TR, () => 0, .92);
export function nueva(semilla, op, tr = TR, plan = PL) {
  const r = azar(semilla * 7919 + 13); for (let i = 0; i < 5; i++) r(); let pil = piloto(tr, plan, op, r), cayo = 0; const c = F.newCar(tr); let golpes = 0, ult = -9, roce = 0;
  let atras = 0, ls = 0, lt = 0, h = 0, dir = 0; // quien se queda encajado da marcha atrás un momento, y si no sale vuelve al último control, como con △
  while (!c.done && c.t < 90) {
    if (c.sTot > ls + 25) { ls = c.sTot; lt = c.t; } else if (c.t - lt > 5) { lt = c.t; atras = 0; F.respawn(tr, c); c.fell--; } if (c.parado > .5 && !atras) atras = 1.3; if (atras > 0) { atras = Math.max(0, atras - F.DT); F.step(tr, c, { steer: Math.sign(c.d || 1) * (T.dot(c.f, c.q2.t) > 0 ? 1 : -1), gas: 0, brake: 1 }); continue; }
    if (c.fell !== cayo) { cayo = c.fell; pil = piloto(tr, plan, op, r); } // al volver a la pista mira de nuevo: lo que veía mientras caía ya no vale
    const q = c.q2, vt = T.dot(c.v, q.t), psi = c.vel > 2 ? Math.atan2(T.dot(c.v, q.r), vt) : 0;
    const a = pil({ s: c.s, d: c.d, psi, v: c.vel, amax: c.amax * (op.modo === 'palanca' ? 1 : fuerza(c.vel, 0)), giro: c.giro, dr: c.dr }, c.t); if (a.digital) { const d = Math.sign(a.steer); h = d && d === dir ? h + F.DT : 0; dir = d; a.steer = d * fuerza(c.vel, h); } F.step(tr, c, a); if (c.hit > 2.5 && c.t - ult > .4) { golpes++; ult = c.t; } if (c.raspa > .5) roce += F.DT;
  }
  return { t: c.t, golpes, caidas: c.fell, roce, ok: c.done };
}
export function resumen(f, op, n = 24) { const L = Array.from({ length: n }, (_, i) => f(i + 1, op)), m = k => L.reduce((s, x) => s + x[k], 0) / n, ts = L.filter(x => x.ok).map(x => x.t).sort((a, b) => a - b); return `acaban ${ts.length}/${n} · tiempo ${ts[0]?.toFixed(1)} a ${ts.at(-1)?.toFixed(1)} (media ${(ts.reduce((a, b) => a + b, 0) / ts.length).toFixed(1)}) · golpes ${m('golpes').toFixed(1)} · roce ${m('roce').toFixed(1)} s · caídas ${m('caidas').toFixed(2)}`; }
if (process.argv[2] === 'estilo') {
  for (const [q, lat, ruido] of [['bueno', .16, .6], ['normal', .22, 1.2], ['novato', .28, 2]]) for (const modo of ['boton', 'palanca']) for (const [e, o] of [['frena', {}], ['a fondo', { estilo: 'a fondo' }], ['derrapa', { estilo: 'derrapa' }]]) console.log(`${q} ${modo} ${e}`.padEnd(28), resumen(nueva, { lat, ruido, modo, ...o }));
} else if (process.argv[1]?.endsWith('humanos.mjs')) {
  for (const [nom, op] of [['botones, bueno', { lat: .16, ruido: .6 }], ['botones, normal', { lat: .22, ruido: 1.2, prudencia: .95 }], ['botones, novato', { lat: .28, ruido: 2, prudencia: .88 }], ['palanca, bueno', { lat: .16, ruido: .6, modo: 'palanca' }], ['palanca, novato', { lat: .28, ruido: 2, modo: 'palanca', prudencia: .88 }]]) {
    console.log(nom.padEnd(17), resumen(nueva, op));
  }
}
