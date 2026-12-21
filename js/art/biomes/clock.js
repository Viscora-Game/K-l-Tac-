// Biyom: clock (Saat Kulesi)
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, dark, light, disc, halo, haze } = G.shapes;
  // Dişli: gövde, dişler, kollar. a: dönme açısı
  function gear(r, x, y, R, c, a, teeth) {
    for (let i = 0; i < teeth; i++) { const q = a + (i / teeth) * 6.283, s = Math.max(3, Math.round(R * 0.24)); r(Math.round(x + Math.cos(q) * R - s / 2), Math.round(y + Math.sin(q) * R - s / 2), s, s, c); }
    const inner = R * 0.72; for (let j = -R; j <= R; j++) { const w = Math.floor(Math.sqrt(R * R - j * j)), v = Math.abs(j) < inner ? Math.floor(Math.sqrt(inner * inner - j * j)) : 0; if (v) { r(x - w, y + j, w - v, 1, c); r(x + v, y + j, w - v, 1, dark(c, 0.15)); } else r(x - w, y + j, w * 2, 1, j < 0 ? light(c, 0.14) : c); }
    for (let i = 0; i < 4; i++) { const q = a + i * 1.5708; for (let k = R * 0.2; k < inner; k += 2) r(Math.round(x + Math.cos(q) * k) - 1, Math.round(y + Math.sin(q) * k) - 1, 3, 3, c); } const h = Math.max(2, Math.round(R * 0.22)); disc(r, x, y, h, light(c, 0.22)); r(x - 1, y - 1, 2, 2, dark(c, 0.5));
  }
  (G.biomeArt = G.biomeArt || {})['clock'] = {
    theme: {
      sky: ['#241a2c', '#38283a', '#523a44', '#785248', '#b07c4e'],
      far: '#6a4a48', mid: '#46323c', near: '#231a26',
      accent: '#ffe08c',
      floor: ['#a4825a', '#96754f', '#5c4636'],
      detail: 'plate', land: ['#9a7c58', '#87694a', '#b8986c'], water: '#5a6a70',
      fx: { kind: 'mote', color: ['#ffe08c', '#d8a85c'], n: 14 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const wall = '#3c2b38'; r(0, 0, W, H, wall); for (let y = 0; y < H; y += 9) { r(0, y, W, 1, '#2e2130'); for (let x = (y / 9) % 2 ? 0 : 11; x < W; x += 22) { r(x, y, 1, 9, '#2e2130'); if (hash(x, y) > 0.72) r(x + 1, y + 1, 21, 8, '#463342'); } }
      // içeriden görünen dev kadran: arkasından gün batımı vurur
      const cx = Math.round(W * 0.5), cy = Math.round(H * 0.42), R = Math.round(H * 0.38); halo(r, cx, cy, Math.round(R * 1.7), '#ffb86a', 0.6); disc(r, cx, cy, R + 4, '#5c4030'); disc(r, cx, cy, R + 2, '#c08a4a'); disc(r, cx, cy, R, '#ffdf9c'); disc(r, cx, cy, Math.round(R * 0.8), '#fff0c4'); disc(r, cx, cy, Math.round(R * 0.62), '#ffe6ae');
      for (let i = 0; i < 60; i++) { const q = (i / 60) * 6.283, big = i % 5 === 0; for (let k = 0; k < (big ? 9 : 3); k++) r(Math.round(cx + Math.cos(q) * (R - 3 - k)) - (big ? 1 : 0), Math.round(cy + Math.sin(q) * (R - 3 - k)) - (big ? 1 : 0), big ? 3 : 1, big ? 3 : 1, '#6a4634'); }
      for (let y = -R; y < R; y++) if (Math.abs(y) % 24 < 1) { const w = Math.floor(Math.sqrt(R * R - y * y)); r(cx - w, cy + y, w * 2, 1, '#d8a868'); }
      for (let y = H * 0.2; y < H; y += 1) { const w = Math.round((y - H * 0.2) * 0.4); if (y > cy + R) r(cx - R + 10 - w * 0.4, y, R * 2 - 20 + w * 0.8, 1, y % 2 ? '#5a4048' : '#52394a'); }
      // kirişler ve merdiven
      for (const f of [0.2, 0.8]) { const x = Math.round(W * f); r(x - 4, 0, 8, H, '#5a3f38'); r(x - 4, 0, 1, H, '#8a6448'); for (let y = 10; y < H; y += 22) { r(x - 6, y, 12, 3, '#7a5a44'); r(x - 5, y + 1, 1, 1, '#ffe08c'); r(x + 4, y + 1, 1, 1, '#ffe08c'); } } haze(r, W, H * 0.72, H, '#785248', 0.5);
    },
    live(r, W, H, t, time, a) {
      const cx = Math.round(W * 0.5), cy = Math.round(H * 0.42), R = H * 0.38, tick = Math.floor(time) + Math.min(1, (time % 1) * 8); // saniyede bir atan yelkovan
      const hand = (q, len, w, c) => { for (let k = -5; k < len; k += 1) r(Math.round(cx + Math.sin(q) * k) - (w >> 1), Math.round(cy - Math.cos(q) * k) - (w >> 1), w, w, c); };
      hand(time * 0.02 + 5.4, R * 0.48, 4, '#4a3030'); hand(tick * 0.1047, R * 0.76, 3, '#4a3030'); disc(r, cx, cy, 5, '#8a5a34'); disc(r, cx, cy, 2, '#ffe08c');
      gear(r, Math.round(W * 0.1), Math.round(H * 0.34), Math.round(H * 0.17), '#8a6240', tick * 0.13, 12); gear(r, Math.round(W * 0.2), Math.round(H * 0.6), Math.round(H * 0.1), '#b0824c', -tick * 0.21 + 0.2, 8); gear(r, Math.round(W * 0.9), Math.round(H * 0.28), Math.round(H * 0.15), '#7a5a48', -tick * 0.13, 11); gear(r, Math.round(W * 0.81), Math.round(H * 0.52), Math.round(H * 0.09), '#c0904c', tick * 0.21, 8);
      const q = Math.sin(time * 1.57) * 0.3, px = Math.round(W * 0.67), L = H * 0.62; for (let k = 0; k < L; k += 2) r(Math.round(px + Math.sin(q) * k), Math.round(Math.cos(q) * k), 2, 2, '#c08a4a'); disc(r, Math.round(px + Math.sin(q) * L), Math.round(Math.cos(q) * L), 8, '#d8a04c'); disc(r, Math.round(px + Math.sin(q) * L) - 2, Math.round(Math.cos(q) * L) - 2, 3, '#ffe9a8');
    },
    front(r, W, H, t) {
      for (const [f, w] of [[-0.01, 22], [0.945, 30]]) { const x = Math.round(W * f); r(x, 0, w, H, '#33242e'); r(f < 0 ? x + w - 2 : x, 0, 2, H, '#7a5a44'); for (let y = 6; y < H; y += 16) { r(x, y, w, 4, '#4c3638'); r(x + 4, y + 1, 2, 2, '#c08a4a'); r(x + w - 7, y + 1, 2, 2, '#c08a4a'); } }
      gear(r, Math.round(W * 0.03), H, Math.round(H * 0.24), '#3c2a30', 0.2, 12); gear(r, Math.round(W * 0.98), H + 4, Math.round(H * 0.28), '#3c2a30', 0.1, 14);
      for (const [f, l] of [[0.3, 0.2], [0.38, 0.11], [0.62, 0.15]]) { const x = Math.round(W * f); for (let y = 0; y < H * l; y += 5) { r(x, y, 3, 4, '#5a4238'); r(x + 1, y + 1, 1, 2, '#2a1e26'); } r(x - 4, Math.round(H * l), 11, 12, '#8a6240'); r(x - 4, Math.round(H * l), 3, 12, '#c0904c'); r(x - 4, Math.round(H * l), 11, 1, '#e8c07a'); }
      r(0, H - 5, W, 5, '#3c2a30'); r(0, H - 5, W, 1, '#8a6448'); for (let x = 6; x < W; x += 15) r(x, H - 3, 2, 2, '#c08a4a');
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.45) { r(x - 3, y - 13, 7, 13, '#7a5a48'); r(x - 3, y - 13, 1, 13, '#b08a60'); disc(r, x, y - 9, 2, '#fff0c4'); r(x, y - 10, 1, 2, '#4a3030'); for (let k = 0; k < 4; k++) r(x - 4 + k, y - 14 - k, 9 - k * 2, 1, '#c08a4a'); } else if (q < 0.8) { for (let i = 0; i < 8; i++) r(Math.round(x + Math.cos(i * 0.785) * 5) - 1, Math.round(y - 5 + Math.sin(i * 0.785) * 5) - 1, 2, 2, '#b0824c'); disc(r, x, y - 5, 4, '#b0824c'); disc(r, x, y - 5, 1, '#46323c'); } else { r(x - 5, y - 3, 10, 3, '#7a5a48'); r(x - 5, y - 3, 10, 1, '#b08a60'); r(x + 1, y - 8, 3, 5, '#6a4a48'); } },
  };
})();
