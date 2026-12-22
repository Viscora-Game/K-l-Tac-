// Canlı arka plan: uzak plan (bir kez çizilir) + hareketli katman (her kare) + ön silüet (bir kez çizilir).
(function () {
  const G = globalThis.G, cache = new Map();
  function layers(theme, W, H) {
    const key = [theme, W, H].join(); let v = cache.get(key);
    if (!v) {
      const art = G.env.art(theme), t = art.theme; if (cache.size > 5) cache.delete(cache.keys().next().value);
      cache.set(key, v = { art, t, back: G.sprites.bake(W, H, (r) => G.env.far(r, W, H, theme)), front: G.sprites.make(W, H, (r, g) => { if (art.front) art.front(r, W, H, t); G.env.veil(r, g, W, H, theme); }) });
    }
    return v;
  }
  // Durağan resim + canlı ufuk + uçuşan parçacıklar, çizimin kendi küçük boyunda birleştirilir ve ekrana tek seferde basılır.
  // Büyük ekranda her katmanı ayrı ayrı basmak tableti 10-20 kareye düşürüyordu. Canlı kısım saniyede 20 kez yenilenir (30 olunca tablette kare hızı yarıya iniyor).
  // willReadFrequently: yüzlerce küçük parça işlemcide çizilir; tablette ekran kartından iki kat hızlı çıktı.
  // o: { H: ufkun boyu (çizim pikseli), theme, time: 0 ise yalnız durağan resim, ambient: [genişlik, yükseklik], light(g): üste ışık }
  const small = document.createElement('canvas'), sg = small.getContext('2d', { willReadFrequently: true }); let on = null, at = 0;
  G.fx.backdrop = function (g, img, p, o) {
    const W = img.width, H = img.height;
    if (on !== img || o.time < at || o.time - at >= 1 / 21) {
      if (small.width !== W || small.height !== H) { small.width = W; small.height = H; }
      on = img; at = o.time; sg.drawImage(img, 0, 0); if (o.time) scenery(sg, W, o.H, 1, o.theme, o.time);
      if (o.ambient) { sg.save(); sg.scale(1 / p, 1 / p); G.fx.ambient(sg, o.ambient[0], o.ambient[1], p, o.theme, o.time); sg.restore(); }
      if (o.light) o.light(sg);
    }
    g.imageSmoothingEnabled = false; g.drawImage(small, 0, 0, W * p, H * p);
  };
  // W, H: çizim pikseli; p: bir çizim pikselinin boyu
  function scenery(g, W, H, p, theme, time) {
    if (W < 1 || H < 1) return; const v = layers(theme, W, H); let last = null;
    const r = (x, y, w, h, c) => { if (c !== last) g.fillStyle = last = c; g.fillRect(Math.round(x) * p, Math.round(y) * p, Math.round(w) * p, Math.round(h) * p); };
    g.save(); g.beginPath(); g.rect(0, 0, W * p, H * p); g.clip(); g.imageSmoothingEnabled = false; g.drawImage(v.back, 0, 0, W * p, H * p);
    if (v.art.live) { v.art.live(r, W, H, v.t, time, (k) => { g.globalAlpha = k; }); g.globalAlpha = 1; }
    if (v.front) g.drawImage(v.front, 0, 0, W * p, H * p); g.restore();
  }
})();
