// Manos humanas a fondo: ve con retraso, calcula a ojo y le tiembla la palanca. Compara maneras de traducir la palanca a giro.
//   node lab/manos.mjs
import { CIR } from './afondo.mjs'; import { E, giroMax } from '../src/fuerzas.js'; import * as F from '../src/phys.js'; import { buildTrack, dot } from '../src/track.js'; import { trazada } from '../src/mapas.js';
const cl = (x, a, b) => x < a ? a : x > b ? b : x, azar = s => () => (s = (s * 48271) % 2147483647) / 2147483647, gauss = r => { let x = 0; for (let i = 0; i < 6; i++) x += r(); return (x - 3) / .7; };
/** `mapa(x, v)`: de la palanca (-1 a 1, ya sin zona muerta) al volante. Se invierte a ojo para saber cuánto mover el pulgar. */
export function vueltaHumana(tr, l, { lat = .2, ruido = 1, tiembla = .02, mapa, frena = false, plan = null }, semilla) {
  const r = azar(semilla * 7919 + 13), c = F.newCar(tr), cola = []; for (let i = 0; i < 5; i++) r(); let sobra = 0, golpes = 0, ult = -9, roce = 0, x = 0, tem = 0, ojo = 1, tarde = 0, dd = 0, n1 = 0, peor = 0, n = 0, st = 0;
  const inv = (w, v) => { let a = 0, b = 1; const q = Math.min(1, Math.abs(w)); for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (mapa(m, v) < q) a = m; else b = m; } return Math.sign(w) * (a + b) / 2; };
  F.step(tr, c, { steer: 0, gas: 1, brake: 0 });
  while (!c.done && c.t < 75 && c.fell < 5) {
    if (n++ % 4 === 0) { // piensa 60 veces por segundo
      const T = c.q2; cola.push({ d: c.d, psi: Math.atan2(dot(c.v, T.r), dot(c.v, T.t)), g: c.giro, i: c.i, v: c.vel, t: c.t }); while (cola.length > 2 && cola[1].t <= c.t - lat) cola.shift(); const o = cola[0], v = Math.max(8, c.vel);
      if (c.t > n1) { n1 = c.t + .45; ojo += (1 + gauss(r) * .09 * ruido - ojo) * .6; tarde += (gauss(r) * .035 * ruido - tarde) * .6; dd += (gauss(r) * .7 * ruido - dd) * .6; }
      tem += (gauss(r) * tiembla * 2.6 - tem) * .22; // el pulgar no está quieto
      const tau = .15, i1 = Math.min(tr.N - 1, c.i + Math.round(v * tau / 1.5)), ia = Math.min(tr.N - 1, Math.max(0, c.i + Math.round(v * (tau + tarde) / 1.5))), av = v * (tau + lat); let kr = 0, m = 0; for (let i = o.i; i <= i1; i += 3) { kr += tr.pts[i].kr; m++; } kr /= m || 1;
      // de lo que vio hace un momento, imagina dónde estará
      const g = (o.g + c.giro) / 2, psi = o.psi + g * (tau + lat) - kr * av, d = o.d + Math.sin(o.psi + (g * (tau + lat) - kr * av) / 2) * av, e = d - l.d[i1] - dd, ep = psi - Math.atan(l.pe[i1]), w0 = 3.6;
      let w = (T.loop ? 0 : v * l.kap[ia]) * ojo - 2 * w0 * ep - w0 * w0 * e / v; if (c.air) w = 0; const pide = cl(w / Math.max(.3, giroMax(v)), -1, 1), quiere = cl(inv(pide, v) + tem, -1, 1); x += cl(quiere - x, -.14, .14); st = Math.sign(x) * mapa(Math.abs(x), v);
    }
    let gas = 1, fr = 0; if (frena) { const vm = plan.vm[c.i]; if (c.vel > vm + 2) { gas = 0; fr = c.vel > vm + 5 ? 1 : 0; } }
    F.step(tr, c, { steer: st, gas, brake: fr }); if (c.hit > 2 && c.t - ult > .4) { golpes++; ult = c.t; peor += c.hit; } if (c.raspa > .5) roce += F.DT;
  }
  return { t: c.t, golpes, roce, peor, cae: c.fell, ok: c.done };
}
export function compara(nom, op, { cir = CIR, n = 5 } = {}) {
  const R = []; for (const c of cir) { c.tr ||= buildTrack(c.layout, c.y0); const l = F.planea(c.tr, trazada(c.tr, 4)), plan = op.frena ? F.planea(c.tr, trazada(c.tr, 4), .97) : null; for (let k = 1; k <= n; k++) R.push(vueltaHumana(c.tr, l, { ...op, plan }, k * 31 + c.i)); }
  const m = f => R.reduce((s, x) => s + f(x), 0) / R.length; console.log(nom.padEnd(46), `tiempo ${m(x => x.t).toFixed(2)} · golpes por vuelta ${m(x => x.golpes).toFixed(2)} · roce ${m(x => x.roce).toFixed(2)} s · limpias ${(100 * m(x => !x.golpes && !x.cae)).toFixed(0)} % · caídas ${m(x => x.cae).toFixed(2)}`); return m(x => x.golpes);
}
