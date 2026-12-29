// Copia para jugar sin conexión y botón de instalar, solo en la página web (dentro de otra aplicación no hace nada).
export const sinred = { lista: false, instala: null, cambia: () => { } };
if (/^https:$/.test(location.protocol) && /(^|\.)github\.io$/.test(location.hostname) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', e => { if (e.data?.t === 'swready' && !sinred.lista) { sinred.lista = true; sinred.cambia(); } });
      const alta = () => navigator.serviceWorker.register('sw.js').then(r => { const pregunta = () => (r.active || navigator.serviceWorker.controller)?.postMessage('status'); pregunta(); navigator.serviceWorker.ready.then(pregunta); setTimeout(() => r.update().catch(() => { }), 8000); }).catch(() => { });
      document.readyState === 'complete' ? alta() : addEventListener('load', alta);
    }
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); sinred.instala = e; sinred.cambia(); }); addEventListener('appinstalled', () => { sinred.instala = null; sinred.cambia(); });
  } catch { /* sin permiso: se juega igual, con conexión */ }
}
/** Al salir una versión nueva se renueva también la copia guardada. */
export const renueva = () => { try { navigator.serviceWorker?.getRegistration().then(r => r?.update()).catch(() => { }); } catch { /* da igual */ } };
