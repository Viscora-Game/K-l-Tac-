// Biyom: mirror (Ayna Vadisi)
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, mix, disc, crystal, halo, haze, stars, twinkle, cloud, drift } = G.shapes;
  // Kesme cam kaya: iki yüzlü üçgen; flip yansımasını çizer
  function shard(r, x, base, w, h, c, flip) { for (let k = 0; k < h; k++) { const q = Math.round((w / 2) * (k / h)), y = flip ? base + (h - k) * 0.7 : base - h + k; r(x - q, y, q, 1, flip ? mix(c, '#8f86c0', 0.35) : light(c, 0.35)); r(x, y, Math.round(q * 0.8), 1, flip ? mix(c, '#6a62a0', 0.4) : c); if (!flip && k % 7 === 3) r(x - q, y, q, 1, light(c, 0.6)); } }
  (G.biomeArt = G.biomeArt || {})['mirror'] = {
    theme: {
      sky: ['#4a4688', '#7a70b4', '#a89cd4', '#d4c4e8', '#f8e6ee'],
      far: '#9a8ec8', mid: '#7468a8', near: '#453c74',
      accent: '#f6e0ff',
      floor: ['#c4bcdc', '#b6aed2', '#7a709e'],
      detail: 'ice', land: ['#b8b0d4', '#a49cc6', '#d2cce6'], water: '#8f9ad8',
      fx: { kind: 'mote', color: ['#ffffff', '#e6d0ff'], n: 20 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      stars(r, W, H * 0.3, W / 9); const hy = Math.round(H * 0.6);
      // çift güneş ve ufuk; altı ayna gibi yansıtır
      for (const [f, y, R] of [[0.36, 0.34, 0.12], [0.6, 0.24, 0.06]]) { const x = Math.round(W * f), cy = Math.round(H * y), q = Math.round(H * R); halo(r, x, cy, q * 3, '#fff4f8', 0.7); disc(r, x, cy, q, '#ffffff'); disc(r, x, cy, q - 3, '#fff0d8'); }
      const list = []; for (let i = 0; i < 9; i++) list.push([Math.round((i + 0.2 + hash(i, 3) * 0.6) * W / 9), 26 + Math.round(hash(i, 4) * 30), Math.round(H * (0.12 + hash(i, 5) * 0.28)), ['#9a8ec8', '#8f9ad8', '#b48ec4'][i % 3]]);
      for (const [x, w, h, c] of list) shard(r, x, hy, w, h, c);
      for (let y = hy; y < H; y++) { const q = (y - hy) / (H - hy); r(0, y, W, 1, mix('#e8dcf0', '#7a70b4', Math.round(q * 10) / 10)); }
      for (const [x, w, h, c] of list) shard(r, x, hy, w, h, c, true);
      for (const [f, y, R] of [[0.36, 0.34, 0.12], [0.6, 0.24, 0.06]]) { const x = Math.round(W * f), cy = Math.round(hy + (hy - H * y) * 0.7), q = Math.round(H * R); if (cy < H) for (let j = -q; j < q * 0.8; j += 2) { const w = Math.floor(Math.sqrt(q * q - j * j)); if (cy + j > hy) r(x - w, cy + j, w * 2, 1, '#fdf0ec'); } }
      r(0, hy, W, 1, '#ffffff'); for (let i = 0; i < W / 5; i++) { const y = hy + 2 + Math.round(hash(i, 8) ** 1.5 * (H - hy)); r(Math.round(hash(i, 9) * W), y, 6 + Math.round(hash(i, 10) * 20), 1, i % 2 ? '#f4eaf8' : '#a498d0'); }
      // ince köprü ve eşi
      const bx = Math.round(W * 0.68), bw = Math.round(W * 0.2); for (let i = 0; i < bw; i++) { const y = Math.round(Math.sin((i / bw) * 3.14) * H * 0.09); r(bx + i, hy - y - 2, 1, 3, '#5f549a'); r(bx + i, hy - y - 2, 1, 1, '#f6e0ff'); r(bx + i, hy + Math.round(y * 0.7), 1, 2, '#9a8ec8'); if (i % 12 === 0) r(bx + i, hy - y - 7, 1, 5, '#5f549a'); } haze(r, W, hy - 8, hy + 10, '#f8eef6', 0.6);
    },
    live(r, W, H, t, time, a) {
      twinkle(r, W, H * 0.3, 12, time, '#ffffff'); const hy = H * 0.6;
      for (let i = 0; i < 3; i++) { const x = drift(time, 2.4 + i, i + 44, W, 80), y = Math.round(H * (0.12 + i * 0.09)); a(0.6); cloud(r, x, y, 60 + i * 12, i + 45, '#c0b0dc', '#ffffff'); a(0.2); r(x + 6, hy + (hy - y) * 0.7, 50 + i * 12, 3, '#ffffff'); }
      for (let i = 0; i < 14; i++) { a(0.35 + 0.35 * Math.sin(time * 1.3 + i * 1.7)); r(hash(i, 31) * W + Math.sin(time * 0.6 + i) * 6, hy + 4 + hash(i, 32) * H * 0.36, 10 + hash(i, 33) * 16, 1, '#ffffff'); }
      for (let i = 0; i < 5; i++) { const q = (time * 0.5 + hash(i, 35) * 4) % 4; if (q < 0.5) { const x = Math.round(hash(i, 36) * W), y = Math.round(hy - hash(i, 37) * H * 0.3), k = Math.round(Math.sin(q * 6.28) * 4); a(0.9); r(x - k, y, k * 2 + 1, 1, '#ffffff'); r(x, y - k, 1, k * 2 + 1, '#ffffff'); } } a(1);
    },
    front(r, W, H, t) {
      // devrik ayna çerçeveleri
      const frame = (f, w, h, lean) => { const x = Math.round(W * f), top = Math.round(H * (1 - h)); for (let y = top; y < H; y++) { const s = Math.round((H - y) * lean), k = y - top < w * 0.4 ? Math.round(Math.sqrt(Math.max(0, (w / 2) ** 2 - (w / 2 - (y - top) * 1.25) ** 2))) : w >> 1; r(x + s - k - 3, y, k * 2 + 6, 1, '#6a5a94'); r(x + s - k - 3, y, 1, 1, '#d8c0f0'); r(x + s - k, y, k * 2, 1, (y - top) % 23 < 2 ? '#ffffff' : hash(y >> 3, w) > 0.6 ? '#dcd0f0' : '#c4bce8'); r(x + s - k + Math.round(k * 0.5) + ((y - top) >> 2) % Math.max(1, k), y, 3, 1, '#ffffff'); } }; frame(0.035, 26, 0.78, 0.05); frame(0.13, 16, 0.44, -0.08); frame(0.955, 28, 0.84, -0.04);
      for (let i = 0; i < 12; i++) { const e = i / 11, x = Math.round(W * (e < 0.5 ? e * 0.5 : 1 - (1 - e) * 0.5) + hash(i, 61) * 14); crystal(r, x, H, Math.round(H * (0.07 + hash(i, 62) * 0.16)), i % 2 ? '#8f7cc8' : '#c08ec8'); }
      for (let x = 0; x < W; x++) { const k = 2 + Math.round(n1(x / 9, 5) * 5); r(x, H - k, 1, k, dark('#a89cd0', 0.12)); r(x, H - k, 1, 1, '#ffffff'); }
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.45) { shard(r, x, y, 9, 12, '#8f86c8'); shard(r, x + 5, y, 6, 7, '#b48ec4'); } else if (q < 0.75) { r(x - 4, y - 11, 8, 11, '#6a5a94'); r(x - 3, y - 10, 6, 9, '#dcd4f4'); r(x - 2, y - 9, 1, 5, '#ffffff'); } else crystal(r, x, y, 9, '#8f9ad8'); },
  };
})();
