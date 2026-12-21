// Yatay ekran: dokunmatik cihazda tam ekrana geçip yönü kilitler. Desteklemeyen tarayıcıda "yan çevir" ekranı görünür (css/base.css).
(function () {
  const G = globalThis.G;
  const upright = matchMedia('(orientation: portrait) and (max-width: 640px)'), touch = matchMedia('(pointer: coarse)');
  async function fullscreen(on) {
    try {
      if (!on) { await document.exitFullscreen(); return; }
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
      await screen.orientation.lock('landscape');
    } catch (e) { /* desteklenmiyorsa yan çevir ekranı devreye girer */ }
  }
  G.screenLock = {
    fullscreen, isFull: () => !!document.fullscreenElement, canFull: () => !!document.fullscreenEnabled,
    enterPlay: () => { if (touch.matches) fullscreen(true); }, // oyuna girişte bir kez, dokunuşla
    blocked: () => upright.matches,                            // dikey telefonda savaş bekler
  };
})();
