// Partidas simuladas de 1 a 16 pilotos: nadie se queda sin turno, el líder descansa, acaba siempre y los puntos cuadran.
import * as T from '../src/turnos.js';
let malos = 0, prueba = (ok, q) => { if (!ok) { malos++; if (malos < 12) console.log('  MAL', q); } }, turnos = 0, seguidos = 0; let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
for (let n = 1; n <= 16; n++) for (let rep = 0; rep < 60; rep++) {
  const P = T.nuevaPartida(Array.from({ length: n }, (_, i) => 'J' + i), { mapas: 1 + rep % 5, gasolina: [60, 120, 180][rep % 3] });
  while (T.quedan(P)) {
    const antes2 = P.m && (P.m.j.some(j => j.best != null) ? T.orden(P) : P.m.orden); const m = T.empiezaMapa(P); if (antes2) prueba(String(m.orden) === String(antes2), 'no se respeta el orden'); prueba(m.j.every(j => j.fuel === P.gasolina), 'depósitos llenos'); let k = 0, ant = -1;
    for (let i; (i = T.siguiente(P)) >= 0;) {
      prueba(++k < 3000, 'no acaba'); if (k > 3000) break; turnos++; prueba(m.j[i].fuel > 0, 'corre sin gasolina'); prueba(n === 1 || i !== m.lider, 'corre el líder'); const v = q => m.j[q].best ?? Infinity, pueden = m.j.map((_, q) => q).filter(q => m.j[q].fuel > 0 && (n === 1 || q !== m.lider)); prueba(pueden.every(q => v(q) <= v(i)), 'no corre el último'); if (ant >= 0 && pueden.includes(ant) && v(ant) === v(i)) prueba(i === ant, 'suelta el mando sin adelantar'); if (i === ant) seguidos++; ant = i;
      const sin = m.j.some((j, q) => !j.salidas && j.fuel > 0 && q !== i); if (m.j[i].salidas) prueba(!sin, 'repite alguien antes de que corran todos'); T.sale(P);
      // reinicios: sigue el mismo y la gasolina gastada no vuelve
      let j = m.j[i]; while (r() < .4 && j.fuel > 0) { const a = j.fuel; j.fuel = Math.max(0, j.fuel - r() * 15); prueba(m.cur === i && j.fuel <= a, 'reinicio'); }
      const t = Math.round((24 + r() * 9) * 100) / 100; if (j.fuel <= 0 && r() < .2) { T.seca(P); continue; } j.fuel = Math.max(0, j.fuel - t); const L0 = m.lider, b0 = L0 >= 0 ? m.j[L0].best : null, x = T.acaba(P, t, []); prueba(x.lider === (b0 == null || t < b0), 'líder'); prueba(m.lider < 0 || m.j[m.lider].best === Math.min(...m.j.map(q => q.best ?? 1e9)), 'el líder no tiene el mejor tiempo');
    }
    prueba(m.j.every((j, q) => j.fuel <= 0 || q === m.lider), 'acaba con retadores con gasolina'); prueba(m.j.every(j => j.salidas > 0), 'alguien no ha corrido'); const o = T.cierraMapa(P), antes = P.jug.reduce((a, j) => a + j.puntos, 0); T.cierraMapa(P); prueba(antes === P.jug.reduce((a, j) => a + j.puntos, 0), 'puntos dobles'); prueba(o.length === n, 'orden');
  }
  const f = T.final(P); prueba(f.every((i, k) => !k || P.jug[f[k - 1]].puntos >= P.jug[i].puntos), 'final desordenado');
}
// Caso a mano: el último repite hasta adelantar, y al quedarse seco corre el siguiente por la cola.
{ const P = T.nuevaPartida(['Ana', 'Luis', 'Eva'], { gasolina: 200 }); T.empiezaMapa(P); const corre = (q, t) => { const i = T.siguiente(P); prueba(i === q, `toca ${q} y sale ${i}`); T.sale(P); P.m.j[i].fuel -= t; T.acaba(P, t, []); };
  corre(0, 30); corre(1, 31); corre(2, 33); corre(2, 32); prueba(T.presa(P, 2) === 1, 'presa de Eva'); corre(2, 30.5); corre(1, 34); prueba(T.presa(P, 1) === 2, 'presa de Luis'); corre(1, 30.2); corre(2, 35); P.m.j[2].fuel = 0; corre(1, 29); corre(0, 36); }
// Eliminación: cae uno por mapa (si alguien acaba), el que ha caído no vuelve a correr y gana el último en pie
for (let n = 2; n <= 16; n++) for (let rep = 0; rep < 40; rep++) {
  const P = T.nuevaPartida(Array.from({ length: n }, (_, i) => 'J' + i), { gasolina: 90, elim: true }); let mapas = 0;
  while (T.quedan(P) && mapas < 60) {
    mapas++; const antes = T.vivos(P); const m = T.empiezaMapa(P); prueba(String([...m.orden].sort()) === String([...antes].sort()), 'elim: en la salida no están justo los vivos'); const nadie = r() < .1; let k = 0;
    for (let i; (i = T.siguiente(P)) >= 0 && k++ < 3000;) { prueba(!P.jug[i].caido, 'elim: corre un eliminado'); T.sale(P); const j = m.j[i]; if (nadie || r() < .1) { T.seca(P); continue; } const t = 24 + r() * 9; j.fuel = Math.max(0, j.fuel - t); T.acaba(P, t, []); }
    const o = T.cierraMapa(P), q = T.cae(P); prueba(o.length === antes.length, 'elim: la clasificación del mapa tiene a todos los que corrían');
    if (o.some(i => m.j[i].best != null)) { prueba(q >= 0 && T.vivos(P).length === antes.length - 1, 'elim: tiene que caer uno'); prueba(q === o[o.length - 1], 'elim: cae el último'); } else prueba(q < 0, 'elim: sin tiempos no cae nadie');
  }
  const f = T.final(P); prueba(T.vivos(P).length === 1 && f[0] === T.vivos(P)[0], 'elim: gana el que queda'); prueba(f.every((i, k) => k < 2 || P.jug[f[k - 1]].caido > P.jug[i].caido), 'elim: final por orden de caída');
}
console.log(`turnos: ${turnos} (${seguidos} seguidos del mismo), fallos ${malos}`); process.exit(malos ? 1 : 0);
