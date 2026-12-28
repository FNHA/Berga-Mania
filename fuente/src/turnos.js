// Reglas del modo por turnos con un solo mando. Cada piloto tiene su depósito por mapa. Quien va primero descansa y los demás
// intentan batirle gastando gasolina; el mapa acaba cuando ya nadie puede retarle. Aquí no hay nada de dibujo: solo reglas.
export const PUNTOS = [10, 6, 4, 3, 2, 1];
export function nuevaPartida(nombres, { mapas = 3, gasolina = 120, modo = 'azar' } = {}) {
  return { v: 1, mapas, gasolina, modo, n: 0, jug: nombres.map((nombre, i) => ({ nombre, num: i + 1, puntos: 0, victorias: 0, oro: 0, suma: 0 })), m: null };
}
/** Prepara el mapa siguiente: depósitos llenos y sale primero el que va peor (en el primero, por orden de lista). */
export function empiezaMapa(P) {
  P.n++; const o = P.jug.map((_, i) => i); if (P.n > 1) o.sort((a, b) => P.jug[a].puntos - P.jug[b].puntos || P.jug[a].victorias - P.jug[b].victorias || a - b);
  P.m = { orden: o, cur: -1, lider: -1, listo: false, j: P.jug.map(() => ({ fuel: P.gasolina, best: null, cp: null, vueltas: 0, salidas: 0, salto: 0 })) }; return P.m;
}
const libre = (m, i, solo) => m.j[i].fuel > 0 && (solo || i !== m.lider);
/** Quién coge el mando: primero los que aún no han corrido, luego en rueda los que no van ganando. -1 si el mapa ha terminado. */
export function siguiente(P) {
  const m = P.m, o = m.orden, n = o.length, solo = n === 1, p = m.cur < 0 ? -1 : o.indexOf(m.cur); let elegido = -1;
  for (let k = 1; k <= n && elegido < 0; k++) { const i = o[(p + k + n) % n]; if (libre(m, i, solo) && !m.j[i].salidas) elegido = i; }
  for (let k = 1; k <= n && elegido < 0; k++) { const i = o[(p + k + n) % n]; if (libre(m, i, solo)) elegido = i; }
  if (elegido < 0) m.listo = true; else m.cur = elegido; return elegido;
}
export const sale = P => { P.m.j[P.m.cur].salidas++; };
/** Apunta una vuelta acabada. Devuelve cómo ha quedado respecto a la suya y a la del líder. */
export function acaba(P, t, cp) {
  const m = P.m, i = m.cur, a = m.j[i], L = m.lider, ref = L >= 0 ? m.j[L].best : null, antes = a.best; a.vueltas++; const mejora = antes == null || t < antes; if (mejora) { a.best = t; a.cp = cp; } const lider = ref == null || t < ref; if (lider) m.lider = i;
  return { t, antes, mejora, lider, eraLider: L === i, ref, dif: ref == null ? null : Math.round((t - ref) * 100) / 100, puesto: puesto(P, i) };
}
export function seca(P) { P.m.j[P.m.cur].fuel = 0; }
export const orden = P => P.jug.map((_, i) => i).sort((a, b) => (P.m.j[a].best ?? 1e9) - (P.m.j[b].best ?? 1e9) || (a === P.m.lider ? -1 : b === P.m.lider ? 1 : 0) || a - b);
export const puesto = (P, i) => orden(P).indexOf(i) + 1;
/** Reparte los puntos del mapa. Sin tiempo no se puntúa. */
export function cierraMapa(P, oro = 0) {
  if (P.m.cerrado) return orden(P); P.m.cerrado = true; const o = orden(P); o.forEach((i, k) => { const j = P.jug[i], b = P.m.j[i].best; j.ult = 0; if (b == null) return; j.ult = PUNTOS[k] ?? 1; j.puntos += j.ult; j.suma += b; if (k === 0) j.victorias++; if (oro && b <= oro) j.oro++; }); return o;
}
export const final = P => P.jug.map((_, i) => i).sort((a, b) => P.jug[b].puntos - P.jug[a].puntos || P.jug[b].victorias - P.jug[a].victorias || P.jug[b].oro - P.jug[a].oro || P.jug[a].suma - P.jug[b].suma || a - b);
export const quedan = P => P.n < P.mapas;
