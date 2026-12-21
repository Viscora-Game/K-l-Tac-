// Site üzerinden güncelleme: sw.js (tools/build-web.js üretir) oyunu cihazda saklar, internetsiz açılır.
// Yeni sürüm arkada iner; açılışta ya da ana menüdeyken hemen, oyun sürüyorsa sonraki açılışta geçerli olur.
(function () {
  const G = globalThis.G, IDLE = ['opening', 'title'];
  if (location.protocol !== 'https:' || !navigator.serviceWorker) return; // geliştirirken dosyalar saklanmaz
  let fresh = null, asked = false, screen = null;
  const apply = () => { if (fresh && !asked && IDLE.includes(screen)) { asked = true; fresh.postMessage('geç'); } };
  const watch = (w) => { if (!w) return; const ok = () => { if (w.state === 'installed' && navigator.serviceWorker.controller) { fresh = w; apply(); } }; ok(); w.addEventListener('statechange', ok); };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (asked) location.reload(); });
  addEventListener('load', async () => {
    try { const reg = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }); watch(reg.waiting || reg.installing); reg.addEventListener('updatefound', () => watch(reg.installing)); document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); }); } catch (e) { /* çevrimdışı kopya olmadan da oynanır */ }
  });
  const was = G.app.onScreen; G.app.onScreen = (name, cur) => { screen = name; if (was) was(name, cur); apply(); };
})();
