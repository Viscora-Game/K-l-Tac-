// Biyom: ice
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, light, disc, pine, crystal, peak, halo, haze, stars, twinkle, drift } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['ice'] = {
    theme: {
      sky: ['#172447', '#24406e', '#3c6a98', '#78a8c8', '#cfe6ee'],
      far: '#7fa6c8', mid: '#4f77a4', near: '#2a4470',
      accent: '#e8fbff',
      floor: ['#b4d2e4', '#a5c6dc', '#6688ac'],
      detail: 'ice', land: ['#dbe9f0', '#bed5e4', '#f3f9fb'], water: '#4c7fae',
      fx: { kind: 'snow', color: ['#ffffff', '#cfe6ee'], n: 34 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      stars(r, W, H * 0.45, W / 5); const mx = Math.round(W * 0.8), my = Math.round(H * 0.2); halo(r, mx, my, Math.round(H * 0.28), '#bfe4f4', 0.6); disc(r, mx, my, Math.round(H * 0.08), '#f4fbff');
      const alp = (n, base, h, seed, c) => { for (let i = 0; i < n; i++) { const x = Math.round((i + 0.2 + hash(i, seed) * 0.6) * W / n), k = Math.round(H * h * (0.65 + hash(i, seed + 1) * 0.5)), b = Math.round(H * base); for (let y = 0; y < H - b + k; y++) { const w = Math.round(y * 0.78 + hash(y, seed + i) * 2), s = Math.round(w * 0.35 * Math.sin(y * 0.22 + i)), cap = y < k * (0.42 + 0.12 * Math.sin(i * 3)) + hash(y, i) * 5; r(x - w, b - k + y, w + s, 1, cap ? '#f4fbff' : light(c, 0.22)); r(x + s, b - k + y, w - s, 1, cap ? '#b4d2ea' : c); } } };
      alp(6, 0.8, 0.5, 31, '#6f9cc4'); haze(r, W, H * 0.45, H * 0.85, '#b8d8ea', 0.6); alp(5, 0.96, 0.44, 37, '#4f77a4');
      // buz kalesi
      const kx = Math.round(W * 0.46), kb = Math.round(H * 0.88), spire = (d, h, w) => { const x = kx + d, k = Math.round(H * h); r(x, kb - k, w, H, '#7fb4dc'); r(x, kb - k, Math.ceil(w / 3), H, '#d4f0fb'); for (let i = 0; i < w * 1.6; i++) { const q = Math.round((w / 2) * (i / (w * 1.6))); r(x + (w >> 1) - q, Math.round(kb - k - w * 1.6 + i), q * 2 + 1, 1, i < w ? '#f4fbff' : '#a8d4ee'); } r(x + (w >> 1), kb - k + 5, 1, 3, '#ffe7a8'); }; spire(-20, 0.2, 7); spire(16, 0.24, 7); spire(-9, 0.34, 7); spire(5, 0.3, 7); spire(-3, 0.48, 9);
      haze(r, W, H * 0.7, H, '#dcecf6', 0.75);
    },
    live(r, W, H, t, time, a) {
      for (let b = 0; b < 2; b++) for (let x = 0; x < W; x += 3) { const q = x / 34 + b * 9, y = H * (0.1 + b * 0.09) + Math.sin(q + time * 0.35) * H * 0.05 + Math.sin(q * 2.3 - time * 0.5) * H * 0.03, l = H * (0.13 + 0.1 * Math.sin(q * 1.7 + time * 0.6)); a(0.34); r(x, y, 3, l * 0.4, b ? '#8fb8ff' : '#8ffce0'); a(0.16); r(x, y + l * 0.4, 3, l, b ? '#a88ff0' : '#4fd0c0'); } a(1);
      twinkle(r, W, H * 0.4, 16, time, '#ffffff'); for (let i = 0; i < 9; i++) { a(0.28); r(drift(time, -50 - hash(i, 2) * 40, i, W, 40), H * (0.62 + hash(i, 3) * 0.36) + Math.sin(time * 2 + i) * 3, 16 + hash(i, 4) * 20, 1, '#ffffff'); } a(1);
    },
    front(r, W, H, t) {
      for (let i = 0; i < W / 17; i++) { const x = Math.round(i * 17 + hash(i, 3) * 9), e = Math.abs(x / W - 0.5) * 2; pine(r, x, H, Math.round(H * (0.16 + e * 0.26 + hash(i, 4) * 0.12)), i % 2 ? t.near : '#365a86', '#eef7fc'); }
      for (const f of [0.02, 0.965]) pine(r, Math.round(W * f), H + 4, Math.round(H * 0.86), '#1f3559', '#dcecf6');
      for (let x = 0; x < W; x += 3) { const l = Math.round(n1(x / 9, 8) * 5 + hash(x, 9) ** 3 * 13); r(x, 0, 3, Math.max(1, l >> 1), '#cfe6f4'); r(x + 1, 0, 1, l, '#f4fbff'); }
      for (let i = 0; i < 5; i++) crystal(r, Math.round(hash(i, 61) * W), H, Math.round(H * (0.1 + hash(i, 62) * 0.14)), '#7fc0ea'); for (let x = 0; x < W; x++) { const k = 3 + Math.round(n1(x / 16, 6) * 6); r(x, H - k, 1, k, '#dcebf5'); r(x, H - k, 1, 1, '#ffffff'); }
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.45) peak(r, x, y, 14, 14, '#6d93b8', '#f6fcff'); else pine(r, x, y, 13, '#3f6a86', '#ffffff'); },
  };
})();
