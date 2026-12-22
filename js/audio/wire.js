// Sesi oyuna bağlayan genel işler: ilk dokunuşta açma, sekme gizlenince susturma, düğme sesleri, ekrana göre müzik.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, A = G.audio;
  for (const type of ['pointerdown', 'pointerup', 'keydown']) addEventListener(type, A.unlock, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { const c = A.context(); if (!c) return; if (document.hidden) c.suspend().catch(() => {}); else A.unlock(); });
  // Uygulamada ses ilk dokunuşu beklemez. Sistem sesi keserse (arama, reklam, başka uygulama) kendiliğinden geri açılır
  setInterval(() => { if (!document.hidden && !A.on() && (A.context() || globalThis.KulApp)) A.unlock(); }, 1000);
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.sfx !== 'none') G.sfx(b.dataset.sfx || (b.matches('[role=switch]') ? 'toggle' : b.matches('.primary, .enter, .camp-chest, #nav button') ? 'open' : 'tap'));
  }, true);

  // Ekran kendi müziğini { music: [tema, yoğunluk] } ile söyler; ekip, mağaza ve ayarlarda çalan ezgi sakin hâliyle sürer
  G.app.onScreen = (name, screen) => {
    const here = () => D.stages[Math.min(S.get().cleared, D.stages.length - 1)].theme;
    const pick = screen.music || { title: ['title'], create: ['camp'], cinema: ['intro'], map: [here()] }[name];
    G.music.play(...(pick || [G.music.playing().name || (S.hasGame() ? here() : 'title')]));
  };
})();
