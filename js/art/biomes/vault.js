// Biyom: vault (Altın Mahzen)
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { hash, n1, dark, light, disc, pillar, halo, haze, flame } = G.shapes;
  // Altın yığını: üstü parlak, içinde kadeh ve taşlar
  function heap(r, x0, W, H, base, amp, freq, seed, c) { for (let x = 0; x < W; x++) { const y = Math.round(base - n1((x * freq) / W, seed) * amp); r(x0 + x, y, 1, H - y, c); r(x0 + x, y, 1, 1, '#fff2b0'); for (let k = 2; k < H - y; k += 2) { const q = hash(x >> 1, k + seed); if (q > 0.62) r(x0 + x, y + k, 1, 1, q > 0.9 ? '#fff2b0' : light(c, 0.3)); else if (q < 0.22) r(x0 + x, y + k, 1, 1, dark(c, 0.28)); } if (hash(x, seed) > 0.965) { r(x0 + x - 1, y - 2, 3, 3, ['#ff5a6a', '#5fd0ff', '#8ef0a0'][x % 3]); r(x0 + x - 1, y - 2, 1, 1, '#ffffff'); } } }
  const crown = (r, x, y, c) => { r(x - 5, y - 3, 11, 3, c); for (const d of [-5, 0, 5]) { r(x + d, y - 7, 1, 4, c); r(x + d - (d ? 0 : 1), y - 8, d ? 1 : 3, 1, '#fff2b0'); } r(x - 5, y - 1, 11, 1, dark(c, 0.3)); r(x, y - 3, 1, 1, '#ff5a6a'); };
  (G.biomeArt = G.biomeArt || {})['vault'] = {
    theme: {
      sky: ['#1c1420', '#2e1f28', '#483028', '#6e4a2a', '#a8742e'],
      far: '#5a3f34', mid: '#3e2a2a', near: '#1f151e',
      accent: '#ffd24a',
      floor: ['#8a7058', '#7c634d', '#463428'],
      detail: 'plate', land: ['#a88a4e', '#92763f', '#c8a860'], water: '#5a4a3c',
      fx: { kind: 'mote', color: ['#ffd24a', '#fff2b0'], n: 20 },
    },
    // Savaş ve hikâye arka planı: scene uzak plan, live hareketli katman, front ön silüet
    scene(r, W, H, t) {
      r(0, 0, W, H, '#33242a'); for (let y = 0; y < H; y += 11) { r(0, y, W, 1, '#241820'); for (let x = (y / 11) % 2 ? 0 : 15; x < W; x += 30) { r(x, y, 1, 11, '#241820'); if (hash(x, y) > 0.7) r(x + 1, y + 1, 29, 10, '#3d2b30'); } }
      // yuvarlak kasa kapısı
      const cx = Math.round(W * 0.5), cy = Math.round(H * 0.42), R = Math.round(H * 0.33); halo(r, cx, cy, Math.round(R * 1.8), '#ffc860', 0.45); disc(r, cx, cy, R + 7, '#241820'); disc(r, cx, cy, R + 4, '#8a7a72'); disc(r, cx, cy, R, '#6a5c5c'); disc(r, cx, cy, Math.round(R * 0.82), '#8f8078'); disc(r, cx, cy, Math.round(R * 0.78), '#5a4c50');
      for (let i = 0; i < 12; i++) { const q = i * 0.5236; disc(r, Math.round(cx + Math.cos(q) * R * 0.91), Math.round(cy + Math.sin(q) * R * 0.91), 3, '#d8a04c'); r(Math.round(cx + Math.cos(q) * R * 0.91) - 1, Math.round(cy + Math.sin(q) * R * 0.91) - 1, 1, 1, '#fff2b0'); }
      for (let i = 0; i < 6; i++) { const q = i * 1.0472; for (let k = 6; k < R * 0.52; k++) r(Math.round(cx + Math.cos(q) * k) - 1, Math.round(cy + Math.sin(q) * k) - 1, 3, 3, '#c8903c'); disc(r, Math.round(cx + Math.cos(q) * R * 0.54), Math.round(cy + Math.sin(q) * R * 0.54), 3, '#ffd24a'); } disc(r, cx, cy, 8, '#d8a04c'); disc(r, cx, cy, 4, '#241820');
      // raflarda taçlar
      for (const f of [0.17, 0.83]) { const x = Math.round(W * f), w = Math.round(W * 0.1); for (const y of [0.2, 0.36, 0.52]) { const Y = Math.round(H * y); r(x - w, Y - 17, w * 2, 17, '#241820'); r(x - w, Y, w * 2, 3, '#7a5a3c'); r(x - w, Y, w * 2, 1, '#c09460'); for (let i = -1; i <= 1; i++) { const X = x + i * Math.round(w * 0.6), q = hash(X, Y); if (q < 0.6) crown(r, X, Y, q < 0.3 ? '#ffd24a' : '#d8dce4'); else { r(X - 3, Y - 8, 6, 8, '#d8a04c'); r(X - 4, Y - 9, 8, 2, '#ffe08c'); r(X - 1, Y - 6, 2, 2, '#5fd0ff'); } } } }
      heap(r, 0, W, H, H * 0.86, H * 0.22, 5, 13, '#c8902c'); haze(r, W, H * 0.7, H, '#a8742e', 0.3);
    },
    live(r, W, H, t, time, a) {
      for (let i = 0; i < 26; i++) { const q = (time * 0.7 + hash(i, 1) * 6) % 6; if (q > 0.6) continue; const x = Math.round(hash(i + Math.floor((time * 0.7 + hash(i, 1) * 6) / 6), 2) * W), y = Math.round(H * (0.7 + hash(i, 3) * 0.28)), k = Math.round(Math.sin((q / 0.6) * 3.14) * 4); a(0.95); r(x - k, y, k * 2 + 1, 1, '#ffffff'); r(x, y - k, 1, k * 2 + 1, '#ffffff'); }
      const cx = W * 0.5; for (let i = 0; i < 4; i++) { a(0.07 + 0.03 * Math.sin(time + i)); for (let y = 0; y < H; y += 2) r(cx - 60 + i * 30 + (y - H / 2) * (i - 1.5) * 0.12, y, 14, 2, '#ffe9a8'); } a(1);
      const q = (time * 0.23) % 1; if (q < 0.4) { const x = W * 0.3 + q * 30; r(x, H * 0.62 + q * q * H * 1.6, 3, Math.floor(time * 12) % 2 ? 3 : 1, '#ffd24a'); } // ara sıra yuvarlanan sikke
      for (const f of [0.075, 0.915]) { a(0.16 + 0.05 * Math.sin(time * 7 + f * 9)); disc(r, Math.round(W * f) + 7, Math.round(H * 0.3), 16, '#ffb35c'); a(1); flame(r, Math.round(W * f) + 7, Math.round(H * 0.3), Math.floor(time * 8 + f * 7) % 3, '#ff9a3a'); }
    },
    front(r, W, H, t) {
      for (const f of [-0.005, 0.075, 0.915, 0.99]) { const x = Math.round(W * f); pillar(r, x, 0, H, 15, '#5a4038'); for (const y of [0.12, 0.62]) { r(x - 1, Math.round(H * y), 17, 4, '#d8a04c'); r(x - 1, Math.round(H * y), 17, 1, '#fff2b0'); } } for (const f of [0.075, 0.915]) { const x = Math.round(W * f) + 4, y = Math.round(H * 0.3) + 3; r(x, y, 7, 2, '#241820'); r(x + 2, y + 2, 3, 6, '#241820'); }
      heap(r, 0, Math.round(W * 0.27), H, H * 0.99, H * 0.3, 2.4, 21, '#b8822a'); heap(r, Math.round(W * 0.74), W - Math.round(W * 0.74), H, H * 0.99, H * 0.32, 2.2, 28, '#b8822a'); heap(r, 0, W, H, H * 0.985, H * 0.06, 9, 33, '#d89c34');
      const chest = (f, y) => { const x = Math.round(W * f), Y = Math.round(H * y); r(x, Y - 9, 20, 10, '#7a4a30'); r(x, Y - 9, 20, 1, '#c08a5a'); r(x - 1, Y - 17, 22, 7, '#5a3424'); r(x - 1, Y - 17, 22, 1, '#a8703f'); r(x + 1, Y - 11, 18, 3, '#ffd24a'); for (const d of [3, 15]) r(x + d, Y - 17, 2, 18, '#d8a04c'); }; chest(0.17, 0.95); chest(0.79, 0.97);
      crown(r, Math.round(W * 0.31), H - 5, '#ffd24a'); r(Math.round(W * 0.7), H - 22, 2, 20, '#d8dce4'); r(Math.round(W * 0.7) - 4, H - 8, 10, 2, '#ffd24a');
    },
    // Haritadaki süsler; q (0-1) hangisi olduğunu seçer
    icon(r, x, y, q) { if (q < 0.45) { for (let k = 0; k < 6; k++) { r(x - k * 1.4, y - 6 + k, k * 2.8 + 1, 1, k % 2 ? '#d89c34' : '#ffd24a'); } r(x - 1, y - 7, 2, 1, '#fff2b0'); } else if (q < 0.75) { r(x - 5, y - 5, 10, 5, '#7a4a30'); r(x - 5, y - 8, 10, 3, '#a8703f'); r(x - 5, y - 5, 10, 1, '#ffd24a'); r(x - 1, y - 6, 2, 3, '#ffd24a'); } else crown(r, x, y, '#ffd24a'); },
  };
})();
