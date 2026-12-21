// Biyom: coast (Sis Kıyısı)
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, disc, oval, ridge, halo, haze, cloud, bird, drift, hang } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['coast'] = {
    theme: {
      sky: ['#26344f', '#3d5270', '#5f7c92', '#93aeb4', '#d5dccb'],
      far: '#6f8a9c', mid: '#3f586e', near: '#22334a',
      accent: '#ffe9a8',
      floor: ['#c2b592', '#b5a784', '#7d745c'],
      detail: 'sand', land: ['#a9b08a', '#949d7c', '#c4c79e'], water: '#3f7f9c',
      fx: { kind: 'dust', color: ['#dfe9e4', '#b8cdd0'], n: 18 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const sx = Math.round(W * 0.3), hy = Math.round(H * 0.62); halo(r, sx, Math.round(H * 0.5), Math.round(H * 0.5), '#f6efcf', 0.8); disc(r, sx, Math.round(H * 0.5), Math.round(H * 0.08), '#fbf6dc');
      ridge(r, W, H, H * 0.64, H * 0.2, 5 / W, 71, t.far); haze(r, W, H * 0.4, hy, '#c9d6cf', 0.8);
      // deniz: ufka yaklaştıkça sıklaşan parıltılar
      for (let y = hy; y < H; y++) { const q = (y - hy) / (H - hy); r(0, y, W, 1, q < 0.25 ? '#8fb0b8' : q < 0.55 ? '#6a94a4' : '#4a7890'); if (y % 2) for (let i = 0; i < W / 16; i++) if (hash(i, y) > 0.45) r(Math.round(hash(y, i) * W), y, 3 + Math.round(q * 14), 1, q < 0.4 ? '#dfe9dc' : '#8fbcc4'); }
      for (let y = hy; y < H * 0.86; y += 2) r(sx - 4 - Math.round(hash(y) * 8), y, 8 + Math.round(hash(y, 2) * 16), 1, '#fbf3cc');
      // deniz feneri
      const lx = Math.round(W * 0.72), lb = Math.round(H * 0.7); for (let k = 0; k < 14; k++) r(lx - 20 - k * 2, lb - 8 + k, 44 + k * 4, 1, k < 2 ? '#7f8f86' : '#4d6068');
      const top = Math.round(H * 0.22); for (let y = top; y < lb - 6; y++) { const w = 5 + Math.round((y - top) * 0.05), band = Math.floor((y - top) / 11) % 2; r(lx - w, y, w * 2, 1, band ? '#b8584c' : '#e8e2cc'); r(lx + w - 3, y, 3, 1, band ? '#8a3f40' : '#b4b4a4'); }
      r(lx - 7, top - 2, 14, 2, '#33465a'); r(lx - 4, top - 9, 8, 7, '#ffe9a8'); r(lx - 1, top - 9, 1, 7, '#33465a'); for (let k = 0; k < 5; k++) r(lx - 6 + k, top - 10 - k, 12 - k * 2, 1, '#b8584c');
      // batık gemi
      const wx = Math.round(W * 0.47), wb = Math.round(H * 0.78), c = '#3a4552'; for (let i = 0; i < 44; i++) { const k = Math.round(12 * Math.sin((i / 44) * 3.14) ** 0.5); r(wx + i, wb - Math.round(i * 0.34) - 2, 1, k + 5, i % 7 === 3 ? '#26313f' : c); r(wx + i, wb - Math.round(i * 0.34) - 2, 1, 1, '#7a8a8c'); }
      for (const [d, h, s] of [[14, 34, 0.28], [29, 26, 0.34]]) { for (let k = 0; k < h; k++) r(wx + d + Math.round(k * s), wb - 8 - k, 2, 1, c); r(wx + d - 3 + Math.round(h * s), wb - h, 14, 1, c); for (let k = 0; k < 9; k++) if (hash(k, d) > 0.25) r(wx + d + Math.round(h * s) - 1, wb - h + 1 + k, 9 - (k >> 1), 1, '#8d9a98'); }
      haze(r, W, H * 0.66, H, '#b8cbc8', 0.45);
    },
    live(r, W, H, t, time, a) {
      const lx = Math.round(W * 0.72), top = Math.round(H * 0.22) - 6, sw = Math.sin(time * 0.5); // dönen ışık
      a(0.16); for (let i = 4; i < W * 0.6; i += 3) { const x = lx + i * sw, h = 2 + i * 0.13; r(x, top - h / 2 + i * 0.05, 3, h, '#fff0b8'); } a(1);
      for (let i = 0; i < 4; i++) { a(0.35); cloud(r, drift(time, 4 + i, i + 60, W, 90), Math.round(H * (0.5 + i * 0.1)), 80 + i * 14, i + 61, '#b9cbc8', '#dde6dc'); }
      a(1); for (let i = 0; i < 5; i++) bird(r, drift(time, 11 + i * 2, i + 3, W, 20), H * (0.12 + hash(i, 4) * 0.2) + Math.sin(time + i) * 4, Math.floor(time * 4 + i) % 2, '#eef2ea');
      for (let i = 0; i < 16; i++) { a(0.3 + 0.3 * Math.sin(time * 1.6 + i)); r(drift(time, 6, i + 20, W, 30), H * (0.66 + hash(i, 5) * 0.3), 8 + hash(i, 6) * 14, 1, '#f4f8ee'); } a(1);
    },
    front(r, W, H, t) {
      // iskele direkleri, halat ve ağ
      for (const [f, h] of [[0.03, 0.62], [0.12, 0.4], [0.88, 0.44], [0.965, 0.68]]) { const x = Math.round(W * f), top = Math.round(H * (1 - h)); r(x, top, 8, H, '#4a3f3c'); r(x, top, 2, H, '#7a6a58'); r(x - 1, top, 10, 2, '#8f7d64'); for (let y = top + 8; y < H; y += 9) r(x + 3, y, 3, 1, '#2c2628'); r(x - 1, top + 6, 10, 3, '#b59c6c'); }
      const rope = (f0, y0, f1, y1) => { const x0 = Math.round(W * f0), x1 = Math.round(W * f1); for (let x = x0; x < x1; x++) { const q = (x - x0) / (x1 - x0); r(x, Math.round(H * (y0 + (y1 - y0) * q) + Math.sin(q * 3.14) * 9), 1, 2, x % 3 ? '#b59c6c' : '#8a744c'); } }; rope(0.045, 0.42, 0.13, 0.64); rope(0.89, 0.6, 0.975, 0.36);
      for (let i = 0; i < 9; i++) { const x = Math.round(hash(i, 31) * W), w = 6 + Math.round(hash(i, 32) * 10); oval(r, x, H - 1, w, 4, t.near); oval(r, x - 2, H - 4, w >> 1, 1, light(t.near, 0.2)); }
      for (let i = 0; i < 6; i++) { const x = Math.round(hash(i, 41) * W); for (let k = 0; k < 8 + i; k++) r(x + Math.round(Math.sin(k * 0.6 + i) * 2), H - k, 2, 1, '#3f6a58'); }
      for (let x = 0; x < W; x++) { const k = 2 + Math.round(n1(x / 20, 8) * 4); r(x, H - k, 1, k, dark('#b5a784', 0.2)); r(x, H - k, 1, 1, '#ddd3b0'); } hang(r, 0, 0, 3, 2, t.near);
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.4) { r(x - 2, y - 11, 4, 11, '#e8e2cc'); r(x - 2, y - 8, 4, 2, '#b8584c'); r(x - 2, y - 4, 4, 2, '#b8584c'); r(x - 1, y - 14, 2, 3, '#ffe9a8'); r(x - 2, y - 15, 4, 1, '#b8584c'); } else if (q < 0.7) { r(x - 6, y - 2, 12, 2, '#5a4638'); r(x - 5, y, 10, 1, '#3a2e2a'); r(x, y - 10, 1, 8, '#5a4638'); for (let k = 0; k < 6; k++) r(x + 1, y - 9 + k, 1 + k, 1, '#e8e2cc'); } else { oval(r, x, y - 1, 5, 2, '#7a8488'); oval(r, x - 1, y - 3, 3, 1, '#b4bcb8'); } },
  };
})();
