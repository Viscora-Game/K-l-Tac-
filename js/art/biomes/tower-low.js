// Kül Kulesi'nin alt katları: Zindan, Kitaplık, Heykel Salonu. Biçim öteki biyomlarla aynı; haritada yerleri yok, icon taşımazlar.
(function () {
  const G = globalThis.G, { hash, mix, dark, light, halo, haze, oval, pillar } = G.shapes, P = G.towerProps, A = G.biomeArt = G.biomeArt || {}, I = Math.round;

  A.cells = {
    theme: { sky: ['#121a26', '#172230', '#1d2b3a', '#26394a', '#31495a'], far: '#33485a', mid: '#22323f', near: '#10171f', accent: '#ffb35c', floor: ['#66788a', '#5a6b7d', '#2c3a47'], detail: 'slab', land: ['#5a6b7d', '#4a5a6a', '#76889a'], water: '#3f8a90', fx: { kind: 'mote', color: ['#8fb0c0', '#5a7a8a'], n: 10 } },
    scene(r, W, H) {
      P.bricks(r, 0, 0, W, H, '#3a4d5e', 3, 18, 9); const n = Math.max(3, I(W / 92)), cw = I(H * 0.46), ch = I(H * 0.6), top = H - ch - 4;
      for (let i = 0; i < n; i++) { const cx = I(((i + 0.5) / n) * W); P.cell(r, cx - (cw >> 1), top, cw, ch, '#4a5f72', i % 2 ? '#ffd34d' : i % 3 ? null : '#ff6a5a'); if (i) { const x = I((i / n) * W); r(x - 5, 0, 10, H, '#46596b'); r(x - 5, 0, 2, H, '#62788c'); r(x + 3, 0, 2, H, '#2a3a48'); r(x - 8, I(H * 0.24), 16, 4, '#5a7084'); halo(r, x, I(H * 0.4), I(H * 0.42), '#ff9a4a', 0.4); P.torch(r, x, I(H * 0.44)); } }
      r(0, 0, W, 6, '#26343f'); r(0, 6, W, 2, '#5a7084'); for (let x = 9; x < W; x += 27) { const h = I(6 + hash(x, 4) * H * 0.12); for (let k = 0; k < 7; k++) r(x + k, 8, 1, I(h * hash(x, k + 9)), '#3f6a58'); } haze(r, W, H * 0.74, H, '#26394a', 0.5);
    },
    live(r, W, H, t, time) {
      const n = Math.max(3, I(W / 92)); for (let i = 1; i < n; i++) P.fire(r, I((i / n) * W), I(H * 0.44) - 3, I(H * 0.075), Math.floor(time * 7 + i) % 3);
      const x = I(W * 0.5 / n + H * 0.36), q = (time * 0.6) % 1; if (q < 0.8) r(x, I(10 + q * q * H * 1.3), 1, 3, '#8fd8e0');
    },
    front(r, W, H) { for (const [f, l, e] of [[0.06, 0.5, 'shackle'], [0.27, 0.26, 'hook'], [0.66, 0.3, 'shackle'], [0.93, 0.56, 'hook']]) P.chain(r, I(W * f), 0, I(H * l), '#8d97a8', e); r(0, H - 4, W, 4, '#1a2530'); r(0, H - 4, W, 1, '#3f5262'); },
  };

  A.library = {
    theme: { sky: ['#23162a', '#331f34', '#4a2d3c', '#694238', '#8f5f3e'], far: '#5e4038', mid: '#3e2a30', near: '#1f141c', accent: '#ffd98a', floor: ['#9a6a44', '#8c5e3c', '#4a2f26'], detail: 'none', land: ['#8c5e3c', '#74492f', '#ac7a50'], water: '#5a6ad8', fx: { kind: 'mote', color: ['#ffe9a8', '#e8b870'], n: 18 } },
    scene(r, W, H) {
      r(0, 0, W, H, '#33202c'); const gap = I(H * 0.62), cx = W >> 1, sw = I((W / 2 - gap / 2) / Math.max(1, I((W / 2 - gap / 2) / 62)));
      for (let x = cx - (gap >> 1) - sw, i = 0; x > -sw; x -= sw, i++) { P.shelf(r, x, 4 + (i % 2) * 5, sw, H, 11 + i); P.shelf(r, 2 * cx - x - sw, 4 + (i % 2) * 5, sw, H, 31 + i); }
      // ortada ay ışığı alan yuvarlak pencere ve okuma kürsüsü
      const R = I(gap * 0.36), Y = I(H * 0.38); halo(r, cx, Y, I(R * 2.1), '#8a9aff', 0.4); for (const [k, c] of [[4, '#7a5238'], [2, '#a8794a'], [0, '#3a4a8a']]) G.shapes.disc(r, cx, Y, R + k, c); P.stars(r, cx - R * 0.7, Y - R * 0.7, R * 1.4, R * 1.4, 14, 5); P.moon(r, cx + I(R * 0.25), Y - I(R * 0.15), I(R * 0.36)); for (const d of [-0.34, 0.34]) { const h = I(Math.sqrt(1 - d * d) * R); r(cx + I(d * R) - 1, Y - h, 2, h * 2, '#7a5238'); r(cx - h, Y + I(d * R) - 1, h * 2, 2, '#7a5238'); }
      r(cx - 13, H - 8, 26, 8, '#5c3d2e'); r(cx - 3, H - 26, 6, 20, '#74492f'); r(cx - 3, H - 26, 1, 20, '#a8794a'); r(cx - 14, H - 30, 28, 4, '#8a5a3c'); r(cx - 14, H - 30, 28, 1, '#c9935c'); P.book(r, cx, H - 32, 0, '#a8434a');
      for (const s of [-1, 1]) { const x = cx + s * I(gap * 0.44); halo(r, x, I(H * 0.62), I(H * 0.4), '#ffb35c', 0.42); r(x, I(H * 0.64), 2, H, '#c08a3c'); r(x - 6, I(H * 0.64), 14, 2, '#d8a04c'); for (const d of [-5, 0, 5]) r(x + d, I(H * 0.64) - 6, 2, 6, '#f4ead6'); }
      P.ladder(r, I(W * 0.14), 8, H - 8, 16); P.ladder(r, I(W * 0.82), 8, H - 8, -14); haze(r, W, H * 0.78, H, '#4a2d3c', 0.5);
    },
    live(r, W, H, t, time) { const cx = W >> 1, gap = I(H * 0.62); for (const s of [-1, 1]) for (const d of [-5, 0, 5]) P.fire(r, cx + s * I(gap * 0.44) + d, I(H * 0.64) - 7, 2, Math.floor(time * 6 + d + s) & 1); for (let i = 0; i < 4; i++) P.book(r, I(W * (0.2 + i * 0.2) + Math.sin(time * 0.5 + i * 2) * 12), I(H * (0.26 + (i % 2) * 0.16) + Math.sin(time * 1.4 + i) * 4), Math.floor(time * 4 + i) & 1, ['#a8434a', '#3f6aa0', '#4a8a5c', '#c9973c'][i]); },
    front(r, W, H) { for (const [f, n] of [[0.02, 4], [0.9, 5], [0.31, 2]]) for (let i = 0; i < n; i++) { const w = 20 - (i % 2) * 3, x = I(W * f) + (i % 3) * 2, y = H - 4 - i * 4, c = ['#7a3038', '#2f4f7a', '#8a6628', '#356644', '#5a3a70'][i % 5]; r(x, y, w, 4, c); r(x, y, w, 1, light(c, 0.2)); r(x + w - 3, y + 1, 3, 2, '#e8dcc0'); } },
  };

  A.statues = {
    theme: { sky: ['#3a4474', '#515d92', '#6f7db0', '#94a2cc', '#bcc6e2'], far: '#8a94ba', mid: '#646e98', near: '#343a5c', accent: '#cfe6ff', floor: ['#b9c0d8', '#8f97b8', '#5a6288'], detail: 'slab', land: ['#aeb6d0', '#949cba', '#cdd4e8'], water: '#7fb0e0', fx: { kind: 'mote', color: ['#ffffff', '#cfe6ff'], n: 16 } },
    scene(r, W, H) {
      r(0, 0, W, H, '#7681a8'); r(0, 0, W, 5, '#98a2c6'); r(0, 5, W, 2, '#5a648c'); const n = Math.max(3, I(W / 84)), ww = I(H * 0.34), kinds = ['knight', 'bust', 'broken', 'knight', 'bust'];
      for (let i = 0; i < n; i++) { const cx = I(((i + 0.5) / n) * W), y = 12, h = I(H * 0.56); P.windowAt(r, cx - (ww >> 1), y, ww, h, ['#24306a', '#31418a', '#4a62b0', '#7a9ad8', '#b8d8f4'], '#c4cce2', 2); if (i === (n >> 1)) P.moon(r, cx + I(ww * 0.04), y + I(h * 0.34), I(ww * 0.19)); for (let k = 0; k < H - y - h; k++) r(cx - (ww >> 1) - I(k * 0.9), y + h + 3 + k, ww, 1, k % 2 ? '#8e9ac4' : '#8792bc'); // pencereden vuran ay ışığı
        P.curtain(r, cx - (ww >> 1) - 9, 7, 13, I(H * 0.6), '#5a3f88', 1); P.curtain(r, cx + (ww >> 1) - 4, 7, 13, I(H * 0.6), '#5a3f88', -1); }
      for (let i = 0; i <= n; i++) { const x = I((i / n) * W); pillar(r, x - 7, 4, H, 14, '#b4bcd6'); } haze(r, W, H * 0.7, H, '#94a2cc', 0.45);
      for (let i = 0; i < n; i++) P.statue(r, I(((i + 0.5) / n) * W), H - 1, I(H * 0.52), kinds[i % 5], '#d4daea');
    },
    live(r, W, H, t, time) { const n = Math.max(3, I(W / 84)); for (let i = 0; i < n; i++) { const q = (time * 0.35 + i * 0.37) % 2; if (q < 0.25) { const x = I(((i + 0.5) / n) * W), y = I(H * 0.66); r(x - 2, y, 5, 1, '#ffffff'); r(x, y - 2, 1, 5, '#ffffff'); } } },
    front(r, W, H) { for (const [f, w] of [[0.03, 16], [0.36, 9], [0.66, 12], [0.95, 14]]) { const x = I(W * f); r(x, H - 6, w, 6, '#6a739a'); r(x, H - 6, w, 1, '#a8b2d0'); r(x + w, H - 3, 5, 3, '#565f86'); r(x + 3, H - 9, w >> 1, 3, '#7a84aa'); } },
  };
})();
