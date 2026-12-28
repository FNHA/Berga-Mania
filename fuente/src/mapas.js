// Generador de mapas: encadena piezas al azar de salida a meta, sin que la pista se cruce consigo misma, y comprueba
// con el piloto automático que se puede acabar. La misma semilla da siempre el mismo mapa en el mismo navegador.
import { buildTrack, recorre, sampleAt, HALF } from './track.js';
import * as F from './phys.js';

export const dado = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const TEMAS = ['desierto', 'valle', 'costa', 'noche'];
const NOMBRES = {
  desierto: [['Barranco', 'Cañada', 'Paso', 'Mesa', 'Duna', 'Garganta'], ['del Coyote', 'del Alacrán', 'del Buitre', 'sin Agua', 'de Fuego', 'del Trueno', 'de la Serpiente', 'del Forajido']],
  valle: [['Ladera', 'Robledal', 'Collado', 'Molino', 'Pradera', 'Cumbre'], ['del Zorro', 'del Oso', 'de la Niebla', 'del Ciervo', 'del Relámpago', 'sin Frenos', 'del Búho', 'de las Setas']],
  costa: [['Cala', 'Faro', 'Bahía', 'Arrecife', 'Muelle', 'Marea'], ['del Pulpo', 'del Pirata', 'de Coral', 'del Delfín', 'de las Olas', 'del Tesoro', 'de Sal', 'del Cangrejo']],
  noche: [['Avenida', 'Azotea', 'Autopista', 'Distrito', 'Terraza', 'Túnel'], ['de Neón', 'del Gato', 'de la Luna', 'del Vértigo', 'sin Semáforos', 'de Medianoche', 'de los Focos', 'del Eclipse']],
};
export const PIEZA = { salida: 'Salida', recta: 'Recta', turbo: 'Turbo', rapida: 'Curva rápida', chicane: 'Chicane', media: 'Curva', horquilla: 'Horquilla', bol: 'Peralte', cuesta: 'Cuesta', cresta: 'Cresta', salto: 'Salto', gran: 'Gran salto', looping: 'Looping', baches: 'Baches', eses: 'Eses', meta: 'Meta' };

// cada frase devuelve piezas; `v` es la velocidad aproximada con la que se llega (m/s)
function frases(r, e) {
  const n = (a, b) => a + r() * (b - a), i = (a, b, p = 1) => Math.round(n(a, b) / p) * p, sg = r() < .5 ? -1 : 1, S = (l, o) => ['S', i(l[0], l[1], 2), o];
  // al subir o bajar, que la rasante no lance el coche por los aires sin querer
  const suave = (L, v, k = .75) => k * 30 * L * L / (5.77 * v * v), alto = e.y;
  return {
    recta: () => [S([40, 90])],
    turbo: () => [['S', 36, { turbo: 1 }], S([30, 60])],
    rapida: () => [['C', i(92, 130, 2), sg * i(35, 100, 5), { peralte: i(8, 20) }], S([16, 40])],
    chicane: () => { const R = i(74, 96, 2), a = i(35, 60, 5); return [['C', R, sg * a, { peralte: i(5, 10) }], ['C', R, -sg * a, { peralte: i(5, 10) }], S([20, 40])]; },
    media: () => [S([36, 60]), ['C', i(60, 80, 2), sg * i(60, 130, 5), { peralte: i(5, 14) }], S([20, 40])],
    horquilla: () => [S([56, 80]), ['C', i(44, 54, 2), sg * i(120, 180, 5), { peralte: i(5, 12) }], S([24, 44])],
    bol: () => { const a = i(160, 270, 10), sube = alto > 24 ? -1 : alto < 19 ? 1 : sg, R = i(68, 88, 2); return [S([30, 50]), ['C', R, sg * a, { peralte: i(28, 38), dy: sube * i(9, 13) }], S([24, 44])]; },
    cuesta: () => { const L = i(90, 140, 5), m = Math.min(12, suave(L, 88)), d = (alto > 30 ? -1 : alto < 16 ? 1 : sg) * n(.6, 1) * m; return [['S', L, { dy: Math.round(d * 10) / 10 }]]; },
    cresta: () => { const L = i(56, 70, 2), h = n(3.2, 4.6); return [['S', L, { dy: Math.round(h * 10) / 10 }], ['S', L + 14, { dy: -Math.round(h * 10) / 10 }], S([30, 50])]; },
    salto: () => [['S', 36, { turbo: 1 }], S([26, 40]), ['R', 40, i(9, 13) / 10], ['G', i(22, 30, 2), -i(12, 18) / 10], ['L', i(100, 114, 2), -i(38, 52) / 10], S([50, 70])],
    gran: () => [['S', 36, { turbo: 1 }], S([26, 36]), ['R', 44, i(14, 18) / 10], ['G', i(40, 52, 2), -i(50, 80) / 10], ['L', 130, -i(50, 64) / 10], S([70, 90])],
    looping: () => [['S', 34, { turbo: 1 }], S([14, 26]), ['O', i(24, 28), sg * 27], S([90, 110])],
    baches: () => { const k = i(3, 5); return [['S', k * 20, { baches: k, alto: i(6, 9) / 10 }], S([24, 40])]; },
    eses: () => { const R = i(62, 78, 2), a = i(28, 42, 2); return [['C', R, sg * a, { peralte: 6 }], ['C', R, -sg * 2 * a, { peralte: 8 }], ['C', R, sg * a, { peralte: 6 }], S([20, 40])]; },
  };
}
const PESO = { recta: 4, turbo: 8, rapida: 12, chicane: 8, media: 13, horquilla: 9, bol: 8, cuesta: 9, cresta: 7, salto: 14, gran: 10, looping: 9, baches: 5, eses: 8 };
const UNICO = { looping: 1, gran: 1, baches: 1, cresta: 1, bol: 2, salto: 2, horquilla: 2, recta: 1, turbo: 2 }; // cuántas veces puede salir como mucho

/** ¿Choca el tramo nuevo con lo ya puesto? Dos trozos pueden cruzarse solo con 9,5 m de altura entre ellos. */
function choca(pts, nuevos) {
  for (let j = 0; j < nuevos.length; j += 3) { const b = nuevos[j]; for (let i = 0; i < pts.length - 45 + j; i += 3) { if (i >= pts.length) break; const a = pts[i], dx = a.p[0] - b.p[0], dz = a.p[2] - b.p[2]; if (dx * dx + dz * dz < 676 && Math.abs(a.p[1] - b.p[1]) < 9.5) return true; } }
  for (let i = 0; i < nuevos.length; i += 3) for (let j = i + 60; j < nuevos.length; j += 3) { const a = nuevos[i], b = nuevos[j], d = Math.hypot(a.p[0] - b.p[0], a.p[2] - b.p[2]); if (d < 24.5 && Math.abs(a.p[1] - b.p[1]) < 9.5 && !(a.loop && b.loop && d > 20)) return true; }
  return false;
}

/** Un intento: piezas encadenadas o null si se queda sin sitio. */
export function traza(r, largo = 1500) {
  const y0 = 13 + r() * 13, lay = [], pts = [], plan = []; let p = [0, y0, 0], yaw = 0, L = 0, ult = '', usos = {}, esp = 0;
  const pon = (nom, pz) => { const q = recorre(pz, 0, p, yaw); if (choca(pts, q.pts)) return false; if (q.pts.some(x => x.p[1] < 7 || x.p[1] > 46 && !x.loop || Math.abs(x.p[0]) > 620 || Math.abs(x.p[2]) > 620)) return false; for (const x of q.pts) pts.push(x); p = q.p; yaw = q.yaw; L = pts.length * 1.5; plan.push([nom, lay.length, pz.length]); lay.push(...pz); return true; };
  pon('salida', [['S', 60, { salida: 1 }]]); pon(r() < .55 ? 'turbo' : 'recta', r() < .55 ? [['S', 36, { turbo: 1 }], ['S', 40]] : [['S', 60]]);
  while (L < largo) {
    const f = frases(r, { y: p[1] }), faltan = L > largo * .45 && !esp; let ok = false;
    for (let k = 0; k < 14 && !ok; k++) {
      const op = Object.entries(PESO).filter(([n]) => n !== ult && !((usos[n] || 0) >= (UNICO[n] ?? 9)) && !(n === 'salto' && ult === 'gran') && !(n === 'gran' && ult === 'salto') && !(/turbo|salto|gran|looping/.test(n) && /turbo|salto|gran|looping/.test(ult)) && !(faltan && !/salto|gran|looping|bol/.test(n)));
      let x = r() * op.reduce((s, o) => s + o[1], 0), n = op[0][0]; for (const o of op) { x -= o[1]; if (x <= 0) { n = o[0]; break; } }
      if (pon(n, frases(r, { y: p[1] })[n]())) { ok = true; ult = n; usos[n] = (usos[n] || 0) + 1; if (/salto|gran|looping|bol/.test(n)) esp++; }
    }
    if (!ok) return null;
  }
  // recta de meta y escapatoria
  if (!pon('meta', [['S', 60], ['S', 210, { meta: 1 }]])) return null;
  return { layout: lay, y0: Math.round(y0 * 10) / 10, plan };
}

/** Trazada de carrera: la línea con menos curvatura que cabe en la pista (de lejos a cerca, para que sea larga). */
export function trazada(tr, margen = 2.4) {
  const lim = HALF - margen, N = tr.N, L = tr.length; let q = null, d = null, h = 0;
  const lee = s => { if (!d) return 0; const K = d.length, x = Math.max(0, Math.min(K - 1.001, s / L * N / h)), i = Math.floor(x), t = x - i, g = j => d[j < 0 ? 0 : j >= K ? K - 1 : j], a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); return Math.max(-lim, Math.min(lim, .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t * t * t))); };
  for (const [paso, vueltas] of [[32, 150], [16, 120], [8, 60]]) {
    const K = Math.ceil(N / paso), n = new Float64Array(K), P = []; for (let k = 0; k < K; k++) { const a = tr.pts[Math.min(N - 1, k * paso)]; P.push(a); n[k] = lee(a.s); } d = n; h = paso; q = P;
    const ve = tr.abierta ? k => k < 0 ? 0 : k >= K ? K - 1 : k : k => (k + K) % K, X = P.map((a, k) => [a.p[0] + a.r[0] * n[k], a.p[1] + a.r[1] * n[k], a.p[2] + a.r[2] * n[k]]);
    for (let it = 0; it < vueltas; it++) for (let k = 0; k < K; k++) {
      const a = P[k]; let v = 0;
      if (!(a.loop || a.gap || a.malla)) { const e = X[ve(k - 2)], f = X[ve(k - 1)], g = X[ve(k + 1)], i = X[ve(k + 2)]; for (let j = 0; j < 3; j++) v += ((4 * (f[j] + g[j]) - e[j] - i[j]) / 6 - a.p[j]) * a.r[j]; v = n[k] + (v - n[k]) * 1.25; v = v < -lim ? -lim : v > lim ? lim : v; }
      n[k] = v; for (let j = 0; j < 3; j++) X[k][j] = a.p[j] + a.r[j] * v;
    }
  }
  return lee;
}

/** Vuelta del piloto automático: tiempo, golpes, caídas y, si se pide, lo que hace falta para dibujar su fantasma. */
export function vuelta(tr, plan, { gas = 1, graba = 0, max = 75 } = {}) {
  const c = F.newCar(tr), g = [], cp = []; let r = 0, golpes = 0, peor = 0, ult = -9;
  while (!c.done && c.t < max) {
    const a = F.autopilot(tr, c, plan); a.gas *= gas; F.step(tr, c, a); if (c.hit > 2 && c.t - ult > .3) { golpes++; ult = c.t; peor = Math.max(peor, c.hit); }
    if (cp.length < tr.cps.length && c.sTot >= tr.cps[cp.length]) cp.push(Math.round(c.t * 100) / 100);
    if (graba) { r += F.DT; if (r >= 1 / 30) { r -= 1 / 30; g.push([Math.round(c.p[0] * 100) / 100, Math.round(c.p[1] * 100) / 100, Math.round(c.p[2] * 100) / 100, ...c.q.map(x => Math.round(x * 1000) / 1000)]); } }
    if (c.fell > 2) break;
  }
  return { t: c.done ? Math.round(c.t * 100) / 100 : 99, golpes, peor, caidas: c.fell, cp, ghost: g };
}

/** El tiempo de la casa: la mejor vuelta limpia entre unas cuantas trazadas y ritmos. */
export function casa(tr) {
  const l = trazada(tr, 3); let m = null, mejor = null;
  for (const [f, k] of [[.5, 1], [0, 1], [1, 1], [.5, 1.07], [1, 1.09], [0, .94], [.3, .88]]) {
    if (m && k < 1) break; const plan = F.planea(tr, s => l(s) * f, k), v = vuelta(tr, plan, { max: m ? m.t : 75 }); if (v.caidas || v.golpes || m && v.t >= m.t) continue; m = v; mejor = [f, k];
  }
  const [f, k] = mejor || [0, .8], v = vuelta(tr, F.planea(tr, s => l(s) * f, k), { graba: 1 });
  return { t: v.t, cp: v.cp, ghost: v.ghost, golpes: v.golpes, caidas: v.caidas, f, k };
}
/** Medallas a partir del tiempo de la casa; ganar a la casa es el diamante. */
export const medallas = t => [['💎', t], ['🥇', Math.ceil(t * 10.6) / 10], ['🥈', Math.ceil(t * 11.7) / 10], ['🥉', Math.ceil(t * 13.5) / 10]];

/** Mapa nuevo por pasos: prueba trazados hasta dar con uno que el piloto acaba limpio, también yendo despacio. Cede el turno entre pruebas. */
export function* pasos(semilla, { tema, largo } = {}) {
  const r = dado(semilla); tema ||= TEMAS[Math.floor(r() * TEMAS.length)]; const [a, b] = NOMBRES[tema], nombre = a[Math.floor(r() * a.length)] + ' ' + b[Math.floor(r() * b.length)];
  for (let k = 0; k < 400; k++) {
    const m = traza(r, largo || 1500 + r() * 750); if (!m) continue; yield k;
    const tr = buildTrack(m.layout, m.y0), lento = vuelta(tr, F.planea(tr, () => 0, .72), { gas: .8 }); yield k;
    if (lento.caidas || lento.golpes > 1 || lento.t > 60) continue;
    const c = casa(tr); if (c.caidas || c.golpes || c.t < 21 || c.t > 35) continue;
    return { semilla, nombre, tema, layout: m.layout, y0: m.y0, plan: m.plan, casa: c, intentos: k + 1 };
  }
  return null;
}
export function genera(semilla, o) { const g = pasos(semilla, o); for (let x; ;) { x = g.next(); if (x.done) return x.value; } }
