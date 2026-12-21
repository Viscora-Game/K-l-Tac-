// Biyom: sun (Güneş Tapınağı)
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, disc, pillar, ridge, halo, haze, cloud, drift, flame } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['sun'] = {
    theme: {
      sky: ['#3f7fb4', '#6fb0c8', '#b4d8c8', '#f4e8b0', '#ffd87a'],
      far: '#d0a868', mid: '#a87848', near: '#6a4434',
      accent: '#ffe066',
      floor: ['#ecd49a', '#e0c68a', '#b08a54'],
      detail: 'rune', land: ['#e4c67c', '#d4b36a', '#f4dc9c'], water: '#4fb0b4',
      fx: { kind: 'mote', color: ['#fff6c8', '#ffe066'], n: 20 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const cx = Math.round(W * 0.5), sy = Math.round(H * 0.24), R = Math.round(H * 0.15); halo(r, cx, sy, Math.round(H * 0.8), '#fff4c0', 0.9); disc(r, cx, sy, R, '#fff8dc');
      ridge(r, W, H, H * 0.74, H * 0.16, 6 / W, 51, '#dcb878'); haze(r, W, H * 0.5, H * 0.78, '#ffe9a8', 0.6);
      // basamaklı tapınak; ortasından çıkan merdiven güneşe açılır
      const b = Math.round(H * 0.94), steps = 6, sh = Math.round(H * 0.085); for (let i = 0; i < steps; i++) { const w = Math.round(W * 0.36 - i * W * 0.045), y = b - (i + 1) * sh; r(cx - w, y, w * 2, sh, '#d8a85c'); r(cx, y, w, sh, '#c49450'); r(cx - w, y, w * 2, 2, '#fff0b0'); r(cx - w, y + sh - 2, w * 2, 2, '#a87848'); for (let x = cx - w + 6; x < cx + w - 6; x += 13) { r(x, y + 4, 6, 1, '#a87848'); r(x, y + 4, 1, sh - 8, '#a87848'); r(x + 3, y + 6, 1, 2, '#a87848'); } }
      const top = b - steps * sh; for (const d of [-24, -9, 6, 21]) { r(cx + d, top - 20, 5, 20, '#e8c070'); r(cx + d, top - 20, 1, 20, '#fff0b0'); } r(cx - 29, top - 25, 60, 5, '#d8a85c'); r(cx - 29, top - 25, 60, 1, '#fff6c8'); for (let k = 0; k < 11; k++) r(cx - 26 + k * 2, top - 25 - k, 53 - k * 4, 1, '#e8c070'); disc(r, cx, top - 29, 3, '#ff9a3a'); r(cx - 4, top - 16, 9, 16, '#7a4a30');
      for (let y = top; y < b; y++) { const w = 7 + Math.round((y - top) * 0.09); r(cx - w, y, w * 2, 1, y % 4 < 2 ? '#fff0b8' : '#dcb060'); r(cx - w - 3, y, 3, 1, '#b8864a'); r(cx + w, y, 3, 1, '#a87440'); }
      haze(r, W, H * 0.82, H, '#ffe0a0', 0.55);
    },
    live(r, W, H, t, time, a) {
      const cx = W * 0.5, cy = H * 0.24; for (let i = 0; i < 16; i++) { const q = i * 0.3927 + time * 0.06, len = H * (0.24 + 0.05 * Math.sin(time * 1.4 + i * 1.3)); a(0.4); for (let k = H * 0.17; k < len; k += 2) r(cx + Math.cos(q) * k, cy + Math.sin(q) * k, 3, 3, '#ffffff'); }
      for (let i = 0; i < 6; i++) { a(0.12 + 0.06 * Math.sin(time * 0.6 + i * 1.8)); const x0 = W * (0.1 + i * 0.15); for (let y = 0; y < H; y += 2) r(x0 + (x0 - cx) * y * 0.002 * 1.5, y, 10 + y * 0.05, 2, '#fff8d0'); }
      for (let i = 0; i < 3; i++) { a(0.7); cloud(r, drift(time, 2 + i, i + 74, W, 70), Math.round(H * (0.1 + i * 0.09)), 54 + i * 10, i + 75, '#e8e8cc', '#ffffff'); } a(1);
      for (const f of [0.2, 0.795]) flame(r, Math.round(W * f), Math.round(H * 0.62) - 5, Math.floor(time * 8 + f * 9) % 3, '#ff9a3a');
    },
    front(r, W, H, t) {
      const c = '#c08c50', gold = '#ffe066'; for (const [f, w, h] of [[0.015, 18, 0], [0.1, 15, 0], [0.88, 15, 0], [0.955, 20, 0]]) { const x = Math.round(W * f); pillar(r, x, Math.round(H * h), H, w, c); for (let y = 16; y < H; y += 30) { r(x, y, w, 4, gold); r(x, y, w, 1, '#fff8d0'); r(x, y + 3, w, 1, '#b07a34'); } for (let y = 26; y < H - 8; y += 30) { r(x + (w >> 1) - 2, y, 4, 4, '#7a4a30'); r(x + (w >> 1) - 1, y + 5, 2, 5, '#7a4a30'); } }
      r(0, 0, Math.round(W * 0.16), 9, '#a87440'); r(0, 8, Math.round(W * 0.16), 2, gold); r(Math.round(W * 0.87), 0, W, 9, '#a87440'); r(Math.round(W * 0.87), 8, W, 2, gold);
      for (const f of [0.2, 0.795]) { const x = Math.round(W * f), y = Math.round(H * 0.62); r(x - 8, y, 17, 3, gold); r(x - 6, y + 3, 13, 3, '#c89438'); r(x - 1, y + 6, 3, H, '#c89438'); r(x - 1, y + 6, 1, H, gold); r(x - 6, H - 4, 13, 4, '#8a5a34'); r(x - 5, y - 2, 11, 2, '#ff7a2a'); }
      for (const [f, d] of [[0.29, 1], [0.7, -1]]) { const x = Math.round(W * f), y = H; r(x - 9, y - 6, 20, 6, '#a87440'); r(x - 9, y - 6, 20, 1, '#f0d08c'); r(x - 6, y - 13, 14, 7, '#d8a85c'); r(d > 0 ? x + 4 : x - 6, y - 20, 6, 9, '#d8a85c'); r(d > 0 ? x + 4 : x - 6, y - 20, 6, 2, gold); r(d > 0 ? x + 7 : x - 4, y - 17, 1, 1, '#5a3424'); } // sfenksler
      for (let x = 0; x < W; x++) { const k = 2 + Math.round(n1(x / 22, 4) * 3); r(x, H - k, 1, k, dark('#e0c68a', 0.1)); r(x, H - k, 1, 1, '#fff2c0'); if (hash(x, 5) > 0.95) r(x, H - k - 1, 3, 1, light('#c08c50', 0.2)); }
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.4) { for (let i = 0; i < 4; i++) { r(x - 9 + i * 2, y - (i + 1) * 3, 18 - i * 4, 3, '#d8a85c'); r(x - 9 + i * 2, y - (i + 1) * 3, 18 - i * 4, 1, '#fff0b0'); } r(x - 1, y - 12, 2, 12, '#a87848'); disc(r, x, y - 14, 1, '#ff9a3a'); } else if (q < 0.75) { r(x - 1, y - 11, 4, 11, '#e8c070'); r(x - 1, y - 11, 1, 11, '#fff0b0'); r(x - 2, y - 12, 6, 2, '#ffe066'); } else { r(x - 4, y - 2, 8, 2, '#c08c50'); disc(r, x, y - 6, 3, '#ffe066'); r(x - 1, y - 7, 1, 1, '#ffffff'); } },
  };
})();
