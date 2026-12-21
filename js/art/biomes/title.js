// Ana menü sahnesi: kül denizine bakan tepe, uzakta taçlı kale ve ay.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, disc, ridge, dead, battlement, halo, haze, cloud, bird, drift, twinkle } = G.shapes;
  G.titleArt = {
    theme: { sky: ['#17142c', '#2a2042', '#4b2f52', '#7d4458', '#b9635a', '#ee9c62'] },
    scene(r, W, H) {
      for (let i = 0; i < W * H / 420; i++) if (hash(i, 2) < 0.5) r(Math.floor(hash(i, 1) * W), Math.floor(hash(i, 2) * H * 0.9), 1, 1, hash(i, 3) > 0.7 ? '#ffe9c0' : '#8a6a90');
      const mx = Math.round(W * 0.7), my = Math.round(H * 0.36), R = Math.round(H * 0.25); halo(r, mx, my, Math.round(R * 2.1), '#f0a070', 0.7); disc(r, mx, my, R, '#ffcf8e'); disc(r, mx, my, R, '#f5b577', (x, y) => x * 0.6 + y < R * 0.25); for (const [a, b, q] of [[-0.4, -0.3, 0.16], [0.3, 0.1, 0.12], [-0.1, 0.45, 0.1]]) disc(r, Math.round(mx + a * R), Math.round(my + b * R), Math.max(1, Math.round(q * R)), '#e8a56c');
      ridge(r, W, H, H * 0.74, H * 0.24, 6 / W, 5, '#8a4a5c'); ridge(r, W, H, H * 0.8, H * 0.24, 8 / W, 14, '#5f3850');
      haze(r, W, H * 0.6, H * 0.78, '#c8745f', 0.45);
    },
    live(r, W, H, t, time, a) {
      twinkle(r, W, H * 0.45, 18, time, '#ffe9c0');
      for (let i = 0; i < 4; i++) { a(0.5); cloud(r, drift(time, 1.6 + i * 0.7, i + 2, W, 90), Math.round(H * (0.16 + i * 0.11)), 64 + i * 16, i + 30, ['#4b3550', '#6b4256', '#93555a', '#b8705c'][i], ['#8a5a6a', '#b8705c', '#e09a70', '#ffc890'][i]); }
      a(1); for (let i = 0; i < 6; i++) bird(r, W * 0.7 + Math.cos(time * 0.22 + i * 0.9) * (46 + i * 8), H * 0.26 + Math.sin(time * 0.3 + i) * 12 + i * 3, Math.floor(time * 4 + i * 1.3) % 2, '#2c2036');
      const kb = H * 0.76; for (let i = 0; i < 7; i++) { a(0.2); r(drift(time, 4 + i, i + 40, W, 80), kb + 2 + i * (H * 0.02), 70 + hash(i) * 40, 2, '#e09a80'); } a(1);
      const s = time % 9; if (s < 0.7) for (let i = 0; i < 16; i++) { a((1 - i / 16) * 0.9); r(W * 0.12 + s * W * 0.5 - i * 2, H * 0.06 + s * H * 0.2 - i * 0.8, 2, 1, '#fff6d8'); } a(1);
      for (let i = 0; i < 18; i++) { const q = (hash(i, 51) + time * (0.05 + hash(i, 52) * 0.05)) % 1; a((1 - q) * 0.8); r(W * 0.7 + Math.sin(time * 0.8 + i) * 12 + (hash(i, 53) - 0.5) * 60 - q * 40, kb - H * 0.1 - q * H * 0.6, 1 + (i % 3 === 0), 1 + (i % 3 === 0), i % 2 ? '#ff9a4a' : '#ffd98a'); } a(1); // kaleden savrulan közler
    },
    front(r, W, H) {
      // kale
      const kx = Math.round(W * 0.7), kb = Math.round(H * 0.76), c = '#2c2036', win = '#ffb35c';
      for (let y = 0; y < H * 0.24; y++) { const k = Math.round(30 + y * 1.5 + n1(y / 3, 8) * 5); r(kx - k, kb - Math.round(H * 0.1) + y, k * 2, 1, '#3a2840'); }
      const tower = (x, h, w) => { const top = kb - Math.round(H * h); battlement(r, x - (w >> 1), top, w, kb, c); for (let k = 0; k < w * 0.9; k++) { const q = Math.round((w / 2 + 2) * k / (w * 0.9)); r(x - q, Math.round(top - w * 0.9 - 2 + k), q * 2, 1, c); } r(x - 1, top + 6, 2, 4, win); };
      battlement(r, kx - 34, kb - Math.round(H * 0.18), 68, kb, c); tower(kx - 32, 0.3, 10); tower(kx + 32, 0.27, 10); tower(kx - 15, 0.4, 11); tower(kx + 15, 0.37, 11); tower(kx, 0.52, 14);
      for (const d of [-24, -7, 7, 23]) r(kx + d, kb - Math.round(H * 0.1), 2, 3, win); for (let k = 0; k < 9; k++) r(kx - 4, kb - 9 + k, 8, 1, k < 2 ? c : '#ff8a3a');
      for (let y = kb; y < H; y++) if (y % 3 === 0) for (let i = 0; i < W / 30; i++) r(Math.round(hash(i, y) * W), y, 10 + Math.round(hash(y, i) * 18), 1, '#a8646a'); // sis şeritleri
      for (let x = 0; x < W; x++) { const y = Math.round(H * 0.86 - n1(x / 60, 17) * H * 0.05 - (x < W * 0.12 ? (W * 0.12 - x) * 0.22 : 0)); r(x, y, 1, H - y, '#1d1729'); r(x, y, 1, 1 + (hash(x) > 0.5), '#6b4250'); if (hash(x, 4) > 0.8) r(x, y - 2, 1, 2, '#1d1729'); }
      // kaleye çıkan yol ve taş işaretler
      for (let y = 0; y < H * 0.16; y++) { const x = W * 0.7 + Math.sin(y * 0.16) * (4 + y * 0.5), w = 3 + Math.round(y * 0.22); r(Math.round(x - w / 2), kb + y, w, 1, y % 5 < 2 ? '#c8866e' : '#8a5560'); }
      dead(r, Math.round(W * 0.05), Math.round(H * 0.86), Math.round(H * 0.6), '#1d1729'); dead(r, Math.round(W * 0.965), Math.round(H * 0.9), Math.round(H * 0.42), '#1d1729');
    },
  };
})();
