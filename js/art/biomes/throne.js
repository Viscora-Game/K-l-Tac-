// Biyom: throne (Kül Tahtı)
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, disc, oval, pillar, halo, haze, flame, smoke } = G.shapes;
  const fire = (r, x, y, h, k) => { for (let i = -4; i <= 4; i++) { const q = Math.max(1, Math.round((h - Math.abs(i) * h * 0.2) * (0.75 + 0.25 * Math.sin(k * 9 + i * 1.7)))); r(x + i * 2, y - q, 2, q, '#e2562a'); r(x + i * 2, y - Math.round(q * 0.62), 2, Math.round(q * 0.62), '#ff9a3a'); if (Math.abs(i) < 3) r(x + i * 2, y - Math.round(q * 0.3), 2, Math.round(q * 0.3), '#ffe08c'); } };
  (G.biomeArt = G.biomeArt || {})['throne'] = {
    theme: {
      sky: ['#140f18', '#261820', '#462424', '#7a3a26', '#d0662c'],
      far: '#4a2f30', mid: '#2e1f26', near: '#160f16',
      accent: '#ff9a4a',
      floor: ['#6a5c5e', '#5e5054', '#32262c'],
      detail: 'lava', land: ['#5e5256', '#4c4146', '#75676a'], water: '#b8481f',
      fx: { kind: 'ember', color: ['#ff9a4a', '#ffd24a'], n: 26 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      const n = Math.max(5, Math.round(W / 56) | 1), sw = W / n; r(0, 0, W, H, '#2c1e24'); for (let y = 0; y < H; y += 8) { r(0, y, W, 1, '#1e141a'); for (let x = (y / 8) % 2 ? 0 : 10; x < W; x += 20) { r(x, y, 1, 8, '#1e141a'); if (hash(x, y) > 0.76) r(x + 1, y + 1, 19, 7, '#38262a'); } }
      // yanan şehre bakan kırık pencereler
      for (let i = 0; i < n; i++) { const c = Math.round((i + 0.5) * sw), w = Math.round(sw * 0.52), top = Math.round(H * 0.08), mid = i === n >> 1; if (mid) continue; for (let y = top; y < H * 0.66; y++) { const k = Math.round(Math.min(w / 2, Math.sqrt((y - top) * w * 0.8))), q = (y - top) / (H * 0.58); r(c - k, y, k * 2, 1, q < 0.3 ? '#4a2024' : q < 0.55 ? '#8a3424' : q < 0.8 ? '#d0602a' : '#ffa84a'); } for (let x = -(w >> 1); x < w >> 1; x += 4) { const h = Math.round(H * (0.06 + hash(c + x, 5) * 0.14)); r(c + x, Math.round(H * 0.66) - h, 4, h, '#2a141a'); } r(c - 1, top, 2, H * 0.6, '#1e141a'); r(c - (w >> 1), Math.round(H * 0.34), w, 2, '#1e141a'); r(c - (w >> 1) - 3, Math.round(H * 0.66), w + 6, 4, '#4a3436'); }
      // taht: basamaklar, sivri arkalık, sönmeyen kor
      const cx = Math.round(W * 0.5), b = Math.round(H * 0.96), g = '#4c3c42'; halo(r, cx, Math.round(H * 0.4), Math.round(H * 0.6), '#ff7a34', 0.6);
      for (let i = 0; i < 4; i++) { const w = 58 - i * 9; r(cx - w, b - (i + 1) * 6, w * 2, 6, light(g, i * 0.05)); r(cx - w, b - (i + 1) * 6, w * 2, 1, '#a07a68'); } r(cx - 7, b - 24, 14, 24, '#7a2a2c'); r(cx - 7, b - 24, 1, 24, '#c8904a'); r(cx + 6, b - 24, 1, 24, '#c8904a');
      const s = b - 24; for (const [d, h, w] of [[-17, 0.34, 5], [-10, 0.46, 6], [-3, 0.6, 7], [5, 0.46, 6], [13, 0.34, 5]]) { const k = Math.round(H * h); r(cx + d, s - k, w, k, '#3a2c34'); r(cx + d, s - k, 1, k, '#8a6a60'); for (let i = 0; i < 8; i++) r(cx + d + Math.round((w * i) / 18), s - k - i, Math.max(1, w - Math.round((w * i) / 9)), 1, '#3a2c34'); } r(cx - 12, s - 22, 24, 22, '#5a2228'); r(cx - 12, s - 22, 24, 1, '#c8904a'); for (const d of [-20, 14]) { r(cx + d, s - 13, 7, 13, '#4c3c42'); r(cx + d - 1, s - 15, 9, 3, '#8a6a60'); } r(cx - 13, s - 7, 26, 7, '#6e2c30'); disc(r, cx, s - Math.round(H * 0.5), 4, '#ff9a4a'); disc(r, cx, s - Math.round(H * 0.5), 2, '#fff0b0');
      haze(r, W, H * 0.68, H, '#7a3a26', 0.35);
    },
    live(r, W, H, t, time, a) {
      const n = Math.max(5, Math.round(W / 56) | 1), sw = W / n; for (let i = 0; i < n; i++) { if (i === n >> 1) continue; a(0.1 + 0.05 * Math.sin(time * 3 + i * 2)); r((i + 0.5) * sw - sw * 0.24, H * 0.42, sw * 0.48, H * 0.24, '#ffd24a'); }
      a(0.18 + 0.08 * Math.sin(time * 2)); disc(r, Math.round(W * 0.5), Math.round(H * 0.96 - 24 - H * 0.5), 13, '#ff9a4a'); a(1);
      for (const f of [0.22, 0.78]) { const x = Math.round(W * f), y = Math.round(H * 0.7); a(0.16); disc(r, x, y - 8, 26, '#ff8a3a'); a(1); fire(r, x, y, 19, time + f * 7); }
      for (let i = 0; i < 12; i++) { const q = (hash(i, 1) + time * (0.06 + hash(i, 2) * 0.06)) % 1; a(0.7 * (1 - q)); r(hash(i, 3) * W + Math.sin(time + i) * 12, H * (1 - q), 1 + (i % 2), 1 + (i % 2), i % 3 ? '#ff9a4a' : '#ffe08c'); } a(1);
    },
    front(r, W, H, t) {
      for (const [f, w] of [[0.01, 20], [0.115, 17], [0.86, 17], [0.955, 22]]) { const x = Math.round(W * f); pillar(r, x, 0, H, w, '#4a383e'); let y = 10; for (let k = 0; k < 22; k++, y += 4) r(x + 5 + Math.round(hash(k, x) * 5), y, 1, 4, hash(k, x + 1) > 0.4 ? '#ff7a2a' : '#7a2f22'); }
      // yanık sancaklar
      for (const [f, seed] of [[0.075, 3], [0.925, 8]]) { const x = Math.round(W * f), w = 17; r(x - 3, 5, w + 6, 2, '#c8904a'); for (let i = 0; i < w; i++) { const h = Math.round(H * 0.42 - hash(i >> 1, seed) * 18); r(x + i, 7, 1, h, i < 2 || i > w - 3 ? '#b8803c' : '#7a2428'); r(x + i, 7 + h - 2, 1, 2, '#ff8a3a'); } const c = '#e8b45a', y = Math.round(H * 0.2); r(x + 4, y, 9, 3, c); for (const d of [4, 8, 12]) r(x + d, y - 4, 1, 4, c); }
      for (const f of [0.22, 0.78]) { const x = Math.round(W * f), y = Math.round(H * 0.7); r(x - 11, y, 23, 4, '#6a5450'); r(x - 11, y, 23, 1, '#c89878'); r(x - 8, y + 4, 17, 3, '#4a383e'); for (const d of [-7, 0, 7]) r(x + d, y + 7, 2, H, '#2e1f26'); r(x - 9, y - 2, 19, 2, '#ff7a2a'); }
      for (let i = 0; i < 9; i++) { const x = Math.round(hash(i, 41) * W); oval(r, x, H - 1, 5 + (i % 4) * 2, 3, '#2e2228'); r(x - 2, H - 4, 4, 1, '#6a5450'); if (i % 3 === 0) { r(x + 6, H - 15, 1, 13, '#8a7a78'); r(x + 4, H - 6, 5, 1, '#c8904a'); } } for (let x = 0; x < W; x++) { const k = 2 + Math.round(n1(x / 17, 5) * 4); r(x, H - k, 1, k, dark('#5e5054', 0.35)); r(x, H - k, 1, 1, hash(x, 6) > 0.85 ? '#ff7a2a' : '#8a7678'); }
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.4) { r(x - 4, y - 5, 9, 5, '#4c3c42'); r(x - 4, y - 12, 2, 8, '#4c3c42'); r(x + 3, y - 12, 2, 8, '#4c3c42'); r(x, y - 15, 2, 11, '#4c3c42'); r(x - 2, y - 5, 5, 2, '#7a2a2c'); r(x, y - 12, 2, 2, '#ff9a4a'); } else if (q < 0.7) { r(x, y - 12, 1, 12, '#2e1f26'); r(x + 1, y - 12, 6, 5, '#8a2a2c'); r(x + 1, y - 7, 2, 2, '#8a2a2c'); r(x + 5, y - 7, 2, 1, '#ff8a3a'); } else { r(x - 4, y - 3, 8, 2, '#6a5450'); r(x - 3, y - 1, 1, 1, '#2e1f26'); r(x + 2, y - 1, 1, 1, '#2e1f26'); r(x - 2, y - 7, 4, 4, '#ff9a3a'); r(x - 1, y - 9, 2, 3, '#e2562a'); } if (smoke && q > 0.98) disc(r, x, y - 12, 1, '#4c3c42'); },
  };
})();
