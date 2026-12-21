// Biyom: forest
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, oval, pine, halo, haze, hang, fringe } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['forest'] = {
    theme: {
      sky: ['#15303a', '#1f4a48', '#34705a', '#6fa56a', '#b9cf82'],
      far: '#3b7460', mid: '#235046', near: '#142f30',
      accent: '#e8f59a',
      floor: ['#5f8f4c', '#558344', '#33552f'],
      detail: 'grass', land: ['#5d9150', '#4c7f47', '#77a659'], water: '#3a7f94',
      fx: { kind: 'firefly', color: ['#e8f59a', '#b8e86a'], n: 14 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const cx = Math.round(W * 0.52), cy = Math.round(H * 0.46); halo(r, cx, cy, Math.round(H * 0.72), '#d9eb9a', 0.95); halo(r, cx, cy, Math.round(H * 0.34), '#fbf8cc', 0.9);
      const trunks = (gap, w, seed, c, top) => { for (let x = 0; x < W + gap; x += gap) { const X = x + Math.round(hash(x, seed) * gap * 0.7), k = w + Math.round(hash(x, seed + 1) * w * 0.5); r(X, 0, k, H, c); r(X, 0, 1, H, light(c, 0.2)); for (let i = 0; i < 3; i++) r(X - i, H - 5 + i * 2, k + i * 2, 5, c); const y = Math.round(H * (0.3 + hash(x, seed + 2) * 0.2)); for (let i = 0; i < gap * 0.35; i++) r(X + k + i, y - Math.round(i * 0.8), 1, 2, c); } for (let x = 0; x < W; x += 5) oval(r, x, Math.round(n1(x / 16, seed + 3) * H * top), 7, 4, x % 2 ? c : light(c, 0.07)); };
      trunks(13, 3, 1, '#7fae78', 0.16); haze(r, W, H * 0.5, H, '#a5c884', 0.6);
      // yosunlu eski kemer
      const ax = Math.round(W * 0.44), ay = Math.round(H * 0.5), s = '#5c8c70'; r(ax, ay, 6, H, s); r(ax + 26, ay + 5, 6, H, s); for (let i = 0; i < 32; i++) { const y = ay - Math.round(Math.sqrt(Math.max(0, 256 - (i - 16) ** 2)) * 0.55); if (i < 20 || i > 24) { r(ax + i, y, 1, 5, s); r(ax + i, y, 1, 1, '#9cc884'); } }
      trunks(31, 6, 11, t.far, 0.26); haze(r, W, H * 0.66, H, '#6fa56a', 0.5); fringe(r, W, H, 14, 13, '#3f7a58', '#8cc070');
    },
    live(r, W, H, t, time, a) {
      for (let i = 0; i < 6; i++) { const x0 = W * (0.2 + i * 0.13), w = 6 + hash(i, 3) * 9; a(0.1 + 0.09 * Math.sin(time * 0.5 + i * 1.9)); for (let y = 0; y < H; y += 2) r(x0 - y * 0.45, y, w + y * 0.07, 2, '#f4f8b8'); } a(1);
      for (let i = 0; i < 9; i++) { const q = (hash(i, 1) + time * (0.05 + hash(i, 2) * 0.04)) % 1; r(hash(i, 3) * W + Math.sin(time * 1.4 + i) * 9 - q * 20, q * H, Math.sin(time * 4 + i) > 0 ? 2 : 1, 1, i % 3 ? '#a8cf6a' : '#e8d074'); }
    },
    front(r, W, H, t) {
      for (const [f, w] of [[0.24, 11], [0.76, 12]]) { const x = Math.round(W * f); r(x, 0, w, H, t.mid); r(x, 0, 2, H, light(t.mid, 0.14)); for (let y = 5; y < H; y += 7) r(x + 3 + Math.round(hash(y, x) * 5), y, 1, 4, dark(t.mid, 0.3)); for (let i = 0; i < 4; i++) r(x - i * 2, H - 8 + i * 2, w + i * 4, 8, t.mid); }
      for (const [x, w] of [[0, 20], [W - 18, 24]]) { r(x, 0, w, H, t.near); r(x ? x : w - 1, 0, 1, H, light(t.near, 0.18)); for (let y = 8; y < H; y += 9) { oval(r, x + (x ? 5 : w - 6), y + Math.round(hash(y) * 5), 2, 1, '#4d7a4a'); } }
      for (let x = 0; x < W; x += 4) { const e = Math.abs(x / W - 0.5) * 2; oval(r, x, 0, 6, Math.round(H * (0.03 + e ** 3 * 0.16 + hash(x, 5) * 0.06)), x % 3 ? t.near : '#1f4440'); }
      for (let i = 0; i < 12; i++) { const x = Math.round(hash(i, 21) * W), l = Math.round(H * (0.1 + hash(i, 22) * 0.24)); hang(r, x, 0, l, 2, t.near); r(x + 1, l - 2, 2, 2, '#4d7a4a'); }
      for (let x = 0; x < W; x += 9) { const X = x + Math.round(hash(x, 8) * 7), h = 4 + Math.round(hash(x, 9) * 7); for (let k = 0; k < h; k++) { r(X - k, H - h + Math.round((k * k) / h), 1, 2, t.near); r(X + k, H - h + Math.round((k * k) / h), 1, 2, t.near); } } fringe(r, W, H, 6, 6, t.near, '#5f8f4c');
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.6) { r(x - 1, y - 3, 2, 3, '#4a3428'); oval(r, x, y - 7, 5, 4, '#2f6a40'); oval(r, x - 1, y - 9, 3, 2, '#5a9a52'); } else pine(r, x, y, 13, '#2c5f48'); },
  };
})();
