// La gente de la acera de Casa Primos: cinco de pie mirando la carrera y uno que ha llegado en bici.
import { FACH as Q } from './capas.js';
import { Pila, lin } from './pila.js';
import { sampleAt } from './track.js';

const PIEL = lin('#efc3a0'), MORENO = lin('#b0754c'), NEGRO = lin('#151110'), CASTANO = lin('#2a1810'), OJO = lin('#1b1512'), METAL = lin('#3b4145'), GOMA = lin('#17181a');

/** Dibuja en `M` con coordenadas de la persona: x a su izquierda o derecha, y arriba, z hacia donde mira. */
function taller(M, x0, y0, z0, giro) {
  const c = Math.cos(giro), s = Math.sin(giro), P = (x, y, z) => [x0 + x * c + z * s, y0 + y, z0 - x * s + z * c];
  /** Un bloque que puede estrecharse: abajo (ancho, fondo) y arriba (ancho, fondo). */
  const bloque = (ya, yb, a0, f0, a1, f1, col, cx = 0, cz = 0) => {
    const R = (y, a, f) => [P(cx - a / 2, y, cz - f / 2), P(cx + a / 2, y, cz - f / 2), P(cx + a / 2, y, cz + f / 2), P(cx - a / 2, y, cz + f / 2)], A = R(ya, a0, f0), B = R(yb, a1, f1), o = P(cx, (ya + yb) / 2, cz), uv = [0, 0, .1, .1];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; M.fuera(o, A[i], A[j], B[j], B[i], uv, Q.liso, col); }
    M.fuera(o, B[0], B[1], B[2], B[3], uv, Q.liso, col); M.fuera(o, A[0], A[1], A[2], A[3], uv, Q.liso, col);
  };
  const palo = (a, b, g, col) => M.barra(P(...a), P(...b), g, col);
  return { bloque, palo };
}

/** La cabeza, con la barbilla en (cx, y, cz). */
function cabeza(T, y, cz, { piel, pelo, largo, gorra, barba }, H) {
  const h = .135 * H;
  T.bloque(y, y + h * .3, .13, .14, .17, .19, piel, 0, cz); T.bloque(y + h * .3, y + h, .17, .19, .16, .18, piel, 0, cz);
  for (const x of [-.042, .042]) T.bloque(y + h * .56, y + h * .66, .03, .012, .03, .012, OJO, x, cz + .097);
  if (barba) { T.bloque(y - .02, y + h * .34, .145, .055, .183, .075, NEGRO, 0, cz + .075); for (const x of [-.086, .086]) T.bloque(y + h * .2, y + h * .62, .014, .07, .014, .07, NEGRO, x, cz + .045); }
  T.bloque(y + h * .8, y + h * 1.08, .186, .205, .15, .165, pelo, 0, cz - .006); T.bloque(y + h * .35, y + h * .82, .178, .05, .178, .05, pelo, 0, cz - .092);
  if (largo) { T.bloque(y - h * 1.7, y + h * .75, .25, .06, .2, .065, pelo, 0, cz - .105); for (const x of [-.112, .112]) T.bloque(y - h * 1.5, y + h * .9, .06, .1, .045, .12, pelo, x, cz - .02); }
  if (gorra) { T.bloque(y + h * .82, y + h * 1.16, .2, .22, .15, .17, gorra, 0, cz - .004); T.bloque(y + h * .83, y + h * .9, .15, .13, .15, .13, gorra, 0, cz + .165); }
}

/** De pie. `saluda`: con un brazo en alto. */
function persona(T, p) {
  const { alto: H, piel, ropa, pant, zapato = GOMA, ancho = .44, saluda, camisa } = p, cadera = .47 * H, hombro = .815 * H;
  for (const x of [-.1, .1]) { T.bloque(0, .07, .12, .26, .11, .22, zapato, x * 1.05, .03); T.bloque(.06, cadera, .12, .14, .17, .19, pant, x); }
  T.bloque(cadera - .03, cadera + .1, .34, .21, .32, .2, pant); T.bloque(cadera + .08, hombro, ancho * .72, .2, ancho, .24, ropa);
  if (camisa) { T.bloque(cadera + .2, hombro - .01, .03, .012, .15, .012, camisa, 0, .123); } // el cuello de la camisa bajo la chaqueta
  T.bloque(hombro, .86 * H, .09, .1, .09, .1, piel);
  for (const k of [-1, 1]) {
    const x = k * (ancho / 2 + .045), sube = saluda === k, codo = sube ? [x + k * .2, hombro - .02, .03] : [x + k * .03, hombro - .31, 0], mano = sube ? [x + k * .24, hombro + .34, .06] : [x + k * .045, hombro - .6, .05];
    T.palo([x - k * .02, hombro - .04, 0], codo, .052, ropa); T.palo(codo, mano, .042, p.manga === 'corta' ? piel : ropa); T.palo(mano, [mano[0], mano[1] + (sube ? .09 : -.09), mano[2]], .036, piel);
  }
  cabeza(T, .86 * H - .005, 0, p, H);
}

/** En bicicleta, mirando hacia donde va. */
function ciclista(T, p) {
  const { piel, ropa, pant } = p, R = .33, cuadro = lin('#c3362b');
  for (const z of [-.53, .53]) { for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832, b = (i + 1) / 14 * 6.2832; T.palo([0, R + Math.sin(a) * R, z + Math.cos(a) * R], [0, R + Math.sin(b) * R, z + Math.cos(b) * R], .026, GOMA); } for (let i = 0; i < 4; i++) { const a = i / 4 * 3.1416 + .3; T.palo([0, R - Math.sin(a) * R, z - Math.cos(a) * R], [0, R + Math.sin(a) * R, z + Math.cos(a) * R], .006, METAL); } }
  const eje = [0, .3, -.06], sillin = [0, .83, -.2], dir = [0, .86, .34];
  for (const [a, b] of [[[0, R, -.53], eje], [eje, sillin], [[0, R, -.53], sillin], [eje, dir], [sillin, dir], [dir, [0, R, .53]]]) T.palo(a, b, .022, cuadro);
  T.palo(dir, [0, 1.02, .36], .018, METAL); T.palo([-.24, 1.02, .36], [.24, 1.02, .36], .018, METAL); T.bloque(.83, .87, .1, .24, .09, .22, GOMA, 0, -.22);
  const cadera = [0, .95, -.18], pecho = [0, 1.4, .09];
  for (const [x, rod, pie] of [[-.11, [-.24, .52, -.08], [-.29, .06, -.06]], [.11, [.13, .82, .12], [.14, .42, -.12]]]) { T.palo([x, cadera[1], cadera[2]], rod, .065, pant); T.palo(rod, pie, .048, pant); T.bloque(pie[1] - .05, pie[1] + .02, .1, .22, .09, .2, GOMA, pie[0], pie[2] + .05); }
  T.palo(cadera, [0, 1.14, -.05], .13, ropa); T.palo([0, 1.1, -.08], pecho, .16, ropa);
  for (const k of [-1, 1]) { const codo = [k * .27, 1.16, .2]; T.palo([k * .18, 1.36, .08], codo, .048, ropa); T.palo(codo, [k * .22, 1.03, .36], .038, piel); }
  T.palo(pecho, [0, 1.52, .14], .045, piel);
  cabeza(T, 1.49, .17, p, 1.75);
}

// dónde va cada uno: [metro de la vuelta, separación desde el borde de la calzada, cuánto se gira hacia los que llegan]
const GRUPO = [
  [322.4, .82, .5, { alto: 1.80, piel: PIEL, pelo: NEGRO, ropa: lin('#26344f'), camisa: lin('#f1efe8'), pant: lin('#b8a988'), zapato: lin('#4a2c1c'), ancho: .48 }],          // el señor
  [323.8, 1.0, .25, { alto: 1.70, piel: PIEL, pelo: NEGRO, gorra: lin('#c9342c'), ropa: lin('#8b9096'), pant: lin('#2d3c5c'), zapato: lin('#e8e6e0') }],
  [325.2, .8, .4, { alto: 1.75, piel: MORENO, pelo: NEGRO, barba: true, ropa: lin('#f3f1ea'), pant: lin('#2f4c78'), manga: 'corta', saluda: 1 }],
  [326.6, .98, .2, { alto: 1.77, piel: MORENO, pelo: NEGRO, barba: true, ropa: lin('#2f7d52'), pant: lin('#26282c'), manga: 'corta' }],
  [328.0, .82, .3, { alto: 1.75, piel: PIEL, pelo: CASTANO, largo: true, ropa: lin('#e7b53c'), pant: lin('#33405f'), zapato: lin('#f0eee8'), ancho: .39, manga: 'corta', saluda: -1 }]
];
const BICI = { s: 330, sep: 1.0, vuelta: .15, piel: PIEL, pelo: NEGRO, barba: true, ropa: lin('#2a9bd1'), pant: lin('#1d1f23') };

export function personas(tr, alto, mat, grupo, suelta) {
  const sitio = (s, sep) => { const m = sampleAt(tr, s), d = -(m.w + sep), x = m.p[0] + m.r[0] * d, z = m.p[2] + m.r[2] * d; return { x, y: alto(x, z), z, hacia: Math.atan2(m.r[0], m.r[2]), atras: Math.atan2(-m.t[0], -m.t[2]), t: m.t }; };
  const M = new Pila();
  for (const [s, sep, vuelta, p] of GRUPO) { const a = sitio(s, sep), dif = Math.atan2(Math.sin(a.atras - a.hacia), Math.cos(a.atras - a.hacia)); persona(taller(M, a.x, a.y, a.z, a.hacia + dif * vuelta), p); }
  const gente = M.malla(mat); grupo.add(gente); suelta.push(gente.geometry);
  // el de la bici ya está con ellos, parado, con un pie en el suelo
  const a = sitio(BICI.s, BICI.sep), dif = Math.atan2(Math.sin(a.hacia - a.atras), Math.cos(a.hacia - a.atras)), B = new Pila();
  ciclista(taller(B, a.x, a.y, a.z, a.atras + dif * BICI.vuelta), BICI); const bici = B.malla(mat); bici.name = 'ciclista'; grupo.add(bici); suelta.push(bici.geometry);
}
