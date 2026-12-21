// Biyom: storm (Gök Rıhtımı)
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, oval, halo, haze, cloud, drift, pine } = G.shapes;
  // Havada duran ada: üstü çim, altı sarkan kaya
  function isle(r, x, y, w, c, seed) { const h = Math.round(w * 0.55); for (let i = -w; i <= w; i++) { const q = 1 - Math.abs(i / w), k = Math.round(h * q ** 0.7 * (0.55 + hash(i >> 2, seed) * 0.6)); r(x + i, y, 1, k + 2, i < 0 ? light(c, 0.1) : c); if (hash(i, seed + 1) > 0.7) r(x + i, y + 4, 1, Math.max(0, k - 5), dark(c, 0.22)); } for (let i = -w; i <= w; i++) { const k = 2 + Math.round(n1(i / 4, seed) * 2); r(x + i, y - 1, 1, k, '#6fa08a'); r(x + i, y - 1, 1, 1, '#b8dcb0'); } }
  (G.biomeArt = G.biomeArt || {})['storm'] = {
    theme: {
      sky: ['#1c2046', '#30386e', '#4f5c98', '#7f8fbe', '#c4cce0'],
      far: '#5a689c', mid: '#3a4674', near: '#20284c',
      accent: '#fff27a',
      floor: ['#98a4bc', '#8b97b0', '#535e7e'],
      detail: 'slab', land: ['#8c9cb4', '#7888a4', '#aab8cc'], water: '#5f7ab4',
      fx: { kind: 'dust', color: ['#dfe6f6', '#9fb0dc'], n: 20 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      halo(r, Math.round(W * 0.62), Math.round(H * 0.7), Math.round(H * 0.6), '#dfe4f0', 0.6);
      for (let i = 0; i < 5; i++) cloud(r, Math.round(hash(i, 7) * W) - 30, Math.round(H * (0.1 + i * 0.05)), 90 + i * 14, i + 81, '#3c4678', '#6a78ac');
      isle(r, Math.round(W * 0.2), Math.round(H * 0.46), Math.round(H * 0.13), '#5f6a94', 5); isle(r, Math.round(W * 0.86), Math.round(H * 0.36), Math.round(H * 0.1), '#6a76a0', 8); isle(r, Math.round(W * 0.5), Math.round(H * 0.6), Math.round(H * 0.24), '#4c5784', 11);
      // rıhtım kulesi ve demirli gök gemisi
      const kx = Math.round(W * 0.47), kb = Math.round(H * 0.6), c = '#6f7aa8'; r(kx, kb - Math.round(H * 0.3), 11, Math.round(H * 0.3), c); r(kx, kb - Math.round(H * 0.3), 2, Math.round(H * 0.3), '#a8b4d8'); for (let k = 0; k < 10; k++) r(kx - 3 + k, kb - Math.round(H * 0.3) - k, 17 - k * 2, 1, '#a85a5c'); for (const y of [0.24, 0.15]) r(kx + 4, kb - Math.round(H * y), 3, 5, '#ffe9a8'); r(kx + 11, kb - Math.round(H * 0.18), 26, 2, '#8a6a4c'); r(kx - 13, kb - 10, 12, 10, '#5f6a98'); for (let k = 0; k < 6; k++) r(kx - 15 + k, kb - 10 - k, 16 - k * 2, 1, '#a85a5c');
      const sx = kx + 60, sy = kb - Math.round(H * 0.24); oval(r, sx, sy, 26, 9, '#d8c8a4'); oval(r, sx, sy + 3, 24, 6, '#a88f74'); for (const d of [-14, 0, 14]) r(sx + d, sy - 8, 2, 16, '#a85a5c'); oval(r, sx - 6, sy - 6, 12, 1, '#fff2d0'); for (const d of [-9, 9]) r(sx + d, sy + 8, 1, 8, '#4a3f4c'); r(sx - 13, sy + 16, 26, 5, '#7a5540'); r(sx - 11, sy + 21, 22, 2, '#5a3f38'); r(sx - 13, sy + 16, 26, 1, '#c09468'); r(sx + 24, sy - 7, 9, 14, '#a85a5c');
      haze(r, W, H * 0.66, H, '#aab6d6', 0.75); for (let i = 0; i < 7; i++) cloud(r, Math.round((i / 7) * W) - 20, Math.round(H * 0.86 + hash(i, 5) * 8), 70, i + 91, '#8896c4', '#dfe6f4');
    },
    live(r, W, H, t, time, a) {
      const k = time % 5.2, x0 = Math.floor(time / 5.2); if (k < 0.32) { a(k < 0.06 || (k > 0.14 && k < 0.2) ? 0.28 : 0.08); r(0, 0, W, H, '#eef2ff'); a(1); let x = W * (0.15 + hash(x0, 3) * 0.7); for (let y = 0; y < H * 0.56; y += 5) { const nx = x + (hash(y, x0) - 0.5) * 16; for (let s = 0; s < 5; s++) r(x + (nx - x) * (s / 5), y + s, 2, 1, s % 2 ? '#fff27a' : '#ffffff'); if (hash(y, x0 + 9) > 0.86) for (let s = 0; s < 14; s++) r(nx + s, y + s * 0.8, 1, 1, '#fff27a'); x = nx; } }
      for (let i = 0; i < 5; i++) { a(0.55); cloud(r, drift(time, 7 + i * 3, i + 70, W, 110), Math.round(H * (0.2 + i * 0.13)), 80 + i * 10, i + 71, '#5a689c', '#9fb0dc'); }
      for (let i = 0; i < 26; i++) { a(0.28); const q = (hash(i, 5) + time * 1.5) % 1; r(hash(i, 6) * (W + 60) - q * 40, q * H, 1, 6, '#dfe8ff'); } a(1);
    },
    front(r, W, H, t) {
      // halat köprü ayakları ve yırtık flamalar
      for (const [f, d] of [[0.03, 1], [0.955, -1]]) { const x = Math.round(W * f); r(x, Math.round(H * 0.14), 7, H, '#3a3548'); r(x, Math.round(H * 0.14), 2, H, '#7a6f80'); r(x - 2, Math.round(H * 0.14) - 3, 11, 4, '#8a6a4c'); r(x - 2, Math.round(H * 0.14) - 3, 11, 1, '#d0a878'); for (let i = 0; i < 30; i++) { const h = 15 - Math.round(i * 0.35); r(d > 0 ? x + 7 + i : x - 1 - i, Math.round(H * 0.18 + Math.sin(i * 0.3) * 2 + i * 0.2), 1, h, i % 8 < 4 ? '#a85a5c' : '#d8c8a4'); } for (let i = 0; i < W * 0.1; i++) r(d > 0 ? x - i : x + 7 + i, Math.round(H * 0.44 + i * 0.4), 1, 2, '#8a744c'); }
      for (const f of [0.14, 0.87]) { const x = Math.round(W * f), top = Math.round(H * 0.5); r(x, top, 3, H, '#4a5478'); r(x, top, 1, H, '#9fb0dc'); r(x - 2, top - 2, 7, 2, '#d8a04c'); r(x + 1, top - 12, 1, 10, '#fff27a'); } // şimşek direği
      for (let x = 0; x < W; x++) { const e = Math.abs(x / W - 0.5) * 2, k = 4 + Math.round(n1(x / 12, 6) * 6 + e ** 4 * 18); r(x, H - k, 1, k, t.near); r(x, H - k, 1, 2, '#5f8478'); } pine(r, Math.round(W * 0.08), H - 8, Math.round(H * 0.24), '#2f4c58', '#7aa49a');
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.45) { isle(r, x, y - 9, 7, '#5f6a94', 3); r(x - 1, y - 13, 1, 4, '#4a3f4c'); r(x, y - 13, 3, 2, '#a85a5c'); } else if (q < 0.8) { oval(r, x, y - 4, 7, 2, '#c4cee4'); oval(r, x - 2, y - 6, 4, 2, '#eef2fa'); } else { r(x, y - 11, 1, 11, '#4a5478'); r(x - 2, y - 11, 5, 1, '#d8a04c'); r(x, y - 14, 1, 3, '#fff27a'); } },
  };
})();
