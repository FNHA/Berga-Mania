/* copia sin conexión del juego: se guarda entera la primera vez y se renueva sola con cada versión */
const V = 'f1285925', ID = 'carreritas', CACHE = ID + '-' + V, FILES = ["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","juego.497b50e4.js","coche-datos.952cb625.js","sonido-datos.97248ef9.js","musica-datos.a67588c8.js","fotos-datos.14d1d288.js","ciudad-datos.3e46dd72.js"];
const avisa = m => self.clients.matchAll({ includeUncontrolled: true, type: 'window' }).then(cs => cs.forEach(c => c.postMessage(m)));
let faena = null;
const guarda = () => faena ||= (async () => {
  const c = await caches.open(CACHE), cola = FILES.slice(); let mal = 0;
  const uno = async () => { while (cola.length) { const f = cola.shift(); try { if (await c.match(f)) continue; let r = /\.[0-9a-f]{8}\.js$/.test(f) ? await caches.match(f) : null; if (!r) { r = await fetch(f, { cache: 'reload' }); if (!r.ok) throw 0; } await c.put(f, r); } catch { mal++; } } };
  await Promise.all([uno(), uno(), uno()]); if (!mal) { await c.put('ready.txt', new Response(V)); avisa({ t: 'swready', v: V }); } faena = null;
})();
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(guarda().catch(() => { })); });
self.addEventListener('activate', e => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith(ID + '-') && k !== CACHE) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('message', e => { if (e.data === 'status') caches.open(CACHE).then(c => c.match('ready.txt')).then(r => { if (r) e.source?.postMessage({ t: 'swready', v: V }); else if (self.navigator.onLine !== false) guarda(); }); });
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET') return; const u = new URL(q.url); if (u.origin !== location.origin || /version\.json$/.test(u.pathname)) return;
  if (q.mode === 'navigate') { // la página, de la red si contesta pronto; si no, la guardada
    e.respondWith((async () => { try { const a = new AbortController(), t = setTimeout(() => a.abort(), 4000), r = await fetch(q, { signal: a.signal }); clearTimeout(t); return r; } catch { return await caches.match('index.html', { ignoreSearch: true }) || await caches.match('./', { ignoreSearch: true }) || Response.error(); } })()); return;
  }
  e.respondWith((async () => await caches.match(q, { ignoreSearch: true }) || fetch(q).catch(() => Response.error()))());
});
