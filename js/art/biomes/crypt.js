// Biyom: crypt
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, disc, oval, pillar, halo, haze, bird, drift } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['crypt'] = {
    theme: {
      sky: ['#14132a', '#1f1e3c', '#2c2b52', '#3b3a68', '#4e4c7c'],
      far: '#34325c', mid: '#25233f', near: '#17152a',
      accent: '#7fe0d0',
      floor: ['#6d6b8c', '#62607f', '#36344f'],
      detail: 'slab', land: ['#696784', '#5a5874', '#7c7a96'], water: '#2f3052',
      fx: { kind: 'mote', color: ['#7fe0d0', '#b9b6e0'], n: 12 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const n = Math.max(3, Math.round(W / 62)), sw = W / n, wall = '#2a2947';
      r(0, 0, W, H, wall); for (let y = 0; y < H; y += 7) { r(0, y, W, 1, '#222140'); for (let x = (y / 7) % 2 ? 0 : 8; x < W; x += 16) { r(x, y, 1, 7, '#222140'); if (hash(x, y) > 0.7) r(x + 1, y + 1, 15, 6, '#302f50'); } }
      for (let i = 0; i < n; i++) {
        const c = Math.round((i + 0.5) * sw), w = Math.round(sw * 0.36), top = Math.round(H * 0.1);
        if (i % 2 === 0) { // vitray
          for (let y = top; y < H * 0.68; y++) { const k = Math.round(Math.min(w / 2, Math.sqrt((y - top) * w * 0.7))); r(c - k - 2, y, k * 2 + 4, 1, '#17152a'); for (let x = -k; x < k; x++) { const q = hash(Math.floor((x + 40) / 5), Math.floor(y / 6) + i); r(c + x, y, 1, 1, (x + 40) % 5 === 0 || y % 6 === 0 ? '#1c2a48' : ['#4f8fb8', '#6fc0c8', '#7a6fc0', '#b87aa8', '#a8e0e0'][Math.floor(q * 5)]); } }
          halo(r, c, Math.round(H * 0.4), Math.round(H * 0.36), '#8fd0d8', 0.3);
        } else { // nöbetçi heykeli
          for (let y = top; y < H; y++) { const k = Math.round(Math.min(w / 2 + 2, Math.sqrt((y - top) * w * 0.8))); r(c - k, y, k * 2, 1, '#1a1830'); }
          const b = '#57557a', f = Math.round(H * 0.8), h = '#7a78a0'; r(c - 9, f, 18, H, '#434164'); r(c - 9, f, 18, 1, h); r(c - 5, f - 24, 10, 24, b); r(c - 7, f - 22, 3, 12, b); r(c + 4, f - 22, 3, 12, b); disc(r, c, f - 28, 3, b); r(c - 3, f - 29, 6, 1, '#1a1830'); r(c - 1, f - 20, 2, 20, h); r(c - 4, f - 18, 8, 2, h); r(c - 5, f - 24, 1, 24, h);
        }
      }
      haze(r, W, H * 0.7, H, '#4e4c7c', 0.5);
    },
    live(r, W, H, t, time, a) {
      const n = Math.max(3, Math.round(W / 62)), sw = W / n;
      for (let i = 0; i < n; i += 2) { a(0.1 + 0.04 * Math.sin(time * 0.7 + i)); for (let y = Math.round(H * 0.2); y < H; y += 2) r((i + 0.5) * sw - 10 + (y - H * 0.2) * 0.5, y, 20 + y * 0.1, 2, '#a8e8f0'); }
      const gx = drift(time, 9, 5, W, 30), gy = H * 0.46 + Math.sin(time * 1.3) * 6; a(0.5); for (let y = 0; y < 22; y++) { const k = y < 7 ? Math.round(Math.sqrt(49 - (y - 7) ** 2)) : 7; r(gx - k + Math.round(Math.sin(y * 0.5 + time * 4) * (y / 14)), gy + y, k * 2 - (y > 18 ? (y - 18) * 3 : 0), 1, '#bfe8f0'); } a(0.9); r(gx, gy + 6, 2, 3, '#1a1830'); r(gx + 4, gy + 6, 2, 3, '#1a1830'); a(1);
      for (let i = 0; i < 3; i++) bird(r, drift(time, -15 - i * 3, i + 8, W), H * (0.14 + i * 0.08) + Math.sin(time * 2 + i) * 5, Math.floor(time * 8 + i) % 2, '#0f0d1e');
      for (let i = 0; i <= n; i++) { const x = Math.round(i * sw), y = Math.round(H * 0.42), k = Math.floor(time * 8 + i * 3) % 3; a(0.14 + 0.05 * Math.sin(time * 6 + i * 2)); disc(r, x, y - 3, 14, t.accent); disc(r, x, y - 3, 8, t.accent); }
      a(1);
    },
    front(r, W, H, t) {
      const n = Math.max(3, Math.round(W / 62)), sw = W / n;
      for (let i = 0; i <= n; i++) { const x = Math.round(i * sw) - 8; pillar(r, x, 0, H, 16, '#45436c'); r(x - 3, 3, 22, 4, '#5a5884'); r(x + 2, Math.round(H * 0.42) + 2, 12, 2, '#17152a'); for (const d of [3, 7, 11]) { const h = d === 7 ? 6 : 4; r(x + d, Math.round(H * 0.42) + 2 - h, 2, h, '#d8d2ba'); r(x + d, Math.round(H * 0.42) - h, 2, 2, t.accent); r(x + d, Math.round(H * 0.42) - h - 1, 1, 1, '#ffffff'); } for (let k = 0; k < 14; k++) { r(x + 16 + k, Math.round((14 - k) ** 2 * 0.08), 1, 5, '#38365c'); r(x - k, Math.round((14 - k) ** 2 * 0.08), 1, 5, '#38365c'); } }
      for (let i = 0; i < 20; i++) { const x = Math.round(hash(i, 3) * W), y = H - 3; disc(r, x, y, 2, '#a8a290'); r(x - 1, y, 1, 1, t.near); r(x + 1, y, 1, 1, t.near); if (i % 3 === 0) { r(x + 4, H - 2, 6, 1, '#a8a290'); r(x + 3, H - 3, 1, 3, '#a8a290'); r(x + 10, H - 3, 1, 3, '#a8a290'); } } r(0, H - 1, W, 1, t.near);
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.5) { r(x - 3, y - 8, 6, 8, '#9a98b0'); r(x - 2, y - 9, 4, 1, '#9a98b0'); r(x + 2, y - 8, 1, 8, '#5a5874'); r(x - 1, y - 7, 1, 5, '#5a5874'); r(x - 2, y - 6, 3, 1, '#5a5874'); } else if (q < 0.75) { r(x - 8, y - 9, 16, 9, '#4e4c68'); for (let k = 0; k < 5; k++) r(x - 9 + k * 2, y - 10 - k, 18 - k * 4, 1, '#6e6c88'); r(x - 2, y - 6, 4, 6, '#201e34'); r(x - 5, y - 6, 1, 6, '#8a88a4'); r(x + 4, y - 6, 1, 6, '#8a88a4'); } else { oval(r, x, y - 3, 3, 2, '#d8d2ba'); r(x - 2, y - 3, 1, 1, '#2a2838'); r(x + 1, y - 3, 1, 1, '#2a2838'); r(x - 1, y - 1, 3, 1, '#d8d2ba'); } },
  };
})();
