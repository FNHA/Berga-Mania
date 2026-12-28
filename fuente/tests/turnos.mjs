// Partidas simuladas de 1 a 16 pilotos: nadie se queda sin turno, el líder descansa, acaba siempre y los puntos cuadran.
import * as T from '../src/turnos.js';
let malos = 0, prueba = (ok, q) => { if (!ok) { malos++; if (malos < 12) console.log('  MAL', q); } }, turnos = 0, seguidos = 0; let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
for (let n = 1; n <= 16; n++) for (let rep = 0; rep < 60; rep++) {
  const P = T.nuevaPartida(Array.from({ length: n }, (_, i) => 'J' + i), { mapas: 1 + rep % 5, gasolina: [60, 120, 180][rep % 3] });
  while (T.quedan(P)) {
    const m = T.empiezaMapa(P); prueba(m.j.every(j => j.fuel === P.gasolina), 'depósitos llenos'); let k = 0, ant = -1;
    for (let i; (i = T.siguiente(P)) >= 0;) {
      prueba(++k < 3000, 'no acaba'); if (k > 3000) break; turnos++; prueba(m.j[i].fuel > 0, 'corre sin gasolina'); prueba(n === 1 || i !== m.lider, 'corre el líder'); if (i === ant) { seguidos++; prueba(m.j.every((j, q) => q === i || q === m.lider || j.fuel <= 0), 'repite habiendo otros con gasolina'); } ant = i;
      const sin = m.j.some((j, q) => !j.salidas && j.fuel > 0 && q !== i); if (m.j[i].salidas) prueba(!sin, 'repite alguien antes de que corran todos'); T.sale(P);
      // reinicios: sigue el mismo y la gasolina gastada no vuelve
      let j = m.j[i]; while (r() < .4 && j.fuel > 0) { const a = j.fuel; j.fuel = Math.max(0, j.fuel - r() * 15); prueba(m.cur === i && j.fuel <= a, 'reinicio'); }
      const t = Math.round((24 + r() * 9) * 100) / 100; if (j.fuel <= 0 && r() < .2) { T.seca(P); continue; } j.fuel = Math.max(0, j.fuel - t); const L0 = m.lider, b0 = L0 >= 0 ? m.j[L0].best : null, x = T.acaba(P, t, []); prueba(x.lider === (b0 == null || t < b0), 'líder'); prueba(m.lider < 0 || m.j[m.lider].best === Math.min(...m.j.map(q => q.best ?? 1e9)), 'el líder no tiene el mejor tiempo');
    }
    prueba(m.j.every((j, q) => j.fuel <= 0 || q === m.lider), 'acaba con retadores con gasolina'); prueba(m.j.every(j => j.salidas > 0), 'alguien no ha corrido'); const o = T.cierraMapa(P), antes = P.jug.reduce((a, j) => a + j.puntos, 0); T.cierraMapa(P); prueba(antes === P.jug.reduce((a, j) => a + j.puntos, 0), 'puntos dobles'); prueba(o.length === n, 'orden');
  }
  const f = T.final(P); prueba(f.every((i, k) => !k || P.jug[f[k - 1]].puntos >= P.jug[i].puntos), 'final desordenado');
}
console.log(`turnos: ${turnos} (${seguidos} seguidos del mismo), fallos ${malos}`); process.exit(malos ? 1 : 0);
