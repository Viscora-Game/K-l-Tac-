// Biyom: volcano
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, disc, oval, ridge, crystal, peak, halo, haze, smoke } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['volcano'] = {
    theme: {
      sky: ['#1a0f1e', '#3a1626', '#6d2230', '#b53e30', '#f07e38'],
      far: '#5d2434', mid: '#3b1a2a', near: '#1f1020',
      accent: '#ffb04a',
      floor: ['#5a4650', '#503d48', '#9c4229'],
      detail: 'lava', land: ['#5d4650', '#4a3743', '#735762'], water: '#b9482c',
      fx: { kind: 'ember', color: ['#ff7a2a', '#ffd34d'], n: 26 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const cx = Math.round(W * 0.58), top = Math.round(H * 0.24); halo(r, cx, top, Math.round(H * 0.6), '#ff9a4a', 0.9); ridge(r, W, H, H * 0.86, H * 0.36, 7 / W, 12, '#7d2e34', { peak: true });
      for (let y = top; y < H; y++) { const k = 10 + (y - top) * 1.12 + n1(y / 5, 3) * 5, q = 10 + (y - top) * 0.95 + n1(y / 6, 8) * 7, s = Math.round((k - 8) * 0.25); r(Math.round(cx - k), y, Math.round(k) + s, 1, '#6d2b38'); r(cx + s, y, Math.round(q) - s, 1, '#481c2c'); r(Math.round(cx - k), y, 2, 1, '#b8503c'); for (let i = 0; i < 3; i++) if (hash(i, y >> 1) > 0.6) r(Math.round(cx - k + hash(y >> 1, i + 5) * (k + q)), y, 3 + i * 2, 1, i % 2 ? '#3a1626' : '#81343c'); }
      r(cx - 10, top - 1, 20, 3, '#ffd34d'); r(cx - 6, top - 1, 12, 1, '#fff6c8'); haze(r, W, H * 0.62, H, '#c8502a', 0.5);
      ridge(r, W, H, H, H * 0.24, 10 / W, 52, t.mid, { peak: true, edge: '#b8503c' });
    },
    live(r, W, H, t, time, a) {
      const cx = Math.round(W * 0.58), top = Math.round(H * 0.24); smoke(r, a, cx, top - 2, H * 0.42, 17, time, '#5a2630', 1); smoke(r, a, cx - 5, top - 1, H * 0.36, 11, time * 1.2, '#7d3a38', 4);
      const beat = 0.5 + 0.5 * Math.sin(time * 1.6); a(0.1 + beat * 0.12); disc(r, cx, top, Math.round(H * 0.16), '#ffd34d'); a(1);
      for (let i = 0; i < 7; i++) { const q = (time * 0.55 + hash(i, 1)) % 1, d = (hash(i, 2) - 0.5) * 70; r(cx + d * q, top - 4 - Math.sin(q * Math.PI) * H * 0.2 * (0.5 + hash(i, 3)) + q * q * 24, 2, 2, q < 0.5 ? '#ffd34d' : '#ff7a2a'); }
      for (const [d, s, l] of [[-5, -0.42, 0.62], [0, 0.1, 0.7], [6, 0.5, 0.5]]) for (let y = 0; y < H * l; y += 2) { const w = Math.max(1, 4 - y / 22), x = cx + d + y * s + Math.sin(y * 0.24 + d) * 2.4, hot = (y - time * 13 + d * 5) % 14; r(x, top + y, w + 1, 2, '#ff7a2a'); if ((hot + 14) % 14 < 6) r(x + 1, top + y, Math.max(1, w - 1), 2, '#ffe07a'); }
    },
    front(r, W, H, t) {
      for (let i = 0; i < 13; i++) { const e = i / 12, x = Math.round(W * e + (hash(i, 71) - 0.5) * 14), h = Math.round(H * (0.12 + Math.abs(e - 0.5) ** 1.5 * 1.5 + hash(i, 72) * 0.1)), w = 5 + Math.round(h * 0.16); for (let y = 0; y < h; y++) { const k = Math.max(1, Math.round((y / h) ** 0.8 * w + hash(y, i) * 1.6)); r(x - k, H - h + y, k, 1, '#4a2a38'); r(x, H - h + y, k, 1, t.near); r(x - k, H - h + y, 1, 1, '#a8483a'); } }
      for (let x = 0; x < W; x++) { const k = 3 + Math.round(n1(x / 12, 9) * 4); r(x, H - k, 1, k, t.near); r(x, H - k, 1, 1, '#ff8a3a'); }
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.4) { peak(r, x, y, 15, 13, '#3a2a35', '#5d4650'); r(x - 2, y - 13, 5, 2, '#ffb04a'); r(x, y - 11, 1, 6, '#ff7a2a'); r(x + 1, y - 6, 1, 3, '#ff7a2a'); } else if (q < 0.7) crystal(r, x, y, 10, '#2c1f2c'); else { oval(r, x, y - 1, 7, 2, '#e2662e'); r(x - 3, y - 1, 6, 1, '#ffd34d'); } },
  };
})();
