// Mete en src/circuitos.json los circuitos elegidos con herramientas/variedad.mjs, cada uno en su puesto (el paisaje de ese puesto no cambia).
import fs from 'fs'; const S = [9000, 9500].flatMap(d => JSON.parse(fs.readFileSync(`/tmp/variedad-${d}.json`))), C = JSON.parse(fs.readFileSync('src/circuitos.json'));
const PON = { 1: 9544, 12: 9047, 13: 9510, 14: 9004, 2: 9547, 15: 9548, 16: 9014, 7: 9511, 17: 9528, 19: 9503, 6: 9538, 20: 9023, 22: 9535, 10: 9022, 24: 9059, 26: 9057, 27: 9518, 29: 9039 };
const NOM = { 2: 'Callejones de la Luna', 20: 'Distrito de los Semáforos', 24: 'Collado del Herrero', 29: 'Rincones de Medianoche' };
for (const [i, s] of Object.entries(PON)) { const x = S.find(x => x.semilla === s); if (x.tema !== C[i].tema) throw new Error(`${i}: ${x.tema}, ${C[i].tema}`); C[i] = { nombre: NOM[i] || C[i].nombre, tema: x.tema, semilla: s, ritmo: x.ritmo, layout: x.layout, y0: x.y0, plan: x.plan, t: Math.round(x.t * 1000) / 1000 }; }
const k = C.findIndex(c => c.nombre === 'Ingolstadt'); if (k === 30) C[28] = { ...C.pop(), ritmo: 'tecnico' }; for (const c of C) c.ritmo ||= 'fondo';
fs.writeFileSync('src/circuitos.json', '[\n' + C.map(c => JSON.stringify(c)).join(',\n') + '\n]\n'); console.log(C.length);
