// Biyom: blood (Kızıl Ay Malikânesi)
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, disc, ridge, dead, halo, haze, cloud, bird, drift, stars } = G.shapes;
  (G.biomeArt = G.biomeArt || {})['blood'] = {
    theme: {
      sky: ['#1a0f22', '#32142c', '#561c34', '#8a2c3a', '#c8524a'],
      far: '#5a2438', mid: '#3a1a2e', near: '#1c0f1e',
      accent: '#ff6a70',
      floor: ['#7c5a68', '#704f5e', '#40293a'],
      detail: 'slab', land: ['#76566a', '#64465a', '#8e6c7e'], water: '#5a2a40',
      fx: { kind: 'mote', color: ['#ff6a70', '#c8a0b0'], n: 14 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      stars(r, W, H * 0.4, W / 8); const mx = Math.round(W * 0.42), my = Math.round(H * 0.36), R = Math.round(H * 0.26); halo(r, mx, my, Math.round(R * 2.2), '#ff5a58', 0.75); disc(r, mx, my, R, '#f0605a'); disc(r, mx, my, R, '#d84450', (x, y) => x * 0.5 + y < R * 0.1); for (const [a, b, q] of [[-0.4, -0.3, 0.17], [0.2, 0.15, 0.13], [-0.1, 0.5, 0.1], [0.45, -0.35, 0.09]]) disc(r, Math.round(mx + a * R), Math.round(my + b * R), Math.max(1, Math.round(q * R)), '#c83c4c');
      ridge(r, W, H, H * 0.86, H * 0.2, 6 / W, 35, '#4a1c32'); haze(r, W, H * 0.6, H * 0.88, '#a03a42', 0.5);
      // malikâne: sivri çatılar, yanan pencereler
      const c = '#2c1426', roof = '#1e0e1e', b = Math.round(H * 0.9), hx = Math.round(W * 0.66), part = (d, w, h, spire) => { const x = hx + d, top = b - Math.round(H * h); r(x, top, w, H, c); r(x, top, 1, H, '#5a2a40'); for (let k = 0; k < spire; k++) { const q = Math.round((w / 2 + 3) * (1 - k / spire)); r(x + (w >> 1) - q, top - k, q * 2, 1, roof); if (k % 4 === 0) r(x + (w >> 1) - q, top - k, 1, 1, '#7a3a48'); } r(x + (w >> 1), top - spire - 5, 1, 6, roof); for (let y = top + 7; y < b - 5; y += 14) for (let i = 4; i < w - 4; i += 9) { const on = hash(x + i, y) > 0.42; r(x + i, y, 4, 7, on ? '#ffb35c' : '#180a18'); if (on) { r(x + i, y, 4, 2, '#ffe08c'); r(x + i + 1, y, 1, 7, '#8a4a34'); } r(x + i + 1, y - 1, 2, 1, on ? '#ffb35c' : '#180a18'); } };
      part(-58, 26, 0.34, 16); part(34, 28, 0.32, 18); part(-34, 70, 0.4, 12); part(-44, 13, 0.54, 26); part(30, 13, 0.6, 30); part(-6, 16, 0.5, 22); r(hx - 2, b - 14, 9, 14, '#ff8a4a'); r(hx + 2, b - 14, 1, 14, '#5a2a28'); haze(r, W, H * 0.8, H, '#5a2438', 0.6);
    },
    live(r, W, H, t, time, a) {
      for (let i = 0; i < 4; i++) { a(0.5); cloud(r, drift(time, 3 + i * 1.3, i + 24, W, 90), Math.round(H * (0.2 + i * 0.1)), 74 + i * 14, i + 25, '#4a1a30', '#a03a42'); } a(1);
      for (let i = 0; i < 11; i++) { const q = time * (0.4 + hash(i, 1) * 0.3) + i * 0.57; bird(r, W * 0.6 + Math.cos(q) * (30 + i * 9), H * 0.28 + Math.sin(q * 1.3) * (12 + i * 2), Math.floor(time * 9 + i) % 2, '#140a16'); }
      for (let i = 0; i < 6; i++) { a(0.2); r(drift(time, 7 + i * 2, i + 50, W, 90), H * (0.8 + i * 0.03), 60 + hash(i) * 50, 3, '#d88a8a'); } a(1);
    },
    front(r, W, H, t) {
      // demir parmaklık ve taş ayaklar
      const top = Math.round(H * 0.7), iron = '#160c18'; for (let x = 2; x < W; x += 11) { const e = Math.abs(x / W - 0.5) * 2; if (e < 0.46) continue; const y = top - Math.round((e - 0.46) * H * 0.18); r(x, y, 2, H, iron); r(x - 1, y - 1, 4, 1, iron); r(x, y - 4, 2, 3, iron); r(x, y + 8, 11, 2, iron); r(x, H - 14, 11, 2, iron); }
      for (const f of [0.225, 0.755]) { const x = Math.round(W * f), y = Math.round(H * 0.58); r(x, y, 13, H, '#3a2434'); r(x, y, 2, H, '#7a4a58'); r(x - 2, y - 3, 17, 4, '#4c3042'); r(x - 2, y - 3, 17, 1, '#a06a72'); for (let k = y + 9; k < H; k += 10) r(x + 2, k, 10, 1, '#241524'); disc(r, x + 6, y - 8, 4, '#4c3042'); r(x + 4, y - 9, 2, 1, '#ff6a70'); r(x + 7, y - 9, 2, 1, '#ff6a70'); for (const d of [-1, 1]) for (let k = 0; k < 6; k++) r(x + 6 + d * (4 + k), y - 8 - k, 2, 5 - (k >> 1), '#4c3042'); }
      dead(r, Math.round(W * 0.05), H, Math.round(H * 0.84), t.near); dead(r, Math.round(W * 0.95), H, Math.round(H * 0.74), t.near);
      for (let i = 0; i < 5; i++) { const x = Math.round((i < 3 ? 0.02 + i * 0.08 : 0.8 + (i - 3) * 0.1) * W), h = 9 + Math.round(hash(i, 6) * 6); r(x, H - h, 9, h, '#4a3446'); r(x + 1, H - h - 2, 7, 2, '#4a3446'); r(x, H - h, 1, h, '#8a6070'); r(x + 4, H - h + 2, 1, 5, '#241524'); r(x + 3, H - h + 3, 3, 1, '#241524'); }
      for (let x = 0; x < W; x++) { const k = 3 + Math.round(n1(x / 15, 7) * 4); r(x, H - k, 1, k, dark(t.near, 0.1)); r(x, H - k, 1, 1, light(t.near, 0.22)); if (hash(x, 8) > 0.86) r(x, H - k - 1, 1, 1, '#b83a48'); }
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.4) { r(x - 4, y - 8, 9, 8, '#3a1a2e'); for (let k = 0; k < 5; k++) r(x - 5 + k, y - 9 - k, 11 - k * 2, 1, '#221022'); r(x - 2, y - 6, 2, 3, '#ffb35c'); r(x + 2, y - 6, 2, 3, '#ffb35c'); } else if (q < 0.7) dead(r, x, y, 12, '#2c1828'); else { r(x - 2, y - 6, 5, 6, '#8e6c7e'); r(x - 1, y - 7, 3, 1, '#8e6c7e'); r(x, y - 5, 1, 3, '#40293a'); } },
  };
})();
