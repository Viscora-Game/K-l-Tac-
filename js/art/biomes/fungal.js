// Biyom: fungal
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, light, oval, ridge, mushroom, halo, haze, drift, hang, fringe } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['fungal'] = {
    theme: {
      sky: ['#120f26', '#1d1838', '#2b2350', '#3a3468', '#4a4a80'],
      far: '#352c60', mid: '#251e48', near: '#15112c',
      accent: '#76f0d0',
      floor: ['#5c5684', '#524c78', '#2c2850'],
      detail: 'moss', land: ['#5a5282', '#4b4470', '#6d6696'], water: '#2f6f86',
      fx: { kind: 'mote', color: ['#76f0d0', '#e88ad0'], n: 20 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      halo(r, Math.round(W * 0.5), Math.round(H * 0.6), Math.round(H * 0.72), '#4f6fae', 0.75); halo(r, Math.round(W * 0.5), Math.round(H * 0.68), Math.round(H * 0.34), '#76c8d0', 0.6);
      for (let x = 0; x < W; x += 2) { const l = Math.round((n1(x / 13, 4) * 0.26 + hash(x, 5) ** 3 * 0.16) * H); r(x, 0, 2, l, '#2f2858'); r(x, l - 1, 2, 1, '#5a5090'); }
      for (let i = 0; i < 13; i++) mushroom(r, Math.round((i + 0.5) * W / 13 + (hash(i, 2) - 0.5) * 12), H, Math.round(H * (0.4 + hash(i, 6) * 0.26)), i % 4 ? '#46588f' : '#6a4a86', '#3c3a6c', i % 4 ? '#6fb0c8' : '#b88ac8');
      haze(r, W, H * 0.5, H * 0.92, '#4f5f98', 0.6); ridge(r, W, H, H * 0.98, H * 0.18, 7 / W, 44, '#2f2a58');
      for (let i = 0; i < 8; i++) { const x = Math.round((i + 0.5) * W / 8 + (hash(i, 12) - 0.5) * 16), h = Math.round(H * (0.24 + hash(i, 16) * 0.22)); halo(r, x, H - h, Math.round(h * 0.7), i % 3 ? '#57b8c0' : '#c070b8', 0.4); mushroom(r, x, H, h, i % 3 ? '#4f86b8' : '#a854a0', '#8a84b0', i % 3 ? t.accent : '#ffb0e8'); }
    },
    live(r, W, H, t, time, a) {
      for (let i = 0; i < 8; i++) { const x = (i + 0.5) * W / 8 + (hash(i, 12) - 0.5) * 16, h = H * (0.24 + hash(i, 16) * 0.22); a(0.13 + 0.11 * Math.sin(time * 1.1 + i * 1.7)); for (let k = 0; k < h; k += 2) r(x - h * 0.34 - k * 0.12, H - h * 0.84 + k, h * 0.68 + k * 0.24, 2, i % 3 ? t.accent : '#ffb0e8'); }
      for (let i = 0; i < 4; i++) { const x = drift(time, 4 + i, i + 6, W, 20), y = H * (0.24 + hash(i, 7) * 0.24) + Math.sin(time * 0.8 + i * 2) * 6, k = Math.sin(time * 2.4 + i) > 0 ? 1 : 0, c = i % 2 ? '#ffb0e8' : t.accent; a(0.2); r(x - 6, y - 4, 13, 9, c); a(0.75); r(x - 3 + k, y - 3, 7 - k * 2, 1, c); r(x - 4, y - 2, 9, 3, c); a(0.5); for (let j = 0; j < 4; j++) for (let q = 0; q < 6; q++) r(x - 4 + j * 2.6 + Math.sin(time * 3 + q * 0.8 + j) * 1.2, y + 1 + q, 1, 1, c); }
      a(1); for (let i = 0; i < 22; i++) { const q = (hash(i, 1) + time * (0.03 + hash(i, 2) * 0.04)) % 1; r(hash(i, 3) * W + Math.sin(time + i) * 6, H * (1 - q), 1, 1, i % 3 ? t.accent : '#ffb0e8'); }
    },
    front(r, W, H, t) {
      const cap = (x, h, w, c, g) => { const y = H - h; for (let k = 0; k < H; k++) { const q = Math.round(5 + (k / h) ** 2 * 5); r(x - q, y + k, q * 2, 1, '#231c46'); r(x - q, y + k, 1, 1, '#4a4078'); } const ch = Math.round(w * 0.5); for (let k = 0; k < ch; k++) { const q = Math.round(w * Math.sqrt(k / ch)); r(x - q, y - ch + k + 6, q * 2, 1, k < 2 ? light(c, 0.3) : c); } r(x - w, y + 6, w * 2, 3, '#1a1538'); for (let k = -w + 2; k < w; k += 3) r(x + k, y + 6, 1, 3, g); for (let k = 0; k < 9; k++) oval(r, Math.round(x - w * 0.7 + hash(k, x) * w * 1.4), Math.round(y - ch * 0.15 + hash(k, x + 1) * 5), 1 + (k % 2), 1, g); };
      cap(Math.round(W * 0.06), Math.round(H * 0.66), 32, '#2f4a86', t.accent); cap(Math.round(W * 0.94), Math.round(H * 0.74), 34, '#6a3478', '#ffb0e8');
      for (let i = 0; i < 15; i++) mushroom(r, Math.round(hash(i, 91) * W), H, 5 + Math.round(hash(i, 92) * 9), i % 2 ? '#2f4a86' : '#6a3478', '#3a3260', i % 2 ? t.accent : '#ffb0e8');
      for (let i = 0; i < 9; i++) { const x = Math.round(hash(i, 95) * W), l = Math.round(H * (0.12 + hash(i, 96) * 0.22)); hang(r, x, 0, l, 2, t.near); r(x + 1, l, 2, 2, t.accent); } fringe(r, W, H, 7, 7, t.near, '#3f8f86');
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q, t) { mushroom(r, x, y, 8 + Math.round(q * 7), q < 0.5 ? '#4f86b8' : '#a854a0', '#cfc6da', q < 0.5 ? t.accent : '#ffc0ec'); },
  };
})();
