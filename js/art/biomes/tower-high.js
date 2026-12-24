// Kül Kulesi'nin üst katları: Kazan Dairesi, Çan Katı, Taç Katı.
(function () {
  const G = globalThis.G, { hash, mix, dark, light, halo, haze, oval, pillar, disc } = G.shapes, P = G.towerProps, A = G.biomeArt = G.biomeArt || {}, I = Math.round;

  A.boilers = {
    theme: { sky: ['#1f1216', '#33191a', '#52251e', '#7c3a24', '#b25a2c'], far: '#5a3630', mid: '#38221f', near: '#170d10', accent: '#ffb04a', floor: ['#7a5a50', '#6c4e46', '#33211f'], detail: 'plate', land: ['#6c4e46', '#583c36', '#8c6a5c'], water: '#ff8a3c', fx: { kind: 'ember', color: ['#ff9a3c', '#ffd34d'], n: 18 } },
    scene(r, W, H) {
      P.bricks(r, 0, 0, W, H, '#4a2c28', 7, 14, 7); const n = Math.max(2, I(W / 130)), w = I(H * 0.68);
      P.pipe(r, 0, 8, W, 9, '#8a5a3c'); P.pipe(r, 0, 24, W, 6, '#6a7078'); for (let i = 0; i <= n * 2; i++) P.pipe(r, I((i / (n * 2)) * W + 30), i % 2 ? 17 : 30, H, i % 2 ? 8 : 5, i % 2 ? '#9a6238' : '#626a74', true);
      for (let i = 0; i < n; i++) { const cx = I(((i + 0.5) / n) * W); halo(r, cx, I(H * 0.72), I(H * 0.8), '#ff7a2a', 0.5); r(cx - 7, 0, 14, H, '#3f3438'); r(cx - 7, 0, 3, H, '#6a565a'); P.furnace(r, cx, H - 2, w, I(H * 0.74), '#66545c'); P.gauge(r, cx - I(w * 0.17), I(H * 0.44), I(H * 0.055), -2.2); P.gauge(r, cx + I(w * 0.17), I(H * 0.44), I(H * 0.055), -0.8); }
      haze(r, W, H * 0.76, H, '#7c3a24', 0.42);
    },
    live(r, W, H, t, time) {
      const n = Math.max(2, I(W / 130)), w = I(H * 0.68); for (let i = 0; i < n; i++) { const cx = I(((i + 0.5) / n) * W); for (let k = 0; k < 5; k++) P.fire(r, cx + I((k - 2) * w * 0.1), H - 2 - I(H * 0.13), I(H * 0.075), Math.floor(time * 8 + k * 2 + i) % 4); }
      for (let i = 0; i <= n; i++) { const x = I((i / n) * W); P.gear(r, x - I(H * 0.03), I(H * 0.6), I(H * 0.12), '#b0763c', time * (i % 2 ? 0.8 : -0.8), 10); P.gear(r, x + I(H * 0.08), I(H * 0.78), I(H * 0.075), '#8a8f98', -time * (i % 2 ? 1.3 : -1.3), 8); }
      for (let i = 0; i < 9; i++) { const q = (time * 0.5 + i / 9) % 1, x = I(W * (i % 3 === 0 ? 0.28 : i % 3 === 1 ? 0.52 : 0.8)); oval(r, x + I(q * 14 + Math.sin(q * 9) * 3), I(32 + (1 - q) * 8 - q * 26), I(3 + q * 7), I(2 + q * 4), q < 0.5 ? '#d8c4b8' : '#8a6a60'); }
    },
    front(r, W, H) { P.pipe(r, 0, H - 9, W, 7, '#3a2a2c'); for (const f of [0.08, 0.5, 0.93]) { const x = I(W * f); r(x - 2, H - 18, 4, 10, '#3a2a2c'); r(x - 8, H - 20, 16, 3, '#a8323a'); r(x - 8, H - 20, 16, 1, '#e0605a'); r(x - 1, H - 23, 2, 8, '#a8323a'); } },
  };

  A.belfry = {
    theme: { sky: ['#0f1236', '#191d50', '#2a2f72', '#454a98', '#7a78bc'], far: '#4a4f96', mid: '#2c3068', near: '#14163a', accent: '#ffe9a0', floor: ['#7f7aa6', '#726c98', '#3a3866'], detail: 'plate', land: ['#726c98', '#5e5884', '#948ebc'], water: '#5a7ae0', fx: { kind: 'star', color: ['#fff6d0', '#a8b0ff'], n: 18 } },
    scene(r, W, H) {
      P.stars(r, 0, 0, W, H * 0.8, I(W / 3.4), 9); const n = Math.max(2, I(W / 108)), mx = I(W * (n - 0.5) / n), my = I(H * 0.44), R = I(H * 0.27); halo(r, mx, my, R * 3, '#c8c0ff', 0.45); P.moon(r, mx, my, R);
      for (let k = 0; k < 3; k++) for (let i = -1; i < W / 34; i++) { const q = hash(k * 9, i + 20); oval(r, I(i * 36 + q * 22 + k * 11), I(H * (0.82 + k * 0.09) + q * 5), I(20 + q * 14), I(7 + q * 5), ['#5a5ca6', '#4a4c94', '#393c80'][k]); } // aşağıda kalan bulutlar
      for (const [f, h] of [[0.1, 0.3], [0.17, 0.2], [0.42, 0.24], [0.9, 0.28]]) { const x = I(W * f), y = I(H * (1 - h)); for (let j = 0; y + j < H; j++) { const w = Math.min(7, 1 + (j >> 1)); r(x - w, y + j, w * 2, 1, '#2f3374'); } }
      // açık kemerler: gök aralarından görünür
      for (let i = 0; i <= n; i++) { const x = I((i / n) * W); r(x - 9, 0, 18, H, '#56528a'); r(x - 9, 0, 3, H, '#8a84bc'); r(x + 5, 0, 4, H, '#383468'); for (let y = 10; y < H; y += 11) r(x - 9, y, 18, 1, '#403c74'); r(x - 12, I(H * 0.3), 24, 4, '#7a74ac'); r(x - 12, I(H * 0.3) + 3, 24, 1, '#383468'); r(x - 13, H - 8, 26, 8, '#6a64a0'); r(x - 13, H - 8, 26, 1, '#a09ace'); }
      for (let i = 0; i < n; i++) { const x0 = I((i / n) * W) + 9, x1 = I(((i + 1) / n) * W) - 9, m = (x1 - x0) / 2; for (let x = x0; x < x1; x++) { const d = Math.abs(x - x0 - m) / m, h = I(H * 0.3 * (1 - Math.sqrt(Math.max(0, 1 - d ** 2.4))) + 6); r(x, 0, 1, h, '#4c487e'); r(x, h, 1, 2, '#8a84bc'); } } r(0, 0, W, 5, '#6a4a3c'); r(0, 0, W, 1, '#a8794a'); r(0, 5, W, 1, '#2a1e2c');
      P.telescope(r, I((W * (n - 1.22)) / n), H - 1, I(H * 0.42)); haze(r, W, H * 0.8, H, '#454a98', 0.4);
    },
    live(r, W, H, t, time) { const n = Math.max(2, I(W / 108)); for (let i = 0; i < n - 1; i++) { const s = I(H * (i % 2 ? 0.34 : 0.26)); P.bell(r, I(((i + 0.5) / n) * W), I(H * 0.17), s, Math.sin(time * 1.6 + i * 1.3) * s * 0.2, i % 2 ? '#d8a04c' : '#b8823c'); } const q = (time * 0.12) % 1; if (q < 0.12) for (let k = 0; k < 16; k++) r(I(W * (0.2 + q * 3)) - k * 2, I(H * (0.1 + q * 1.6)) - k, 2, 1, k < 4 ? '#ffffff' : '#a8b0ff'); },
    front(r, W, H) { r(0, H - 5, W, 5, '#2c2a5a'); r(0, H - 5, W, 1, '#6a64a0'); for (const [f, l] of [[0.04, 0.6], [0.96, 0.5]]) { const x = I(W * f); for (let y = 0; y < H * l; y++) r(x + (y >> 1) % 2, y, 2, 1, y % 4 < 2 ? '#c9a878' : '#8a6a4a'); r(x - 2, I(H * l), 6, 5, '#c9434a'); } },
  };

  A.crownhall = {
    theme: { sky: ['#1a0d1c', '#33121f', '#5c1c24', '#96322a', '#d8602c'], far: '#5a2a30', mid: '#361a24', near: '#150a12', accent: '#ffb04a', floor: ['#6a4a56', '#5c3e4a', '#2a1822'], detail: 'lava', land: ['#5c3e4a', '#4a2f3a', '#7c5a66'], water: '#ff7a3c', fx: { kind: 'ember', color: ['#ff7a3c', '#ffd34d'], n: 24 } },
    scene(r, W, H) {
      P.bricks(r, 0, 0, W, H, '#3c2430', 5, 20, 10); const cx = W >> 1, gw = I(H * 0.86); halo(r, cx, I(H * 0.42), I(H * 1.1), '#ff6a2a', 0.5);
      // kırık vitray: arkasında kızıl kül göğü
      P.windowAt(r, cx - (gw >> 1), 5, gw, I(H * 0.84), ['#4a1624', '#7a2428', '#b03c2a', '#e06a30', '#ffa84a'], '#6a4652', 4); disc(r, cx, I(H * 0.36), I(H * 0.13), '#ffd98a'); disc(r, cx, I(H * 0.36), I(H * 0.1), '#fff0c0'); for (let i = 0; i < 12; i++) { const q = (i / 12) * 6.283; for (let k = I(H * 0.17); k < H * 0.24; k++) r(cx + I(Math.cos(q) * k), I(H * 0.36) + I(Math.sin(q) * k), 1, 1, '#ffc46a'); }
      for (let i = 0; i < 16; i++) { const x = cx - (gw >> 1) + I(hash(i, 3) * gw), y = I(H * (0.5 + hash(i, 4) * 0.3)); r(x, y, 5, 2, '#4a1624'); r(x + 1, y + 2, 2, 2, '#4a1624'); }
      const n = Math.max(1, I(W / 180)); for (const s of [-1, 1]) for (let i = 0; i <= n; i++) { const x = cx + s * (I(gw * 0.5) + 20 + i * 62); pillar(r, x - 8, 0, H, 16, '#6a4854'); for (let y = 12, X = x - 3; y < H - 6; y++) { r(X, y, 1, 1, y % 5 ? '#ff7a2a' : '#ffd34d'); if (hash(x, y) > 0.6) X += hash(y, x) > 0.5 ? 1 : -1; X = Math.max(x - 6, Math.min(x + 6, X)); } P.banner(r, x + s * 31 - 11, 8, 22, I(H * 0.64), '#a82a38', i % 2 === 0); }
      for (let k = 0; k < 3; k++) { r(cx - 46 + k * 9, H - 4 - k * 4, 92 - k * 18, 4, ['#4a3040', '#5c3e4e', '#6e4c5c'][k]); r(cx - 46 + k * 9, H - 4 - k * 4, 92 - k * 18, 1, '#a07888'); } r(cx - 9, H - 12, 18, 12, '#a82a38'); P.throne(r, cx, H - 12, I(H * 0.58), '#503a4c'); haze(r, W, H * 0.8, H, '#5c1c24', 0.35);
    },
    live(r, W, H, t, time) { const cx = W >> 1, gw = I(H * 0.86); for (const s of [-1, 1]) { const x = cx + s * I(gw * 0.4); r(x - 1, H - 22, 3, 22, '#8a5a3c'); r(x - 7, H - 24, 15, 3, '#d8a04c'); P.fire(r, x, H - 25, I(H * 0.09), Math.floor(time * 8 + s) % 4); } P.fire(r, cx, H - 12 - I(H * 0.55), I(H * 0.05), Math.floor(time * 9) % 3); },
    front(r, W, H) { for (let i = 0; i < 12; i++) { const x = I(hash(i, 60) * W), w = 6 + I(hash(i, 61) * 12), h = 3 + I(hash(i, 62) * 5); if (Math.abs(x - W / 2) < 50) continue; r(x, H - h, w, h, '#2a1620'); r(x, H - h, w, 1, '#6a4452'); if (i % 3 === 0) r(x + 2, H - h + 2, 3, 1, '#ff7a2a'); } },
  };
})();
