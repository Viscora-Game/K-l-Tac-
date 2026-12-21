// Biyom: garden (Dikenli Bahçe)
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, disc, oval, battlement, halo, haze, cloud, drift, fringe } = G.shapes;
  const rose = (r, x, y, s, c) => { disc(r, x, y, s, dark(c, 0.3)); disc(r, x, y, Math.max(1, s - 1), c); r(x - 1, y - 1, Math.max(1, s), 1, light(c, 0.45)); r(x, y, 1, 1, dark(c, 0.4)); };
  (G.biomeArt = G.biomeArt || {})['garden'] = {
    theme: {
      sky: ['#3a2a5a', '#6a3f74', '#a85a82', '#e08c88', '#ffd0a0'],
      far: '#7a5a7e', mid: '#3a5a4a', near: '#1e3830',
      accent: '#ff9ac0',
      floor: ['#8a9a6a', '#7d8e60', '#4f6044'],
      detail: 'grass', land: ['#7a9a5c', '#69894f', '#94b272'], water: '#5a8aa0',
      fx: { kind: 'dust', color: ['#ff9ac0', '#ffd0dc'], n: 18 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      halo(r, Math.round(W * 0.5), Math.round(H * 0.6), Math.round(H * 0.6), '#ffe0b0', 0.8);
      // terk edilmiş saray
      const c = '#8a6286', px = Math.round(W * 0.5), b = Math.round(H * 0.78), wing = (d, w, h) => { const x = px + d, top = b - Math.round(H * h); r(x, top, w, H, c); r(x, top, w, 1, '#c08ca4'); for (let i = 3; i < w - 3; i += 7) { for (let y = top + 6; y < b - 4; y += 12) { r(x + i, y, 3, 6, hash(x + i, y) > 0.6 ? '#ffd98a' : '#5a3f64'); r(x + i, y - 1, 3, 1, '#a87494'); } } for (let k = 0; k < 9; k++) r(x - 1 + k, top - k, w + 2 - k * 2, 1, k % 3 ? '#5f4a74' : '#7a5f8a'); };
      wing(-62, 34, 0.24); wing(28, 34, 0.24); wing(-16, 32, 0.34); battlement(r, px - 34, b - Math.round(H * 0.18), 68, H, c); disc(r, px, b - Math.round(H * 0.34) - 8, 10, '#6f5684', (x, y) => y > 0); r(px, b - Math.round(H * 0.34) - 26, 1, 9, '#5a3f64');
      haze(r, W, H * 0.5, H * 0.84, '#f0a090', 0.55);
      // budanmış ama taşmış çit sıraları
      for (const [base, col, seed, step] of [[0.76, '#5d8060', 3, 34], [0.9, '#436a50', 9, 46]]) { const y = Math.round(H * base); for (let x = 0; x < W; x++) { const k = Math.round(n1(x / 7, seed) * 5); r(x, y - k, 1, H, col); r(x, y - k, 1, 1, light(col, 0.3)); } for (let x = seed; x < W; x += step) { disc(r, x, y - 9, 7, col); for (let k = 0; k < 6; k++) r(x - 5 + k, y - 13 + (k >> 1), 2, 1, light(col, 0.35)); } for (let i = 0; i < W / 8; i++) r(Math.round(hash(i, seed) * W), y + 2 + Math.round(hash(i, seed + 1) * H * 0.14), 2, 2, i % 3 ? '#e0608c' : '#ffb0c8'); }
      // kuru fıskiye
      const fx = Math.round(W * 0.34), fb = Math.round(H * 0.9), s = '#a89aa0'; r(fx - 2, fb - 30, 4, 30, s); oval(r, fx, fb - 18, 11, 2, s); oval(r, fx, fb - 30, 6, 1, s); r(fx - 11, fb - 19, 22, 1, '#d8c8c4'); r(fx - 18, fb - 4, 36, 8, '#8a7c88'); r(fx - 18, fb - 4, 36, 1, '#d8c8c4'); rose(r, fx + 8, fb - 20, 2, '#e0608c');
    },
    live(r, W, H, t, time, a) {
      for (let i = 0; i < 3; i++) { a(0.4); cloud(r, drift(time, 2 + i, i + 14, W, 80), Math.round(H * (0.12 + i * 0.1)), 70 + i * 12, i + 24, '#c8708a', '#ffc4a8'); } a(1);
      for (let i = 0; i < 14; i++) { const q = (hash(i, 1) + time * (0.04 + hash(i, 2) * 0.05)) % 1; r(hash(i, 3) * W + Math.sin(time * 1.2 + i) * 14 - q * 30, q * H, Math.sin(time * 5 + i) > 0 ? 2 : 1, 1, i % 3 ? '#ff9ac0' : '#ffd6e0'); }
      for (let i = 0; i < 3; i++) { const x = W * (0.25 + i * 0.25) + Math.sin(time * 0.7 + i * 2) * 26, y = H * 0.55 + Math.sin(time * 1.7 + i) * 12, k = Math.floor(time * 9 + i) % 2; r(x - 2 + k, y, 2 - k, 2, '#ffe08c'); r(x + 1, y, 2 - k, 2, '#ffe08c'); r(x, y, 1, 2, '#5a3f64'); }
    },
    front(r, W, H, t) {
      // demir kemer ve dikenli dallar
      const arch = (x0, w) => { for (let i = 0; i <= w; i++) { const q = i / w, y = Math.round(H * 0.1 + (1 - Math.sin(q * 3.14)) * H * 0.2); r(x0 + i, y, 2, 3, '#2a2438'); if (i % 9 === 4) r(x0 + i, y - 4, 1, 4, '#2a2438'); } }; arch(-Math.round(W * 0.1), Math.round(W * 0.34)); arch(Math.round(W * 0.78), Math.round(W * 0.34));
      const vine = (x0, dir, seed, len) => { let x = x0; for (let y = H; y > H * (1 - len); y--) { x = x0 + dir * Math.round(Math.sin(y * 0.07 + seed) * 7 + (H - y) * 0.05); r(x, y, 4, 1, t.near); r(x, y, 1, 1, '#4a7a58'); if (y % 9 === 0) { r(x + 4, y - 1, 3, 1, t.near); r(x - 2, y + 2, 2, 1, t.near); } if (y % 17 === 5) oval(r, x + 6, y, 4, 2, '#2f5a44'); if (y % 31 === 9) rose(r, x + (y % 2 ? 6 : -3), y, 4, '#d84a78'); } };
      vine(3, 1, 1, 0.86); vine(Math.round(W * 0.09), 1, 4, 0.5); vine(W - 9, -1, 2, 0.9); vine(Math.round(W * 0.9), -1, 6, 0.46);
      for (let x = 0; x < W; x += 6) { const h = 4 + Math.round(hash(x, 9) * 8 + Math.abs(x / W - 0.5) * 12); oval(r, x, H, 6, h, x % 4 ? t.near : '#27483a'); if (hash(x, 3) > 0.72) rose(r, x, H - h, 2, hash(x, 4) > 0.5 ? '#e0608c' : '#f6d0dc'); } fringe(r, W, H, 4, 6, t.near, '#5a8a5c');
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.55) { oval(r, x, y - 3, 6, 3, '#3f6a4a'); oval(r, x - 1, y - 5, 4, 1, '#6a9a62'); for (const [d, k] of [[-3, -3], [2, -5], [4, -2]]) r(x + d, y + k, 2, 2, '#ff7aa8'); } else if (q < 0.8) { r(x - 5, y - 9, 1, 9, '#4a4058'); r(x + 5, y - 9, 1, 9, '#4a4058'); r(x - 4, y - 11, 9, 1, '#4a4058'); r(x - 5, y - 10, 2, 2, '#e0608c'); r(x + 3, y - 11, 2, 2, '#e0608c'); } else { r(x - 5, y - 2, 10, 2, '#a89aa0'); r(x - 1, y - 8, 2, 6, '#a89aa0'); r(x - 3, y - 8, 6, 1, '#d8c8c4'); } },
  };
})();
