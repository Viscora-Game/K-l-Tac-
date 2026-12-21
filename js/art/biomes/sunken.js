// Biyom: sunken (Batık Şehir)
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, disc, oval, pillar, halo, haze } = G.shapes;
  const weed = (r, x, H, h, c, sway) => { for (let k = 0; k < h; k++) { const q = Math.round(Math.sin(k * 0.22 + x + sway) * (k / h) * 4); r(x + q, H - k, 2, 1, c); if (k % 6 === 3) r(x + q + (k % 12 < 6 ? 2 : -3), H - k - 1, 3, 1, c); } };
  const fish = (r, x, y, d, c) => { r(x, y, 6, 3, c); r(x + 1, y - 1, 4, 1, light(c, 0.3)); r(d > 0 ? x - 3 : x + 6, y - 1, 3, 5, c); r(d > 0 ? x + 4 : x + 1, y, 1, 1, '#0d2028'); };
  (G.biomeArt = G.biomeArt || {})['sunken'] = {
    theme: {
      sky: ['#0d3440', '#124a54', '#1b6a6c', '#3a9488', '#8fd4b0'],
      far: '#2a7274', mid: '#1c5058', near: '#0c2c38',
      accent: '#8ff0c8',
      floor: ['#6f9a88', '#638c7c', '#345852'],
      detail: 'moss', land: ['#5f8f80', '#4d7c70', '#7dab96'], water: '#246a78',
      fx: { kind: 'bubble', color: ['#c8f6e4', '#8ff0c8'], n: 22 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      for (let y = 0; y < H; y++) { const q = y / H; if (q < 0.5 && y % 2) r(0, y, W, 1, q < 0.16 ? '#6fc4a8' : q < 0.32 ? '#3f9a8c' : '#2a7c78'); } halo(r, Math.round(W * 0.42), 0, Math.round(H * 0.8), '#d0fbdc', 0.75);
      // sular altındaki evler: eğik çatılar, kör pencereler
      const row = (base, c, seed, gap, tall) => { for (let i = 0; i * gap < W + gap; i++) { const x = Math.round(i * gap + hash(i, seed) * gap * 0.4) - 10, w = Math.round(gap * (0.55 + hash(i, seed + 1) * 0.3)), top = Math.round(H * base - H * tall * (0.4 + hash(i, seed + 2) * 0.6)); r(x, top, w, H, c); r(x, top, 1, H, light(c, 0.2)); if (hash(i, seed + 3) > 0.4) for (let k = 0; k < w * 0.5; k++) r(x + k - 1, top - k, w + 2 - k * 2, 1, dark(c, 0.18)); else { r(x, top - 4, 4, 4, c); r(x + w - 6, top - 7, 6, 7, c); } for (let y = top + 6; y < H * base; y += 11) for (let k = 4; k < w - 4; k += 8) { r(x + k, y, 4, 5, hash(x + k, y) > 0.84 ? '#c8ffd8' : dark(c, 0.4)); } oval(r, x + (w >> 1), top + 1, w >> 1, 1, '#5fb48a'); } };
      row(0.76, '#2f7f7c', 3, 38, 0.36); haze(r, W, H * 0.3, H * 0.8, '#3a9488', 0.6); row(0.92, '#1f5e64', 13, 54, 0.4);
      // devrilmiş saat kulesi / çan
      const x0 = Math.round(W * 0.6), y0 = Math.round(H * 0.9); for (let k = 0; k < H * 0.52; k++) { const x = x0 + Math.round(k * 0.34); r(x, y0 - k, 17, 1, '#2c7272'); r(x, y0 - k, 3, 1, '#5fb4a0'); if (k % 9 === 0) r(x, y0 - k, 17, 1, '#1f5e64'); } const bx = x0 + Math.round(H * 0.52 * 0.34) + 8, by = y0 - Math.round(H * 0.52); disc(r, bx, by + 14, 6, '#c8e8c0'); r(bx, by + 10, 1, 5, '#1f5e64'); r(bx, by + 14, 4, 1, '#1f5e64'); for (let k = 0; k < 12; k++) r(bx - 11 + k, by - k, 23 - k * 2, 1, '#1c5058');
      haze(r, W, H * 0.76, H, '#1b6a6c', 0.5);
    },
    live(r, W, H, t, time, a) {
      for (let i = 0; i < 7; i++) { const x0 = W * (0.08 + i * 0.14) + Math.sin(time * 0.3 + i) * 8, w = 7 + hash(i, 3) * 10; a(0.08 + 0.05 * Math.sin(time * 0.8 + i * 1.7)); for (let y = 0; y < H * 0.9; y += 2) r(x0 + y * 0.32, y, w + y * 0.06, 2, '#e4ffe8'); } a(1);
      for (let i = 0; i < 9; i++) { const d = i % 2 ? 1 : -1, x = (((hash(i, 1) * (W + 60) + d * time * (8 + hash(i, 2) * 10)) % (W + 60)) + W + 60) % (W + 60) - 30; fish(r, Math.round(x), Math.round(H * (0.18 + hash(i, 3) * 0.55) + Math.sin(time * 1.4 + i) * 4), d, ['#ffb35c', '#8ff0c8', '#e07a8a'][i % 3]); }
      for (let i = 0; i < 4; i++) { const x = Math.round(W * (0.15 + i * 0.23)), y = Math.round(H * 0.3 + Math.sin(time * 0.6 + i * 2) * H * 0.12), k = Math.floor(time * 2 + i) % 2; a(0.55); disc(r, x, y, 5 + k, '#b8e8f0', (q, j) => j > 1); for (let s = -4; s <= 4; s += 2) r(x + s, y + 2, 1, 6 + ((s + 4 + k * 2) % 5), '#d8f6f4'); } a(1); // denizanaları
      for (let i = 0; i < 12; i++) weed(r, Math.round(hash(i, 21) * W), H, 12 + Math.round(hash(i, 22) * H * 0.12), i % 2 ? '#2f7f62' : '#1f6252', time * 1.2);
    },
    front(r, W, H, t) {
      pillar(r, Math.round(W * 0.02), Math.round(H * 0.06), H, 15, '#2a5f62'); pillar(r, Math.round(W * 0.1), Math.round(H * 0.5), H, 13, '#2a5f62', { broken: true }); pillar(r, Math.round(W * 0.92), Math.round(H * 0.16), H, 15, '#2a5f62', { broken: true });
      for (const [x0, w] of [[-20, Math.round(W * 0.15)], [Math.round(W * 0.88), 80]]) for (let i = 0; i < w; i++) r(x0 + i, Math.round(H * 0.06 + (1 - Math.sin((i / w) * 3.14)) * 8) - 6, 1, 6, '#356e6e');
      for (let i = 0; i < 9; i++) { const x = Math.round(hash(i, 51) * W); if (i % 3 === 0) { for (let k = 0; k < 9; k++) { r(x - (k >> 1), H - 4 - k, 1, 2, '#e07a8a'); r(x + (k >> 1), H - 4 - k, 1, 2, '#e07a8a'); if (k % 3 === 0) r(x, H - 4 - k, 1, 3, '#ffa8a4'); } } else { oval(r, x, H - 2, 6 + i, 4, t.near); oval(r, x - 2, H - 5, 4, 1, '#4d9a7c'); } }
      for (let x = 0; x < W; x += 13) { const e = Math.abs(x / W - 0.5) * 2; weed(r, x + Math.round(hash(x, 4) * 8), H, Math.round(6 + e ** 2 * H * 0.34 * hash(x, 5) + 4), hash(x, 6) > 0.5 ? '#164a48' : '#1f6252', hash(x) * 6); }
      for (let x = 0; x < W; x++) { const k = 3 + Math.round(n1(x / 18, 3) * 4); r(x, H - k, 1, k, '#28545a'); r(x, H - k, 1, 1, '#6fae94'); }
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.4) { r(x - 4, y - 7, 8, 7, '#3a7674'); for (let k = 0; k < 4; k++) r(x - 5 + k, y - 8 - k, 10 - k * 2, 1, '#22565a'); r(x - 2, y - 5, 2, 2, '#8ff0c8'); r(x - 4, y - 7, 1, 7, '#6fb4a4'); } else if (q < 0.7) { r(x - 1, y - 9, 3, 9, '#7dab96'); r(x - 2, y - 10, 5, 2, '#a8d0b8'); r(x + 4, y - 4, 3, 4, '#7dab96'); } else weed(r, x, y, 9, '#2f7f62', 1); },
  };
})();
