// Fuerzas del coche en el plano del asfalto: motor, marchas, dirección, agarre, derrape y freno.
// El comportamiento y los números son los del coche de estadio de los juegos de contrarreloj, descritos y medidos por su
// comunidad (fuentes en el README), menos `fondo`: con el freno suelto gira y agarra más, para que las curvas se puedan tomar
// a fondo y lo difícil sea no pasarse con el volante. El código es propio. Aceleraciones en m/s² y velocidades de las tablas en km/h.
const mezcla = T => x => { let i = T.length - 1; if (x <= T[0][0]) return T[0][1]; if (x >= T[i][0]) return T[i][1]; i = 1; while (x > T[i][0]) i++; const [a, p] = T[i - 1], [b, q] = T[i]; return p + (q - p) * (x - a) / (b - a); };
const escalon = T => x => { let i = T.length - 1; while (i && x < T[i][0]) i--; return T[i][1]; };

export const E = {
  volante: 20, dir0: 2, dir1: .85,               // rapidez del volante (de recto a tope en 0,05 s) y ángulo de rueda según la velocidad
  cruceta: 10,                                   // con cruceta o teclas entra a la mitad de velocidad, para poder dar toques cortos
  rigidez: 20,                                   // fuerza lateral de cada rueda por m/s de resbalón
  lado: [[0, 80], [100, 80], [200, 75], [300, 67], [400, 60], [500, 55]], // tope lateral de cada rueda
  desliza: .35, bloquea: .2, sobra: .018,        // parte del tope que queda deslizando, y además con el freno pisado
  gira: [[-100, 7], [0, 16], [50, 10.4], [100, 8.5], [150, 6.8], [200, 5.5], [300, 4.25], [400, 4], [500, 3.75]], // par de giro a fondo de volante
  fondo: { // sin tocar el freno: de 115 a 145° por segundo, también a tope de velocidad (45 m de radio a 400 km/h), y agarre para aguantarlo
    gira: [[-100, 8], [0, 18], [50, 12], [100, 9.8], [150, 9.5], [200, 9.4], [300, 10.5], [350, 11.4], [400, 12.2], [500, 12.4]],
    lado: [[0, 80], [100, 93], [200, 103], [300, 110], [400, 106], [500, 98]], desliza: .6,
  },
  viento: [[0, 0], [285, 0], [390, 5.5], [430, 11], [480, 20], [600, 42]], // resistencia del aire: en llano y a fondo se queda en unos 390 km/h
  par: .08, palanca: 1.4938, inercia: .48, despacio: 30, // reparto del par, distancia de cada eje al centro, 1/inercia, velocidad con dirección completa
  motor: [[0, 16], [101, 11], [201, 7], [401, 5.5], [801, 1]], patina: 10, // empuje por velocidad (a escalones) y con las ruedas patinando
  atras: [[-150, .1], [-100, 1.5], [-50, 8], [0, 30]], vReversa: 10,
  freno0: 1, freno1: 1.75, freno: 30, frenoAtras: 50, porRueda: .5, // el freno crece con la velocidad hasta el tope: ahí bloquea las cuatro ruedas
  suelto0: 1, suelto1: .3,                       // sin gas: retención fija y proporcional a la velocidad
  turbo: 5, turboT: .25,                         // la flecha suma 5 veces el empuje y dura 0,25 s más al dejarla
  pared: [[0, 0], [50, 12], [100, 24], [200, 48], [400, 70]], paredT: .5, // rozar un muro frena durante medio segundo
  carga: [[0, .1], [.6, .3], [.975, 1]], muelle: 40, extiende: .2, recorre: .7, // una rueda descargada agarra menos
  puro: false,                                   // solo para compararlo con una carrera real (tests/real.mjs): sin `fondo` y sin aire
  rpm: 11000, rel: [400, 370, 220, 160, 110, 85], sube: [0, .95, .9, .95, .95, 9], baja: [0, 0, .5, .57, .55, .6],
};
export const lado = mezcla(E.lado), gira = mezcla(E.gira), motor = escalon(E.motor), pared = escalon(E.pared), marchaAtras = mezcla(E.atras);
/** Los otros suelos, como multiplicadores sobre el asfalto (medidos por la comunidad de Trackmania Nations): 1 tierra, 2 hielo.
 *  `ag` agarre de cada rueda, `mo` empuje, `fr` tope de freno, `roza` resistencia extra al frenar. */
export const SUP = [null, { ag: .25, mo: .9, fr: .4, roza: .1 }, { ag: 0, mo: .1, fr: 0, roza: 0 }];
const modula = mezcla(E.carga), viento = mezcla(E.viento), giraF = mezcla(E.fondo.gira), ladoF = mezcla(E.fondo.lado);
const KMH = 3.6, tope = (x, m) => x > m ? m : x < -m ? -m : x;

/** Agarre (0,1 a 1) que conserva una rueda que soporta `f` (m/s²; en reposo cada una lleva 7,5). */
export const agarreDe = f => modula(1 - Math.max(0, E.extiende - f / E.muelle) / E.recorre);
/** De la palanca al volante. Cerca del centro responde como siempre y el giro de más está al final del recorrido: así también se puede ir recto. */
export function curva(q, v) { const x = v * KMH, a = x < 100 ? 1 : x > 400 ? .5 : 1 - .5 * (x - 100) / 300; return q * (a + (1 - a) * q * q); }
/** Parte del volante que gira lo mismo que el coche de referencia: la medida de un toque de cruceta. */
export const toque = v => E.puro ? 1 : Math.min(1, gira(v * KMH) / giraF(v * KMH));
/** De la cruceta (o las teclas) al volante, tras `h` segundos pulsada: un toque gira como el coche de referencia y, al mantenerla, cierra enseguida hasta el tope, `sube` veces por segundo. */
export const cruceta = (v, h, sube = 9, base = 1.15) => Math.min(1, (base + Math.max(0, h - .1) * sube) * toque(v));
/** Giro sostenido (rad/s) a fondo de volante, sin frenar. */
export const giroMax = v => 2 * E.palanca * (E.puro ? gira : giraF)(v * KMH) / (4 * E.palanca * E.palanca * E.par * E.rigidez) * Math.sin(Math.min(1, v / E.despacio) * Math.PI / 2);

/** Lo que el coche recuerda de un paso al siguiente. */
/** Lo mismo sin el agarre de más del asfalto: es lo que gira el coche sobre tierra o hielo. */
export const giroPuro = v => 2 * E.palanca * gira(v * KMH) / (4 * E.palanca * E.palanca * E.par * E.rigidez) * Math.sin(Math.min(1, v / E.despacio) * Math.PI / 2);

/** Lo que el coche recuerda de un paso al siguiente. */
export const nuevoEstado = () => ({ desl: [0, 0, 0, 0], traza: 0, rpm: 0, marcha: 1, modo: 0, espera: 0, embrague: 1, reversa: 0, turboT: 0, paredT: 0, frenoF: 0, exige: 0 });

// Caja de cambios: al cambiar no hay empuje hasta que las vueltas llegan a las de la marcha nueva.
function caja(e, v, gas, freno, suelo, dt) {
  const pisa = (e.reversa ? freno : gas) > .1; if (e.espera > 0) e.espera -= dt;
  if (!suelo || e.espera > 0) e.rpm += (pisa ? 6000 : -3000) * dt;
  else {
    let pide = Math.abs(v) * E.rel[1];
    if (e.modo === 2) { // arrancando: el motor sube solo hasta que el coche rueda
      if (pisa && v < 3 && v > -2) e.rpm += 10000 * dt; else { e.rpm -= 4000 * dt; if (e.rpm <= pide) { e.rpm = pide; e.modo = 0; } }
    } else {
      e.embrague = e.traza && pisa ? Math.min(1.15, e.embrague + (1.15 - e.embrague) * .3 * dt) : 1;
      pide = !e.reversa === !e.marcha ? 0 : Math.abs(v) * e.embrague * E.rel[e.marcha];
      if (pide <= e.rpm) { e.rpm -= (pisa ? e.traza ? 3000 : 17000 : 4000) * dt; if (e.rpm < pide) e.modo = 0; }
      else { e.rpm += 11500 * dt; if (e.rpm > pide) e.modo = 0; }
      if (pisa && !e.reversa && !e.modo && v > -2 && v < 3) { e.modo = 2; if (!e.marcha) { e.marcha = 1; e.espera = .025; } }
    }
    if (e.modo < 2) {
      const pon = m => { e.marcha = m; e.modo = 1; e.espera = .025; };
      if (e.reversa) { if (e.marcha) { e.modo = 1; if (e.rpm < 1000) pon(0); } }
      else if (!e.marcha) { e.modo = 1; if (e.rpm < 1000) pon(1); }
      else if (pide > E.sube[e.marcha] * E.rpm) pon(e.marcha + 1);
      else if (e.marcha > 1 && pide < E.baja[e.marcha] * E.rpm) pon(e.marcha - 1);
    }
  }
  e.rpm = e.rpm < 0 ? 0 : e.rpm > E.rpm ? E.rpm : e.rpm;
}

const S = [0, 0, 0];
/**
 * Un paso de fuerzas. vf: velocidad hacia delante; vd: hacia la derecha; wr: giro a la derecha (rad/s); st: volante (-1 a 1, derecha +);
 * carga: fuerza que soporta cada rueda [di, dd, ti, td], o 0 si no toca; pega: agarre lateral según la inclinación; tira: tracción según la inclinación.
 * Devuelve [adelante, derecha, giro] como aceleraciones. No incluye la retención sin gas ni el muro (ver `retiene`).
 */
export function fuerzas(e, vf, vd, wr, st, gas, freno, carga, dt, pega = 1, tira = 1, ruedas = null) {
  const suelo = carga[0] + carga[1] + carga[2] + carga[3] > 0; caja(e, vf, gas, freno, suelo, dt);
  S[0] = S[1] = S[2] = 0; if (!suelo) { e.traza = 0; e.exige = 0; e.frenoF = 0; return S; }
  // `ruedas`: el suelo que pisa cada una. El motor, el freno y el derrape mandan según la delantera izquierda
  const sup = ruedas ? SUP[ruedas[0]] : null, ag = i => (ruedas && SUP[ruedas[i]]?.ag) ?? 1;
  const kmh = vf * KMH, v = Math.hypot(vf, vd), libre = !sup && !E.puro && freno <= .1, max = (libre ? ladoF : lado)(kmh), giro = st * Math.asin(1 / (Math.abs(vf) * E.dir1 + E.dir0)), co = Math.cos(giro), si = Math.sin(giro);
  // --- cada rueda empuja contra su propio resbalón; si pide más que su tope, desliza y agarra bastante menos
  let algo = 0, pide = 0, sobra = 0, traza = 0, exige = 0, ax = 0, ay = 0, par = 0;
  for (let i = 0; i < 4; i++) {
    if (!(carga[i] > 0)) { e.desl[i] = 0; continue; }
    const del = i < 2, u = del ? vd * co - vf * si : vd, q = -E.rigidez * u, m = max * ag(i) * pega * agarreDe(carga[i]) * (e.desl[i] ? (libre ? E.fondo.desliza : E.desliza) * (freno > .1 ? E.bloquea : 1) : 1);
    let f = q; e.desl[i] = 0; if (Math.abs(q) > m) { e.desl[i] = algo = 1; f = (1 - E.sobra) * (q > 0 ? m : -m) + E.sobra * q; }
    if (m > 0) exige = Math.max(exige, Math.abs(q) / m);
    ay += del ? f * co : f; if (del) ax -= f * si;
  }
  // --- giro: manda el volante, y el propio resbalón de cada eje lo amortigua. Con el volante recto el giro se apaga y el rumbo se queda
  const ve = v < .7 ? 0 : v < E.despacio ? Math.sin(v / E.despacio * Math.PI / 2) : 1, al = e.reversa ? -1 : 1;
  for (const h of [E.palanca, -E.palanca]) {
    const q = -E.rigidez * (vd + wr * h); const tm = max * ag(h > 0 ? 0 : 2); if (Math.abs(q) > tm) { pide += 2 * Math.abs(q); sobra += 2 * tm; traza = 1; }
    par += 2 * h * (E.par * q + (h > 0 ? al * ve * st * (libre ? giraF : gira)(kmh) : 0));
  }
  // --- marcha atrás
  if (freno > .1 && vf < E.vReversa && Math.abs(vd) < 2) e.reversa = 1;
  if (gas > .1 && (vf > -.6 || Math.abs(vd) > 2)) e.reversa = 0; // casi parado ya vale: con la trasera contra un muro nunca llega a ir hacia delante
  if (gas < .1 && freno < .1) e.reversa = vf > 0 || Math.abs(vf) < 2 ? 0 : 1;
  if (vf > 0 && e.turboT > 0) e.reversa = 0;
  // --- motor: pierde tracción cuanto más se cruza el coche, y no empuja mientras cambia de marcha
  const pierde = sobra ? tope((pide - sobra) / sobra, 1) : sup && traza ? 1 : 0, base = e.reversa ? marchaAtras(kmh) : motor(kmh);
  const tiro = e.modo === 1 ? 0 : (pierde * E.patina + (1 - pierde) * base) * (sup ? sup.mo : 1);
  ax += (e.turboT > 0 ? E.turbo * base : 0) * tira + (e.reversa ? -freno : gas) * tiro * tira;
  // --- freno: al llegar a su tope bloquea las cuatro ruedas. En recto frena a tope; si además hay que girar, el coche se va deslizando hasta que se suelta
  let fr = 0; const va = Math.abs(vf), pisa = vf > 0 ? freno : gas > .1 ? gas : 0;
  if (pisa > 0 && va > 0 && !(e.reversa && vf <= 0 && !gas)) {
    fr = (E.freno1 * va + E.freno0) * pisa; for (const d of e.desl) if (d) fr *= E.porRueda;
    const m = (vf > 0 ? E.freno : E.frenoAtras) * (algo ? 2 : 1) * (sup ? sup.fr : 1); if (fr > m) { fr = m; traza = 1; e.desl[0] = e.desl[1] = e.desl[2] = e.desl[3] = 1; }
    fr = Math.min(fr, va / dt); ax -= Math.sign(vf) * fr * tira;
  }
  if (sup?.roza && freno > .1 && vf > 6 && ruedas.every(x => SUP[x] === sup)) ax -= sup.roza * vf;
  e.traza = traza; e.exige = exige; e.frenoF = fr;
  S[0] = ax; S[1] = ay; S[2] = par * E.inercia; return S;
}

/** Retención (1/s) que se aplica a toda la velocidad: al soltar el gas, también en el aire, y al rozar un muro. */
export function retiene(e, v, gas, freno, suelo = 1) {
  if (v < 1e-3) return 0; let k = 0;
  if ((e.reversa ? freno : gas) < 1e-3) k += E.suelto0 / v + E.suelto1;
  if (e.paredT > 0) k += pared(v * KMH) / v; if (!E.puro && suelo) k += viento(v * KMH) / v;
  return k;
}
