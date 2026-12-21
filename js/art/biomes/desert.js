// Biyom: desert
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, disc, oval, pillar, halo, haze, cloud, bird, drift } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['desert'] = {
    theme: {
      sky: ['#5a2f4a', '#96455a', '#d2695a', '#f09c62', '#fbd58c'],
      far: '#c56f5a', mid: '#99504c', near: '#642f3c',
      accent: '#fff0b0',
      floor: ['#dca765', '#d09b5b', '#98663f'],
      detail: 'sand', land: ['#dba968', '#cb9656', '#eabf80'], water: '#4f97a0',
      fx: { kind: 'dust', color: ['#fbd58c', '#eabf80'], n: 16 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const sx = Math.round(W * 0.34), sy = Math.round(H * 0.46), R = Math.round(H * 0.2); halo(r, sx, sy, Math.round(H * 0.6), '#ffe0a0', 0.8); disc(r, sx, sy, R, '#fff0b8'); disc(r, sx, sy, R - 4, '#fffbe0');
      // piramitler: aydınlık ve gölge yüzü, taş sıraları
      for (const [f, h, c] of [[0.82, 0.34, '#d88462'], [0.64, 0.58, t.far]]) { const x = Math.round(W * f), ph = Math.round(H * h), b = Math.round(H * 0.9); for (let y = 0; y < ph; y++) { const k = Math.round(y * 1.05), row = y % 4 === 3; r(x - k, b - ph + y, k, 1, row ? light(c, 0.16) : light(c, 0.3)); r(x, b - ph + y, Math.round(k * 0.8), 1, row ? dark(c, 0.3) : dark(c, 0.16)); } r(x - 1, b - ph, 2, 3, '#fff0b8'); }
      haze(r, W, H * 0.55, H * 0.86, '#f5b97a', 0.65);
      const dune = (base, amp, fr, seed, c) => { for (let x = 0; x < W; x++) { const v = n1((x * fr) / W, seed), y = Math.round(H * base - H * amp * v), s = v - n1(((x + 2) * fr) / W, seed); r(x, y, 1, H - y, s > 0 ? dark(c, 0.16) : c); r(x, y, 1, 1, light(c, 0.35)); for (let k = 5; k < H - y; k += 5) if (hash(x >> 2, k + seed) > 0.55) r(x, y + k, 1, 1, dark(c, 0.12)); } };
      dune(0.92, 0.26, 4, 21, '#d98a60'); dune(1, 0.3, 5, 27, '#b86a52');
      for (let i = 0; i < 4; i++) { const x = Math.round(W * 0.44 + i * 11), y = Math.round(H * 0.79 + i * 0.6); r(x, y, 6, 2, '#6e3a40'); r(x + 2, y - 2, 2, 2, '#6e3a40'); r(x + 6, y - 2, 1, 3, '#6e3a40'); r(x + 6, y - 3, 2, 1, '#6e3a40'); r(x, y + 2, 1, 3, '#6e3a40'); r(x + 5, y + 2, 1, 3, '#6e3a40'); } // kervan
    },
    live(r, W, H, t, time, a) {
      for (let i = 0; i < 3; i++) { a(0.45); cloud(r, drift(time, 2 + i, i + 4, W), Math.round(H * (0.13 + i * 0.08)), 60 - i * 8, i + 9, '#e08a68', '#ffcf94'); }
      for (let i = 0; i < 3; i++) { a(1); const q = time * 0.35 + i * 2; bird(r, W * 0.6 + Math.cos(q) * (18 + i * 9), H * 0.17 + Math.sin(q) * 6 + i * 3, Math.floor(time * 2 + i) % 3 === 0, '#5a2f3a'); }
      for (let i = 0; i < 14; i++) { a(0.2 + hash(i, 1) * 0.25); const x = drift(time, 34 + hash(i, 2) * 40, i, W, 40); r(x, H * (0.68 + hash(i, 3) * 0.3) + Math.sin(time * 2 + i) * 2, 14 + hash(i, 4) * 22, 1, '#ffe2a8'); } a(1);
    },
    front(r, W, H, t) {
      const c = '#74404a', col = (f, h, w, broken) => { const x = Math.round(W * f), top = Math.round(H * h); pillar(r, x, top, H, w, c, { broken }); for (let y = top + 9; y < H - 8; y += 8) { r(x + 3, y, 3, 3, '#b8745a'); r(x + 7, y, 2, 1, '#b8745a'); r(x + 7, y + 2, 3, 1, '#b8745a'); } };
      col(0.04, 0.12, 15); col(0.11, 0.42, 14, true); col(0.91, 0.08, 15); r(Math.round(W * 0.91) - 16, Math.round(H * 0.08) - 4, 60, 5, '#8a4e50'); r(Math.round(W * 0.91) - 16, Math.round(H * 0.08) - 4, 60, 1, '#c98a68');
      for (const [f, h] of [[0.24, 0.36], [0.8, 0.28]]) { const x = Math.round(W * f), k = Math.round(H * h), g = '#4f5a48', l = '#7d8a5a', arm = (d, y, n) => { r(d < 0 ? x - 6 : x + 4, H - y, 6, 3, g); r(d < 0 ? x - 6 : x + 7, H - y - n, 3, n, g); r(d < 0 ? x - 6 : x + 7, H - y - n, 1, n, l); }; r(x, H - k, 5, k, g); r(x + 1, H - k - 1, 3, 1, g); r(x, H - k, 1, k, l); arm(-1, k * 0.5, 8); arm(1, k * 0.65, 7); r(x + 1, H - k - 2, 2, 1, '#e88a90'); }
      for (let i = 0; i < 7; i++) { const x = Math.round(hash(i, 71) * W); oval(r, x, H - 1, 4 + (i % 3) * 2, 2, c); r(x - 2, H - 3, 4, 1, '#b8745a'); } for (let x = 0; x < W; x++) { const k = 1 + Math.round(n1(x / 24, 4) * 4); r(x, H - k, 1, k, '#cf9058'); r(x, H - k, 1, 1, '#f2c486'); }
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.4) { for (let k = 0; k < 7; k++) { r(x - 10 + k, y - k, 10 - k, 1, '#f0cb90'); r(x, y - k, 10 - k, 1, '#b8814a'); } } else if (q < 0.7) { r(x, y - 9, 2, 9, '#4d8a5a'); r(x - 4, y - 6, 2, 3, '#4d8a5a'); r(x - 4, y - 4, 4, 1, '#4d8a5a'); r(x + 4, y - 7, 2, 3, '#4d8a5a'); r(x + 2, y - 5, 4, 1, '#4d8a5a'); } else for (let k = 0; k < 11; k++) { r(x - k, y - 11 + k, k, 1, '#e6b877'); r(x, y - 11 + k, k, 1, '#a8703f'); } },
  };
})();
