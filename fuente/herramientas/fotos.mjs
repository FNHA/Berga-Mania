// node herramientas/fotos.mjs : hace una foto de cada circuito de las copas y las deja, pequeñas, en src/fotos-datos.js.
// Hay que repetirlo si cambian los circuitos o los paisajes. Necesita node build.mjs antes, y PW (playwright) y CHROME si no están donde siempre.
import fs from 'fs'; const { chromium } = await import(process.env.PW || '/home/claude/fronteras/tests/node_modules/playwright/index.mjs');
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio'] }), p = await b.newPage({ viewport: { width: 640, height: 360 } });
await p.goto('file://' + process.cwd() + '/dist/index.html'); await p.waitForFunction(() => window.__ca?.state === 'menu' && __ca.tr, null, { timeout: 90000 });
const F = await p.evaluate(async () => {
  const O = {}; __ca.stop(); __ca.quality('ultra'); const c = __ca.cam.c, lz = document.createElement('canvas'); lz.width = 288; lz.height = 162; const g = lz.getContext('2d'); g.imageSmoothingQuality = 'high';
  const mira = (t, suelo) => { // el sitio desde el que se ve más pista, con lo más vistoso (looping, tirabuzón o lo más alto) hacia el centro
    const P = t.pts, loop = P.findIndex(q => q.loop), alto = P.reduce((m, q, i) => q.p[1] > P[m].p[1] ? i : m, 0), k = loop > 0 ? Math.min(P.length - 1, loop + 25) : alto, o = P[k].p; let mejor = -1, r = null;
    for (let a = 0; a < 24; a++) for (const [d, h] of [[118, 38], [150, 48], [190, 62]]) { const an = a / 24 * 6.2832, x = o[0] + Math.cos(an) * d, z = o[2] + Math.sin(an) * d, y = Math.max(o[1] + h, suelo(x, z) + 24); let n = 0; const fx = o[0] - x, fz = o[2] - z, l = Math.hypot(fx, fz);
        for (let i = 0; i < P.length; i += 6) { const q = P[i].p, dx = q[0] - x, dz = q[2] - z, D = Math.hypot(dx, dz), co = (dx * fx + dz * fz) / (D * l || 1); if (D > 26 && D < 420 && co > .84) n += 1 / (1 + D / 170); if (D < 24 && Math.abs(q[1] - y) < 16) n -= 6; } if (loop > 0) { const w = P[k].r, ab = Math.abs((fx * w[0] + fz * w[2]) / l); n *= ab < .5 ? .35 : ab > .93 ? .8 : 1; } if (n > mejor) { mejor = n; r = [x, y, z, o]; } }
    return r; };
  for (let i = 0; i < __ca.lista('fijos').length; i++) { await __ca.mapaFijo(i); __ca.dibuja(); const [x, y, z, o] = mira(__ca.tr, __ca.tr.suelo); c.position.set(x, y, z); c.up.set(0, 1, 0); c.clearViewOffset(); c.fov = 52; c.updateProjectionMatrix(); c.lookAt(o[0], o[1] - 4, o[2]); c.updateMatrixWorld(); __ca.scene.traverse(q => { if (q === __ca.fx) q.visible = false; }); const v = __ca.M.es.children.filter(q => q.type === 'Group' && q !== __ca.M.mapa.pista.grupo && q !== __ca.M.mapa.deco.grupo && q.visible); v.forEach(q => { q.visible = false; }); __ca.U.uCocheN.value = 0; __ca.M.dibuja(c, { t: 12, coche: null }); g.drawImage(__ca.renderer.domElement, 0, 0, 288, 162); v.forEach(q => { q.visible = true; }); O['f' + i] = lz.toDataURL('image/webp', .62); }
  return O;
});
const O = F; for (const [t, k] of Object.entries({ desierto: 'f0', valle: 'f13', costa: 'f9', noche: 'f6' })) O[t] = O[k]; // la de cada paisaje, para los mapas al azar
fs.writeFileSync('src/fotos-datos.js', 'window.FOTOS=' + JSON.stringify(O) + ';'); console.log((fs.statSync('src/fotos-datos.js').size / 1024 | 0) + ' KB'); await b.close();
