// Manos humanas con cruceta o teclas: solo hay izquierda, nada y derecha. Ve con retraso, calcula a ojo y no puede dar toques más cortos que los de una persona.
// Sirve para elegir cómo se traduce la cruceta a giro.   node lab/cruceta.mjs [ley ...]     ley: primero,espera,rapidez,tope,suelta
import { CIR } from './afondo.mjs'; import { giroMax, toque } from '../src/fuerzas.js'; import * as F from '../src/phys.js'; import { buildTrack, dot } from '../src/track.js'; import { trazada } from '../src/mapas.js';
const cl = (x, a, b) => x < a ? a : x > b ? b : x, azar = s => () => (s = (s * 48271) % 2147483647) / 2147483647, gauss = r => { let x = 0; for (let i = 0; i < 6; i++) x += r(); return (x - 3) / .7; };
/** Una ley recibe lo que pedía antes al volante, el lado pulsado, los segundos que lleva y la velocidad, y da lo que pide ahora. `suelta`: a qué rapidez vuelve al centro (por segundo; 99, de golpe). */
export const ley = (a = 1.15, esp = .1, sube = 9, tope = 9, suelta = 99) => (q, d, h, dt, v) => { const k = toque(v); if (!d) return q > 0 ? Math.max(0, q - suelta * dt) : Math.min(0, q + suelta * dt); const m = Math.min(1, tope * k), q0 = q * d > 0 ? q * d : 0; if (suelta > 50) return d * Math.min(m, (a + Math.max(0, h - esp) * sube) * k); return d * Math.min(m, Math.max(a * k, q0 + (h > esp ? sube * k * dt : 0))); };
const K = JSON.parse(process.env.K || '{}'), HZ = K.hz ?? 24, PE = K.e ?? .03, PP = K.p ?? 40, PF = K.f ?? 2, FE = K.fe ?? .4, FP = K.fp ?? 200, FG = K.fg ?? 4, BO = K.bo ?? 7.4;
const PLANES = [[0, 0, 0]]; for (const t of [.06, .13, .22, .35, .6, .9]) PLANES.push([1, t, 0], [-1, t, 0]); for (const e of [.1, .2, .35]) for (const t of [.06, .16, .4]) PLANES.push([1, t, e], [-1, t, e]);
export function vueltaCruceta(tr, l, { lat = .2, ruido = 1, corto = .06, fuerza = ley(), mira = null }, semilla) {
  const r = azar(semilla * 7919 + 13), c = F.newCar(tr), cola = [], M = 8; for (let i = 0; i < 5; i++) r(); let sobra = 1, dd = 0, tarde = 0, n1 = 0, n = 0, dir = 0, h = 0, q = 0, desde = -9, golpes = 0, ult = -9, roce = 0, toques = 0; F.step(tr, c, { steer: 0, gas: 1, brake: 0 });
  while (!c.done && c.t < 80 && c.fell < 5) {
    if (n++ % M === 0) { // decide 30 veces por segundo
      const T = c.q2; cola.push({ d: c.d, psi: Math.atan2(dot(c.v, T.r), dot(c.v, T.t)), g: c.giro, i: c.i, t: c.t }); while (cola.length > 2 && cola[1].t <= c.t - lat) cola.shift(); const o = cola[0], v = Math.max(8, c.vel);
      if (c.t > n1) { n1 = c.t + .45; sobra += (1 + gauss(r) * .09 * ruido - sobra) * .6; tarde += (gauss(r) * .035 * ruido - tarde) * .6; dd += (gauss(r) * .7 * ruido - dd) * .6; }
      if (c.t - desde >= corto) { // imagina qué pasaría con cada toque posible y se queda con el que mejor sale
        const gm = giroMax(v) * sobra, ds = v / 1.5, i0 = o.i; let d0 = o.d, p0 = o.psi; const pasos = Math.round((c.t - o.t) / .033); for (let k = 0; k < pasos; k++) { const g = o.g + (c.giro - o.g) * k / Math.max(1, pasos); p0 += (g - (T.loop ? 0 : v * tr.pts[Math.min(tr.N - 1, i0 + Math.round(ds * k * .033))].kr)) * .033; d0 += v * Math.sin(p0) * .033; }
        let mejor = null, nota = 1e9; for (const [s, t, esp] of PLANES) {
          let d = d0, p = p0, g = c.giro, w = c.st, x = 0, hh = s === dir && !esp ? h : 0, qq = q; for (let k = 1; k <= HZ; k++) { const tt = k * .025, on = s && tt > esp && tt <= t + esp + .001; hh = on ? hh + .025 : 0; qq = fuerza(qq, on ? s : 0, hh, .025, v); w += cl(qq - w, -.4, .4); g += (w * gm - g) * .22; const j = Math.min(tr.N - 1, c.i + Math.round(ds * (tt + tarde))); p += (g - (T.loop ? 0 : v * tr.pts[j].kr)) * .025; d += v * Math.sin(p) * .025; const e = d - l.d[j] - dd, ep = p - Math.atan(l.pe[j]), f = Math.abs(d) - BO; x += e * e * PE + ep * ep * PP + (f > 0 ? f * f * PF : 0); }
          { const j = Math.min(tr.N - 1, c.i + Math.round(ds * (HZ * .025 + tarde))), e = d - l.d[j] - dd, ep = p - Math.atan(l.pe[j]), dg = g - v * l.kap[j]; x += e * e * FE + ep * ep * FP + dg * dg * FG; } x += s && !dir ? .1 : 0; if (x < nota) { nota = x; mejor = [s, t, esp]; }
        }
        const d1 = c.air || mejor[2] ? 0 : mejor[0]; if (d1 !== dir) { dir = d1; h = 0; desde = c.t; if (d1) toques++; }
      }
    }
    h = dir ? h + F.DT : 0; q = fuerza(q, dir, h, F.DT, c.vel); F.step(tr, c, { steer: q, gas: 1, brake: 0, digital: true }); if (mira) mira(c, dir, q); if (c.hit > 2 && c.t - ult > .4) { golpes++; ult = c.t; if (mira) mira(c, dir, q, 1); } if (c.raspa > .5) roce += F.DT;
  }
  return { t: c.t, golpes, roce, cae: c.fell, ok: c.done, toques };
}
export const GENTE = [['robot', { lat: .06, ruido: 0, corto: .05 }], ['experto', { lat: .16, ruido: .5 }], ['normal', { lat: .2, ruido: 1, corto: .075 }], ['novato', { lat: .26, ruido: 1.8, corto: .09 }]];
export function prueba(nom, fuerza, { cir = CIR, n = 3, gente = GENTE } = {}) {
  const S = []; let tot = 0; for (const [g, op] of gente) { const R = []; for (const c of cir) { c.tr ||= buildTrack(c.layout, c.y0); c.lin ||= F.planea(c.tr, trazada(c.tr, +(process.env.MARGEN || 5.5))); for (let k = 1; k <= (g === 'robot' ? 1 : n); k++) R.push(vueltaCruceta(c.tr, c.lin, { ...op, fuerza }, k * 31 + c.i)); } const m = f => R.reduce((s, x) => s + f(x), 0) / R.length, gg = m(x => x.golpes); tot += gg; S.push(`${g} ${(100 * m(x => !x.golpes && !x.cae)).toFixed(0)} % · ${gg.toFixed(2)} · ${m(x => x.cae).toFixed(2)} · ${m(x => x.t).toFixed(1)} s · ${(m(x => x.toques) / m(x => x.t)).toFixed(1)}/s`); } console.log(nom.padEnd(22), S.join(' | ')); return tot; }
if (process.argv[1].endsWith('cruceta.mjs')) { console.log('vueltas limpias · golpes por vuelta · caídas · tiempo · toques por segundo'); for (const a of process.argv.length > 2 ? process.argv.slice(2)   : ['1.15,.1,9,9', '1.15,.1,6,9', '1.15,.1,4,9']) prueba(a, ley(...a.split(',').map(Number)), { n: +(process.env.N || 2), gente: process.env.G ? GENTE.filter(x => process.env.G.includes(x[0])) : GENTE }); }
