// busca la vuelta casi perfecta: trazada d(s), ritmo por tramo y derrapes; sirve para medir el circuito y detectar trampas (muros)
import * as T from '../src/track.js'; import * as F from '../src/phys.js'; import { azar } from './humanos.mjs'; import fs from 'fs';
const tr = T.buildTrack(), K = Math.round(tr.length / 48), r = azar(+(process.argv[3] || 77));
const curvas = tr.layout.map((l, i) => [l, tr.pts[tr.bordes[i]].s]).filter(x => x[0][0] === 'C');
const crom = (a, x) => { const n = a.length, i = Math.floor(x), t = x - i, g = j => a[Math.max(0, Math.min(n - 1, j))], p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); return .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t); };
const GAS = +(process.env.GAS || 1), PENA = +(process.env.PENA || 0);
export function corre(g, reg) {
  const d = s => Math.max(-T.HALF + 1.6, Math.min(T.HALF - 1.6, crom(g.d, s / tr.length * (K - 1)))), plan = F.planea(tr, d, 1); for (let i = 0; i < tr.N; i++) plan.vm[i] *= Math.max(.7, Math.min(1.4, crom(g.v, tr.pts[i].s / tr.length * (K - 1))));
  const c = F.newCar(tr); let pena = 0, muro = 0; const der = g.der.map(x => ({ ...x }));
  while (!c.done && c.t < 45) {
    const a = F.autopilot(tr, c, plan); a.gas *= GAS;
    for (const x of der) if (c.s > x.s && c.s < x.s + x.l) { a.brake = c.s < x.s + x.f ? 1 : 0; a.gas = GAS; a.steer = x.st * x.sg; }
    F.step(tr, c, a); if (c.hit > 1) { muro++; pena += PENA; } if (PENA && c.raspa > .9) pena += PENA * .02; if (reg) reg(c, a);
  }
  return { t: c.done ? c.t + c.fell * 3 + pena : 99, muro, c, fell: c.fell };
}
if (process.argv[1]?.endsWith('optimo.mjs')) {
  const f = process.env.FICH || '/tmp/optimo.json'; let best = { d: Array(K).fill(0), v: Array(K).fill(1), der: [] };
  if (fs.existsSync(f) && process.argv[4] !== 'nuevo') { const b = JSON.parse(fs.readFileSync(f)); if (b.d.length === K) best = b; }
  let e = corre(best), seg = +(process.argv[2] || 60), t0 = Date.now(), n = 0; console.log('inicio', e.t.toFixed(3), 'muro', e.muro);
  let sg = 1;
  while (Date.now() - t0 < seg * 1000) {
    n++; const g = { d: best.d.slice(), v: best.v.slice(), der: best.der.map(x => ({ ...x })) }, m = r();
    if (m < .5) { const i = Math.floor(r() * K), a = (r() - .5) * 8 * sg; for (let j = 0; j < K; j++) g.d[j] += a * Math.exp(-((j - i) ** 2) / (2 * (.5 + r() * 2))); }
    else if (m < .8) { const i = Math.floor(r() * K), a = (r() - .4) * .3 * sg; for (let j = 0; j < K; j++) g.v[j] += a * Math.exp(-((j - i) ** 2) / 2); }
    else if (g.der.length < 3 && m < .87) { const c = curvas[Math.floor(r() * curvas.length)]; g.der.push({ s: c[1] + (r() - .35) * 60, l: 30 + r() * 90, f: 3 + r() * 15, st: .4 + r() * .6, sg: Math.sign(c[0][2]) }); }
    else if (g.der.length && m < .98) { const x = g.der[Math.floor(r() * g.der.length)]; x.s += (r() - .5) * 20 * sg; x.l = Math.max(10, x.l + (r() - .5) * 30 * sg); x.f = Math.max(1.5, x.f + (r() - .5) * 8 * sg); x.st = Math.max(.2, Math.min(1, x.st + (r() - .5) * .3 * sg)); }
    else if (g.der.length) g.der.splice(Math.floor(r() * g.der.length), 1);
    const x = corre(g); if (x.t < e.t - .0005) { e = x; best = g; } sg = .25 + .75 * r();
  }
  fs.writeFileSync(f, JSON.stringify(best)); console.log(n, 'intentos ->', e.t.toFixed(3), 's, golpes de muro', e.muro, 'derrapes', JSON.stringify(best.der.map(x => [x.s | 0, x.l | 0, +x.f.toFixed(0), +x.st.toFixed(2)])));
  let ult = 0; const pf = []; corre(best, (c, a) => { if (c.t >= ult) { ult += 1; pf.push(`s${c.s | 0}:${(c.vel * 3.6) | 0}${c.air ? 'A' : ''}${c.dr > .5 ? 'D' : ''}${a.brake > .2 ? 'f' : ''}`); } }); console.log(pf.join(' '));
}
