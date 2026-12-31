// Medidas del coche que comparten el modelo, la sombra y la física: altura del centro de masas, radio de rueda y centro entre ejes.
export const HC = .46, RUEDA = .375, Z0 = -.086;
/** La silueta: más baja, más ancha de caderas y con el morro afilado. Solo se ve; los choques no cambian. */
export function forma(x, y, z) {
  const s = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }, morro = s(1.25, 2.2, z), cadera = s(.35, .9, -z) * (1 - s(1.7, 2.1, -z));
  if (y > .75) y = .75 + (y - .75) * .82;
  y -= morro * .14 * s(.35, .8, y);
  x *= 1.035 + .06 * cadera - .12 * morro; z += .13 * morro;
  // los pasos de rueda: la chapa que cae donde gira una rueda se aparta, para que no se atraviesen ni al hundirse el amortiguador
  // (se mueve radialmente y sin aplastar unas capas contra otras; hacia dentro se va perdiendo, para no romper la chapa)
  const cy = RUEDA * GORDA, R = cy + .04, R2 = R + .11;
  for (const [ex, ez, w] of EJES) {
    const dentro = Math.abs(ex) - w / 2 - .04, k0 = s(dentro - .3, dentro, Math.abs(x)); if (ex * x < 0 || !k0 || y < cy - .12) continue;
    const dy = y - cy, dz = z - ez, d = Math.hypot(dy, dz); if (d < R2 && d > 1e-3) { const k = 1 + k0 * ((R + d * (R2 - R) / R2) / d - 1); y = cy + dy * k; z = ez + dz * k; }
  }
  return [x, y, z];
}
/** Las ruedas, algo más grandes que las de la física. */
export const GORDA = 1.11;
/** Dónde van las ruedas (x, z) y lo anchas que son. */
export const EJES = [[1.005, 1.55, .32], [-1.005, 1.55, .32], [1.03, -1.314, .42], [-1.03, -1.314, .42]];
export const REPOSO = .1875; // lo que se hunden los amortiguadores con el coche quieto
