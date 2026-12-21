// Biyom: swamp
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, mix, disc, oval, ridge, dead, halo, haze, smoke, drift, hang, fringe } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['swamp'] = {
    theme: {
      sky: ['#1d2a30', '#2c3f3c', '#465a42', '#6f7a48', '#a09a58'],
      far: '#49593f', mid: '#2f4034', near: '#1a2726',
      accent: '#c4ef6a',
      floor: ['#6a7248', '#5f6841', '#3a4530'],
      detail: 'puddle', land: ['#68744a', '#586540', '#7d8552'], water: '#41604e',
      fx: { kind: 'bubble', color: ['#c4ef6a', '#8fbf4f'], n: 12 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const mx = Math.round(W * 0.3), my = Math.round(H * 0.34), R = Math.round(H * 0.14), wy = Math.round(H * 0.76), w0 = '#4d5f4a';
      halo(r, mx, my, Math.round(H * 0.42), '#c9c878', 0.6); disc(r, mx, my, R, '#e6e0a0'); disc(r, mx + 3, my - 2, 2, '#ccc684'); disc(r, mx - 5, my + 4, 1, '#ccc684');
      for (let i = 0; i < 14; i++) dead(r, Math.round(W * (i + 0.5) / 14 + hash(i) * 9), wy, Math.round(H * (0.3 + hash(i, 1) * 0.24)), '#66714a'); ridge(r, W, wy, H * 0.72, H * 0.12, 6 / W, 12, t.far); haze(r, W, H * 0.45, wy, '#8c8f58', 0.55);
      for (let y = wy; y < H; y++) { r(0, y, W, 1, mix(w0, t.near, (y - wy) / (H - wy) * 0.6)); if (y % 2) { const k = Math.round(R * (0.5 + hash(y) * 0.6)); r(mx - k, y, k * 2, 1, '#a9aa70'); } } r(0, wy, W, 1, '#8c9464');
      // kazıklı kulübe
      const hx = Math.round(W * 0.66), hy = Math.round(H * 0.5), c = '#2b3a30'; for (const d of [2, 13, 25]) r(hx + d, hy + 14, 2, Math.round(H * 0.34), c); r(hx - 2, hy + 13, 34, 2, c); r(hx + 2, hy, 25, 14, c); for (let k = 0; k < 11; k++) r(hx - 4 + k, hy - k, 37 - k * 2, 1, k % 3 ? '#35463a' : '#45563f'); r(hx + 22, hy - 13, 3, 7, c); r(hx + 7, hy + 4, 5, 5, '#ffcf6a'); r(hx + 9, hy + 4, 1, 5, c); r(hx + 17, hy + 4, 5, 10, '#1a2726'); r(hx + 6, wy + 5, 7, 1, '#c9a456'); r(hx + 7, wy + 8, 5, 1, '#8f8248');
    },
    live(r, W, H, t, time, a) {
      const wy = H * 0.76; smoke(r, a, W * 0.66 + 23, H * 0.5 - 13, H * 0.34, 5, time, '#8a9068', 2);
      for (let i = 0; i < 16; i++) { const l = 5 + Math.round(4 * Math.sin(time * 0.9 + i * 2)); a(0.5); r(hash(i, 6) * W + Math.sin(time * 0.4 + i) * 5, wy + 2 + hash(i, 7) * (H - wy - 4), l, 1, '#a3ad78'); }
      for (let i = 0; i < 5; i++) { a(0.16); const x = drift(time, 3 + i * 1.5, i + 3, W, 90), y = Math.round(H * (0.6 + i * 0.07)); r(x, y, 86, 3, '#c4c890'); r(x + 12, y - 2, 52, 2, '#c4c890'); r(x + 20, y + 3, 50, 2, '#c4c890'); }
      for (let i = 0; i < 6; i++) { const x = hash(i, 31) * W + Math.sin(time * 0.6 + i * 2) * 9, y = H * (0.6 + hash(i, 32) * 0.14) + Math.cos(time * 0.9 + i) * 4, k = 0.5 + 0.5 * Math.sin(time * 1.7 + i); a(0.16 + k * 0.14); r(x - 4, y - 2, 9, 5, t.accent); r(x - 2, y - 4, 5, 9, t.accent); a(1); r(x - 1, y - 1, 3, 2, t.accent); r(x, y - 1, 1, 1, '#ffffff'); }
    },
    front(r, W, H, t) {
      for (const [f, h] of [[0.05, 1.02], [0.47, 0.82], [0.93, 0.98]]) { const x = Math.round(W * f); dead(r, x, H, Math.round(H * h), t.near); r(x - 1, H - Math.round(H * 0.3), 5, Math.round(H * 0.3), t.near); for (let i = 0; i < 4; i++) r(x - 1 - i * 2, H - 7 + i * 2, 5 + i * 4, 7, t.near); }
      for (let x = 0; x < W; x += 3) { const l = Math.round(n1(x / 15, 9) * H * 0.26 * (0.4 + hash(x, 2))); hang(r, x, 0, l, 2, t.near); if (hash(x, 3) > 0.7) r(x + 2, l, 1, 2, '#5f7440'); } r(0, 0, W, 3, t.near);
      for (let i = 0; i < 26; i++) { const x = Math.round(hash(i, 51) * W), h = 7 + Math.round(hash(i, 52) * 13); r(x, H - h, 1, h, t.near); if (i % 2) r(x - 1, H - h - 1, 3, 5, '#5c4030'); else r(x + 1, H - h + 3, 1, h - 3, '#3f5238'); } for (let i = 0; i < 6; i++) { const x = Math.round(hash(i, 61) * W); oval(r, x, H - 7 - (i % 3) * 3, 5, 1, '#6a8448'); if (i % 2) r(x, H - 10 - (i % 3) * 3, 2, 2, '#e8c8d8'); } fringe(r, W, H, 3, 4, t.near);
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q, t) { if (q < 0.4) { oval(r, x, y, 9, 3, t.water); r(x - 4, y - 1, 5, 1, '#8fb088'); r(x + 6, y - 6, 1, 6, '#3c4a30'); r(x + 6, y - 7, 1, 3, '#8a5a3a'); } else if (q < 0.75) dead(r, x, y, 12, '#38402e'); else { r(x - 1, y - 3, 2, 3, '#3a3426'); oval(r, x, y - 6, 6, 3, '#4c6236'); r(x - 4, y - 4, 1, 4, '#4c6236'); r(x + 4, y - 4, 1, 3, '#4c6236'); } },
  };
})();
