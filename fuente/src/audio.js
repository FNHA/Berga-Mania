// Sonido: motor por bucles (cada uno a su régimen, con y sin gas), neumáticos, viento, muros, golpes y avisos.
let ac, master, sala, muted = false, volM = 1, volE = 1, buf, idx, listo = false, M = null;
const gain = (v, to = master) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g; };
const osc = (type, f, to) => { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); o.start(); return o; };
let noiseBuf;
function noise(rate = 1) { const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.playbackRate.value = rate; s.start(0, Math.random()); return s; }
const filtro = (t, f, q, to) => { const b = ac.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
export const creditos = ' Neumáticos y golpes: grabaciones libres (CC0) de Landeplage y Kenney; motor y música, hechos para el juego.';
// para las pruebas: apuntar las órdenes de sonido en vez de tocarlas
export const reg = { l: null, t: 0 }; const anota = (n, ...a) => reg.l ? (reg.l.push([reg.t, n, ...a]), true) : false;
export function unlock() {
  if (reg.l) return;
  if (ac) { if (ac.state !== 'running') ac.resume(); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = new C({ latencyHint: 'interactive' }); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .16; comp.connect(ac.destination);
  master = gain(muted ? 0 : .8 * volE, comp); sala = gain(muted ? 0 : .8, comp); // efectos y música, por separado
  noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  pideMusica(); const S = window.SONIDO; if (S) { idx = S.i; const b = Uint8Array.from(atob(S.d), c => c.charCodeAt(0)).buffer; new Promise((si, no) => { const p = ac.decodeAudioData(b, si, no); p?.then?.(si, no); }).then(x => { buf = x; monta(); }).catch(() => { }); }
}
const bucle = (k, to) => { const s = ac.createBufferSource(), [o, l] = idx[k]; s.buffer = buf; s.loop = true; s.loopStart = o; s.loopEnd = o + l; s.connect(to); s.start(0, o + Math.random() * l); return s; };
function monta() {
  const sal = gain(0), tono = filtro('lowpass', 9000, .3, sal), caja = filtro('peaking', 180, .8, tono); caja.gain.value = 3; M = { sal, tono, on: [], off: [], rpm: 1300, gas: 0 };
  for (const k in idx) if (/^[ab]\d/.test(k)) { const g = gain(0, caja); (k[0] === 'a' ? M.on : M.off).push({ r: +k.slice(1), g, s: bucle(k, g) }); }
  M.on.sort((a, b) => a.r - b.r); M.off.sort((a, b) => a.r - b.r);
  M.goma = gain(0); M.gomaF = filtro('bandpass', 1300, .5, M.goma); M.gomaS = bucle('goma', M.gomaF); M.gomaS.connect(M.goma);
  M.viento = gain(0); noise(.5).connect(M.vientoF = filtro('bandpass', 500, .5, M.viento));
  M.muro = gain(0); { const f = filtro('bandpass', 1900, .7, M.muro); noise(.8).connect(f); const f2 = filtro('bandpass', 620, 2.5, M.muro); noise(.33).connect(f2); }
  M.tierra = gain(0); noise(.6).connect(filtro('bandpass', 720, .5, M.tierra)); M.hielo = gain(0); noise(1.1).connect(filtro('highpass', 3200, .7, M.hielo));
  M.rodar = gain(0); noise(.22).connect(filtro('lowpass', 260, .4, M.rodar));
  M.adoq = gain(0); { const am = gain(.5, M.adoq); noise(.3).connect(filtro('bandpass', 190, .6, am)); M.adoqO = osc('triangle', 30, gain(.5, am.gain)); } listo = true; // el traqueteo del adoquín: un golpe por piedra
}
const cl = (x, a, b) => x < a ? a : x > b ? b : x;
export function engine(e) {
  if (anota('engine', e) || !listo) return; const t = ac.currentTime, pon = (p, v, k = .04) => p.setTargetAtTime(v, t, k);
  if (!e) { pon(M.sal.gain, 0, .09); for (const g of [M.goma, M.viento, M.muro, M.rodar, M.adoq, M.tierra, M.hielo]) pon(g.gain, 0, .06); return; }
  const en = e.parado ? (e.gas ? .62 + .05 * Math.sin(t * 31) : .05) : cl(e.rpm || 0, 0, 1); let rpm = 1300 + en * 7600; if (e.v < 3 && !e.parado) rpm = Math.max(rpm, 1300 + 2600 * e.gas);
  M.rpm += (rpm - M.rpm) * .35; M.gas += ((e.cambio > 0 ? .12 : e.gas) - M.gas) * .3; rpm = M.rpm;
  for (const [L, w] of [[M.on, Math.sqrt(M.gas)], [M.off, Math.sqrt(1 - M.gas) * .75]]) for (let i = 0; i < L.length; i++) {
    const a = L[i], b = L[i + 1], z = L[i - 1]; let k = 0; if (rpm >= a.r && (!b || rpm < b.r)) k = b ? Math.cos((rpm - a.r) / (b.r - a.r) * Math.PI / 2) : 1; else if (rpm < a.r && (!z || rpm >= z.r)) k = z ? Math.sin((rpm - z.r) / (a.r - z.r) * Math.PI / 2) : 1;
    pon(a.g.gain, k * w, .025); pon(a.s.playbackRate, cl(rpm / a.r, .5, 2), .025);
  }
  const vo = e.vol ?? 1; pon(M.sal.gain, (.34 + .22 * M.gas + .08 * rpm / 9000) * vo); pon(M.tono.frequency, 3200 + 7000 * M.gas);
  const c = e.sup ? 0 : cl(e.chirria || 0, 0, 1); pon(M.goma.gain, c > .12 ? .16 + .36 * c : 0, .05); pon(M.gomaS.playbackRate, .82 + .16 * c + .12 * cl(e.v / 80, 0, 1), .08);
  const v = cl(e.v / 95, 0, 1.2); pon(M.viento.gain, (v * v * .30 + (e.aire ? .06 : 0)) * vo, .1); pon(M.vientoF.frequency, 350 + 900 * v, .1); pon(M.rodar.gain, e.aire ? 0 : v * .30 * vo + (e.borde ? .30 * (.55 + .45 * Math.sign(Math.sin(t * cl(e.v, 12, 60) * 1.7))) : 0), e.borde ? .012 : .06);
  pon(M.adoq.gain, e.aire ? 0 : (e.adoq || 0) * cl(e.v / 14, 0, 1) * .40 * vo, .05); pon(M.adoqO.frequency, cl(e.v / .36, 10, 95), .05);
  const rueda = e.aire ? 0 : cl(e.v / 25, 0, 1) * (.6 + .5 * cl(e.chirria || 0, 0, 1)) * vo; pon(M.tierra.gain, e.sup === 1 ? .34 * rueda : 0, .06); pon(M.hielo.gain, e.sup === 2 ? .13 * rueda : 0, .06);
  pon(M.muro.gain, e.raspa > .5 && e.v > 5 ? .28 + .25 * v : 0, .03);
}
const una = (k, vol, rate = 1) => { if (!listo) return; const s = ac.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate; s.connect(gain(vol)); s.start(0, idx[k][0], idx[k][1]); };
export const golpe = k => { if (anota('golpe', k)) return; una('golpe', .5 + .7 * k, 1.15 - .4 * k); burst(700, .18, .25 * k, 200); };
export const cae = k => { if (anota('cae', k)) return; una('golpe', .35 + .6 * k, .62); burst(140, .22, .32 * k, 60); };
export const chof = k => { if (anota('chof', k)) return; burst(1500, .9, .5 * k, 260); burst(420, .5, .55 * k, 90); burst(3200, .35, .2 * k, 900); };
export const fuera = () => { if (anota('fuera') || !ac) return; const t = ac.currentTime, g = gain(0), o = osc('triangle', 620, g); g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + .7); o.frequency.exponentialRampToValueAtTime(150, t + .65); o.stop(t + .75); };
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
export const pasa = () => beep(620, .05, 'triangle', .10), elige = () => { beep(520, .06, 'triangle', .14); beep(780, .09, 'triangle', .14, .05); };
export const reinicia = () => { if (!anota('reinicia')) burst(1800, .16, .22, 420); };
export const tic = i => { if (anota('tic', i)) return; const n = [0, 2, 4, 7, 9][i % 5] + 12 * Math.floor(i / 5 % 2), f = 294 * Math.pow(2, n / 12); beep(f, .16, 'triangle', .20); beep(f * 2, .08, 'square', .035); burst(240, .12, .30, 90); };
export const remate = () => { [294, 370, 440, 587].forEach((f, i) => beep(f, .5, 'triangle', .16, i * .05)); burst(160, .3, .35, 60); };
export const control = (n, bien) => { const f = 587 * Math.pow(2, n * 2 / 12); beep(f, .10, 'triangle', .22); beep(f * (bien ? 1.5 : .75), .20, 'triangle', .22, .09); };
export const adelanta = () => [587, 740, 988].forEach((f, i) => beep(f, .22, 'triangle', .24, i * .08));
export const llega = () => { beep(523, .16, 'triangle', .22); beep(440, .26, 'triangle', .20, .13); };
export const victoria = () => fanfare();
export const fanfare = () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .35, 'triangle', .25, i * .11));
// ---------- música: cuatro capas en bucle a la vez; la velocidad las va sumando y abre el filtro ----------
let MU = null, pedida = false, musOn = true, musT = 0; const suave = (a, b, x) => { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
function pideMusica() { if (window.MUSICA) return montaMusica(); if (pedida || !window.MUSICA_URL) return; pedida = true; const s = document.createElement('script'); s.src = window.MUSICA_URL; s.onload = () => montaMusica(); document.head.append(s); }
async function montaMusica() {
  if (MU || !ac) return; const yo = ac, m = window.MUSICA, bus = gain(0, sala), f = filtro('lowpass', 500, .7, bus); MU = { bus, f, g: {}, listo: false };
  try { const L = await Promise.all(Object.entries(m.c).map(async ([k, c]) => { const b = Uint8Array.from(atob(c.d), x => x.charCodeAt(0)).buffer; return [k, c.l, await new Promise((si, no) => { const p = yo.decodeAudioData(b, si, no); p?.then?.(si, no); })]; })); const t = yo.currentTime + .08; for (const [k, l, b] of L) { const s = yo.createBufferSource(), g = gain(0, f); s.buffer = b; s.loop = true; s.loopStart = m.m; s.loopEnd = m.m + l; s.connect(g); s.start(t, m.m); MU.g[k] = g; } MU.listo = true; window.MUSICA = null; } catch { MU = { listo: false }; }
}
export function musica(on) { musOn = on; musT = 0; }
/** e: estado del juego, v velocidad (m/s), turbo, paused, avance de la obra (0..1), delante (vas por delante del tiempo a batir) */
export function ambiente(e) {
  if (anota('ambiente', { ...e }) || !MU?.listo) return; const t = ac.currentTime; if (t - musT < .06) return; musT = t; let ba = 0, bj = 0, ac2 = 0, me = 0, fc = 900, vol = .20; const k = e.v / 91;
  if (e.state === 'run') { ba = .95; bj = suave(.03, .30, k); ac2 = suave(.28, .66, k) * .85; me = suave(.60, .86, k) * (e.delante ? 1 : .55); fc = 420 * Math.pow(42, suave(0, .5, k)); vol = .25 + .05 * e.turbo; }
  else if (e.state === 'result') { ba = .95; bj = 1; ac2 = .9; me = e.delante ? 1 : 0; fc = e.delante ? 16000 : 900; vol = .26; }
  else if (e.state === 'count') { bj = .5; ac2 = .7; fc = 700; vol = .20; } else if (e.state === 'obra') { ba = suave(.05, .25, e.obra); bj = suave(.3, .5, e.obra); ac2 = .8; fc = 700 * Math.pow(18, e.obra); vol = .25; }
  else if (e.state === 'final') { ba = .9; bj = 1; ac2 = .9; me = 1; fc = 16000; vol = .26; } else if (e.state === 'menu') { bj = .55; ac2 = .95; fc = 2200; vol = .22; } else { bj = .5; ac2 = .8; fc = 1100; vol = .20; }
  if (e.paused) { vol *= .45; fc = 500; } vol *= volM; if (!e.on || !musOn) vol = 0; const p = (x, v, c) => x.setTargetAtTime(v, t, c), r = e.state === 'run' ? .22 : .5; p(MU.g.bateria.gain, ba, .08); p(MU.g.bajo.gain, bj, r); p(MU.g.acordes.gain, ac2, r); p(MU.g.melodia.gain, me, r); p(MU.f.frequency, cl(fc, 80, 18000), e.state === 'run' ? .12 : .35); p(MU.bus.gain, vol, .25);
}
export function toggleMute() { muted = !muted; if (master) { master.gain.value = muted ? 0 : .8 * volE; sala.gain.value = muted ? 0 : .8; } return muted; }
/** Volumen de la música y del resto, de 0 a 1,5. */
export function volumen(m, e) { volM = m; volE = e; musT = 0; if (master && !muted) master.gain.value = .8 * e; }
export const _estado = () => ({ ac: ac?.state, listo, rpm: M?.rpm, musica: !!MU?.listo });
