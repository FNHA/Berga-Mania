// Trabajador en segundo plano: busca mapas y calcula el tiempo de la casa sin parar la imagen.
import { genera, casa } from './mapas.js'; import { buildTrack } from './track.js';
self.onmessage = e => { const { id, que, semilla, tema, layout, y0 } = e.data; let r = null; try { r = que === 'genera' ? genera(semilla, { tema }) : casa(buildTrack(layout, y0)); } catch (x) { r = { error: String(x) }; } self.postMessage({ id, r }); };
