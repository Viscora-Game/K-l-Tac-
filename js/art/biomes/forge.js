// Biyom: forge
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, disc, oval, pillar, peak, halo } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['forge'] = {
    theme: {
      sky: ['#150f1c', '#281824', '#43222c', '#6d3230', '#a84e34'],
      far: '#4c2830', mid: '#331c28', near: '#1c111c',
      accent: '#ffb04a',
      floor: ['#6b5a60', '#5f4f57', '#33262f'],
      detail: 'plate', land: ['#66545a', '#53434b', '#7c686a'], water: '#a8432c',
      fx: { kind: 'ember', color: ['#ffb04a', '#ff7a2a'], n: 20 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const c = Math.round(W / 2), wall = '#33202a'; r(0, 0, W, H, wall); for (let y = 0; y < H; y += 8) { r(0, y, W, 1, '#271820'); for (let x = (y / 8) % 2 ? 0 : 9; x < W; x += 18) { r(x, y, 1, 8, '#271820'); if (hash(x, y) > 0.72) r(x + 1, y + 1, 17, 7, '#3d2831'); } }
      halo(r, c, Math.round(H * 0.7), Math.round(H * 1.1), '#c85a34', 0.9); halo(r, c, Math.round(H * 0.7), Math.round(H * 0.6), '#f08a3c', 0.6);
      // boru hattı ve kazanlar
      for (const s of [-1, 1]) { const x = c + s * Math.round(W * 0.2); r(x - 13, Math.round(H * 0.42), 26, H, '#4c343c'); r(x - 13, Math.round(H * 0.42), 3, H, '#8a5a50'); oval(r, x, Math.round(H * 0.42), 13, 4, '#5e424a'); for (const y of [0.52, 0.72, 0.92]) { r(x - 14, Math.round(H * y), 28, 2, '#22161e'); for (let k = -12; k < 13; k += 6) r(x + k, Math.round(H * y), 1, 1, '#c08a4a'); } r(x - 4, Math.round(H * 0.58), 8, 6, '#1c111c'); r(x - 3, Math.round(H * 0.59), 6, 4, '#ff9a3a'); r(x - 3, 0, 6, Math.round(H * 0.4), '#4c343c'); r(x - 3, 0, 1, Math.round(H * 0.4), '#8a5a50'); }
    },
    live(r, W, H, t, time, a) {
      const c = Math.round(W / 2), top = Math.round(H * 0.3);
      const gear = (x, y, R, q, col) => { for (let i = 0; i < 10; i++) { const w = q + (i * Math.PI) / 5; r(x + Math.cos(w) * R - 2, y + Math.sin(w) * R - 2, 4, 4, col); } disc(r, Math.round(x), Math.round(y), R - 1, col); disc(r, Math.round(x), Math.round(y), Math.round(R * 0.55), '#2a1a22'); for (let i = 0; i < 4; i++) for (let k = 0; k < R; k += 2) r(x + Math.cos(q + i * Math.PI / 2) * k - 1, y + Math.sin(q + i * Math.PI / 2) * k - 1, 2, 2, col); };
      gear(W * 0.13, H * 0.36, 15, time * 0.5, '#6d4a48'); gear(W * 0.13 + 22, H * 0.36 + 13, 9, -time * 0.8, '#8a5e50'); gear(W * 0.87, H * 0.32, 15, -time * 0.5, '#6d4a48'); gear(W * 0.87 - 21, H * 0.32 + 14, 9, time * 0.8, '#8a5e50');
      for (let y = top + 4; y < H; y += 2) { const k = Math.min(30, Math.sqrt((y - top) * 46)), q = (y - top) / (H - top); r(c - k, y, k * 2, 2, q > 0.7 ? '#ffd98a' : q > 0.4 ? '#ff9a3a' : '#d8502a'); }
      for (let i = 0; i < 13; i++) { const x = c - 28 + i * 4.4, h = H * (0.2 + 0.12 * Math.sin(time * 7 + i * 2.3) + 0.08 * Math.sin(time * 11 + i)); r(x, H - h - 8, 4, h + 8, '#ffc05a'); r(x + 1, H - h * 0.6 - 6, 2, h, '#fff0b8'); }
      a(0.08 + 0.04 * Math.sin(time * 5)); disc(r, c, Math.round(H * 0.7), Math.round(H * 0.5), '#ffb04a'); a(1);
      for (let i = 0; i < 12; i++) { const q = (time * (0.3 + hash(i, 2) * 0.3) + hash(i, 1)) % 1; r(c + (hash(i, 3) - 0.5) * 50 + Math.sin(time * 3 + i) * 5 * q + (hash(i, 4) - 0.5) * 60 * q, H * (0.86 - q * 0.8), 1 + (i % 2), 1 + (i % 2), q < 0.5 ? '#ffe07a' : '#ff7a2a'); }
    },
    front(r, W, H, t) {
      const c = Math.round(W / 2), top = Math.round(H * 0.3), st = '#4a323a';
      for (let y = top - 7; y < H; y++) { const o = Math.round(Math.min(39, Math.sqrt((y - top + 7) * 62))), k = y < top + 4 ? 0 : Math.round(Math.min(30, Math.sqrt((y - top) * 46))); const col = (y - top) % 8 === 0 ? '#2a1a22' : st; r(c - o, y, o - k, 1, col); r(c + k, y, o - k, 1, col); r(c - o, y, 1, 1, '#8a5a50'); if (k) { r(c - k - 1, y, 1, 1, '#ffb04a'); r(c + k, y, 1, 1, '#ffb04a'); } }
      r(c - 13, H - 17, 26, 5, t.near); r(c - 19, H - 17, 7, 3, t.near); r(c - 13, H - 17, 26, 1, '#ffb04a'); r(c - 6, H - 12, 12, 7, t.near); r(c - 11, H - 5, 22, 5, t.near); // örs
      for (const s of [-1, 1]) for (const f of [0.31, 0.485]) { const x = c + s * Math.round(W * f); pillar(r, x - 8, 0, H, 16, '#4c343c'); for (const y of [0.24, 0.8]) { r(x - 10, Math.round(H * y), 20, 4, '#6b4a4a'); r(x - 8, Math.round(H * y) + 1, 2, 2, '#e69a3e'); r(x + 6, Math.round(H * y) + 1, 2, 2, '#e69a3e'); } }
      for (const s of [-1, 1]) { const x = c + s * Math.round(W * 0.395) - 8, l = Math.round(H * 0.46); r(x - 2, 4, 20, 2, '#e69a3e'); r(x, 6, 16, l, '#7a2436'); r(x, 6, 2, l, '#a03a44'); r(x + 2, 6 + l - 3, 12, 1, '#e69a3e'); for (let k = 0; k < 8; k++) { r(x + k, 6 + l, 1, 8 - k, '#7a2436'); r(x + 15 - k, 6 + l, 1, 8 - k, '#7a2436'); } r(x + 4, 18, 8, 3, '#e69a3e'); r(x + 4, 15, 2, 3, '#e69a3e'); r(x + 7, 14, 2, 4, '#e69a3e'); r(x + 10, 15, 2, 3, '#e69a3e'); }
      for (let i = 0; i < 8; i++) { const x = Math.round(W * (i + 0.5) / 8), l = Math.round(H * (0.08 + hash(i, 91) * 0.16)); for (let y = 0; y < l; y += 4) { r(x, y, 1, 3, '#9a8088'); r(x - 1, y + 2, 3, 1, '#5a4650'); } if (i % 2) { r(x - 1, l, 1, 3, '#9a8088'); r(x, l + 3, 3, 1, '#9a8088'); r(x + 2, l + 1, 1, 2, '#9a8088'); } } r(0, H - 3, W, 3, t.near); r(0, H - 3, W, 1, '#6b4a4a');
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.4) { r(x - 6, y - 8, 12, 8, '#3a2a32'); r(x + 2, y - 14, 3, 6, '#4a363e'); r(x - 3, y - 5, 5, 5, '#ff8a3a'); r(x - 2, y - 3, 3, 3, '#ffd98a'); } else if (q < 0.7) peak(r, x, y, 13, 11, '#3f3039', '#7c686a'); else { r(x - 5, y - 5, 10, 2, '#8a7a84'); r(x - 2, y - 3, 4, 2, '#5a4a54'); r(x - 4, y - 1, 8, 1, '#8a7a84'); } },
  };
})();
