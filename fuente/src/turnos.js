// Reglas del modo por turnos con un solo mando. Cada piloto tiene su depósito por mapa. Quien va primero descansa y corre siempre
// el último, gastando gasolina, hasta que adelanta a alguien; el mapa acaba cuando ya nadie puede retarle. Aquí no hay nada de dibujo: solo reglas.
export const PUNTOS = [10, 6, 4, 3, 2, 1];
/** Lo que se cuenta de cada piloto en toda la partida, para los premios del final. */
export const cuentas = () => ({ v: 0, golpes: 0, fuera: 0, reinicios: 0, vueltas: 0, aire: 0, puestos: 0, justo: 0, justoA: '', sobra: 0 });
/** Con `elim`, al acabar cada mapa cae el último y la partida dura hasta que queda uno. `caido`: el mapa en el que cayó. */
export const vivos = P => P.jug.map((_, i) => i).filter(i => !P.jug[i].caido);
export function nuevaPartida(nombres, { mapas = 3, gasolina = 120, modo = 'azar', sale = null, elim = false } = {}) {
  elim = elim && nombres.length > 1; if (elim) mapas = nombres.length - 1;
  return { v: 1, mapas, gasolina, modo, sale, elim, n: 0, jug: nombres.map((nombre, i) => ({ nombre, num: i + 1, puntos: 0, victorias: 0, oro: 0, suma: 0, st: cuentas() })), m: null };
}
/** Prepara el mapa siguiente: depósitos llenos y se sale en el orden en que se acabó el anterior, el ganador primero
 *  (en el primer mapa, por orden de lista, o como acabó la partida anterior si es la revancha). */
export function empiezaMapa(P) {
  const o = (P.m ? P.m.j.some(j => j.best != null) ? orden(P) : P.m.orden : P.sale || P.jug.map((_, i) => i)).filter(i => !P.jug[i].caido); P.n++;
  P.m = { orden: o, cur: -1, lider: -1, listo: false, j: P.jug.map(() => ({ fuel: P.gasolina, best: null, cp: null, vueltas: 0, salidas: 0, salto: 0 })) }; return P.m;
}
/** Depósito de este mapa: el elegido y, si la vuelta es larga, más, para que den casi tantas vueltas como en uno corto. `vuelta`: segundos de la casa. */
export function llena(P, vuelta) { if (P.m.tope) return; P.m.tope = vuelta > 40 && vuelta < 99 && P.gasolina < 9999 ? Math.round(P.gasolina * vuelta / 320) * 10 : P.gasolina; for (const j of P.m.j) if (!j.salidas) j.fuel = P.m.tope; }
export const tanque = P => P.m?.tope || P.gasolina;
const libre = (m, i, solo) => m.j[i].fuel > 0 && (solo || i !== m.lider);
/** Quién coge el mando: el último de los que aún pueden correr (sin tiempo es lo peor), y no lo suelta hasta que adelanta a
 *  alguien o se queda sin gasolina. Así, al empezar el mapa, cada uno corre una vez. -1 si el mapa ha terminado. */
export function siguiente(P) {
  const m = P.m, solo = m.orden.length === 1, t = i => m.j[i].best ?? Infinity; let elegido = -1;
  for (const i of m.orden) if (libre(m, i, solo) && (elegido < 0 || t(i) > t(elegido) || t(i) === t(elegido) && i === m.cur)) elegido = i;
  if (elegido < 0) m.listo = true; else m.cur = elegido; return elegido;
}
/** El piloto que va justo por delante de `i`: a quien tiene que adelantar. -1 si nadie con tiempo le gana. */
export const presa = (P, i) => { const o = orden(P), mio = P.m.j[i].best ?? Infinity; return o.slice(0, o.indexOf(i)).filter(q => P.m.j[q].best != null && P.m.j[q].best <= mio).pop() ?? -1; };
export const sale = P => { P.m.j[P.m.cur].salidas++; };
/** Apunta una vuelta acabada. Devuelve cómo ha quedado respecto a la suya y a la del líder. */
export function acaba(P, t, cp) {
  const m = P.m, i = m.cur, a = m.j[i], L = m.lider, ref = L >= 0 ? m.j[L].best : null, antes = a.best; a.vueltas++; const mejora = antes == null || t < antes; if (mejora) { a.best = t; a.cp = cp; } const lider = ref == null || t < ref; if (lider) m.lider = i;
  return { t, antes, mejora, lider, eraLider: L === i, ref, dif: ref == null ? null : Math.round((t - ref) * 1000) / 1000, puesto: puesto(P, i) };
}
export function seca(P) { P.m.j[P.m.cur].fuel = 0; }
export const orden = P => P.jug.map((_, i) => i).filter(i => !(P.jug[i].caido < P.n)).sort((a, b) => (P.m.j[a].best ?? 1e9) - (P.m.j[b].best ?? 1e9) || (a === P.m.lider ? -1 : b === P.m.lider ? 1 : 0) || (P.elim ? P.m.orden.indexOf(a) - P.m.orden.indexOf(b) : a - b));
export const puesto = (P, i) => orden(P).indexOf(i) + 1;
/** Reparte los puntos del mapa. Sin tiempo no se puntúa. */
export function cierraMapa(P, oro = 0) {
  if (P.m.cerrado) return orden(P); P.m.cerrado = true; const o = orden(P); o.forEach((i, k) => { const j = P.jug[i], b = P.m.j[i].best; j.ult = 0; if (b == null) return; j.ult = PUNTOS[k] ?? 1; j.puntos += j.ult; j.suma += b; j.hechos = (j.hechos || 0) + 1; if (k === 0) j.victorias++; if (oro && b <= oro) j.oro++; });
  // cae el último; sin vuelta acabada es el peor y, si hay varios así, el que salía más atrás. Si nadie ha acabado, no cae nadie
  if (P.elim && o.some(i => P.m.j[i].best != null)) { P.jug[o[o.length - 1]].caido = P.n; }
  return o;
}
/** El que ha caído en el mapa que se acaba de cerrar, o -1. */
export const cae = P => P.elim ? P.jug.findIndex(q => q.caido === P.n) : -1;
export const final = P => P.jug.map((_, i) => i).sort((a, b) => (P.elim ? (P.jug[b].caido || 1e9) - (P.jug[a].caido || 1e9) : 0) || P.jug[b].puntos - P.jug[a].puntos || P.jug[b].victorias - P.jug[a].victorias || P.jug[b].oro - P.jug[a].oro || P.jug[a].suma - P.jug[b].suma || a - b);
export const quedan = P => P.elim ? vivos(P).length > 1 : P.n < P.mapas;

/** Premios de la partida: hasta `n`, y mientras se pueda cada uno a un piloto distinto. Devuelve [{ i, icono, nombre, texto }]. */
export function premios(P, n = 4) {
  const J = P.jug.map((q, i) => ({ i, ...cuentas(), ...q.st })), s3 = x => x.toFixed(3), veces = (x, a, b) => `${x} ${x === 1 ? a : b}`, C = []; if (J.length < 2) return C;
  const gana = (k, min) => { const L = J.filter(q => q[k] >= min).sort((a, b) => b[k] - a[k]); return L.length && (L.length < 2 || L[0][k] > L[1][k]) ? L[0] : null; }, mete = (q, icono, nombre, texto) => { if (q) C.push({ i: q.i, icono, nombre, texto: texto(q) }); };
  mete(gana('fuera', 1), '🪂', 'Sin paracaídas', q => veces(q.fuera, 'vez', 'veces') + ' fuera del mapa');
  mete(J.filter(q => q.justo > 0).sort((a, b) => a.justo - b.justo)[0], '🔪', 'Por los pelos', q => `adelantó a ${q.justoA} por ${s3(q.justo)} s`);
  mete(gana('golpes', 3), '🧱', 'Imán de muros', q => veces(q.golpes, 'golpe', 'golpes')); mete(gana('reinicios', 3), '🔁', 'Otra vez', q => veces(q.reinicios, 'reinicio', 'reinicios'));
  mete(gana('v', 60), '🚀', 'Pie de plomo', q => `${Math.round(q.v * 3.6)} km/h de máxima`); mete(gana('puestos', 2), '📈', 'Remontada', q => veces(q.puestos, 'adelantamiento', 'adelantamientos'));
  mete(J.filter(q => q.vueltas > 2).sort((a, b) => a.golpes / a.vueltas - b.golpes / b.vueltas)[0], '🧤', 'Guante de seda', q => q.golpes ? `solo ${veces(q.golpes, 'golpe', 'golpes')} en ${q.vueltas} vueltas` : `ni un golpe en ${q.vueltas} vueltas`); mete(gana('aire', 1.2), '🛫', 'Con alas', q => `${q.aire.toFixed(1)} s seguidos en el aire`);
  const con = new Set(), L = []; for (const c of C) if (L.length < n && !con.has(c.i)) { con.add(c.i); L.push(c); } for (const c of C) if (L.length < n && !L.includes(c)) L.push(c); return L;
}
