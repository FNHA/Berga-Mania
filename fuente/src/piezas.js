// Catálogo de piezas: lo que se puede pedir en un mapa al azar y lo que se puede poner a mano en el editor.
import { recorre } from './track.js';

export const PIEZA = { salida: 'Salida', recta: 'Recta', turbo: 'Turbo', rapida: 'Curva rápida', curva: 'Curva', media: 'Curva', horquilla: 'Horquilla', angulo: 'Ángulo recto', frenada: 'Horquilla cerrada', quiebro: 'Chicane lenta', bol: 'Peralte', espiral: 'Espiral', chicane: 'Chicane', eses: 'Eses', cuesta: 'Cuesta', cresta: 'Cresta', baches: 'Baches', tierra: 'Tierra', hielo: 'Hielo', salto: 'Salto', gran: 'Gran salto', looping: 'Looping', tirabuzon: 'Tirabuzón', meta: 'Meta' };
/** Las que se pueden pedir al generador, con lo que ocupan de media (m). */
export const PEDIBLES = { looping: 350, tirabuzon: 270, espiral: 620, salto: 320, gran: 390, bol: 430, chicane: 260, eses: 260, horquilla: 260, angulo: 170, frenada: 210, quiebro: 190, cresta: 190, baches: 125, tierra: 230, hielo: 230, cuesta: 115, turbo: 80 };

const lado = { rot: 'Lado', def: 1, op: [[-1, 'Izquierda'], [1, 'Derecha']] }, rango = (a, b, p, t) => { const l = []; for (let x = a; x <= b; x += p) l.push([x, t(x)]); return l; };
const raiz = (h, v = 80) => Math.max(60, Math.round(Math.sqrt(Math.abs(h) * 5.77 * v * v / 22.5) / 5) * 5); // largo para que la rasante no lance el coche
const RAD = { 48: 6, 70: 9, 110: 14 };
// tramos con otro suelo: la misma forma en tierra o en hielo (`sup` 1 o 2)
const FORMA = { rot: 'Forma', def: 'curva', op: [['recta', 'Recta'], ['curva', 'Curva'], ['eses', 'Eses'], ['horquilla', 'Horquilla']] };
const suelo = (sup, R, p) => ({ aj: { forma: FORMA, lado, grados: { rot: 'Giro', def: 90, op: rango(30, 150, 15, x => x + '°') } }, z: s => { const o = { sup }, C = (r, a, q) => ['C', r, a, { peralte: q, sup }]; return [['S', 30], ...(s.forma === 'recta' ? [['S', 110, o]] : s.forma === 'eses' ? [C(R + 10, s.lado * 30, p), C(R + 10, -s.lado * 60, p), C(R + 10, s.lado * 30, p)] : s.forma === 'horquilla' ? [C(R - 18, s.lado * 180, p)] : [C(R, s.lado * s.grados, p)]), ['S', 40]]; } });
/** Cada tipo: sus ajustes y cómo se traduce a tramos de pista. */
export const TIPOS = {
  recta: { aj: { largo: { rot: 'Largo', def: 60, op: rango(20, 200, 20, x => x + ' m') } }, z: s => [['S', s.largo]] },
  turbo: { aj: {}, z: () => [['S', 36, { turbo: 1 }], ['S', 34]] },
  curva: { aj: { lado, grados: { rot: 'Giro', def: 90, op: rango(15, 180, 15, x => x + '°') }, radio: { rot: 'Radio', def: 70, op: [[48, 'Cerrada'], [70, 'Normal'], [110, 'Abierta']] } }, z: s => [['C', s.radio, s.lado * s.grados, { peralte: RAD[s.radio] }], ['S', 20]] },
  horquilla: { aj: { lado }, z: s => [['S', 40], ['C', 48, s.lado * 180, { peralte: 8 }], ['S', 24]] },
  angulo: { aj: { lado }, z: s => [['S', 50], ['C', 22, s.lado * 90, {}], ['S', 30]] },
  frenada: { aj: { lado }, z: s => [['S', 70], ['C', 20, s.lado * 170, {}], ['S', 34]] },
  quiebro: { aj: { lado }, z: s => [['S', 50], ['C', 24, s.lado * 56, {}], ['S', 8], ['C', 24, -s.lado * 56, {}], ['S', 34]] },
  bol: { aj: { lado, grados: { rot: 'Giro', def: 180, op: rango(90, 270, 30, x => x + '°') }, alto: { rot: 'Desnivel', def: 0, op: rango(-14, 14, 7, x => !x ? 'Llano' : (x > 0 ? 'Sube ' : 'Baja ') + Math.abs(x) + ' m') } }, z: s => [['S', 30], ['C', 78, s.lado * s.grados, { peralte: 34, dy: s.alto }], ['S', 24]] },
  espiral: { aj: { lado, vueltas: { rot: 'Vueltas', def: 1, op: [[1, '1'], [1.5, '1 y media'], [2, '2']] }, sube: { rot: 'Sentido', def: 1, op: [[1, 'Sube'], [-1, 'Baja']] } }, z: s => [['S', 30], ['C', 62, s.lado * s.vueltas * 360, { peralte: 16, dy: s.sube * s.vueltas * 14 }], ['S', 30]] },
  chicane: { aj: { lado, grados: { rot: 'Quiebro', def: 45, op: [[30, 'Suave'], [45, 'Normal'], [60, 'Fuerte']] } }, z: s => [['C', 82, s.lado * s.grados, { peralte: 7 }], ['C', 82, -s.lado * s.grados, { peralte: 7 }], ['S', 24]] },
  eses: { aj: { lado }, z: s => [['C', 70, s.lado * 34, { peralte: 6 }], ['C', 70, -s.lado * 68, { peralte: 8 }], ['C', 70, s.lado * 34, { peralte: 6 }], ['S', 24]] },
  cuesta: { aj: { alto: { rot: 'Desnivel', def: 8, op: rango(-20, 20, 4, x => (x > 0 ? 'Sube ' : 'Baja ') + Math.abs(x) + ' m').filter(o => o[0]) } }, z: s => [['S', raiz(s.alto), { dy: s.alto }]] },
  cresta: { aj: { tam: { rot: 'Tamaño', def: 2, op: [[1, 'Suave'], [2, 'Normal'], [3, 'Fuerte']] } }, z: s => { const L = [0, 70, 64, 58][s.tam], h = [0, 3.4, 4, 4.6][s.tam]; return [['S', L, { dy: h }], ['S', L + 14, { dy: -h }], ['S', 34]]; } },
  baches: { aj: { veces: { rot: 'Cuántos', def: 4, op: rango(2, 7, 1, String) } }, z: s => [['S', s.veces * 20, { baches: s.veces, alto: .8 }], ['S', 26]] },
  salto: { aj: { tam: { rot: 'Tamaño', def: 2, op: [[1, 'Corto'], [2, 'Normal'], [3, 'Largo']] } }, z: s => { const t = s.tam; return [['S', 36, { turbo: 1 }], ['S', 30], ['R', 40, [0, .9, 1.1, 1.3][t]], ['G', [0, 20, 26, 32][t], -[0, 1.2, 1.5, 1.8][t]], ['L', 110, -[0, 3.8, 4.6, 5.2][t]], ['S', 54]]; } },
  gran: { aj: { tam: { rot: 'Tamaño', def: 1, op: [[1, 'Grande'], [2, 'Enorme']] } }, z: s => [['S', 36, { turbo: 1 }], ['S', 34], ['R', 44, [0, 1.5, 1.8][s.tam]], ['G', [0, 42, 54][s.tam], -[0, 6, 8][s.tam]], ['L', 130, -[0, 5.4, 6.4][s.tam]], ['S', 76]] },
  tierra: suelo(1, 76, 9),
  hielo: suelo(2, 90, 8),
  looping: { aj: { lado: { ...lado, rot: 'Sale por la' }, radio: { rot: 'Tamaño', def: 26, op: [[24, 'Pequeño'], [26, 'Normal'], [29, 'Grande']] } }, z: s => [['S', 34, { turbo: 1 }], ['S', 20], ['O', s.radio, s.lado * 27], ['S', 96]] },
  tirabuzon: { aj: { lado: { ...lado, rot: 'Gira a la' }, vueltas: { rot: 'Vueltas', def: 1, op: [[1, '1'], [2, '2']] } }, z: s => [['S', 34, { turbo: 1 }], ['S', 20], ['T', s.vueltas > 1 ? 250 : 140, s.lado * s.vueltas, 9], ['S', 44]] },
};
/** Piezas que no se pueden pasar a fondo. */
export const DEFRENAR = /^(angulo|frenada|quiebro)$/;
/** Las de otro suelo: tampoco se pasan sin cuidado. */
export const OTRO_SUELO = /^(tierra|hielo)$/;
export const nuevaPieza = (k, otra = {}) => { const s = { k }; for (const [a, d] of Object.entries(TIPOS[k].aj)) s[a] = d.op.some(o => o[0] === otra[a]) ? otra[a] : d.def; return s; };
/** Una pieza que viene de un mapa al azar guarda sus tramos tal cual y solo se puede cambiar de lado. */
export const tramosDe = s => s.z ? s.lado === -1 ? s.z.map(([k, a, b, c]) => k === 'C' || k === 'T' ? [k, a, -b, c] : k === 'O' ? [k, a, -b] : [k, a, b, c]) : s.z : TIPOS[s.k].z(s);
export const ajustes = s => s.z ? s.z.some(l => /[COT]/.test(l[0])) ? { lado: { rot: 'Espejo', def: 1, op: [[1, 'No'], [-1, 'Sí']] } } : {} : TIPOS[s.k].aj;

/** De la lista de piezas al trazado completo, con salida y meta. La altura de la salida se elige sola para que nada quede bajo el suelo. */
export function compila(piezas) {
  const layout = [['S', 60, { salida: 1, ...(piezas.some(s => DEFRENAR.test(s.k) || OTRO_SUELO.test(s.k)) ? { frena: 1, ancho: 9 } : {}) }]], plan = [['salida', 0, 1]]; for (const s of piezas) { const z = tramosDe(s); plan.push([s.k, layout.length, z.length]); layout.push(...z.map(l => l.map(x => x && typeof x === 'object' ? { ...x } : x))); }
  plan.push(['meta', layout.length, 2]); layout.push(['S', 60], ['S', 210, { meta: 1 }]); let min = 0; for (const q of recorre(layout, 0).pts) min = Math.min(min, q.p[1] - (q.roll ? 5 : 0)); return { layout, plan, y0: Math.round(Math.max(14, 10 - min) * 10) / 10 };
}
/** De un mapa ya hecho a piezas sueltas para retocarlo. */
export const desmonta = m => m.piezas ? m.piezas.map(s => ({ ...s })) : m.plan.filter(p => p[0] !== 'salida' && p[0] !== 'meta').map(([k, a, n]) => ({ k, z: m.layout.slice(a, a + n), lado: 1 }));

export const LIMITE = { lejos: 1040, alto: 74, largo: 5200, piezas: 40 };
const hueco = (a, b) => 9.5 + (a.roll || b.roll ? 9 : 0);
/** ¿Choca el tramo nuevo con lo ya puesto? Dos trozos pueden cruzarse solo con 9,5 m de altura entre ellos. */
export function choca(pts, nuevos) {
  for (let j = 0; j < nuevos.length; j += 3) { const b = nuevos[j]; for (let i = 0; i < pts.length - 45 + j; i += 3) { if (i >= pts.length) break; const a = pts[i], dx = a.p[0] - b.p[0], dz = a.p[2] - b.p[2]; if (dx * dx + dz * dz < 676 && Math.abs(a.p[1] - b.p[1]) < hueco(a, b)) return true; } }
  for (let i = 0; i < nuevos.length; i += 3) for (let j = i + 60; j < nuevos.length; j += 3) { const a = nuevos[i], b = nuevos[j], d = Math.hypot(a.p[0] - b.p[0], a.p[2] - b.p[2]); if (d < 24.5 && Math.abs(a.p[1] - b.p[1]) < hueco(a, b) && !(a.loop && b.loop && d > 20)) return true; }
  return false;
}
/** Repasa un trazado hecho a mano. Devuelve el primer problema: { que, a, b } con los números de pieza del plan. */
export function repasa(pts, plan, bordes) {
  const de = new Int16Array(pts.length); plan.forEach(([, a, n], k) => { const i1 = a + n < bordes.length ? bordes[a + n] : pts.length; for (let i = bordes[a]; i < i1; i++) de[i] = k; });
  if (pts.length * 1.5 > LIMITE.largo) return { que: 'largo' };
  for (let i = 0; i < pts.length; i += 2) { const q = pts[i]; if (Math.abs(q.p[0]) > LIMITE.lejos || Math.abs(q.p[2]) > LIMITE.lejos) return { que: 'lejos', a: de[i] }; if (q.p[1] > LIMITE.alto && !q.loop) return { que: 'alto', a: de[i] }; }
  for (let j = 45; j < pts.length; j += 3) { const b = pts[j]; for (let i = 0; i < j - 45; i += 3) { const a = pts[i], dx = a.p[0] - b.p[0], dz = a.p[2] - b.p[2], d2 = dx * dx + dz * dz; if (d2 < 610 && Math.abs(a.p[1] - b.p[1]) < hueco(a, b) && !(a.loop && b.loop && de[i] === de[j] && d2 > 400)) return { que: 'cruce', a: de[j], b: de[i], i: j, j: i }; } }
  return null;
}
