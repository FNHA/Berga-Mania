// Mandos: PS4/PS5, Xbox y parecidos, teclado y pantalla táctil. Deja en `ent` el volante y los pedales, y devuelve lo que se ha pulsado.
export const ent = { steer: 0, gas: 0, brake: 0, digital: true, tope: .65, visto: false, sin: false, dedo: 0, girar: false, nombre: '', pad: null, m: null };
export const tactil = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
const cl = (x, a, b) => x < a ? a : x > b ? b : x, cola = [], teclas = {}, dedo = { x: 0, b: 0, a: 0 };
export const pon = e => cola.push(e);

// ---------- volante girando el teléfono ----------
// De la orientación sale hacia dónde queda «abajo» visto desde la pantalla: el ángulo del volante es cuánto se ha girado eso.
const gravedad = { x: 0, y: -1, z: 0, t: 0 }, RAD = Math.PI / 180; let escuchando = false;
export function orienta(e) { if (e.beta == null || e.gamma == null) return; const b = e.beta * RAD, g = e.gamma * RAD; gravedad.x = Math.cos(b) * Math.sin(g); gravedad.y = -Math.sin(b); gravedad.t = performance.now(); }
/** Ángulo del volante en grados (positivo a la derecha), o null si no hay sensor o el teléfono está tumbado. */
export function giroMovil() {
  if (!gravedad.t) return null; const a = ((screen.orientation?.angle ?? window.orientation ?? 0) + 360) % 360, { x, y } = gravedad, [r, u] = a === 90 ? [-y, x] : a === 270 ? [y, -x] : a === 180 ? [-x, -y] : [x, y];
  return Math.hypot(r, u) < .2 ? 0 : Math.atan2(r, -u) / RAD;
}
/** El iPhone solo deja leer el sensor si se pide desde un toque. */
export function pideSensor() {
  if (escuchando) return; const E = window.DeviceOrientationEvent; if (!E) return;
  const pon = () => { if (!escuchando) { escuchando = true; addEventListener('deviceorientation', orienta); } };
  if (E.requestPermission) E.requestPermission().then(r => { if (r === 'granted') pon(); }).catch(() => { }); else pon();
}
if (tactil) { addEventListener('click', pideSensor, true); addEventListener('touchend', pideSensor, true); }

// ---------- mando ----------
const val = (p, i) => { const b = p.buttons[i]; return b === undefined ? 0 : typeof b === 'number' ? b : b.value || (b.pressed ? 1 : 0); };
const eje = (p, i) => p.axes[i] || 0, visto = {}; // un gatillo que aún no se ha tocado marca 0 en vez de -1
const gat = (p, i, k) => { const a = eje(p, i), id = p.index + ':' + i; if (Math.abs(a) > .02) visto[id] = 1; return Math.max(val(p, k), visto[id] ? (a + 1) / 2 : 0); };
/** Traduce cualquier mando a los mismos nombres. Los de Sony sin traducir por el navegador llegan con otro orden de botones. */
export function traduce(p) {
  const sony = /054c|sony|playstation|dualshock|dualsense|^wireless controller/i.test(p.id || '');
  if (p.mapping !== 'standard' && sony && p.axes.length >= 10) { // Windows y Mac, tal cual sale del mando
    const h = eje(p, 9), n = h > 1.05 || h < -1.05 || h === 0 ? -1 : Math.round((h + 1) * 3.5), q = (...a) => a.includes(n) ? 1 : 0;
    return { x: eje(p, 0), y: eje(p, 1), gas: gat(p, 4, 7), freno: gat(p, 3, 6), equis: val(p, 1), o: val(p, 2), cuadrado: val(p, 0), triangulo: val(p, 3), l1: val(p, 4), r1: val(p, 5), opciones: val(p, 9), arriba: q(0, 1, 7), der: q(1, 2, 3), abajo: q(3, 4, 5), izq: q(5, 6, 7) };
  }
  if (p.mapping !== 'standard' && sony && p.axes.length >= 6) // Linux
    return { x: eje(p, 0), y: eje(p, 1), gas: gat(p, 5, 7), freno: gat(p, 2, 6), equis: val(p, 0), o: val(p, 1), cuadrado: val(p, 3), triangulo: val(p, 2), l1: val(p, 4), r1: val(p, 5), opciones: val(p, 9), arriba: eje(p, 7) < -.5 ? 1 : 0, abajo: eje(p, 7) > .5 ? 1 : 0, izq: eje(p, 6) < -.5 ? 1 : 0, der: eje(p, 6) > .5 ? 1 : 0 };
  return { x: eje(p, 0), y: eje(p, 1), gas: val(p, 7), freno: val(p, 6), equis: val(p, 0), o: val(p, 1), cuadrado: val(p, 2), triangulo: val(p, 3), l1: val(p, 4), r1: val(p, 5), opciones: val(p, 9), arriba: val(p, 12), abajo: val(p, 13), izq: val(p, 14), der: val(p, 15) };
}
const activo = m => Math.abs(m.x) > .3 || Math.abs(m.y) > .3 || m.gas > .2 || m.freno > .2 || m.equis || m.o || m.cuadrado || m.triangulo || m.opciones || m.arriba || m.abajo || m.izq || m.der || m.r1 || m.l1;
let elegido = -1; const antes = {}, rep = {};
function mandos() { if (ent.sin) return []; try { const l = navigator.getGamepads ? navigator.getGamepads() : [], o = []; for (const p of l) if (p && p.connected !== false && p.buttons.length > 5) o.push(p); return o; } catch { ent.sin = true; cola.push('sinmando'); return []; } }
const SUC = [['equis', 'ok'], ['o', 'o'], ['cuadrado', 'cuadrado'], ['triangulo', 'triangulo'], ['opciones', 'pausa'], ['r1', 'r1'], ['l1', 'l1']], DIR = ['arriba', 'abajo', 'izq', 'der'];

if (typeof addEventListener !== 'undefined') {
  addEventListener('gamepadconnected', e => { cola.push('conectado'); ent.nombre = e.gamepad.id; }); addEventListener('gamepaddisconnected', e => { if (e.gamepad.index === elegido) { elegido = -1; cola.push('desconectado'); } });
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') { if (e.code === 'Enter' || e.code === 'Escape') e.target.blur(); return; } if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.code; if (/^(Arrow|Space|Backspace|Tab$)/.test(k)) e.preventDefault(); if (!e.repeat) teclas[k] = 1;
    const s = { ArrowUp: 'arriba', ArrowDown: 'abajo', ArrowLeft: 'izq', ArrowRight: 'der', KeyW: 'arriba', KeyS: 'abajo', KeyA: 'izq', KeyD: 'der' }[k] || (!e.repeat && { Enter: 'enter', NumpadEnter: 'enter', Space: 'espacio', KeyR: 'reinicia', Delete: 'reinicia', Backspace: 'borra', Escape: 'escape', KeyP: 'pausa', KeyC: 'camara', KeyM: 'mudo', KeyF: 'pantalla', KeyQ: 'antes', KeyE: 'despues', KeyN: 'anade', KeyZ: 'deshace' }[k]); if (s) cola.push(s);
  });
  addEventListener('keyup', e => { teclas[e.code] = 0; }); addEventListener('blur', () => { for (const k in teclas) teclas[k] = 0; });
}

/** Volante táctil: a fondo a 54 px del centro; el freno suelta el gas. */
export function tacto(vol, pomo, freno, acel, primero) {
  let id = null; const mueve = e => { const r = vol.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2; dedo.x = Math.abs(x) < 8 ? 0 : cl(Math.sign(x) * (Math.abs(x) - 8) / (48 * ent.tope), -1, 1); pomo.style.transform = `translateX(${cl(x, -r.width * .34, r.width * .34)}px)`; vol.classList.add('on'); }, suelta = e => { if (e.pointerId !== id) return; id = null; dedo.x = 0; pomo.style.transform = ''; vol.classList.remove('on'); }, FIN = ['pointerup', 'pointercancel', 'lostpointercapture'];
  vol.addEventListener('pointerdown', e => { e.preventDefault(); id = e.pointerId; vol.setPointerCapture(id); primero(); mueve(e); }); vol.addEventListener('pointermove', e => { if (e.pointerId === id) mueve(e); }); for (const ev of FIN) vol.addEventListener(ev, suelta);
  freno.addEventListener('pointerdown', e => { e.preventDefault(); freno.setPointerCapture(e.pointerId); dedo.b = 1; freno.classList.add('on'); }); for (const ev of FIN) freno.addEventListener(ev, () => { dedo.b = 0; freno.classList.remove('on'); });
  acel.addEventListener('pointerdown', e => { e.preventDefault(); acel.setPointerCapture(e.pointerId); dedo.a = 1; acel.classList.add('on'); primero(); }); for (const ev of FIN) acel.addEventListener(ev, () => { dedo.a = 0; acel.classList.remove('on'); });
}

const T = (a, b) => teclas[a] || teclas[b] ? 1 : 0;
// ---------- el teléfono como mando de la tele ----------
const lejos = { g: 0, f: 0, a: null, t: 0 }, pulsadas = new Map();
/** Lo que llega de un teléfono: pedales y ángulo (`g`, `f`, `a`) y las veces que se ha pulsado cada botón (`b`), que así no se pierde ninguna. */
export function remoto(m, quien) {
  if (m.b) { const P = pulsadas.get(quien) || {}; for (const [k, v] of Object.entries(m.b)) { if (BOTONES.includes(k) && v > (P[k] || 0)) cola.push(k); P[k] = v; } pulsadas.set(quien, P); }
  if (m.k !== 'pedal') return; const activo = m.g || m.f || Math.abs(m.a || 0) > 4; if (!activo && lejos.quien && lejos.quien !== quien && performance.now() - lejos.t < 800) return; // con varios, manda el que está tocando
  lejos.g = m.g ? 1 : 0; lejos.f = m.f ? 1 : 0; lejos.a = typeof m.a === 'number' ? cl(m.a, -180, 180) : null; lejos.quien = quien; lejos.t = performance.now();
}
const BOTONES = ['reinicia', 'pausa', 'ok', 'o', 'arriba', 'abajo', 'izq', 'der'];
/** Ángulo del teléfono convertido en volante, según el giro elegido. */
const deGrados = g => { const a = Math.abs(g), tope = cl(52 * ent.tope, 24, 45); return a > 2.5 ? Math.sign(g) * Math.min(1, (a - 2.5) / (tope - 2.5)) : 0; };
/** Lee todo una vez por cuadro. Devuelve la lista de cosas pulsadas desde la última vez. */
export function lee(dt) {
  let st = T('ArrowRight', 'KeyD') - T('ArrowLeft', 'KeyA'), dig = true, gas = T('ArrowUp', 'KeyW'), fr = Math.max(T('ArrowDown', 'KeyS'), T('Space'), dedo.b); // girando el móvil se acelera con su botón; con el volante de dedo, el gas va solo
  const grados = tactil && !ent.dedo ? giroMovil() : null, girar = grados !== null; if (girar !== ent.girar) { ent.girar = girar; document.documentElement.classList.toggle('girar', girar); }
  if (girar) { const v = deGrados(grados); if (v) { st = v; dig = false; } gas = Math.max(gas, dedo.a); }
  else { if (dedo.x) { st = dedo.x; dig = false; } if (tactil && !gas) gas = dedo.b ? 0 : 1; }
  const L = mandos(); let p = null, m = null; ent.pad = ent.m = null;
  if (L.length) { // manda el último que se haya tocado
    for (const q of L) { const t = traduce(q); if (activo(t) && (elegido < 0 || q.index !== elegido && !L.some(z => z.index === elegido && activo(traduce(z))))) elegido = q.index; if (q.index === elegido) { p = q; m = t; } } if (!m) { p = L[0]; m = traduce(p); }
    ent.pad = p; ent.m = m; ent.nombre = p.id; if (activo(m)) ent.visto = true;
    const Z = .07, a = Math.abs(m.x); if (a > Z) { st = Math.sign(m.x) * Math.min(1, (a - Z) / (ent.tope - Z)); dig = false; } if (m.izq || m.der) { st = (m.der ? 1 : 0) - (m.izq ? 1 : 0); dig = true; }
    const pi = x => x < .06 ? 0 : Math.min(1, (x - .06) / .7), g = pi(m.gas), f = pi(m.freno); if (tactil && (g || f || a > Z)) gas = 0; gas = Math.max(gas, g); fr = Math.max(fr, f);
    const A = antes[p.index] ||= {}; for (const [b, s] of SUC) { const v = m[b] > .5; if (v && !A[b]) cola.push(s); A[b] = v; }
    // cruceta y palanca para los menús, con repetición al mantener
    const d = { arriba: m.arriba || m.y < -.6, abajo: m.abajo || m.y > .6, izq: m.izq || m.x < -.6, der: m.der || m.x > .6 }; for (const k of DIR) { if (!d[k]) { rep[k] = 0; continue; } const r = rep[k] || 0; if (!r) { cola.push(k); rep[k] = .42; } else if ((rep[k] = r - Math.min(dt, .04)) <= 0) { /* un tirón de la imagen no cuenta como dejarla pulsada */ cola.push(k); rep[k] = .11; } }
  }
  // el teléfono que hace de mando: si no dice nada en medio segundo, se sueltan los pedales
  if (performance.now() - lejos.t < 500) { const v = lejos.a === null ? 0 : deGrados(lejos.a); if (v && !st) { st = v; dig = false; } gas = Math.max(gas, lejos.g); fr = Math.max(fr, lejos.f); }
  ent.steer = cl(st, -1, 1); ent.gas = cl(gas, 0, 1); ent.brake = cl(fr, 0, 1); ent.digital = dig; return cola.length ? cola.splice(0) : NADA;
}
const NADA = [];
export function vibra(k, ms) { try { ent.pad?.vibrationActuator?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: cl(k, 0, 1), weakMagnitude: cl(k * .7, 0, 1) })?.catch?.(() => { }); } catch { /* sin vibración */ } }
export const esPS = () => /054c|sony|playstation|dualshock|dualsense|wireless controller/i.test(ent.nombre), esXbox = () => /045e|xbox|xinput/i.test(ent.nombre);
