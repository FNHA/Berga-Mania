import { buildTrack } from '../src/track.js';
const tr = buildTrack();
console.log('largo', tr.length.toFixed(0), 'm · cierre', tr.error.toFixed(4), '· rectas libres', tr.layout.filter(l => l[2] && (l[2].x || l[2].y || l[2].cierra)).map(l => l[1].toFixed(0) + (l[2].dy ? '(dy ' + l[2].dy.toFixed(1) + ')' : '')).join(' '));
let bad = [], minY = 1e9;
for (let i = 0; i < tr.N; i += 3) { minY = Math.min(minY, tr.pts[i].p[1]); for (let j = i + 40; j < tr.N; j += 3) {
  const a = tr.pts[i], b = tr.pts[j]; if (tr.length - (b.s - a.s) < 60) continue;
  const d = Math.hypot(a.p[0] - b.p[0], a.p[2] - b.p[2]), h = Math.abs(a.p[1] - b.p[1]);
  if (d < 24.5 && h < 8 && !(a.loop && b.loop && d > 20)) bad.push([a.s | 0, b.s | 0, d | 0, h | 0]);
} }
console.log('cruces', bad.length, JSON.stringify(bad.slice(0, 8)), 'altura mínima', minY.toFixed(1));
let salto = 0; for (let i = 0; i < tr.N; i++) { const a = tr.pts[i], b = tr.pts[(i + 1) % tr.N]; if (a.gap || b.gap) continue; const d = Math.acos(Math.min(1, a.t[0] * b.t[0] + a.t[1] * b.t[1] + a.t[2] * b.t[2])); if (d > salto) salto = d; }
console.log('quiebro máximo entre muestras', (salto * 57.3).toFixed(1) + '°');
if (process.argv[2]) { // plano en SVG
  const xs = tr.pts.map(p => p.p[0]), zs = tr.pts.map(p => p.p[2]), x0 = Math.min(...xs) - 20, z0 = Math.min(...zs) - 20, w = Math.max(...xs) - x0 + 20, h = Math.max(...zs) - z0 + 20;
  const col = p => p.gap ? '#fff' : p.boost ? '#19ffd0' : p.loop ? '#ff2d78' : `hsl(${220 - p.p[1] * 8},80%,55%)`;
  const X = p => (x0 + w - p.p[0]).toFixed(1), Y = p => (h - (p.p[2] - z0)).toFixed(1);
  (await import('fs')).writeFileSync(process.argv[2], `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#222"/>` + tr.pts.map((p, i) => { const q = tr.pts[(i + 1) % tr.N]; return `<line x1="${X(p)}" y1="${Y(p)}" x2="${X(q)}" y2="${Y(q)}" stroke="${col(p)}" stroke-width="21"/>`; }).join('') + tr.pts.filter((p, i) => i % 67 === 0).map(p => `<text x="${X(p)}" y="${Y(p)}" fill="#fff" font-size="15">${p.s | 0}</text>`).join('') + '</svg>');
}
