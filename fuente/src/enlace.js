// Enlace entre la tele y el teléfono que hace de mando. Los dos se encuentran a través de repetidores públicos MQTT (protocolo de
// mensajería) con cifrado AES-GCM, y después intentan hablarse directamente por WebRTC (conexión entre dos aparatos), que en la
// misma wifi tarda unos pocos milisegundos. Si no se puede, siguen por el repetidor. La sala y la clave van en el QR.
const BROKERS = () => window.__MQTT || ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://broker-cn.emqx.io:8084/mqtt'];
const ICE = () => window.__ICE || [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
const b64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), des = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
export const azar = n => { const a = 'abcdefghijkmnpqrstuvwxyz23456789'; return [...crypto.getRandomValues(new Uint8Array(n))].map(x => a[x % a.length]).join(''); };
export function salaNueva() { return { id: azar(10), k: b64(crypto.getRandomValues(new Uint8Array(16))) }; }
const te = new TextEncoder(), td = new TextDecoder();

/** Cliente MQTT 3.1.1 mínimo (sin acuses) que se reconecta solo. */
function repetidor(url, tema, llega, cambia) {
  let ws, buf = new Uint8Array(0), vivo = false, fin = false, ping, espera = 1500;
  const str = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; }, pkt = (h, cuerpo) => { const L = []; let n = cuerpo.length; do { let d = n % 128; n = n / 128 | 0; if (n) d |= 128; L.push(d); } while (n); const o = new Uint8Array(1 + L.length + cuerpo.length); o[0] = h; o.set(L, 1); o.set(cuerpo, 1 + L.length); return o; }, manda = u => { if (ws?.readyState === 1) ws.send(u); };
  const lee = () => { for (;;) { if (buf.length < 2) return; let m = 1, v = 0, i = 1, b; do { if (i >= buf.length) return; b = buf[i++]; v += (b & 127) * m; m *= 128; } while (b & 128 && i < 6); if (buf.length < i + v) return; const h = buf[0], c = buf.subarray(i, i + v); buf = buf.slice(i + v);
    if (h >> 4 === 2) { if (c[1]) return ws.close(); vivo = true; espera = 1500; manda(pkt(0x82, [0, 1, ...str(tema), 0])); cambia(true); } else if (h >> 4 === 3) { const n = c[0] << 8 | c[1]; llega(c.slice(2 + n + ((h >> 1) & 3 ? 2 : 0))); } } };
  const abre = () => { if (fin) return; buf = new Uint8Array(0); try { ws = new WebSocket(url, 'mqtt'); } catch { return setTimeout(abre, espera = Math.min(20000, espera * 2)); } ws.binaryType = 'arraybuffer'; const tope = setTimeout(() => { if (!vivo) ws.close(); }, 8000);
    ws.onopen = () => manda(pkt(0x10, [...str('MQTT'), 4, 2, 0, 40, ...str('bm' + azar(14))]));
    ws.onmessage = e => { const u = new Uint8Array(e.data), n = new Uint8Array(buf.length + u.length); n.set(buf); n.set(u, buf.length); buf = n; lee(); };
    ws.onclose = () => { const era = vivo; vivo = false; clearTimeout(tope); clearInterval(ping); if (fin) return; cambia(false); setTimeout(abre, era ? 700 : (espera = Math.min(20000, espera * 1.7))); };
    ws.onerror = () => { }; ping = setInterval(() => manda(new Uint8Array([0xC0, 0])), 25000); };
  abre();
  return { get vivo() { return vivo; }, envia(t, u) { if (vivo) manda(pkt(0x30, [...str(t), ...u])); }, cierra() { fin = true; clearInterval(ping); ws?.close(); } };
}

async function cifra(sala) {
  const k = await crypto.subtle.importKey('raw', des(sala.k), 'AES-GCM', false, ['encrypt', 'decrypt']);
  return {
    async cierra(o) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, te.encode(JSON.stringify(o)))), u = new Uint8Array(12 + c.length); u.set(iv); u.set(c, 12); return u; },
    async abre(u) { try { return JSON.parse(td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.subarray(0, 12) }, k, u.subarray(12)))); } catch { return null; } },
  };
}
const reunido = pc => new Promise(si => { if (pc.iceGatheringState === 'complete') return si(); const t = setTimeout(si, 2500); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); si(); } }); });

/** La tele. `llega(datos, quien)` por cada mensaje de un teléfono; `cambia()` cuando entra o sale uno o cambia la red. */
export async function tele(sala, llega, cambia) {
  const C = await cifra(sala), base = 'bm/v1/' + sala.id, T = new Map(); let L = [];
  const uno = q => { let t = T.get(q); if (!t) { T.set(q, t = { u: 0, li: 0, visto: 0 }); setTimeout(cambia); } return t; };
  const porRed = async (q, o) => { const t = T.get(q); if (t) L[t.li]?.envia(base + '/p/' + q, await C.cierra(o)); };
  const recibe = (q, m, t) => { t.visto = Date.now(); if (m.k === 'adios') { t.pc?.close(); T.delete(q); return cambia(); } if (m.n !== undefined) { if (m.n <= t.u) return; t.u = m.n; } llega(m, q); };
  const oferta = async (q, t, sdp) => {
    t.pc?.close(); if (!window.RTCPeerConnection) return; const pc = t.pc = new RTCPeerConnection({ iceServers: ICE() });
    pc.ondatachannel = e => { const c = e.channel; c.onopen = () => { t.canal = c; cambia(); }; c.onclose = () => { if (t.canal === c) t.canal = null; cambia(); }; c.onmessage = v => { try { recibe(q, JSON.parse(v.data), t); } catch { } }; if (c.readyState === 'open') c.onopen(); };
    await pc.setRemoteDescription({ type: 'offer', sdp }); await pc.setLocalDescription(await pc.createAnswer()); await reunido(pc); porRed(q, { k: 'respuesta', sdp: pc.localDescription.sdp });
  };
  L = BROKERS().map((url, li) => repetidor(url, base + '/tv', async u => { const m = await C.abre(u); if (!m || typeof m.id !== 'string' || m.id.length > 20) return; const t = uno(m.id); t.li = li; if (m.k === 'oferta') { if (t.sdp !== m.sdp) { t.sdp = m.sdp; t.u = 0; oferta(m.id, t, m.sdp).catch(() => { }); } return; } recibe(m.id, m, t); }, () => cambia()));
  const limpia = setInterval(() => { for (const [q, t] of T) if (Date.now() - t.visto > 20000 && !t.canal) { t.pc?.close(); T.delete(q); cambia(); } }, 5000);
  return {
    get enRed() { return L.some(l => l.vivo); }, get moviles() { return T.size; }, get directos() { return [...T.values()].filter(t => t.canal).length; },
    aTodos(o) { for (const [q, t] of T) if (t.canal?.readyState === 'open') t.canal.send(JSON.stringify(o)); else porRed(q, o); },
    cierra() { clearInterval(limpia); for (const t of T.values()) t.pc?.close(); for (const l of L) l.cierra(); T.clear(); },
  };
}

/** El teléfono. `envia(o)` manda por donde mejor se pueda; `llega(m)` recibe lo de la tele; `cambia()` avisa de la conexión. */
export async function movil(sala, llega, cambia) {
  const C = await cifra(sala), base = 'bm/v1/' + sala.id, id = azar(10); let L = [], cur = -1, visto = 0, pc, canal, n = 0, ofrecido = 0, ultima = 0;
  const porRed = async o => { const u = await C.cierra({ ...o, id }); if (L[cur]?.vivo) L[cur].envia(base + '/tv', u); else for (const l of L) l.envia(base + '/tv', u); };
  const directo = async () => {
    if (!window.RTCPeerConnection || canal?.readyState === 'open' || Date.now() - ofrecido < 8000) return; ofrecido = Date.now(); pc?.close(); pc = new RTCPeerConnection({ iceServers: ICE() });
    const c = pc.createDataChannel('mando', { ordered: false, maxRetransmits: 0 }); c.onopen = () => { canal = c; cambia(); }; c.onclose = () => { if (canal === c) { canal = null; cambia(); } }; c.onmessage = e => { visto = Date.now(); try { llega(JSON.parse(e.data)); } catch { } };
    await pc.setLocalDescription(await pc.createOffer()); await reunido(pc); porRed({ k: 'oferta', sdp: pc.localDescription.sdp });
  };
  L = BROKERS().map((url, li) => repetidor(url, base + '/p/' + id, async u => { const m = await C.abre(u); if (!m) return; visto = Date.now(); if (cur < 0 || !L[cur]?.vivo) cur = li; if (m.k === 'respuesta') { if (pc?.signalingState === 'have-local-offer') pc.setRemoteDescription({ type: 'answer', sdp: m.sdp }).catch(() => { }); return; } llega(m); }, si => { if (si) porRed({ k: 'hola' }); cambia(); }));
  addEventListener('pagehide', () => porRed({ k: 'adios' }));
  setInterval(() => { if (L.some(l => l.vivo)) directo().catch(() => { }); if (canal?.readyState !== 'open') porRed({ k: 'hola' }); cambia(); }, 3000);
  return {
    get via() { return canal?.readyState === 'open' ? 'directo' : Date.now() - visto < 9000 ? 'red' : ''; },
    envia(o) { o.n = ++n; if (canal?.readyState === 'open') canal.send(JSON.stringify(o)); else if (Date.now() - ultima > 60 || o.ya) { ultima = Date.now(); porRed(o); } },
  };
}
