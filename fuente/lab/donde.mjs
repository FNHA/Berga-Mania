import * as T from '../src/track.js'; import * as F from '../src/phys.js'; import { piloto, azar } from './humanos.mjs';
const tr = T.buildTrack(), pl = F.planea(tr, () => 0, .92), op = JSON.parse(process.argv[2] || '{"lat":0.28,"ruido":2,"prudencia":0.88}');
const nom = s => { let i = tr.pts.findIndex(p => p.s > s); if (i < 0) i = tr.N; let k = 0; while (k < tr.bordes.length - 1 && tr.bordes[k + 1] <= i) k++; const l = tr.layout[k]; return `${k}:${l[0]}${l[0] === 'C' ? l[1] + '/' + l[2] : ''}@${tr.pts[tr.bordes[k]].s | 0}`; };
const G = {}, C = {}; let ej = [];
for (let n = 1; n <= 24; n++) {
  const r = azar(n * 7919 + 13); for (let i = 0; i < 5; i++) r(); const pil = piloto(tr, pl, op, r), c = F.newCar(tr); let ult = -9, f = 0, hist = [];
  while (!c.done && c.t < 60) { const q = c.q2, psi = c.vel > 2 ? Math.atan2(T.dot(c.v, q.r), T.dot(c.v, q.t)) : 0, s = c.s, info = `s${c.s | 0} v${c.vel | 0} d${c.d.toFixed(1)} h${c.h.toFixed(1)} ${c.air ? 'aire' : 'suelo' + c.suelo} psi${(psi * 57).toFixed(0)} b${(c.beta * 57).toFixed(0)} dr${c.dr.toFixed(1)} st${c.st.toFixed(1)} fuera${c.fuera.toFixed(1)} volc${c.volcado.toFixed(1)} par${c.parado.toFixed(1)}`;
    if (hist.length === 0 || c.t - hist[hist.length - 1][0] > .25) { hist.push([c.t, info]); if (hist.length > 9) hist.shift(); }
    F.step(tr, c, pil({ s: c.s, d: c.d, psi, v: c.vel, amax: c.amax, giro: c.giro, dr: c.dr }, c.t));
    if (c.hit > 2.5 && c.t - ult > .4) { const k = nom(s); G[k] = (G[k] || 0) + 1; ult = c.t; } if (c.fell > f) { f = c.fell; const k = nom(s); C[k] = (C[k] || 0) + 1; if (ej.length < 3 && n % 3 === 0) ej.push(hist.map(h => h[1]).join('\n') + '\n   CAE ' + info); } }
}
const ord = o => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 12).map(x => x.join('=')).join('  ');
console.log('golpes', ord(G)); console.log('caídas', ord(C)); console.log(ej.join('\n---\n'));
