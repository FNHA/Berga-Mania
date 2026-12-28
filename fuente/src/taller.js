// Pide mapas al trabajador en segundo plano; si el navegador no lo permite, los calcula a trocitos entre cuadro y cuadro.
import OBRERO from 'obrero'; import { pasos, casa } from './mapas.js'; import { buildTrack } from './track.js';
let w = null, n = 0; const esperan = new Map(), pausa = () => new Promise(r => setTimeout(r, 0));
function obrero() {
  if (w !== null) return w; try { w = new Worker(URL.createObjectURL(new Blob([OBRERO], { type: 'text/javascript' }))); w.onmessage = e => { const f = esperan.get(e.data.id); esperan.delete(e.data.id); f?.(e.data.r); }; w.onerror = () => { w = false; for (const [id, f] of esperan) { esperan.delete(id); f({ error: 1 }); } }; } catch { w = false; } return w;
}
const pide = d => { const o = obrero(); if (!o) return Promise.resolve({ error: 1 }); return new Promise(si => { const id = ++n, t = setTimeout(() => { if (esperan.delete(id)) si({ error: 1 }); }, 25000); esperan.set(id, r => { clearTimeout(t); si(r); }); o.postMessage({ id, ...d }); }); };
export async function mapaNuevo(semilla, tema, op = {}) { const r = await pide({ que: 'genera', semilla, op: { tema, ...op } }); if (r === null || r && !r.error) return r; const g = pasos(semilla, { tema, ...op }); for (let x, t = performance.now(); ;) { x = g.next(); if (x.done) return x.value; if (performance.now() - t > 10) { await pausa(); t = performance.now(); } } }
export async function tiempoCasa(layout, y0) { const r = await pide({ que: 'casa', layout, y0 }); if (r && !r.error) return r; await pausa(); return casa(buildTrack(layout, y0)); }
