// Traducción de mandos: el de PS4 tal como lo dan Chrome (standard), Firefox en Windows (sin traducir) y Linux.
const P = (o) => ({ index: 0, connected: true, axes: [], buttons: [], id: '', mapping: '', ...o }), B = (n, on = {}) => Array.from({ length: n }, (_, i) => ({ value: on[i] || 0, pressed: (on[i] || 0) > .5 }));
let act = []; Object.defineProperty(globalThis, 'navigator', { value: { getGamepads: () => act }, configurable: true }); const E = await import('../src/entrada.js'); let malos = 0; const ok = (c, q) => { if (!c) { malos++; console.log('  MAL', q); } };
const CH = 'Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 09cc)', FW = '054c-09cc-Wireless Controller', FL = '054c-09cc-Sony Interactive Entertainment Wireless Controller', XB = 'Xbox 360 Controller (XInput STANDARD GAMEPAD)';
const casos = {
  'Chrome': o => P({ id: CH, mapping: 'standard', axes: [o.x || 0, o.y || 0, 0, 0], buttons: B(18, { 0: o.equis, 1: o.o, 2: o.cu, 3: o.tr, 5: o.r1, 6: o.l2, 7: o.r2, 9: o.op, 12: o.ar, 13: o.ab, 14: o.iz, 15: o.de }) }),
  'Xbox': o => P({ id: XB, mapping: 'standard', axes: [o.x || 0, o.y || 0, 0, 0], buttons: B(17, { 0: o.equis, 1: o.o, 2: o.cu, 3: o.tr, 5: o.r1, 6: o.l2, 7: o.r2, 9: o.op, 12: o.ar, 13: o.ab, 14: o.iz, 15: o.de }) }),
  'Windows sin traducir': o => P({ id: FW, axes: [o.x || 0, o.y || 0, 0, (o.l2 || 0) * 2 - 1, (o.r2 || 0) * 2 - 1, 0, 0, 0, 0, o.ar ? -1 : o.de ? -.4286 : o.ab ? .1429 : o.iz ? .7143 : 1.2857], buttons: B(14, { 0: o.cu, 1: o.equis, 2: o.o, 3: o.tr, 5: o.r1, 6: o.l2 > .1 ? 1 : 0, 7: o.r2 > .1 ? 1 : 0, 9: o.op }) }),
  'Linux sin traducir': o => P({ id: FL, axes: [o.x || 0, o.y || 0, (o.l2 || 0) * 2 - 1, 0, 0, (o.r2 || 0) * 2 - 1, o.iz ? -1 : o.de ? 1 : 0, o.ar ? -1 : o.ab ? 1 : 0], buttons: B(13, { 0: o.equis, 1: o.o, 2: o.tr, 3: o.cu, 5: o.r1, 6: o.l2 > .1 ? 1 : 0, 7: o.r2 > .1 ? 1 : 0, 9: o.op }) }),
};
for (const [n, f] of Object.entries(casos)) {
  const da = o => { act = [f(o)]; return E.lee(1 / 60); }; da({}); da({});
  da({ r2: 1 }); ok(E.ent.gas === 1 && E.ent.brake === 0, n + ': R2 acelera'); da({ r2: .01 }); ok(E.ent.gas === 0, n + ': R2 suelto ' + E.ent.gas); da({ l2: 1 }); ok(E.ent.brake === 1 && E.ent.gas === 0, n + ': L2 frena'); da({}); ok(!E.ent.gas && !E.ent.brake, n + ': todo suelto');
  if (!/sin traducir/.test(n)) { da({ r2: .4 }); ok(E.ent.gas > .3 && E.ent.gas < .7, n + ': gas a medias'); }
  ok(da({ o: 1 }).join() === 'o', n + ': O reinicia'); ok(!da({ o: 1 }).length, n + ': O mantenido no repite'); da({}); ok(da({ equis: 1 }).join() === 'ok', n + ': equis'); ok(E.ent.gas === 0, n + ': la equis no acelera'); da({}); ok(da({ tr: 1 }).join() === 'triangulo', n + ': triángulo'); da({}); ok(da({ cu: 1 }).join() === 'cuadrado', n + ': cuadrado'); da({}); ok(da({ op: 1 }).join() === 'pausa', n + ': opciones'); da({});
  for (const [b, s] of [['ar', 'arriba'], ['ab', 'abajo'], ['iz', 'izq'], ['de', 'der']]) { ok(da({ [b]: 1 }).join() === s, n + ': cruceta ' + s); da({}); }
  da({ x: -1 }); ok(E.ent.steer === -1, n + ': palanca a la izquierda'); da({ x: .5 }); ok(E.ent.steer > .52 && E.ent.steer < .65 && !E.ent.digital, n + ': palanca a medias'); da({ x: .05 }); ok(E.ent.steer === 0, n + ': zona muerta'); da({});
  let c = 0; for (let i = 0; i < 60; i++) c += da({ y: 1 }).filter(x => x === 'abajo').length; ok(c >= 5 && c <= 7, n + ': repetición en menús ' + c); da({});
}
// dos mandos: manda el que se toca
act = [{ ...casos.Xbox({}), index: 0 }, { ...casos.Chrome({ r2: 1 }), index: 1 }]; E.lee(1 / 60); ok(E.ent.gas === 1, 'con dos mandos manda el que se usa');
console.log('mandos: fallos', malos); process.exit(malos ? 1 : 0);
