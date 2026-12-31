// Generador de mapas: encadena piezas al azar de salida a meta, sin que la pista se cruce consigo misma, y comprueba con el
// piloto automático que se puede acabar yendo despacio y que se puede correr entero sin soltar el gas. La misma semilla da
// siempre el mismo mapa en el mismo navegador.
import { buildTrack, recorre, HALF } from './track.js';
import * as F from './phys.js';
import { PIEZA, PEDIBLES, DEFRENAR, OTRO_SUELO, TIPOS, choca } from './piezas.js';

export const dado = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const TEMAS = ['desierto', 'valle', 'costa', 'noche'];
const NOMBRES = {
  desierto: [['Barranco', 'Cañada', 'Paso', 'Mesa', 'Duna', 'Garganta'], ['del Coyote', 'del Alacrán', 'del Buitre', 'sin Agua', 'de Fuego', 'del Trueno', 'de la Serpiente', 'del Forajido']],
  valle: [['Ladera', 'Robledal', 'Collado', 'Molino', 'Pradera', 'Cumbre'], ['del Zorro', 'del Oso', 'de la Niebla', 'del Ciervo', 'del Relámpago', 'sin Frenos', 'del Búho', 'de las Setas']],
  costa: [['Cala', 'Faro', 'Bahía', 'Arrecife', 'Muelle', 'Marea'], ['del Pulpo', 'del Pirata', 'de Coral', 'del Delfín', 'de las Olas', 'del Tesoro', 'de Sal', 'del Cangrejo']],
  noche: [['Avenida', 'Azotea', 'Autopista', 'Distrito', 'Terraza', 'Túnel'], ['de Neón', 'del Gato', 'de la Luna', 'del Vértigo', 'sin Semáforos', 'de Medianoche', 'de los Focos', 'del Eclipse']],
};
export { PIEZA };
export const nombreAzar = (tema, r = Math.random) => { const [a, b] = NOMBRES[tema] || NOMBRES.valle; return a[Math.floor(r() * a.length)] + ' ' + b[Math.floor(r() * b.length)]; };

// cada frase devuelve piezas; `v` es la velocidad aproximada con la que se llega (m/s)
function frases(r, e) {
  const n = (a, b) => a + r() * (b - a), i = (a, b, p = 1) => Math.round(n(a, b) / p) * p, sg = r() < .5 ? -1 : 1, S = (l, o) => ['S', i(l[0], l[1], 2), o];
  // al subir o bajar, que la rasante no lance el coche por los aires sin querer
  const suave = (L, v, k = .75) => k * 30 * L * L / (5.77 * v * v), alto = e.y;
  return {
    recta: () => [S([40, 90])],
    turbo: () => [['S', 36, { turbo: 1 }], S([30, 60])],
    rapida: () => [['C', i(92, 130, 2), sg * i(35, 100, 5), { peralte: i(8, 20) }], S([16, 40])],
    chicane: () => { const R = i(78, 100, 2), a = i(35, 60, 5); return [['C', R, sg * a, { peralte: i(5, 10) }], ['C', R, -sg * a, { peralte: i(5, 10) }], S([20, 40])]; },
    media: () => [S([40, 66]), ['C', i(62, 86, 2), sg * i(60, 130, 5), { peralte: i(5, 14) }], S([20, 40])],
    horquilla: () => [S([60, 86]), ['C', i(50, 60, 2), sg * i(120, 180, 5), { peralte: i(5, 12) }], S([24, 44])],
    bol: () => { const a = i(160, 270, 10), sube = alto > 24 ? -1 : alto < 19 ? 1 : sg, R = i(68, 88, 2); return [S([30, 50]), ['C', R, sg * a, { peralte: i(28, 38), dy: sube * i(9, 13) }], S([24, 44])]; },
    cuesta: () => { const L = i(90, 140, 5), m = Math.min(12, suave(L, 104)), d = (alto > 30 ? -1 : alto < 16 ? 1 : sg) * n(.6, 1) * m; return [['S', L, { dy: Math.round(d * 10) / 10 }]]; },
    cresta: () => { const L = i(56, 70, 2), h = n(3.2, 4.6); return [['S', L, { dy: Math.round(h * 10) / 10 }], ['S', L + 14, { dy: -Math.round(h * 10) / 10 }], S([70, 96])]; },
    salto: () => [['S', 36, { turbo: 1 }], S([26, 40]), ['R', 40, i(9, 13) / 10], ['G', i(22, 30, 2), -i(12, 18) / 10], ['L', i(100, 114, 2), -i(38, 52) / 10], S([50, 70])],
    gran: () => [['S', 36, { turbo: 1 }], S([26, 36]), ['R', 44, i(14, 18) / 10], ['G', i(40, 52, 2), -i(50, 80) / 10], ['L', 130, -i(50, 64) / 10], S([70, 90])],
    looping: () => [['S', 34, { turbo: 1 }], S([14, 26]), ['O', i(24, 28), sg * 27], S([90, 110])],
    tirabuzon: () => [['S', 34, { turbo: 1 }], S([16, 26]), ['T', i(134, 150, 2), sg, i(8, 10)], S([40, 60])],
    espiral: () => { const v = r() < .3 ? 1.5 : 1, sube = alto > 27 ? -1 : 1; return [S([30, 44]), ['C', i(58, 70, 2), sg * v * 360, { peralte: i(12, 20), dy: sube * v * 14 }], S([26, 44])]; },
    baches: () => { const k = i(3, 5); return [['S', k * 20, { baches: k, alto: i(5, 8) / 10 }], S([56, 80])]; },
    tierra: () => TIPOS.tierra.z({ forma: ['curva', 'curva', 'eses', 'recta', 'horquilla'][i(0, 4)], lado: sg, grados: i(45, 135, 15) }),
    hielo: () => TIPOS.hielo.z({ forma: ['curva', 'curva', 'eses', 'recta'][i(0, 3)], lado: sg, grados: i(30, 105, 15) }),
    // las de frenar: curvas cerradas y sin peralte al final de una recta
    angulo: () => [S([56, 110]), ['C', i(17, 23), sg * i(80, 105, 5), {}], S([24, 60])],
    frenada: () => [S([80, 140]), ['C', i(17, 23), sg * i(140, 180, 5), {}], S([30, 60])],
    quiebro: () => { const R = i(21, 27), a = i(46, 62, 2); return [S([60, 100]), ['C', R, sg * a, {}], S([4, 14]), ['C', R, -sg * a, {}], S([30, 56])]; },
    eses: () => { const R = i(68, 86, 2), a = i(28, 42, 2); return [['C', R, sg * a, { peralte: 6 }], ['C', R, -sg * 2 * a, { peralte: 8 }], ['C', R, sg * a, { peralte: 6 }], S([20, 40])]; },
  };
}
const PESO = { recta: 4, turbo: 8, rapida: 12, chicane: 8, media: 13, horquilla: 9, bol: 8, cuesta: 9, cresta: 7, salto: 12, gran: 9, looping: 9, tirabuzon: 9, espiral: 4, baches: 5, eses: 8, tierra: 7, hielo: 4 }, PESOF = { angulo: 14, frenada: 11, quiebro: 10 };
const UNICO = { looping: 1, tirabuzon: 1, espiral: 1, gran: 1, baches: 1, cresta: 1, bol: 2, salto: 2, horquilla: 2, recta: 1, turbo: 2, cuesta: 2, media: 3, rapida: 3, chicane: 2, eses: 2, angulo: 3, frenada: 2, quiebro: 2, tierra: 2, hielo: 1 }; // cuántas veces puede salir como mucho sin haberla pedido
const LARGO = { ...PEDIBLES, recta: 65, rapida: 170, media: 215 };
// cómo se siente cada pieza: emoción (0 a 1), velocidad con la que se sale (1 rápido, -1 lento) y familia
const SENTIR = { recta: [.15, 1, 'n'], turbo: [.35, 1, 'n'], rapida: [.45, 1, 'c'], media: [.42, 0, 'c'], horquilla: [.5, -1, 'c'], bol: [.65, 0, 'c'], espiral: [.7, 0, 'c'], chicane: [.5, 0, 'z'], eses: [.5, 0, 'z'], angulo: [.45, -1, 'f'], frenada: [.6, -1, 'f'], quiebro: [.55, -1, 'f'], tierra: [.45, 0, 't'], hielo: [.55, 0, 't'], cuesta: [.3, 1, 'r'], cresta: [.55, 1, 'a'], baches: [.4, 0, 'r'], salto: [.75, 1, 'a'], gran: [.95, 1, 'a'], looping: [.9, 1, 'g'], tirabuzon: [1, 1, 'g'] };
const CUMBRE = /looping|tirabuzon|gran|salto/, LENTAS = /horquilla|media|bol|espiral|chicane|eses|angulo|frenada|quiebro|tierra|hielo/;
// una buena vuelta engancha pronto, respira a media vuelta, y guarda lo más fuerte para el último tercio
const curvaEmocion = x => .42 + .26 * Math.exp(-(((x - .16) / .1) ** 2)) + .5 * Math.exp(-(((x - .78) / .14) ** 2));
/** Lo mal que casa un orden de piezas: cuanto menos, mejor se corre. */
export function coste(L) {
  let c = 0; const n = L.length;
  for (let i = 0; i < n; i++) {
    const k = L[i], [e, , f] = SENTIR[k], x = (i + .5) / n, a = L[i - 1]; c += 3 * (e - curvaEmocion(x)) ** 2;
    if (a) {
      const [, va, fa] = SENTIR[a]; if (a === k) c += 6; else if (f === fa && f !== 'n') c += f === 'c' ? 1 : f === 'f' ? .3 : 2.6; else if (f === 'n' && fa === 'n') c += 2.5;
      if (CUMBRE.test(k) && CUMBRE.test(a)) c += 4;                 // dos sustos seguidos se estorban
      if (/looping|tirabuzon|gran/.test(k) && va > 0) c -= .7;      // se llega lanzado
      if (va < 0 && !/turbo|salto|gran|looping|tirabuzon/.test(k)) c += .6; // después de lo lento, a correr
      if (CUMBRE.test(a) && LENTAS.test(k)) c -= .6;                // y después del susto, a frenar bien
      if (/cresta|baches/.test(a) && CUMBRE.test(k)) c += 2;        // mal sitio para llegar botando
      if (/salto|gran/.test(a) && /chicane|eses/.test(k)) c += .8;  // tras caer hace falta un respiro
      if (a === 'turbo' && CUMBRE.test(k)) c += 1.6;                // esas ya traen su turbo
    }
    for (let j = i - 2; j >= 0 && j > i - 5; j--) if (L[j] === k) c += CUMBRE.test(k) ? 2.4 / (i - j) : 1 / (i - j);
  }
  if (!LENTAS.test(L.slice(0, 3).join())) c += 1; return c;
}
/** Junta lo pedido con piezas de enlace hasta llenar la vuelta. `pide`: { looping: 2, bol: -1, … } (-1: que no salga). `resto`: 'sorpresa' o 'curvas'. */
function saco(r, largo, pide, resto, ritmo) {
  const L = [], usos = {}, mete = k => { L.push(k); usos[k] = (usos[k] || 0) + 1; m += LARGO[k]; }; let m = 420; for (const k in pide) for (let i = 0; i < pide[k]; i++) mete(k); { const F = Object.entries(PESOF).filter(([k]) => !pide[k]), hay = L.filter(k => DEFRENAR.test(k)).length, n = !F.length ? 0 : ritmo === 'tecnico' ? 4 + Math.floor(r() * 3) : ritmo === 'mixto' ? 1 + Math.floor(r() * 2) : 0; for (let i = hay; i < n; i++) { let x = r() * F.reduce((s, o) => s + o[1], 0), k = F[0][0]; for (const o of F) { x -= o[1]; if (x <= 0) { k = o[0]; break; } } mete(k); } }
  const pedidas = L.length, cumbres = () => L.filter(k => CUMBRE.test(k)).length, giros = () => L.filter(k => LENTAS.test(k) || k === 'rapida').length; largo = Math.max(largo, m + pedidas * 70);
  for (let t = 0; t < 60 && (m < largo - 60 || L.length < 2 * Math.max(0, ...Object.values(pide)) + (pedidas ? 1 : 0) || giros() < 3 || giros() < L.length * .34); t++) {
    const falta = giros() < L.length * .34 || giros() < 3, op = Object.entries(PESO).filter(([k]) => !pide[k] && (usos[k] || 0) < UNICO[k] + (pedidas > 5 ? 2 : 0) && (resto !== 'curvas' || /recta|turbo|rapida|media|cuesta/.test(k)) && !(falta && !(LENTAS.test(k) || k === 'rapida')) && !(CUMBRE.test(k) && cumbres() >= (ritmo === 'tecnico' ? 1 : 3)) && !(k === 'espiral' && usos.bol) && !(ritmo === 'fondo' && OTRO_SUELO.test(k))); if (!op.length) break;
    let x = r() * op.reduce((s, o) => s + o[1], 0), k = op[0][0]; for (const o of op) { x -= o[1]; if (x <= 0) { k = o[0]; break; } } mete(k);
  }
  const vistosas = () => L.filter(k => CUMBRE.test(k)).length; for (let t = 0; !pedidas && resto !== 'curvas' && vistosas() < (ritmo === 'tecnico' ? r() < .5 ? 1 : 0 : 1 + (largo > 1750)) && t < 20; t++) { const k = ['salto', 'looping', 'gran', 'tirabuzon'][Math.floor(r() * 4)]; if (!usos[k] && !(pide[k] < 0)) { const j = L.findIndex(x => /media|rapida|cuesta|recta/.test(x)); if (j >= 0) L.splice(j, 1); mete(k); } } return L;
}
/** Busca el orden que mejor se corre: parte de uno al azar y cambia parejas mientras mejore. */
function ordena(r, L) {
  let mejor = null, cm = 1e9; for (let v = 0; v < 3; v++) { const o = [...L]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } let c = coste(o); for (let t = 0; t < 260; t++) { const i = Math.floor(r() * o.length), j = Math.floor(r() * o.length); if (o[i] === o[j]) continue; [o[i], o[j]] = [o[j], o[i]]; const d = coste(o); if (d <= c) c = d; else [o[i], o[j]] = [o[j], o[i]]; } if (c < cm) { cm = c; mejor = o; } } return [mejor, cm];
}

/** Un intento: piezas encadenadas o null si se queda sin sitio. */
export function traza(r, largo = 1500, { pide = {}, resto = 'sorpresa', ritmo = 'fondo' } = {}) {
  const y0 = 13 + r() * 13, lay = [], pts = [], plan = [], pila = []; let p = [0, y0, 0], yaw = 0;
  const pon = (nom, pz) => { const q = recorre(pz, 0, p, yaw); if (q.pts.some(x => x.p[1] < (x.roll ? 11 : 7) || x.p[1] > 46 && !x.loop || Math.abs(x.p[0]) > 620 || Math.abs(x.p[2]) > 620) || choca(pts, q.pts)) return false; pila.push([pts.length, lay.length, p, yaw]); for (const x of q.pts) pts.push(x); p = q.p; yaw = q.yaw; plan.push([nom, lay.length, pz.length]); lay.push(...pz); return true; };
  const quita = () => { const [a, b, c, d] = pila.pop(); pts.length = a; lay.length = b; p = c; yaw = d; plan.pop(); };
  const [L, c0] = ordena(r, saco(r, largo, pide, resto, ritmo)); const frena = L.some(k => DEFRENAR.test(k) || OTRO_SUELO.test(k)); pon('salida', [['S', 60, { salida: 1, ...(frena ? { frena: 1 } : {}), ...(ritmo === 'tecnico' ? { ancho: 8 } : frena ? { ancho: 9 } : {}) }]]); if (CUMBRE.test(L[0]) || L[0] === 'turbo' || pide.turbo < 0) pon('recta', [['S', 60]]); else pon('turbo', [['S', 36, { turbo: 1 }], ['S', 40]]);
  let i = 0, gasto = 0; const base = pila.length;
  while (i <= L.length) {
    let ok = false; for (let k = 0; k < 9 && !ok; k++) ok = i < L.length ? pon(L[i], frases(r, { y: p[1] })[L[i]]()) : k ? false : pon('meta', [['S', 60], ['S', 210, { meta: 1 }]]);
    if (ok) { i++; continue; } if (++gasto > 26) return null;
    // no cabe: o se cambia por otra de las que quedan, o se deshace un trozo y se prueba de otra manera
    if (i < L.length - 1 && r() < .4) { let q = -1, m = 1e9; for (let j = i + 1; j < L.length; j++) { if (L[j] === L[i]) continue; const o = [...L]; [o[i], o[j]] = [o[j], o[i]]; const c = coste(o) + r() * 2; if (c < m) { m = c; q = j; } } if (q > 0 && m < c0 + 6) { [L[i], L[q]] = [L[q], L[i]]; continue; } }
    for (let n = 1 + Math.floor(r() * 3); n > 0 && pila.length > base; n--) { quita(); i--; }
  }
  return { layout: lay, y0: Math.round(y0 * 10) / 10, plan, orden: L };
}

/** Trazada de carrera: la línea con menos curvatura que cabe en la pista (de lejos a cerca, para que sea larga). */
export function trazada(tr, margen = 2.4) {
  const H = tr.half || HALF, V = !!tr.calle, limDe = w => w - (w < HALF ? Math.min(margen, V ? Math.min(1.9, w * .58) : 1.9) : margen), fijo = limDe(H), N = tr.N, L = tr.length, lim = s => { if (!V) return fijo; const x = Math.max(0, Math.min(N - 1.001, s / L * N)), i = Math.floor(x), t = x - i; return limDe(tr.pts[i].w * (1 - t) + tr.pts[Math.min(N - 1, i + 1)].w * t); }; let q = null, d = null, h = 0;
  const lee = s => { if (!d) return 0; const K = d.length, x = Math.max(0, Math.min(K - 1.001, s / L * N / h)), i = Math.floor(x), t = x - i, g = j => d[j < 0 ? 0 : j >= K ? K - 1 : j], a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); const lm = lim(s); return Math.max(-lm, Math.min(lm, .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t * t * t))); };
  for (const [paso, vueltas] of H < HALF ? [[16, 150], [8, 150], [4, 120], [2, 60]] : [[32, 150], [16, 120], [8, 60]]) { // en calles, curvas más cerradas y trazada más fina
    const K = Math.ceil(N / paso), n = new Float64Array(K), P = []; for (let k = 0; k < K; k++) { const a = tr.pts[Math.min(N - 1, k * paso)]; P.push(a); n[k] = lee(a.s); } d = n; h = paso; q = P;
    const ve = tr.abierta ? k => k < 0 ? 0 : k >= K ? K - 1 : k : k => (k + K) % K, X = P.map((a, k) => [a.p[0] + a.r[0] * n[k], a.p[1] + a.r[1] * n[k], a.p[2] + a.r[2] * n[k]]);
    for (let it = 0; it < vueltas; it++) for (let k = 0; k < K; k++) {
      const a = P[k]; let v = 0;
      if (!(a.loop || a.gap || a.malla || a.vuela)) { const e = X[ve(k - 2)], f = X[ve(k - 1)], g = X[ve(k + 1)], i = X[ve(k + 2)]; for (let j = 0; j < 3; j++) v += ((4 * (f[j] + g[j]) - e[j] - i[j]) / 6 - a.p[j]) * a.r[j]; v = n[k] + (v - n[k]) * 1.25; const lm = V ? limDe(a.w) : fijo, m = a.boost ? Math.min(lm, 4.4) : lm; v = v < -m ? -m : v > m ? m : v; } // las flechas se pisan
      n[k] = v; for (let j = 0; j < 3; j++) X[k][j] = a.p[j] + a.r[j] * v;
    }
  }
  return lee;
}

/** Vuelta del piloto automático: tiempo, golpes, caídas y, si se pide, lo que hace falta para dibujar su fantasma. */
export function vuelta(tr, plan, { gas = 1, graba = 0, max = 75 } = {}) {
  const c = F.newCar(tr), g = [], cp = []; let r = 0, golpes = 0, peor = 0, ult = -9, cae = null;
  while (!c.done && c.t < max) {
    const a = F.autopilot(tr, c, plan); a.gas *= gas; const s0 = c.s, n0 = c.fell; F.step(tr, c, a); if (c.fell !== n0 && cae == null) cae = s0; if (c.hit > 2 && c.t - ult > .3) { golpes++; ult = c.t; peor = Math.max(peor, c.hit); }
    if (cp.length < tr.cps.length && c.sTot >= tr.cps[cp.length]) cp.push(Math.round(c.t * 1000) / 1000);
    if (graba) { r += F.DT; if (r >= 1 / 30) { r -= 1 / 30; g.push([Math.round(c.p[0] * 100) / 100, Math.round(c.p[1] * 100) / 100, Math.round(c.p[2] * 100) / 100, ...c.q.map(x => Math.round(x * 1000) / 1000)]); } }
    if (c.fell > 2) break;
  }
  return { t: c.done ? Math.round(c.t * 1000) / 1000 : 99, golpes, peor, caidas: c.fell, cae, cp, ghost: g };
}

/** ¿Se puede correr sin soltar el gas ni acercarse a menos de unos 4 m de los muros? Así queda sitio para manos humanas. */
export const aFondo = tr => { const v = vuelta(tr, F.planea(tr, trazada(tr, 4.6), 9)); return !v.golpes && !v.caidas && v.t < 99; };
/** El tiempo de la casa: la mejor vuelta limpia entre unas cuantas trazadas y ritmos. Con ritmo 9 no levanta nunca el pie. */
export function casa(tr) {
  const l = trazada(tr, 3); let m = null, mejor = null;
  if (tr.half < HALF && tr.pts[0].w !== tr.half) for (const [f, k] of [[1, 1], [1, .95], [1, .9], [1, .86], [.95, .84], [.9, .8], [.85, .76], [.8, .72], [.6, .64], [.3, .56], [0, .5]]) { if (m && k < .74) break; const v = vuelta(tr, F.planea(tr, s => l(s) * f, k), { max: m ? m.t : 140 }); if (v.caidas || v.golpes || m && v.t >= m.t) continue; m = v; mejor = [f, k]; } // calle de verdad: estrecha y larga
  else if (tr.frena) for (const [f, k] of [[1, 1], [1, .95], [1, .9], [1, .86], [.9, .96], [.85, .86], [.6, .76], [0, .62], [0, .5]]) { if (m && k < .8) break; const v = vuelta(tr, F.planea(tr, s => l(s) * f, k), { max: m ? m.t : 75 }); if (v.caidas || v.golpes || m && v.t >= m.t) continue; m = v; mejor = [f, k]; } // aquí hay que frenar: se queda con el ritmo limpio más rápido
  else for (const [f, k] of [[1, 9], [.8, 9], [1, 1.1], [.6, 1.1], [1, .92], [.5, .85], [0, .75], [0, .6]]) {
    if (m && k < 9) break; const plan = F.planea(tr, s => l(s) * f, k), v = vuelta(tr, plan, { max: m ? m.t : 75 }); if (v.caidas || v.golpes || m && v.t >= m.t) continue; m = v; mejor = [f, k];
  }
  const [f, k] = mejor || [0, .5], v = vuelta(tr, F.planea(tr, s => l(s) * f, k), { graba: 1, max: 140 });
  return { t: v.t, cp: v.cp, ghost: v.ghost, golpes: v.golpes, caidas: v.caidas, cae: v.cae, f, k };
}
/** Medallas a partir del tiempo de la casa; ganar a la casa es el diamante. */
export const medallas = t => [['💎', t], ['🥇', Math.ceil(t * 10.35) / 10], ['🥈', Math.ceil(t * 10.95) / 10], ['🥉', Math.ceil(t * 12.2) / 10]];

/** Mapa nuevo por pasos: prueba trazados hasta dar con uno que el piloto acaba limpio, también yendo despacio. Cede el turno entre pruebas. */
export function* pasos(semilla, { tema, largo, pide = {}, resto, ritmo = 'fondo' } = {}) {
  if (ritmo === 'fondo' && Object.entries(pide).some(([k, x]) => x > 0 && (DEFRENAR.test(k) || OTRO_SUELO.test(k)))) ritmo = 'mixto'; // si se pide una de frenar, no puede ser a fondo
  const r = dado(semilla), n = Object.values(pide).reduce((s, x) => s + Math.max(0, x), 0), pedido = Object.entries(pide).reduce((s, [k, x]) => s + Math.max(0, x) * LARGO[k], 0), tope = Math.max(35, 12 + pedido / 40); tema ||= TEMAS[Math.floor(r() * TEMAS.length)]; const nombre = nombreAzar(tema, r);
  for (let k = 0; k < 500; k++) {
    const m = traza(r, largo || (resto === 'curvas' ? 2150 : 1950) + r() * (n ? 300 : 800), { pide, resto, ritmo }); yield k; if (!m) continue;
    const tr = buildTrack(m.layout, m.y0), lento = vuelta(tr, F.planea(tr, () => 0, .42), { gas: .8, max: tope * 1.9 }); yield k;
    if (lento.caidas || lento.golpes > 1 || lento.t > tope * 1.86 || (tr.frena ? false : !aFondo(tr))) continue; yield k;
    const c = casa(tr); if (c.caidas || c.golpes || c.t < (n || resto === 'curvas' ? 18 : 21) || c.t > tope) continue;
    if (tr.frena) { yield k; const g = vuelta(tr, F.planea(tr, trazada(tr, 3), 9), { max: c.t + .6 }); if (g.t < c.t + .3 && g.t < 99) continue; } // si a fondo y contra los muros se tarda lo mismo, no sirve
    return { semilla, nombre, tema, ritmo, layout: m.layout, y0: m.y0, plan: m.plan, casa: c, intentos: k + 1 };
  }
  return null;
}
export function genera(semilla, o) { const g = pasos(semilla, o); for (let x; ;) { x = g.next(); if (x.done) return x.value; } }
