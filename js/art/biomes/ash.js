// Biyom: ash
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, mix, light, disc, ridge, dead, battlement, peak, halo, haze, cloud, bird, smoke, drift, fringe } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['ash'] = {
    theme: {
      sky: ['#2d2740', '#4c3850', '#80505a', '#c47a5c', '#eeb070'],
      far: '#6b4a5a', mid: '#46344a', near: '#2b2236',
      accent: '#ffb35c',
      floor: ['#8a7868', '#7d6c60', '#4c4048'],
      detail: 'rubble', land: ['#8d7b69', '#7c6a5e', '#a08d74'], water: '#4a5470',
      fx: { kind: 'ember', color: ['#ff9a4a', '#ffd98a'], n: 16 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const sx = Math.round(W * 0.6), sy = Math.round(H * 0.5), R = Math.round(H * 0.16);
      halo(r, sx, sy, Math.round(H * 0.5), '#ffc887', 0.75); disc(r, sx, sy, R, '#ffe0a8'); disc(r, sx, sy, R - 3, '#fff0c8');
      for (let i = 0; i < 3; i++) r(sx - R, sy + 2 + i * 4, R * 2, 1 + i, ['#eeb070', '#e39f69', '#d99166'][i]);
      ridge(r, W, H, H * 0.82, H * 0.34, 5 / W, 3, mix(t.far, '#c47a5c', 0.35)); haze(r, W, H * 0.6, H * 0.84, '#c98a68', 0.6);
      // uzaktaki yıkık başkent
      const c = '#5a3c50'; for (let i = 0; i < 13; i++) { const x = Math.round(W * 0.3 + i * W * 0.035), h = Math.round(H * (0.12 + hash(i, 4) * 0.22)), w = 6 + Math.round(hash(i, 5) * 6), top = Math.round(H * 0.86) - h; r(x, top, w, H - top, c); if (hash(i, 6) > 0.5) for (let k = 0; k < w; k++) r(x + k, top - Math.min(k, w - k), 1, Math.min(k, w - k) + 1, c); else r(x, top - 2, 2, 2, c), r(x + w - 2, top - 3, 2, 3, c); if (hash(i, 7) > 0.4) r(x + (w >> 1), top + 4, 1, 2, t.accent); }
      ridge(r, W, H, H * 0.98, H * 0.24, 9 / W, 8, t.mid); haze(r, W, H * 0.8, H, '#7d5058', 0.45);
    },
    live(r, W, H, t, time, a) {
      a(0.55); for (let i = 0; i < 4; i++) cloud(r, drift(time, 2 + i, i, W), Math.round(H * (0.14 + i * 0.09)), 50 + i * 14, i, ['#5a4258', '#6b4a5a', '#8d5a60', '#a8685f'][i], '#d08f6e'); a(1);
      for (let i = 0; i < 3; i++) smoke(r, a, W * (0.36 + i * 0.12), H * 0.68, H * 0.42, 7, time, '#4a3448', i);
      for (let i = 0; i < 5; i++) bird(r, drift(time, 11 + i, i + 20, W), Math.round(H * (0.2 + hash(i, 9) * 0.22) + Math.sin(time + i) * 3), Math.floor(time * 5 + i * 1.7) % 2, '#2b2236');
    },
    front(r, W, H, t) {
      const a = Math.round(W * 0.1), top = Math.round(H * 0.5), b = Math.round(W * 0.87), hi = light(t.near, 0.16);
      for (const x of [Math.round(W * 0.34), Math.round(W * 0.72)]) dead(r, x, H, Math.round(H * 0.4), '#3a2c40');
      battlement(r, 0, top + 6, a, H, t.near); battlement(r, a, Math.round(H * 0.2), 28, H, t.near); for (let i = 0; i < 9; i++) { r(a + 28 + i * 3, top + i * 5 + Math.round(hash(i) * 3), 3, H, t.near); r(a + 28 + i * 3, top + i * 5 + Math.round(hash(i) * 3), 3, 1, hi); }
      battlement(r, b, Math.round(H * 0.32), 26, H, t.near); battlement(r, b + 26, top + 2, W, H, t.near);
      for (const [x, y] of [[a + 12, 0.34], [b + 11, 0.46]]) { r(x - 1, Math.round(H * y) - 1, 5, 9, '#150f1e'); r(x, Math.round(H * y), 3, 7, t.accent); r(x + 1, Math.round(H * y), 1, 7, '#fff0c0'); }
      for (const x of [a + 5, b + 18]) { r(x, Math.round(H * 0.54), 5, 15, '#8a3038'); r(x, Math.round(H * 0.54), 5, 1, '#c98a4a'); r(x, Math.round(H * 0.54) + 15, 2, 2, '#8a3038'); r(x + 3, Math.round(H * 0.54) + 15, 1, 4, '#8a3038'); }
      fringe(r, W, H, 5, 6, t.near, '#7d5058');
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q, t) { if (q < 0.4) peak(r, x, y, 13, 11, '#6f5a5a', '#a08672'); else if (q < 0.7) dead(r, x, y, 11, '#4a3a44'); else { r(x - 5, y - 6, 4, 6, '#5a4c56'); r(x + 1, y - 9, 5, 9, '#6a5a62'); r(x + 1, y - 11, 1, 2, '#6a5a62'); r(x + 5, y - 11, 1, 2, '#6a5a62'); } },
  };
})();
