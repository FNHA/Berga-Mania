// Sonido: motor por bucles (cada uno a su régimen, con y sin gas), neumáticos, viento, muros, golpes y avisos.
let ac, master, muted = false, buf, idx, listo = false, M = null;
const gain = (v, to = master) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g; };
const osc = (type, f, to) => { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); o.start(); return o; };
let noiseBuf;
function noise(rate = 1) { const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.playbackRate.value = rate; s.start(0, Math.random()); return s; }
const filtro = (t, f, q, to) => { const b = ac.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
export const creditos = ' Neumáticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor sintetizado para el juego.';
// para las pruebas: apuntar las órdenes de sonido en vez de tocarlas
export const reg = { l: null, t: 0 }; const anota = (n, ...a) => reg.l ? (reg.l.push([reg.t, n, ...a]), true) : false;
export function unlock() {
  if (reg.l) return;
  if (ac) { if (ac.state !== 'running') ac.resume(); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = new C({ latencyHint: 'interactive' }); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .16; comp.connect(ac.destination);
  master = gain(muted ? 0 : .8, comp);
  noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const S = window.SONIDO; if (S) { idx = S.i; const b = Uint8Array.from(atob(S.d), c => c.charCodeAt(0)).buffer; new Promise((si, no) => { const p = ac.decodeAudioData(b, si, no); p?.then?.(si, no); }).then(x => { buf = x; monta(); }).catch(() => { }); }
}
const bucle = (k, to) => { const s = ac.createBufferSource(), [o, l] = idx[k]; s.buffer = buf; s.loop = true; s.loopStart = o; s.loopEnd = o + l; s.connect(to); s.start(0, o + Math.random() * l); return s; };
function monta() {
  const sal = gain(0), tono = filtro('lowpass', 9000, .3, sal), caja = filtro('peaking', 180, .8, tono); caja.gain.value = 3; M = { sal, tono, on: [], off: [], rpm: 1300, gas: 0 };
  for (const k in idx) if (/^[ab]\d/.test(k)) { const g = gain(0, caja); (k[0] === 'a' ? M.on : M.off).push({ r: +k.slice(1), g, s: bucle(k, g) }); }
  M.on.sort((a, b) => a.r - b.r); M.off.sort((a, b) => a.r - b.r);
  M.goma = gain(0); M.gomaF = filtro('bandpass', 1300, .5, M.goma); M.gomaS = bucle('goma', M.gomaF); M.gomaS.connect(M.goma);
  M.viento = gain(0); noise(.5).connect(M.vientoF = filtro('bandpass', 500, .5, M.viento));
  M.muro = gain(0); { const f = filtro('bandpass', 1900, .7, M.muro); noise(.8).connect(f); const f2 = filtro('bandpass', 620, 2.5, M.muro); noise(.33).connect(f2); }
  M.rodar = gain(0); noise(.22).connect(filtro('lowpass', 260, .4, M.rodar)); listo = true;
}
const TOPE = [0, 15, 26, 38, 51, 65, 80, 104], cl = (x, a, b) => x < a ? a : x > b ? b : x;
export function engine(e) {
  if (anota('engine', e) || !listo) return; const t = ac.currentTime, pon = (p, v, k = .04) => p.setTargetAtTime(v, t, k);
  if (!e) { pon(M.sal.gain, 0, .09); for (const g of [M.goma, M.viento, M.muro, M.rodar]) pon(g.gain, 0, .06); return; }
  const g = cl(e.marcha, 1, 7), en = e.parado ? (e.gas ? .62 + .05 * Math.sin(t * 31) : .05) : cl(e.v / TOPE[g], 0, 1.12); let rpm = 1300 + (e.parado || g > 1 ? 1 : cl(e.v / 6, .75, 1)) * en * 7250; if (e.aire && e.gas) rpm = Math.min(8900, rpm * 1.12); if (e.marcha === 1 && !e.parado) rpm = Math.max(rpm, e.gas ? 4200 : 1300);
  M.rpm += (rpm - M.rpm) * .35; M.gas += ((e.cambio > 0 ? .12 : e.gas) - M.gas) * .3; rpm = M.rpm;
  for (const [L, w] of [[M.on, Math.sqrt(M.gas)], [M.off, Math.sqrt(1 - M.gas) * .75]]) for (let i = 0; i < L.length; i++) {
    const a = L[i], b = L[i + 1], z = L[i - 1]; let k = 0; if (rpm >= a.r && (!b || rpm < b.r)) k = b ? Math.cos((rpm - a.r) / (b.r - a.r) * Math.PI / 2) : 1; else if (rpm < a.r && (!z || rpm >= z.r)) k = z ? Math.sin((rpm - z.r) / (a.r - z.r) * Math.PI / 2) : 1;
    pon(a.g.gain, k * w, .025); pon(a.s.playbackRate, cl(rpm / a.r, .5, 2), .025);
  }
  pon(M.sal.gain, .34 + .22 * M.gas + .08 * rpm / 9000); pon(M.tono.frequency, 3200 + 7000 * M.gas);
  const c = cl(e.chirria || 0, 0, 1); pon(M.goma.gain, c > .12 ? .16 + .36 * c : 0, .05); pon(M.gomaS.playbackRate, .82 + .16 * c + .12 * cl(e.v / 80, 0, 1), .08);
  const v = cl(e.v / 95, 0, 1.2); pon(M.viento.gain, v * v * .30 + (e.aire ? .06 : 0), .1); pon(M.vientoF.frequency, 350 + 900 * v, .1); pon(M.rodar.gain, e.aire ? 0 : v * .30, .06);
  pon(M.muro.gain, e.raspa > .5 && e.v > 5 ? .28 + .25 * v : 0, .03);
}
const una = (k, vol, rate = 1) => { if (!listo) return; const s = ac.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate; s.connect(gain(vol)); s.start(0, idx[k][0], idx[k][1]); };
export const golpe = k => { if (anota('golpe', k)) return; una('golpe', .5 + .7 * k, 1.15 - .4 * k); burst(700, .18, .25 * k, 200); };
export const cae = k => { if (anota('cae', k)) return; una('golpe', .35 + .6 * k, .62); burst(140, .22, .32 * k, 60); };
export const cambia = () => { if (!anota('cambia')) burst(260, .09, .16, 900); };
export const turbo = () => { if (anota('turbo')) return; burst(420, 1.0, .42, 3600); if (ac) { const t = ac.currentTime, g = gain(0), o = osc('sawtooth', 90, filtro('lowpass', 900, 2, g)); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .06); g.gain.exponentialRampToValueAtTime(.001, t + .8); o.frequency.exponentialRampToValueAtTime(320, t + .5); o.stop(t + .9); } };
export function beep(f = 660, dur = .15, type = 'square', vol = .18, delay = 0) {
  if (anota('beep', f, dur, type, vol, delay) || !ac) return;
  const t = ac.currentTime + delay, g = gain(0), o = osc(type, f, g);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.stop(t + dur + .05);
}
export function burst(freq, dur, vol, sweep = 0) {
  if (!ac) return;
  const t = ac.currentTime, g = gain(vol), f = filtro('bandpass', freq, 1, g), s = noise(); if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur);
  s.connect(f); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.stop(t + dur + .05);
}
export const fanfare = () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .35, 'triangle', .25, i * .11));
export function toggleMute() { muted = !muted; if (master) master.gain.value = muted ? 0 : .8; return muted; }
export const _estado = () => ({ ac: ac?.state, listo, rpm: M?.rpm });
