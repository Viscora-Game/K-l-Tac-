// Biyom: void
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, light, disc, ridge, crystal, halo, stars, twinkle } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['void'] = {
    theme: {
      sky: ['#0b0920', '#17113a', '#291b5c', '#46297e', '#7a3f98'],
      far: '#3f2c78', mid: '#2a1e58', near: '#160f36',
      accent: '#a8f0ff',
      floor: ['#6a5fa8', '#5e5398', '#8583d2'],
      detail: 'rune', land: ['#6458a0', '#51478a', '#7c70b8'], water: '#120d2c',
      fx: { kind: 'mote', color: ['#a8f0ff', '#e6a8ff'], n: 18 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      for (let i = 0; i < 26; i++) { const q = i / 25, x = Math.round(q * W), y = Math.round(H * (0.62 - q * 0.42 + Math.sin(q * 9) * 0.06)); halo(r, x, y, Math.round(H * (0.14 + hash(i, 5) * 0.14)), ['#7a3f98', '#4a4fae', '#a84f98'][i % 3], 0.42); } stars(r, W, H, W * H / 150);
      const px = Math.round(W * 0.78), py = Math.round(H * 0.3), R = Math.round(H * 0.19); halo(r, px, py, Math.round(R * 1.8), '#c88af0', 0.5); disc(r, px, py, R, '#4f3090'); disc(r, px, py, R, '#7a48b4', (x, y) => x + y > R * 0.3); disc(r, px, py, R, '#a86ed4', (x, y) => x + y > -R * 0.45); for (let i = 0; i < 6; i++) { const y = Math.round(-R * 0.7 + i * R * 0.28), k = Math.round(Math.sqrt(R * R - y * y) * 0.8); r(px - k, py + y, Math.round(k * (0.5 + hash(i) * 0.8)), 1, i % 2 ? '#c890ec' : '#6a40a4'); } for (let x = -R * 2; x <= R * 2; x++) if (Math.abs(x) > R * 0.86 || x % 2) { r(px + x, Math.round(py - x * 0.24), 1, 2, '#e6c0ff'); r(px + x, Math.round(py - x * 0.24) + 3, 1, 1, '#9a6ac8'); }
      ridge(r, W, H, H, H * 0.24, 9 / W, 61, '#2f2262', { peak: true, edge: '#6a48a8' });
    },
    live(r, W, H, t, time, a) {
      twinkle(r, W, H * 0.8, 22, time, '#ffffff'); const s = (time % 7) / 0.8; if (s < 1) for (let i = 0; i < 16; i++) { a(1 - i / 16); r(W * 0.15 + s * W * 0.4 - i * 2, H * 0.08 + s * H * 0.3 - i, 2, 1, '#ffffff'); }
      const isle = (x, y, w, seed, c, build) => { for (let k = 0; k < w * 0.55; k += 2) { const q = (w / 2) * (1 - (k / (w * 0.55)) ** 1.5) - hash(seed, k) * 4; r(x - q, y + k, q, 2, light(c, 0.08)); r(x, y + k, q, 2, c); } r(x - w / 2, y - 2, w, 2, '#8f7fd0'); r(x - w / 2, y, w, 1, light(c, 0.2)); for (const [d, h, bw] of build) { r(x + d, y - 2 - h, bw, h, c); r(x + d, y - 2 - h, 1, h, '#8f7fd0'); r(x + d - 1, y - 3 - h, bw + 2, 2, light(c, 0.22)); } };
      a(1); isle(W * 0.17, H * 0.42 + Math.sin(time * 0.6) * 3, 52, 1, '#4a3688', [[-18, 26, 5], [-6, 14, 5], [10, 30, 6]]); isle(W * 0.36, H * 0.68 + Math.sin(time * 0.7 + 2) * 2, 30, 3, '#3b2c70', [[-6, 9, 4], [5, 5, 3]]);
      const gx = W * 0.54, gy = H * 0.56 + Math.sin(time * 0.5 + 1) * 3; isle(gx, gy, 72, 2, '#41307c', [[-26, 34, 6], [20, 34, 6], [-32, 10, 5]]); r(gx - 27, gy - 39, 55, 4, '#5a48a0'); r(gx - 27, gy - 39, 55, 1, '#a89ae0');
      for (let y = 0; y < 32; y += 2) { const k = 18; a(0.42 + 0.2 * Math.sin(time * 3 - y * 0.35)); r(gx - k, gy - 34 + y, 36, 2, y % 4 ? '#7a6af0' : '#a8f0ff'); } for (let i = 0; i < 6; i++) { a(0.9); const q = time * 1.2 + i; r(gx + Math.cos(q) * 12 * hash(i, 4), gy - 18 + Math.sin(q) * 13, 2, 2, '#ffffff'); }
      for (let i = 0; i < 9; i++) { a(1); const x = hash(i, 5) * W, y = H * (0.3 + hash(i, 6) * 0.5) + Math.sin(time * 0.9 + i * 2) * 4; r(x, y, 3 + i % 3, 2, '#5a48a0'); r(x, y - 1, 2 + i % 3, 1, '#8f7fd0'); }
    },
    front(r, W, H, t) {
      for (let i = 0; i < 17; i++) { const e = i / 16; crystal(r, Math.round(W * e + (hash(i, 81) - 0.5) * 12), H, Math.round(H * (0.1 + Math.abs(e - 0.5) ** 1.6 * 1.5 + hash(i, 82) * 0.12)), i % 3 === 0 ? '#5b8fc8' : i % 3 === 1 ? '#8a5cc8' : '#5a3f9a'); }
      for (let x = 0; x < W; x++) { const k = 3 + Math.round(n1(x / 9, 5) * 6); r(x, H - k, 1, k, t.near); r(x, H - k, 1, 1, '#5a48a0'); }
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.55) { crystal(r, x, y, 12, '#6aa8e0'); crystal(r, x + 5, y, 7, '#a070d8'); } else { r(x - 5, y - 9, 3, 9, '#a79ed8'); r(x + 3, y - 6, 3, 6, '#8a80c0'); r(x - 6, y - 10, 5, 1, '#c4bcec'); } },
  };
})();
