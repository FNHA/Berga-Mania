// a partir de qué velocidad el freno cruza el coche, según el tiempo que lleva girando
import { prueba } from './llano.mjs';
for (const T of [.3, .4, .5, .6, .8]) { let r = 0; for (let v = 120; v < 330 && !r; v += 1) { let x = 0, vf = 0; prueba(v, (t, c) => { if (t >= T && !vf) vf = c.vel * 3.6; x = Math.max(x, Math.abs(c.beta) * 57.3); return { steer: 1, gas: t < T ? 1 : 0, brake: t < T ? 0 : 1 }; }, T + .5); if (x > 6) r = vf; } console.log(`tras girar ${T} s: derrapa al frenar desde ${r ? r.toFixed(0) + ' km/h' : 'nunca'}`); }
