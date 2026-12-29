// Busca circuitos fijos nuevos y mide lo difíciles que son para manos humanas yendo a fondo.
//   node herramientas/circuitos.mjs [semilla desde] [cuántas] → /tmp/circuitos.json
import fs from 'fs'; import { genera, trazada } from '../src/mapas.js'; import { buildTrack, LAYOUT } from '../src/track.js'; import * as F from '../src/phys.js'; import { curva } from '../src/fuerzas.js'; import { vueltaHumana } from '../lab/manos.mjs';
const mapa = (x, v) => Math.min(1, curva(Math.min(1, x / .41), v)), GENTE = [{ lat: .2, ruido: 1, tiembla: .025 }, { lat: .27, ruido: 1.7, tiembla: .04 }];
/** Golpes por vuelta de alguien normal y de alguien que empieza. */
export function dificultad(tr, n = 8) { const l = F.planea(tr, trazada(tr, 5)); return GENTE.map(g => { let s = 0; for (let k = 1; k <= n; k++) { const r = vueltaHumana(tr, l, { ...g, mapa }, k * 131 + 7); s += r.golpes + r.cae * 2; } return Math.round(s / n * 100) / 100; }); }
const VAL = { looping: 5, tirabuzon: 5, gran: 5, bol: 4, espiral: 4, salto: 3, cresta: 3, baches: 2, eses: 3, chicane: 2, horquilla: 2, cuesta: 1.5, rapida: 1, media: 1, turbo: 1, recta: 0 };
if (process.argv[1].endsWith('circuitos.mjs')) {
  const d0 = +(process.argv[2] || 5000), n = +(process.argv[3] || 300), L = [];
  for (let i = 0; i < n; i++) {
    const tema = ['desierto', 'valle', 'costa', 'noche'][i % 4], m = genera(d0 + i, { tema, largo: 2050 + (i * 137) % 1150 }); if (!m) continue; const tr = buildTrack(m.layout, m.y0), nom = m.plan.map(p => p[0]).filter(k => !/salida|meta/.test(k)), usos = new Set(nom); let cruces = 0; for (let a = 0; a < tr.N; a += 8) for (let b = a + 60; b < tr.N; b += 8) if (Math.hypot(tr.pts[a].p[0] - tr.pts[b].p[0], tr.pts[a].p[2] - tr.pts[b].p[2]) < 8) cruces++;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const q of tr.pts) { x0 = Math.min(x0, q.p[0]); x1 = Math.max(x1, q.p[0]); z0 = Math.min(z0, q.p[2]); z1 = Math.max(z1, q.p[2]); } const area = Math.max(x1 - x0, z1 - z0), [dn, dv] = dificultad(tr, 5);
    L.push({ semilla: m.semilla, nombre: m.nombre, tema, layout: m.layout, y0: m.y0, plan: m.plan, t: m.casa.t, dn, dv, area, cruces, piezas: nom, nota: [...usos].reduce((s, u) => s + (VAL[u] || 0), 0) + Math.min(3, cruces) - Math.max(0, area - 780) / 100 - Math.abs(m.casa.t - 27) * .25 });
  }
  fs.writeFileSync(`/tmp/circuitos-${d0}.json`, JSON.stringify(L)); console.log(L.length, 'circuitos desde', d0);
}
