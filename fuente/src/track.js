// Circuito: piezas encadenadas -> muestras cada ~1,5 m con posición, tangente, arriba y derecha.
// Curvas con entrada y salida progresivas; el trazado se cierra solo ajustando dos rectas libres.
export const STEP = 1.5, HALF = 10.5;
const RAD = Math.PI / 180;
const sm5 = t => t * t * t * (t * (6 * t - 15) + 10);
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// S recta [largo,{dy,turbo,x,y}] · C curva [radio, grados (+ derecha), {peralte, dy}] · R rampa · G hueco · L aterrizaje · O looping
export const LAYOUT = [
  ['S', 64], ['S', 36, { turbo: 1 }], ['S', 40],
  ['C', 100, 45, { peralte: 6 }], ['C', 100, -45, { peralte: 6 }],
  ['S', 50, { x: 1 }],
  ['C', 92, 90, { peralte: 20, dy: 5 }],
  ['S', 120, { dy: 5.4, y: 1 }],
  ['C', 62, 120, { peralte: 5 }],
  ['S', 46, { dy: -1.6 }], ['S', 36, { turbo: 1 }], ['S', 36],
  ['R', 40, 1.1], ['G', 26, -1.4], ['L', 110, -4.6], ['S', 50],
  ['C', 70, -50, { peralte: 5 }],
  ['S', 40], ['S', 30, { turbo: 1 }],
  ['O', 27, 27],
  ['S', 100, { dy: -1.2 }],
  ['C', 64, 110, { peralte: 4 }],
  ['S', 60, { cierra: 1 }],
  ['C', 60, -35, { peralte: 4 }], ['C', 60, 35, { peralte: 4 }],
  ['S', 30],
  ['C', 100, 90, { peralte: 19 }],
  ['S', 40],
];

function recorre(layout, y0) {
  const pts = [], bordes = [];
  let p = [0, y0, 0], yaw = 0;
  const fwd = y => [Math.sin(y), 0, Math.cos(y)], der = y => [-Math.cos(y), 0, Math.sin(y)];
  const push = (pos, o) => pts.push({ p: pos, bank: 0, up: null, gap: 0, boost: 0, loop: 0, ...o });
  layout.forEach(([k, a, b, c], idx) => {
    bordes.push(pts.length);
    if ('SRGL'.includes(k)) {
      const o = (k === 'S' ? b : {}) || {}, dy = k === 'S' ? (o.dy || 0) : b, L = Math.max(3, a), R0 = layout[idx - 1], joroba = k === 'G' ? (2 * R0[2] / R0[1] - dy / L) * L / Math.PI : 0, n = Math.max(2, Math.round(L / STEP)), p0 = p, f = fwd(yaw);
      for (let i = 0; i < n; i++) {
        const t = i / n, h = k === 'R' ? dy * t * t : k === 'L' ? dy * (2 * t - t * t) : k === 'G' ? dy * t + Math.sin(Math.PI * t) * joroba : dy * sm5(t);
        push(add(add(p0, f, L * t), [0, 1, 0], h), { gap: k === 'G' ? 1 : 0, boost: o.turbo || 0, rampa: k === 'R' || k === 'L' ? 1 : 0, malla: k === 'G' || k === 'L' && L * t < 84 || k === 'R' && t > .7 ? 1 : 0 });
      }
      p = add(add(p0, f, L), [0, 1, 0], dy);
    } else if (k === 'C') {
      const o = c || {}, f = .24, ang = b * RAD, sg = Math.sign(ang), L = Math.abs(ang) * a / (1 - f), n = Math.round(L / STEP), h = L / n, m = 6, y0p = p[1];
      const kur = t => clamp(Math.min(t, 1 - t) / f, 0, 1) / a;
      let q = p, y = yaw;
      for (let i = 0; i < n; i++) {
        const t = i / n;
        push([q[0], y0p + (o.dy || 0) * sm5(t), q[2]], { bank: sg * (o.peralte || 0) * RAD * sm5(clamp(Math.min(t, 1 - t) / .3, 0, 1)) });
        for (let j = 0; j < m; j++) { const tt = (i + (j + .5) / m) / n, dk = sg * kur(tt) * h / m; y -= dk / 2; q = add(q, fwd(y), h / m); y -= dk / 2; }
      }
      yaw = y; p = [q[0], y0p + (o.dy || 0), q[2]];
    } else if (k === 'O') {
      const R = a, f = .2, L = 2 * Math.PI * R / (1 - f), n = Math.round(L / STEP), h = L / n, m = 6, fw = fwd(yaw), sd = der(yaw), kur = t => clamp(Math.min(t, 1 - t) / f, 0, 1) / R;
      let x = 0, y = 0, th = 0;
      for (let i = 0; i < n; i++) {
        const t = i / n, l = b * sm5(t);
        push(add(add(add(p, fw, x), [0, 1, 0], y), sd, l), { up: norm(add([-fw[0] * Math.sin(th), 0, -fw[2] * Math.sin(th)], [0, 1, 0], Math.cos(th))), loop: 1 });
        for (let j = 0; j < m; j++) { const dk = kur((i + (j + .5) / m) / n) * h / m; th += dk / 2; x += Math.cos(th) * h / m; y += Math.sin(th) * h / m; th += dk / 2; }
      }
      p = add(add(add(p, fw, x), [0, 1, 0], y), sd, b);
    }
  });
  return { pts, p, yaw, bordes };
}

export function buildTrack(layout = LAYOUT, y0 = 14) {
  layout = layout.map(l => l.map(x => typeof x === 'object' ? { ...x } : x));
  const ix = layout.findIndex(l => l[2] && l[2].x), iy = layout.findIndex(l => l[2] && l[2].y), iz = layout.findIndex(l => l[2] && l[2].cierra);
  const giro = layout.reduce((s, l) => s + (l[0] === 'C' ? l[2] : 0), 0);
  if (Math.abs(giro) !== 360) throw new Error('el circuito gira ' + giro + '°');
  if (ix >= 0 && iy >= 0) {
    const dir = i => layout.slice(0, i).reduce((s, l) => s - (l[0] === 'C' ? l[2] * RAD : 0), 0);
    for (let it = 0; it < 3; it++) {
      const e = recorre(layout, y0).p, a = dir(ix), b = dir(iy), det = Math.sin(a) * Math.cos(b) - Math.sin(b) * Math.cos(a);
      layout[ix][1] += (-e[0] * Math.cos(b) + e[2] * Math.sin(b)) / det; layout[iy][1] += (-Math.sin(a) * e[2] + Math.cos(a) * e[0]) / det;
    }
    if (iz >= 0) layout[iz][2].dy = (layout[iz][2].dy || 0) + y0 - recorre(layout, y0).p[1];
  }
  const { pts, p: fin, bordes } = recorre(layout, y0);
  const N = pts.length, W = i => pts[(i + N) % N];
  let s = 0;
  pts.forEach((q, i) => {
    q.t = norm(sub(W(i + 1).p, W(i - 1).p));
    let up = q.up || [0, 1, 0]; up = norm(add(up, q.t, -dot(up, q.t)));
    if (q.bank) { const r = cross(q.t, up); up = norm(add([up[0] * Math.cos(q.bank), up[1] * Math.cos(q.bank), up[2] * Math.cos(q.bank)], r, Math.sin(q.bank))); }
    q.up = up; q.r = norm(cross(q.t, up)); q.s = s; q.len = Math.hypot(...sub(W(i + 1).p, q.p)); s += q.len;
  });
  pts.forEach((q, i) => {
    const a = W(i - 1), b = W(i + 1), ds = a.len + q.len, d = sub(b.t, a.t);
    q.kr = dot(d, q.r) / ds; q.ku = dot(d, q.up) / ds; q.tw = dot(sub(b.r, a.r), q.up) / ds;
  });
  return { pts, length: s, N, layout, bordes, error: Math.hypot(...sub(fin, [0, y0, 0])) };
}

const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
function hermite(a, b, k) {
  const L = a.len, k2 = k * k, k3 = k2 * k, h0 = 2 * k3 - 3 * k2 + 1, h1 = (k3 - 2 * k2 + k) * L, h2 = 3 * k2 - 2 * k3, h3 = (k3 - k2) * L;
  return [a.p[0] * h0 + a.t[0] * h1 + b.p[0] * h2 + b.t[0] * h3, a.p[1] * h0 + a.t[1] * h1 + b.p[1] * h2 + b.t[1] * h3, a.p[2] * h0 + a.t[2] * h1 + b.p[2] * h2 + b.t[2] * h3];
}

export function sampleAt(tr, s) {
  const { pts, N, length } = tr; s = ((s % length) + length) % length;
  let i = Math.min(N - 1, Math.floor(s / length * N));
  while (i > 0 && pts[i].s > s) i--; while (i < N - 1 && pts[i + 1].s <= s) i++;
  return marco(tr, i, (s - pts[i].s) / pts[i].len);
}
function marco(tr, i, k) {
  const a = tr.pts[i], b = tr.pts[(i + 1) % tr.N], l = (x, y) => x + (y - x) * k;
  const t = norm(mix(a.t, b.t, k)); let up = mix(a.up, b.up, k); up = norm(add(up, t, -dot(up, t)));
  return { i, k, s: a.s + a.len * k, p: hermite(a, b, k), t, up, n: up, r: cross(t, up), d: 0, h: 0, kr: l(a.kr, b.kr), ku: l(a.ku, b.ku), tw: l(a.tw, b.tw), gap: a.gap, boost: a.boost, loop: a.loop, rampa: a.rampa , malla: a.malla};
}
// coordenadas de un punto respecto al circuito, buscando cerca del tramo i0: d = lateral (+ derecha), h = altura, n = normal del suelo
export function locate(tr, P, i0) {
  const { pts, N } = tr; let i = i0 | 0, a, b, x, y, z, g0, g1;
  for (let it = 0; it < 80; it++) {
    a = pts[i]; b = pts[(i + 1) % N];
    x = P[0] - b.p[0]; y = P[1] - b.p[1]; z = P[2] - b.p[2]; g1 = x * b.t[0] + y * b.t[1] + z * b.t[2];
    if (g1 > 0) { i = (i + 1) % N; continue; }
    x = P[0] - a.p[0]; y = P[1] - a.p[1]; z = P[2] - a.p[2]; g0 = x * a.t[0] + y * a.t[1] + z * a.t[2];
    if (g0 < 0) { i = (i - 1 + N) % N; if (it > 40) break; continue; }
    break;
  }
  const k = g0 / ((g0 - g1) || 1), q = marco(tr, i, k >= 0 ? Math.min(k, 1) : 0); // muy lejos de la pista puede no haber tramo exacto: vale el último mirado
  const dx = P[0] - q.p[0], dy = P[1] - q.p[1], dz = P[2] - q.p[2];
  q.d = dx * q.r[0] + dy * q.r[1] + dz * q.r[2]; q.h = dx * q.up[0] + dy * q.up[1] + dz * q.up[2];
  const e = -q.d * q.tw / Math.max(.4, 1 - q.kr * q.d);
  q.n = Math.abs(e) > 1e-5 ? norm([q.up[0] + q.t[0] * e, q.up[1] + q.t[1] * e, q.up[2] + q.t[2] * e]) : q.up;
  return q;
}
