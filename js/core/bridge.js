// Android uygulamasına sorulan işler: G.ask('girisYap') → { ok, data, version }. Cevap uygulamadan bulutCevap ile gelir (OyunActivity.java, cevapla).
(function () {
  const G = globalThis.G, wait = {}; G.told = {}; // told: uygulamanın sorulmadan haber verdiği işler
  // Aynı iş bitmeden ikinci kez istenmez: ikisi de ilk isteğin cevabını alır
  G.ask = (job, ...args) => {
    if (wait[job]) return wait[job].p;
    const w = (wait[job] = {}); w.p = new Promise((ok) => { w.ok = ok; }); try { globalThis.KulApp[job](...args); } catch (e) { globalThis.bulutCevap(job, false, 'hata', ''); } return w.p; // köprü hata verirse de cevap gelir
  };
  globalThis.bulutCevap = (job, ok, data, version) => { const w = wait[job]; delete wait[job]; if (w) w.ok({ ok, data, version }); else if (G.told[job]) G.told[job](); };
})();
