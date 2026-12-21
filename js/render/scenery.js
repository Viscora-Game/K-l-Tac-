// Canlı arka plan: uzak plan (bir kez çizilir) + hareketli katman (her kare) + ön silüet (bir kez çizilir).
(function () {
  const G = globalThis.G, cache = new Map();
  function layers(theme, W, H) {
    const key = [theme, W, H].join(); let v = cache.get(key);
    if (!v) {
      const art = G.env.art(theme), t = art.theme; if (cache.size > 5) cache.delete(cache.keys().next().value);
      cache.set(key, v = { art, t, back: G.sprites.bake(W, H, (r) => G.env.far(r, W, H, theme)), front: art.front && G.sprites.make(W, H, (r) => art.front(r, W, H, t)) });
    }
    return v;
  }
  // W, H: çizim pikseli; p: bir çizim pikselinin ekran boyu
  G.fx.scenery = function (g, W, H, p, theme, time) {
    if (W < 1 || H < 1) return; const v = layers(theme, W, H); let last = null;
    const r = (x, y, w, h, c) => { if (c !== last) g.fillStyle = last = c; g.fillRect(Math.round(x) * p, Math.round(y) * p, Math.round(w) * p, Math.round(h) * p); };
    g.save(); g.beginPath(); g.rect(0, 0, W * p, H * p); g.clip(); g.imageSmoothingEnabled = false; g.drawImage(v.back, 0, 0, W * p, H * p);
    if (v.art.live) { v.art.live(r, W, H, v.t, time, (k) => { g.globalAlpha = k; }); g.globalAlpha = 1; }
    if (v.front) g.drawImage(v.front, 0, 0, W * p, H * p); g.restore();
  };
})();
