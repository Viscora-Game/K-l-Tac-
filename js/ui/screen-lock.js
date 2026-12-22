// Yatay ekran: dokunmatik cihazda tam ekrana geçip yönü kilitler. Desteklemeyen tarayıcıda "yan çevir" ekranı görünür (css/base.css).
(function () {
  const G = globalThis.G;
  const upright = matchMedia('(orientation: portrait) and (max-width: 640px)'), touch = matchMedia('(pointer: coarse)');
  // Kurulu uygulama zaten tam ekran ve yatay açılır; tarayıcının tam ekranını istemek orada Chrome uyarıları çıkarır
  const APP = 'kul-taci.app', app = !!globalThis.KulApp || (() => { // KulApp: Android paketinin köprüsü (OyunActivity.java)
    try { if (document.referrer.startsWith('android-app://')) sessionStorage.setItem(APP, '1'); return sessionStorage.getItem(APP) === '1'; } catch (e) { return false; }
  })() || matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
  async function fullscreen(on) {
    try {
      if (!on) { await document.exitFullscreen(); return; }
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
      await screen.orientation.lock('landscape');
    } catch (e) { /* desteklenmiyorsa yan çevir ekranı devreye girer */ }
  }
  G.screenLock = {
    fullscreen, isFull: () => !!document.fullscreenElement, canFull: () => !app && !!document.fullscreenEnabled, app: () => app,
    enterPlay: () => { if (touch.matches && !app) fullscreen(true); }, // oyuna girişte bir kez, dokunuşla
    blocked: () => upright.matches,                            // dikey telefonda savaş bekler
  };
})();
