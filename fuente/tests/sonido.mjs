// toca una vuelta entera fuera de tiempo real y mide el resultado: volumen, saturación, silencios y brillo
const { chromium } = await import(process.env.PW || 'playwright'); import fs from 'fs'; import { execSync } from 'child_process';
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] }), p = await b.newPage({ viewport: { width: 320, height: 180 } }), errs = [];
p.on('pageerror', e => errs.push(e.message)); await p.goto('file:///home/claude/gasolina/dist/index.html'); await p.waitForFunction(() => window.__ca?.state === 'menu' && __ca.tr, null, { timeout: 90000 }); fs.mkdirSync('/tmp/son', { recursive: true });
const r = await p.evaluate(async SOLO => {
  const A = __ca.A; __ca.stop(); __ca.quality('baja'); __ca.prisa(); __ca.cfg.modo = 'fijos'; __ca.cfg.circ = 0; __ca.cfg.names = ['Ana']; await __ca.mapaFijo(0); A.reg.l = []; __ca.action('start'); await new Promise(r => setTimeout(r, 200)); __ca.run(.1, false); __ca.action('turno'); __ca.action('go'); A.reg.t = 0; A.reg.l.length = 0; __ca.manda({ gas: 1 }); __ca.auto(true); __ca.run(2.42, false);
  __ca.run(34, false); const L = A.reg.l; A.reg.l = null; const dur = 37, fs = 44100, O = new OfflineAudioContext(1, dur * fs, fs); O.resume = O.resume.bind(O); const real = window.AudioContext;
  window.AudioContext = function () { return O; }; A.unlock(); window.AudioContext = real; for (let i = 0; i < 200 && !A._estado().listo; i++) await new Promise(r => setTimeout(r, 50)); if (!A._estado().listo) return { mal: 'no se decodifica' }; for (let i = 0; i < 200 && !A._estado().musica; i++) await new Promise(r => setTimeout(r, 50)); if (!A._estado().musica) return { mal: 'no llega la música' };
  const q = 128 / fs, cu = new Map(); for (const x of L) { const t = Math.floor(x[0] / q) * q; if (t > 0 && t < dur - .1) (cu.get(t) || cu.set(t, []).get(t)).push(x); }
  for (const [t, xs] of cu) O.suspend(t).then(() => { for (const [, n, ...a] of xs) { if (SOLO && !SOLO.includes(n)) continue; A[n](...a); } O.resume(); });
  const buf = await O.startRendering(), d = buf.getChannelData(0), o = new Int16Array(d.length); for (let i = 0; i < d.length; i++) o[i] = Math.max(-1, Math.min(1, d[i])) * 32767; let s = ''; const u = new Uint8Array(o.buffer); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768));
  return { n: L.length, tipos: [...new Set(L.map(x => x[1]))].join(), b64: btoa(s), pico: Math.max(...Array.from({ length: d.length / 64 | 0 }, (_, i) => Math.abs(d[i * 64]))) };
}, process.env.SOLO ? process.env.SOLO.split(',') : null);
await b.close(); if (r.mal) { console.log('❌', r.mal, errs); process.exit(1); }
fs.writeFileSync('/tmp/son/vuelta.s16', Buffer.from(r.b64, 'base64')); console.log('órdenes', r.n, r.tipos, 'pico', r.pico.toFixed(2), 'errores', errs);
execSync('ffmpeg -v error -y -f s16le -ar 44100 -ac 1 -i /tmp/son/vuelta.s16 -lavfi showspectrumpic=s=1500x480:legend=0:scale=log:fscale=log:drange=80 /tmp/son/vuelta.png');
console.log(execSync(`python3 -c "
import numpy as np
x=np.fromfile('/tmp/son/vuelta.s16',np.int16)/32768; fs=44100
r=[np.sqrt(np.mean(x[i*fs:(i+1)*fs]**2)) for i in range(37)]
print('volumen por segundo', ' '.join('%.2f'%v for v in r)); print('saturadas %.4f%%'%(100*np.mean(np.abs(x)>.985)))"`).toString());
