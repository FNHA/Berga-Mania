import * as F from '../src/phys.js'; import { nueva, resumen } from './humanos.mjs';
const V = [['bueno', { lat: .16, ruido: .6 }], ['normal', { lat: .22, ruido: 1.2, prudencia: .95 }], ['novato', { lat: .28, ruido: 2, prudencia: .88 }]];
const casos = JSON.parse(process.argv[2]);
for (const c of casos) { const ant = {}; for (const k in c) { ant[k] = F.P[k]; F.P[k] = c[k]; } console.log(JSON.stringify(c)); for (const [n, o] of V) console.log('  ' + n.padEnd(8), resumen(nueva, o)); for (const k in ant) F.P[k] = ant[k]; }
