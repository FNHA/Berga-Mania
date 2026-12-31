// Medidas del coche que comparten el modelo, la sombra y la física: altura del centro de masas, radio de rueda y centro entre ejes.
export const HC = .46, RUEDA = .375, Z0 = -.086;
/** La silueta: más baja, más ancha de caderas y con el morro afilado. Solo se ve; los choques no cambian. */
export function forma(x, y, z) {
  const s = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }, morro = s(1.25, 2.2, z), cadera = s(.35, .9, -z) * (1 - s(1.7, 2.1, -z));
  if (y > .75) y = .75 + (y - .75) * .82;
  y -= morro * .14 * s(.35, .8, y);
  return [x * (1.035 + .06 * cadera - .12 * morro), y, z + .13 * morro];
}
/** Las ruedas, algo más grandes que las de la física. */
export const GORDA = 1.11;
export const REPOSO = .1875; // lo que se hunden los amortiguadores con el coche quieto
