import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { buildTrack, sampleAt, locate, LAYOUT, HALF } from './track.js';
import * as F from './phys.js';
import { buildWorld } from './world.js';
import { makeCar, makeGhost, HC } from './car.js';
import { makeFx } from './fx.js';
import * as A from './audio.js';
import casa from './casa.json';

const $ = s => document.querySelector(s);
const touch = matchMedia('(pointer: coarse)').matches;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
const fmt = t => t == null ? '--.--' : t.toFixed(2);
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const COLORS = ['#d4001c', '#0a4dff', '#ffc000', '#12b83a', '#7a1fe0', '#ff5a00', '#00b8c4', '#f0308c'];
const CLARO = ['#ff4a5e', '#5a90ff', '#ffc933', '#3ddc64', '#b07aff', '#ff8a3d', '#2fe0ea', '#ff6fb4'];
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k;

const cfg = Object.assign({ names: ['Jugador 1', 'Jugador 2'], fuel: 120, quality: 'auto' }, load('ca.cfg', null) || (o => o ? { names: o.names, fuel: o.fuel } : {})(load('ul.cfg', null)));
const tr = buildTrack();
// el récord vale solo para este circuito con esta física
const VER = (document.querySelector('script[src*="juego."]')?.getAttribute('src').match(/juego\.([0-9a-f]{8})\.js/) || [])[1] || '';
const FIRMA = 'ca.record.' + (() => { let h = 7; for (const c of JSON.stringify([LAYOUT, F.P])) h = (h * 31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); })();
let record = load(FIRMA, null); // {t, name, ghost, cp}
const rival = () => record || casa; // sin récord todavía, se corre contra el coche de la casa

// ---------- gráficos ----------
const renderer = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const world = buildWorld(renderer, tr), scene = world.scene;
const camera = new THREE.PerspectiveCamera(70, 1, .5, 6000);
const car = makeCar(); scene.add(car.root);
const ghost = makeGhost(); ghost.root.visible = false; scene.add(ghost.root);
const fx = makeFx(scene);

const SpeedShader = {
  uniforms: { tDiffuse: { value: null }, amt: { value: 0 }, time: { value: 0 }, boost: { value: 0 } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float amt,time,boost;varying vec2 v;
  float h(float n){return fract(sin(n*91.3458)*47453.5453);}
  void main(){vec2 d=v-vec2(.5,.46);float r=length(d);float k=amt*smoothstep(.16,.72,r)*.055;
  vec3 c=vec3(0.);for(int i=0;i<10;i++){float s=1.-k*float(i)/9.;c+=texture2D(tDiffuse,vec2(.5,.46)+d*s).rgb;}c/=10.;
  float a=atan(d.y,d.x)*38.;float id=floor(a);float line=step(.86,h(id+floor(time*18.)))*smoothstep(.5,.0,abs(fract(a)-.5))*smoothstep(.3,.66,r);
  c+=vec3(.7,.85,1.)*line*boost*.55;c*=1.-.32*smoothstep(.38,.85,r);gl_FragColor=vec4(c,1.);}`
};
let composer, bloom, speedPass, nivel = 0, escala = 1;
// calidad: 3 ultra, 2 alta, 1 media, 0 ligera; en automático baja sola si el dispositivo no llega
const NIVEL = { ultra: 3, alta: 2, baja: 0 };
function setQuality(n) {
  nivel = n ?? (cfg.quality === 'auto' ? load('ca.nivel', touch ? 2 : 3) : NIVEL[cfg.quality] ?? 2);
  const pr = Math.min(devicePixelRatio || 1, [1.25, 1.4, 1.7, 2][nivel]) * escala;
  renderer.setPixelRatio(pr);
  const size = [1024, 1024, 2048, 4096][nivel], sh = world.sun.shadow;
  if (sh.mapSize.x !== size) { sh.mapSize.set(size, size); sh.map?.dispose(); sh.map = null; }
  composer?.dispose(); composer = null;
  if (nivel > 0) {
    composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: nivel > 1 ? 4 : 0 }));
    composer.setPixelRatio(pr);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .38, .5, 1.1); composer.addPass(bloom);
    speedPass = new ShaderPass(SpeedShader); composer.addPass(speedPass);
    composer.addPass(new OutputPass());
  }
  resize();
}
const ritmo = { t: 0, n: 0, malo: 0 };
function vigilaRitmo(dt) { // fotogramas por segundo: primero baja la nitidez, luego los efectos
  if (cfg.quality !== 'auto' || document.hidden || dt <= 0) return;
  ritmo.t += dt; ritmo.n++; if (ritmo.t < 1) return;
  const fps = ritmo.n / ritmo.t; ritmo.t = ritmo.n = 0; ritmo.malo = fps < 50 ? ritmo.malo + 1 : Math.max(0, ritmo.malo - 1);
  if (ritmo.malo < 2) return; ritmo.malo = 0;
  if (escala > .8) { escala -= .12; setQuality(nivel); } else if (nivel > 0) { escala = 1; setQuality(nivel - 1); save('ca.nivel', nivel); } else if (escala > .6) { escala -= .1; setQuality(0); }
}
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h); composer?.setSize(w, h);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', () => { resize(); render(0, 1); });

const V = a => new THREE.Vector3(a[0], a[1], a[2]);

// ---------- estado ----------
let state = 'menu', G = null, C = F.newCar(tr), countT = 0, rec = [], recT = 0, cpNext = 0, cps = [], paused = false, resT = 0, ultimo = -1;
const inp = { steer: 0, gas: 0, brake: 0, digital: true };
const CPS = [tr.length / 3, tr.length * 2 / 3];
// postura anterior y actual del coche: el dibujo va entre las dos para que no haya tirones
const A0 = { p: new THREE.Vector3(), q: new THREE.Quaternion() }, A1 = { p: new THREE.Vector3(), q: new THREE.Quaternion() };
const guarda = o => { o.p.set(...C.p); o.q.set(...C.q); };
const plan = F.planea(tr, () => 0, .96), demoPiloto = F.pilotoCasa(tr, casa);
let hitCool = 0, vibra = 0;

function panel(html) {
  const o = $('#over'); o.innerHTML = html ? `<div class="card">${html}</div>` : ''; o.style.display = html ? 'flex' : 'none';
  if (touch) $('#touch').style.display = !html && G && state !== 'end' ? 'block' : 'none';
  $('#time').style.visibility = html ? 'hidden' : 'visible';
  $('#pop').style.transition = html ? 'none' : ''; if (html) $('#pop').className = '';
  o.className = html && (state === 'ready' || state === 'end') ? 'lado' : ''; // deja ver el coche al lado del panel
  focusI = 0; setTimeout(() => markFocus(false), 0);
}
const hud = on => { $('#hud').style.display = on ? 'block' : 'none'; if (!on) $('#touch').style.display = 'none'; };

function menu() {
  state = 'menu'; G = null; ultimo = -1; hud(false); paused = false; A.engine(null); demo();
  const opt = (k, v, label) => `<button class="nav opt ${cfg[k] === v ? 'on' : ''}" data-k="${k}" data-v="${v}">${label}</button>`;
  panel(`<h1>CARRE<b>RITAS</b></h1>
  <p class="sub">Un circuito, un mando. Gana la vuelta más rápida antes de quedarte sin gasolina.</p>
  <p class="sub" id="turn">📱↻ Gira el móvil para jugar en horizontal</p>
  <div class="dos"><div><label>Pilotos (${cfg.names.length})</label>
  <div id="names">${cfg.names.map((n, i) => `<input class="nav" maxlength="12" value="${esc(n)}" data-i="${i}" style="border-color:${CLARO[i % 8]}">`).join('')}</div>
  <div class="row"><button class="nav" data-a="minus">− piloto</button><button class="nav" data-a="plus">+ piloto</button></div></div>
  <div><label>Depósito de cada uno</label><div class="row">${opt('fuel', 60, '1 min')}${opt('fuel', 120, '2 min')}${opt('fuel', 180, '3 min')}${opt('fuel', 300, '5 min')}</div>
  <label>Gráficos</label><div class="row">${opt('quality', 'auto', 'Auto')}${opt('quality', 'ultra', 'Ultra')}${opt('quality', 'alta', 'Altos')}${opt('quality', 'baja', 'Ligeros')}</div></div></div>
  <button class="nav big" data-a="start">▶ CORRER</button>
  <div class="pie"><p class="sub">${record ? `🏆 Récord: <b>${fmt(record.t)} s</b> (${esc(record.name)})` : `Todavía no hay récord. La casa hace <b>${fmt(casa.t)} s</b>`}</p>
  <button class="nav" data-a="ayuda">🎮 Cómo se conduce</button></div>
  ${VER ? `<p class="sub" id="ver" style="opacity:.55;font-size:12px">versión ${VER}</p>` : ''}
  ${sinMando ? '<p class="sub">Aquí dentro el navegador no deja usar el mando. En la página web sí se podrá.</p>' : ''}`);
}
function ayuda() {
  panel(`<h2 style="font-size:28px">Cómo se conduce</h2>
  <ul class="lista"><li><b>Frenar:</b> frena recto, antes de la curva. Soltando también el gas frena el doble (en el móvil se suelta solo).</li>
  <li><b>Derrapar:</b> a más de 210 km/h, gira y mantén el freno. El coche se cruza <b>mientras lo pisas</b>; al soltarlo agarra y sale hacia donde apunta el morro.</li>
  <li><b>Soltar el gas</b> ya frena bastante, también en el aire.</li>
  <li><b>Soltar el volante:</b> acaba el giro que llevaba y sigue recto. Nada lo endereza por ti.</li>
  <li><b>Muros:</b> cualquier roce frena durante medio segundo.</li>
  <li><b>Saltos:</b> sal recto, porque en el aire sigue girando. Con el freno, el morro deja de caer.</li></ul>
  <table class="mandos"><tr><td></td><td>Mando de PS4</td><td>Teclado</td><td>Móvil</td></tr>
  <tr><td>Girar</td><td>Palanca izquierda</td><td>← →</td><td>Barra ◀ ▶ (se puede deslizar)</td></tr>
  <tr><td>Acelerar</td><td>R2 o ✕</td><td>↑</td><td>Solo</td></tr>
  <tr><td>Frenar / derrapar</td><td>L2 o ▢</td><td>↓ o espacio</td><td>FRENO</td></tr>
  <tr><td>Dejar el intento</td><td>△</td><td>R</td><td>↺</td></tr>
  <tr><td>Pausa</td><td>OPTIONS</td><td>Esc</td><td>❚❚</td></tr></table>
  <button class="nav big" data-a="menu">Volver</button>
  <p class="help">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">«Car Concept»</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios.${A.creditos || ''}</p>`);
}

function startGame() {
  A.unlock(); ultimo = -1;
  G = { players: cfg.names.map((n, i) => ({ name: n.trim() || `Jugador ${i + 1}`, color: CLARO[i % 8], num: i + 1, fuel: cfg.fuel, best: null, tries: 0, laps: 0 })), cur: -1 };
  nextTurn();
}
function nextTurn() {
  const n = G.players.length;
  for (let k = 1; k <= n; k++) {
    const i = (G.cur + k) % n;
    if (G.players[i].fuel > 0) { G.cur = i; if (i === ultimo) { placeStart(); viste(); hud(true); updHud(); return countdown(1.6); } return ready(); }
  }
  finishGame();
}
function placeStart() {
  C = F.newCar(tr); rec = []; recT = 0; cpNext = 0; cps = []; guarda(A1); guarda(A0); snapCam = true; fx.limpia(); prevV = soplo = 0;
}
const viste = () => { const p = G.players[G.cur]; car.viste(COLORS[(p.num - 1) % 8], p.num); };
function ready() {
  state = 'ready'; placeStart(); viste(); hud(true); updHud(); ultimo = G.cur;
  const p = G.players[G.cur];
  const lead = [...G.players].filter(q => q.best != null).sort((a, b) => a.best - b.best)[0];
  panel(`<p class="sub">${G.players.length > 1 ? 'Pasa el mando a' : 'Al volante'}</p><h2 style="color:${p.color}">${esc(p.name)}</h2>
  <p>⛽ Te quedan <b>${p.fuel.toFixed(1)} s</b> de gasolina</p>
  <p class="sub">${lead ? `A batir: <b>${fmt(lead.best)} s</b> de ${esc(lead.name)}` : record ? `Récord: <b>${fmt(record.t)} s</b> de ${esc(record.name)}` : `Nadie ha marcado tiempo todavía. El coche transparente es el de la casa: <b>${fmt(casa.t)} s</b>`}</p>
  ${p.tries ? '' : `<p class="truco">Frena antes de las curvas con flechas amarillas. Si pisas ${touch ? 'FRENO' : padSeen ? 'L2' : '↓'} girando, el coche se cruza mientras lo pisas y agarra al soltarlo.</p>`}
  <button class="nav big" data-a="go">${padSeen ? '✕ ' : ''}SALIR</button>`);
}
function countdown(t = 3) {
  A.unlock(); state = 'count'; countT = t; panel(''); A.beep(440, .2); $('#count').textContent = Math.ceil(t);
}
function popup(text, color = '#fff', ms = 1600) {
  const e = $('#pop'); e.textContent = text; e.style.color = color; e.className = ''; void e.offsetWidth; e.className = 'show';
  clearTimeout(popup.t); popup.t = setTimeout(() => e.className = '', ms);
}
function endAttempt(kind) {
  const p = G.players[G.cur]; p.tries++;
  let head, extra = '';
  A.engine(null);
  if (kind === 'lap') {
    const t = Math.round(C.t * 100) / 100; p.laps++;
    const antes = p.best, personal = antes == null || t < antes;
    if (personal) p.best = t;
    head = `<h2>${fmt(t)} s</h2>`;
    extra = !personal ? `Tu mejor sigue en ${fmt(p.best)} s` : antes == null ? 'Tu primera vuelta' : `Bajas ${(antes - t).toFixed(2)} s`;
    if (!record || t < record.t) { record = { t, name: p.name, ghost: rec, cp: cps }; save(FIRMA, record); extra = '🏆 ¡RÉCORD DEL CIRCUITO!'; }
    if (t < casa.t && (antes == null || antes >= casa.t)) extra += '<br>¡Has ganado a la casa!';
    A.fanfare();
  } else if (kind === 'fuel') { p.fuel = 0; head = '<h2>⛽ Sin gasolina</h2>'; extra = 'La vuelta a medias no cuenta'; A.beep(160, .6, 'sawtooth', .25); }
  else { head = '<h2>Intento abandonado</h2>'; extra = 'La gasolina gastada no vuelve'; }
  if (p.fuel < .5) p.fuel = 0;
  state = 'result'; resT = 0; updHud();
  const rows = [...G.players].sort((a, b) => (a.best ?? 1e9) - (b.best ?? 1e9)).map((q, i) => `<tr><td>${i + 1}</td><td style="color:${q.color}">${esc(q.name)}</td><td>${fmt(q.best)}</td><td>${q.fuel > 0 ? '⛽ ' + Math.ceil(q.fuel) + ' s' : 'fuera'}</td></tr>`).join('');
  panel(`<p class="sub" style="color:${p.color}">${esc(p.name)}</p>${head}<p>${extra}</p><table>${rows}</table><button class="nav big" data-a="next">Siguiente ▶</button>`);
}
function finishGame() {
  state = 'end'; hud(false); placeStart();
  const list = [...G.players].sort((a, b) => (a.best ?? 1e9) - (b.best ?? 1e9));
  const win = list[0];
  if (win.best != null) { A.fanfare(); car.viste(COLORS[(win.num - 1) % 8], win.num); }
  panel(`<p class="sub">Todos sin gasolina</p><h2 style="color:${win.best != null ? win.color : '#fff'}">${win.best != null ? '🏆 ' + esc(win.name) : 'Nadie completó la vuelta'}</h2>
  <table>${list.map((q, i) => `<tr><td>${['🥇', '🥈', '🥉'][i] || i + 1}</td><td style="color:${q.color}">${esc(q.name)}</td><td>${fmt(q.best)}</td><td>${q.laps} de ${q.tries} intentos</td></tr>`).join('')}</table>
  <button class="nav big" data-a="start">Revancha</button><button class="nav" data-a="menu">Menú</button>`);
}
function pause() {
  if (state !== 'run' && state !== 'count') return;
  paused = true; A.engine(null);
  panel(`<h2>Pausa</h2><button class="nav big" data-a="resume">Seguir</button><button class="nav" data-a="retry">Abandonar intento</button><button class="nav" data-a="mute">🔊 Sonido sí/no</button><button class="nav" data-a="menu">Salir al menú</button>`);
}
function action(a) {
  A.unlock();
  if (a === 'start') startGame();
  else if (a === 'go') countdown();
  else if (a === 'next') nextTurn();
  else if (a === 'menu') menu();
  else if (a === 'ayuda') ayuda();
  else if (a === 'resume') { paused = false; panel(''); }
  else if (a === 'retry') { paused = false; panel(''); if (state === 'run') endAttempt('quit'); else ready(); }
  else if (a === 'mute') popup(A.toggleMute() ? 'Sonido apagado' : 'Sonido encendido');
  else if (a === 'plus' && cfg.names.length < 16) { cfg.names.push(`Jugador ${cfg.names.length + 1}`); save('ca.cfg', cfg); menu(); }
  else if (a === 'minus' && cfg.names.length > 1) { cfg.names.pop(); save('ca.cfg', cfg); menu(); }
}
$('#over').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) { const k = b.dataset.k; cfg[k] = k === 'fuel' ? +b.dataset.v : b.dataset.v; save('ca.cfg', cfg); if (k === 'quality') { escala = 1; ritmo.malo = 0; if (cfg.quality === 'auto') save('ca.nivel', touch ? 2 : 3); setQuality(); } const keep = focusI, y = $('.card')?.scrollTop; menu(); if ($('.card')) $('.card').scrollTop = y; setTimeout(() => { focusI = keep; markFocus(false, true); }, 5); }
  else action(b.dataset.a);
});
$('#over').addEventListener('input', e => { if (e.target.dataset.i != null) { cfg.names[+e.target.dataset.i] = e.target.value; save('ca.cfg', cfg); } });

// ---------- mandos ----------
let focusI = 0;
const navs = () => [...document.querySelectorAll('#over .nav')];
function markFocus(show = true, fijo) {
  const l = navs(); if (!l.length) return;
  l.forEach(e => e.classList.remove('foc'));
  if (!show && !fijo) { const b = l.findIndex(e => e.classList.contains('big')); if (b >= 0) focusI = b; }
  focusI = (focusI + l.length) % l.length;
  if (padSeen) { l[focusI].classList.add('foc'); l[focusI].scrollIntoView({ block: 'nearest' }); }
}
const keys = {}, tch = { x: 0, b: 0 };
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  keys[e.code] = 1;
  if (/Arrow|Space/.test(e.code)) e.preventDefault();
  if (e.code === 'Escape') paused ? action('resume') : pause();
  if (e.code === 'KeyR' && state === 'run' && !paused) endAttempt('quit');
  if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat) {
    const b = $('#over .big'); if (b && state !== 'menu' && !(state === 'result' && resT < .6)) { e.preventDefault(); action(b.dataset.a); }
  }
});
addEventListener('keyup', e => keys[e.code] = 0);
addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
// volante táctil: tocar un extremo gira a fondo; deslizar el dedo hacia el centro gira menos
{
  const v = $('#vol'), k = $('#pomo'); let id = null;
  const mueve = e => { const r = v.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2; tch.x = Math.abs(x) < 8 ? 0 : clamp(Math.sign(x) * (Math.abs(x) - 8) / 46, -1, 1); k.style.transform = `translateX(${clamp(x, -r.width * .34, r.width * .34)}px)`; v.classList.add('on'); }; // a fondo a 54 px del centro
  const suelta = e => { if (e.pointerId !== id) return; id = null; tch.x = 0; k.style.transform = ''; v.classList.remove('on'); };
  v.addEventListener('pointerdown', e => { e.preventDefault(); id = e.pointerId; v.setPointerCapture(id); A.unlock(); mueve(e); });
  v.addEventListener('pointermove', e => { if (e.pointerId === id) mueve(e); });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) v.addEventListener(ev, suelta);
  const f = $('#tb'); f.addEventListener('pointerdown', e => { e.preventDefault(); f.setPointerCapture(e.pointerId); tch.b = 1; f.classList.add('on'); });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) f.addEventListener(ev, () => { tch.b = 0; f.classList.remove('on'); });
}
$('#tx').addEventListener('click', () => { if (state === 'run') endAttempt('quit'); });
$('#tp').addEventListener('click', () => pause());
document.addEventListener('contextmenu', e => e.preventDefault());

// si hay una versión más nueva publicada, se carga sola (nunca en mitad de una vuelta)
async function nueva() {
  if (!VER || !/^https?:$/.test(location.protocol) || state === 'run' || state === 'count') return;
  try { const v = (await (await fetch('version.json?' + Date.now(), { cache: 'no-store' })).json()).juego; if (!/^[0-9a-f]{8}$/.test(v) || v === VER || sessionStorage.getItem('ca.ver') === v || G || state !== 'menu') return; sessionStorage.setItem('ca.ver', v); const u = new URL(location.href); u.searchParams.set('v', v); location.replace(u); } catch { /* sin conexión o sin permiso: se sigue con esta */ }
}
setTimeout(nueva, 1500); setInterval(nueva, 60000);

let padSeen = false, prevBtn = [], sinMando = false;
function mando() { if (sinMando) return null; try { return [...(navigator.getGamepads?.() || [])].find(p => p && p.connected) || null; } catch { sinMando = true; if (state === 'menu') menu(); return null; } }
addEventListener('gamepadconnected', () => { padSeen = true; popup('🎮 Mando conectado', '#8cff2e'); markFocus(); });
function readInput() {
  let steer = (keys.ArrowRight || keys.KeyD || 0) - (keys.ArrowLeft || keys.KeyA || 0), dig = true;
  if (tch.x) steer = tch.x;
  let gas = keys.ArrowUp || keys.KeyW ? 1 : 0, brake = keys.ArrowDown || keys.KeyS || keys.Space || tch.b ? 1 : 0;
  if (touch) gas = tch.b ? 0 : 1; // en el móvil el gas va solo: al pisar el freno se suelta
  const pad = mando();
  if (pad) {
    padSeen = true;
    const ax = pad.axes[0] || 0, dead = .08, b = i => pad.buttons[i] ? pad.buttons[i].value : 0;
    if (Math.abs(ax) > dead) { steer = Math.sign(ax) * Math.min(1, (Math.abs(ax) - dead) / (.96 - dead)); dig = false; }
    if (b(14)) { steer = -1; dig = true; } if (b(15)) { steer = 1; dig = true; }
    if (!steer) dig = false;
    gas = Math.max(gas, b(7), b(0) > .5 ? 1 : 0); brake = Math.max(brake, b(6), b(2) > .5 ? 1 : 0, b(1) > .5 ? 1 : 0);
    const down = i => b(i) > .5 && !prevBtn[i];
    if ($('#over').style.display === 'flex') {
      if (down(12) || down(14)) { focusI--; markFocus(); }
      if (down(13) || down(15)) { focusI++; markFocus(); }
      if (down(0) && !(state === 'result' && resT < .8)) { markFocus(); const el = navs()[focusI]; if (el?.tagName === 'BUTTON') el.click(); }
    }
    if (down(9)) paused ? action('resume') : pause();
    if (down(3) && state === 'run' && !paused) endAttempt('quit');
    prevBtn = pad.buttons.map(x => x.value > .5);
  }
  inp.steer = clamp(steer, -1, 1); inp.gas = Math.min(1, gas); inp.brake = Math.min(1, brake); inp.digital = dig;
}

// ---------- bucle ----------
let auto = false, prevV = 0, acel = 0, eraAire = false, eraTurbo = false, soplo = 0, fuego = 0, marcha = 1, bot = { steer: 0, gas: 1, brake: 0 };
const quieto = { steer: 0, gas: 0, brake: 1, digital: false };
function tick(dt) {
  if (paused) return;
  if (state === 'count') {
    const before = Math.ceil(countT); countT -= dt; const now = Math.ceil(countT);
    if (now !== before) { $('#count').textContent = now > 0 ? now : ''; if (now > 0) A.beep(440, .2); else { A.beep(880, .5); state = 'run'; popup('¡YA!', '#8cff2e', 700); } }
  } else if (state === 'run') {
    const p = G.players[G.cur]; if (auto) bot = F.autopilot(tr, C, plan);
    paso(auto ? bot : inp, dt); p.fuel -= dt; recT += dt;
    if (recT >= 1 / 30) { recT -= 1 / 30; rec.push([...C.p, ...C.q].map(x => Math.round(x * 1000) / 1000)); }
    if (cpNext < CPS.length && C.sTot >= CPS[cpNext]) {
      cps.push(Math.round(C.t * 100) / 100);
      if (rival().cp?.[cpNext] != null) { const d = C.t - rival().cp[cpNext]; popup((d <= 0 ? '−' : '+') + Math.abs(d).toFixed(2), d <= 0 ? '#8cff2e' : '#ff4d4d'); }
      else popup(fmt(C.t));
      A.beep(700 + cpNext * 120, .12, 'triangle', .2); cpNext++;
    }
    if (C.done) endAttempt('lap');
    else if (p.fuel <= 0) { p.fuel = 0; endAttempt('fuel'); }
  } else if (state === 'result') { resT += dt; if (C.vel > .5) { C.done = false; const t = C.t, s = C.sTot; C.sTot = 0; paso({ ...F.autopilot(tr, C), gas: 0, brake: C.vel > 14 ? .35 : 0 }, dt); C.t = t; C.sTot = s; } }
  else if (state === 'menu') { bot = demoPiloto(C); paso(bot, dt); if (C.done) demo(); }
}
function paso(i, dt) {
  const caidas = C.fell; C.recoloca = 0; F.step(tr, C, i, dt);
  if (C.fell !== caidas || C.recoloca) { guarda(A1); guarda(A0); snapCam = true; fx.limpia(); if (state === 'run' && C.fell !== caidas) A.burst(900, .3, .25, 200); }
  efectos(dt);
}
function demo() { C = F.newCar(tr); soplo = 0; guarda(A1); guarda(A0); snapCam = true; fx.limpia(); }

// lo que se nota al conducir: humo, chispas, sacudidas, vibración
let humoT = 0, chispaT = 0; const sacude = { a: 0, t: 0 };
const T3 = a => new THREE.Vector3(a[0], a[1], a[2]);
function efectos(dt) {
  hitCool -= dt; humoT -= dt; chispaT -= dt; const n = T3(C.n), v = T3(C.v);
  if (C.hit > 2) { sacude.a = Math.max(sacude.a, Math.min(1.2, C.hit / 22)); if (hitCool <= 0) { A.golpe(Math.min(1, C.hit / 25)); hitCool = .18; vib(Math.min(1, C.hit / 18), 90 + C.hit * 6); } fx.chispa(T3(F.lateral(C, -C.raspaLado * 1.05, -.05, 1.8)), n, v, Math.min(3, C.hit / 6)); }
  else if (C.raspa > .8 && C.vel > 15 && chispaT <= 0) { chispaT = .016; fx.chispa(T3(F.lateral(C, -C.raspaLado * 1.05, -.1 + Math.random() * .3, Math.random() * 3.6 - 1.8)), n, v, .35); vib(.22, 40); }
  if (C.landed > 4) { const k = Math.min(1, C.landed / 24); sacude.a = Math.max(sacude.a, k * .9); A.cae(k); vib(k, 160); if (k > .3) for (let i = 0; i < 4; i++) fx.golpe(T3(F.pieRueda(C, i)), n, v, k); }
  if (C.boostT > 0 && !eraTurbo) { A.turbo(); vib(.35, 260); } eraTurbo = C.boostT > 0; eraAire = C.air; soplo = eraTurbo ? 1 : Math.max(0, soplo - dt * 2.2);
  if (C.marcha !== marcha) { if (C.marcha > marcha && C.gas > .5) { fuego = 1; A.cambia(); } marcha = C.marcha; } fuego = Math.max(0, fuego - dt * 7);
  // patinazo de cada rueda
  const lado = T3(C.l), derr = clamp((C.dr - .15) * 1.2, 0, 1) * clamp(C.vel / 25, 0, 1), arranca = C.gas > .6 && C.vel < 9 && state === 'run' ? 1 - C.vel / 9 : 0, bloquea = C.brake > .1 && C.vel > 8 ? .5 : 0;
  // cada rueda marca y echa humo solo mientras desliza
  const rueda = i => C.toca[i] ? Math.max(C.e.desl[i] ? Math.max(derr * (i < 2 ? .6 : 1), bloquea, .16) : 0, i > 1 ? arranca * .8 : 0) : 0, K = [0, 1, 2, 3].map(rueda);
  C.chirria = C.air ? 0 : Math.max(K[0], K[1], K[2], K[3]) * 1.15;
  for (let i = 0; i < 4; i++) { const k = K[i], p = T3(F.pieRueda(C, i)); fx.marca(i, p, n, lado, k, i < 2 ? .13 : .16); if (humoT <= 0 && k > .22) fx.humo(p, v, n, Math.min(1, k * 1.1)); }
  if (humoT <= 0) humoT = nivel > 1 ? 1 / 70 : 1 / 45;
}
function vib(k, ms) {
  const pad = mando();
  try { pad?.vibrationActuator?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: clamp(k, 0, 1), weakMagnitude: clamp(k * .7, 0, 1) })?.catch?.(() => { }); if (touch && k > .3 && state === 'run' && performance.now() - vibra > 120) { vibra = performance.now(); navigator.vibrate?.(Math.min(60, ms * k * .4)); } } catch { }
}

// ---------- cámara y dibujo ----------
let snapCam = true, clock = 0;
const cam = { d: new THREE.Vector3(0, 0, 1), u: new THREE.Vector3(0, 1, 0), dist: 6.3, lat: 0, roll: 0, mezcla: 1, p: new THREE.Vector3() };
const P0 = new THREE.Vector3(), Q0 = new THREE.Quaternion(), ojo = new THREE.Vector3(), der = new THREE.Vector3(), tmp = new THREE.Vector3();
const suave = (dt, k) => 1 - Math.exp(-dt * k);
function render(dt, alfa = 1) {
  clock += dt;
  P0.lerpVectors(A0.p, A1.p, alfa); Q0.slerpQuaternions(A0.q, A1.q, alfa); car.root.position.copy(P0); car.root.quaternion.copy(Q0);
  const corre = state === 'run' || state === 'menu', q = C.q2 || sampleAt(tr, C.s), n = T3(q.n), v = T3(C.v), sp = Math.min(1, C.vel / 91), turbo = soplo;
  if (dt > 0) { acel += ((C.vel - prevV) / dt - acel) * suave(dt, 8); prevV = C.vel; }
  car.mueve({ comp: C.comp, delta: state === 'ready' ? Math.sin(clock * .8) * .35 : C.delta, vel: corre || state === 'result' ? C.vel : 0, brake: state === 'count' || state === 'ready' ? 0 : state === 'menu' ? bot.brake : state === 'result' ? .4 : inp.brake, boost: Math.max(turbo, fuego * .45), dr: C.dr }, dt, clock);

  const gh = rival().ghost, gi = Math.floor(C.t * 30);
  ghost.root.visible = state === 'run' && !!gh && gi < gh.length;
  if (ghost.root.visible) {
    const a = gh[gi], b = gh[Math.min(gh.length - 1, gi + 1)], k = C.t * 30 - gi;
    ghost.root.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)); ghost.root.quaternion.set(a[3], a[4], a[5], a[6]).slerp(tmpQ.set(b[3], b[4], b[5], b[6]), k);
    ghost.mat.uniforms.a.value = clamp((ghost.root.position.distanceTo(P0) - 2) / 7, .12, 1);
  }
  // hacia dónde mira: entre el morro y la trayectoria; en derrape manda la trayectoria y se ve el coche cruzado
  const vert = camera.aspect < 1, fw = tmp.set(0, 0, 1).applyQuaternion(Q0).clone(), aire = C.air ? 1 : 0, up = aire ? new THREE.Vector3(0, 1, 0).applyQuaternion(Q0).multiplyScalar(.45).add(new THREE.Vector3(0, .55, 0)).normalize() : n;
  const w = C.vel < 6 ? 0 : aire ? .85 : lerp(0, .78, C.dr); if (w) { const vd = v.clone().normalize(); if (vd.dot(fw) > .2) fw.lerp(vd, w).normalize(); }
  der.crossVectors(fw, up).normalize();
  if (snapCam) { cam.d.copy(fw); cam.u.copy(up); cam.dist = 6.3; cam.lat = 0; } else { cam.d.lerp(fw, suave(dt, q.loop ? 16 : lerp(9, 13, sp))).normalize(); cam.u.lerp(up, suave(dt, aire ? 2.2 : q.loop ? 14 : 7)).normalize(); }
  const obj = (vert ? 9.6 : 6.1) + clamp(acel * .022, -.55, .8) + turbo * .9; cam.dist += (obj - cam.dist) * suave(dt, 4);
  // punto de apoyo sin los botes de la suspensión
  const base = P0.clone(); if (!aire) base.addScaledVector(n, -(C.h - HC) * .8);
  cam.lat += ((aire ? 0 : clamp(C.giro * C.vel * .0004, -.025, .025)) - cam.lat) * suave(dt, 4);
  sacude.a = Math.max(0, sacude.a - dt * 2.6); sacude.t += dt; const sa = sacude.a * sacude.a * .22 + sp * sp * .006 + turbo * .02, st = sacude.t;
  if (state === 'ready' || state === 'end') {
    const a = clock * .32 + 2.4, f0 = tmp.set(0, 0, 1).applyQuaternion(Q0).clone(), d0 = new THREE.Vector3().crossVectors(f0, n), R = vert ? 9.5 : 6.4;
    camera.position.copy(P0).addScaledVector(d0, Math.sin(a) * R).addScaledVector(f0, Math.cos(a) * R).addScaledVector(n, 1.15 + .5 * Math.sin(clock * .21)); camera.up.copy(n);
    camera.lookAt(tmp.copy(P0).addScaledVector(n, .1));
  } else {
    ojo.copy(base).addScaledVector(cam.d, -cam.dist).addScaledVector(cam.u, vert ? 3.3 : 1.95);
    const L = locate(tr, [ojo.x, ojo.y, ojo.z], C.i); if (!L.gap && Math.abs(L.d) < 15 && L.h > -6) { if (L.h < 1) ojo.addScaledVector(T3(L.up), 1 - L.h); const fuera = Math.abs(L.d) - (HALF - .5); if (fuera > 0 && L.h < 4 && !C.air) ojo.addScaledVector(T3(L.r), -fuera * Math.sign(L.d)); } // ni bajo el asfalto ni detrás del muro
    ojo.addScaledVector(der, Math.sin(st * 71) * sa).addScaledVector(cam.u, Math.sin(st * 83 + 1) * sa);
    camera.position.copy(ojo); camera.up.copy(cam.u).addScaledVector(der, cam.lat); camera.lookAt(tmp.copy(base).addScaledVector(cam.d, 7).addScaledVector(cam.u, vert ? .9 : .78));
  }
  snapCam = false;
  if (state === 'ready' || state === 'end') { const W = innerWidth, H = innerHeight; camera.setViewOffset(W, H, vert ? 0 : -W * .2, vert ? H * .2 : 0, W, H); } else if (camera.view?.enabled) camera.clearViewOffset();
  const fov = state === 'ready' || state === 'end' ? (vert ? 52 : 40) : (vert ? 70 : 52) + 15 * Math.pow(sp, 1.6) + turbo * 7;
  if (Math.abs(camera.fov - fov) > .03) { camera.fov += (fov - camera.fov) * (dt ? suave(dt, 5) : 1); camera.updateProjectionMatrix(); }
  world.update(clock, P0);
  if (!C.air || C.h < 6) fx.sombra(P0.clone().addScaledVector(n, -C.h), n, tmp.set(0, 0, 1).applyQuaternion(Q0).clone().addScaledVector(n, -tmp.dot(n)).normalize(), Math.max(0, C.h - HC)); else fx.sombra(P0, n, new THREE.Vector3(0, 0, 1), 9);
  fx.paso(paused ? 0 : dt, renderer.domElement.height);
  if (composer) {
    const f = corre ? 1 : 0; speedPass.uniforms.amt.value = f * (Math.max(0, sp - .45) * .8 + turbo * .5);
    speedPass.uniforms.boost.value = f * turbo; speedPass.uniforms.time.value = clock;
    composer.render(dt);
  } else renderer.render(scene, camera);
}
const tmpQ = new THREE.Quaternion();
function updHud() {
  if (!G) return;
  const p = G.players[G.cur], set = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
  set('#who', p.name); $('#who').style.color = p.color;
  set('#best', 'Tu mejor ' + fmt(p.best));
  set('#rec', record ? '🏆 ' + fmt(record.t) : '🏁 ' + fmt(casa.t));
  set('#time', fmt(state === 'run' || state === 'result' ? C.t : 0));
  set('#kmh', String(Math.round(C.vel * 3.6))); set('#mar', state === 'run' && C.vel > 2 ? C.marcha + 'ª' : 'N');
  const k = p.fuel / cfg.fuel; const f = $('#fuelbar'); f.style.transform = `scaleX(${k.toFixed(3)})`;
  f.style.background = k > .35 ? 'linear-gradient(90deg,#1ed760,#8cff2e)' : k > .15 ? '#ffc400' : '#ff3b3b';
  set('#fuels', p.fuel.toFixed(1) + ' s');
  $('#fuel').classList.toggle('low', state === 'run' && p.fuel < 10);
}

function sonido() {
  if (state === 'run' && !paused) A.engine({ v: C.vel, gas: inp.gas, marcha: C.marcha, aire: C.air, chirria: C.chirria || 0, raspa: C.raspa, cambio: C.cambio, turbo: C.boostT, rpm: C.rpm });
  else if (state === 'count' && !paused) A.engine({ v: 0, gas: inp.gas, marcha: 1, aire: false, chirria: 0, raspa: 0, parado: true });
  else A.engine(null);
}
let last = 0, acc = 0, stop = false, lowBeep = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(.1, (t - last) / 1000 || 0); last = t;
  if (stop) return;
  readInput(); vigilaRitmo(dt);
  if (!paused) { acc += dt; while (acc >= F.DT) { A0.p.copy(A1.p); A0.q.copy(A1.q); tick(F.DT); guarda(A1); acc -= F.DT; } }
  if (state === 'run' && !paused) { const p = G.players[G.cur]; if (p.fuel < 10 && (lowBeep -= dt) <= 0) { A.beep(990, .08, 'square', .12); lowBeep = Math.max(.25, p.fuel / 10); } }
  sonido();
  if (G) updHud();
  render(paused ? 0 : dt, paused ? 1 : acc / F.DT);
  if (/[?&]diag/.test(location.search)) { frame.n = (frame.n || 0) + 1; frame.a = (frame.a || 0) + dt; if (frame.a > 1) { $('#diag').textContent = Math.round(frame.n / frame.a) + ' fps · calidad ' + nivel + ' · nitidez ' + escala.toFixed(2); frame.n = frame.a = 0; } }
}
setQuality(); menu(); requestAnimationFrame(frame);

// ganchos de prueba
window.__ca = {
  get state() { return state; }, get G() { return G; }, get car() { return C; }, get record() { return record; }, get nivel() { return nivel; }, action, cfg, inp, scene, camera, renderer, A,
  stop(v = true) { stop = v; }, auto(v) { auto = v; }, quality(q) { cfg.quality = q; setQuality(); }, manda(o) { Object.assign(inp, o); },
  run(sec, dib = true) { const n = Math.round(sec / F.DT), m = Math.round(1 / 60 / F.DT); for (let i = 0; i < n; i++) { A0.p.copy(A1.p); A0.q.copy(A1.q); tick(F.DT); guarda(A1); if (i % m === 0) { A.reg.t += 1 / 60; sonido(); if ((n - i) / m < 150) cuadroSin(1 / 60); } } if (G) updHud(); if (dib) render(1 / 60); },
};
// avanza cámara y partículas sin dibujar (para las pruebas)
function cuadroSin(dt) { const r = renderer.render, c = composer; composer = null; renderer.render = () => { }; render(dt); renderer.render = r; composer = c; }
