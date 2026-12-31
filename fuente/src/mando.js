// El teléfono como mando: se gira como un volante y manda gas, freno y botones a la tele.
import { giroMovil, pideSensor } from './entrada.js';
import { movil } from './enlace.js';
const $ = s => document.querySelector(s), ped = { gas: 0, freno: 0 }, b = {}; let E = null, ultimo = '';
const m = location.hash.slice(1).match(/^([a-z0-9]{6,20})\.([\w-]{20,30})$/);
const manda = ya => { if (!E) return; const a = giroMovil(), o = { k: 'pedal', g: ped.gas, f: ped.freno, a: a === null ? null : Math.round(a * 10) / 10, b, ya }; E.envia(o); $('#aguja i').style.transform = `translateX(${Math.max(-1, Math.min(1, (a || 0) / 40)) * 15}vw)`; };
function via() { const v = E?.via; $('#via').textContent = !v ? 'Buscando la tele…' : (v === 'directo' ? '🟢 Conexión directa' : '🟡 Por internet, con algo de retraso') + (giroMovil() === null ? ' · toca la pantalla para activar el giro' : ''); }
function entera() { pideSensor(); if (!document.fullscreenElement) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape')).catch(() => { }); navigator.wakeLock?.request('screen').catch(() => { }); }
const pulsa = (e, baja, sube) => { e.addEventListener('pointerdown', v => { v.preventDefault(); try { e.setPointerCapture(v.pointerId); } catch { } e.classList.add('on'); pideSensor(); baja(); manda(true); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) e.addEventListener(t, () => { if (!e.classList.contains('on')) return; e.classList.remove('on'); sube?.(); manda(true); }); };
for (const k of ['gas', 'freno']) pulsa($('#' + k), () => { ped[k] = 1; navigator.vibrate?.(8); }, () => { ped[k] = 0; });
for (const e of document.querySelectorAll('[data-b],#reinicia,#pausa')) { const k = e.dataset.b || e.id; pulsa(e, () => { b[k] = (b[k] || 0) + 1; navigator.vibrate?.(12); }); }
$('#pantalla').addEventListener('click', entera); addEventListener('click', pideSensor); addEventListener('touchend', pideSensor); addEventListener('contextmenu', e => e.preventDefault());
if (!m) { $('#via').textContent = 'Abre esta página escaneando el código de la tele.'; } else {
  movil({ id: m[1], k: m[2] }, x => { if (x.k !== 'turno') return; const s = JSON.stringify(x); if (s === ultimo) return; ultimo = s; $('#quien').textContent = x.nombre ? (x.corre ? '' : 'Le toca a ') + x.nombre : 'Berga-Mania'; $('#quien').style.color = x.color || '#fff'; if (x.nombre && !x.corre) navigator.vibrate?.(60); }, via)
    .then(e => { E = e; setInterval(() => manda(), 33); setInterval(via, 700); }).catch(() => { $('#via').textContent = 'Este navegador no puede conectarse.'; });
}
