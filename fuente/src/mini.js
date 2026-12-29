// La planta de un circuito en pequeño, para reconocerlo de un vistazo en las copas y en el selector.
import { recorre, buildTrack } from './track.js';
const HECHAS = new Map(), W = 100, H = 60, M = 6;
/** Devuelve el dibujo como SVG. `firma` lo identifica, para hacerlo una sola vez. */
export function mini(firma, layout, y0 = 14) {
  let s = HECHAS.get(firma); if (s) return s;
  const pts = layout.some(l => l[2] && l[2].meta) ? recorre(layout, y0).pts : buildTrack(layout, y0).pts, P = []; for (let i = 0; i < pts.length; i += 8) P.push([pts[i].p[0], pts[i].p[2]]); P.push([pts.at(-1).p[0], pts.at(-1).p[2]]);
  const caja = Q => { const x = Q.map(q => q[0]), y = Q.map(q => q[1]); return [Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)]; }; let Q = P, [a, b, c, d] = caja(P); if (d - c > b - a) { Q = P.map(([x, z]) => [z, -x]); [a, b, c, d] = caja(Q); } // tumbado cabe mejor
  const e = Math.min((W - 2 * M) / (b - a || 1), (H - 2 * M) / (d - c || 1)), ox = (W - (b - a) * e) / 2, oy = (H - (d - c) * e) / 2, L = Q.map(([x, y]) => [(x - a) * e + ox, (y - c) * e + oy].map(v => v.toFixed(1)).join(' '));
  s = `<svg class="mini" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path class="so" d="M${L.join('L')}"/><path d="M${L.join('L')}"/><circle cx="${L[0].split(' ')[0]}" cy="${L[0].split(' ')[1]}" r="4"/></svg>`; HECHAS.set(firma, s); return s;
}
